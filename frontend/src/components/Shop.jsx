"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useStorefront } from "../context/StorefrontContext";
import ProductCard from "./ProductCard";

const PER_PAGE = 20;

// The prices in the catalogue are plain numbers, ProductCard shows them
// formatted - so the sort and the price filter need the raw number back.
const priceOf = (product) => Number(String(product.price).replace(/,/g, "")) || 0;

const PRICE_BANDS = [50000, 100000, 200000, 500000];

/**
 * The shop: every product with the filters the CMS navigation links to
 * (/shop?category=Bed, /shop?collection=corner-sofas).
 */
export default function Shop() {
  const { products, categories, collections, currency } = useStorefront();
  const params = useSearchParams();

  const [query, setQuery] = useState(params.get("q") ?? params.get("search") ?? "");
  // null = follow the category/collection of the link, "" = all, "Sofa" = chosen
  const [picked, setPicked] = useState(null);
  const [maxPrice, setMaxPrice] = useState("all");
  const [sort, setSort] = useState("featured");
  const [page, setPage] = useState(1);

  const categoryParam = params.get("category") ?? "";
  const collectionParam = params.get("collection") ?? "";
  const queryParam = params.get("q") ?? params.get("search") ?? "";
  const collection = collections.find(
    (item) => item.slug === collectionParam || item.name === collectionParam
  );

  // A new link from the navigation drops the category picked by hand.
  useEffect(() => {
    setPicked(null);
  }, [categoryParam, collectionParam]);

  // Searching again while the shop is already open has to update the list.
  useEffect(() => {
    setQuery(queryParam);
  }, [queryParam]);

  const filter = picked ?? (categoryParam || collection?.filter || "");
  const heading = picked || categoryParam || collection?.name || "";

  useEffect(() => {
    setPage(1);
  }, [query, filter, maxPrice, sort]);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matched = products.filter((product) => {
      const inFilter =
        !filter || product.category === filter || product.tags.includes(filter);
      const inQuery =
        !q ||
        `${product.title} ${product.category} ${product.tags.join(" ")}`
          .toLowerCase()
          .includes(q);
      const inPrice = maxPrice === "all" || priceOf(product) <= Number(maxPrice);
      return inFilter && inQuery && inPrice;
    });

    const sorted = [...matched];
    if (sort === "low") sorted.sort((a, b) => priceOf(a) - priceOf(b));
    else if (sort === "high") sorted.sort((a, b) => priceOf(b) - priceOf(a));
    else sorted.sort((a, b) => Number(b.featured) - Number(a.featured));

    return sorted;
  }, [products, filter, query, maxPrice, sort]);

  const totalPages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paged = list.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const goToPage = (next) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // A collection can filter on a tag ("Corner Sofas") that is not a category,
  // so it has to stay selectable.
  const filterOptions = categories.map((category) => category.name);
  if (filter && !filterOptions.includes(filter)) filterOptions.unshift(filter);

  const control =
    "field h-11 rounded-xl border border-ink/15 bg-white px-3 text-sm text-ink focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

  return (
    <main className="container-page section">
      <div className="grid gap-2 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-x-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink/45">
          Shop all furniture
        </p>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-center sm:text-3xl">
          {heading || "Sofas, Beds & More"}
        </h1>
        <p className="text-xs text-ink/45 sm:text-right">
          {list.length} product{list.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className="mt-8 grid gap-3 rounded-2xl border border-ink/10 bg-white p-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search furniture…"
          aria-label="Search furniture"
          className={control}
        />

        <select
          value={filter}
          onChange={(event) => setPicked(event.target.value)}
          aria-label="Category"
          className={control}
        >
          <option value="">All categories</option>
          {filterOptions.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>

        <select
          value={maxPrice}
          onChange={(event) => setMaxPrice(event.target.value)}
          aria-label="Maximum price"
          className={control}
        >
          <option value="all">Any price</option>
          {PRICE_BANDS.map((band) => (
            <option key={band} value={band}>
              Under {currency} {band.toLocaleString("en-US")}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          aria-label="Sort products"
          className={control}
        >
          <option value="featured">Featured first</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>

      {paged.length ? (
        <>
          <div className="mt-8 grid grid-cols-2 gap-grid sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {paged.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {totalPages > 1 ? (
            <nav
              aria-label="Pagination"
              className="mt-8 flex flex-wrap items-center justify-center gap-2"
            >
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => goToPage(currentPage - 1)}
                className="btn-ghost h-10 px-4 text-sm disabled:opacity-40"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
                <button
                  key={number}
                  type="button"
                  onClick={() => goToPage(number)}
                  aria-current={number === currentPage}
                  className={`h-10 min-w-10 rounded-xl px-3 text-sm font-semibold transition ${
                    number === currentPage
                      ? "bg-ink text-white"
                      : "bg-white text-ink/70 hover:bg-sand-100 hover:text-ink"
                  }`}
                >
                  {number}
                </button>
              ))}

              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => goToPage(currentPage + 1)}
                className="btn-ghost h-10 px-4 text-sm disabled:opacity-40"
              >
                Next
              </button>
            </nav>
          ) : null}
        </>
      ) : (
        <p className="mt-8 rounded-2xl border border-dashed border-ink/20 px-4 py-16 text-center text-sm text-ink/55">
          No furniture matches those filters.
        </p>
      )}
    </main>
  );
}
