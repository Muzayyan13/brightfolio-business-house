import { describe, expect, it } from "vitest";

import { buildStructuredData, homeSeo } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/site-content";

describe("SEO configuration", () => {
  it("sets canonical URL and service-focused metadata", () => {
    expect(homeSeo.canonicalUrl).toBe(`${siteConfig.siteUrl}/`);
    expect(homeSeo.title).toContain(siteConfig.companyName);
    expect(homeSeo.description.toLowerCase()).toContain("website development");
    expect(homeSeo.keywords.toLowerCase()).toContain("graphic design");
    expect(homeSeo.keywords.toLowerCase()).toContain("exhibition design");
  });

  it("includes all site services in JSON-LD OfferCatalog", () => {
    const schema = buildStructuredData() as {
      "@graph": Array<{
        "@type": string;
        hasOfferCatalog?: { itemListElement: Array<{ itemOffered: { name: string } }> };
      }>;
    };
    const org = schema["@graph"].find((entry) => entry["@type"] === "ProfessionalService");
    const catalogNames = org?.hasOfferCatalog?.itemListElement.map((item) => item.itemOffered.name);

    expect(catalogNames).toEqual(services.map((service) => service.title));
  });
});
