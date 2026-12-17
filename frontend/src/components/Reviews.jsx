"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FaStar } from "react-icons/fa";
import { apiFetch } from "../lib/storefront";
import { useAuth } from "../context/AuthContext";
import { useStorefront } from "../context/StorefrontContext";

const stars = [1, 2, 3, 4, 5];

/** Approved customer reviews for one product + the form to write a new one. */
export default function Reviews({ productId }) {
  const { user } = useAuth();
  const { reviews } = useStorefront();
  const [rating, setRating] = useState(5);
  const [preview, setPreview] = useState(0);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);
  // /product/<id>#review-<reviewId> opens on that review and marks it.
  const [target, setTarget] = useState("");

  useEffect(() => {
    const id = window.location.hash.replace("#review-", "");
    if (id) setTarget(id);
  }, []);

  const productReviews = useMemo(
    () => (reviews ?? []).filter((item) => item.productId === productId),
    [reviews, productId]
  );

  const submit = async (event) => {
    event.preventDefault();
    if (!user) return;

    setBusy(true);
    setMessage(null);

    try {
      await apiFetch("/reviews", {
        method: "POST",
        body: {
          productId,
          name: user.name,
          email: user.email,
          rating,
          comment: comment.trim(),
        },
      });
      setComment("");
      setRating(5);
      setMessage({ ok: true, text: "Thanks! Your review appears here once it is approved." });
    } catch (error) {
      setMessage({ ok: false, text: error.message });
    } finally {
      setBusy(false);
    }
  };

  const average = productReviews.length
    ? (
        productReviews.reduce((sum, item) => sum + Number(item.rating || 0), 0) /
        productReviews.length
      ).toFixed(1)
    : null;

  return (
    <section className="mt-12" aria-label="Customer reviews">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 className="section-title">Customer reviews</h2>
        {average ? (
          <p className="text-sm text-ink/55">
            {average} out of 5 · {productReviews.length} review
            {productReviews.length === 1 ? "" : "s"}
          </p>
        ) : null}
      </div>

      <div className="mt-6 grid gap-grid lg:grid-cols-[320px_minmax(0,1fr)]">
        {user ? (
          <form onSubmit={submit} className="h-fit rounded-2xl border border-ink/10 bg-white p-5">
            <h3 className="font-display text-base font-semibold text-ink">Write a review</h3>
            <p className="mt-1 text-xs text-ink/50">Reviewing as {user.name}</p>

            <div className="mt-3 flex gap-1">
              {stars.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRating(value)}
                  onMouseEnter={() => setPreview(value)}
                  onMouseLeave={() => setPreview(0)}
                  aria-label={`${value} star${value > 1 ? "s" : ""}`}
                  aria-pressed={rating === value}
                  className="flex h-11 w-11 items-center justify-center transition hover:scale-110"
                >
                  <FaStar
                    className={`h-6 w-6 ${
                      value <= (preview || rating) ? "text-brand-500" : "text-ink/15"
                    }`}
                  />
                </button>
              ))}
            </div>

            <label className="mt-3 grid gap-1.5">
              <span className="label">Your review</span>
              <textarea
                required
                rows={4}
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder="Tell others what you think of this piece…"
                className="field h-auto py-3"
              />
            </label>

            {message ? (
              <p
                className={`mt-3 text-xs font-semibold ${
                  message.ok ? "text-emerald-700" : "text-rose-600"
                }`}
              >
                {message.text}
              </p>
            ) : null}

            <button disabled={busy} className="btn-primary mt-3 h-11 w-full text-xs">
              {busy ? "Sending…" : "Submit review"}
            </button>
          </form>
        ) : (
          <div className="h-fit rounded-2xl border border-dashed border-ink/15 bg-white p-6 text-center">
            <p className="text-sm text-ink/60">Sign in to write a review.</p>
            <Link href="/login" className="btn-primary mt-3 h-10 px-5 text-xs">
              Sign in to review
            </Link>
          </div>
        )}

        <div className="grid h-fit gap-grid">
          {productReviews.length ? (
            productReviews.map((review) => (
              <article
                key={review.id}
                id={`review-${review.id}`}
                className={`scroll-mt-20 rounded-2xl border p-4 lg:scroll-mt-28 ${
                  review.id === target
                    ? "border-brand-400 bg-brand-50 ring-2 ring-brand-500/30"
                    : "border-ink/10 bg-white"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-ink">{review.name}</p>
                  <p className="text-[11px] text-ink/45">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="mt-1 flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                  {stars.map((value) => (
                    <FaStar
                      key={value}
                      className={`h-3.5 w-3.5 ${
                        value <= Number(review.rating) ? "text-brand-500" : "text-ink/15"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink/70">{review.comment}</p>
              </article>
            ))
          ) : (
            <p className="rounded-2xl border border-dashed border-ink/15 bg-white px-4 py-12 text-center text-sm text-ink/50">
              No reviews yet. Be the first to review this piece.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
