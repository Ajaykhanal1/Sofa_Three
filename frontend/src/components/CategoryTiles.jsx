"use client";

import { useState } from "react";
import Link from "next/link";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useStorefront } from "../context/StorefrontContext";
import SectionHeading from "./SectionHeading";

const PAGE = 5;

export default function CategoryTiles() {
  const { categories } = useStorefront();
  const [start, setStart] = useState(0);
  const max = Math.max(0, categories.length - PAGE);
  const at = Math.min(start, max);
  const visible = categories.slice(at, at + PAGE);
  const arrows = categories.length > PAGE;

  return (
    <section id="categories" className="container-page section scroll-mt-20 lg:scroll-mt-32">
      <SectionHeading
        eyebrow="Shop by category"
        title="Find the piece your room is missing"
        subtitle="Curated collections from Nepali makers and international brands — all delivered and installed by us."
        action={
          arrows ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous categories"
                onClick={() => setStart((s) => Math.max(0, s - 1))}
                disabled={at === 0}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition hover:border-ink hover:bg-ink hover:text-white disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-ink"
              >
                <FiChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next categories"
                onClick={() => setStart((s) => Math.min(max, s + 1))}
                disabled={at >= max}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition hover:border-ink hover:bg-ink hover:text-white disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-ink"
              >
                <FiChevronRight className="h-5 w-5" />
              </button>
            </div>
          ) : null
        }
      />

      {/* Equal columns, so every category reads the same whatever the admin
          adds or renames. The photo fills its frame and the name sits under it,
          instead of white type fighting a bright room shot. The row gap is
          wider on purpose - each tile carries a caption below the photo. */}
      <div className="grid grid-cols-2 gap-x-[var(--grid-gap)] gap-y-7 md:grid-cols-3 lg:grid-cols-5">
        {visible.map((category) => (
          <Link
            key={category.slug}
            href={`/shop?category=${encodeURIComponent(category.name)}`}
            aria-label={`Shop ${category.name} - ${category.count} items`}
            className="group flex flex-col text-left"
          >
            <span className="block overflow-hidden rounded-2xl border border-ink/10 bg-sand-100">
              <img
                src={category.img}
                alt=""
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition duration-700 ease-out group-hover:scale-105"
              />
            </span>

            <span className="relative mt-3 block pt-3">
              <span className="absolute inset-x-0 top-0 h-px bg-ink/15" />
              <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-brand-500 transition-transform duration-500 ease-out group-hover:scale-x-100" />

              <span className="flex items-start justify-between gap-2">
                <span className="min-w-0">
                  <span className="block truncate font-display text-base font-semibold leading-tight text-ink sm:text-lg">
                    {category.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-ink/45">
                    {category.count} items
                  </span>
                </span>

                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                  <FiArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5" />
                </span>
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
