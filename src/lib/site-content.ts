/**
 * Site content. To replace a placeholder picture, drop the new file into
 * src/assets with the same file name, or change the import below.
 */
import heroImage from "@/assets/hero-exhibition.jpg";
import aboutImage from "@/assets/about-studio.jpg";
import exhibition1 from "@/assets/service-exhibition.jpg";
import exhibition2 from "@/assets/portfolio-exhibition-2.jpg";
import signage1 from "@/assets/service-signage.jpg";
import signage2 from "@/assets/portfolio-signage-2.jpg";
import joinery1 from "@/assets/service-joinery.jpg";
import joinery2 from "@/assets/portfolio-joinery-2.jpg";
import merch1 from "@/assets/service-visual-merchandising.jpg";
import merch2 from "@/assets/portfolio-visual-merchandising-2.jpg";
import furniture1 from "@/assets/service-furniture.jpg";
import furniture2 from "@/assets/portfolio-furniture-2.jpg";
import graphic1 from "@/assets/service-graphic-design.jpg";
import graphic2 from "@/assets/portfolio-graphic-design-2.jpg";
import web1 from "@/assets/service-website-development.jpg";
import web2 from "@/assets/portfolio-website-development-2.jpg";
import exhibition3 from "@/assets/portfolio-exhibition-3.jpg";
import signage3 from "@/assets/portfolio-signage-3.jpg";
import joinery3 from "@/assets/portfolio-joinery-3.jpg";
import merch3 from "@/assets/portfolio-visual-merchandising-3.jpg";
import furniture3 from "@/assets/portfolio-furniture-3.jpg";
import processConcept from "@/assets/process-concept-3d.jpg";
import processTechnical from "@/assets/process-technical-drawing.jpg";
import processProduction from "@/assets/process-production-drawing.jpg";

export { heroImage, aboutImage };

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Process", href: "#process" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
] as const;

export const aboutHighlights = [
  { title: "Creative Thinking", text: "Ideas shaped around your brand, space and audience." },
  { title: "Technical Accuracy", text: "Dimensions, materials and details resolved on paper first." },
  { title: "Client-Focused Solutions", text: "Clear communication and approvals at every stage." },
] as const;

const drawingDeliverables = [
  "Concept 3D Drawing",
  "Technical Drawing for Client Approval",
  "Production Drawing for Fabrication",
];

export type Service = {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  /** True when the three-stage drawing process applies to this service. */
  usesProcess: boolean;
};

export const services: Service[] = [
  {
    id: "exhibition",
    number: "01",
    title: "Exhibition Design",
    description:
      "Creative exhibition space design solutions that transform concepts into engaging and functional environments.",
    deliverables: drawingDeliverables,
    image: exhibition1,
    imageAlt: "Exhibition stand with charcoal structure, lit display walls and a timber counter",
    usesProcess: true,
  },
  {
    id: "signage",
    number: "02",
    title: "Signage Design",
    description:
      "Professional signage design solutions that improve brand identity, visibility and communication.",
    deliverables: drawingDeliverables,
    image: signage1,
    imageAlt: "Backlit brass dimensional signage mounted on a dark stone facade",
    usesProcess: true,
  },
  {
    id: "joinery",
    number: "03",
    title: "Joinery Design",
    description:
      "Functional and aesthetically appealing joinery solutions with accurate technical detailing.",
    deliverables: drawingDeliverables,
    image: joinery1,
    imageAlt: "Fitted oak wall cabinetry with lit shelves beside a stone reception counter",
    usesProcess: true,
  },
  {
    id: "visual-merchandising",
    number: "04",
    title: "Visual Merchandising",
    description:
      "Creative retail presentation and display solutions designed to improve customer experience and brand visibility.",
    deliverables: drawingDeliverables,
    image: merch1,
    imageAlt: "Retail display with stepped off-white plinths, products and brass rails",
    usesProcess: true,
  },
  {
    id: "custom-furniture",
    number: "05",
    title: "Custom Furniture",
    description:
      "Custom-designed furniture solutions tailored to individual requirements, functionality and aesthetics.",
    deliverables: drawingDeliverables,
    image: furniture1,
    imageAlt: "Custom walnut lounge chair with charcoal upholstery and a matching side table",
    usesProcess: true,
  },
  {
    id: "graphic-design",
    number: "06",
    title: "Graphic Design",
    description:
      "Creative digital design solutions that help businesses communicate effectively and improve brand visibility.",
    deliverables: [
      "Social Media Advertisement Posters",
      "Promotional Graphics",
      "Social Media Advertisement Videos",
      "Brand Visibility Creatives",
    ],
    image: graphic1,
    imageAlt: "Printed graphic design pieces with bold geometric shapes and colour swatches",
    usesProcess: false,
  },
  {
    id: "website-development",
    number: "07",
    title: "Website Development",
    description:
      "Modern, responsive and professional websites designed to strengthen your business's digital presence.",
    deliverables: [
      "Business Website Development",
      "Responsive Website Design",
      "Static Website Development",
      "Landing Page Development",
      "Website Maintenance and Updates",
    ],
    image: web1,
    imageAlt: "Laptop and phone showing a clean responsive website layout",
    usesProcess: false,
  },
];

