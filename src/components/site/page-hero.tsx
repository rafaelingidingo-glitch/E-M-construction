"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal, ParallaxImage } from "@/components/site/motion";
import { MaskedHeading } from "@/components/site/reveal-effects";
import { prefersReducedMotion } from "@/lib/scroll";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: string;
  alt: string;
}

// Image-led hero used at the top of every inner page.
// The photograph un-clips and settles on mount for a cinematic entrance.
export function PageHero({ title, subtitle, image, alt }: PageHeroProps) {
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = mediaRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: "inset(0% 0% 26% 0%)", scale: 1.12 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          duration: 1.5,
          ease: "power3.out",
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative overflow-hidden rounded-b-[1.75rem] bg-charcoal pt-28 sm:pt-32">
      <div ref={mediaRef} className="absolute inset-0" style={{ willChange: "clip-path, transform" }}>
        <ParallaxImage src={image} alt={alt} amplitude={60} scale={1.2} priority />
      </div>
      {/* readability overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/70"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex min-h-[42vh] w-full max-w-6xl flex-col justify-end px-5 pb-14 sm:min-h-[48vh] sm:px-8 sm:pb-16">
        <MaskedHeading as="h1" className="max-w-3xl text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
          {title}
        </MaskedHeading>
        {subtitle && (
          <Reveal delay={0.16} direction="up">
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {subtitle}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

// Heading + optional description used across sections.
// Eyebrow is optional and reserved for genuinely useful labels —
// rendered as quiet typography only, never with decorative lines.
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <Reveal direction="none">
          <p
            className={`mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] ${
              dark ? "text-cream/80" : "text-brand"
            } ${align === "center" ? "text-center" : ""}`}
          >
            {eyebrow}
          </p>
        </Reveal>
      )}
      <MaskedHeading
        className={`text-3xl font-bold leading-[1.12] sm:text-4xl lg:text-[2.6rem] ${
          dark ? "text-white" : "text-charcoal"
        }`}
      >
        {title}
      </MaskedHeading>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={`mt-4 text-base leading-relaxed ${
              dark ? "text-white/70" : "text-mutedtxt"
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
