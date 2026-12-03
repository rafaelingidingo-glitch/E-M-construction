"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FloatingNav } from "@/components/site/floating-nav";
import { Footer, WhatsAppFloat } from "@/components/site/footer";
import { Home } from "@/components/site/home";
import { About } from "@/components/site/about";
import { ServicesPage } from "@/components/site/services";
import { ProductsPage } from "@/components/site/products";
import { ProjectsPage } from "@/components/site/projects";
import { ContactPage } from "@/components/site/contact";
import { type PageId, type Project } from "@/lib/site-data";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { refreshScroll, scrollToTop } from "@/lib/scroll";

const VALID_PAGES: PageId[] = [
  "home",
  "about",
  "services",
  "products",
  "projects",
  "contact",
];

const PAGE_TITLES: Record<PageId, string> = {
  home: "E&M Construction Company Limited | Building Quality. Delivering Excellence.",
  about: "About Us | E&M Construction Company Limited",
  services: "Services | E&M Construction Company Limited",
  products: "Building Materials | E&M Construction Company Limited",
  projects: "Projects | E&M Construction Company Limited",
  contact: "Contact Us | E&M Construction Company Limited",
};

function pageFromHash(): PageId {
  if (typeof window === "undefined") return "home";
  const hash = window.location.hash.replace(/^#\/?/, "").toLowerCase();
  return VALID_PAGES.includes(hash as PageId) ? (hash as PageId) : "home";
}

function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

interface SiteShellProps {
  initialProjects: Project[];
  initialImages: Record<string, string>;
}

export function SiteShell({ initialProjects, initialImages }: SiteShellProps) {
  const page = useSyncExternalStore(
    subscribeHash,
    pageFromHash,
    () => "home" as PageId
  );

  useEffect(() => {
    scrollToTop(true);
    document.title = PAGE_TITLES[page];
    const t = setTimeout(() => refreshScroll(), 350);
    return () => clearTimeout(t);
  }, [page]);

  const navigate = useCallback(
    (next: PageId) => {
      if (next === page) {
        scrollToTop(false);
        return;
      }
      window.location.hash = `/${next}`;
    },
    [page]
  );

  const renderPage = () => {
    switch (page) {
      case "about":
        return <About onNavigate={navigate} images={initialImages} />;
      case "services":
        return <ServicesPage onNavigate={navigate} images={initialImages} />;
      case "products":
        return <ProductsPage />;
      case "projects":
        return (
          <ProjectsPage
            onNavigate={navigate}
            projects={initialProjects}
            images={initialImages}
          />
        );
      case "contact":
        return <ContactPage />;
      default:
        return (
          <Home
            onNavigate={navigate}
            projects={initialProjects}
            images={initialImages}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SmoothScroll />
      <ScrollProgress />
      <FloatingNav current={page} onNavigate={navigate} />

      <main className="flex-1" id="main-content">
        <a href="#main-content" className="sr-only">
          Skip to main content
        </a>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />
      <WhatsAppFloat />
    </div>
  );
}
