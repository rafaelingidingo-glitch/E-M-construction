// Central content for Sedec Builders Ltd. Project-gallery photographs are
// illustrative construction imagery; link to Instagram for Sedec's own latest work.
export type PageId = "home" | "about" | "services" | "products" | "projects" | "contact";

export const COMPANY = {
  name: "SEDEC BUILDERS LTD",
  shortName: "Sedec Builders",
  tagline: "Quality. On Time. Trusted.",
  trade: "Civil & Building Contractor (Class 4)",
  phone: "+255 747 608053",
  phoneRaw: "255747608053",
  whatsapp: "255747608053",
  instagram: "https://www.instagram.com/sedecbuilders/?hl=en",
  youtube: "https://www.youtube.com/@sedecbuilders",
  facebook: "",
  location: "Tanzania",
};

const px = (id: number, w = 1400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const IMAGES = {
  heroBuilding: px(323705, 1800),
  heroBuildingSmall: px(323705, 900),
  introWorkers: px(1216589, 1200),
  blueprint: px(1109541, 1200),
  teamPlans: px(1216589, 1200),
  plastering: px(6474471, 1200),
  welder: px(585418, 1200),
  industrialWorker: px(2760241, 1200),
  buildingConstruction: px(534220, 1200),
  civilWorks: px(8858739, 1200),
  materialsSupply: px(1838640, 1200),
  villaWhite: px(323780, 1400),
  modernHouse: px(5997993, 1400),
  commercialBuilding: px(1838640, 1400),
  cement: px(4481259, 1200),
  steel: px(585418, 1200),
  roofing: px(323780, 1200),
  bricks: px(534220, 1200),
  sand: px(8858739, 1200),
  timber: px(2760241, 1200),
};

export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  benefits: string[];
  image: string;
}

export const SERVICES: Service[] = [
  {
    slug: "architectural-drawing",
    title: "House Plans & Architectural Drawings",
    short: "Modern, functional plans tailored to your site, lifestyle and project goals.",
    description: "Start with a considered design. Sedec Builders helps turn your brief into practical house plans and architectural drawings, shaped around the way you want to live and build.",
    benefits: ["Plans tailored to your needs", "Functional, thoughtful layouts", "Design support from concept to build", "A clear starting point for construction"],
    image: IMAGES.blueprint,
  },
  {
    slug: "house-construction",
    title: "Construction Works",
    short: "Professional project execution from foundations through to completion.",
    description: "From the first stages of site work to the finishing details, our team coordinates building and civil construction with a focus on quality workmanship, clear communication and agreed timelines.",
    benefits: ["Building works from foundation to completion", "Civil and structural construction", "Government and private projects", "Quality-focused, organised site delivery"],
    image: IMAGES.buildingConstruction,
  },
  {
    slug: "interior-design",
    title: "Interior Design & Finishing",
    short: "Comfortable, stylish interiors designed around your taste and everyday life.",
    description: "Bring your rooms together with practical interior design and professional finishing. We help shape comfortable, cohesive spaces that feel personal and work beautifully day to day.",
    benefits: ["Interior concepts tailored to you", "Thoughtful material and finish choices", "Comfortable, functional spaces", "Professional finishing details"],
    image: IMAGES.plastering,
  },
  {
    slug: "exterior-design",
    title: "Exterior Design & Landscaping",
    short: "Welcoming outdoor finishes and green spaces that add beauty and value.",
    description: "Create a lasting first impression with considered exterior design and landscaping. From outdoor finishes to greener spaces, we help make the area around your property feel complete.",
    benefits: ["Exterior design and finishing", "Landscaping and green spaces", "A coherent look from indoors to out", "Solutions tailored to your property"],
    image: IMAGES.villaWhite,
  },
  {
    slug: "renovation-remodeling",
    title: "Renovation & Remodeling",
    short: "Give existing spaces a fresh look with careful upgrades and quality finishes.",
    description: "Refresh, improve or rework an existing property with professional renovation and remodeling. We help you plan the updates and carry them through with care and attention to finish.",
    benefits: ["Renovations for existing homes and spaces", "Remodeling to suit changing needs", "Professional finishing", "Practical guidance throughout the work"],
    image: IMAGES.modernHouse,
  },
];

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
}

export const PRODUCT_CATEGORIES = ["All", "Design", "Construction", "Interiors", "Exterior", "Renovation"] as const;

export const PRODUCTS: Product[] = SERVICES.map((service, index) => ({
  id: service.slug,
  name: service.title,
  category: ["Design", "Construction", "Interiors", "Exterior", "Renovation"][index],
  description: service.short,
  image: service.image,
}));

export interface Project {
  id: string;
  name: string;
  location: string;
  category: string;
  image?: string;
  video?: string;
  note: string;
}

export const PROJECT_CATEGORIES = ["All", "Residential", "Commercial", "Civil Works"] as const;

// Stock photographs are illustrative, not claims about completed Sedec projects.
// Replace with approved Sedec Instagram media when the company supplies post URLs or files.
export const PROJECTS: Project[] = [
  { id: "residential-design", name: "Residential Design & Build", location: "Tanzania", category: "Residential", image: px(323780, 1400), note: "Illustrative residential design and construction. Visit Sedec Builders on Instagram for company project photos." },
  { id: "building-construction", name: "Building Construction", location: "Tanzania", category: "Commercial", image: px(534220, 1400), note: "Illustrative building construction image. Contact Sedec Builders to discuss a government or private project." },
  { id: "civil-construction", name: "Civil & Structural Works", location: "Tanzania", category: "Civil Works", image: px(8858739, 1400), note: "Illustrative civil construction image; not presented as a completed Sedec Builders project." },
  { id: "modern-home", name: "Modern Home Finishing", location: "Tanzania", category: "Residential", image: px(5997993, 1400), note: "Illustrative home and finishing inspiration. Follow Sedec Builders for authentic company updates." },
  { id: "commercial-property", name: "Commercial Building Works", location: "Tanzania", category: "Commercial", image: px(1838640, 1400), note: "Illustrative commercial construction image; enquire about Sedec Builders' Class 4 contractor services." },
  { id: "building-team", name: "Construction Planning", location: "Tanzania", category: "Civil Works", image: px(1216589, 1400), note: "Illustrative planning and construction image. See Sedec Builders' social pages for their own work." },
];

export const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: "about", label: "About Us" },
  { id: "services", label: "Services" },
  { id: "products", label: "Our Expertise" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export function whatsappLink(message: string): string {
  return `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const WA_GENERAL = whatsappLink("Hello Sedec Builders Ltd, I would like to discuss a construction project.");
export const WA_QUOTE = whatsappLink("Hello Sedec Builders Ltd, I would like to request a quote for your building or civil construction services.");
export function waProduct(productName: string): string {
  return whatsappLink(`Hello Sedec Builders Ltd, I would like to enquire about ${productName}.`);
}
export function waService(serviceTitle: string): string {
  return whatsappLink(`Hello Sedec Builders Ltd, I am interested in ${serviceTitle}. Please share more information.`);
}
