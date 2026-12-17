"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  apiFetch,
  mapCategory,
  mapFooter,
  mapHeroSlides,
  mapNavigation,
  mapProduct,
  mapReview,
  mapTrustItems,
} from "../lib/storefront";

const StorefrontContext = createContext(null);

/**
 * Loads the published storefront once and hands every component the exact data
 * shape it already expects.
 *
 * The payload normally arrives from the server (see src/app/layout.jsx) so the
 * storefront is rendered with real data. When that fetch failed - for example
 * the backend was not up yet - the provider retries in the browser.
 */
export const StorefrontProvider = ({ children, initial = null, initialReviews = [] }) => {
  const [payload, setPayload] = useState(initial);
  const [reviews, setReviews] = useState(initialReviews);
  const [status, setStatus] = useState(initial ? "ready" : "loading");
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const [storefront, approvedReviews] = await Promise.all([
        apiFetch("/storefront"),
        apiFetch("/reviews").catch(() => []),
      ]);
      setPayload(storefront);
      setReviews(Array.isArray(approvedReviews) ? approvedReviews : []);
      setError(null);
      setStatus("ready");
    } catch (requestError) {
      setError(requestError.message);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    // The server already delivered the data - no duplicate request needed.
    if (initial) return;
    load();
  }, [initial, load]);

  const value = useMemo(() => {
    const settings = payload?.settings ?? {};
    const categories = (payload?.categories ?? []).map(mapCategory);
    const products = (payload?.products ?? []).map((product) =>
      mapProduct(product, settings)
    );
    const navigation = mapNavigation(payload?.navigation ?? {});
    const footer = mapFooter(payload?.footer ?? {});
    const currency = settings.currency || "Rs.";

    const flashSaleIds = payload?.flashSaleIds ?? [];
    const flashSaleProducts = flashSaleIds
      .map((id) => products.find((product) => product.id === id))
      .filter(Boolean);

    // The moment the flash sale really ends. Without a date there is no timer.
    const dealsSection = (payload?.homepageSections ?? []).find(
      (section) => section.type === "deals"
    );
    const flashSaleEndsAt = dealsSection?.config?.endsAt || null;

    const contact = footer.contact ?? {};
    const contactChannels = [
      { label: "Support center", value: settings.phone || contact.phone || "" },
      { label: "Email", value: settings.email || contact.email || "" },
      { label: "Showroom", value: settings.address || contact.address || "" },
    ].filter((channel) => channel.value);

    return {
      status,
      error,
      reload: load,
      loading: status === "loading",

      settings,
      currency,
      products,
      categories,
      collections: payload?.collections ?? [],
      pages: payload?.pages ?? [],
      navigation,
      footer,
      heroSlides: mapHeroSlides(payload?.homepageSections ?? []),
      trustItems: mapTrustItems(payload?.homepageSections ?? []),
      reviews,
      testimonials: reviews.map(mapReview),
      paymentMethods: (payload?.paymentMethods ?? []).map((method) => method.label),
      contactChannels,
      flashSaleIds,
      flashSaleProducts,
      flashSaleEndsAt,
    };
  }, [payload, reviews, status, error, load]);

  return (
    <StorefrontContext.Provider value={value}>{children}</StorefrontContext.Provider>
  );
};

export const useStorefront = () => {
  const context = useContext(StorefrontContext);
  if (!context) {
    throw new Error("useStorefront must be used within a StorefrontProvider");
  }
  return context;
};
