import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ChevronRight, Info, MapPin } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/config/business';
import { PRODUCTS, getProductBySlug } from '@/config/products';
import { ProductCard } from '@/components/ProductCard';
import { ProductDetailEnquiry } from '@/components/ProductDetailEnquiry';

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: 'Product Not Found' };
  }

  return {
    title: `${product.name} (${product.categoryLabel})`,
    description: `${product.name} — ${product.description} Listed for ${BUSINESS_CONFIG.brand.name} in ${BUSINESS_CONFIG.location.shortArea}.`,
    openGraph: {
      title: `${product.name} | ${BUSINESS_CONFIG.brand.name}`,
      description: product.description,
      images: [
        {
          url: product.image,
          width: 1200,
          height: 900,
          alt: product.imageAlt,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = PRODUCTS.filter((p) => p.slug !== product.slug)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 3);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: BUSINESS_CONFIG.seo.siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Catalogue',
        item: `${BUSINESS_CONFIG.seo.siteUrl}/products`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: `${BUSINESS_CONFIG.seo.siteUrl}/products/${product.slug}`,
      },
    ],
  };

  return (
    <div className="bg-cream py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-muted">
          <Link href="/" className="transition hover:text-maroon">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/products" className="transition hover:text-maroon">
            Catalogue
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link
            href={`/products?category=${product.category}`}
            className="transition hover:text-maroon"
          >
            {product.categoryLabel}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-semibold text-charcoal" aria-current="page">
            {product.name}
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Editorial Photo Column */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[rgba(40,37,34,0.14)] bg-ivory shadow-sm">
              <div className="relative aspect-[4/3]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="border-t border-[rgba(40,37,34,0.09)] bg-linen/70 px-5 py-3 text-xs text-muted">
                Concept serving photography • {BUSINESS_CONFIG.transparency.imageryNotice}
              </div>
            </div>

            <Link
              href="/products"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-maroon transition hover:text-maroon-dark"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Full Catalogue
            </Link>
          </div>

          {/* Product Details & Enquiry Generator Column */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <span className="inline-block rounded-full border border-olive/25 bg-ivory px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-olive">
                {product.categoryLabel} Collection
              </span>
              <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-maroon">
                {product.subtitle}
              </p>
            </div>

            <p className="text-base leading-relaxed text-muted">{product.description}</p>

            {/* Profile & Serving */}
            <div className="grid gap-4 rounded-2xl border border-[rgba(40,37,34,0.1)] bg-ivory p-5 sm:grid-cols-2">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-olive">
                  Flavour & Texture Notes
                </h2>
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {product.flavourProfile.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-[rgba(40,37,34,0.12)] bg-cream px-3 py-1 text-xs font-medium text-charcoal"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-olive">
                  Serving Pairing
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {product.servingSuggestion}
                </p>
              </div>
            </div>

            {/* Transparency Notice */}
            <div className="flex items-start gap-3 rounded-2xl border border-[rgba(216,154,50,0.4)] bg-linen/70 p-4 text-xs leading-relaxed text-charcoal/90">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-maroon" aria-hidden="true" />
              <div>
                <strong className="font-semibold text-charcoal">
                  Provisional Public Listing:
                </strong>{' '}
                Pricing, pack weights, ingredient lists, shelf life, and live availability are
                confirmed directly with {BUSINESS_CONFIG.brand.name} at{' '}
                {BUSINESS_CONFIG.location.shortArea}.
              </div>
            </div>

            {/* Interactive Enquiry Generator */}
            <ProductDetailEnquiry product={product} />

            {/* Store Address Summary */}
            <div className="flex items-start gap-3 rounded-2xl border border-[rgba(40,37,34,0.1)] bg-ivory px-5 py-4 text-xs leading-relaxed text-muted">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-maroon" aria-hidden="true" />
              <div>
                <span className="font-semibold text-charcoal">Store Pickup / Visit:</span>{' '}
                {BUSINESS_CONFIG.location.fullAddress}{' '}
                <a
                  href={BUSINESS_CONFIG.location.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-maroon underline underline-offset-4"
                >
                  Open Maps
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20 border-t border-[rgba(40,37,34,0.1)] pt-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
                More from the Pantry
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                Explore Other Varieties
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-maroon hover:underline"
            >
              View All
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
