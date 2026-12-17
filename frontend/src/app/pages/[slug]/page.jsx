import { notFound } from "next/navigation";

import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import BackToTop from "../../../components/BackToTop";
import { API_URL } from "../../../lib/api";

export const dynamic = "force-dynamic";

async function getPage(slug) {
  try {
    const res = await fetch(`${API_URL}/api/pages/${encodeURIComponent(slug)}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

async function getSettings() {
  try {
    const res = await fetch(`${API_URL}/api/storefront`, { cache: "no-store" });
    if (!res.ok) return {};
    const data = await res.json();
    return data.settings ?? {};
  } catch {
    return {};
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = await getPage(slug);

  if (!page) {
    return { title: "Page not found — SofaShop" };
  }

  return {
    title: page.seoTitle || `${page.title} — SofaShop`,
    description: page.seoDescription || page.excerpt,
    openGraph: {
      title: page.seoTitle || page.title,
      description: page.seoDescription || page.excerpt,
      images: page.featuredImage ? [page.featuredImage] : undefined,
    },
  };
}

export default async function CmsPage({ params }) {
  const { slug } = await params;
  const [page, settings] = await Promise.all([getPage(slug), getSettings()]);

  if (!page) {
    notFound();
  }

  // The CMS content can contain a {$contact} placeholder for the store details.
  const contact = [
    settings.phone ? `Phone: ${settings.phone}` : "",
    settings.email ? `Email: ${settings.email}` : "",
    settings.address ? `Address: ${settings.address}` : "",
  ]
    .filter(Boolean)
    .join(" · ");
  const content = String(page.content ?? "").replaceAll("{$contact}", contact);

  return (
    <div>
      <Navbar />

      <main className="container-page section">
        {/* The same reading measure as the blog, FAQ and help pages. */}
        <div className="reading-column">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {page.title}
          </h1>

          {page.excerpt ? <p className="mt-2 text-sm text-ink/55">{page.excerpt}</p> : null}

          <article
            className="mt-8 space-y-4 text-sm leading-relaxed text-ink/75 [&_a]:text-brand-600 [&_a]:underline [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-ink [&_img]:h-auto [&_img]:max-w-full [&_li]:ml-5 [&_li]:list-disc [&_p]:leading-relaxed [&_strong]:font-semibold [&_strong]:text-ink [&_table]:w-full [&_td]:break-words [&_th]:break-words [&_ul]:space-y-1"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
