import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div>
      <Navbar />

      <main className="container-page section">
        <div className="mx-auto max-w-xl py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
            Error 404
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            We could not find that page
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink/60">
            The piece you are looking for may have been moved, renamed or sold out. The shop
            below has everything we currently stock.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/shop" className="btn-primary h-12 px-6">
              Browse the shop
            </Link>
            <Link href="/" className="btn-ghost h-12 px-6">
              Back to the home page
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            <Link href="/faqs" className="text-ink/60 transition hover:text-brand-600">
              FAQs
            </Link>
            <Link href="/contact" className="text-ink/60 transition hover:text-brand-600">
              Contact us
            </Link>
            <Link href="/store-locator" className="text-ink/60 transition hover:text-brand-600">
              Store locator
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
