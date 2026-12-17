// Server side access to the Laravel API.
//
// The layout and the pages both need the storefront payload. React's `cache`
// keeps that to a single request per render, so opening a product page does
// not fetch the whole catalogue twice.

import { cache } from "react";

import { API_URL } from "./api";

export const getStorefront = cache(async () => {
  try {
    const res = await fetch(`${API_URL}/api/storefront`, { cache: "no-store" });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
});

export const getApprovedReviews = cache(async () => {
  try {
    const res = await fetch(`${API_URL}/api/reviews`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
});

export const getPublishedPages = cache(async () => {
  try {
    const res = await fetch(`${API_URL}/api/pages`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
});

export const getPublishedPosts = cache(async () => {
  try {
    const res = await fetch(`${API_URL}/api/blog`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
});

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);
