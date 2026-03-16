'use client';

import { useState, useEffect, useCallback } from 'react';
import QuoteModal from './QuoteModal';

export function openQuoteModal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('openQuoteModal'));
  }
}

export default function QuoteModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('openQuoteModal', handleOpen);
    return () => window.removeEventListener('openQuoteModal', handleOpen);
  }, []);

  const handleClose = useCallback(() => setIsOpen(false), []);

  return (
    <>
      {children}
      <QuoteModal isOpen={isOpen} onClose={handleClose} />
    </>
  );
}
