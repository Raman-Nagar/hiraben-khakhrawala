import React from 'react';
import { BUSINESS_CONFIG } from '@/config/business';

export function LocalBusinessJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'GroceryStore',
    name: BUSINESS_CONFIG.brand.name,
    description: BUSINESS_CONFIG.brand.supportingLine,
    url: BUSINESS_CONFIG.seo.siteUrl,
    telephone: BUSINESS_CONFIG.contact.channels.primary.phoneE164,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${BUSINESS_CONFIG.location.addressLine1}, ${BUSINESS_CONFIG.location.addressLine2}`,
      addressLocality: 'Vidyavihar East, Ghatkopar East, Mumbai',
      addressRegion: 'Maharashtra',
      postalCode: '400077',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS_CONFIG.location.coordinates.lat,
      longitude: BUSINESS_CONFIG.location.coordinates.lng,
    },
    hasMap: BUSINESS_CONFIG.location.mapsUrl,
    sameAs: [BUSINESS_CONFIG.listings.magicpinUrl],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: BUSINESS_CONFIG.reputation.ratingValue,
      bestRating: BUSINESS_CONFIG.reputation.ratingScale,
      ratingCount: BUSINESS_CONFIG.reputation.reviewCount,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
