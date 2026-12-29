import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

import { Logo } from "./brand";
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
    const stage = node.querySelector<HTMLElement>(".model-stage");
    const sign = node.querySelector<HTMLElement>(".case");
    const about = document.getElementById("about");
    const photo = about?.querySelector<HTMLElement>(".project-media");
    const stops = ["services", "process", "portfolio", "why-us", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = reduced.matches
        ? 0
        : Math.min(
            1,
            Math.max(
              0,
              -node.getBoundingClientRect().top /
                Math.max(
                  window.innerHeight * 0.38,
                  node.offsetHeight - (node.firstElementChild?.clientHeight ?? 0),
                ),
            ),
          );
      node.style.setProperty("--dolly", String(progress));
      if (!stage || !sign || !about || !photo) return;
      if (reduced.matches) {
        stage.style.removeProperty("transform");
        stage.style.removeProperty("opacity");
        return;
      }
      const bounds = about.getBoundingClientRect();
      const mobile = window.innerWidth < 1024;
      const viewport = window.innerHeight;
      const start = Math.min(viewport, node.offsetHeight);
      const fraction = Math.min(1, Math.max(0, (start - bounds.top) / Math.max(1, start - 145)));
      // On narrow screens the headline fills the path, so re-enter below it.
      const t = mobile ? Math.min(1, fraction * 3) : fraction;
      const ease = t * t * (3 - 2 * t);
      const box = photo.getBoundingClientRect();
      const origin = node.getBoundingClientRect();
      let width = Math.min(192, box.width * 0.39);
      let x = box.right - width * 0.53;
      let y = box.top + width * 0.09;
      let opacity = mobile ? Math.max(0, 1 - 6 * t, 5 * t - 4) : 1;
      let turn = 0;
      // Once a sign reaches the header, fold it away between section titles.
      // Use the same geometry on reverse scroll, with no timed transitions.
      if (ease === 1) {
        const clamp = (v: number) => Math.min(1, Math.max(0, v));
        const smooth = (v: number) => v * v * (3 - 2 * v);
        for (const section of stops) {
          const rect = section.getBoundingClientRect();
          const centered = mobile || section.id === "contact";
          const nextWidth = centered ? 128 : Math.min(180, rect.width * 0.15);
          const nextY = rect.top + (centered ? 55 : Math.min(128, rect.width * 0.08) + 46);
          const nextX = centered
            ? rect.width / 2
            : rect.width / 2 + Math.min(rect.width / 2, 656) - 48 - nextWidth / 2;
          const depart = clamp((118 - y) / 100);
          if (!depart) break;
          const arrival = clamp((viewport * 0.85 - nextY) / Math.max(1, viewport * 0.85 - 275));
          const blend = smooth(depart) * (0.5 + 0.5 * smooth(arrival));
          const lift = Math.sin(Math.PI * blend);
          x += (nextX - x) * blend;
          y += (nextY - y) * blend;
          width += (nextWidth - width) * blend;
          turn = lift * 62;
          opacity = 1 - smooth(clamp((lift - 0.22) / 0.66));
          if (blend < 1) break;
        }
      }
      const scale = 1 + (width / sign.offsetWidth - 1) * ease;
      const dx = x - stage.offsetLeft - stage.offsetWidth / 2;
      const dy = y - origin.top - stage.offsetTop - stage.offsetHeight / 2;
      stage.style.transform = `translate3d(${dx * ease}px,${dy * ease}px,0) scale(${scale}) rotateY(${turn}deg)`;
      stage.style.opacity = String(opacity);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(node);
    stops.forEach((section) => observer.observe(section));
    if (about) observer.observe(about);
    if (photo) observer.observe(photo);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const step = (direction: number) =>
    setActive((current) => (current + direction + scenes.length) % scenes.length);

  return (
    <section id="home" ref={hero} className="hero-runway" aria-label="Skalaup design studio">
      <div className="cinema-hero">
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
        <LightboxModel />
        <div className="container-site cinema-content">
          <div className="cinema-copy">
            <p className="cinema-kicker">
              <span /> Creative &amp; technical studio
            </p>
            <h1>
              Spaces, signage
              <br />
              &amp;{" "}
              <em>
                digital <br />
                experiences.
              </em>
            </h1>
            <p className="cinema-description">
              We design exhibition stands, signage and websites, and prepare the technical drawings
              that bring spaces to life.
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
      </div>
    </section>
  );
}

function LightboxModel() {
  return (
    <div className="model-track" aria-hidden="true">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="emit" colorInterpolationFilters="sRGB">
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  .3 .6 .1 0 0" />
          <feComponentTransfer>
            <feFuncA type="gamma" amplitude="1" exponent="9" offset="0" />
          </feComponentTransfer>
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
      </svg>
      <div className="model-stage">
        <div className="case" aria-hidden="true">
          <div className="plate">
            <Logo />
          </div>
          <div className="edge left-edge" />
          <div className="edge right-edge" />
          <div className="edge upper" />
          <div className="edge lower" />
          <div className="plate rear" />
        </div>
      </div>
    </div>
  );
}
