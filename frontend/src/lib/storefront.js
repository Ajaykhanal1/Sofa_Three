// Thin client for the Laravel API in ../backend.
//
// Browser requests go through the Next.js `/api-proxy/*` rewrite (so the
// browser never needs a cross-origin request), server requests hit the API
// directly. The mappers below turn the API payloads into the exact shapes the
// Sofa Three components already expect, so the markup never has to change.

import { API_URL } from "./api";

const TOKEN_KEY = "sofa-three-customer-token";

// Routes the storefront renders itself - the CMS links keep pointing at them.
const STATIC_ROUTES = [
  "/about",
  "/blog",
  "/contact",
  "/faqs",
  "/help",
  "/store-locator",
  "/orders",
];

const isBrowser = typeof window !== "undefined";

const endpoint = (path) =>
  isBrowser ? `/api-proxy${path}` : `${API_URL}/api${path}`;

export function getToken() {
  if (!isBrowser) return "";
  return window.localStorage.getItem(TOKEN_KEY) || "";
}

export function setToken(token) {
  if (!isBrowser) return;
  if (token) window.localStorage.setItem(TOKEN_KEY, token);
  else window.localStorage.removeItem(TOKEN_KEY);
}

/** Fetch JSON from the API. Throws an Error carrying the server message. */
export async function apiFetch(path, { method = "GET", body, token, auth = false } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const bearer = token ?? (auth ? getToken() : "");
  if (bearer) headers.Authorization = `Bearer ${bearer}`;

  let res;
  try {
    res = await fetch(endpoint(path), {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
    });
  } catch {
    throw new Error("Cannot reach the store API. Is the Laravel backend running on port 8000?");
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const validation = data.errors
      ? Object.values(data.errors).flat().join(" ")
      : "";
    throw new Error(validation || data.message || data.error || `Request failed (${res.status})`);
  }

  return data;
}

export const formatPrice = (value) =>
  Number(value || 0).toLocaleString("en-US");

const slugify = (value) =>
  String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export { slugify };

/** Database product -> the shape ProductCard / the product page expect. */
export function mapProduct(product, settings = {}) {
  const price = Number(product.price ?? 0);
  const compareAt = Number(product.compareAt ?? 0);
  const discounted = compareAt > price && compareAt > 0;
  const category = String(product.category ?? "");

  return {
    id: String(product.id ?? ""),
    slug: String(product.id ?? ""),
    img: product.image || "/images/products/Chair1.jpg",
    title: product.title || "",
    price: formatPrice(price),
    oldPrice: discounted ? formatPrice(compareAt) : "",
    percent: discounted ? `${Math.round((1 - price / compareAt) * 100)}%` : "",
    category: category,
    categorySlug: slugify(category),
    categoryLabel: category,
    rating: Number(product.rating ?? 0),
    reviews: Number(product.reviews ?? 0),
    sold: Number(product.sold ?? 0),
    badge: product.badge?.label ?? null,
    badgeTone: product.badge?.tone ?? null,
    colors: Array.isArray(product.colors) ? product.colors : [],
    delivery: Number(product.stock ?? 0) > 0 ? "Free delivery" : "Out of stock",
    location: settings.address || product.vendor || "",
    stock: Number(product.stock ?? 0),
    description: product.description || "",
    details: Array.isArray(product.details) ? product.details : [],
    gallery: Array.isArray(product.gallery) ? product.gallery : [],
    tags: Array.isArray(product.tags) ? product.tags : [],
    sku: product.sku || "",
    vendor: product.vendor || "",
    featured: Boolean(product.featured),
  };
}

/** Database category -> the shape CategoryTiles expects. */
export function mapCategory(category) {
  return {
    name: category.name || "",
    slug: category.slug || slugify(category.name),
    filter: category.slug || slugify(category.name),
    img: category.image || "/images/products/Chair1.jpg",
    count: Number(category.count ?? 0),
  };
}

