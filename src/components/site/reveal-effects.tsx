"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/scroll";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ================================================================
   ClipReveal — cinematic expanding image reveal.
   The wrapper un-clips (inset + rounded corners) while the inner
   image settles from an overscaled state. One-time, scroll-triggered.
================================================================ */

interface ClipRevealProps {
  children: ReactNode;
  className?: string;
  /** corner radius used during the clip animation, e.g. "1.75rem" */
  rounded?: string;
  delay?: number;
}

export function ClipReveal({
  children,
  className,
  rounded = "1.75rem",
  delay = 0,
}: ClipRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const img = el.querySelector("img");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 80%", once: true },
        delay,
      });
      tl.fromTo(
        el,
        { clipPath: `inset(14% 9% 14% 9% round ${rounded})` },
        {
          clipPath: `inset(0% 0% 0% 0% round ${rounded})`,
          duration: 1.25,
          ease: "power3.out",
        }
      );
      if (img) {
        tl.fromTo(
          img,
          { scale: 1.28 },
          { scale: 1, duration: 1.5, ease: "power3.out" },
          "<"
        );
      }
    }, ref);

    return () => ctx.revert();
  }, [rounded, delay]);

  return (
    <div ref={ref} className={className} style={{ willChange: "clip-path" }}>
      {children}
    </div>
  );
}

/* ================================================================
   MaskedHeading — masked typography reveal for section headings.
   The heading block rises out of an overflow mask with a slight
   clip sweep. One-time, scroll-triggered.
================================================================ */

interface MaskedHeadingProps {
  children: ReactNode;
  id?: string;
  className?: string;
  as?: "h1" | "h2";
  delay?: number;
}

export function MaskedHeading({
  children,
  id,
  className,
  as: Tag = "h2",
  delay = 0,
}: MaskedHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: "inset(0% 0% 112% 0%)", y: 64 },
        {
          clipPath: "inset(0% 0% -18% 0%)",
          y: 0,
          duration: 1.15,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 84%", once: true },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay]);

  return (
    <Tag ref={ref as never} id={id} className={className}>
      {children}
    </Tag>
  );
}

/* ================================================================
   WordReveal — word-by-word masked reveal for paragraphs.
================================================================ */

interface WordRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export function WordReveal({ text, className, delay = 0 }: WordRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-word]"),
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 0.85,
          delay,
          ease: "power3.out",
          stagger: 0.018,
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [text, delay]);

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em]"
          aria-hidden="true"
        >
          <span data-word className="inline-block will-change-transform">
            {word}
            {i < text.split(" ").length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
      {/* accessible version for screen readers */}
      <span className="sr-only">{text}</span>
    </p>
  );
}

/* ================================================================
   DepthParallax — moves an element at a different scroll speed to
   create layered depth. Subtle by design.
================================================================ */

interface DepthParallaxProps {
  children: ReactNode;
  className?: string;
  /** 0.1 – 0.4 recommended; higher = more drift */
  speed?: number;
}

export function DepthParallax({ children, className, speed = 0.2 }: DepthParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: speed * 60 },
        {
          yPercent: speed * -60,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* ================================================================
   ScrubProgress — a thin line/element whose scale is bound to a
   section's scroll progress (used for the Why-Choose-Us rail and
   the horizontal gallery indicator).
================================================================ */

interface ScrubProgressProps {
  className?: string;
  triggerRef: React.RefObject<HTMLElement | null>;
  start?: string;
  end?: string;
  vertical?: boolean;
}

export function ScrubProgress({
  className,
  triggerRef,
  start = "top 60%",
  end = "bottom 70%",
  vertical = false,
}: ScrubProgressProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    const trigger = triggerRef.current;
    if (!el || !trigger) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        vertical ? { scaleY: 0 } : { scaleX: 0 },
        {
          ...(vertical ? { scaleY: 1 } : { scaleX: 1 }),
          ease: "none",
          scrollTrigger: {
            trigger,
            start,
            end,
            scrub: 0.5,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [triggerRef, start, end, vertical]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`${vertical ? "origin-top" : "origin-left"} ${className ?? ""}`}
      style={{ willChange: "transform" }}
    />
  );
}
