"use client";

import Link from "next/link";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FiYoutube } from "react-icons/fi";
import { RiTelegramLine } from "react-icons/ri";
import { useStorefront } from "../context/StorefrontContext";

const SOCIAL_ICONS = {
  Instagram: FaInstagram,
  YouTube: FiYoutube,
  Telegram: RiTelegramLine,
  WhatsApp: FaWhatsapp,
  Facebook: FaInstagram,
};

function SocialIcon({ label }) {
  const Icon = SOCIAL_ICONS[label] ?? FaInstagram;
  return <Icon className="h-4 w-4" />;
}

export default function Footer() {
  const { contactChannels, paymentMethods, pages, footer } = useStorefront();

  // The social links come from the CMS. A channel without an address is left
  // out rather than shown as a link that goes nowhere.
  const socialLinks = (footer?.social ?? []).filter((item) => item?.href);

  // The link columns are built from the pages an admin publishes: "Show in
  // footer" puts the page in the list and "Footer group" picks the column.
  const groups = [
    { key: "Shop", title: "Shop" },
    { key: "Support", title: "Help" },
    { key: "Company", title: "Company" },
  ]
    .map((group) => ({
      ...group,
      links: pages.filter(
        (page) => page.showInFooter && (page.footerGroup || "Company") === group.key
      ),
    }))
    .filter((group) => group.links.length);

  return (
    <footer id="support" className="scroll-mt-20 bg-ink text-white/70 lg:scroll-mt-32">
      <div className="container-page section">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2">
              <img
                src="/images/logo/logo.png"
                alt="SofaShop"
                className="h-10 w-10 rounded-lg object-cover"
              />
              <span className="font-display text-xl font-semibold text-white">
                Sofa<span className="text-brand-400">Shop</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              A curated furniture store for sofas, armchairs and living-room pieces. Built in
              Kathmandu, delivered nationwide, installed by our own team.
            </p>

            <ul className="mt-5 flex items-center gap-2">
              {socialLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-brand-500 hover:text-ink"
                  >
                    <SocialIcon label={label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* The columns are auto-fit, so they always fill the row evenly and
              no group is left stranded on a row of its own. */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8 lg:[grid-template-columns:repeat(auto-fit,minmax(100px,1fr))]">
            {groups.map((group) => (
              <div key={group.key}>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {group.links.map((page) => (
                    <li key={page.id || page.slug}>
                      <Link href={`/pages/${page.slug}`} className="transition hover:text-brand-400">
                        {page.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Account</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/login" className="transition hover:text-brand-400">
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="transition hover:text-brand-400">
                    Create an account
                  </Link>
                </li>
                <li>
                  <Link href="/profile" className="transition hover:text-brand-400">
                    My profile
                  </Link>
                </li>
                <li>
                  <Link href="/shoppingCartInfo" className="transition hover:text-brand-400">
                    Shopping cart
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Contact</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {contactChannels.map((channel) => (
                  <li key={channel.label}>
                    <span className="block text-xs uppercase tracking-wide text-white/40">
                      {channel.label}
                    </span>
                    <span className="text-white/80">{channel.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs uppercase tracking-wide text-white/40">We accept</span>
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80"
              >
                {method}
              </span>
            ))}
            <img
              src="/images/body/enamad.png"
              alt="ENAMAD trusted seller badge"
              className="h-10 w-auto rounded-lg bg-white px-2 py-1"
            />
          </div>

          <p className="text-xs text-white/45">
            © {new Date().getFullYear()} SofaShop. All rights reserved. · Developed by Pourya
            Pourkhani
          </p>
        </div>
      </div>
    </footer>
  );
}
