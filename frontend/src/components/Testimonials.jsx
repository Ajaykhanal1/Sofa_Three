import { useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { FaStar, FaCheckCircle } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { useStorefront } from "../context/StorefrontContext";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  const { testimonials, products } = useStorefront();
  const trackRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0 });
  const movedRef = useRef(false);

  const titles = useMemo(
    () => Object.fromEntries(products.map((product) => [product.id, product.title])),
    [products]
  );

  // The headline counts the real reviews, not a number typed into the code.
  const rated = testimonials.filter((item) => item.rating > 0);
  const average = rated.length
    ? (rated.reduce((sum, item) => sum + item.rating, 0) / rated.length).toFixed(1)
    : null;

  // The row is doubled so the scroll can wrap back to the start without a gap.
  const row = [...testimonials, ...testimonials];

  // Auto scroll to the right, wrap at the end of the first copy. Dragging
  // pauses it.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame;
    const step = () => {
      if (!dragRef.current.active) {
        track.scrollLeft += 0.5;
        const half = track.scrollWidth / 2;
        if (track.scrollLeft >= half) track.scrollLeft -= half;
      }
      frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);

  const handleDown = (event) => {
    // Touch keeps the native scrolling, the mouse gets the drag.
    if (event.pointerType === "touch") return;

    const track = trackRef.current;
    dragRef.current = { active: true, startX: event.clientX, startScroll: track.scrollLeft };
    movedRef.current = false;
  };

  const handleMove = (event) => {
    const track = trackRef.current;
    const drag = dragRef.current;
    if (!drag.active) return;
    const next = drag.startScroll - (event.clientX - drag.startX);
    if (Math.abs(next - drag.startScroll) > 6) movedRef.current = true;
    track.scrollLeft = next;
  };

  const handleUp = () => {
    dragRef.current.active = false;
  };

  // A drag that ends on a card must not open the product behind it.
  const handleClick = (event) => {
    if (movedRef.current) {
      event.preventDefault();
      movedRef.current = false;
    }
  };

  return (
    <section className="bg-white section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Customer reviews"
          title={
            average
              ? `Rated ${average} out of 5 by ${rated.length} buyer${rated.length === 1 ? "" : "s"}`
              : "What our buyers say"
          }
          subtitle="Only verified SofaShop orders can leave a review — no paid ratings, no fake badges."
        />
      </div>

      {/* The rail runs edge to edge, the heading above it stays in the
          container - the heading's own margin sets the gap to the cards. */}
      <div className="relative overflow-hidden">
        <div
          ref={trackRef}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerUp={handleUp}
          onPointerCancel={handleUp}
          onPointerLeave={handleUp}
          onDragStart={(event) => event.preventDefault()}
          className="hide-scrollbar flex cursor-grab select-none overflow-x-auto active:cursor-grabbing"
        >
          {row.map((item, index) => {
            const title = titles[item.productId] ?? "";
            const card = (
              <>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar
                      key={i}
                      className={`h-4 w-4 ${
                        i < item.rating ? "text-brand-500" : "text-ink/15"
                      }`}
                    />
                  ))}
                </div>

                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink/75">
                  “{item.body}”
                </blockquote>

                <figcaption className="mt-5 flex items-center gap-3 border-t border-ink/10 pt-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-brand-400">
                    {item.name.charAt(0)}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink">{item.name}</span>
                    <span className="mt-0.5 flex items-center gap-1.5 text-xs text-ink/50">
                      {item.verified ? (
                        <span className="inline-flex shrink-0 items-center gap-1 text-brand-600">
                          <FaCheckCircle className="h-3.5 w-3.5" />
                          Verified
                        </span>
                      ) : null}
                      <span className="truncate">{title || item.city || "Customer review"}</span>
                    </span>
                  </span>

                  <FiArrowRight className="ml-auto h-4 w-4 shrink-0 text-ink/30 transition duration-300 group-hover:translate-x-0.5 group-hover:text-ink" />
                </figcaption>
              </>
            );

            return (
              <div
                key={`${item.id ?? item.name}-${index}`}
                className="w-[85vw] shrink-0 pr-[var(--grid-gap)] sm:w-[320px]"
              >
                {item.productId ? (
                  <Link
                    href={`/product/${item.productId}#review-${item.id}`}
                    onClick={handleClick}
                    className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-sand-50 p-6 transition hover:border-brand-400 hover:shadow-card"
                  >
                    <figure className="flex h-full flex-col">{card}</figure>
                  </Link>
                ) : (
                  <figure className="flex h-full flex-col rounded-2xl border border-ink/10 bg-sand-50 p-6">
                    {card}
                  </figure>
                )}
              </div>
            );
          })}
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent" />
      </div>
    </section>
  );
}
