"use client";

import { useMemo, useState } from "react";
import { Search, ArrowUpRight, SearchX } from "lucide-react";
import {
  IMAGES,
  PRODUCTS,
  PRODUCT_CATEGORIES,
  WA_QUOTE,
  waProduct,
} from "@/lib/site-data";
import { PageHero, SectionHeading } from "@/components/site/page-hero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/motion";

export function ProductsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesQuery =
        q === "" ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <>
      <PageHero
        title="Building Materials Catalogue."
        subtitle="Quality cement, steel, roofing, bricks, sand, timber and other building essentials — supplied reliably to your site."
        image={IMAGES.materialsSupply}
        alt="Building materials warehouse"
      />

      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20" aria-labelledby="catalogue">
        <SectionHeading
          title="What We Supply."
          description="Browse our building material categories and request a price — our team will respond promptly with details."
        />

        {/* Search + filters */}
        <Reveal delay={0.15}>
          <div className="mt-9 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <label className="relative w-full lg:max-w-sm">
              <span className="sr-only">Search building materials</span>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-mutedtxt"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search materials, e.g. cement, steel..."
                className="h-12 w-full rounded-full border border-black/10 bg-white pl-11 pr-4 text-sm text-charcoal placeholder:text-mutedtxt/70 outline-none transition-all focus:border-brand focus:ring-2 focus:ring-brand/25"
              />
            </label>

            <div
              className="nice-scroll flex max-w-full gap-2 overflow-x-auto pb-1 lg:overflow-visible"
              role="group"
              aria-label="Filter by category"
            >
              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  aria-pressed={category === cat}
                  className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                    category === cat
                      ? "bg-charcoal text-white"
                      : "border border-black/10 bg-white text-mutedtxt hover:border-charcoal hover:text-charcoal"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Product grid */}
        {filtered.length > 0 ? (
          <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.09}>
            {filtered.map((product) => (
              <StaggerItem key={product.id} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-black/5 bg-white shadow-[0_6px_24px_rgba(34,34,34,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(34,34,34,0.12)]">
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-charcoal">
                      {product.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-lg font-bold text-charcoal">{product.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-mutedtxt">
                      {product.description}
                    </p>
                    <a
                      href={waProduct(product.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                    >
                      Request Price
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        ) : (
          <div className="mt-10 flex flex-col items-center rounded-[1.5rem] border border-dashed border-black/15 bg-lightgrey px-6 py-16 text-center">
            <SearchX className="h-8 w-8 text-steel-deep" aria-hidden="true" />
            <p className="mt-3 text-base font-semibold text-charcoal">
              No materials match your search
            </p>
            <p className="mt-1 text-sm text-mutedtxt">
              Try a different term or category — or ask us directly on WhatsApp.
            </p>
          </div>
        )}
      </section>

      {/* CTA strip */}
      <section className="px-5 pb-16 sm:px-8 sm:pb-24" aria-labelledby="products-cta">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-5 rounded-[2rem] bg-charcoal px-7 py-10 sm:flex-row sm:items-center sm:px-10">
          <div>
            <h2 id="products-cta" className="text-xl font-bold text-white sm:text-2xl">
              Need materials delivered to your site?
            </h2>
            <p className="mt-1.5 text-sm text-white/65">
              Tell us what your project needs and we will prepare the details for you.
            </p>
          </div>
          <a
            href={WA_QUOTE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Request a Quote
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
