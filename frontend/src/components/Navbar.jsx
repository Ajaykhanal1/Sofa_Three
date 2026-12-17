"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  IoBagOutline,
  IoHeartOutline,
  IoLogOut,
  IoLocationOutline,
  IoSearchOutline,
} from "react-icons/io5";
import { AiOutlineUser } from "react-icons/ai";
import { FaBars, FaTimes } from "react-icons/fa";
import {
  FaBed,
  FaChevronRight,
  FaCouch,
  FaDoorClosed,
  FaInfoCircle,
  FaNewspaper,
  FaPhoneAlt,
} from "react-icons/fa";
import { FaTruckArrowRight } from "react-icons/fa6";
import { MdKeyboardArrowDown } from "react-icons/md";
import { toast } from "sonner";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useStorefront } from "../context/StorefrontContext";
import CartDropdown from "./CartDropdown";
import SearchBox from "./SearchBox";

const Logo = "/images/logo/logo.png";

// One icon per navigation label the CMS manages.
const NAV_ICONS = {
  Sofas: FaCouch,
  Beds: FaBed,
  Wardrobes: FaDoorClosed,
  "About Us": FaInfoCircle,
  Blog: FaNewspaper,
  Contact: FaPhoneAlt,
};

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);

  const { cartCount, setCart } = useCart();
  const { currentUser, logout } = useAuth();
  const { categories, navigation, settings } = useStorefront();
  const router = useRouter();
  const pathname = usePathname();

  const user = currentUser;
  const navGroups = navigation.main.map((entry) => ({
    label: entry.label,
    href: entry.href,
    icon: NAV_ICONS[entry.label] ?? FaChevronRight,
  }));
  const megaLinks = navigation.main
    .filter((entry) => entry.items.length > 0)
    .map((entry) => ({ title: entry.label, links: entry.items }));
  const utilityLinks = navigation.utility.slice(0, 3);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  // Escape closes the drawer, so a keyboard user is never trapped in it.
  useEffect(() => {
    if (!drawerOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  // A route change (browser back/forward included) always leaves the drawer
  // behind, so it can never sit on top of the new page.
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await logout();
      localStorage.removeItem("cart");
      setCart([]);
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  const handleCartClick = () => {
    if (!currentUser) {
      toast.error("Please sign in to your account first", {
        description: "Your cart is kept with your account so you can finish the order later.",
        action: {
          label: "Sign in",
          onClick: () => router.push("/login?next=%2FshoppingCartInfo"),
        },
      });
      return;
    }
    router.push("/shoppingCartInfo");
  };

  // Same-page anchors should scroll smoothly instead of reloading the route.
  // Every navigation also closes the open panels, so the drawer never hangs
  // over the page a link just opened.
  const handleAnchor = (href) => (event) => {
    setDrawerOpen(false);
    setMegaOpen(false);

    if (!href.startsWith("/#") || pathname !== "/") return;
    const target = document.querySelector(href.slice(1));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // The link of the page you are on is marked for screen readers and for
  // anyone using the site without a pointer.
  const isCurrent = (href) => {
    const [path] = href.split("?");
    return !href.includes("?") && path === pathname;
  };

  return (
    <div>
      {/* Utility strip */}
      <div className="hidden bg-ink text-white/70 lg:block">
        <div className="container-page flex h-9 items-center justify-between gap-6 text-xs">
          <div className="flex min-w-0 items-center gap-2">
            <IoLocationOutline className="h-4 w-4 shrink-0 text-brand-400" />
            <span className="truncate">
              Deliver to{" "}
              <span className="font-semibold text-white">
                {settings.address || "Kathmandu, Nepal"}
              </span>
            </span>
            {/* The long sentence only fits from the large-desktop step on. */}
            <span className="hidden text-white/30 xl:inline">|</span>
            <span className="hidden truncate text-white/30 xl:inline">
              Free delivery inside the Kathmandu valley
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-5">
            {utilityLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky header */}
      <div className="sticky top-0 z-50 border-b border-ink/10 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
        <div className="container-page flex h-16 items-center gap-2 sm:gap-3 lg:h-20 lg:gap-6">
          <button
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="-ml-2 rounded-lg p-2 text-ink transition hover:bg-sand-100 lg:hidden"
          >
            <FaBars className="h-5 w-5" />
          </button>

          <Link href="/" className="flex min-w-0 items-center gap-2">
            <img
              src={Logo}
              alt="SofaShop"
              className="h-9 w-9 shrink-0 rounded-lg object-cover lg:h-11 lg:w-11"
            />
            {/* Below 360px the wordmark is dropped - it is what pushed the
                header past the viewport and made the page scroll sideways. */}
            <span className="hidden min-[360px]:inline truncate font-display text-xl font-semibold tracking-tight text-ink lg:text-2xl">
              Sofa<span className="text-brand-600">Shop</span>
            </span>
          </Link>

          <SearchBox className="hidden flex-1 md:block" />

          <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              onClick={() => setMobileSearch((v) => !v)}
              aria-label="Search"
              className="rounded-xl p-2.5 text-ink transition hover:bg-sand-100 md:hidden"
            >
              <IoSearchOutline className="h-5 w-5" />
            </button>

            <button
              onClick={handleCartClick}
              aria-label="Shopping cart"
              className="relative rounded-xl p-2.5 text-ink transition hover:bg-sand-100"
            >
              <IoBagOutline className="h-6 w-6" />
              <span
                aria-live="polite"
                className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[11px] font-bold text-white"
              >
                {cartCount}
              </span>
            </button>

            <div
              className="relative hidden lg:block"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
            >
              <button onClick={handleCartClick} className="btn-dark h-11 px-4 text-sm">
                <IoBagOutline className="h-5 w-5" />
                Cart
              </button>
              {hover && <CartDropdown />}
            </div>

            {user ? (
              <div className="flex items-center gap-2">
                <Link href="/profile" className="btn-dark h-10 px-3 text-sm sm:h-11 sm:px-5">
                  <AiOutlineUser className="h-5 w-5" />
                  <span className="hidden sm:inline">Account</span>
                </Link>
                {/* On phones the drawer footer carries the sign-out action, so
                    the header keeps room for the logo and the cart. */}
                <button
                  onClick={handleLogout}
                  aria-label="Sign out"
                  className="hidden rounded-xl border border-ink/10 p-2.5 text-ink/70 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 sm:inline-flex"
                >
                  <IoLogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <Link href="/login" className="btn-dark h-10 px-3 text-sm sm:h-11 sm:px-5">
                <AiOutlineUser className="h-5 w-5" />
                <span className="hidden sm:inline">Account</span>
              </Link>
            )}
          </div>
        </div>

        {/* Mobile search */}
        {mobileSearch && (
          <div className="container-page pb-3 md:hidden">
            <SearchBox />
          </div>
        )}

        {/* Category bar */}
        <div className="hidden border-t border-ink/5 bg-white lg:block">
          <div className="container-page flex h-12 items-center gap-6">
            <div
              className="relative h-full"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                onClick={() => setMegaOpen((v) => !v)}
                aria-expanded={megaOpen}
                className="flex h-full items-center gap-2 bg-ink px-4 text-sm font-semibold text-white transition hover:bg-ink-700"
              >
                <FaBars className="h-4 w-4" />
                All Categories
                <MdKeyboardArrowDown className="h-4 w-4" />
              </button>

              {megaOpen && (
                <div className="absolute left-0 top-full z-50 w-[620px] rounded-b-2xl border border-ink/10 bg-white p-6 shadow-pop">
                  <div className="grid grid-cols-2 gap-8">
                    {megaLinks.map((group) => (
                      <div key={group.title}>
                        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink/40">
                          {group.title}
                        </p>
                        <ul className="space-y-2">
                          {group.links.map((link) => (
                            <li key={link.label}>
                              <Link
                                href={link.href}
                                onClick={handleAnchor(link.href)}
                                className="text-sm text-ink/75 transition hover:text-brand-600"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-3 rounded-xl bg-brand-50 p-4">
                    <IoHeartOutline className="h-5 w-5 shrink-0 text-brand-600" />
                    <p className="text-xs text-ink/70">
                      <span className="font-semibold text-ink">Buyer protection</span> — free
                      shipping, 5-year frame warranty and free installation on every order.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <nav className="hide-scrollbar flex min-w-0 flex-1 items-center gap-6 overflow-x-auto text-[15px] font-semibold text-ink/90">
              {navGroups.map((group) => {
                const Icon = group.icon;

                return (
                  <Link
                    key={group.label}
                    href={group.href}
                    onClick={handleAnchor(group.href)}
                    aria-current={isCurrent(group.href) ? "page" : undefined}
                    className="flex shrink-0 items-center gap-2 py-2 transition hover:text-brand-600"
                  >
                    <Icon className="h-4 w-4 text-ink/60" />
                    {group.label}
                  </Link>
                );
              })}
            </nav>

            <div className="ml-auto hidden shrink-0 items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 xl:flex">
              <FaTruckArrowRight className="h-4 w-4" />
              Free shipping
            </div>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${drawerOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!drawerOpen}
        // Keeps the closed drawer out of the tab order.
        inert={drawerOpen ? undefined : ""}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          className={`absolute inset-0 bg-ink/50 transition-opacity ${
            drawerOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col bg-white transition-transform duration-300 ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
            <span className="font-display text-lg font-semibold text-ink">Menu</span>
            <button
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
              className="-mr-2 rounded-lg p-2 text-ink transition hover:bg-sand-100"
            >
              <FaTimes className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink/40">
              Categories
            </p>
            <ul className="mb-6 space-y-1">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href="/#categories"
                    onClick={handleAnchor("/#categories")}
                    className="flex min-h-[var(--tap)] items-center gap-3 rounded-xl py-2 text-sm font-medium text-ink transition hover:bg-sand-100"
                  >
                    <img
                      src={category.img}
                      alt=""
                      className="h-9 w-9 shrink-0 rounded-lg object-cover"
                    />
                    <span className="min-w-0 truncate">{category.name}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink/40">
              Browse
            </p>
            <ul className="space-y-1">
              {navGroups.map((group) => {
                const Icon = group.icon;

                return (
                  <li key={group.label}>
                    <Link
                      href={group.href}
                      onClick={handleAnchor(group.href)}
                      aria-current={isCurrent(group.href) ? "page" : undefined}
                      className="flex min-h-[var(--tap)] items-center gap-3 rounded-xl py-2 text-sm font-medium text-ink transition hover:bg-sand-100"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-ink/45" />
                      <span className="min-w-0 truncate">{group.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* The utility links live in the desktop strip, so the drawer has
                to carry them too or they are unreachable on a phone. */}
            {utilityLinks.length ? (
              <>
                <p className="mb-2 mt-6 text-xs font-semibold uppercase tracking-wide text-ink/40">
                  Help
                </p>
                <ul className="space-y-1">
                  {utilityLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        onClick={() => setDrawerOpen(false)}
                        className="flex min-h-[var(--tap)] items-center gap-3 rounded-xl py-2 text-sm font-medium text-ink transition hover:bg-sand-100"
                      >
                        <FaChevronRight className="h-4 w-4 shrink-0 text-ink/45" />
                        <span className="min-w-0 truncate">{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>

          <div className="border-t border-ink/10 p-5">
            {user ? (
              <div className="flex items-center gap-3">
                <Link
                  href="/profile"
                  onClick={() => setDrawerOpen(false)}
                  className="btn-dark flex-1"
                >
                  Account
                </Link>
                <button onClick={handleLogout} className="btn-ghost">
                  Sign out
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setDrawerOpen(false)}
                className="btn-dark flex-1"
              >
                Account
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
