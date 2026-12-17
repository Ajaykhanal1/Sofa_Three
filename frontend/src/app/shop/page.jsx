import { Suspense } from "react";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import BackToTop from "../../components/BackToTop";
import Shop from "../../components/Shop";

export const metadata = { title: "Shop Furniture" };

export default function ShopPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<main className="container-page section text-center text-sm text-ink/45">Loading…</main>}>
        <Shop />
      </Suspense>
      <Footer />
      <BackToTop />
    </>
  );
}
