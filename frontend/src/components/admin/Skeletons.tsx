import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

/**
 * Admin panel loading placeholders.
 *
 * Each skeleton copies the metrics of the component it replaces (card
 * heights, table rows, grid columns) so panels keep their size while the
 * API request is in flight.
 */

/* -------------------------------------------------------- dashboard cards */

/** Mirrors one KPI card on the admin dashboard. */
export function StatCardSkeleton() {
  return (
    <div aria-hidden="true" className="relative min-w-0 overflow-hidden rounded-md bg-muted p-4">
      <div className="relative flex items-center justify-between">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="size-8 rounded-lg" />
      </div>
      <Skeleton className="mt-3 h-7 w-28" />
    </div>
  );
}

/** Mirrors the KPI card row on the admin dashboard. */
export function DashboardCardsSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 xl:grid-cols-3"
    >
      {Array.from({ length: count }, (_, index) => (
        <StatCardSkeleton key={index} />
      ))}
    </div>
  );
}

/** Mirrors the recharts sales chart. */
export function ChartSkeleton({ height = "h-56 sm:h-64" }: { height?: string }) {
  const bars = [38, 62, 45, 82, 55, 71, 42, 92, 50, 66];
  return (
    <div aria-hidden="true" className={cn("mt-4 flex items-end gap-2", height)}>
      {bars.map((size, index) => (
        <Skeleton key={index} className="flex-1 rounded-t-sm" style={{ height: `${size}%` }} />
      ))}
    </div>
  );
}

/** Mirrors the whole dashboard body: KPI cards, chart and the side panels. */
export function DashboardSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading dashboard" className="grid min-w-0 gap-6">
      <DashboardCardsSkeleton />
      <div className="grid min-w-0 gap-4 border-t border-border pt-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <section className="min-w-0 rounded-md border border-border bg-background p-4">
          <Skeleton className="h-5 w-32" />
          <ChartSkeleton />
        </section>
        <section className="min-w-0 rounded-md border border-border bg-background p-4">
          <Skeleton className="h-5 w-28" />
          <div className="mt-4 flex flex-wrap gap-2">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-6 w-20 rounded-sm" />
            ))}
          </div>
          <Skeleton className="mt-6 h-5 w-28" />
          <AdminListSkeleton />
        </section>
      </div>
      <div className="grid min-w-0 gap-4 border-t border-border pt-6 lg:grid-cols-2">
        <section className="min-w-0 rounded-md border border-border bg-background">
          <div className="border-b border-border px-4 py-3">
            <Skeleton className="h-5 w-32" />
          </div>
          <AdminListSkeleton />
        </section>
        <section className="min-w-0 rounded-md border border-border bg-background">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <Skeleton className="h-5 w-28" />
            <Skeleton className="h-3 w-28" />
          </div>
          <AdminListSkeleton />
        </section>
      </div>
    </div>
  );
}

/** Mirrors a stacked list panel (best sellers, customers, stock). */
export function AdminListSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div aria-hidden="true" className="divide-y divide-border">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex justify-between gap-3 px-4 py-3">
          <Skeleton className="h-3 w-32" />
          <Skeleton className="h-3 w-16 shrink-0" />
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- tables */

/**
 * Mirrors the admin data table. `columns` counts the data columns; the
 * trailing actions column is always drawn, like the real tables.
 */
export function TableSkeleton({
  rows = 8,
  columns = 5,
  minWidth = "min-w-[640px]",
}: {
  rows?: number;
  columns?: number;
  minWidth?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="overflow-x-auto rounded-md border border-border bg-background"
    >
      <table className={cn("w-full text-left text-xs", minWidth)}>
        <thead className="border-b border-border bg-muted/50 text-[10px] uppercase tracking-wider text-muted-foreground">
          <tr>
            {Array.from({ length: columns }, (_, index) => (
              <th key={index} className="px-4 py-3">
                <Skeleton className="h-2.5 w-20" />
              </th>
            ))}
            <th className="px-4 py-3 text-right">
              <Skeleton className="ml-auto h-2.5 w-14" />
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {Array.from({ length: rows }, (_, row) => (
            <tr key={row}>
              {Array.from({ length: columns }, (_, column) => (
                <td key={column} className="px-4 py-3">
                  <Skeleton className="h-3 w-24" />
                </td>
              ))}
              <td className="px-4 py-3">
                <div className="flex justify-end gap-1">
                  <Skeleton className="size-7 rounded-sm" />
                  <Skeleton className="size-7 rounded-sm" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ----------------------------------------------------------------- cards */

/** Mirrors a review card in the admin reviews panel. */
export function ReviewCardSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div aria-hidden="true" className="grid gap-3">
      {Array.from({ length: count }, (_, index) => (
        <article key={index} className="rounded-md border border-border bg-background p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="mt-1 h-3 w-48" />
            </div>
            <div className="flex gap-1">
              <Skeleton className="size-8 rounded-sm" />
              <Skeleton className="size-8 rounded-sm" />
              <Skeleton className="size-8 rounded-sm" />
            </div>
          </div>
          <Skeleton className="mt-2 h-3 w-full" />
        </article>
      ))}
    </div>
  );
}

/** Mirrors the media library tile grid. Rendered inside the caller's grid. */
export function MediaGridSkeleton({
  count = 12,
  preview = "h-28 w-full rounded-sm",
}: {
  count?: number;
  preview?: string;
}) {
  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="relative rounded-md border border-border bg-background p-2">
          <Skeleton className={preview} />
          <Skeleton className="mt-2 h-2.5 w-3/4" />
        </div>
      ))}
    </>
  );
}

/** Mirrors the flash sale product picker rows. */
export function ProductSelectSkeleton({ count = 9 }: { count?: number }) {
  return (
    <div aria-hidden="true" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="flex items-center gap-3 rounded-md border border-border bg-background p-3"
        >
          <Skeleton className="size-4 shrink-0" />
          <Skeleton className="size-10 shrink-0 rounded-sm" />
          <Skeleton className="h-3 flex-1" />
          <Skeleton className="h-3 w-16 shrink-0" />
        </div>
      ))}
    </div>
  );
}

/** Mirrors the admin order detail layout. */
export function AdminOrderSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading order" className="grid gap-5">
      <Skeleton className="h-3 w-28" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Skeleton className="h-6 w-32" />
          <Skeleton className="mt-1 h-3 w-40" />
        </div>
        <Skeleton className="h-9 w-28 rounded-sm" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-md border border-border bg-background p-4">
          <Skeleton className="h-5 w-24" />
          <div className="mt-3 grid grid-cols-2 gap-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index}>
                <Skeleton className="h-2.5 w-16" />
                <Skeleton className="mt-1 h-3.5 w-24" />
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-md border border-border bg-background p-4">
          <Skeleton className="h-5 w-16" />
          <ul className="mt-3 grid gap-3">
            {Array.from({ length: 3 }, (_, index) => (
              <li key={index} className="flex items-center gap-3">
                <Skeleton className="size-10 shrink-0 rounded-sm" />
                <div className="min-w-0 flex-1">
                  <Skeleton className="h-3 w-32" />
                  <Skeleton className="mt-1 h-2.5 w-20" />
                </div>
                <Skeleton className="h-3 w-14 shrink-0" />
              </li>
            ))}
          </ul>
          <div className="mt-3 grid gap-2 border-t border-border pt-3">
            <Skeleton className="h-3 w-40" />
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-4 w-36" />
          </div>
        </section>
      </div>
    </div>
  );
}
