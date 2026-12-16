import { existsSync } from "node:fs";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, type Plugin } from "vite";

/**
 * Bridges Nitro's `.output/server/index.mjs` to `dist/server/server.js`
 * so TanStack Start's prerender step can import the built server handler.
 */
function prerenderServerShim(): Plugin[] {
  let shimPath: string | undefined;
  let root = process.cwd();

  return [
    {
      name: "prerender-server-shim",
      apply: "build",
      configResolved(config) {
        root = config.root;
      },
      buildApp: {
        order: "post",
        async handler() {
          const nitroEntry = resolve(root, ".output/server/index.mjs");
          if (!existsSync(nitroEntry)) return;
          const target = resolve(root, "dist/server/server.js");
          await mkdir(dirname(target), { recursive: true });
          await writeFile(
            target,
            [
              'import server from "../../.output/server/index.mjs";',
              "const ctx = { waitUntil() {}, passThroughOnException() {}, props: {} };",
              "export default {",
              "  fetch(request) {",
              '    Object.defineProperty(request, "ip", { value: undefined, writable: true, configurable: true });',
              "    return server.fetch(request, {}, ctx);",
              "  },",
              "};",
              "",
            ].join("\n"),
          );
          shimPath = target;
        },
      },
    },
    {
      name: "prerender-server-shim-cleanup",
      apply: "build",
      enforce: "post",
      buildApp: {
        order: "post",
        async handler() {
          if (!shimPath) return;
          await rm(shimPath, { force: true });
          shimPath = undefined;
        },
      },
    },
  ];
}

export default defineConfig(({ command }) => ({
  resolve: {
    tsconfigPaths: true,
    dedupe: [
      "react",
      "react-dom",
      "@tanstack/react-router",
      "@tanstack/react-start",
      "@tanstack/router-core",
    ],
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" },
      prerender: {
        enabled: true,
        crawlLinks: false,
      },
    }),
    ...(command === "build"
      ? [nitro({ preset: "cloudflare-module" }), ...prerenderServerShim()]
      : []),
    viteReact(),
  ],
}));
