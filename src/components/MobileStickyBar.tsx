'use client';

import React from 'react';
import { MessageSquareText, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/config/business';
import { useEnquiry } from './EnquiryContext';

export function MobileStickyBar() {
  const { openEnquiry } = useEnquiry();

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[rgba(40,37,34,0.14)] bg-ivory/95 px-4 py-2.5 backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={BUSINESS_CONFIG.contact.primaryPhoneHref}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[rgba(40,37,34,0.22)] bg-cream px-4 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal transition active:scale-[0.99]"
        >
          <Phone className="h-4 w-4 text-maroon" aria-hidden="true" />
          Call Store
        </a>
        <button
          type="button"
          onClick={() => openEnquiry()}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-maroon px-4 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition active:scale-[0.99]"
        >
          <MessageSquareText className="h-4 w-4" aria-hidden="true" />
          Quick Enquire
        </button>
      </div>
    </div>
  );
}
