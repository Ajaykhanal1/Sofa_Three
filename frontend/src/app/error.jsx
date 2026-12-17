"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="container-page section">
      <div className="mx-auto max-w-xl py-16 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-600">
          Error 500
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Something went wrong on our side
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink/60">
          The page could not be loaded. Trying again often fixes it. If it keeps happening, our
          team would like to hear about it.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={reset} className="btn-primary h-12 px-6">
            Try again
          </button>
          <Link href="/contact" className="btn-ghost h-12 px-6">
            Report the problem
          </Link>
        </div>
      </div>
    </main>
  );
}
