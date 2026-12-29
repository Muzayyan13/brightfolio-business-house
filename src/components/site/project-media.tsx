import { cn } from "@/lib/utils";
export function ProjectMedia({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const lit = /signage|exhibition|joinery|merchandising/.test(src) && !src.includes("signage-2");
  return (
    <span className={cn("project-media block", className)}>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
      {lit && (
        <img className="lamp" src={src} alt="" aria-hidden="true" loading="lazy" decoding="async" />
      )}
    </span>
  );
}