export const processStages = [
  {
    number: "01",
    title: "Concept 3D Drawing",
    description:
      "Transform initial ideas into detailed 3D visualizations, allowing clients to understand the proposed design, appearance and overall concept.",
    image: processConcept,
    imageAlt: "3D concept model of an exhibition stand",
  },
  {
    number: "02",
    title: "Technical Drawing for Client Approval",
    description:
      "Prepare detailed technical drawings with dimensions, specifications and design information for review and client approval.",
    image: processTechnical,
    imageAlt: "Technical drawing sheet with dimension lines, a steel ruler and a pencil",
  },
  {
    number: "03",
    title: "Production Drawing for Fabrication",
    description:
      "Develop accurate production drawings containing the necessary details to support fabrication and execution.",
    image: processProduction,
    imageAlt: "Workshop bench with a display unit being assembled beside detail drawings",
  },
] as const;

export const processAppliesTo = services.filter((s) => s.usesProcess).map((s) => s.title);

export const portfolioCategories = [
  "Exhibition",
  "Signage",
  "Joinery",
  "Visual Merchandising",
  "Custom Furniture",
  "Graphic Design",
  "Website Development",
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number];

export type PortfolioItem = {
  id: string;
  title: string;
  category: PortfolioCategory;
  image: string;
  alt: string;
};

/** Placeholder visuals. Swap `image` and `title` for real project photography. */
export const portfolioItems: PortfolioItem[] = [
  { id: "p1", title: "Island Exhibition Stand", category: "Exhibition", image: exhibition2, alt: "Island exhibition stand with a suspended lighting ring" },
  { id: "p2", title: "Facade Signage Concept", category: "Signage", image: signage1, alt: "Backlit brass facade signage on dark stone" },
  { id: "p3", title: "Reception Wall Joinery", category: "Joinery", image: joinery1, alt: "Oak wall cabinetry with a stone reception counter" },
  { id: "p4", title: "Window Display Concept", category: "Visual Merchandising", image: merch1, alt: "Retail window display with stepped plinths" },
  { id: "p5", title: "Dining Table and Bench", category: "Custom Furniture", image: furniture2, alt: "Pale oak dining table with a steel base and matching bench" },
  { id: "p6", title: "Poster Series", category: "Graphic Design", image: graphic2, alt: "Three framed geometric posters on a charcoal wall" },
  { id: "p7", title: "Responsive Business Website", category: "Website Development", image: web2, alt: "Desktop monitor and tablet showing a responsive website layout" },
  { id: "p8", title: "Trade Show Stand", category: "Exhibition", image: exhibition1, alt: "Trade show stand with lit display walls" },
  { id: "p9", title: "Wayfinding Totem", category: "Signage", image: signage2, alt: "Slim charcoal wayfinding totem with brass arrow panels" },
  { id: "p10", title: "Slatted Lounge Seating", category: "Joinery", image: joinery2, alt: "Dark oak slatted wall with built-in bench seating" },
  { id: "p11", title: "In-Store Display Island", category: "Visual Merchandising", image: merch2, alt: "Tiered travertine retail display island" },
  { id: "p12", title: "Lounge Chair and Side Table", category: "Custom Furniture", image: furniture1, alt: "Walnut lounge chair with a side table" },
  { id: "p13", title: "Brand Print Collateral", category: "Graphic Design", image: graphic1, alt: "Printed brand graphics laid out on a desk" },
  { id: "p14", title: "Landing Page Layout", category: "Website Development", image: web1, alt: "Laptop and phone showing a landing page layout" },
  { id: "p15", title: "Convention Hall Stand Concept", category: "Exhibition", image: exhibition3, alt: "Exhibition booth with a timber reception counter in a convention hall" },
  { id: "p16", title: "Shopfront Sign Concept", category: "Signage", image: signage3, alt: "Charcoal shopfront with halo-lit brass signage at early evening" },
  { id: "p17", title: "Walnut Reception Concept", category: "Joinery", image: joinery3, alt: "Walnut reception desk and fitted wall joinery in natural daylight" },
  { id: "p18", title: "Boutique Display Concept", category: "Visual Merchandising", image: merch3, alt: "Boutique shelving and product display under warm track lighting" },
  { id: "p19", title: "Slatted Sideboard Concept", category: "Custom Furniture", image: furniture3, alt: "Oak sideboard with slatted doors and slim steel legs" },
];

export const whyChooseUs = [
  { icon: "sparkles", title: "Creative Excellence", text: "Original concepts that give every space and brand a distinct presence." },
  { icon: "ruler", title: "Technical Precision", text: "Accurate dimensions, specifications and detailing in every drawing." },
  { icon: "file-check", title: "Production-Ready Documentation", text: "Drawings prepared with the detail fabricators need to build." },
  { icon: "layers", title: "Multiple Services Under One Roof", text: "Design, technical drawings, graphics and websites from one team." },
  { icon: "handshake", title: "Client-Focused Approach", text: "Your requirements, feedback and approvals guide each stage." },
  { icon: "badge-check", title: "Quality and Attention to Detail", text: "Careful review of every line, finish and deliverable." },
] as const;
