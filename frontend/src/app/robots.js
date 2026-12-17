import { siteUrl } from "../lib/storefront-server";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // The admin panel and the account pages are not for a crawler.
        disallow: ["/admin", "/admin/", "/profile", "/shoppingCartInfo", "/shoppingCart", "/api-proxy/"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
