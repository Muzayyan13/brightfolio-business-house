import { ArrowDown, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { heroImage } from "@/lib/site-content";
import { buildWhatsAppUrl } from "@/lib/site-config";

export function Hero() {
  return (
    <section id="home" className="hero-section bg-ink text-ink-foreground">
      <div className="container-site hero-layout">
        <div className="hero-copy">
          <p className="label-tech flex items-center gap-3 text-gold">
            <span className="h-px w-8 bg-current" aria-hidden="true" />
            Design · Technical Drawings · Digital
          </p>
          <h1 className="hero-title font-display">
            From concept <br className="hidden sm:block" /> to creation.
            <span className="block text-gold">Ideas brought to life.</span>
          </h1>
          <p className="hero-description">
            Creative design, technical drawings and digital solutions shaped for real-world
            production.
          </p>
          <div className="hero-actions">
            <Button asChild variant="gold" size="xl">
              <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                Discuss Your Project <ArrowUpRight />
              </a>
            </Button>
            <Button asChild variant="outlineLight" size="xl">
              <a href="#services">Explore Services <ArrowDown /></a>
            </Button>
          </div>
        </div>
        <div className="hero-visual">
          <img
            src={heroImage}
            alt="Minimalist exhibition interior with stone plinths and brass lighting"
            fetchPriority="high"
            width={1920}
            height={1088}
          />
          <div className="hero-caption">
            <span className="label-tech text-gold">Creative studio</span>
            <span className="text-sm text-ink-foreground">Concept to production</span>
          </div>
        </div>
        <ol className="hero-steps" aria-label="Design stages">
          {["Concept 3D Drawing", "Technical Drawing", "Production Drawing"].map((step, index) => (
            <li key={step}>
              <span className="label-tech text-gold">0{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
