"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { FaBoxesStacked, FaLandmark } from "react-icons/fa6";
import { useStorefront } from "../context/StorefrontContext";

// Instalments start at this order value - the business rule to change.
const INSTALMENT_FROM = 100000;

export default function PromoBanner() {
  const { settings, currency, products } = useStorefront();
  const place = settings.address || "Kathmandu, Nepal";
  const city = place.split(",")[0] || "Kathmandu";
  // "Rs." already ends in a dot, so the sentence needs only one.
  const unit = currency.replace(/\.$/, "");

  return (
    <section id="showroom" className="container-page section scroll-mt-20 lg:scroll-mt-32">
      <div className="grid gap-grid lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-3xl lg:col-span-2">
          <img
            src="/images/body/Room.jpg"
            alt="SofaShop showroom living room"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* The scrim has to stay dark under the copy on every width: on a
              phone the text fills the whole panel, so the fade cannot start
              at the left edge like it does on a wide screen. */}
          <div className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/80 to-ink/90 sm:bg-gradient-to-r sm:from-ink/95 sm:via-ink/90 sm:via-70% sm:to-ink/10" />
          <div className="relative z-10 flex h-full min-h-[320px] flex-col justify-center p-6 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-400">
              {city} showroom
            </p>
            <h3 className="mt-2 max-w-md font-display text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
              Sit on it before you buy it
            </h3>
            <p className="mt-3 max-w-md text-sm text-white/70">
              {products.length} pieces on display in {place}. Our designers help you match fabric,
              size and delivery to your rooms — for free.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/store-locator" className="btn-primary h-11 px-5 text-sm">
                Book a visit
                <FiArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/shop"
                className="btn h-11 border border-white/30 px-5 text-sm text-white transition hover:bg-white/10"
              >
                Explore collections
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-grid sm:grid-cols-2 lg:grid-cols-1">
          <div className="flex flex-col justify-between rounded-3xl bg-brand-500 p-6 sm:p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/30">
              <FaBoxesStacked className="h-5 w-5 text-ink" />
            </span>
            <div className="mt-6">
              <h4 className="font-display text-xl font-semibold text-ink">
                Imported collections
              </h4>
              <p className="mt-1.5 text-sm text-ink/75">
                Italian and Turkish upholstery, cleared for you in {place}.
              </p>
              <Link
                href="/shop?collection=royal-collection"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink underline-offset-4 hover:underline"
              >
                View the collection
                <FiArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl bg-ink p-6 sm:p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
              <FaLandmark className="h-5 w-5 text-brand-400" />
            </span>
            <div className="mt-6">
              <h4 className="font-display text-xl font-semibold text-white">
                Pay in 12 instalments
              </h4>
              <p className="mt-1.5 text-sm text-white/65">
                0% interest for orders above {INSTALMENT_FROM.toLocaleString("en-US")} {unit}.
                Instant approval at checkout.
              </p>
              <Link
                href="/faqs#payment"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-400 underline-offset-4 hover:underline"
              >
                See how it works
                <FiArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
