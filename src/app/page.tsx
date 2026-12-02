import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Sparkles,
  Star,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '@/config/business';
import { CATEGORIES, PRODUCTS, getProductsByCategory } from '@/config/products';
import { ProductCard } from '@/components/ProductCard';
import { FadeIn } from '@/components/MotionPrimitives';
import { ContactForm } from '@/components/ContactForm';
import { HomeEnquiryTrigger } from '@/components/HomeEnquiryTrigger';

export default function HomePage() {
  const khakhraAll = getProductsByCategory('khakhra');
  const featuredKhakhras = khakhraAll.filter((p) => p.featured);
  const additionalKhakhras = khakhraAll.filter((p) => !p.featured);
  const bhakhris = getProductsByCategory('bhakhri');
  const farsanProduct = PRODUCTS.find((p) => p.category === 'farsan');

  return (
    <>
      {/* 1 & 2. Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[rgba(40,37,34,0.1)] bg-cream">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(107,37,38,0.2)] bg-ivory px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-maroon">
                <MapPin className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
                {BUSINESS_CONFIG.location.shortArea}
              </div>

              <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.03] tracking-tight text-charcoal sm:text-6xl lg:text-[4.25rem]">
                {BUSINESS_CONFIG.brand.headline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {BUSINESS_CONFIG.brand.supportingLine}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/products"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-maroon px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition hover:bg-maroon-dark"
                >
                  Explore Catalogue
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <HomeEnquiryTrigger
                  label="Enquire via WhatsApp"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[rgba(40,37,34,0.24)] bg-ivory px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition hover:border-maroon hover:text-maroon"
                />

                <a
                  href={BUSINESS_CONFIG.contact.primaryPhoneHref}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-maroon transition hover:bg-linen"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {BUSINESS_CONFIG.contact.primaryPhoneDisplay}
                </a>
              </div>

              {/* Public Rating & Store Facts Strip */}
              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[rgba(40,37,34,0.12)] pt-7 sm:grid-cols-3">
                <div>
                  <a
                    href={BUSINESS_CONFIG.reputation.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-charcoal"
                  >
                    <Star className="h-4 w-4 fill-saffron text-saffron" aria-hidden="true" />
                    <span className="font-serif text-2xl font-semibold">
                      {BUSINESS_CONFIG.reputation.ratingValue}/{BUSINESS_CONFIG.reputation.ratingScale}
                    </span>
                    <ExternalLink
                      className="h-3.5 w-3.5 text-muted transition group-hover:text-maroon"
                      aria-hidden="true"
                    />
                  </a>
                  <p className="mt-1 text-xs text-muted">
                    {BUSINESS_CONFIG.reputation.reviewCount} Google-linked reviews
                  </p>
                </div>

                <div>
                  <p className="font-serif text-2xl font-semibold text-charcoal">3 Collections</p>
                  <p className="mt-1 text-xs text-muted">Khakhra, Bhakhri & Farsan</p>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <p className="font-serif text-2xl font-semibold text-charcoal">Direct Enquiry</p>
                  <p className="mt-1 text-xs text-muted">Call or message store directly</p>
                </div>
              </div>
            </div>

            {/* Hero Editorial Visual */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-[rgba(40,37,34,0.14)] bg-linen shadow-[0_28px_60px_-30px_rgba(40,37,34,0.35)]">
                <div className="relative aspect-[16/11] sm:aspect-[4/3]">
                  <Image
                    src="/images/hero-spread.jpg"
                    alt="Editorial serving table of Gujarati khakhra, bhakhri, spices, and masala chai"
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(40,37,34,0.1)] bg-ivory/95 px-5 py-3.5 text-xs text-muted">
                  <span className="font-medium text-charcoal">
                    Khakhra, Bhakhri & Gujarati Snacks
                  </span>
                  <span>Concept & serving photography • Provisional listing</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Brand Introduction */}
      <section className="border-b border-[rgba(40,37,34,0.1)] bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <FadeIn className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
                Modern Gujarati Heritage
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-5xl">
                Rooted in everyday Gujarati tea-time craft.
              </h2>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                Located in Vidyavihar East, Ghatkopar East, Mumbai,{' '}
                <strong className="font-semibold text-charcoal">
                  {BUSINESS_CONFIG.brand.name}
                </strong>{' '}
                is listed as a dedicated local Food Products Supplier and Grocery serving crisp
                regional khakhra varieties, traditional bhakhri, and festive Gujarati farsan.
              </p>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                This preview brings together publicly listed varieties in a modern, easy-to-browse
                catalogue so neighbourhood families and festive shoppers can explore flavours and
                enquire directly with the store by phone or WhatsApp before visiting.
              </p>

              <div className="rounded-2xl border border-[rgba(216,154,50,0.35)] bg-cream px-5 py-4 text-xs leading-relaxed text-charcoal/90">
                <strong className="font-semibold text-maroon">Listing Transparency:</strong>{' '}
                {BUSINESS_CONFIG.transparency.catalogueNotice}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 4. Shop by Category */}
      <section id="collections" className="scroll-mt-24 border-b border-[rgba(40,37,34,0.1)] bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
                Curated Pantry Categories
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal sm:text-5xl">
                Shop by Category
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-maroon transition hover:text-maroon-dark"
            >
              Browse Full Catalogue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </FadeIn>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CATEGORIES.map((category, idx) => {
              const count = getProductsByCategory(category.id).length;
              return (
                <FadeIn key={category.id} delay={idx * 0.08}>
                  <Link
                    href={`/products?category=${category.id}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[rgba(40,37,34,0.12)] bg-ivory transition-all duration-300 hover:-translate-y-1 hover:border-maroon/35 hover:shadow-[0_22px_45px_-25px_rgba(40,37,34,0.3)]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-linen">
                      <Image
                        src={category.image}
                        alt={category.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      <span className="absolute right-4 top-4 rounded-full border border-white/40 bg-ivory/92 px-3 py-1 text-xs font-medium text-charcoal backdrop-blur-sm">
                        {count} {count === 1 ? 'listing' : 'varieties'}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-serif text-3xl font-semibold text-charcoal transition-colors group-hover:text-maroon">
                          {category.name}
                        </h3>
                        <span className="text-sm font-medium text-saffron">
                          {category.gujaratiAccent}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-olive">
                        {category.tagline}
                      </p>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                        {category.description}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-maroon">
                        Explore {category.name}
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Featured Khakhra Products */}
      <section className="border-b border-[rgba(40,37,34,0.1)] bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
                Primary Speciality
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal sm:text-5xl">
                Featured Khakhra Varieties
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                Six crisp regional khakhra flavours surfaced in public store listings—ready to
                explore and enquire about directly.
              </p>
            </div>
            <Link
              href="/products?category=khakhra"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-[rgba(40,37,34,0.2)] bg-cream px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition hover:border-maroon hover:text-maroon"
            >
              All 6 Khakhra Varieties
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </FadeIn>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredKhakhras.map((product, idx) => (
              <FadeIn key={product.id} delay={idx * 0.06}>
                <ProductCard product={product} />
              </FadeIn>
            ))}
          </div>

          {/* Remaining Surfaced Khakhra Variants Quick Row */}
          {additionalKhakhras.length > 0 && (
            <FadeIn className="mt-8 rounded-2xl border border-[rgba(40,37,34,0.1)] bg-cream p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-olive">
                    Also Surfaced in Khakhra
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Explore every listed flavour variant in our searchable catalogue.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {additionalKhakhras.map((item) => (
                    <Link
                      key={item.id}
                      href={`/products/${item.slug}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[rgba(40,37,34,0.16)] bg-ivory px-4 py-2 text-xs font-semibold text-charcoal transition hover:border-maroon hover:text-maroon"
                    >
                      {item.name}
                      <ArrowUpRight className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      {/* 6. Bhakhri & Festive Farsan Collections */}
      <section className="border-b border-[rgba(40,37,34,0.1)] bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
              Hearty Rounds & Celebrations
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal sm:text-5xl">
              Bhakhri & Festive Farsan
            </h2>
          </FadeIn>

          {/* Festive Farsan Spotlight */}
          {farsanProduct && (
            <FadeIn className="mt-10 overflow-hidden rounded-3xl border border-[rgba(40,37,34,0.14)] bg-maroon text-ivory shadow-[0_24px_55px_-28px_rgba(107,37,38,0.55)]">
              <div className="grid items-center lg:grid-cols-12">
                <div className="relative aspect-[4/3] w-full overflow-hidden lg:col-span-6 lg:aspect-auto lg:h-full lg:min-h-[24rem]">
                  <Image
                    src={farsanProduct.image}
                    alt={farsanProduct.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-7 sm:p-10 lg:col-span-6 lg:p-12">
                  <div className="inline-flex items-center gap-2 rounded-full border border-saffron/45 bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-saffron">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Seasonal Highlight
                  </div>
                  <h3 className="mt-4 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
                    {farsanProduct.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/85 sm:text-base">
                    {farsanProduct.description}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-ivory/75">
                    {farsanProduct.servingSuggestion}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <HomeEnquiryTrigger
                      product={farsanProduct}
                      label="Enquire for Farsan"
                      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-saffron px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition hover:bg-ivory"
                    />
                    <Link
                      href={`/products/${farsanProduct.slug}`}
                      className="inline-flex min-h-12 items-center gap-1.5 rounded-full border border-ivory/35 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition hover:border-saffron hover:text-saffron"
                    >
                      View Details
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </FadeIn>
          )}

          {/* Bhakhri 3-card Grid */}
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {bhakhris.map((product, idx) => (
              <FadeIn key={product.id} delay={idx * 0.08}>
                <ProductCard product={product} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Customer Trust Section */}
      <section className="border-b border-[rgba(40,37,34,0.1)] bg-linen py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-8">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
              Public Community Rating
            </p>
            <div className="mt-5 flex items-center justify-center gap-1.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-saffron text-saffron" />
              ))}
            </div>

            <h2 className="mt-4 font-serif text-5xl font-semibold tracking-tight text-charcoal sm:text-7xl">
              {BUSINESS_CONFIG.reputation.ratingValue}{' '}
              <span className="text-3xl font-normal text-muted sm:text-4xl">
                / {BUSINESS_CONFIG.reputation.ratingScale}
              </span>
            </h2>

            <p className="mt-4 text-base font-medium text-charcoal sm:text-lg">
              Based on {BUSINESS_CONFIG.reputation.reviewCount} reviews on Google-linked public
              listing
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">
              Captured on {BUSINESS_CONFIG.reputation.capturedDate} •{' '}
              {BUSINESS_CONFIG.location.shortArea}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={BUSINESS_CONFIG.reputation.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-maroon px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition hover:bg-maroon-dark"
              >
                Verify Rating on Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_CONFIG.listings.magicpinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[rgba(40,37,34,0.22)] bg-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition hover:border-maroon hover:text-maroon"
              >
                View Magicpin Listing
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 8. Contact / Directions Section */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Store Visit & Map */}
            <FadeIn className="space-y-6 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
                  Visit the Store
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal sm:text-5xl">
                  Vidyavihar East, Mumbai
                </h2>
              </div>

              <div className="rounded-3xl border border-[rgba(40,37,34,0.12)] bg-ivory p-6 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-maroon" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-olive">
                      Publicly Listed Address
                    </p>
                    <address className="mt-1 not-italic text-sm leading-relaxed text-charcoal">
                      {BUSINESS_CONFIG.location.fullAddress}
                    </address>
                    <p className="mt-1.5 text-xs text-muted">
                      Coordinates: {BUSINESS_CONFIG.location.coordinates.lat},{' '}
                      {BUSINESS_CONFIG.location.coordinates.lng}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[rgba(40,37,34,0.09)] pt-5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-maroon" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-olive">
                      Listed Store Phone
                    </p>
                    <a
                      href={BUSINESS_CONFIG.contact.primaryPhoneHref}
                      className="mt-1 inline-block font-serif text-2xl font-semibold text-maroon transition hover:text-maroon-dark"
                    >
                      {BUSINESS_CONFIG.contact.primaryPhoneDisplay}
                    </a>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      Separate Magicpin enquiry number:{' '}
                      <span className="font-medium text-charcoal">
                        {BUSINESS_CONFIG.contact.magicpinAlternateEnquiryDisplay}
                      </span>{' '}
                      (kept distinct from the primary store phone).
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={BUSINESS_CONFIG.location.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-olive px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition hover:bg-charcoal"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    Get Directions
                  </a>
                  <a
                    href={BUSINESS_CONFIG.contact.primaryPhoneHref}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[rgba(40,37,34,0.2)] bg-cream px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition hover:border-maroon hover:text-maroon"
                  >
                    <Phone className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
                    Call Now
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl border border-[rgba(40,37,34,0.14)] bg-linen">
                <iframe
                  title="Map showing Hiraben Khakhrawala in Vidyavihar East, Ghatkopar East, Mumbai"
                  src={BUSINESS_CONFIG.location.mapsEmbedUrl}
                  width="600"
                  height="320"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full border-0"
                />
              </div>
            </FadeIn>

            {/* Validated Contact / Enquiry Form */}
            <FadeIn delay={0.1} className="lg:col-span-7">
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
