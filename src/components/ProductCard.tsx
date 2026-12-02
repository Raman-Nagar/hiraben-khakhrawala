'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MessageSquareText } from 'lucide-react';
import { ProductItem } from '@/config/products';
import { useEnquiry } from './EnquiryContext';

export function ProductCard({
  product,
  priority = false,
  headingAs: HeadingTag = 'h3',
}: {
  product: ProductItem;
  priority?: boolean;
  headingAs?: 'h2' | 'h3';
}) {
  const { openEnquiry } = useEnquiry();

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[rgba(40,37,34,0.12)] bg-ivory transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(107,37,38,0.28)] hover:shadow-[0_18px_40px_-24px_rgba(40,37,34,0.28)]">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-linen"
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-charcoal/25 to-transparent" />
        <span className="absolute left-3.5 top-3.5 rounded-full border border-white/40 bg-ivory/92 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-olive backdrop-blur-sm">
          {product.categoryLabel}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <HeadingTag className="font-serif text-2xl font-semibold leading-snug text-charcoal transition-colors group-hover:text-maroon">
              <Link href={`/products/${product.slug}`}>{product.name}</Link>
            </HeadingTag>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-maroon/80">
              {product.subtitle}
            </p>
          </div>
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {product.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.flavourProfile.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[rgba(40,37,34,0.1)] bg-cream px-2.5 py-1 text-[11px] font-medium text-charcoal/85"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2.5 border-t border-[rgba(40,37,34,0.09)] pt-4">
          <button
            type="button"
            onClick={() => openEnquiry({ product })}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-maroon px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition hover:bg-maroon-dark"
          >
            <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
            Enquire
          </button>
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex min-h-11 items-center justify-center gap-1 rounded-full border border-[rgba(40,37,34,0.18)] bg-transparent px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal transition hover:border-maroon hover:text-maroon"
          >
            Details
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
