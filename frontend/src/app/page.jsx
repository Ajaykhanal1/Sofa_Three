"use client";

import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import HeroCarousel from "../components/HeroCarousel";
import UspStrip from "../components/UspStrip";
import CategoryTiles from "../components/CategoryTiles";
import FlashDeals from "../components/FlashDeals";
import ProductShowcase from "../components/ProductShowcase";
import PromoBanner from "../components/PromoBanner";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";
import { useStorefront } from "../context/StorefrontContext";
import { slugify } from "../lib/storefront";

export default function Home() {
  const [filter, setFilter] = useState("all");
  const { collections } = useStorefront();

  // Links coming from the CMS navigation carry the category or collection to
  // show, e.g. /?category=Sofa#bestsellers
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");
    const collection = params.get("collection");

    if (category) {
      setFilter(slugify(category));
      return;
    }

    if (collection) {
      const match = collections.find((item) => item.slug === collection);
      if (match?.filter) setFilter(slugify(match.filter));
    }
  }, [collections]);

  return (
    <>
      <Navbar />
      <main>
        <HeroCarousel />
        <UspStrip />
        <CategoryTiles />
        <FlashDeals />
        <ProductShowcase filter={filter} onFilterChange={setFilter} />
        <PromoBanner />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
