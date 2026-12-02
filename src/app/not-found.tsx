import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="bg-cream py-24">
      <div className="mx-auto max-w-xl px-4 text-center sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-maroon">404</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-charcoal sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          The page or product listing you requested could not be found. Browse our khakhra,
          bhakhri, and farsan catalogue below.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-maroon px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition hover:bg-maroon-dark"
          >
            Browse Catalogue
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[rgba(40,37,34,0.2)] bg-ivory px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition hover:border-maroon hover:text-maroon"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
