'use client';

import React, { useId, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Phone,
  Plus,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  EnquiryChannelKey,
  buildEnquiryMessage,
  buildWhatsAppUrl,
} from '@/config/business';
import { ProductItem } from '@/config/products';

export function ProductDetailEnquiry({ product }: { product: ProductItem }) {
  const qtyId = useId();
  const noteId = useId();

  const [quantity, setQuantity] = useState<number>(2);
  const [notes, setNotes] = useState<string>('');
  const [channelKey, setChannelKey] = useState<EnquiryChannelKey>(
    BUSINESS_CONFIG.contact.defaultEnquiryChannel
  );
  const [copied, setCopied] = useState(false);

  const message = buildEnquiryMessage({
    productName: product.name,
    category: product.categoryLabel,
    quantity,
    notes,
  });

  const whatsappUrl = buildWhatsAppUrl(message, channelKey);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-3xl border border-[rgba(40,37,34,0.12)] bg-ivory p-6 sm:p-7">
      <h2 className="font-serif text-2xl font-semibold text-charcoal">
        Enquire About {product.name}
      </h2>
      <p className="mt-1.5 text-xs leading-relaxed text-muted">
        Select an indicative quantity to pre-fill a direct WhatsApp or store enquiry message.
      </p>

      {/* Quantity Selector */}
      <div className="mt-5">
        <label
          htmlFor={qtyId}
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
        >
          Indicative Quantity (Packs / Units)
        </label>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[rgba(40,37,34,0.2)] bg-white text-charcoal transition hover:bg-linen"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <input
            id={qtyId}
            type="text"
            inputMode="numeric"
            value={quantity}
            onChange={(e) => {
              const parsed = parseInt(e.target.value.replace(/\D/g, ''), 10);
              setQuantity(Number.isNaN(parsed) ? 1 : Math.min(200, Math.max(1, parsed)));
            }}
            className="h-12 w-24 rounded-xl border border-[rgba(40,37,34,0.2)] bg-white text-center text-base font-semibold text-charcoal"
          />
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(200, q + 1))}
            aria-label="Increase quantity"
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[rgba(40,37,34,0.2)] bg-white text-charcoal transition hover:bg-linen"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Optional Note */}
      <div className="mt-4">
        <label
          htmlFor={noteId}
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
        >
          Optional Enquiry Note
        </label>
        <input
          id={noteId}
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="E.g., Looking for available pack sizes or store pickup..."
          className="mt-2 min-h-12 w-full rounded-xl border border-[rgba(40,37,34,0.2)] bg-white px-4 py-2.5 text-base text-charcoal placeholder:text-muted/65 focus:border-maroon"
        />
      </div>

      {/* Channel choice */}
      <fieldset className="mt-4 space-y-2">
        <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
          Enquiry Channel
        </legend>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {Object.values(BUSINESS_CONFIG.contact.channels).map((ch) => {
            const active = channelKey === ch.key;
            return (
              <label
                key={ch.key}
                className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-xs transition ${
                  active ? 'border-maroon bg-cream' : 'border-[rgba(40,37,34,0.14)] bg-white'
                }`}
              >
                <input
                  type="radio"
                  name="detail-channel"
                  value={ch.key}
                  checked={active}
                  onChange={() => setChannelKey(ch.key)}
                  className="mt-0.5 accent-maroon"
                />
                <span>
                  <span className="block font-semibold text-charcoal">{ch.label}</span>
                  <span className="block font-medium text-maroon">{ch.phoneDisplay}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Message Preview */}
      <div className="mt-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
            Enquiry Message
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-maroon transition hover:bg-linen"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy
              </>
            )}
          </button>
        </div>
        <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-[rgba(40,37,34,0.12)] bg-cream p-3.5 font-sans text-xs leading-relaxed text-charcoal">
          {message}
        </pre>
      </div>

      {/* Action Buttons */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-maroon px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition hover:bg-maroon-dark"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Enquire on WhatsApp
          <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
        </a>
        <a
          href={BUSINESS_CONFIG.contact.primaryPhoneHref}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[rgba(40,37,34,0.22)] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition hover:border-maroon hover:text-maroon"
        >
          <Phone className="h-4 w-4 text-maroon" aria-hidden="true" />
          Call {BUSINESS_CONFIG.contact.primaryPhoneDisplay}
        </a>
      </div>
    </div>
  );
}
