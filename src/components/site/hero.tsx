import { ArrowDown, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { heroImage } from "@/lib/site-content";
import { buildWhatsAppUrl } from "@/lib/site-config";

export function Hero() {
  return (
    <section id="home" className="hero-section studio-hero">
      <div className="hero-image-panel">
        <img
          src={heroImage}
          alt="Minimalist exhibition interior with stone plinths and brass lighting"
          fetchPriority="high"
          width={1920}
          height={1088}
        />
        <div className="hero-image-shade" aria-hidden="true" />
        <div className="hero-image-index" aria-hidden="true">
          <span>STUDIO / 01</span>
          <span>CONCEPT STUDIES</span>
        </div>
      </div>
      <div className="container-site studio-hero-inner">
        <div className="studio-hero-copy">
          <p className="studio-kicker">
            <span className="studio-kicker-dot" aria-hidden="true" />
            Creative &amp; technical studio
          </p>
          <h1 className="studio-hero-title">
            Design that moves
            <span>from idea to reality.</span>
          </h1>
          <p className="studio-hero-description">
            Exhibition spaces, technical drawings and digital experiences. We bring creative
            concepts to life with production-ready precision.
          </p>
          <div className="hero-actions">
            <Button asChild variant="gold" size="xl" className="studio-primary">
              <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                Discuss your project <ArrowUpRight />
              </a>
            </Button>
            <Button asChild variant="outlineLight" size="xl" className="studio-secondary">
              <a href="#services">
                Explore services <ArrowDown />
              </a>
            </Button>
          </div>
        </div>
        <div className="studio-hero-bottom">
          <a href="#about" className="studio-scroll-link">
            <span className="studio-scroll-icon">
              <ArrowDown size={16} />
            </span>
            Scroll to explore
          </a>
          <ol className="studio-stages" aria-label="Design stages">
            {["Concept 3D Drawing", "Technical Drawing", "Production Drawing"].map(
              (step, index) => (
                <li key={step}>
                  <span>0{index + 1}</span>
                  {step}
                </li>
              ),
            )}
          </ol>
        </div>
      </div>
    </section>
  );
}
