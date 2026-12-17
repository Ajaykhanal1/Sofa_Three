import "./globals.css";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Providers from "./providers";
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import { getApprovedReviews, getStorefront, siteUrl } from "../lib/storefront-server";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SofaShop — Sofas, Armchairs & Modern Home Furniture",
    template: "%s | SofaShop",
  },
  description:
    "Shop sofas, armchairs and living-room furniture at SofaShop. Free shipping and delivery, 5-year warranty and installment payment across Nepal.",
  keywords: [
    "sofa",
    "armchair",
    "home furniture",
    "living room",
    "chesterfield sofa",
    "iran furniture",
  ],
  applicationName: "SofaShop",
  authors: [{ name: "SofaShop" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "SofaShop",
    title: "SofaShop — Sofas, Armchairs & Modern Home Furniture",
    description:
      "Curated sofas and armchairs with nationwide delivery, warranty and installment plans.",
    images: ["/images/body/LivingRoom.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "SofaShop — Sofas, Armchairs & Modern Home Furniture",
    description:
      "Curated sofas and armchairs with nationwide delivery, warranty and installment plans.",
    images: ["/images/body/LivingRoom.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#0D1F26",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }) {
  const [payload, reviews] = await Promise.all([getStorefront(), getApprovedReviews()]);

  return (
    <html lang="en" dir="ltr" className={`${sans.variable} ${display.variable}`}>
      <body className="min-h-screen">
        <Providers payload={payload} reviews={reviews}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
