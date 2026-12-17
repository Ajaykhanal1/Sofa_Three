import { getPublishedPages, getPublishedPosts, getStorefront, siteUrl } from "../lib/storefront-server";

export const dynamic = "force-dynamic";

/** Every page of the shop that a crawler should see, built from the live data. */
export default async function sitemap() {
  const payload = await getStorefront();
  const [pages, posts] = await Promise.all([getPublishedPages(), getPublishedPosts()]);

  const now = new Date();
  const entry = (path, priority = 0.6, changeFrequency = "weekly") => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });

  const routes = [
    entry("/", 1, "daily"),
    entry("/shop", 0.9, "daily"),
    entry("/about", 0.5),
    entry("/contact", 0.5),
    entry("/faqs", 0.5),
    entry("/help", 0.4),
    entry("/store-locator", 0.5),
    entry("/flash-sale", 0.7, "daily"),
    entry("/blog", 0.6),
    entry("/orders", 0.4),
  ];

  for (const product of payload?.products ?? []) {
    routes.push(entry(`/product/${encodeURIComponent(product.id)}`, 0.8, "weekly"));
  }

  for (const category of payload?.categories ?? []) {
    routes.push(entry(`/shop?category=${encodeURIComponent(category.name)}`, 0.7, "weekly"));
  }

  for (const post of posts) {
    routes.push(entry(`/blog/${encodeURIComponent(post.slug)}`, 0.6, "monthly"));
  }

  for (const page of pages) {
    routes.push(entry(`/pages/${encodeURIComponent(page.slug)}`, 0.5, "monthly"));
  }

  return routes;
}
