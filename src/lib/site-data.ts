// ---------------------------------------------------------------
// E&M Construction Company Limited — central site data
// All photography is real, sourced from Pexels / verified web
// sources. Images are representative and are never presented as
// completed E&M projects unless stated otherwise.
// ---------------------------------------------------------------

export type PageId = "home" | "about" | "services" | "products" | "projects" | "contact";

export const COMPANY = {
  name: "E&M Construction Company Limited",
  shortName: "E&M Construction",
  tagline: "Building Quality. Delivering Excellence.",
  phone: "+255 747 276 316",
  phoneRaw: "255747276316",
  whatsapp: "255747276316",
  instagram: "https://www.instagram.com/eandm_construction_compan_ltd/",
  facebook:
    "https://www.facebook.com/people/EM-Contruction-company-limited/61596709992329/?rdid=qMyDdSHrcfNgjL56&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F19yGcTvs6D%2F",
  location: "Tanzania",
};

const px = (id: number, w = 1400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const IMAGES = {
  // Hero — modern glass building against blue sky (Pexels #323705)
  heroBuilding: px(323705, 1800),
  heroBuildingSmall: px(323705, 900),
  // Company introduction — E&M engineers reviewing construction plans (official brand photo)
  introWorkers: "/intro-engineers.png",
  // About page
  blueprint: px(1109541, 1200),
  teamPlans: px(1216589, 1200),
  plastering: px(6474471, 1200),
  welder: px(585418, 1200),
  industrialWorker: px(2760241, 1200),
  // Services
  buildingConstruction: px(534220, 1200),
  civilWorks: px(8858739, 1200),
  materialsSupply: px(4481259, 1200),
  villaWhite: px(323780, 1400),
  modernHouse: px(5997993, 1400),
  commercialBuilding: px(1838640, 1400),
  // Materials (re-hosted, verified sources)
  cement:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/76bae882df9b.png",
  steel:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/61d0f04dbe8b.png",
  roofing:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/713a609e8c3f.jpg",
  bricks:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/bda003836019.jpg",
  sand: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/17307cb62b35.webp",
  timber:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/cda029c81669.jpeg",
};

// ---------------- Services ----------------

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
    slug: "house-construction",
    title: "House Construction",
    short:
      "Professional residential house construction, from foundation to completion.",
    description:
      "E&M offers pre-construction consultation to help you refine your plans before building begins. We work with you to discuss your vision, requirements, and budget, ensuring your project is set up for success from the very start. Professional residential house construction, from foundation to completion.",
    benefits: [
      "Foundation to completion management",
      "Pre-construction consultation available",
      "Clear communication throughout the project",
      "Structured, safe and organised sites",
    ],
    image: "/projects/project.jpeg",
  },
  {
    slug: "architectural-drawing",
    title: "Architectural & Building Plan Drawing",
    short:
      "Preparation of house plans and architectural drawings based on clients' requirements.",
    description:
      "E&M provides pre-construction consultation to ensure your design vision is fully understood and feasible before detailed planning begins. We collaborate with you to discuss your plans and requirements, creating comprehensive architectural drawings that bring your ideas to life. Preparation of house plans and architectural drawings based on clients' requirements.",
    benefits: [
      "Custom house plans and architectural drawings",
      "Pre-construction consultation included",
      "Tailored to clients' specific requirements",
      "Foundation for smooth project execution",
    ],
    image: IMAGES.villaWhite,
  },
  {
    slug: "materials-transportation",
    title: "Construction Materials Transportation",
    short:
      "Transportation and delivery of building materials to construction sites.",
    description:
      "E&M offers pre-construction consultation to help you plan material logistics before site work begins. We discuss your project timeline and material needs to ensure timely delivery and avoid delays. Transportation and delivery of building materials to construction sites.",
    benefits: [
      "Reliable transport to construction sites",
      "Pre-construction logistics consultation",
      "Timely delivery to avoid project delays",
      "Support for single orders and ongoing supply",
    ],
    image: IMAGES.cement,
  },
  {
    slug: "land-sales",
    title: "Land Sales",
    short:
      "Selling plots of land for residential and other property development purposes.",
    description:
      "E&M offers pre-construction consultation for land development projects. We discuss zoning, planning requirements, and development potential before you purchase, ensuring the land meets your project goals. Selling plots of land for residential and other property development purposes.",
    benefits: [
      " plots for residential and commercial development",
      "Pre-construction consultation on planning and zoning",
      "Expert guidance on development potential",
      "Support throughout the land acquisition process",
    ],
    image: "/land sale.jpg",
  },
];

// ---------------- Products ----------------

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
}

export const PRODUCT_CATEGORIES = [
  "All",
  "Cement",
  "Steel & Reinforcement",
  "Roofing",
  "Bricks & Blocks",
  "Sand & Aggregates",
  "Timber",
] as const;

