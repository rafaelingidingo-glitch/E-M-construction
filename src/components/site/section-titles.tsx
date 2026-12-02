"use client";

import { motion } from "framer-motion";
import { MaskedHeading } from "@/components/site/reveal-effects";

// ================================================================
// Art-directed section titles — every heading gets its own identity.
// Brand: navy #021d39, steel blue #8ea8c3, white, orange #f47321.
// ================================================================

/* ----------------------------------------------------------------
   01 — WHO WE ARE
   Stacked oversized condensed type. Solid navy "WHO WE", outlined
   "ARE" with an animated shine-orange period. Ghost index number.
---------------------------------------------------------------- */
export function TitleWhoWeAre({ id }: { id?: string }) {
  return (
    <div aria-label="Who we are">
      <MaskedHeading id={id} className="font-display uppercase leading-[0.94]">
        <span className="block text-[clamp(2.6rem,7.5vw,5.6rem)] text-navy">Who We</span>
        <span className="mt-1 flex items-baseline gap-2">
          <span className="stroke-navy text-[clamp(2.6rem,7.5vw,5.6rem)]">Are</span>
          <span className="shine-orange text-[clamp(2.6rem,7.5vw,5.6rem)] leading-none">.</span>
        </span>
      </MaskedHeading>
    </div>
  );
}

/* ----------------------------------------------------------------
   02 — WHAT WE DO
   Editorial magazine style: orange slashes, "DO" set inside a
   rotated orange block with a hard offset shadow.
---------------------------------------------------------------- */
export function TitleWhatWeDo({ id }: { id?: string }) {
  return (
    <div aria-label="What we do">
      <MaskedHeading
        id={id}
        className="font-display flex flex-wrap items-center gap-x-4 gap-y-3 uppercase leading-[0.95]"
      >
        <span className="text-[clamp(2.4rem,6.5vw,4.9rem)] text-charcoal">What We</span>
        <span
          className="font-archivo inline-flex -rotate-2 items-center rounded-2xl bg-brand px-4 pb-1.5 pt-2 text-[clamp(2rem,5.5vw,4.1rem)] font-black uppercase leading-none text-white shadow-[6px_6px_0_0_#021d39] transition-transform duration-300 hover:rotate-0 sm:px-6"
          aria-hidden="true"
        >
          Do
        </span>
      </MaskedHeading>
    </div>
  );
}

/* ----------------------------------------------------------------
   03 — BUILDING MATERIALS
   Centered monumental lockup: solid "BUILDING" between orange
   plus-marks, outlined wide-tracked "MATERIALS" under a rule.
---------------------------------------------------------------- */
export function TitleMaterials({ id }: { id?: string }) {
  return (
    <div aria-label="Building materials" className="mx-auto max-w-3xl text-center">
      <MaskedHeading id={id} className="font-display uppercase leading-none">
        <span className="flex items-center justify-center gap-3 sm:gap-5">
          <span className="text-brand" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-6 sm:w-6" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M12 2v20M2 12h20" strokeLinecap="round" />
            </svg>
          </span>
          <span className="text-[clamp(2.5rem,7vw,5.4rem)] text-navy">Building</span>
          <span className="text-brand" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-6 sm:w-6" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M12 2v20M2 12h20" strokeLinecap="round" />
            </svg>
          </span>
        </span>
        <span className="mt-2 flex items-center justify-center gap-4 sm:gap-6">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-steel/60" aria-hidden="true" />
          <span className="stroke-steel text-[clamp(1.9rem,5.6vw,4.3rem)] tracking-[0.08em]">Materials</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-steel/60" aria-hidden="true" />
        </span>
      </MaskedHeading>
    </div>
  );
}

/* ----------------------------------------------------------------
   04 — WHY CHOOSE US
   Sticky-column treatment: "WHY" with a hand-drawn orange
   underline that draws itself on scroll; outlined "CHOOSE US."
---------------------------------------------------------------- */
export function TitleWhyUs({ id }: { id?: string }) {
  return (
    <div aria-label="Why choose us">
      <MaskedHeading id={id} className="font-display uppercase leading-[0.95]">
        <span className="relative inline-block text-[clamp(3rem,8vw,6.2rem)] text-navy">
          Why
          {/* hand-drawn underline */}
          <svg
            viewBox="0 0 220 22"
            className="absolute -bottom-2 left-0 h-[0.28em] w-full"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <motion.path
              d="M4 14 C 40 6, 90 4, 130 9 S 200 16, 216 10"
              stroke="#f47321"
              strokeWidth="6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
        </span>
        <span className="mt-1 block">
          <span className="stroke-navy text-[clamp(2.4rem,6.5vw,4.9rem)]">Choose</span>{" "}
          <span className="text-[clamp(2.4rem,6.5vw,4.9rem)] text-brand">Us.</span>
        </span>
      </MaskedHeading>
    </div>
  );
}

/* ----------------------------------------------------------------
   05 — FEATURED PROJECTS
   Film-strip editorial: sprocket-hole perforations, spaced-caps
   kicker, oversized "PROJECTS" with an offset outline ghost.
---------------------------------------------------------------- */
export function TitleFeatured({ id }: { id?: string }) {
  return (
    <div aria-label="Featured projects">
      <MaskedHeading id={id} className="font-display uppercase leading-[0.95]">
        <span className="mb-1 flex items-center gap-3">
          <span className="h-px w-10 bg-brand" aria-hidden="true" />
          <span className="font-archivo text-xs font-bold uppercase tracking-[0.45em] text-steel-deep sm:text-sm">
            Featured
          </span>
        </span>
        <span className="relative inline-block">
          {/* offset outline ghost */}
          <span
            className="stroke-orange absolute left-[6px] top-[6px] select-none text-[clamp(2.6rem,7.5vw,5.8rem)] opacity-60"
            aria-hidden="true"
          >
            Projects
          </span>
          <span className="relative text-[clamp(2.6rem,7.5vw,5.8rem)] text-navy">Projects</span>
        </span>
      </MaskedHeading>
    </div>
  );
}

/* ----------------------------------------------------------------
   06 — GET IN TOUCH
   Dark CTA finale: crosshair corners, flanking rules, "GET IN"
   solid white + "TOUCH" in animated shine-orange.
---------------------------------------------------------------- */
export function TitleGetInTouch({ id }: { id?: string }) {
  return (
    <div aria-label="Get in touch" className="text-center">
      <MaskedHeading id={id} className="font-display uppercase leading-[0.95]">
        <span className="flex items-center justify-center gap-4 sm:gap-6">
          <span className="hidden h-px w-14 bg-white/25 sm:block" aria-hidden="true" />
          <span className="text-[clamp(2.6rem,7vw,5.4rem)] text-white">
            Get In{" "}
            <span className="shine-orange">Touch</span>
          </span>
          <span className="hidden h-px w-14 bg-white/25 sm:block" aria-hidden="true" />
        </span>
      </MaskedHeading>
    </div>
  );
}