/** Reviews -> the shape Testimonials expects. */
export function mapReview(review) {
  return {
    id: String(review.id ?? ""),
    name: review.name || "SofaShop customer",
    city: review.city || "",
    rating: Number(review.rating ?? 0),
    title: review.title || "",
    body: review.comment || review.body || "",
    // The card links to the piece the review is about.
    productId: review.productId || "",
    verified: Boolean(review.verified),
  };
}

/**
 * The CMS navigation is written for the old shop routes. Translate every entry
 * into something the Sofa Three storefront can actually open.
 */
export function resolveHref(href) {
  const raw = String(href ?? "").trim();
  if (raw === "") return "/#bestsellers";

  const [beforeQuery, query = ""] = raw.split("?");
  const params = new URLSearchParams(query);
  const [pathname, hash = ""] = beforeQuery.split("#");
  const suffix = hash ? `#${hash}` : "";
  const queryString = query ? `?${query}` : "";

  if (pathname === "/shop" || pathname === "/products") {
    // The storefront has a real shop page - keep the category/collection filter.
    const category = params.get("category");
    const collection = params.get("collection");
    if (category) return `/shop?category=${encodeURIComponent(category)}`;
    if (collection) return `/shop?collection=${encodeURIComponent(collection)}`;
    return "/shop";
  }

  if (pathname.startsWith("/shop") || pathname.startsWith("/products")) {
    return "/shop";
  }

  if (raw.startsWith("/#")) return raw;

  // Pages the storefront renders itself.
  if (STATIC_ROUTES.includes(pathname)) {
    return `${pathname}${queryString}${suffix}`;
  }

  if (pathname === "/") {
    return suffix ? `/${suffix}` : "/";
  }

  // CMS pages live under /pages/<slug>; anything else falls back to support.
  return `/pages/${pathname.replace(/^\//, "")}${queryString}${suffix}`;
}

export function mapNavigation(navigation = {}) {
  const resolve = resolveHref;

  const main = (navigation.main ?? []).map((entry) => ({
    label: entry.label ?? "",
    href: resolve(entry.href),
    items: (entry.items ?? []).map((item) => ({
      label: item.label ?? "",
      href: resolve(item.href),
    })),
  }));

  return {
    main,
    utility: (navigation.utility ?? []).map((entry) => ({
      label: entry.label ?? "",
      href: resolve(entry.href),
    })),
    announcements: navigation.announcements ?? [],
    logo: navigation.logo ?? "",
    promoStrip: navigation.promoStrip ?? null,
  };
}

/** CMS footer -> the link groups the Sofa Three footer renders. */
export function mapFooter(footer = {}) {
  // The link columns come from the pages an admin publishes (see the footer
  // page groups in the admin), so only the footer meta is mapped here.
  return {
    contact: footer.contact ?? {},
    copyright: footer.copyright ?? "",
    social: footer.social ?? [],
  };
}

/** Homepage hero section -> the slides HeroCarousel expects. */
export function mapHeroSlides(homepageSections = []) {
  const hero = homepageSections.find((section) => section.type === "hero");
  const slides = hero?.config?.slides ?? [];

  if (slides.length === 0) return [];

  return slides.map((slide, index) => ({
    id: slide.id || `slide-${index}`,
    eyebrow: slide.subtitle || "",
    title: slide.title || "",
    body: slide.description || "",
    cta: {
      label: slide.buttonText || "Shop now",
      href: resolveHref(slide.buttonLink),
    },
    background: slide.image || "",
    align: slide.align === "right" ? "right" : "left",
    artwork: false,
  }));
}

/** Homepage services section -> the strips UspStrip renders. */
export function mapTrustItems(homepageSections = []) {
  const services = homepageSections.find((section) => section.type === "services");
  const items = services?.config?.items ?? [];

  return items.map((item) => ({
    title: item.title || "",
    body: item.description || "",
  }));
}
