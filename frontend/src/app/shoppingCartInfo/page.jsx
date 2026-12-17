"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useStorefront } from "../../context/StorefrontContext";
import { apiFetch } from "../../lib/storefront";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import BackToTop from "../../components/BackToTop";

const formatPrice = (value) => Number(value || 0).toLocaleString("en-US");

const emptyCustomer = { name: "", email: "", phone: "", address: "", city: "" };

export default function ShoppingCartInfo() {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } = useCart();
  const { currentUser } = useAuth();
  const { currency } = useStorefront();

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [error, setError] = useState(null);
  const [customer, setCustomer] = useState(emptyCustomer);

  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [promoBusy, setPromoBusy] = useState(false);

  const [shipping, setShipping] = useState(0);
  const [shippingNote, setShippingNote] = useState("");

  // One key per checkout attempt, so a double click or a retried request
  // cannot create a second order.
  const attemptKey = useRef(null);
  if (attemptKey.current === null) {
    attemptKey.current = `sofa-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }

  useEffect(() => {
    if (!currentUser) return;
    setCustomer((current) => ({
      ...current,
      name: current.name || currentUser.name || "",
      email: current.email || currentUser.email || "",
      phone: current.phone || currentUser.phone || "",
    }));
  }, [currentUser]);

  const subtotal = useMemo(
    () => cart.reduce((total, product) => total + product.price * product.quantity, 0),
    [cart]
  );

  // The delivery quote comes from the server, so the number on screen is the
  // number that gets charged.
  const city = customer.city.trim();
  useEffect(() => {
    if (!city) {
      setShipping(0);
      return undefined;
    }

    let active = true;
    const params = new URLSearchParams({ city, subtotal: String(subtotal) });

    apiFetch(`/delivery/quote?${params.toString()}`)
      .then((data) => {
        if (!active) return;
        setShipping(Number(data.shipping ?? 0));
        setShippingNote(
          data.free
            ? "Free delivery to this address."
            : `Delivery to ${city} is charged on top of the order total.`
        );
      })
      .catch(() => {
        if (active) setShipping(0);
      });

    return () => {
      active = false;
    };
  }, [city, subtotal]);

  const discount = promo?.discount ?? 0;
  const total = Math.max(0, subtotal - discount) + shipping;

  const applyPromo = async (event) => {
    event.preventDefault();
    const code = promoInput.trim();
    if (!code) return;

    setPromoBusy(true);
    setPromoError("");
    try {
      const data = await apiFetch("/promo-codes/validate", {
        method: "POST",
        body: { code, subtotal },
      });
      setPromo({ code: data.code, discount: Number(data.discount ?? 0) });
      setPromoInput(data.code);
    } catch (requestError) {
      setPromo(null);
      setPromoError(requestError.message || "That code cannot be used on this order.");
    } finally {
      setPromoBusy(false);
    }
  };

  const removePromo = () => {
    setPromo(null);
    setPromoInput("");
    setPromoError("");
  };

  const handleCheckout = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const order = await apiFetch("/orders", {
        method: "POST",
        body: {
          customer,
          lines: cart.map((product) => ({
            id: product.id,
            qty: product.quantity,
          })),
          promoCode: promo?.code ?? "",
          idempotencyKey: attemptKey.current,
        },
      });

      setPlacedOrder(order);
      clearCart();
    } catch (requestError) {
      setError(requestError.message || "Could not place the order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const itemCount = cart.reduce((total, product) => total + product.quantity, 0);

  return (
    <div>
      <Navbar />

      <main className="container-page section">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Shopping cart
        </h1>
        <p className="mt-2 text-sm text-ink/55">
          {itemCount} {itemCount === 1 ? "item" : "items"} · prices include VAT
        </p>

        {placedOrder ? (
          <div className="mt-8 rounded-2xl border border-ink/10 bg-white p-10 text-center">
            <h2 className="font-display text-2xl font-semibold text-ink">Order placed</h2>
            <p className="mt-2 text-sm text-ink/60">
              Your order number is{" "}
              <span className="font-semibold text-ink">{placedOrder.number}</span>. We will call
              you to confirm the delivery.
            </p>
            <dl className="mx-auto mt-6 max-w-sm space-y-2 text-sm">
              <div className="flex justify-between text-ink/65">
                <dt>Items</dt>
                <dd>{formatPrice(placedOrder.subtotal)} {currency}</dd>
              </div>
              {placedOrder.discount > 0 ? (
                <div className="flex justify-between text-emerald-700">
                  <dt>Discount{placedOrder.promoCode ? ` (${placedOrder.promoCode})` : ""}</dt>
                  <dd>-{formatPrice(placedOrder.discount)} {currency}</dd>
                </div>
              ) : null}
              <div className="flex justify-between text-ink/65">
                <dt>Delivery</dt>
                <dd>
                  {Number(placedOrder.shipping ?? 0) === 0
                    ? "Free"
                    : `${formatPrice(placedOrder.shipping)} ${currency}`}
                </dd>
              </div>
              <div className="flex justify-between border-t border-ink/10 pt-2 text-base font-semibold text-ink">
                <dt>Total</dt>
                <dd>{formatPrice(placedOrder.total)} {currency}</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link href="/profile" className="btn-primary">
                View my orders
              </Link>
              <Link href="/shop" className="btn-ghost">
                Continue shopping
              </Link>
            </div>
          </div>
        ) : cart.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-ink/10 bg-white p-12 text-center">
            <p className="text-sm text-ink/60">Your shopping cart is empty.</p>
            <Link href="/shop" className="btn-primary mt-5">
              Browse products
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
            <ul className="space-y-3">
              {cart.map((product) => (
                <li
                  key={product.id}
                  className="flex flex-col gap-4 rounded-2xl border border-ink/10 bg-white p-4 sm:flex-row sm:items-center"
                >
                  <Link href={`/product/${product.id}`} className="shrink-0">
                    <img
                      src={product.img}
                      alt={product.title}
                      loading="lazy"
                      decoding="async"
                      className="h-28 w-28 max-w-full rounded-xl object-cover sm:h-24 sm:w-24"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/product/${product.id}`}
                      className="line-clamp-2 text-sm font-medium text-ink transition hover:text-brand-600"
                    >
                      {product.title}
                    </Link>
                    <p className="mt-1 text-sm font-bold text-emerald-700">
                      {formatPrice(product.price)} {currency}
                    </p>
                    {Number(product.stock ?? 0) > 0 && product.quantity >= Number(product.stock) ? (
                      <p className="mt-1 text-xs font-semibold text-amber-600">
                        This is all we have in stock
                      </p>
                    ) : null}
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center rounded-xl border border-ink/10">
                      <button
                        type="button"
                        onClick={() => decreaseQuantity(product.id)}
                        aria-label={`Decrease quantity of ${product.title}`}
                        className="flex h-11 w-11 items-center justify-center text-ink transition hover:bg-sand-100"
                      >
                        <FiMinus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold text-ink">
                        {product.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => increaseQuantity(product.id)}
                        aria-label={`Increase quantity of ${product.title}`}
                        className="flex h-11 w-11 items-center justify-center text-ink transition hover:bg-sand-100"
                      >
                        <FiPlus className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      aria-label={`Remove ${product.title} from the cart`}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/10 text-ink/60 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="h-fit rounded-2xl border border-ink/10 bg-white p-5 lg:sticky lg:top-32">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-ink/50">
                Order summary
              </h2>

              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between text-ink/70">
                  <dt>Items subtotal</dt>
                  <dd className="font-medium text-ink">{formatPrice(subtotal)} {currency}</dd>
                </div>
                {discount > 0 ? (
                  <div className="flex justify-between text-emerald-700">
                    <dt>Discount {promo?.code ? `(${promo.code})` : ""}</dt>
                    <dd className="font-medium">-{formatPrice(discount)} {currency}</dd>
                  </div>
                ) : null}
                <div className="flex justify-between text-ink/70">
                  <dt>Delivery</dt>
                  <dd className="font-medium text-ink">
                    {shipping === 0 ? "Free" : `${formatPrice(shipping)} ${currency}`}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-ink/10 pt-3 text-base">
                  <dt className="font-semibold text-ink">Amount payable</dt>
                  <dd className="font-display font-bold text-emerald-700">
                    {formatPrice(total)} {currency}
                  </dd>
                </div>
              </dl>

              {/* Promo code */}
              <form onSubmit={applyPromo} className="mt-4">
                <label className="label" htmlFor="promo">
                  Discount code
                </label>
                {promo ? (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-sm">
                    <span className="font-semibold text-emerald-700">{promo.code}</span>
                    <button
                      type="button"
                      onClick={removePromo}
                      className="text-xs font-semibold text-emerald-700 underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      id="promo"
                      value={promoInput}
                      onChange={(event) => setPromoInput(event.target.value.toUpperCase())}
                      placeholder="Enter code"
                      className="field"
                    />
                    <button
                      type="submit"
                      disabled={promoBusy || !promoInput.trim()}
                      className="btn-dark h-11 shrink-0 px-4 text-sm"
                    >
                      {promoBusy ? "…" : "Apply"}
                    </button>
                  </div>
                )}
                {promoError ? (
                  <p className="mt-2 text-xs font-semibold text-rose-600">{promoError}</p>
                ) : null}
              </form>

              {!checkoutOpen ? (
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(true)}
                  className="btn-primary mt-5 h-12 w-full"
                >
                  Checkout
                </button>
              ) : (
                <form onSubmit={handleCheckout} className="mt-5 grid gap-3">
                  {[
                    { id: "name", label: "Full name", type: "text", required: true, autoComplete: "name" },
                    { id: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                    { id: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel" },
                    { id: "address", label: "Address", type: "text", required: true, autoComplete: "street-address" },
                    { id: "city", label: "City", type: "text", required: true, autoComplete: "address-level2" },
                  ].map((field) => (
                    <div key={field.id}>
                      <label className="label" htmlFor={field.id}>
                        {field.label}
                      </label>
                      <input
                        id={field.id}
                        type={field.type}
                        required={field.required}
                        autoComplete={field.autoComplete}
                        value={customer[field.id]}
                        onChange={(e) =>
                          setCustomer((current) => ({
                            ...current,
                            [field.id]: e.target.value,
                          }))
                        }
                        className="field"
                      />
                    </div>
                  ))}

                  {shippingNote ? (
                    <p className="text-xs text-ink/50">{shippingNote}</p>
                  ) : null}

                  {error && (
                    <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-600">
                      {error}
                    </p>
                  )}

                  <button type="submit" disabled={submitting} className="btn-primary h-12 w-full">
                    {submitting ? "Placing order…" : `Pay ${formatPrice(total)} ${currency}`}
                  </button>
                </form>
              )}

              <p className="mt-3 text-center text-xs text-ink/45">
                Cash on delivery, card and 12-month instalment plans accepted.
              </p>
            </aside>
          </div>
        )}
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
