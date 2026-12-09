import { ArrowDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { heroImage } from "@/lib/site-content";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { WhatsAppIcon } from "./brand";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[min(900px,92svh)] flex-col justify-end overflow-hidden bg-ink text-ink-foreground"
    >
      <img
        src={heroImage}
        alt="Minimalist exhibition interior with stone plinths, a timber slatted ceiling and brass lighting"
        fetchPriority="high"
        width={1920}
        height={1088}
        className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/70 to-ink/40 lg:bg-linear-to-r lg:from-ink lg:via-ink/75 lg:to-transparent"
      />

      <div className="container-site pb-24 pt-32 sm:pb-14 lg:pb-20">
        <p className="label-tech flex items-center gap-3 text-gold">
          <span className="h-px w-10 bg-current" aria-hidden="true" />
          Design · Technical Drawings · Digital
        </p>
        <h1 className="mt-6 max-w-4xl font-display text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
          From Concept to Creation. <span className="text-gold">We Bring Ideas to Life.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-foreground/85 sm:text-lg">
          Creative design, technical drawings and digital solutions that transform your ideas into
          professional, practical and production-ready results.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button asChild variant="gold" size="xl" className="w-full sm:w-auto">
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Discuss Your Project
            </a>
          </Button>
          <Button asChild variant="outlineLight" size="xl" className="w-full sm:w-auto">
            <a href="#services">
              Explore Our Services
              <ArrowDown />
            </a>
          </Button>
        </div>

        <ol className="mt-12 hidden gap-10 border-t border-ink-foreground/15 pt-6 sm:flex lg:mt-16">
          {["Concept 3D Drawing", "Technical Drawing", "Production Drawing"].map((step, index) => (
            <li key={step} className="flex items-baseline gap-3 text-sm text-ink-foreground/80">
              <span className="label-tech text-gold">0{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
