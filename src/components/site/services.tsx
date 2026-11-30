import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { services, type Service } from "@/lib/site-content";
import { buildServiceWhatsAppUrl } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./brand";
import { Reveal, SectionHeading } from "./reveal";

function Deliverables({ items, className }: { items: string[]; className?: string }) {
  return (
    <ol className={cn("space-y-2", className)}>
      {items.map((item, index) => (
        <li key={item} className="grid grid-cols-[1.5rem_minmax(0,1fr)] text-sm leading-snug">
          <span className="font-semibold text-gold-deep">{index + 1}.</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

function ServiceCard({ service, onOpen }: { service: Service; onOpen: () => void }) {
  return (
    <article
      onClick={onOpen}
      className="group flex h-full cursor-pointer flex-col border border-border bg-card transition-[border-color,box-shadow] duration-300 hover:border-foreground/40 hover:shadow-[0_24px_48px_-28px_var(--foreground)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          width={1216}
          height={912}
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="label-tech absolute left-0 top-0 bg-ink px-3 py-2 text-gold">
          {service.number}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-3xl leading-tight">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onOpen();
            }}
            className="cursor-pointer text-left underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-hidden"
            aria-label={`View details: ${service.title}`}
          >
            {service.title}
          </button>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.description}</p>

        <p className="label-tech mt-6 text-muted-foreground">Key deliverables</p>
        <Deliverables items={service.deliverables} className="mt-3" />

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-7">
          <Button asChild variant="ink" size="cta">
            <a
              href={buildServiceWhatsAppUrl(service.title)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              aria-label={`Enquire Now: ${service.title}`}
            >
              Enquire Now
            </a>
          </Button>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground/70 transition-colors group-hover:text-foreground">
            Details
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}

export function Services() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = services.find((service) => service.id === activeId);

  return (
    <section id="services" className="bg-surface py-20 sm:py-28 lg:py-36">
      <div className="container-site">
        <SectionHeading
          eyebrow="Our Services"
          title="Our Expertise"
          subtitle="Complete creative and technical solutions under one roof."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          {services.map((service, index) => (
            <li
              key={service.id}
              className={cn(
                index < 3 ? "lg:col-span-4" : "lg:col-span-3",
                index === services.length - 1 && "md:col-span-2 lg:col-span-3",
              )}
            >
              <Reveal delay={(index % 3) * 80} className="h-full">
                <ServiceCard service={service} onOpen={() => setActiveId(service.id)} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={active !== undefined} onOpenChange={(open) => !open && setActiveId(null)}>
        {active ? (
          <DialogContent className="grid max-h-[92svh] w-[calc(100%-1.5rem)] max-w-4xl gap-0 overflow-y-auto rounded-none p-0 sm:rounded-none md:grid-cols-2 [&>button]:right-3 [&>button]:top-3 [&>button]:rounded-full [&>button]:bg-background [&>button]:p-2.5 [&>button]:opacity-100">
            <img
              src={active.image}
              alt={active.imageAlt}
              width={1216}
              height={912}
              className="aspect-[4/3] w-full object-cover md:aspect-auto md:h-full"
            />
            <div className="p-6 sm:p-9">
              <p className="label-tech text-gold-deep">Service {active.number}</p>
              <DialogTitle className="mt-3 font-display text-4xl font-normal leading-tight">
                {active.title}
              </DialogTitle>
              <DialogDescription className="mt-4 text-base leading-relaxed text-muted-foreground">
                {active.description}
              </DialogDescription>

              <p className="label-tech mt-8 text-muted-foreground">Deliverables</p>
              <Deliverables items={active.deliverables} className="mt-4 space-y-3" />

              {active.usesProcess ? (
                <p className="mt-6 border-l-2 border-gold pl-4 text-sm leading-relaxed text-muted-foreground">
                  Delivered through our three-stage process: concept, client approval and
                  production.
                </p>
              ) : null}

              <Button asChild variant="whatsapp" size="cta" className="mt-8 w-full">
                <a
                  href={buildServiceWhatsAppUrl(active.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  Enquire on WhatsApp
                </a>
              </Button>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
}
