'use client';

import React, { useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  ProductCategoryId,
} from '@/config/products';
import { BUSINESS_CONFIG } from '@/config/business';
import { ProductCard } from './ProductCard';

type FilterCategory = 'all' | ProductCategoryId;

export function ProductCatalogClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialCatParam = searchParams.get('category');
  const validCat: FilterCategory =
    initialCatParam === 'khakhra' ||
    initialCatParam === 'bhakhri' ||
    initialCatParam === 'farsan'
      ? initialCatParam
      : 'all';

  const [activeCategory, setActiveCategory] = useState<FilterCategory>(validCat);
  const [query, setQuery] = useState(searchParams.get('q') ?? '');

  const syncUrl = (nextCat: FilterCategory, nextQ: string) => {
    const params = new URLSearchParams();
    if (nextCat !== 'all') params.set('category', nextCat);
    if (nextQ.trim()) params.set('q', nextQ.trim());
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : '/products', { scroll: false });
  };

  const handleCategoryChange = (cat: FilterCategory) => {
    setActiveCategory(cat);
    syncUrl(cat, query);
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    syncUrl(activeCategory, val);
  };

  const handleReset = () => {
    setActiveCategory('all');
    setQuery('');
    router.replace('/products', { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' || product.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = [
        product.name,
        product.categoryLabel,
        product.subtitle,
        product.description,
        ...product.flavourProfile,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [activeCategory, query]);

  return (
    <div className="space-y-8">
      {/* Search & Category Controls */}
      <div className="rounded-3xl border border-[rgba(40,37,34,0.12)] bg-ivory p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Semantic search landmark */}
          <search className="w-full lg:max-w-md">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                syncUrl(activeCategory, query);
              }}
              className="relative"
            >
              <label htmlFor="catalogue-search" className="sr-only">
                Search khakhra, bhakhri, or farsan varieties
              </label>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="catalogue-search"
                type="search"
                name="q"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                autoCorrect="off"
                spellCheck={false}
                placeholder="Search methi, jeera, bhakhri, farsan..."
                className="min-h-12 w-full rounded-full border border-[rgba(40,37,34,0.18)] bg-white pl-11 pr-11 text-base text-charcoal placeholder:text-muted/65 focus:border-maroon"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleQueryChange('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted transition hover:bg-linen hover:text-charcoal"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </form>
          </search>

          {/* Category Pills */}
          <div
            role="group"
            aria-label="Filter by product category"
            className="flex flex-wrap items-center gap-2"
          >
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Category:
            </span>
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              aria-pressed={activeCategory === 'all'}
              className={`min-h-11 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                activeCategory === 'all'
                  ? 'bg-maroon text-ivory'
                  : 'border border-[rgba(40,37,34,0.16)] bg-cream text-charcoal hover:border-maroon'
              }`}
            >
              All ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.category === cat.id).length;
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  aria-pressed={isSelected}
                  className={`min-h-11 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                    isSelected
                      ? 'bg-maroon text-ivory'
                      : 'border border-[rgba(40,37,34,0.16)] bg-cream text-charcoal hover:border-maroon'
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(40,37,34,0.08)] pt-4 text-xs text-muted">
          <p aria-live="polite">
            Showing <strong className="font-semibold text-charcoal">{filteredProducts.length}</strong>{' '}
            of {PRODUCTS.length} listed varieties
          </p>
          <p>{BUSINESS_CONFIG.transparency.catalogueNotice}</p>
        </div>
      </div>

      {/* Results Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 3}
              headingAs="h2"
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-[rgba(40,37,34,0.12)] bg-ivory px-6 py-16 text-center">
          <p className="font-serif text-3xl font-semibold text-charcoal">
            No matching varieties found
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Try clearing your search filter or ask the store directly about custom varieties by phone
            or WhatsApp.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-maroon px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition hover:bg-maroon-dark"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
