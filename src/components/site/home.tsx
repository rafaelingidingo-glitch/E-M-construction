"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/scroll";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  PackageCheck,
  HardHat,
  HeartHandshake,
  BadgeCheck,
  Truck,
  MapPin,
  Layers,
} from "lucide-react";
import {
  IMAGES,
  PRODUCTS,
  PROJECTS,
  SERVICES,
  WA_QUOTE,
  waProduct,
  type PageId,
  type Project,
} from "@/lib/site-data";
import { Reveal, StaggerGroup, StaggerItem, ParallaxImage } from "@/components/site/motion";
import {
  ClipReveal,
  DepthParallax,
  ScrubProgress,
  WordReveal,
} from "@/components/site/reveal-effects";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}
import {
  TitleWhoWeAre,
  TitleWhatWeDo,
  TitleMaterials,
  TitleWhyUs,
  TitleFeatured,
  TitleGetInTouch,
} from "@/components/site/section-titles";

interface HomeProps {
  onNavigate: (page: PageId) => void;
  projects?: Project[];
  images?: Record<string, string>;
}

// ================================================================
// HERO — replicates the referenced ui.jpg design
// ================================================================

function Hero({ onNavigate, images }: HomeProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.18, 1.32]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.4]);

  const HERO_LINES = ["Building Quality.", "Delivering Excellence."];

  return (
    <section ref={ref} className="relative" aria-label="Welcome">
      <div className="relative overflow-hidden bg-navy">
        {/* Parallax background photo */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.img
            src={images?.heroBuilding || IMAGES.heroBuilding}
            alt="Modern commercial building facade against a clear sky"
            style={{ y: bgY, scale: bgScale }}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />
        </div>
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-gradient-to-b from-[#0b1f33]/45 via-[#0b1f33]/20 to-[#132738]/80"
          aria-hidden="true"
        />

        {/* Content */}
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="relative flex min-h-[86vh] flex-col justify-end px-5 pb-8 pt-32 sm:min-h-[90vh] sm:px-9 sm:pb-10 lg:px-12"
        >
          <div className="max-w-3xl">
            <h1 className="text-[2.6rem] font-bold leading-[1.05] text-white sm:text-6xl lg:text-[4.4rem]">
              {HERO_LINES.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1 -mb-1">
                  <motion.span
                    className="block will-change-transform"
                    initial={reduce ? false : { y: "115%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 1.1,
                      delay: 0.25 + i * 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <Reveal delay={0.5}>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                Reliable construction services and quality building materials to
                support your projects from foundation to completion.
              </p>
            </Reveal>
          </div>

          {/* Bottom row — info cards + CTA (matches ui.jpg) */}
          <div className="mt-9 flex flex-col gap-4 lg:mt-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="grid gap-3 sm:grid-cols-2 lg:max-w-xl">
              <Reveal delay={0.3} className="h-full">
                <div className="flex h-full items-start gap-3.5 rounded-2xl bg-charcoal p-4 shadow-[0_10px_30px_rgba(0,0,0,0.25)] sm:p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-cream">
                    <PackageCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-white sm:text-base">
                      Quality Materials
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/65 sm:text-[13px]">
                      From foundation to roof, we support your build with
                      dependable, quality-assured building materials.
                    </p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.4} className="h-full">
                <div className="flex h-full items-start gap-3.5 rounded-2xl bg-brand p-4 shadow-[0_10px_30px_rgba(244,115,33,0.35)] sm:p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-white sm:text-base">
                      Construction Safety
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-[13px]">
                      Ensuring the safety of our employees and the security of
                      every site we work on, every single day.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.5} direction="none" className="flex items-center justify-between gap-4 lg:justify-end">
              {/* Orange tab accent (ui.jpg detail) */}
              <span
                className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white shadow-lg lg:flex"
                aria-hidden="true"
              >
                <ArrowDown className="h-5 w-5" />
              </span>
              <button
                onClick={() => onNavigate("services")}
                className="group flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-charcoal shadow-[0_10px_30px_rgba(0,0,0,0.28)] transition-all duration-200 hover:bg-cream"
              >
                Explore Now
                <ArrowUpRight
                  className="h-4 w-4 text-brand transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </Reveal>
          </div>
        </motion.div>

        {/* Vertical scroll indicator (ui.jpg detail) */}
        <div
          className="absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
          aria-hidden="true"
        >
          <span className="text-[10px] font-semibold tracking-[0.3em] text-white/70">01</span>
          <span className="h-14 w-px bg-white/40" />
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        </div>
      </div>
    </section>
  );
}

// ================================================================
// COMPANY INTRODUCTION
// ================================================================

function Introduction({ onNavigate, images }: HomeProps) {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="intro-heading">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Photo with brand accents — cinematic clip reveal + layered depth */}
        <div className="relative">
          <DepthParallax
            speed={0.12}
            className="absolute -left-3 -top-3 h-24 w-24 sm:h-28 sm:w-28"
          >
            <div className="h-full w-full rounded-3xl bg-cream" aria-hidden="true" />
          </DepthParallax>
          <ClipReveal
            rounded="1.75rem"
            className="relative overflow-hidden rounded-[1.75rem] shadow-[0_20px_50px_rgba(34,34,34,0.12)]"
          >
            <img
              src={images?.introWorkers || IMAGES.introWorkers}
              alt="E&M engineers in branded safety helmets reviewing construction plans"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover will-change-transform"
            />
          </ClipReveal>
          <DepthParallax speed={0.3} className="absolute -bottom-4 -right-3 sm:-right-5">
            <div className="flex items-center gap-2.5 rounded-2xl bg-charcoal px-4 py-3 text-white shadow-xl">
              <HardHat className="h-5 w-5 text-brand" aria-hidden="true" />
              <span className="text-xs font-medium leading-tight sm:text-sm">
                Construction services
                <br />
                <span className="text-white/60">&amp; materials supply</span>
              </span>
            </div>
          </DepthParallax>
        </div>

        {/* Copy */}
        <div>
          <TitleWhoWeAre id="intro-heading" />
          <WordReveal
            className="mt-6 max-w-2xl text-base leading-relaxed text-mutedtxt sm:text-[17px]"
            text="E&M Construction Company Limited is a Tanzanian construction company dedicated to delivering reliable construction services and supplying quality building materials. From residential homes to commercial and civil works, we support our clients through every stage of the build — from foundation to completion."
            delay={0.15}
          />
          <Reveal delay={0.32}>
            <button
              onClick={() => onNavigate("about")}
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand"
            >
              Learn More
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ================================================================
// SERVICES
// ================================================================

function ServicesSection({ onNavigate }: HomeProps) {
  return (
    <section className="bg-cream py-16 sm:py-24" aria-labelledby="services-heading">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <TitleWhatWeDo id="services-heading" />
            <Reveal delay={0.16}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-mutedtxt">
                Construction services and material supply working together — so your
                project moves forward without delays.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <button
              onClick={() => onNavigate("services")}
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-charcoal/20 px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:border-charcoal hover:bg-white"
            >
              All Services
              <ArrowUpRight className="h-4 w-4 text-brand" aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        <StaggerGroup className="mt-10 grid gap-5 md:grid-cols-3" stagger={0.14}>
          {SERVICES.map((service, idx) => (
            <StaggerItem key={service.slug} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-white shadow-[0_6px_24px_rgba(34,34,34,0.06)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(34,34,34,0.12)]">
                <ClipReveal rounded="0" delay={(idx % 3) * 0.1}>
                  <div className="relative overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-charcoal"
                    >
                      Service
                    </span>
                  </div>
                </ClipReveal>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-charcoal sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-mutedtxt">
                    {service.short}
                  </p>
                  <button
                    onClick={() => onNavigate("services")}
                    className="group/link mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand"
                  >
                    Learn More
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

// ================================================================
// BUILDING MATERIALS
// ================================================================

function MaterialsSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="materials-heading">
      <TitleMaterials id="materials-heading" />

      <Reveal delay={0.16}>
        <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-mutedtxt">
          From cement and steel to roofing, bricks, sand and timber — we supply the
          essentials your project depends on. Request a price and we will respond promptly.
        </p>
      </Reveal>

      <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
        {PRODUCTS.map((product, idx) => (
          <StaggerItem key={product.id} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-black/5 bg-lightgrey transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(34,34,34,0.12)]">
              <ClipReveal rounded="0" delay={(idx % 3) * 0.08}>
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </ClipReveal>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-bold text-charcoal sm:text-lg">
                  {product.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-mutedtxt">
                  {product.description}
                </p>
                <a
                  href={waProduct(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand"
                >
                  Request Price
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}

// ================================================================
// WHY CHOOSE US — sticky scrolling section
// ================================================================

const VALUE_POINTS = [
  {
    icon: BadgeCheck,
    title: "Quality-Focused Solutions",
    text: "We pay attention to detail on every build, using sound construction methods and quality materials that stand the test of time.",
    accent: "bg-cream",
    iconColor: "text-brand",
  },
  {
    icon: Truck,
    title: "Reliable Material Supply",
    text: "Our materials supply keeps your site moving — cement, steel, roofing, bricks, sand and timber delivered dependably when you need them.",
    accent: "bg-sage",
    iconColor: "text-charcoal",
  },
  {
    icon: HardHat,
    title: "Professional Service",
    text: "From first enquiry to project completion, you deal with a team that communicates clearly, plans properly and respects your site.",
    accent: "bg-steel",
    iconColor: "text-white",
  },
  {
    icon: HeartHandshake,
    title: "Customer-Focused Approach",
    text: "Every project is different. We listen to what you need and shape our services and supply around your goals, timeline and budget.",
    accent: "bg-charcoal",
    iconColor: "text-brand",
  },
];

function WhyChooseUs() {
  const cardsRef = useRef<HTMLDivElement | null>(null);

  return (
    <section className="bg-lightgrey py-16 sm:py-24" aria-labelledby="why-heading">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        {/* Sticky heading column */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <TitleWhyUs id="why-heading" />
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-mutedtxt">
              Choosing the right construction partner is about trust. Here is what
              working with E&amp;M Construction Company Limited gives you.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <a
              href={WA_QUOTE}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Discuss Your Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        {/* Scrolling value cards — with scrub-driven progress rail */}
        <div ref={cardsRef} className="relative flex flex-col gap-5">
          {/* progress rail (desktop) */}
          <div
            className="absolute -left-6 top-2 hidden h-[calc(100%-1rem)] w-[2px] bg-charcoal/10 lg:block"
            aria-hidden="true"
          >
            <ScrubProgress
              vertical
              triggerRef={cardsRef}
              start="top 62%"
              end="bottom 65%"
              className="h-full w-full bg-brand"
            />
          </div>
          {VALUE_POINTS.map((point, i) => (
            <Reveal key={point.title} delay={i * 0.06}>
              <article className="group flex items-start gap-5 rounded-[1.5rem] bg-white p-5 shadow-[0_6px_24px_rgba(34,34,34,0.05)] transition-all duration-300 hover:shadow-[0_16px_40px_rgba(34,34,34,0.10)] sm:p-7">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${point.accent} ${point.iconColor} transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14`}
                >
                  <point.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-charcoal sm:text-xl">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mutedtxt sm:text-[15px]">
                    {point.text}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ================================================================
// FEATURED PROJECTS — pinned horizontal gallery driven by
// vertical scrolling (GSAP ScrollTrigger + scrub)
// ================================================================

function FeaturedProjects({ onNavigate, projects = PROJECTS }: HomeProps) {
  const featured = projects.slice(0, 6);
  const sectionRef = useRef<HTMLElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [reduced] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const wrap = wrapRef.current;
      if (!track || !wrap) return;

      const distance = () => Math.max(0, track.scrollWidth - wrap.clientWidth);

      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              gsap.set(progressRef.current, { scaleX: self.progress });
            }
          },
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-white py-16 sm:py-20"
      aria-labelledby="projects-heading"
    >
      {/* Header */}
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <TitleFeatured id="projects-heading" />
            <Reveal delay={0.16}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-mutedtxt">
                A selection of real on-site photographs and videos from our residential,
                commercial, and structural works.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <button
              onClick={() => onNavigate("projects")}
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-charcoal/20 px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:border-charcoal hover:bg-lightgrey"
            >
              View All Projects
              <ArrowUpRight className="h-4 w-4 text-brand" aria-hidden="true" />
            </button>
          </Reveal>
        </div>
      </div>

      {/* Horizontal track — moves sideways as you scroll down */}
      <div
        ref={wrapRef}
        className={
          reduced
            ? "mt-10 overflow-x-auto no-scrollbar sm:mt-14"
            : "mt-10 overflow-hidden sm:mt-14"
        }
      >
        <div
          ref={trackRef}
          className={`flex w-max gap-5 px-5 will-change-transform sm:px-8 ${
            reduced ? "snap-x snap-mandatory" : ""
          }`}
        >
          {featured.map((project, i) => (
            <figure
              key={project.id}
              className={`group relative h-[380px] w-[82vw] max-w-[560px] shrink-0 snap-center overflow-hidden rounded-[1.5rem] sm:h-[440px] sm:w-[520px] ${
                i % 2 === 1 ? "sm:mt-8" : ""
              }`}
            >
              {project.video ? (
                <video
                  src={project.video}
                  muted
                  autoPlay
                  loop
                  playsInline
                  aria-label={project.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                    i === 0
                      ? "bg-brand text-white"
                      : "bg-white/90 text-charcoal"
                  }`}
                >
                  {project.category}
                </span>
                <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                  {project.name}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-white/70 sm:text-sm">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {project.location}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Gallery progress + honesty note */}
      <div className="mx-auto mt-8 w-full max-w-6xl px-5 sm:px-8">
        <div className="h-px w-full bg-charcoal/10" aria-hidden="true">
          <div
            ref={progressRef}
            className="h-full w-full origin-left scale-x-0 bg-brand"
            style={{ willChange: "transform" }}
          />
        </div>
        <Reveal delay={0.1}>
          <p className="mt-5 flex items-center gap-2 text-xs text-mutedtxt">
            <Layers className="h-3.5 w-3.5 text-steel-deep" aria-hidden="true" />
            Authentic on-site photographs and videos from E&amp;M Construction projects.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

// ================================================================
// CTA
// ================================================================

function CtaSection({ onNavigate }: HomeProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  // Fluid light → dark transition: the charcoal panel un-clips and
  // settles while its glow accents drift at a slower depth layer.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        { clipPath: "inset(12% 9% 12% 9% round 40px)", scale: 0.96 },
        {
          clipPath: "inset(0% 0% 0% 0% round 32px)",
          scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: panelRef.current,
            start: "top 90%",
            end: "top 38%",
            scrub: 0.8,
          },
        }
      );
      gsap.to("[data-glow='1']", {
        yPercent: -26,
        ease: "none",
        scrollTrigger: {
          trigger: panelRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to("[data-glow='2']", {
        yPercent: 22,
        ease: "none",
        scrollTrigger: {
          trigger: panelRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, panelRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="px-5 pb-16 pt-6 sm:px-8 sm:pb-24" aria-labelledby="cta-heading">
      <div
        ref={panelRef}
        className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-[2rem] bg-charcoal px-6 py-14 text-center sm:px-12 sm:py-20"
        style={{ willChange: "clip-path, transform" }}
      >
        {/* soft brand glow accents — depth layer */}
        <div
          data-glow="1"
          className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-brand/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          data-glow="2"
          className="absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-sage/15 blur-3xl"
          aria-hidden="true"
        />

        <Reveal direction="none" className="relative">
          <TitleGetInTouch id="cta-heading" />
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70">
            Have a construction project or need quality building materials? Get
            in touch with our team today.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              onClick={() => onNavigate("contact")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-dark sm:w-auto"
            >
              Request a Quote
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={WA_QUOTE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
            >
              Chat on WhatsApp
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ================================================================
// HOME PAGE
// ================================================================

export function Home(props: HomeProps) {
  return (
    <>
      <Hero {...props} />
      <Introduction {...props} />
      <ServicesSection {...props} />
      <MaterialsSection />
      <WhyChooseUs />
      <FeaturedProjects {...props} />
      <CtaSection {...props} />
    </>
  );
}
