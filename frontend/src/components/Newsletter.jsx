"use client";

import { useState } from "react";
import { FiCheck, FiMail } from "react-icons/fi";
import { apiFetch } from "../lib/storefront";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      return;
    }

    try {
      await apiFetch("/newsletter", {
        method: "POST",
        body: { email: email.trim() },
      });
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="container-page section">
      <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-10 sm:px-12 sm:py-14">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-2">
          <div>
            <span className="chip bg-brand-500/15 text-brand-400 ring-1 ring-inset ring-brand-400/30">
              <FiMail className="h-3.5 w-3.5" />
              Offers & new arrivals
            </span>
            <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Get 10% off your first order
            </h2>
            <p className="mt-3 max-w-lg text-sm text-white/65">
              One email a week: new collections, price drops and the occasional flash sale.
              No spam, unsubscribe any time.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="lg:justify-self-end lg:w-full lg:max-w-md">
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setStatus(null);
                }}
                placeholder="you@example.com"
                aria-label="Email address"
                className="h-12 w-full rounded-xl border border-white/15 bg-white/10 px-4 text-sm text-white placeholder:text-white/40 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30"
              />
              <button type="submit" className="btn-primary h-12 px-6 text-sm">
                Subscribe
              </button>
            </div>

            {status === "success" && (
              <p className="mt-3 flex items-center gap-2 text-sm font-medium text-emerald-300">
                <FiCheck className="h-4 w-4" />
                You&apos;re on the list — we&apos;ll email you when something good arrives.
              </p>
            )}
            {status === "error" && (
              <p className="mt-3 text-sm font-medium text-rose-300">
                Please enter a valid email address.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
