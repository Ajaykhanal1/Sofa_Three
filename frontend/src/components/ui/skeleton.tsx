import { cn } from "@/lib/utils";

/**
 * Placeholder block for loading states. The shimmer sweep lives in
 * `app/globals.css` (`.skeleton`) so every skeleton in the app shares one
 * motion, and so the storefront and admin palettes animate identically.
 */
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("skeleton rounded-md bg-primary/10", className)} {...props} />;
}

export { Skeleton };
