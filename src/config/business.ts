export type EnquiryChannelKey = 'primary' | 'magicpin_alternate';

export interface EnquiryChannel {
  key: EnquiryChannelKey;
  label: string;
  phoneDisplay: string;
  phoneE164: string;
  whatsappDigits: string;
  note: string;
}

export const BUSINESS_CONFIG = {
  brand: {
    name: 'Hiraben Khakhrawala',
    wordmark: 'HIRABEN KHAKHRAWALA',
    category: 'Food Products Supplier / Grocery',
    positioning: 'Modern Gujarati Heritage meets Premium Food Commerce',
    headline: 'A Taste of Gujarati Tradition.',
    supportingLine:
      'Explore a delightful selection of khakhra, bhakhri and traditional Gujarati snacks.',
  },
  location: {
    shortArea: 'Vidyavihar East, Ghatkopar East, Mumbai',
    cityRegion: 'Vidyavihar East, Ghatkopar East, Mumbai, Maharashtra 400077, India',
    addressLine1: '106/09, RN Gandhi Road, behind ONGC Colony',
    addressLine2: 'Shastri Nagar CHSL, Chittranjan Nagar',
    locality: 'Vidya Vihar East, Ghatkopar East, Mumbai, Maharashtra 400077',
    fullAddress:
      '106/09, RN Gandhi Road, behind ONGC Colony, Shastri Nagar CHSL, Chittranjan Nagar, Vidya Vihar East, Ghatkopar East, Mumbai, Maharashtra 400077',
    coordinates: {
      lat: 19.0751694,
      lng: 72.8968073,
    },
    mapsUrl: 'https://www.google.com/maps?q=19.0751694,72.8968073',
    mapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=19.0751694,72.8968073',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=19.0751694,72.8968073&z=16&output=embed',
  },
  contact: {
    /** Publicly listed primary call number — preferred for direct phone contact */
    primaryPhoneDisplay: '+91 9920562213',
    primaryPhoneHref: 'tel:+919920562213',
    primaryWhatsappDigits: '919920562213',
    /** Separate alternate enquiry number resolved from Magicpin listing; kept distinct from listed call number */
    magicpinAlternateEnquiryDisplay: '+91 8796576868',
    magicpinAlternateWhatsappDigits: '918796576868',
    /** Default channel used by the WhatsApp enquiry generator (easily switchable in central config) */
    defaultEnquiryChannel: 'primary' as EnquiryChannelKey,
    channels: {
      primary: {
        key: 'primary',
        label: 'Listed Store Number',
        phoneDisplay: '+91 9920562213',
        phoneE164: '+919920562213',
        whatsappDigits: '919920562213',
        note: 'Publicly listed store contact number.',
      },
      magicpin_alternate: {
        key: 'magicpin_alternate',
        label: 'Magicpin Listing Enquiry Line',
        phoneDisplay: '+91 8796576868',
        phoneE164: '+918796576868',
        whatsappDigits: '918796576868',
        note: 'Alternate enquiry number resolved via the public Magicpin store listing (distinct from the listed call number).',
      },
    } satisfies Record<EnquiryChannelKey, EnquiryChannel>,
  },
  reputation: {
    ratingValue: 4.8,
    ratingScale: 5,
    reviewCount: 92,
    capturedDate: '2 December 2026',
    sourceLabel: 'Google-linked public listing',
    sourceUrl: 'https://www.google.com/maps?q=19.0751694,72.8968073',
  },
  listings: {
    magicpinUrl:
      'https://magicpin.in/Mumbai/Vidyavihar/Grocery/Hiraben-Khakhrawala/store/604256',
    legacyWebsiteUrl: 'https://hirabenkhakhrawala.business.site/',
    legacyWebsiteStatus: 'Currently inaccessible in public research',
  },
  transparency: {
    catalogueNotice:
      'Product names shown are provisional public listing data, not a verified live catalogue. Please enquire by phone or message to confirm current availability, pack formats, and pricing.',
    imageryNotice:
      'Editorial food photography is used for visual presentation and serving inspiration until authentic store and packaging photography is provided.',
  },
  seo: {
    siteUrl: 'https://hirabenkhakhrawala.vercel.app',
    defaultTitle: 'Hiraben Khakhrawala | Khakhra, Bhakhri & Gujarati Snacks',
    description:
      'Explore khakhra, bhakhri, and traditional Gujarati snacks from Hiraben Khakhrawala in Vidyavihar East, Ghatkopar East, Mumbai. Enquire directly by phone or WhatsApp.',
  },
} as const;

export interface EnquiryMessageParams {
  productName?: string;
  category?: string;
  quantity?: number;
  unitLabel?: string;
  customerName?: string;
  customerPhone?: string;
  notes?: string;
}

/**
 * Reusable WhatsApp / enquiry message generator.
 * Keeps copy strictly factual without inventing prices, weights, or delivery promises.
 */
export function buildEnquiryMessage({
  productName,
  category,
  quantity,
  unitLabel = 'packs',
  customerName,
  customerPhone,
  notes,
}: EnquiryMessageParams): string {
  const lines: string[] = ['Namaste Hiraben Khakhrawala,'];

  if (productName) {
    const qtyPart =
      quantity && quantity > 0 ? ` (Indicative quantity: ${quantity} ${unitLabel})` : '';
    const catPart = category ? ` [${category}]` : '';
    lines.push(
      `I would like to enquire about ${productName}${catPart}${qtyPart}.`
    );
  } else {
    lines.push(
      'I would like to enquire about available khakhra, bhakhri, and Gujarati snack varieties.'
    );
  }

  lines.push(
    'Could you please share current availability, pack options, and store pickup/order details?'
  );

  if (customerName?.trim()) {
    lines.push(`Name: ${customerName.trim()}`);
  }
  if (customerPhone?.trim()) {
    lines.push(`Contact: ${customerPhone.trim()}`);
  }
  if (notes?.trim()) {
    lines.push(`Note: ${notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  message: string,
  channelKey: EnquiryChannelKey = BUSINESS_CONFIG.contact.defaultEnquiryChannel
): string {
  const channel = BUSINESS_CONFIG.contact.channels[channelKey];
  return `https://wa.me/${channel.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
