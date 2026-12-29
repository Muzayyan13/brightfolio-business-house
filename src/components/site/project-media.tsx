import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

// Build a low-resolution dimmer once per image. The original photo is the full-light state.
function dimLights(image: HTMLImageElement, canvas: HTMLCanvasElement) {
  const w = (canvas.width = 360),
    h = (canvas.height = Math.round((w * image.naturalHeight) / image.naturalWidth));
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;
  ctx.drawImage(image, 0, 0, w, h);
  const pixels = ctx.getImageData(0, 0, w, h);
  const d = pixels.data;
  const path = image.currentSrc;
  const facade = path.includes("service-signage"),
    shop = path.includes("signage-3");
  for (let i = 0; i < d.length; i += 4) {
    const x = ((i / 4) % w) / w,
      y = Math.floor(i / 4 / w) / h;
    const r = d[i]!,
      g = d[i + 1]!,
      b = d[i + 2]!;
    const warm = r > b + 34 && g > b + 14;
    let level = warm ? (g - 155) / 62 : (Math.min(r, g, b) - 235) / 20;
    if (
      facade &&
      !((x < 0.47 && y < 0.77) || (x > 0.58 && x < 0.9 && Math.abs(y - (0.56 - 0.29 * x)) < 0.018))
    )
      level = 0;
    if (
      shop &&
      !(
        Math.abs(Math.hypot((x - 0.46) / 0.052, (y - 0.247) / 0.076) - 1) < 0.32 ||
        Math.abs(Math.hypot((x - 0.84) / 0.04, (y - 0.19) / 0.064) - 1) < 0.25
      )
    )
      level = 0;
    if (
      path.includes("signage-2") ||
      path.includes("graphic-design") ||
      path.includes("technical-drawing")
    )
      level = 0;
    d[i] = 6;
    d[i + 1] = 11;
    d[i + 2] = 18;
    d[i + 3] = 165 * Math.min(1, Math.max(0, level));
  }
  ctx.putImageData(pixels, 0, 0);
}
export function ProjectMedia({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const photo = useRef<HTMLImageElement>(null),
    mask = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const image = photo.current,
      canvas = mask.current;
    if (!image || !canvas) return;
    const draw = () => {
      if (image.naturalWidth) dimLights(image, canvas);
    };
    if (image.complete) draw();
    else image.addEventListener("load", draw, { once: true });
    return () => image.removeEventListener("load", draw);
  }, [src]);
  return (
    <span className={cn("project-media block", className)}>
      <span className="project-media-layer">
        <img ref={photo} src={src} alt={alt} loading="lazy" decoding="async" />
        <canvas ref={mask} aria-hidden="true" />
      </span>
    </span>
  );
}
