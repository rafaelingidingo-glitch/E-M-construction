"use client";

import { ArrowRight, Target, Eye, HeartHandshake, ShieldCheck, Compass } from "lucide-react";
import { IMAGES, WA_QUOTE, type PageId } from "@/lib/site-data";
import { PageHero, SectionHeading } from "@/components/site/page-hero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/motion";

interface AboutProps {
  onNavigate: (page: PageId) => void;
  images?: Record<string, string>;
}

const CORE_VALUES = [
  {
    icon: Target,
    title: "Quality",
    text: "We hold ourselves to a high standard of workmanship and materials on every project, big or small.",
  },
  {
    icon: HeartHandshake,
    title: "Reliability",
    text: "Clients rely on us to show up, deliver on time and keep our commitments — on site and on supply.",
  },
  {
    icon: ShieldCheck,
    title: "Safety",
    text: "We put the safety of our people and everyone around our sites first, every day.",
  },
  {
    icon: Compass,
    title: "Integrity",
    text: "We communicate honestly, price fairly and do what we say we will do.",
  },
];

export function About({ onNavigate, images }: AboutProps) {
  const teamPlansImg = images?.teamPlans || IMAGES.teamPlans;
  const plasteringImg = images?.plastering || IMAGES.plastering;
  const welderImg = images?.welder || IMAGES.welder;

  return (
    <>
      <PageHero
        title="Your Trusted Partner in Construction."
        subtitle="E&M Construction Company Limited — construction services and quality building materials, from foundation to completion."
        image={teamPlansImg}
        alt="Construction workers in hard hats reviewing plans on site"
      />

      {/* Introduction — two column */}
      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="about-intro">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              title="Built on Reliability. Driven by Quality."
              description="E&M Construction Company Limited is a Tanzanian construction company offering two connected strengths: dependable construction services and a reliable supply of quality building materials."
            />
            <Reveal delay={0.22}>
              <p className="mt-4 text-base leading-relaxed text-mutedtxt">
                We work with homeowners, developers and institutions on building
                construction, civil engineering and construction works, and
                building material supply. Whether we are building for you or
                supplying your site, our aim is the same — help your project move
                forward smoothly, safely and to a standard you are proud of.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="mt-4 text-base leading-relaxed text-mutedtxt">
                Our approach is practical and hands-on: understand the project,
                plan it properly, use quality materials, and keep communication
                open from the first day to the last.
              </p>
            </Reveal>
          </div>

          <Reveal direction="left" className="relative">
            <div className="absolute -right-3 -top-3 h-24 w-24 rounded-3xl bg-sage sm:h-28 sm:w-28" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[1.75rem] shadow-[0_20px_50px_rgba(34,34,34,0.12)]">
              <img
                src={plasteringImg}
                alt="Worker plastering an interior wall"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-cream py-16 sm:py-24" aria-labelledby="mission-vision">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <SectionHeading
            title="Our Mission & Vision"
            align="center"
          />
          <StaggerGroup className="mt-12 grid gap-6 lg:grid-cols-2" stagger={0.16}>
            <StaggerItem className="h-full">
              <article className="h-full rounded-[1.75rem] bg-white p-7 shadow-[0_8px_30px_rgba(34,34,34,0.07)] sm:p-9">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-charcoal sm:text-2xl">Our Mission</h3>
                <p className="mt-3 text-sm leading-relaxed text-mutedtxt sm:text-[15px]">
                  To provide reliable construction services and quality building
                  materials that help our clients build with confidence —
                  delivering good workmanship, honest service and timely supply
                  on every project.
                </p>
              </article>
            </StaggerItem>
            <StaggerItem className="h-full">
              <article className="h-full rounded-[1.75rem] bg-white p-7 shadow-[0_8px_30px_rgba(34,34,34,0.07)] sm:p-9">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-steel text-white">
                  <Eye className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-charcoal sm:text-2xl">Our Vision</h3>
                <p className="mt-3 text-sm leading-relaxed text-mutedtxt sm:text-[15px]">
                  To be a trusted name in Tanzania&apos;s construction industry —
                  recognised for quality-focused building, dependable material
                  supply and a customer-first approach on every site we serve.
                </p>
              </article>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* Core values + photo */}
      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="core-values">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              title="The Values Behind Our Work."
              description="These values guide how we build, how we supply and how we treat every client."
            />
            <StaggerGroup className="mt-8 grid gap-4 sm:grid-cols-2" stagger={0.12}>
              {CORE_VALUES.map((v) => (
                <StaggerItem key={v.title} className="h-full">
                  <article className="h-full rounded-[1.25rem] border border-black/5 bg-lightgrey p-5 transition-shadow hover:shadow-[0_12px_30px_rgba(34,34,34,0.08)]">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand shadow-sm">
                      <v.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3.5 text-base font-bold text-charcoal">{v.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-mutedtxt">{v.text}</p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          <Reveal direction="left">
            <figure className="relative overflow-hidden rounded-[1.75rem] shadow-[0_20px_50px_rgba(34,34,34,0.12)]">
              <img
                src={welderImg}
                alt="Welder at work on a construction site"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover sm:aspect-[4/4.4]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 pt-14">
                <span className="text-xs font-semibold uppercase tracking-widest text-cream">
                  Our Approach
                </span>
                <p className="mt-1 text-sm text-white/85">
                  Careful planning, safe sites and honest workmanship — applied consistently.
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Company approach */}
      <section className="bg-lightgrey py-16 sm:py-24" aria-labelledby="approach">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <SectionHeading
            title="Our Approach to Every Project."
            align="center"
            description="A simple, disciplined way of working that keeps projects clear and clients confident."
          />
          <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-4" stagger={0.12}>
            {[
              {
                step: "01",
                title: "Listen & Understand",
                text: "We start with your goals, site conditions and requirements.",
              },
              {
                step: "02",
                title: "Plan Properly",
                text: "Clear scope, sensible scheduling and the right materials identified early.",
              },
              {
                step: "03",
                title: "Build & Supply",
                text: "Skilled workmanship with safe, organised sites and dependable material delivery.",
              },
              {
                step: "04",
                title: "Deliver & Support",
                text: "We finish to standard and remain available for guidance after handover.",
              },
            ].map((item) => (
              <StaggerItem key={item.step} className="h-full">
                <article className="flex h-full flex-col rounded-[1.5rem] bg-white p-6 shadow-[0_6px_24px_rgba(34,34,34,0.05)]">
                  <span className="text-3xl font-bold text-sage">{item.step}</span>
                  <h3 className="mt-3 text-base font-bold text-charcoal sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mutedtxt">{item.text}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal delay={0.2}>
            <div className="mt-12 flex flex-col items-center gap-4 rounded-[1.75rem] bg-white p-7 text-center shadow-[0_8px_30px_rgba(34,34,34,0.07)] sm:flex-row sm:justify-between sm:text-left">
              <div>
                <h3 className="text-lg font-bold text-charcoal sm:text-xl">
                  Want to work with a team you can trust?
                </h3>
                <p className="mt-1 text-sm text-mutedtxt">
                  Talk to us about your project or your material needs today.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => onNavigate("contact")}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                >
                  Contact Us
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
                <a
                  href={WA_QUOTE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal/20 px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:border-charcoal"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
