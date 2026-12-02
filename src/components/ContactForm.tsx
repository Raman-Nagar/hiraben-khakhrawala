'use client';

import React, { useId, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  EnquiryChannelKey,
  buildEnquiryMessage,
  buildWhatsAppUrl,
} from '@/config/business';
import { PRODUCTS } from '@/config/products';

interface FormValues {
  name: string;
  phone: string;
  productSlug: string;
  quantity: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
}

export function ContactForm({
  headingAs: HeadingTag = 'h3',
}: {
  headingAs?: 'h2' | 'h3';
}) {
  const headingId = useId();
  const nameId = useId();
  const phoneId = useId();
  const productId = useId();
  const qtyId = useId();
  const notesId = useId();

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    productSlug: '',
    quantity: '',
    notes: '',
  });
  const [touched, setTouched] = useState<{ name?: boolean; phone?: boolean }>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [channelKey, setChannelKey] = useState<EnquiryChannelKey>(
    BUSINESS_CONFIG.contact.defaultEnquiryChannel
  );
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validateField = (field: 'name' | 'phone', val: string): string | undefined => {
    const trimmed = val.trim();
    if (field === 'name') {
      if (!trimmed) return 'Please enter your name.';
      if (trimmed.length < 2) return 'Please enter at least 2 characters.';
    }
    if (field === 'phone') {
      const digits = trimmed.replace(/\D/g, '');
      if (!trimmed) return 'Please enter a phone or WhatsApp number.';
      if (digits.length < 10 || digits.length > 13) {
        return 'Please enter a valid 10-digit Indian mobile number (with or without +91).';
      }
    }
    return undefined;
  };

  const handleBlur = (field: 'name' | 'phone') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleChange = (field: keyof FormValues, val: string) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (field === 'name' || field === 'phone') {
      if (errors[field]) {
        const nextErr = validateField(field, val);
        setErrors((prev) => ({ ...prev, [field]: nextErr }));
      }
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nameErr = validateField('name', values.name);
    const phoneErr = validateField('phone', values.phone);

    setTouched({ name: true, phone: true });
    setErrors({ name: nameErr, phone: phoneErr });

    if (nameErr) {
      nameRef.current?.focus();
      return;
    }
    if (phoneErr) {
      phoneRef.current?.focus();
      return;
    }

    const selectedProduct = PRODUCTS.find((p) => p.slug === values.productSlug);
    const parsedQty = parseInt(values.quantity.replace(/\D/g, ''), 10);

    const formatted = buildEnquiryMessage({
      productName: selectedProduct?.name,
      category: selectedProduct?.categoryLabel,
      quantity: Number.isNaN(parsedQty) ? undefined : parsedQty,
      customerName: values.name,
      customerPhone: values.phone,
      notes: values.notes,
    });

    setSubmittedMessage(formatted);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-3xl border border-[rgba(40,37,34,0.12)] bg-ivory p-6 shadow-sm sm:p-8">
      <HeadingTag id={headingId} className="font-serif text-3xl font-semibold text-charcoal">
        Prepare an Enquiry
      </HeadingTag>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Fill in your preferred varieties and contact details to generate a clean, ready-to-send
        store enquiry via WhatsApp or phone.
      </p>

      <form
        aria-labelledby={headingId}
        noValidate
        onSubmit={handleSubmit}
        className="mt-6 space-y-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={nameId}
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
            >
              Your Name <span aria-hidden="true" className="text-maroon">*</span>
            </label>
            <input
              ref={nameRef}
              id={nameId}
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              aria-invalid={Boolean(touched.name && errors.name)}
              aria-describedby={touched.name && errors.name ? `${nameId}-err` : undefined}
              onBlur={() => handleBlur('name')}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="e.g., Meera Patel"
              className="mt-2 min-h-12 w-full rounded-xl border border-[rgba(40,37,34,0.2)] bg-white px-4 py-3 text-base text-charcoal placeholder:text-muted/60 focus:border-maroon"
            />
            {touched.name && errors.name && (
              <p id={`${nameId}-err`} role="alert" className="mt-1.5 text-xs font-medium text-[#9E2A2B]">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={phoneId}
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
            >
              Phone / WhatsApp <span aria-hidden="true" className="text-maroon">*</span>
            </label>
            <input
              ref={phoneRef}
              id={phoneId}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              value={values.phone}
              aria-invalid={Boolean(touched.phone && errors.phone)}
              aria-describedby={touched.phone && errors.phone ? `${phoneId}-err` : undefined}
              onBlur={() => handleBlur('phone')}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="e.g., +91 98200 00000"
              className="mt-2 min-h-12 w-full rounded-xl border border-[rgba(40,37,34,0.2)] bg-white px-4 py-3 text-base text-charcoal placeholder:text-muted/60 focus:border-maroon"
            />
            {touched.phone && errors.phone && (
              <p id={`${phoneId}-err`} role="alert" className="mt-1.5 text-xs font-medium text-[#9E2A2B]">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label
              htmlFor={productId}
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
            >
              Product Interest (Optional)
            </label>
            <select
              id={productId}
              name="product"
              value={values.productSlug}
              onChange={(e) => handleChange('productSlug', e.target.value)}
              className="mt-2 min-h-12 w-full rounded-xl border border-[rgba(40,37,34,0.2)] bg-white px-4 py-3 text-base text-charcoal focus:border-maroon"
            >
              <option value="">General Store Enquiry</option>
              {PRODUCTS.map((p) => (
                <option key={p.id} value={p.slug}>
                  {p.name} ({p.categoryLabel})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={qtyId}
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
            >
              Qty (Indicative)
            </label>
            <input
              id={qtyId}
              name="quantity"
              type="text"
              inputMode="numeric"
              value={values.quantity}
              onChange={(e) => handleChange('quantity', e.target.value)}
              placeholder="e.g., 4"
              className="mt-2 min-h-12 w-full rounded-xl border border-[rgba(40,37,34,0.2)] bg-white px-4 py-3 text-base text-charcoal placeholder:text-muted/60 focus:border-maroon"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor={notesId}
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
          >
            Message or Questions (Optional)
          </label>
          <textarea
            id={notesId}
            name="notes"
            rows={3}
            value={values.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="Share preferred varieties, pickup timing, or festive enquiry notes..."
            className="mt-2 w-full rounded-xl border border-[rgba(40,37,34,0.2)] bg-white px-4 py-3 text-base text-charcoal placeholder:text-muted/60 focus:border-maroon"
          />
        </div>

        <fieldset className="space-y-2">
          <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
            Destination Enquiry Number
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {Object.values(BUSINESS_CONFIG.contact.channels).map((ch) => {
              const selected = channelKey === ch.key;
              return (
                <label
                  key={ch.key}
                  className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-xs transition ${
                    selected
                      ? 'border-maroon bg-cream'
                      : 'border-[rgba(40,37,34,0.14)] bg-white'
                  }`}
                >
                  <input
                    type="radio"
                    name="contact-channel"
                    value={ch.key}
                    checked={selected}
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

        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-maroon px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition hover:bg-maroon-dark sm:w-auto"
        >
          Generate Ready-to-Send Enquiry
        </button>
      </form>

      {/* Accessible Live Result */}
      <div aria-live="polite" className="mt-6">
        {submittedMessage && (
          <div className="rounded-2xl border border-olive/30 bg-cream p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-olive">
                Enquiry Prepared — Ready to Send
              </p>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-maroon shadow-xs transition hover:bg-linen"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy Message
                  </>
                )}
              </button>
            </div>
            <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-[rgba(40,37,34,0.1)] bg-white p-4 font-sans text-xs leading-relaxed text-charcoal">
              {submittedMessage}
            </pre>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(submittedMessage, channelKey)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition hover:bg-maroon-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Open in WhatsApp
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_CONFIG.contact.primaryPhoneHref}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[rgba(40,37,34,0.2)] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal transition hover:border-maroon hover:text-maroon"
              >
                <Phone className="h-4 w-4 text-maroon" aria-hidden="true" />
                Call {BUSINESS_CONFIG.contact.primaryPhoneDisplay}
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
