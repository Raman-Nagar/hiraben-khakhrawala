import React from 'react';
import type { Metadata } from 'next';
import { ExternalLink, MapPin, Navigation, Phone, Star } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/config/business';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Visit Store & Contact',
  description:
    'Visit Hiraben Khakhrawala at 106/09, RN Gandhi Road, Vidyavihar East, Ghatkopar East, Mumbai 400077. Call +91 9920562213 or send a store enquiry.',
};

export default function ContactPage() {
  return (
    <div className="bg-cream py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
            Store Visit & Direct Enquiries
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-charcoal sm:text-6xl">
            Visit & Contact
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Reach out directly by phone or WhatsApp for current varieties, pack availability, or
            store visit directions in Vidyavihar East, Ghatkopar East, Mumbai.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            {/* Address & Phone Card */}
            <div className="space-y-6 rounded-3xl border border-[rgba(40,37,34,0.12)] bg-ivory p-6 sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-olive">
                  Publicly Listed Address
                </p>
                <div className="mt-3 flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-maroon" aria-hidden="true" />
                  <div>
                    <address className="not-italic text-sm leading-relaxed text-charcoal">
                      {BUSINESS_CONFIG.location.fullAddress}
                    </address>
                    <p className="mt-2 text-xs text-muted">
                      Coordinates: {BUSINESS_CONFIG.location.coordinates.lat},{' '}
                      {BUSINESS_CONFIG.location.coordinates.lng}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[rgba(40,37,34,0.09)] pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-olive">
                  Primary Listed Phone
                </p>
                <div className="mt-2 flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-maroon" aria-hidden="true" />
                  <a
                    href={BUSINESS_CONFIG.contact.primaryPhoneHref}
                    className="font-serif text-3xl font-semibold text-maroon transition hover:text-maroon-dark"
                  >
                    {BUSINESS_CONFIG.contact.primaryPhoneDisplay}
                  </a>
                </div>
                <p className="mt-3 rounded-xl border border-[rgba(40,37,34,0.1)] bg-cream p-3.5 text-xs leading-relaxed text-muted">
                  <strong className="font-semibold text-charcoal">
                    Alternate Magicpin Listing Number:
                  </strong>{' '}
                  {BUSINESS_CONFIG.contact.magicpinAlternateEnquiryDisplay}. Public research showed
                  this enquiry number on the Magicpin listing, which differs from the listed store
                  phone above; both are kept distinct here.
                </p>
              </div>

              <div className="border-t border-[rgba(40,37,34,0.09)] pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-olive">
                  Public Listings & Rating
                </p>
                <div className="mt-3 flex items-center gap-2 text-sm text-charcoal">
                  <Star className="h-4 w-4 fill-saffron text-saffron" aria-hidden="true" />
                  <span className="font-semibold">
                    {BUSINESS_CONFIG.reputation.ratingValue}/{BUSINESS_CONFIG.reputation.ratingScale}
                  </span>
                  <span className="text-muted">
                    ({BUSINESS_CONFIG.reputation.reviewCount} reviews, captured{' '}
                    {BUSINESS_CONFIG.reputation.capturedDate})
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={BUSINESS_CONFIG.location.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-olive px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition hover:bg-charcoal"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    Directions
                  </a>
                  <a
                    href={BUSINESS_CONFIG.listings.magicpinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[rgba(40,37,34,0.2)] bg-cream px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition hover:border-maroon hover:text-maroon"
                  >
                    Magicpin
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-3xl border border-[rgba(40,37,34,0.14)] bg-linen">
              <iframe
                title="Google Map for Hiraben Khakhrawala in Vidyavihar East, Ghatkopar East, Mumbai"
                src={BUSINESS_CONFIG.location.mapsEmbedUrl}
                width="600"
                height="360"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm headingAs="h2" />
          </div>
        </div>
      </div>
    </div>
  );
}
