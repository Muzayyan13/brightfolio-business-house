import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { buildStructuredData, homeSeo } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/site-content";

describe("SEO configuration", () => {
  it("sets canonical URL, og:image, and service-focused metadata", () => {
    expect(homeSeo.canonicalUrl).toBe(`${siteConfig.siteUrl}/`);
    expect(homeSeo.ogImageUrl).toBe(`${siteConfig.siteUrl}/og-image.jpg`);
    expect(homeSeo.title).toContain(siteConfig.companyName);
    expect(homeSeo.description.toLowerCase()).toContain("website development");
    expect(homeSeo.keywords.toLowerCase()).toContain("graphic design");
    expect(homeSeo.keywords.toLowerCase()).toContain("exhibition design");
  });

  it("includes public/llms.txt, public/sitemap.xml, and public/og-image.jpg", () => {
    const publicDir = resolve(process.cwd(), "public");
    expect(existsSync(resolve(publicDir, "llms.txt"))).toBe(true);
    expect(existsSync(resolve(publicDir, "sitemap.xml"))).toBe(true);
    expect(existsSync(resolve(publicDir, "og-image.jpg"))).toBe(true);

    const llms = readFileSync(resolve(publicDir, "llms.txt"), "utf-8");
    expect(llms).toContain(siteConfig.companyName);
    expect(llms).toContain(siteConfig.siteUrl);
  });

  it("includes all site services in JSON-LD OfferCatalog", () => {
    const schema = buildStructuredData() as {
      "@graph": Array<{
        "@type": string;
        hasOfferCatalog?: { itemListElement: Array<{ itemOffered: { name: string } }> };
      }>;
    };
    const org = schema["@graph"].find((entry) => entry["@type"] === "ProfessionalService");
    const catalogNames = org?.hasOfferCatalog?.itemListElement.map((item) => item.itemOffered.name);

    expect(catalogNames).toEqual(services.map((service) => service.title));
  });
});
