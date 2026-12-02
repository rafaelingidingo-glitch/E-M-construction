"use client";

import { cn } from "@/lib/utils";

interface LogoProps {
  /** color scheme — light = for white navbar, dark = for charcoal footer */
  variant?: "light" | "dark";
  className?: string;
}

/**
 * E&M Construction official logo — house-monogram lockup.
 * Two processed variants: full-color for light surfaces,
 * white wordmark for dark surfaces.
 */
export function Logo({ variant = "light", className }: LogoProps) {
  const dark = variant === "dark";

  return (
    <img
      src={dark ? "/em-logo-white.png" : "/em-logo.png"}
      alt="E&M Construction Company logo"
      className={cn("h-9 w-auto sm:h-10", className)}
    />
  );
}
