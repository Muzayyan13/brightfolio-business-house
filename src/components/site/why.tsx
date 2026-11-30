import { BadgeCheck, FileCheck2, Handshake, Layers, Ruler, Sparkles } from "lucide-react";

import { whyChooseUs } from "@/lib/site-content";
import { Reveal, SectionHeading } from "./reveal";

const icons = {
  sparkles: Sparkles,
  ruler: Ruler,
  "file-check": FileCheck2,
  layers: Layers,
  handshake: Handshake,
  "badge-check": BadgeCheck,
};

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-surface py-20 sm:py-28 lg:py-36">
      <div className="container-site">
        <SectionHeading eyebrow="Why Choose Us" title="Why Work With Us?" />

        <ul className="mt-14 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.title} className="border-b border-r border-border bg-background">
                <Reveal delay={(index % 3) * 80} className="h-full p-7 sm:p-9">
                  <div className="flex items-center justify-between">
                    <Icon className="size-8 text-gold-deep" strokeWidth={1.25} aria-hidden="true" />
                    <span className="label-tech text-muted-foreground">0{index + 1}</span>
                  </div>
                  <h3 className="mt-8 font-display text-[1.7rem] leading-tight">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
