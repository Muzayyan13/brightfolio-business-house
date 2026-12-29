import { useRef, type PointerEvent } from "react";

import { cn } from "@/lib/utils";

/** Keeps the lighting layer aligned with the photograph during the hover transform. */
export function ProjectMedia({
  src,
  alt,
  className,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const kind = src.includes("signage")
    ? "signage"
    : src.includes("exhibition")
      ? "exhibition"
      : src.includes("joinery") || src.includes("furniture")
        ? "wood"
        : src.includes("merchandising")
          ? "display"
          : src.includes("website") || src.includes("graphic")
            ? "digital"
            : "studio";

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    node.style.setProperty("--tilt-x", `${(0.5 - y) * 3}deg`);
    node.style.setProperty("--tilt-y", `${(x - 0.5) * 3}deg`);
    node.style.setProperty("--pointer-x", `${x * 100}%`);
    node.style.setProperty("--pointer-y", `${y * 100}%`);
  };
  const reset = () => {
    const node = ref.current;
    if (!node) return;
    node.style.removeProperty("--tilt-x");
    node.style.removeProperty("--tilt-y");
    node.style.removeProperty("--pointer-x");
    node.style.removeProperty("--pointer-y");
  };

  return (
    <div
      ref={ref}
      className={cn("project-media", className)}
      data-kind={kind}
      onPointerMove={move}
      onPointerLeave={reset}
    >
      <div className="project-media-layer">
        <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />
        <span className="project-light" aria-hidden="true" />
        <span className="project-reflection" aria-hidden="true" />
      </div>
    </div>
  );
}
