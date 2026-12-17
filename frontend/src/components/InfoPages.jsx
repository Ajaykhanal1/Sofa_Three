"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaTruckArrowRight } from "react-icons/fa6";
import { FaShieldAlt, FaMapMarkerAlt, FaHeadset } from "react-icons/fa";
import { apiFetch } from "../lib/storefront";
import { useStorefront } from "../context/StorefrontContext";
import PageShell from "./PageShell";

const card = "rounded-2xl border border-ink/10 bg-white p-5";

export function About() {
  const { settings } = useStorefront();

  const features = [
    { icon: FaShieldAlt, title: "5-year frame warranty", text: "Frames built to last." },
    { icon: FaTruckArrowRight, title: "Free local delivery", text: "Across the Kathmandu valley." },
    { icon: FaMapMarkerAlt, title: "Showroom", text: "See and feel before you buy." },
    { icon: FaHeadset, title: "Real support", text: "Talk to our furniture team." },
  ];

  return (
    <PageShell>
      <div className={`${card} grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-center`}>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
            Our story
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
            Furniture made to stay
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/70">
            {settings.fullName || "SofaShop"} handcrafts sofas, beds, wardrobes and dining furniture
            for every home. We combine local craftsmanship with durable materials so each piece looks
            good and lasts for years.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/#bestsellers" className="btn-primary h-11 px-5">
              Shop the collection
            </Link>
            <Link href="/contact" className="btn-ghost h-11 px-5">
              Talk to us
            </Link>
          </div>
        </div>
        <img
          src="/images/home/hero-1.webp"
          alt="Handcrafted furniture"
          className="h-64 w-full rounded-2xl bg-sand-100 object-cover"
        />
      </div>

      <div className="mt-8 grid gap-grid sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <div key={feature.title} className={card}>
            <feature.icon className="h-5 w-5 text-brand-600" />
            <h2 className="mt-3 font-display text-sm font-semibold text-ink">{feature.title}</h2>
            <p className="mt-1 text-xs text-ink/55">{feature.text}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

const subjects = ["General", "Order", "Product", "Warranty", "Delivery", "Careers"];

export function Contact({ initialSubject = "General" }) {
  const { settings, contactChannels } = useStorefront();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: initialSubject,
    message: "",
  });
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null);

  // A link like /contact?subject=Warranty has to land on that subject, even
  // when the page is already open.
  useEffect(() => {
    setForm((current) => ({ ...current, subject: initialSubject }));
  }, [initialSubject]);

  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setStatus(null);

    try {
      await apiFetch("/contact", { method: "POST", body: form });
      setStatus({ ok: true, message: "Message sent. We will get back to you soon." });
      setForm((prev) => ({ ...prev, name: "", email: "", phone: "", message: "" }));
    } catch (error) {
      setStatus({ ok: false, message: error.message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <PageShell>
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">Contact us</h1>
      <p className="mt-2 text-sm text-ink/60">
        Questions about an order, a product or your home? Send us a message.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <form onSubmit={submit} className={`${card} grid gap-4`}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5">
              <span className="label">Your name</span>
              <input required value={form.name} onChange={update("name")} className="field" />
            </label>
            <label className="grid gap-1.5">
              <span className="label">Email</span>
              <input
                required
                type="email"
                value={form.email}
                onChange={update("email")}
                className="field"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5">
              <span className="label">Phone</span>
              <input value={form.phone} onChange={update("phone")} className="field" />
            </label>
            <label className="grid gap-1.5">
              <span className="label">Subject</span>
              <select value={form.subject} onChange={update("subject")} className="field">
                {(subjects.includes(form.subject) ? subjects : [form.subject, ...subjects]).map(
                  (subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  )
                )}
              </select>
            </label>
          </div>

          <label className="grid gap-1.5">
            <span className="label">Message</span>
            <textarea
              required
              rows={6}
              value={form.message}
              onChange={update("message")}
              className="field h-auto py-3"
            />
          </label>

          {status ? (
            <p
              className={`text-sm font-semibold ${
                status.ok ? "text-emerald-700" : "text-rose-600"
              }`}
            >
              {status.message}
            </p>
          ) : null}

          <button disabled={busy} className="btn-primary h-11 w-fit px-6 text-sm">
            {busy ? "Sending…" : "Send message"}
          </button>
        </form>

        <aside className="grid h-fit gap-grid">
          <div className={card}>
            <h2 className="font-display text-sm font-semibold text-ink">Reach us directly</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink/70">
              {contactChannels.map((channel) => (
                <li key={channel.label}>
                  <span className="block text-[11px] uppercase tracking-wide text-ink/40">
                    {channel.label}
                  </span>
                  {channel.label === "Email" ? (
                    <a href={`mailto:${channel.value}`} className="hover:text-brand-600">
                      {channel.value}
                    </a>
                  ) : channel.label === "Support center" ? (
                    <a href={`tel:${channel.value}`} className="hover:text-brand-600">
                      {channel.value}
                    </a>
                  ) : (
                    <span>{channel.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className={card}>
            <h2 className="font-display text-sm font-semibold text-ink">Order help</h2>
            <p className="mt-2 text-xs text-ink/55">
              Already placed an order? Track it or check our delivery answers.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link href="/orders" className="btn-ghost h-9 px-4 text-xs">
                Track order
              </Link>
              <Link href="/faqs" className="btn-ghost h-9 px-4 text-xs">
                FAQs
              </Link>
            </div>
          </div>

          {settings.address ? (
            <div className={card}>
              <h2 className="font-display text-sm font-semibold text-ink">Showroom</h2>
              <p className="mt-2 flex items-start gap-2 text-xs text-ink/60">
                <FaMapMarkerAlt className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                {settings.address}
              </p>
            </div>
          ) : null}
        </aside>
      </div>
    </PageShell>
  );
}

const faqs = [
  {
    id: "delivery",
    q: "Do you offer free delivery?",
    a: "Yes. Delivery is free on furniture orders inside the Kathmandu valley. For locations outside the valley, our team confirms the delivery charge before dispatch.",
  },
  {
    id: "warranty",
    q: "What does the warranty cover?",
    a: "Sofa frames are covered for 5 years against manufacturing defects. Fabric, cushions and normal wear are excluded. Contact us with your order number if you need a warranty check.",
  },
  {
    id: "cancel",
    q: "Can I cancel my order?",
    a: "Yes, while the order is still in Placed status. Open the order from your account page and use Cancel order. Once confirmed or shipped, contact our team instead.",
  },
  {
    id: "payment",
    q: "Which payment methods do you accept?",
    a: "We accept bank transfer and cash on delivery. Our team shares the bank details after your order is placed.",
  },
  {
    id: "showroom",
    q: "Can I visit the showroom?",
    a: "Yes. Our showroom is open Sunday to Friday. See the store locator page for the address and contact details.",
  },
];

export function Faqs() {
  // A link like /faqs#payment has to land on an open answer, not a closed one.
  const [open, setOpen] = useState("");

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (id) setOpen(id);
  }, []);

  return (
    <PageShell>
      <div className="reading-column">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
          Frequently asked questions
        </h1>
        <p className="mt-2 text-sm text-ink/60">
          Quick answers about delivery, warranty, payment and orders.
        </p>

        <div className="mt-8 grid gap-grid">
          {faqs.map((item) => (
            <details
              key={item.id}
              id={item.id}
              open={open === item.id}
              onToggle={(event) => setOpen(event.currentTarget.open ? item.id : "")}
              className={`${card} scroll-mt-20 lg:scroll-mt-24`}
            >
              <summary className="cursor-pointer font-display text-sm font-semibold text-ink">
                {item.q}
              </summary>
              <p className="mt-3 text-xs leading-relaxed text-ink/60">{item.a}</p>
            </details>
          ))}
        </div>

        <div className={`${card} mt-6`}>
          <h2 className="font-display text-sm font-semibold text-ink">Still need help?</h2>
          <p className="mt-1 text-xs text-ink/55">Our team is happy to answer.</p>
          <Link href="/contact" className="btn-primary mt-3 h-10 px-5 text-xs">
            Contact us
          </Link>
        </div>
      </div>
    </PageShell>
  );
}

export function Help() {
  const options = [
    { icon: FaTruckArrowRight, title: "Track an order", text: "Check your latest order status.", href: "/orders" },
    { icon: FaHeadset, title: "Delivery answers", text: "Timing and charges.", href: "/faqs#delivery" },
    { icon: FaShieldAlt, title: "Warranty", text: "Frame coverage and claims.", href: "/faqs#warranty" },
    { icon: FaMapMarkerAlt, title: "Contact support", text: "Send our team a message.", href: "/contact" },
  ];

  return (
    <PageShell>
      <div className="reading-column">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
          Help &amp; support
        </h1>
        <p className="mt-2 text-sm text-ink/60">Choose what you need help with.</p>

        <div className="mt-8 grid gap-grid sm:grid-cols-2">
          {options.map((option) => (
            <Link key={option.title} href={option.href} className={`${card} transition hover:border-brand-500`}>
              <option.icon className="h-5 w-5 text-brand-600" />
              <h2 className="mt-3 font-display text-sm font-semibold text-ink">{option.title}</h2>
              <p className="mt-1 text-xs text-ink/55">{option.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

export function StoreLocator() {
  const { settings, contactChannels } = useStorefront();
  const address = settings.address || "";
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <PageShell>
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">Store locator</h1>
      <p className="mt-2 text-sm text-ink/60">Visit us in the showroom.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
        <div className={`${card} grid gap-3`}>
          <h2 className="font-display text-lg font-semibold text-ink">
            {settings.fullName || "SofaShop"}
          </h2>
          <p className="flex items-start gap-2 text-sm text-ink/65">
            <FaMapMarkerAlt className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
            {address}
          </p>
          <p className="text-sm text-ink/65">Sunday – Friday, 10:00 AM – 7:00 PM</p>
          {contactChannels
            .filter((channel) => channel.label !== "Showroom")
            .map((channel) => (
              <p key={channel.label} className="text-sm text-ink/65">
                {channel.label}: <span className="font-semibold text-ink">{channel.value}</span>
              </p>
            ))}
          <div className="mt-2 flex flex-wrap gap-2">
            <a href={maps} target="_blank" rel="noreferrer" className="btn-primary h-10 px-5 text-xs">
              Open in Google Maps
            </a>
            <Link href="/contact" className="btn-ghost h-10 px-5 text-xs">
              Send a message
            </Link>
          </div>
        </div>

        <div className={`${card} flex min-h-72 flex-col items-center justify-center bg-sand-50`}>
          <FaMapMarkerAlt className="h-10 w-10 text-brand-600" />
          <p className="mt-3 font-display text-base font-semibold text-ink">{address}</p>
          <p className="mt-1 text-xs text-ink/55">Map link opens in a new tab.</p>
        </div>
      </div>
    </PageShell>
  );
}

const statusStyles = {
  Placed: "bg-sky-100 text-sky-700",
  Confirmed: "bg-brand-100 text-brand-700",
  Shipped: "bg-indigo-100 text-indigo-700",
  Delivered: "bg-emerald-100 text-emerald-700",
  Cancelled: "bg-rose-100 text-rose-700",
};

export function TrackOrder() {
  const { currency } = useStorefront();
  const [number, setNumber] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setOrder(null);
    setError("");

    try {
      const data = await apiFetch(
        `/orders/${encodeURIComponent(number.trim())}?email=${encodeURIComponent(email.trim())}`
      );
      setOrder(data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <PageShell>
      <div className="reading-column">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">Track order</h1>
        <p className="mt-2 text-sm text-ink/60">
          Enter the order number and the email you used when ordering.
        </p>
        <p className="mt-1 text-sm text-ink/55">
          Signed in?{" "}
          <Link href="/profile" className="font-semibold text-brand-600 hover:underline">
            All your orders are on your profile
          </Link>
          .
        </p>

        <form onSubmit={submit} className={`${card} mt-8 grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end`}>
          <label className="grid gap-1.5">
            <span className="label">Order number</span>
            <input
              required
              value={number}
              onChange={(event) => setNumber(event.target.value)}
              placeholder="LS-XXXXXXXX"
              className="field"
            />
          </label>
          <label className="grid gap-1.5">
            <span className="label">Email</span>
            <input
              required
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="field"
            />
          </label>
          <button disabled={busy} className="btn-primary h-11 px-6 text-sm">
            {busy ? "Checking…" : "Track"}
          </button>
        </form>

        {error ? (
          <p role="alert" className="mt-6 text-sm font-semibold text-rose-600">
            {error}
          </p>
        ) : null}

        {order ? (
          <div className={`${card} mt-6`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wide text-ink/40">Order</p>
                <p className="font-display text-lg font-semibold text-ink">{order.number}</p>
              </div>
              <span
                className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                  statusStyles[order.status] || "bg-sand-100 text-ink/70"
                }`}
              >
                {order.status}
              </span>
            </div>

            <ul className="mt-4 divide-y divide-ink/10 text-sm">
              {(order.lines || []).map((line, index) => (
                <li
                  key={`${line.id}-${index}`}
                  className="flex items-center justify-between gap-4 py-2"
                >
                  <span className="min-w-0 truncate text-ink/75">{line.title}</span>
                  <span className="shrink-0 text-ink/55">
                    {line.qty} × {Number(line.price).toLocaleString("en-US")}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-3 space-y-1.5 border-t border-ink/10 pt-3 text-sm">
              {order.discount > 0 ? (
                <div className="flex justify-between text-emerald-700">
                  <dt>Discount{order.promoCode ? ` (${order.promoCode})` : ""}</dt>
                  <dd>-{Number(order.discount).toLocaleString("en-US")} {currency}</dd>
                </div>
              ) : null}
              <div className="flex justify-between text-ink/55">
                <dt>Delivery</dt>
                <dd>
                  {Number(order.shipping ?? 0) === 0
                    ? "Free"
                    : `${Number(order.shipping).toLocaleString("en-US")} ${currency}`}
                </dd>
              </div>
              <div className="flex justify-between pt-1 font-display text-lg font-bold text-ink">
                <dt>Total</dt>
                <dd>
                  {Number(order.total).toLocaleString("en-US")} {currency}
                </dd>
              </div>
            </dl>
          </div>
        ) : null}
      </div>
    </PageShell>
  );
}
