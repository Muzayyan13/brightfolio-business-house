import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/about";
import { Contact } from "@/components/site/contact";
import { FloatingWhatsApp, SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Portfolio } from "@/components/site/portfolio";
import { Process } from "@/components/site/process";
import { Services } from "@/components/site/services";
import { WhyChooseUs } from "@/components/site/why";
import { buildStructuredData, homeSeo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: homeSeo.title },
      { name: "description", content: homeSeo.description },
      { name: "keywords", content: homeSeo.keywords },
      { property: "og:title", content: homeSeo.title },
      { property: "og:description", content: homeSeo.description },
      { property: "og:url", content: homeSeo.canonicalUrl },
      { property: "og:type", content: "website" },
      { property: "og:image", content: homeSeo.ogImageUrl },
      { property: "og:image:alt", content: homeSeo.ogImageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: homeSeo.title },
      { name: "twitter:description", content: homeSeo.description },
      { name: "twitter:image", content: homeSeo.ogImageUrl },
    ],
    links: [{ rel: "canonical", href: homeSeo.canonicalUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(buildStructuredData()),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Services />
        <Process />
        <Portfolio />
        <WhyChooseUs />
        <Contact />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </>
  );
}
