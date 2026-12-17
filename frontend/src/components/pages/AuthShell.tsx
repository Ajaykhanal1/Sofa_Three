// Shared auth-form styling.
//
// The storefront's own login/register layout lives in src/components/AuthShell.jsx.
// The admin panel only needs the input styles, so this module stays free of any
// storefront chrome and keeps the admin bundle small.

export const authInput =
  "h-10 w-full rounded-sm border border-border bg-background px-3 text-sm outline-none focus:border-brand";
export const authLabel = "grid gap-1 text-xs font-semibold";
