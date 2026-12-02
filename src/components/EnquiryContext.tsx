'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  X,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  EnquiryChannelKey,
  buildEnquiryMessage,
  buildWhatsAppUrl,
} from '@/config/business';
import { PRODUCTS, ProductItem } from '@/config/products';

interface EnquiryState {
  product?: ProductItem;
  quantity: number;
  notes: string;
}

interface EnquiryContextValue {
  openEnquiry: (options?: { product?: ProductItem; quantity?: number; notes?: string }) => void;
  closeEnquiry: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error('useEnquiry must be used within EnquiryProvider');
  }
  return ctx;
}

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const selectId = useId();
  const qtyId = useId();
  const notesId = useId();

  const [state, setState] = useState<EnquiryState>({
    product: undefined,
    quantity: 2,
    notes: '',
  });
  const [selectedSlug, setSelectedSlug] = useState<string>('');
  const [channelKey, setChannelKey] = useState<EnquiryChannelKey>(
    BUSINESS_CONFIG.contact.defaultEnquiryChannel
  );
  const [copied, setCopied] = useState(false);

  const openEnquiry = useCallback(
    (options?: { product?: ProductItem; quantity?: number; notes?: string }) => {
      const product = options?.product;
      setState({
        product,
        quantity: options?.quantity && options.quantity > 0 ? options.quantity : 2,
        notes: options?.notes ?? '',
      });
      setSelectedSlug(product?.slug ?? '');
      setCopied(false);

      const dialog = dialogRef.current;
      if (dialog && !dialog.open) {
        dialog.showModal();
      }
    },
    []
  );

  const closeEnquiry = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  }, []);

  // Fallback light-dismiss for browsers lacking dialog[closedby="any"] (per Modern Web Guidance)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
    };

    dialog.addEventListener('close', handleClose);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, []);

  const activeProduct = selectedSlug
    ? PRODUCTS.find((p) => p.slug === selectedSlug)
    : state.product;

  const message = buildEnquiryMessage({
    productName: activeProduct?.name,
    category: activeProduct?.categoryLabel,
    quantity: activeProduct ? state.quantity : undefined,
    notes: state.notes,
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
    <EnquiryContext.Provider value={{ openEnquiry, closeEnquiry }}>
      {children}

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto w-[min(94vw,36rem)] max-h-[90dvh] overflow-y-auto rounded-2xl border border-[rgba(40,37,34,0.14)] bg-ivory p-0 text-charcoal shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[rgba(40,37,34,0.1)] bg-ivory/95 px-6 py-5 backdrop-blur-sm">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-maroon">
              Store Enquiry Generator
            </p>
            <h1
              id={titleId}
              className="mt-1 font-serif text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl"
            >
              {activeProduct ? activeProduct.name : 'Enquire with Store'}
            </h1>
          </div>

          <button
            type="button"
            onClick={closeEnquiry}
            aria-label="Close enquiry dialog"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[rgba(40,37,34,0.14)] text-charcoal transition hover:bg-linen"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <p className="rounded-xl border border-[rgba(216,154,50,0.35)] bg-cream px-4 py-3 text-xs leading-relaxed text-muted">
            {BUSINESS_CONFIG.transparency.catalogueNotice}
          </p>

          {/* Product Selector */}
          <div>
            <label
              htmlFor={selectId}
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
            >
              Product Variety (Optional)
            </label>
            <select
              id={selectId}
              value={selectedSlug}
              onChange={(e) => {
                const slug = e.target.value;
                setSelectedSlug(slug);
                setState((prev) => ({
                  ...prev,
                  product: PRODUCTS.find((p) => p.slug === slug),
                }));
              }}
              className="mt-2 min-h-12 w-full rounded-xl border border-[rgba(40,37,34,0.2)] bg-white px-4 py-2.5 text-base text-charcoal transition focus:border-maroon"
            >
              <option value="">General Store & Assortment Enquiry</option>
              {PRODUCTS.map((p) => (
                <option key={p.id} value={p.slug}>
                  {p.name} — {p.categoryLabel}
                </option>
              ))}
            </select>
          </div>

          {/* Quantity selector when product chosen */}
          {activeProduct && (
            <div>
              <label
                htmlFor={qtyId}
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
              >
                Indicative Quantity (Packs / Units)
              </label>
              <div className="mt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      quantity: Math.max(1, prev.quantity - 1),
                    }))
                  }
                  aria-label="Decrease quantity"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[rgba(40,37,34,0.2)] bg-white text-charcoal transition hover:bg-linen"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <input
                  id={qtyId}
                  type="text"
                  inputMode="numeric"
                  value={state.quantity}
                  onChange={(e) => {
                    const parsed = parseInt(e.target.value.replace(/\D/g, ''), 10);
                    setState((prev) => ({
                      ...prev,
                      quantity: Number.isNaN(parsed) ? 1 : Math.min(200, Math.max(1, parsed)),
                    }));
                  }}
                  className="h-12 w-24 rounded-xl border border-[rgba(40,37,34,0.2)] bg-white text-center text-base font-medium text-charcoal"
                />
                <button
                  type="button"
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      quantity: Math.min(200, prev.quantity + 1),
                    }))
                  }
                  aria-label="Increase quantity"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[rgba(40,37,34,0.2)] bg-white text-charcoal transition hover:bg-linen"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="text-xs text-muted">
                  Confirm pack weights & stock directly with store
                </span>
              </div>
            </div>
          )}

          {/* Optional Note */}
          <div>
            <label
              htmlFor={notesId}
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
            >
              Custom Note (Optional)
            </label>
            <textarea
              id={notesId}
              rows={2}
              value={state.notes}
              onChange={(e) => setState((prev) => ({ ...prev, notes: e.target.value }))}
              placeholder="E.g., Looking for store pickup timing, bulk gifting, or mild spice preference..."
              className="mt-2 w-full rounded-xl border border-[rgba(40,37,34,0.2)] bg-white px-4 py-3 text-base text-charcoal placeholder:text-muted/60 focus:border-maroon"
            />
          </div>

          {/* Configurable Contact Channel */}
          <fieldset className="space-y-2">
            <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
              Enquiry Number Selection
            </legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {Object.values(BUSINESS_CONFIG.contact.channels).map((ch) => {
                const isSelected = channelKey === ch.key;
                return (
                  <label
                    key={ch.key}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition ${
                      isSelected
                        ? 'border-maroon bg-cream'
                        : 'border-[rgba(40,37,34,0.14)] bg-white hover:border-[rgba(40,37,34,0.3)]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="enquiry-channel"
                      value={ch.key}
                      checked={isSelected}
                      onChange={() => setChannelKey(ch.key)}
                      className="mt-1 accent-maroon"
                    />
                    <span className="text-xs leading-snug">
                      <span className="block font-semibold text-charcoal">{ch.label}</span>
                      <span className="mt-0.5 block font-medium text-maroon">
                        {ch.phoneDisplay}
                      </span>
                      <span className="mt-1 block text-[11px] text-muted">{ch.note}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Message Preview */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
                Generated Message Preview
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-maroon transition hover:bg-linen"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy text
                  </>
                )}
              </button>
            </div>
            <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-[rgba(40,37,34,0.12)] bg-cream/70 p-4 font-sans text-xs leading-relaxed text-charcoal">
              {message}
            </pre>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-col gap-3 pt-1 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-ivory transition hover:bg-maroon-dark"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire on WhatsApp
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <a
              href={BUSINESS_CONFIG.contact.primaryPhoneHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-charcoal/25 bg-white px-5 py-3 text-sm font-semibold text-charcoal transition hover:border-maroon hover:text-maroon"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {BUSINESS_CONFIG.contact.primaryPhoneDisplay}
            </a>
          </div>
        </div>
      </dialog>
    </EnquiryContext.Provider>
  );
}