export const PRODUCTS: Product[] = [
  {
    id: "cement",
    name: "Cement",
    category: "Cement",
    description:
      "Quality cement for foundations, structural works, plastering and general construction use.",
    image: IMAGES.cement,
  },
  {
    id: "steel-reinforcement",
    name: "Steel & Reinforcement Bars",
    category: "Steel & Reinforcement",
    description:
      "Reinforcement bars and steel products for concrete structures, slabs, columns and beams.",
    image: IMAGES.steel,
  },
  {
    id: "roofing-materials",
    name: "Roofing Materials",
    category: "Roofing",
    description:
      "Durable roofing sheets and related materials for residential and commercial roofs.",
    image: IMAGES.roofing,
  },
  {
    id: "bricks-blocks",
    name: "Bricks & Blocks",
    category: "Bricks & Blocks",
    description:
      "Clay bricks and concrete blocks for strong, well-finished walls and structures.",
    image: IMAGES.bricks,
  },
  {
    id: "sand-aggregates",
    name: "Sand & Aggregates",
    category: "Sand & Aggregates",
    description:
      "Construction sand and aggregates for concrete, mortar, plastering and ground works.",
    image: IMAGES.sand,
  },
  {
    id: "timber",
    name: "Timber & Building Materials",
    category: "Timber",
    description:
      "Timber for roofing structures, formwork and scaffolding, plus other building essentials.",
    image: IMAGES.timber,
  },
];

// ---------------- Projects ----------------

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

export const PROJECTS: Project[] = [
  {
    id: "stone-coated-residence",
    name: "Modern Residential Villa & Roofing",
    location: "Tanzania",
    category: "Residential",
    image: "/projects/project.jpeg",
    note: "Single-storey residential home featuring concrete block masonry, front veranda columns, and charcoal stone-coated metal roof tiling.",
  },
  {
    id: "site-walkthrough-1",
    name: "Active Building Site Walkthrough",
    location: "Tanzania",
    category: "Commercial",
    video: "/projects/project7.mp4",
    note: "On-site progress video showcasing structural masonry, column reinforcement, and active construction works by the E&M Construction team.",
  },
  {
    id: "foundation-columns",
    name: "Foundation & Reinforced Concrete Columns",
    location: "Tanzania",
    category: "Civil Works",
    image: "/projects/project6.jpeg",
    note: "Substructure excavation, pad footings, reinforced concrete column starter bars, and foundation blockwork laid out for structural stability.",
  },
  {
    id: "slab-formwork",
    name: "Suspended Slab & Beam Formwork",
    location: "Tanzania",
    category: "Commercial",
    image: "/projects/project4.jpeg",
    note: "Precision marine-board shuttering, timber joists, and steel reinforcement bars prepared for concrete beam and slab casting.",
  },
  {
    id: "site-walkthrough-2",
    name: "Multi-Storey Structural Progress",
    location: "Tanzania",
    category: "Residential",
    video: "/projects/project9.mp4",
    note: "Site inspection clip capturing ongoing multi-storey blockwork, formwork, and structural execution on an E&M Construction build.",
  },
  {
    id: "two-storey-masonry",
    name: "Two-Storey Residential Structure",
    location: "Tanzania",
    category: "Residential",
    image: "/projects/project1.jpeg",
    note: "Two-storey residential build with completed ground-floor concrete ring beam, upper-level blockwork walls, and full timber scaffolding.",
  },
  {
    id: "upper-deck-shuttering",
    name: "First-Floor Decking & Shuttering",
    location: "Tanzania",
    category: "Commercial",
    image: "/projects/project5.jpeg",
    note: "Heavy-duty timber props, marine-board beam sides, and vertical column reinforcement bars assembled for upper-floor slab casting.",
  },
  {
    id: "structural-columns-scaffolding",
    name: "Structural Masonry & Column Works",
    location: "Tanzania",
    category: "Civil Works",
    image: "/projects/project3.jpeg",
    note: "Elevated masonry piers, reinforced concrete lintels, and multi-tier timber scaffolding during structural framing.",
  },
  {
    id: "commercial-block-walls",
    name: "Multi-Bay Building Superstructure",
    location: "Tanzania",
    category: "Commercial",
    image: "/projects/project8.jpeg",
    note: "Wide-span concrete block superstructure with cast-in-place lintel beams, column formwork, and staged masonry blocks on site.",
  },
  {
    id: "upper-level-framing",
    name: "Upper-Level Blockwork & Columns",
    location: "Tanzania",
    category: "Residential",
    image: "/projects/project2.jpeg",
    note: "Elevation view of two-storey block masonry, reinforced concrete tie beams, and external scaffolding.",
  },
];

// ---------------- Navigation ----------------

export const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: "about", label: "About Us" },
  { id: "services", label: "Services" },
  { id: "products", label: "Products" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// ---------------- WhatsApp helpers ----------------

export function whatsappLink(message: string): string {
  return `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const WA_GENERAL = whatsappLink(
  "Hello E&M Construction, I would like to enquire about your building materials."
);

export const WA_QUOTE = whatsappLink(
  "Hello E&M Construction, I would like to request a quote. Please share more details about your services and materials."
);

export function waProduct(productName: string): string {
  return whatsappLink(
    `Hello E&M Construction, I would like to enquire about ${productName}. Please share the price and availability details.`
  );
}

export function waService(serviceTitle: string): string {
  return whatsappLink(
    `Hello E&M Construction, I am interested in your ${serviceTitle} service. Please share more information.`
  );
}
