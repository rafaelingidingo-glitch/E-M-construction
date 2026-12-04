"use client";

import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function Logo({ variant = "light", className }: LogoProps) {
  return (
    <img
      src="/sedec-logo.svg"
      alt="SEDEC Builders Ltd"
      className={cn("h-10 w-auto sm:h-11", className)}
    />
  );
}
