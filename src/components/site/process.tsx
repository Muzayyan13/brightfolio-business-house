import { processAppliesTo, processStages } from "@/lib/site-content";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./reveal";

export function Process() {
  return (
    <section id="process" className="bg-ink py-20 text-ink-foreground sm:py-28 lg:py-36">
      <div className="container-site">
        <SectionHeading
          tone="dark"
          eyebrow="Our Three-Stage Design Process"
          title="From Concept to Production"
          subtitle="A structured workflow ensuring design clarity, technical accuracy and fabrication readiness."
        />

        <ol className="mt-16 lg:grid lg:grid-cols-3 lg:gap-8">
          {processStages.map((stage, index) => {
            const last = index === processStages.length - 1;
            return (
              <li key={stage.number}>
                <Reveal
                  delay={index * 140}
                  className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 lg:block"
                >
                  {/* Rail: vertical on mobile, horizontal on desktop */}
                  <div
                    className={cn(
                      "flex flex-col items-center lg:mb-8 lg:flex-row",
                      !last && "lg:-mr-8",
                    )}
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold font-display text-xl text-gold">
                      {stage.number}
                    </span>
                    {!last ? (
                      <span
                        aria-hidden="true"
                        className="w-px flex-1 bg-gold/40 lg:ml-4 lg:h-px lg:w-auto"
                      />
                    ) : null}
                  </div>

                  <div className={cn("pb-12 lg:pb-0", last && "pb-0")}>
                    <div className="border border-ink-foreground/10 bg-ink-raised">
                      <img
                        src={stage.image}
                        alt={stage.imageAlt}
                        loading="lazy"
                        width={1216}
                        height={912}
                        className="aspect-[4/3] w-full object-cover"
                      />
                      <div className="p-6 sm:p-8">
                        <p className="label-tech text-gold">Stage {stage.number}</p>
                        <h3 className="mt-3 font-display text-3xl leading-tight lg:min-h-[2.4em]">
                          {stage.title}
                        </h3>
                        <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                          {stage.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <Reveal className="mt-14 border-t border-ink-foreground/15 pt-8 lg:flex lg:items-center lg:gap-8">
          <p className="label-tech shrink-0 text-ink-muted">This workflow applies to</p>
          <ul className="mt-4 flex flex-wrap gap-2 lg:mt-0">
            {processAppliesTo.map((name) => (
              <li
                key={name}
                className="border border-ink-foreground/20 px-4 py-2 text-sm text-ink-foreground/90"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
