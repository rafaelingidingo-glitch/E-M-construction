"use client";

import { useEffect } from "react";
import { initSmoothScroll } from "@/lib/scroll";

/**
 * Mounts once at the app root. Wires Lenis smooth scrolling into the
 * GSAP ticker and keeps ScrollTrigger in sync. Respects
 * prefers-reduced-motion (no smoothing is applied in that case).
 */
export function SmoothScroll() {
  useEffect(() => {
    const destroy = initSmoothScroll();
    return destroy;
  }, []);

  return null;
}
