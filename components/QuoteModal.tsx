'use client';

import { useEffect, useState } from 'react';
import ContactForm from '@/app/contact/ContactForm';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      // Only allow Escape to close if not yet submitted
      if (e.key === 'Escape' && !submitted) onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose, submitted]);

  // Reset submitted state when modal is reopened
  useEffect(() => {
    if (!isOpen) setSubmitted(false);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      {/* Backdrop — disabled after submission so user must click X */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={submitted ? undefined : onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-[12px] shadow-2xl">

        {submitted ? (
          /* ── Success Screen ── */
          <div className="flex flex-col items-center justify-center px-6 py-12 sm:px-10 sm:py-16 text-center">
            {/* Green checkmark */}
            <div className="w-20 h-20 rounded-full bg-[#46EA00] flex items-center justify-center mb-6 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Request Sent!
            </h2>
            <p className="text-gray-600 text-base sm:text-lg mb-8">
              Thank you for reaching out! Someone from our team will be reaching out shortly.
            </p>
            <button
              onClick={onClose}
              className="bg-[#46EA00] hover:bg-[#3BC700] text-white font-bold px-10 py-3.5 rounded-[12px] text-base uppercase transition-all shadow-lg hover:shadow-xl"
            >
              Close
            </button>
          </div>
        ) : (
          /* ── Form Screen ── */
          <>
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
              <ContactForm onSuccess={() => setSubmitted(true)} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
