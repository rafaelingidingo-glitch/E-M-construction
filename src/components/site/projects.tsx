"use client";

import { useMemo, useState } from "react";
import { MapPin, Layers, ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  WA_QUOTE,
  type PageId,
  type Project,
} from "@/lib/site-data";
import { PageHero, SectionHeading } from "@/components/site/page-hero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/motion";

interface ProjectsPageProps {
  onNavigate: (page: PageId) => void;
  projects?: Project[];
  images?: Record<string, string>;
}

export function ProjectsPage({
  onNavigate,
  projects = PROJECTS,
  images,
}: ProjectsPageProps) {
  const [category, setCategory] = useState<string>("All");
  const [activeId, setActiveId] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      projects.filter((p) => category === "All" || p.category === category),
    [category, projects]
  );

  const active = projects.find((p) => p.id === activeId) ?? null;

  return (
    <>
      <PageHero
        title="Our Project Gallery."
        subtitle="A portfolio of our ongoing and completed residential, commercial, and structural works across Tanzania."
        image={images?.projectsHero || "/projects/project.jpeg"}
        alt="E&M Construction residential building project"
      />

      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20" aria-labelledby="portfolio">
        <SectionHeading
          title="From Homes to Infrastructure."
          description="Filter the gallery by project category and open any project for details."
        />

        {/* Category filters */}
        <Reveal delay={0.15}>
          <div
            className="nice-scroll mt-9 flex max-w-full gap-2 overflow-x-auto pb-1"
            role="group"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
                className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                  category === cat
                    ? "bg-charcoal text-white"
                    : "border border-black/10 bg-white text-mutedtxt hover:border-charcoal hover:text-charcoal"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Gallery */}
        <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.09}>
          {filtered.map((project, i) => (
            <StaggerItem
              key={project.id}
              className={i === 0 ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : "h-full"}
            >
              <button
                onClick={() => setActiveId(project.id)}
                className="group relative block h-full w-full min-h-[260px] overflow-hidden rounded-[1.5rem] text-left focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                aria-haspopup="dialog"
                aria-label={`View details of ${project.name}`}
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
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-charcoal">
                  {project.category}
                </span>
                <span className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-3 p-5">
                  <span>
                    <span className="block text-base font-bold text-white sm:text-lg">
                      {project.name}
                    </span>
                    <span className="mt-1 flex items-center gap-1.5 text-xs text-white/70">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {project.location}
                    </span>
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal delay={0.1}>
          <p className="mt-6 flex items-center gap-2 text-xs text-mutedtxt">
            <Layers className="h-3.5 w-3.5 text-steel-deep" aria-hidden="true" />
            Authentic on-site photographs and videos from E&amp;M Construction projects.
          </p>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="px-5 pb-16 sm:px-8 sm:pb-24" aria-labelledby="projects-cta">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-5 rounded-[2rem] bg-cream px-7 py-10 sm:flex-row sm:items-center sm:px-10">
          <div>
            <h2 id="projects-cta" className="text-xl font-bold text-charcoal sm:text-2xl">
              Have a project in mind?
            </h2>
            <p className="mt-1.5 text-sm text-mutedtxt">
              Let&apos;s discuss how E&amp;M Construction can bring it to life.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => onNavigate("contact")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Request a Quote
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Project detail dialog */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setActiveId(null)}
            role="dialog"
            aria-modal="true"
            aria-label={active.name}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative w-full max-w-3xl overflow-hidden rounded-[1.75rem] bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveId(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-md transition-colors hover:bg-brand hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
              {active.video ? (
                <video
                  src={active.video}
                  muted
                  autoPlay
                  loop
                  playsInline
                  aria-label={active.name}
                  className="aspect-[16/9] w-full object-cover"
                />
              ) : (
                <img
                  src={active.image}
                  alt={active.name}
                  className="aspect-[16/9] w-full object-cover"
                />
              )}
              <div className="p-6 sm:p-8">
                <span className="rounded-full bg-cream px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-charcoal">
                  {active.category}
                </span>
                <h3 className="mt-3 text-2xl font-bold text-charcoal">{active.name}</h3>
                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-mutedtxt">
                  <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
                  {active.location}
                </p>
                <p className="mt-4 rounded-2xl bg-lightgrey p-4 text-sm leading-relaxed text-mutedtxt">
                  {active.note}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    onClick={() => {
                      setActiveId(null);
                      onNavigate("contact");
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                  >
                    Start a Similar Project
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href={WA_QUOTE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:border-charcoal"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
