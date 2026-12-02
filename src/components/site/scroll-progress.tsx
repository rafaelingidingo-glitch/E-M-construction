"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Cinematic scroll progress indicator — a slim brand-orange bar that
 * traces reading progress along the very top of the viewport.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full w-full origin-left bg-gradient-to-r from-brand via-brand to-brand-dark"
      />
    </div>
  );
}
