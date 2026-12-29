import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { heroImage, services } from "@/lib/site-content";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const scenes = [
  { image: heroImage, title: "Exhibition environments", position: "center" },
  { image: services[1]!.image, title: "Illuminated signage", position: "center 48%" },
  { image: services[2]!.image, title: "Joinery design", position: "center" },
  { image: services[6]!.image, title: "Digital experiences", position: "center" },
];

export function Hero() {
  const [active, setActive] = useState(0);
  const hero = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = hero.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = reduced.matches
        ? 0
        : Math.min(1, Math.max(0, -node.getBoundingClientRect().top / node.offsetHeight));
      node.style.setProperty("--dolly", String(progress));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const step = (direction: number) =>
    setActive((current) => (current + direction + scenes.length) % scenes.length);

  return (
    <section id="home" ref={hero} className="cinema-hero" aria-label="Skalaup design studio">
      <div className="cinema-frames" aria-hidden="true">
        {scenes.map(
          (scene, index) =>
            index === active && (
              <div
                key={scene.title}
                className={cn("cinema-frame", index === active && "is-active")}
              >
                <img
                  src={scene.image}
                  alt=""
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  style={{ objectPosition: scene.position }}
                />
              </div>
            ),
        )}
      </div>
      <div className="cinema-shade" aria-hidden="true" />
      <div className="container-site cinema-content">
        <div className="cinema-copy">
          <p className="cinema-kicker">
            <span /> Creative &amp; technical studio
          </p>
          <h1>
            Spaces, signage
            <br />
            &amp; <em>digital experiences.</em>
          </h1>
          <p className="cinema-description">
            From the first concept to production-ready drawings, we design spaces and digital
            experiences with practical precision.
          </p>
          <div className="hero-actions">
            <Button asChild variant="gold" size="xl">
              <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                Discuss your project <ArrowUpRight />
              </a>
            </Button>
            <Button asChild variant="outlineLight" size="xl">
              <a href="#services">
                Explore services <ArrowDown />
              </a>
            </Button>
          </div>
        </div>
        <div className="cinema-controls">
          <a href="#about" className="cinema-scroll">
            <ArrowDown size={16} /> Discover the studio
          </a>
          <div className="cinema-selector" aria-label="Featured design studies">
            <span className="cinema-caption" aria-live="polite">
              {scenes[active]?.title}
            </span>
            <span className="cinema-count">
              0{active + 1} / 0{scenes.length}
            </span>
            <button type="button" onClick={() => step(-1)} aria-label="Previous design study">
              <ChevronLeft size={20} />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next design study">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
