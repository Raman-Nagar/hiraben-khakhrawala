'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, MessageSquareText, Phone, Search, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/config/business';
import { useEnquiry } from './EnquiryContext';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Catalogue' },
  { href: '/#collections', label: 'Collections' },
  { href: '/contact', label: 'Visit & Contact' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiry();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(40,37,34,0.1)] bg-cream/92 backdrop-blur-md">
      {/* Subtle top utility bar */}
      <div className="hidden border-b border-[rgba(40,37,34,0.08)] bg-olive px-4 py-2 text-[11px] font-medium tracking-[0.12em] text-ivory/90 sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-2 sm:px-6">
          <span>
            {BUSINESS_CONFIG.location.shortArea} • {BUSINESS_CONFIG.brand.category}
          </span>
          <div className="flex items-center gap-5">
            <a
              href={BUSINESS_CONFIG.reputation.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-saffron"
            >
              ★ {BUSINESS_CONFIG.reputation.ratingValue}/{BUSINESS_CONFIG.reputation.ratingScale} (
              {BUSINESS_CONFIG.reputation.reviewCount} reviews on Google Maps)
            </a>
            <a
              href={BUSINESS_CONFIG.contact.primaryPhoneHref}
              className="font-semibold text-saffron transition hover:text-ivory"
            >
              Call {BUSINESS_CONFIG.contact.primaryPhoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-8">
        {/* Clean text-based wordmark (no invented logo) */}
        <Link
          href="/"
          className="group flex flex-col"
          onClick={() => setMobileMenuOpen(false)}
        >
          <span className="font-serif text-xl font-semibold tracking-[0.1em] text-maroon transition group-hover:text-maroon-dark sm:text-2xl">
            {BUSINESS_CONFIG.brand.wordmark}
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
            Vidyavihar East • Mumbai
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : item.href !== '/#collections' && pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-xs font-semibold uppercase tracking-[0.16em] transition ${
                  isActive ? 'text-maroon' : 'text-charcoal/85 hover:text-maroon'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-saffron" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/products"
            aria-label="Search products"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(40,37,34,0.14)] bg-ivory text-charcoal transition hover:border-maroon hover:text-maroon"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </Link>

          <a
            href={BUSINESS_CONFIG.contact.primaryPhoneHref}
            className="hidden min-h-11 items-center gap-2 rounded-full border border-[rgba(40,37,34,0.18)] bg-ivory px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal transition hover:border-maroon hover:text-maroon md:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
            Call
          </a>

          <button
            type="button"
            onClick={() => openEnquiry()}
            className="hidden min-h-11 items-center gap-2 rounded-full bg-maroon px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition hover:bg-maroon-dark sm:inline-flex"
          >
            <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
            Enquire
          </button>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(40,37,34,0.16)] bg-ivory text-charcoal transition hover:border-maroon lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="border-t border-[rgba(40,37,34,0.1)] bg-ivory px-4 pb-6 pt-4 shadow-lg lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-12 items-center justify-between rounded-xl px-4 text-sm font-semibold uppercase tracking-[0.14em] text-charcoal transition hover:bg-cream hover:text-maroon"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[rgba(40,37,34,0.1)] pt-4">
            <a
              href={BUSINESS_CONFIG.contact.primaryPhoneHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[rgba(40,37,34,0.2)] bg-cream px-4 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal"
            >
              <Phone className="h-4 w-4 text-maroon" aria-hidden="true" />
              Call Store
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openEnquiry();
              }}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-maroon px-4 text-xs font-semibold uppercase tracking-[0.12em] text-ivory"
            >
              <MessageSquareText className="h-4 w-4" aria-hidden="true" />
              Enquire
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
