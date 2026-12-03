import crypto from "crypto";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

const px = (id, w = 1400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const SEED_PROJECTS = [
  {
    slug: "stone-coated-residence",
    name: "Modern Residential Villa & Roofing",
    location: "Tanzania",
    category: "Residential",
    image: "/projects/project.jpeg",
    video: null,
    note: "Single-storey residential home featuring concrete block masonry, front veranda columns, and charcoal stone-coated metal roof tiling.",
    published: true,
    sortOrder: 0,
  },
  {
    slug: "site-walkthrough-1",
    name: "Active Building Site Walkthrough",
    location: "Tanzania",
    category: "Commercial",
    image: null,
    video: "/projects/project7.mp4",
    note: "On-site progress video showcasing structural masonry, column reinforcement, and active construction works by the E&M Construction team.",
    published: true,
    sortOrder: 1,
  },
  {
    slug: "foundation-columns",
    name: "Foundation & Reinforced Concrete Columns",
    location: "Tanzania",
    category: "Civil Works",
    image: "/projects/project6.jpeg",
    video: null,
    note: "Substructure excavation, pad footings, reinforced concrete column starter bars, and foundation blockwork laid out for structural stability.",
    published: true,
    sortOrder: 2,
  },
  {
    slug: "slab-formwork",
    name: "Suspended Slab & Beam Formwork",
    location: "Tanzania",
    category: "Commercial",
    image: "/projects/project4.jpeg",
    video: null,
    note: "Precision marine-board shuttering, timber joists, and steel reinforcement bars prepared for concrete beam and slab casting.",
    published: true,
    sortOrder: 3,
  },
  {
    slug: "site-walkthrough-2",
    name: "Multi-Storey Structural Progress",
    location: "Tanzania",
    category: "Residential",
    image: null,
    video: "/projects/project9.mp4",
    note: "Site inspection clip capturing ongoing multi-storey blockwork, formwork, and structural execution on an E&M Construction build.",
    published: true,
    sortOrder: 4,
  },
  {
    slug: "two-storey-masonry",
    name: "Two-Storey Residential Structure",
    location: "Tanzania",
    category: "Residential",
    image: "/projects/project1.jpeg",
    video: null,
    note: "Two-storey residential build with completed ground-floor concrete ring beam, upper-level blockwork walls, and full timber scaffolding.",
    published: true,
    sortOrder: 5,
  },
  {
    slug: "upper-deck-shuttering",
    name: "First-Floor Decking & Shuttering",
    location: "Tanzania",
    category: "Commercial",
    image: "/projects/project5.jpeg",
    video: null,
    note: "Heavy-duty timber props, marine-board beam sides, and vertical column reinforcement bars assembled for upper-floor slab casting.",
    published: true,
    sortOrder: 6,
  },
  {
    slug: "structural-columns-scaffolding",
    name: "Structural Masonry & Column Works",
    location: "Tanzania",
    category: "Civil Works",
    image: "/projects/project3.jpeg",
    video: null,
    note: "Elevated masonry piers, reinforced concrete lintels, and multi-tier timber scaffolding during structural framing.",
    published: true,
    sortOrder: 7,
  },
  {
    slug: "commercial-block-walls",
    name: "Multi-Bay Building Superstructure",
    location: "Tanzania",
    category: "Commercial",
    image: "/projects/project8.jpeg",
    video: null,
    note: "Wide-span concrete block superstructure with cast-in-place lintel beams, column formwork, and staged masonry blocks on site.",
    published: true,
    sortOrder: 8,
  },
  {
    slug: "upper-level-framing",
    name: "Upper-Level Blockwork & Columns",
    location: "Tanzania",
    category: "Residential",
    image: "/projects/project2.jpeg",
    video: null,
    note: "Elevation view of two-storey block masonry, reinforced concrete tie beams, and external scaffolding.",
    published: true,
    sortOrder: 9,
  },
];

const SEED_IMAGES = [
  {
    key: "heroBuilding",
    label: "Homepage Hero Background",
    section: "Homepage",
    url: px(323705, 1800),
    alt: "Modern commercial building facade against a clear sky",
  },
  {
    key: "introWorkers",
    label: "Homepage Who We Are Photo",
    section: "Homepage",
    url: "/intro-engineers.png",
    alt: "E&M engineers in branded safety helmets reviewing construction plans",
  },
  {
    key: "teamPlans",
    label: "About Us Hero Banner",
    section: "About Us",
    url: px(1216589, 1200),
    alt: "Construction workers in hard hats reviewing plans on site",
  },
  {
    key: "plastering",
    label: "About Us Introduction Photo",
    section: "About Us",
    url: px(6474471, 1200),
    alt: "Worker plastering an interior wall",
  },
  {
    key: "welder",
    label: "About Us Core Values Photo",
    section: "About Us",
    url: px(585418, 1200),
    alt: "Welder at work on a construction site",
  },
  {
    key: "projectsHero",
    label: "Projects Page Hero Banner",
    section: "Projects",
    url: "/projects/project.jpeg",
    alt: "E&M Construction residential building project",
  },
  {
    key: "modernHouse",
    label: "Service: House Construction",
    section: "Services",
    url: "/projects/project.jpeg",
    alt: "Residential house construction by E&M Construction",
  },
  {
    key: "villaWhite",
    label: "Service: Architectural & Building Plan Drawing",
    section: "Services",
    url: px(323780, 1400),
    alt: "Architectural residential design",
  },
  {
    key: "cement",
    label: "Service: Materials Transportation & Cement",
    section: "Services",
    url: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/76bae882df9b.png",
    alt: "Construction cement supply",
  },
  {
    key: "landSale",
    label: "Service: Land Sales",
    section: "Services",
    url: "/land sale.jpg",
    alt: "Land plots for residential and commercial development",
  },
];

async function main() {
  // 1. Seed default Admin user
  const adminEmail = "admin@emconstruction.co.tz";
  const existingAdmin = await prisma.adminUser.findUnique({
    where: { email: adminEmail },
  });
  if (!existingAdmin) {
    await prisma.adminUser.create({
      data: {
        email: adminEmail,
        name: "E&M Administrator",
        passwordHash: hashPassword("EMAdmin@2026!"),
        role: "ADMIN",
      },
    });
    console.log("Seeded admin user:", adminEmail);
  } else {
    console.log("Admin user already exists:", adminEmail);
  }

  // 2. Seed all existing projects
  for (const proj of SEED_PROJECTS) {
    await prisma.project.upsert({
      where: { slug: proj.slug },
      update: {},
      create: proj,
    });
  }
  console.log(`Seeded ${SEED_PROJECTS.length} projects.`);

  // 3. Seed all existing site images
  for (const img of SEED_IMAGES) {
    await prisma.siteImage.upsert({
      where: { key: img.key },
      update: {},
      create: img,
    });
  }
  console.log(`Seeded ${SEED_IMAGES.length} site images.`);
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
