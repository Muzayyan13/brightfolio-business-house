import { ArrowDown, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { SignScene } from "./sign-scene";

export function Hero() {
  return (
    <section id="home" className="studio-hero">
      <div className="container-site hero-stage">
        <div className="hero-intro">
          <p className="studio-kicker">
            <span className="studio-kicker-dot" /> Creative &amp; technical studio
          </p>
          <h1 className="studio-hero-title">
            Design in space.<span>Digital by design.</span>
          </h1>
          <p className="studio-hero-description">
            From exhibition stands and signage to technical drawings and responsive websites, we
            turn creative ideas into practical designs.
          </p>
          <div className="hero-actions">
            <Button asChild variant="gold" size="xl">
              <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                Discuss your project <ArrowUpRight />
              </a>
            </Button>
            <Button asChild variant="outlineDark" size="xl">
              <a href="#services">
                Explore services <ArrowDown />
              </a>
            </Button>
          </div>
          <a href="#about" className="hero-scroll">
            <span>
              <ArrowDown size={16} />
            </span>{" "}
            Discover our studio
          </a>
        </div>
        <SignScene />
      </div>
    </section>
  );
}
