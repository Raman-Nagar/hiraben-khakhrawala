'use client';

import React from 'react';
import { MessageSquareText } from 'lucide-react';
import { ProductItem } from '@/config/products';
import { useEnquiry } from './EnquiryContext';

export function HomeEnquiryTrigger({
  product,
  label = 'Enquire Now',
  className = '',
}: {
  product?: ProductItem;
  label?: string;
  className?: string;
}) {
  const { openEnquiry } = useEnquiry();

  return (
    <button
      type="button"
      onClick={() => openEnquiry({ product })}
      className={className}
    >
      <MessageSquareText className="h-4 w-4" aria-hidden="true" />
      {label}
    </button>
  );
}
