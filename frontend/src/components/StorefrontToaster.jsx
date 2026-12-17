"use client";

import { usePathname } from "next/navigation";
import { Toaster } from "sonner";

/**
 * The storefront notifications.
 *
 * The admin panel brings its own toaster, so this one steps aside on the
 * admin routes and a message is never shown twice.
 */
export default function StorefrontToaster() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) return null;

  return <Toaster position="top-center" richColors closeButton />;
}
