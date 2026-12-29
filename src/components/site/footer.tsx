import { Facebook, Instagram, Linkedin, Youtube, type LucideIcon } from "lucide-react";

import { navLinks, services } from "@/lib/site-content";
import { buildMailtoUrl, buildWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { Logo, WhatsAppIcon } from "./brand";

const socialIcons: Record<string, LucideIcon> = {
  Instagram,
  Facebook,
  LinkedIn: Linkedin,
  YouTube: Youtube,
};

const linkClass =
  "inline-flex min-h-9 items-center text-sm text-ink-muted transition-colors hover:text-gold";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-foreground/10 bg-ink text-ink-foreground">
      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-4">
          <Logo className="h-16 sm:h-20" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-muted">{siteConfig.intro}</p>
        </div>

        <nav aria-label="Quick links" className="lg:col-span-2">
          <h2 className="label-tech text-gold">Quick Links</h2>
          <ul className="mt-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Our services" className="lg:col-span-3">
          <h2 className="label-tech text-gold">Our Services</h2>
          <ul className="mt-4">
            {services.map((service) => (
              <li key={service.id}>
                <a href={`#${service.id}`} className={linkClass}>
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="label-tech text-gold">Contact</h2>
          <ul className="mt-4">
            {siteConfig.whatsappNumbers.map((entry) => (
              <li key={entry.number}>
                <a
                  href={buildWhatsAppUrl(siteConfig.defaultWhatsAppMessage, entry.number)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} gap-2`}
                >
                  <WhatsAppIcon className="size-4 shrink-0" />
                  {entry.display}
                  <span className="text-ink-muted/70">({entry.region})</span>
                </a>
              </li>
            ))}
            <li>
              <a href={buildMailtoUrl()} className={`${linkClass} break-all`}>
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-foreground/10">
        <div className="container-site flex flex-col gap-4 py-6 pr-24 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-muted">
            © {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.
          </p>
          <ul className="flex gap-2">
            {siteConfig.social.map((entry: { name: string; url: string }) => {
              const Icon = socialIcons[entry.name];
              if (!Icon) return null;
              const box =
                "flex size-10 items-center justify-center border border-ink-foreground/20 text-ink-muted";
              return (
                <li key={entry.name}>
                  {entry.url ? (
                    <a
                      href={entry.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={entry.name}
                      className={`${box} transition-colors hover:border-gold hover:text-gold`}
                    >
                      <Icon className="size-4" />
                    </a>
                  ) : (
                    <span
                      role="img"
                      aria-label={`${entry.name} (link coming soon)`}
                      title={`${entry.name} — link coming soon`}
                      className={`${box} opacity-50`}
                    >
                      <Icon className="size-4" />
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-4 right-4 z-30 flex size-14 items-center justify-center rounded-full bg-whatsapp text-ink-foreground shadow-[0_10px_30px_-8px_var(--ink)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp-deep sm:bottom-6 sm:right-6"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
