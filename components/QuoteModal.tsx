'use client';

import { useEffect } from 'react';
import ContactForm from '@/app/contact/ContactForm';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      {/* Modal */}
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-[12px] shadow-2xl">
        <div className="sticky top-0 relative flex items-center justify-center pt-6 px-4 pb-0 sm:pt-8 sm:px-6 sm:pb-1 bg-white rounded-t-[12px] z-10">
          <h2 id="quote-modal-title" className="text-2xl sm:text-3xl font-bold text-gray-900 uppercase tracking-tight text-center">
            Get Your Free Estimate
          </h2>
          <button
            onClick={onClose}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Close modal"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="pt-1 px-4 pb-4 sm:pt-1 sm:px-6 sm:pb-6">
          <p className="text-gray-600 text-center mb-6 sm:mb-8 text-sm sm:text-base">
            Fill out the form below and we&apos;ll respond within 24 hours.
          </p>
          <ContactForm onSuccess={onClose} />
        </div>
      </div>
    </div>
  );
}
