"use client";

import { ArrowUpRight, CheckCircle2, ArrowRight } from "lucide-react";
import { IMAGES, SERVICES, WA_QUOTE, waService, type PageId } from "@/lib/site-data";
import { PageHero, SectionHeading } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/motion";

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
  images?: Record<string, string>;
}

const SERVICE_IMAGE_KEYS: Record<string, string> = {
  "house-construction": "modernHouse",
  "architectural-drawing": "villaWhite",
  "materials-transportation": "cement",
  "land-sales": "landSale",
};

export function ServicesPage({ onNavigate, images }: ServicesPageProps) {
  return (
    <>
      <PageHero
        title="Construction Services Built Around Your Project."
        subtitle="Building construction, civil engineering and construction works, and dependable building material supply — under one roof."
        image={images?.buildingConstruction || IMAGES.buildingConstruction}
        alt="House under construction with crane on site"
      />

      {/* Detailed service blocks */}
      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24" aria-label="Services detail">
        <div className="flex flex-col gap-20 lg:gap-28">
          {SERVICES.map((service, i) => {
            const imgKey = SERVICE_IMAGE_KEYS[service.slug];
            const serviceImg = (imgKey && images?.[imgKey]) || service.image;
            return (
            <article
              key={service.slug}
              id={service.slug}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
              aria-labelledby={`service-${service.slug}`}
            >
              {/* Photo */}
              <Reveal
                direction={i % 2 === 0 ? "right" : "left"}
                className={i % 2 === 1 ? "lg:order-2" : ""}
              >
                <figure className="relative overflow-hidden rounded-[1.75rem] shadow-[0_20px_50px_rgba(34,34,34,0.12)]">
                  <img
                    src={serviceImg}
                    alt={service.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </figure>
              </Reveal>

              {/* Copy */}
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <SectionHeading
                  title={service.title}
                  description={service.description}
                />
                <Reveal delay={0.2}>
                  <ul className="mt-6 grid gap-3">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-sage-deep"
                          aria-hidden="true"
                        />
                        <span className="text-sm leading-relaxed text-charcoal sm:text-[15px]">
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={0.28}>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      onClick={() => onNavigate("contact")}
                      className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                    >
                      Request a Quote
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <a
                      href={waService(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:border-charcoal"
                    >
                      Ask on WhatsApp
                      <ArrowUpRight className="h-4 w-4 text-brand" aria-hidden="true" />
                    </a>
                  </div>
                </Reveal>
              </div>
            </article>
          );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-16 sm:px-8 sm:pb-24" aria-labelledby="services-cta">
        <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-[2rem] bg-cream px-6 py-14 text-center sm:px-12 sm:py-16">
          <Reveal direction="none">
            <h2
              id="services-cta"
              className="mx-auto max-w-2xl text-3xl font-bold leading-tight text-charcoal sm:text-4xl"
            >
              Not Sure Which Service You Need?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-mutedtxt">
              Tell us about your project and we will guide you to the right
              approach — and the right materials.
            </p>
            <button
              onClick={() => onNavigate("contact")}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
