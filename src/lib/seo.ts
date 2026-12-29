import { siteConfig } from "./site-config";
import { services } from "./site-content";

const serviceKeywords = [
  "website development",
  "business website development",
  "responsive website design",
  "static website development",
  "landing page development",
  "website maintenance and updates",
  "graphic design",
  "social media advertisement posters",
  "promotional graphics",
  "social media advertisement videos",
  "brand visibility creatives",
  "exhibition design",
  "signage design",
  "joinery design",
  "visual merchandising",
  "custom furniture design",
  "concept 3D drawing",
  "technical drawing for client approval",
  "production drawing for fabrication",
  "Skalaup",
];

export const homeSeo = {
  title: `${siteConfig.companyName} | Exhibition Design, Signage & Web Development`,
  description:
    "Skalaup delivers website development, graphic design, exhibition design, signage, joinery, visual merchandising, custom furniture & technical 3D drawings.",
  keywords: serviceKeywords.join(", "),
  canonicalUrl: `${siteConfig.siteUrl}/`,
  ogImageUrl: `${siteConfig.siteUrl}/og-image.jpg`,
  ogImageAlt: `${siteConfig.companyName} — Exhibition, Signage & Creative Design`,
} as const;

/** Schema.org JSON-LD graph for search engines, derived from siteConfig and services. */
export function buildStructuredData(): Record<string, unknown> {
  const sameAs = siteConfig.social.map((entry) => entry.url).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.siteUrl}/#website`,
        url: homeSeo.canonicalUrl,
        name: siteConfig.companyName,
        publisher: { "@id": siteConfig.siteUrl + "/#organization" },
        inLanguage: "en",
        description: homeSeo.description,
      },
      {
        "@type": "WebPage",
        "@id": siteConfig.siteUrl + "/#webpage",
        url: homeSeo.canonicalUrl,
        name: homeSeo.title,
        description: homeSeo.description,
        isPartOf: { "@id": siteConfig.siteUrl + "/#website" },
        about: { "@id": siteConfig.siteUrl + "/#organization" },
        image: homeSeo.ogImageUrl,
        inLanguage: "en",
      },
      {
        "@type": "ProfessionalService",
        image: homeSeo.ogImageUrl,
        "@id": `${siteConfig.siteUrl}/#organization`,
        name: siteConfig.companyName,
        url: homeSeo.canonicalUrl,
        email: siteConfig.email,
        telephone: `+${siteConfig.whatsappNumbers[0].number}`,
        description: siteConfig.intro,
        areaServed: [
          { "@type": "Country", name: "United Arab Emirates" },
          { "@type": "Country", name: "India" },
        ],
        contactPoint: siteConfig.whatsappNumbers.map((entry) => ({
          "@type": "ContactPoint",
          telephone: `+${entry.number}`,
          contactType: "customer service",
          areaServed: entry.region,
          availableLanguage: ["English"],
        })),
        ...(sameAs.length > 0 ? { sameAs } : {}),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${siteConfig.companyName} Services`,
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              url: homeSeo.canonicalUrl + "#" + service.id,
              image: new URL(service.image, homeSeo.canonicalUrl).href,
              description: service.description,
              serviceType: service.deliverables,
              provider: { "@id": `${siteConfig.siteUrl}/#organization` },
            },
          })),
        },
      },
    ],
  };
}
