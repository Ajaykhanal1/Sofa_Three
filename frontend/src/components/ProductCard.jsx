"use client";

import Link from "next/link";
import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useStorefront } from "../context/StorefrontContext";

/**
 * The one product card used everywhere: home rails, the flash sale, the shop
 * grid and the related products on a product page. Keep the markup here so the
 * cards never drift apart again.
 */
export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { currency } = useStorefront();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!addToCart(product)) return;
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const stock = Number(product.stock ?? 0);
  const rating = Number(product.rating ?? 0);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-inset ring-ink/5 transition duration-500 hover:shadow-lift">
      <div className="relative aspect-square overflow-hidden bg-sand-100">
        <Link href={`/product/${product.id}`} aria-label={product.title} className="block size-full">
          <img
            src={product.img}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-contain p-2.5 transition duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        <div className="absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5">
          {product.percent ? (
            <span className="rounded-lg bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
              -{product.percent}
            </span>
          ) : null}
          {product.badge ? (
            <span className="rounded-lg bg-ink px-1.5 py-0.5 text-[10px] font-semibold text-white">
              {product.badge}
            </span>
          ) : null}
        </div>

        {rating ? (
          <span className="absolute right-2.5 top-2.5 flex items-center gap-0.5 rounded-full bg-white/85 px-1.5 py-0.5 text-[10px] font-semibold text-ink backdrop-blur">
            <FaStar className="h-3 w-3 text-brand-500" />
            {rating.toFixed(1)}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col border-t border-ink/10 p-2.5 sm:p-3">
        <h3 className="truncate font-display text-sm font-semibold tracking-tight text-ink">
          <Link href={`/product/${product.id}`} className="transition hover:text-brand-600">
            {product.title}
          </Link>
        </h3>

        <div className="mt-1 flex items-baseline gap-1.5 overflow-hidden">
          <span className="shrink-0 font-display text-lg font-bold text-emerald-700">
            {product.price}
          </span>
          <span className="shrink-0 text-[11px] text-ink/45">{currency}</span>
          {product.oldPrice ? (
            <span className="truncate text-[11px] text-ink/40 line-through">{product.oldPrice}</span>
          ) : null}
        </div>

        <div className="mt-auto pt-3">
          {/* The label is kept short enough to sit inside a two-column grid
              on the narrowest phones. */}
          <button
            onClick={handleAddToCart}
            disabled={stock === 0}
            className={`flex w-full items-center justify-center gap-1 rounded-full px-2 py-2 text-[12px] font-semibold transition sm:gap-1.5 sm:px-3 sm:text-[13px] ${
              added
                ? "bg-emerald-600 text-white"
                : stock === 0
                  ? "cursor-not-allowed bg-sand-100 text-ink/45"
                  : "bg-ink text-white hover:bg-ink-700"
            }`}
          >
            <FiShoppingCart className="h-4 w-4 shrink-0" />
            {added ? "Added" : stock === 0 ? "Out of stock" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
