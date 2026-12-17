"use client";

import Navbar from "./Navbar";
import Footer from "./Footer";
import BackToTop from "./BackToTop";

/** Shared chrome for the static pages (about, contact, blog, help, ...). */
export default function PageShell({ children }) {
  return (
    <div>
      <Navbar />
      <main className="container-page section">{children}</main>
      <Footer />
      <BackToTop />
    </div>
  );
}
