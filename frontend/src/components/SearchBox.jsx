"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiSearch } from "react-icons/fi";
import { useStorefront } from "../context/StorefrontContext";

const popular = ["chesterfield", "8-seater", "recliner", "bamboo"];

export default function SearchBox({ className = "" }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  const { products, categories } = useStorefront();
  const router = useRouter();

  const categoryLabels = useMemo(
    () => Object.fromEntries(categories.map((item) => [item.slug, item.name])),
    [categories]
  );

  useEffect(() => {
    const onPointerDown = (event) => {
      if (boxRef.current && !boxRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products
      .filter((p) => category === "all" || p.categorySlug === category)
      .filter((p) => !q || p.title.toLowerCase().includes(q))
      .slice(0, 6);
  }, [query, category, products]);

  const showPopular = !query.trim();

  // Enter opens the shop with the search applied.
  const submit = (event) => {
    event.preventDefault();
    goToSearch(query);
  };

  const goToSearch = (term) => {
    const params = new URLSearchParams();
    if (term.trim()) params.set("q", term.trim());
    if (category !== "all") params.set("category", categoryLabels[category] ?? category);
    setOpen(false);
    router.push(`/shop${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <div ref={boxRef} className={`relative ${className}`}>
      <form
        onSubmit={submit}
        role="search"
        className="flex h-12 w-full overflow-hidden rounded-xl border border-ink/35 bg-white shadow-card focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/20"
      >
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Search category"
          className="hidden cursor-pointer border-r border-ink/10 bg-sand-100 px-3 text-sm font-medium text-ink outline-none sm:block"
        >
          <option value="all">All categories</option>
          {Object.entries(categoryLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>

        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          type="search"
          placeholder="Search sofas, armchairs, tables…"
          aria-label="Search products"
          className="h-full w-full bg-transparent px-4 text-[15px] font-medium text-ink placeholder:text-ink/70 focus:outline-none"
        />

        <button
          type="submit"
          aria-label="Search"
          className="flex w-14 shrink-0 items-center justify-center bg-brand-500 text-ink transition hover:bg-brand-400"
        >
          <FiSearch className="h-5 w-5" />
        </button>
      </form>

      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-ink/10 bg-white shadow-pop">
          {showPopular && (
            <div className="border-b border-ink/10 px-4 py-3">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink/50">
                Popular searches
              </p>
              <div className="flex flex-wrap gap-2">
                {popular.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => goToSearch(term)}
                    className="rounded-full bg-sand-100 px-3 py-1 text-xs font-medium text-ink transition hover:bg-brand-100"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.length === 0 ? (
            <p className="px-4 py-6 text-sm text-ink/60">
              No products match “{query}”. Try a different term.
            </p>
          ) : (
            <ul className="max-h-[55vh] overflow-y-auto sm:max-h-[26rem]">
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/product/${product.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 border-b border-ink/5 px-4 py-2.5 transition last:border-0 hover:bg-sand-100"
                  >
                    <img
                      src={product.img}
                      alt={product.title}
                      className="h-12 w-12 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-ink">{product.title}</p>
                      <p className="text-xs text-ink/50">
                        {categoryLabels[product.categorySlug] || product.categoryLabel}
                      </p>
                    </div>
                    <span className="ml-auto shrink-0 text-sm font-bold text-emerald-700">
                      {product.price}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
