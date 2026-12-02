import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

let lenis: Lenis | null = null;

export function getLenis() {
  return lenis;
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Initialize Lenis smooth scrolling, driven by the GSAP ticker so
 * ScrollTrigger stays perfectly in sync. Returns a cleanup function.
 * Skipped entirely when the user prefers reduced motion.
 */
export function initSmoothScroll() {
  if (typeof window === "undefined") return () => {};
  if (prefersReducedMotion()) return () => {};
  if (lenis) return () => {};

  lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4,
    wheelMultiplier: 1,
  });

  lenis.on("scroll", ScrollTrigger.update);

  const raf = (time: number) => {
    lenis?.raf(time * 1000);
  };
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  // Keep trigger positions honest once fonts/images settle
  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);
  if (document.fonts?.ready) {
    document.fonts.ready.then(refresh).catch(() => {});
  }

  return () => {
    window.removeEventListener("load", refresh);
    gsap.ticker.remove(raf);
    lenis?.destroy();
    lenis = null;
  };
}

/** Lenis-aware scroll-to-top. instant = jump (page switch), else smooth. */
export function scrollToTop(instant = false) {
  if (lenis) {
    lenis.scrollTo(0, { immediate: instant, duration: instant ? 0 : 1 });
  } else {
    window.scrollTo({ top: 0, behavior: instant ? "auto" : "smooth" });
  }
}

/** Recalculate ScrollTrigger positions (after content mounts/images load). */
export function refreshScroll() {
  if (typeof window === "undefined") return;
  requestAnimationFrame(() => ScrollTrigger.refresh());
}
