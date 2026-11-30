import { Lightbulb, Ruler, Users } from "lucide-react";

import { aboutHighlights, aboutImage } from "@/lib/site-content";
import { Reveal, SectionHeading } from "./reveal";

const icons = [Lightbulb, Ruler, Users];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 lg:py-36">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading eyebrow="About Us" title="Creativity Meets Technical Precision" />
          <Reveal delay={100}>
            <p className="mt-8 text-base leading-relaxed text-muted-foreground sm:text-lg">
              We provide integrated creative, technical and digital solutions across exhibition
              design, signage, joinery, visual merchandising, custom furniture, graphic design and
              website development.
            </p>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              From initial concept visualization to detailed production drawings, we focus on
              delivering practical, functional and visually compelling solutions.
            </p>
          </Reveal>

          <ul className="mt-10 border-t border-border">
            {aboutHighlights.map((item, index) => {
              const Icon = icons[index] ?? Lightbulb;
              return (
                <li key={item.title}>
                  <Reveal
                    delay={index * 80}
                    className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-5 border-b border-border py-5"
                  >
                    <span className="flex size-11 items-center justify-center border border-gold-deep/40 text-gold-deep">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {item.text}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>

        <Reveal className="lg:col-span-6 lg:pl-6" delay={120}>
          <div className="relative mr-4 sm:mr-6">
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 left-10 top-10 border border-gold sm:-bottom-6 sm:-right-6"
            />
            <img
              src={aboutImage}
              alt="Designer's desk with technical drawings, a scale ruler, a compass and material samples"
              loading="lazy"
              width={1024}
              height={1280}
              className="relative aspect-[4/5] w-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
