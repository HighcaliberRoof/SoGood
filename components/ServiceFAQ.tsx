'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

interface FAQItem {
  id?: string;
  question: string;
  answer: string;
  linkHref?: string;
  linkLabel?: string;
}

interface ServiceFAQProps {
  title: string;
  description: string;
  faqs: FAQItem[];
}

export default function ServiceFAQ({
  title,
  description,
  faqs,
}: ServiceFAQProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');

    if (!hash) {
      return;
    }

    const faqIndex = faqs.findIndex((faq) => faq.id === hash);

    if (faqIndex !== -1) {
      setOpenIndex(faqIndex);
    }
  }, [faqs]);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={ref} className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
            {title}
          </h2>
          <p className="text-gray-600 text-[16px] sm:text-lg px-4">
            {description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.id ?? index}
              id={faq.id}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.05, ease: 'easeOut' }}
              className="scroll-mt-28"
            >
              <div
              className={`bg-white rounded-xl border border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.08)] overflow-hidden transition-all duration-300 ${
                openIndex === index ? 'shadow-[0_8px_30px_rgba(0,0,0,0.12)]' : 'hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:-translate-y-0.5'
              }`}
              >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-4 sm:p-6 text-left bg-white hover:bg-gray-50/50 transition-colors"
              >
                <span className="text-base sm:text-lg font-semibold text-gray-900 pr-3 sm:pr-4">
                  {faq.question}
                </span>
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 bg-[#46EA00] text-white">
                  <svg
                    className={`w-4 h-4 sm:w-5 sm:h-5 transform transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              {openIndex === index && (
                <div className="px-4 sm:px-6 pb-4 sm:pb-6 bg-gray-50/50 border-t border-gray-100">
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed pt-4">
                    {faq.answer}
                  </p>
                  {faq.linkHref && faq.linkLabel && (
                    <Link
                      href={faq.linkHref}
                      className="inline-flex items-center gap-2 mt-4 text-sm font-bold uppercase tracking-[0.08em] text-[#46EA00] hover:text-[#3BC700] transition-colors"
                    >
                      {faq.linkLabel}
                      <span aria-hidden>→</span>
                    </Link>
                  )}
                </div>
              )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
