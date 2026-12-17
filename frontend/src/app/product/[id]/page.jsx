import { notFound } from "next/navigation";

import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import BackToTop from "../../../components/BackToTop";
import ProductDetails from "../../../components/ProductDetails";
import { mapProduct } from "../../../lib/storefront";
import { getStorefront, siteUrl } from "../../../lib/storefront-server";

export const dynamic = "force-dynamic";

async function findProduct(id) {
  const payload = await getStorefront();
  if (!payload) return { payload: null, product: null };

  const raw = (payload.products ?? []).find((item) => String(item.id) === String(id));
  return {
    payload,
    product: raw ? mapProduct(raw, payload.settings ?? {}) : null,
  };
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const { payload, product } = await findProduct(id);

  if (!payload) {
    return { title: "Product unavailable - SofaShop" };
  }
  if (!product) {
    return { title: "Product not found - SofaShop" };
  }

  const title = product.title;
  const description =
    product.description?.slice(0, 160) ||
    `${product.title} - buy from SofaShop with nationwide delivery and a 5-year frame warranty.`;

  return {
    title,
    description,
    alternates: { canonical: `/product/${encodeURIComponent(product.id)}` },
    openGraph: {
      type: "website",
      title,
      description,
      url: `${siteUrl}/product/${encodeURIComponent(product.id)}`,
      images: product.img ? [product.img] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: product.img ? [product.img] : undefined,
    },
  };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const { payload, product } = await findProduct(id);

  if (!payload) {
    return (
      <div>
        <Navbar />
        <main className="container-page section text-center">
          <h1 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            The store is not reachable right now
          </h1>
          <p className="mt-2 text-sm text-ink/60">
            We could not load this product. Please try again in a moment.
          </p>
          <a href="/product" className="btn-primary mt-6">
            Back to the shop
          </a>
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  const price = Number(String(product.price).replace(/,/g, "")) || 0;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description || product.title,
    sku: product.sku || product.id,
    image: [product.img, ...product.gallery].filter(Boolean),
    brand: { "@type": "Brand", name: product.vendor || "SofaShop" },
    category: product.categoryLabel || undefined,
    offers: {
      "@type": "Offer",
      price: price.toFixed(2),
      priceCurrency: "NPR",
      availability:
        Number(product.stock ?? 0) > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      url: `${siteUrl}/product/${encodeURIComponent(product.id)}`,
    },
    ...(product.rating > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.rating.toFixed(1),
            reviewCount: Math.max(1, product.reviews ?? 0),
          },
        }
      : {}),
  };

  return (
    <div>
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ProductDetails product={product} />

      <Footer />
      <BackToTop />
    </div>
  );
}
