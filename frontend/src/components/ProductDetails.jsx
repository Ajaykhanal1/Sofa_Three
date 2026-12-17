"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FaTruckArrowRight } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { HiMinus, HiPlus } from "react-icons/hi2";
import { useCart } from "../context/CartContext";
import { useStorefront } from "../context/StorefrontContext";
import ProductRail from "./ProductRail";
import Reviews from "./Reviews";

const formatPrice = (value) => Number(String(value).replace(/,/g, "")).toLocaleString("en-US");

const toNumber = (value) => Number(String(value ?? "").replace(/,/g, "")) || 0;

/**
 * The buy box of a product page. The product itself is resolved on the server
 * so a wrong id answers with a real 404 instead of an empty page.
 */
export default function ProductDetails({ product }) {
  const { addToCart } = useCart();
  const { products, settings, currency, flashSaleEndsAt } = useStorefront();
  const [added, setAdded] = useState(false);
  const [image, setImage] = useState(0);
  const [qty, setQty] = useState(1);

  const related = useMemo(
    () => products.filter((item) => item.categorySlug === product?.categorySlug && item.id !== product?.id),
    [products, product]
  );
  const recommended = useMemo(
    () => products.filter((item) => item.categorySlug !== product?.categorySlug),
    [products, product]
  );

  const gallery = [product.img, ...product.gallery].filter(Boolean);
  const activeImage = gallery[image] ?? product.img;
  const stock = Number(product.stock ?? 0);
  const save = product.oldPrice
    ? Math.max(0, toNumber(product.oldPrice) - toNumber(product.price))
    : 0;

  const handleAdd = () => {
    if (!addToCart({ ...product, quantity: qty })) return;
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const timeBoxes = useCountdown(flashSaleEndsAt);

  return (
    <div>
      <main className="container-page section">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-ink/50">
          <Link href="/" className="shrink-0 transition hover:text-brand-600">
            Home
          </Link>
          <span className="shrink-0" aria-hidden="true">
            /
          </span>
          <Link
            href={`/shop?category=${encodeURIComponent(product.categoryLabel || "Furniture")}`}
            className="shrink-0 transition hover:text-brand-600"
          >
            {product.categoryLabel || "Furniture"}
          </Link>
          <span className="shrink-0" aria-hidden="true">
            /
          </span>
          <span className="min-w-0 truncate text-ink/70">{product.title}</span>
        </nav>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
          {/* Gallery */}
          <div className="overflow-hidden rounded-3xl border border-ink/10 bg-white">
            <div className="relative aspect-square bg-sand-100">
              <img
                src={activeImage}
                alt={product.title}
                width={800}
                height={800}
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="absolute left-4 top-4 flex flex-col items-start gap-2">
                {product.percent && (
                  <span className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-bold text-white">
                    -{product.percent}
                  </span>
                )}
                {product.badge && (
                  <span className="rounded-lg bg-ink px-2.5 py-1 text-xs font-semibold text-white">
                    {product.badge}
                  </span>
                )}
              </div>
            </div>

            {gallery.length > 1 ? (
              <div className="hide-scrollbar flex gap-2 overflow-x-auto border-t border-ink/10 px-5 py-4">
                {gallery.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setImage(index)}
                    aria-label={`View image ${index + 1} of ${product.title}`}
                    aria-current={index === image}
                    className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                      index === image ? "border-brand-500" : "border-transparent hover:border-ink/20"
                    }`}
                  >
                    <img src={src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink/10 px-5 py-4 text-xs text-ink/60">
              <span className="flex items-center gap-1.5">
                <FaTruckArrowRight className="h-4 w-4 text-emerald-600" />
                {product.delivery}
              </span>
              {product.location ? <span>Ships from {product.location}</span> : null}
              <span className={stock > 0 ? "text-emerald-700" : "text-rose-600"}>
                {stock > 0 ? `${stock} left in stock` : "Out of stock"}
              </span>
            </div>
          </div>

          {/* Buy box */}
          <div className="flex flex-col gap-5">
            <div>
              <p className="text-[11px] uppercase tracking-wide text-ink/45">
                {[product.categoryLabel, product.vendor, product.sku && `SKU ${product.sku}`]
                  .filter(Boolean)
                  .join(" · ")}
              </p>

              <h1 className="mt-1 font-display text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl">
                {product.title}
              </h1>

              {product.rating > 0 ? (
                <div className="mt-3 flex items-center gap-2 text-sm">
                  <span className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.round(product.rating) ? "text-brand-500" : "text-ink/15"
                        }`}
                      />
                    ))}
                  </span>
                  <span className="font-semibold text-ink">{product.rating.toFixed(1)}</span>
                  <span className="text-ink/45">({product.reviews} reviews)</span>
                  {product.sold > 0 ? (
                    <>
                      <span className="text-ink/30" aria-hidden="true">
                        |
                      </span>
                      <span className="text-ink/55">{product.sold.toLocaleString()} sold</span>
                    </>
                  ) : null}
                </div>
              ) : null}

              {product.description ? (
                <p className="mt-4 text-sm leading-relaxed text-ink/70">{product.description}</p>
              ) : null}
            </div>

            <div className="rounded-2xl border border-ink/10 bg-white p-5">
              <div className="flex flex-wrap items-end gap-3">
                <span className="font-display text-3xl font-bold text-emerald-700">
                  {formatPrice(product.price)}
                </span>
                <span className="text-sm text-ink/45">{currency}</span>
                {product.oldPrice && (
                  <span className="text-sm text-ink/40 line-through">
                    {formatPrice(product.oldPrice)} {currency}
                  </span>
                )}
              </div>

              {product.percent ? (
                <p className="mt-2 inline-flex rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-600">
                  Save {formatPrice(save)} {currency} today
                </p>
              ) : null}

              {product.colors?.length ? (
                <div className="mt-5">
                  <p className="label">Finish</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.colors.map((color, index) => (
                      <span
                        key={`${color}-${index}`}
                        title={`Finish ${index + 1}`}
                        className="h-7 w-7 rounded-full border border-ink/15 ring-2 ring-white"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center rounded-xl border border-ink/15">
                  <button
                    type="button"
                    onClick={() => setQty((value) => Math.max(1, value - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-11 w-11 items-center justify-center text-ink transition hover:bg-sand-100"
                  >
                    <HiMinus className="h-4 w-4" />
                  </button>
                  <span className="w-9 text-center text-sm font-semibold tabular-nums" aria-live="polite">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((value) => Math.min(Math.max(stock, 1), value + 1))}
                    disabled={stock === 0}
                    aria-label="Increase quantity"
                    className="flex h-11 w-11 items-center justify-center text-ink transition hover:bg-sand-100 disabled:opacity-40"
                  >
                    <HiPlus className="h-4 w-4" />
                  </button>
                </div>
                <span className="text-xs text-ink/50">
                  {stock > 0 ? `${stock} in stock` : "Out of stock"}
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:flex sm:flex-wrap">
                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={stock === 0}
                  className={`btn h-12 w-full px-6 text-sm sm:w-auto sm:text-base ${
                    added ? "bg-emerald-600 text-white" : "btn-primary"
                  }`}
                >
                  <FiShoppingCart className="h-5 w-5" />
                  {added ? "Added to cart" : stock === 0 ? "Out of stock" : "Add to cart"}
                </button>
                <a
                  href="#related"
                  className="btn-ghost h-12 w-full px-6 text-sm sm:w-auto sm:text-base"
                >
                  Similar products
                </a>
              </div>
            </div>

            {timeBoxes ? (
              <div className="rounded-2xl border border-ink/10 bg-white p-5">
                <h2 className="text-sm font-semibold text-ink">Time left until the discount ends</h2>
                {/* Four boxes in a fluid grid - fixed 64px squares pushed the page
                    sideways on a 320px screen. */}
                <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
                  {timeBoxes.map(([value, label]) => (
                    <div
                      key={label}
                      className="flex aspect-square flex-col items-center justify-center rounded-xl bg-ink text-white"
                    >
                      <span className="font-display text-xl font-bold tabular-nums">{value}</span>
                      <span className="text-[10px] uppercase tracking-wide text-white/60">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Features */}
            <div className="rounded-2xl border border-ink/10 bg-white p-5">
              <h2 className="text-sm font-semibold text-ink">Product highlights</h2>
              <ul className="mt-3 grid gap-2 text-sm text-ink/70 sm:grid-cols-2">
                {[
                  "Free shipping",
                  "5-year frame warranty",
                  "Installment payment",
                  "Free installation",
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {product.details.length > 0 ? (
          <section className="mt-12">
            <h2 className="section-title">Product details</h2>
            <ul className="mt-6 grid gap-2 text-sm text-ink/70 sm:grid-cols-2">
              {product.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  {detail}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {product.tags.length > 0 ? (
          <div className="mt-12 flex flex-wrap items-center gap-2">
            <span className="label mb-0">Tags</span>
            {product.tags.map((tag) => (
              <span key={tag} className="chip bg-sand-100 text-ink/70">
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        <Reviews productId={product.id} />

        <section id="related" className="mt-12 scroll-mt-20 lg:scroll-mt-32">
          <h2 className="section-title">Related products</h2>
          <div className="mt-6">
            <ProductRail products={related} />
          </div>
        </section>

        <section className="mt-12">
          <h2 className="section-title">Recommended products</h2>
          <div className="mt-6">
            <ProductRail products={recommended} />
          </div>
        </section>
      </main>
    </div>
  );
}

/**
 * Counts down to the moment the flash sale really ends. Without an end date
 * there is no timer - the offer simply runs while the stock lasts.
 */
function useCountdown(endsAt) {
  const [left, setLeft] = useState(null);

  useEffect(() => {
    if (!endsAt) {
      setLeft(null);
      return undefined;
    }

    const deadline = new Date(endsAt).getTime();
    if (Number.isNaN(deadline)) {
      setLeft(null);
      return undefined;
    }

    const tick = () => {
      const diff = Math.max(0, deadline - Date.now());
      setLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endsAt]);

  if (!left) return null;

  return [
    [String(left.seconds).padStart(2, "0"), "Sec"],
    [String(left.minutes).padStart(2, "0"), "Min"],
    [String(left.hours).padStart(2, "0"), "Hour"],
    [String(left.days).padStart(2, "0"), "Day"],
  ];
}
