import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { portfolioCategories, portfolioItems, type PortfolioCategory } from "@/lib/site-content";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./reveal";

type Filter = "All Projects" | PortfolioCategory;
const filters: Filter[] = ["All Projects", ...portfolioCategories];

export function Portfolio() {
  const [filter, setFilter] = useState<Filter>("All Projects");
  const [openId, setOpenId] = useState<string | null>(null);

  const visible =
    filter === "All Projects"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === filter);
  const openIndex = visible.findIndex((item) => item.id === openId);
  const openItem = openIndex >= 0 ? visible[openIndex] : undefined;

  const step = (direction: 1 | -1) => {
    if (openIndex < 0) return;
    const next = visible[(openIndex + direction + visible.length) % visible.length];
    if (next) setOpenId(next.id);
  };

  return (
    <section id="portfolio" className="py-20 sm:py-28 lg:py-36">
      <div className="container-site">
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected Projects"
          subtitle="A showcase of creativity, design thinking and technical expertise."
        />
        <p className="mt-5 text-sm text-muted-foreground">
          Illustrative concepts — placeholder visuals, not completed client projects.
        </p>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap gap-2"
        >
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
              className={cn(
                "min-h-11 cursor-pointer border px-4 text-sm font-medium transition-colors",
                filter === name
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-foreground/75 hover:border-foreground hover:text-foreground",
              )}
            >
              {name}
            </button>
          ))}
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item, index) => (
            <li key={item.id}>
              <Reveal delay={(index % 3) * 70}>
                <button
                  type="button"
                  onClick={() => setOpenId(item.id)}
                  aria-label={`Open image: ${item.title}, ${item.category}`}
                  className="group relative block w-full cursor-pointer overflow-hidden bg-surface text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    width={1216}
                    height={912}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/20 to-transparent opacity-90 transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-ink-foreground transition-[opacity,transform] duration-300 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">
                    <span className="min-w-0">
                      <span className="label-tech block text-gold">{item.category}</span>
                      <span className="mt-1 block font-display text-2xl leading-tight">
                        {item.title}
                      </span>
                    </span>
                    <Expand className="size-5 shrink-0" aria-hidden="true" />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={openItem !== undefined} onOpenChange={(open) => !open && setOpenId(null)}>
        {openItem ? (
          <DialogContent
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") step(1);
              if (event.key === "ArrowLeft") step(-1);
            }}
            className="w-[calc(100%-1.5rem)] max-w-5xl gap-0 rounded-none border-0 bg-ink p-0 text-ink-foreground sm:rounded-none [&>button]:right-3 [&>button]:top-3 [&>button]:rounded-full [&>button]:bg-ink [&>button]:p-2.5 [&>button]:text-ink-foreground [&>button]:opacity-100"
          >
            <img
              src={openItem.image}
              alt={openItem.alt}
              className="max-h-[72svh] w-full object-contain"
            />
            <div className="flex items-center justify-between gap-4 p-4 sm:p-6">
              <div className="min-w-0">
                <DialogDescription className="label-tech text-gold">
                  {openItem.category}
                </DialogDescription>
                <DialogTitle className="mt-1 font-display text-2xl font-normal sm:text-3xl">
                  {openItem.title}
                </DialogTitle>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous image"
                  className="flex size-11 cursor-pointer items-center justify-center border border-ink-foreground/30 transition-colors hover:border-gold hover:text-gold"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next image"
                  className="flex size-11 cursor-pointer items-center justify-center border border-ink-foreground/30 transition-colors hover:border-gold hover:text-gold"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
}
