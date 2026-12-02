"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X, Phone } from "lucide-react";
import { COMPANY, NAV_LINKS, type PageId } from "@/lib/site-data";
import { Logo } from "@/components/site/logo";
import { cn } from "@/lib/utils";

interface FloatingNavProps {
  current: PageId;
  onNavigate: (page: PageId) => void;
}

export function FloatingNav({ current, onNavigate }: FloatingNavProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (page: PageId) => {
    setOpen(false);
    onNavigate(page);
  };

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4 sm:px-5">
      <nav
        aria-label="Primary"
        className={cn(
          "relative flex w-full max-w-6xl items-center justify-between gap-2 rounded-full border border-black/5 bg-white/95 pl-2 pr-2 shadow-[0_8px_30px_rgba(34,34,34,0.10)] backdrop-blur-md transition-shadow duration-300",
          scrolled && "shadow-[0_10px_40px_rgba(34,34,34,0.16)]"
        )}
      >
        {/* Logo */}
        <button
          onClick={() => go("home")}
          aria-label="E&M Construction — Home"
          className="group flex shrink-0 items-center rounded-full py-1 pl-1.5 pr-2 outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <Logo variant="light" />
        </button>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => go(link.id)}
                aria-current={current === link.id ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-brand",
                  current === link.id
                    ? "bg-lightgrey text-charcoal"
                    : "text-mutedtxt hover:text-charcoal hover:bg-lightgrey"
                )}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          {/* Phone (desktop) */}
          <a
            href={`tel:${COMPANY.phoneRaw}`}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-mutedtxt transition-colors hover:text-charcoal xl:flex"
          >
            <Phone className="h-4 w-4 text-brand" aria-hidden="true" />
            <span className="hidden 2xl:inline">{COMPANY.phone}</span>
          </a>

          {/* CTA */}
          <button
            onClick={() => go("contact")}
            className="group hidden items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-dark hover:shadow-md sm:flex"
          >
            Request a Quote
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-lightgrey lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="absolute inset-x-0 top-[calc(100%+10px)] rounded-3xl border border-black/5 bg-white p-3 shadow-[0_16px_50px_rgba(34,34,34,0.18)] lg:hidden"
            >
              <ul className="flex flex-col">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => go(link.id)}
                      aria-current={current === link.id ? "page" : undefined}
                      className={cn(
                        "flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-medium transition-colors",
                        current === link.id
                          ? "bg-lightgrey text-charcoal"
                          : "text-mutedtxt hover:bg-lightgrey hover:text-charcoal"
                      )}
                    >
                      {link.label}
                      <ArrowUpRight className="h-4 w-4 text-brand" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => go("contact")}
                className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Request a Quote
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
