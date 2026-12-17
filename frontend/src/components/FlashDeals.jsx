"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FiShoppingCart } from "react-icons/fi";
import { useStorefront } from "../context/StorefrontContext";
import ProductCard from "./ProductCard";

/**
 * Counts down to the moment the flash sale really ends.
 *
 * Without an end date there is no timer - the offer simply runs while the
 * stock lasts, which is what the section description says.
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
        hours: Math.floor(diff / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endsAt]);

  return left;
}

function TimeBox({ value, label }) {
  return (
    <div className="flex min-w-[52px] flex-col items-center rounded-xl bg-white px-2 py-2 text-ink shadow-sm">
      <span className="font-display text-xl font-bold tabular-nums">
        {String(value ?? 0).padStart(2, "0")}
      </span>
      <span className="text-[10px] uppercase tracking-wide text-ink/50">{label}</span>
    </div>
  );
}

function Countdown({ endsAt, tone = "light" }) {
  const left = useCountdown(endsAt);

  if (!left) {
    return (
      <p className={`text-sm ${tone === "light" ? "text-white/60" : "text-ink/55"}`}>
        Limited time - while stock lasts.
      </p>
    );
  }

  return (
    <div className="flex items-end gap-2">
      <TimeBox value={left.hours} label="Hours" />
      <TimeBox value={left.minutes} label="Min" />
      <TimeBox value={left.seconds} label="Sec" />
    </div>
  );
}

// The admin picks the flash sale products; without that list every discounted
// product is a deal.
const selectDeals = (flashSaleProducts, products, limit) => {
  const list =
    flashSaleProducts.length > 0
      ? flashSaleProducts
      : [...products]
          .filter((product) => product.percent)
          .sort(
            (a, b) =>
              Number(b.percent.replace("%", "")) - Number(a.percent.replace("%", ""))
          );

  return limit ? list.slice(0, limit) : list;
};

export default function FlashDeals() {
  const { flashSaleProducts, products, flashSaleEndsAt } = useStorefront();

  const deals = useMemo(
    () => selectDeals(flashSaleProducts, products, 4),
    [flashSaleProducts, products]
  );

  return (
    <section id="deals" className="section scroll-mt-20 lg:scroll-mt-32">
      <div className="container-page">
        <div className="overflow-hidden rounded-3xl bg-ink p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-400">
                Limited time
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Flash sale — up to 60% off
              </h2>
            </div>

            <Countdown endsAt={flashSaleEndsAt} />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-grid sm:grid-cols-3 lg:grid-cols-4">
            {deals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-sm">
            <p className="text-white/60">
              Prices drop again when the timer ends — join the list to get a reminder.
            </p>
            <Link href="/flash-sale" className="btn-primary h-11 px-5">
              <FiShoppingCart className="h-4 w-4" />
              See all deals
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Every flash sale product - the page the "See all deals" button opens. */
export function FlashDealsPage() {
  const { flashSaleProducts, products, flashSaleEndsAt } = useStorefront();

  const deals = useMemo(
    () => selectDeals(flashSaleProducts, products),
    [flashSaleProducts, products]
  );

  return (
    <main className="container-page section">
      <div className="rounded-3xl bg-ink p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-400">
              Limited time
            </p>
            <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Flash sale — up to 60% off
            </h1>
            <p className="mt-1 text-sm text-white/60">
              {deals.length} product{deals.length === 1 ? "" : "s"} on sale
            </p>
          </div>

          <Countdown endsAt={flashSaleEndsAt} />
        </div>
      </div>

      {deals.length ? (
        <div className="mt-8 grid grid-cols-2 gap-grid sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {deals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-2xl border border-dashed border-ink/20 px-4 py-16 text-center text-sm text-ink/55">
          No flash sale products right now - check back soon.
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-ink/55">
          Prices drop again when the timer ends - join the list to get a reminder.
        </p>
        <Link href="/" className="btn-ghost h-11 px-5">
          Continue shopping
        </Link>
      </div>
    </main>
  );
}
