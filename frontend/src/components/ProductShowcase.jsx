"use client";

import { useMemo, useState } from "react";
import { useStorefront } from "../context/StorefrontContext";
import ProductCard from "./ProductCard";
import SectionHeading from "./SectionHeading";

const priceOf = (product) => Number(product.price.replace(/,/g, ""));

// The category tabs are built from the categories the admin manages, so a new
// category in the admin panel shows up here on its own.
const buildFilters = (categories) => [
  {
    id: "all",
    label: "All products",
    apply: (list) => [...list].sort((a, b) => b.sold - a.sold),
  },
  ...categories.map((category) => ({
    id: category.slug,
    label: category.name,
    apply: (list) => list.filter((p) => p.categorySlug === category.slug),
  })),
  {
    id: "rated",
    label: "Top rated",
    apply: (list) => [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews),
  },
  {
    id: "premium",
    label: "Premium",
    apply: (list) => [...list].sort((a, b) => priceOf(b) - priceOf(a)),
  },
];

export default function ProductShowcase({ filter, onFilterChange }) {
  const { products, categories } = useStorefront();
  const [internal, setInternal] = useState("all");
  const active = filter ?? internal;

  const showcaseFilters = useMemo(() => buildFilters(categories), [categories]);

  const setFilter = (id) => {
    setInternal(id);
    onFilterChange?.(id);
  };

  const visible = useMemo(() => {
    const tab = showcaseFilters.find((t) => t.id === active) || showcaseFilters[0];
    return tab.apply(products).slice(0, 8);
  }, [active, products, showcaseFilters]);

  return (
    <section id="bestsellers" className="container-page section scroll-mt-20 lg:scroll-mt-32">
      <SectionHeading
        eyebrow="Top picks"
        title="Best sellers this season"
        subtitle="Real orders from real homes — updated hourly with what our customers buy most."
      />

      <div className="mb-6 flex flex-wrap gap-2 border-b border-ink/10 pb-4">
        {showcaseFilters.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              active === tab.id
                ? "bg-ink text-white"
                : "bg-white text-ink/70 hover:bg-sand-100 hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-grid sm:grid-cols-3 lg:grid-cols-4">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
