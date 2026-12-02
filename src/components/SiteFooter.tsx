import React from 'react';
import Link from 'next/link';
import { ExternalLink, MapPin, Phone, Star } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/config/business';

export function SiteFooter() {
  return (
    <footer className="border-t border-[rgba(40,37,34,0.12)] bg-charcoal pb-24 text-cream md:pb-12">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-semibold tracking-[0.1em] text-ivory sm:text-3xl">
              {BUSINESS_CONFIG.brand.wordmark}
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
              {BUSINESS_CONFIG.brand.category} • {BUSINESS_CONFIG.location.shortArea}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/80">
              {BUSINESS_CONFIG.brand.supportingLine}
            </p>

            <a
              href={BUSINESS_CONFIG.reputation.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-cream/20 bg-white/5 px-4 py-2 text-xs font-medium text-cream transition hover:border-saffron hover:text-saffron"
            >
              <Star className="h-3.5 w-3.5 fill-saffron text-saffron" aria-hidden="true" />
              <span>
                {BUSINESS_CONFIG.reputation.ratingValue}/{BUSINESS_CONFIG.reputation.ratingScale}{' '}
                ({BUSINESS_CONFIG.reputation.reviewCount} reviews •{' '}
                {BUSINESS_CONFIG.reputation.capturedDate})
              </span>
              <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
            </a>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
              Explore Catalogue
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/85">
              <li>
                <Link href="/products" className="transition hover:text-saffron">
                  All Varieties
                </Link>
              </li>
              <li>
                <Link href="/products?category=khakhra" className="transition hover:text-saffron">
                  Khakhra Collection
                </Link>
              </li>
              <li>
                <Link href="/products?category=bhakhri" className="transition hover:text-saffron">
                  Bhakhri Varieties
                </Link>
              </li>
              <li>
                <Link href="/products?category=farsan" className="transition hover:text-saffron">
                  Diwali Special Pure Farsan
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-saffron">
                  Store Visit & Enquiry Form
                </Link>
              </li>
            </ul>
          </div>

          {/* Address & Contact */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
              Store Location & Contact
            </h2>
            <address className="mt-4 space-y-3 not-italic text-sm leading-relaxed text-cream/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.location.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
                <a
                  href={BUSINESS_CONFIG.contact.primaryPhoneHref}
                  className="font-semibold text-ivory transition hover:text-saffron"
                >
                  {BUSINESS_CONFIG.contact.primaryPhoneDisplay}
                </a>
                <span className="text-xs text-cream/60">(Listed store phone)</span>
              </div>
            </address>

            <div className="mt-4 flex flex-wrap gap-3 text-xs">
              <a
                href={BUSINESS_CONFIG.location.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/25 px-3.5 py-2 font-medium text-cream transition hover:border-saffron hover:text-saffron"
              >
                Google Maps Directions
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_CONFIG.listings.magicpinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/25 px-3.5 py-2 font-medium text-cream transition hover:border-saffron hover:text-saffron"
              >
                Magicpin Listing
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-3 text-[11px] leading-relaxed text-cream/60">
              Note: Public Magicpin listing resolves an alternate enquiry number (
              {BUSINESS_CONFIG.contact.magicpinAlternateEnquiryDisplay}), kept separate from the
              listed store phone above.
            </p>
          </div>
        </div>

        {/* Bottom Transparency & Copyright Bar */}
        <div className="mt-12 border-t border-cream/12 pt-6 text-xs leading-relaxed text-cream/65">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <p className="max-w-3xl">
              {BUSINESS_CONFIG.transparency.catalogueNotice}{' '}
              {BUSINESS_CONFIG.transparency.imageryNotice}
            </p>
            <p className="shrink-0 text-cream/55">
              Preview Concept • {BUSINESS_CONFIG.brand.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
