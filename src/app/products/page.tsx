import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { ProductCatalogClient } from '@/components/ProductCatalogClient';
import { BUSINESS_CONFIG } from '@/config/business';

export const metadata: Metadata = {
  title: 'Khakhra, Bhakhri & Farsan Catalogue',
  description:
    'Browse khakhra, bhakhri, and Diwali Special Pure Farsan varieties listed for Hiraben Khakhrawala in Vidyavihar East, Ghatkopar East, Mumbai.',
};

function CatalogSkeleton() {
  return (
    <div className="space-y-8" aria-busy="true" aria-label="Loading catalogue">
      <div className="h-36 rounded-3xl border border-[rgba(40,37,34,0.12)] bg-ivory/70" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-[460px] rounded-2xl border border-[rgba(40,37,34,0.1)] bg-ivory/70"
          />
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="bg-cream py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
            Provisional Store Selection • {BUSINESS_CONFIG.location.shortArea}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-charcoal sm:text-6xl">
            Gujarati Snack Catalogue
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Filter by Khakhra, Bhakhri, or Farsan, inspect flavour profiles, and build a direct
            store enquiry in seconds.
          </p>
        </div>

        <div className="mt-10">
          <Suspense fallback={<CatalogSkeleton />}>
            <ProductCatalogClient />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
