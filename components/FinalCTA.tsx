'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, FormEvent } from 'react';
import Link from 'next/link';
import QuoteButton from './QuoteButton';
import { useRecaptcha } from '@/components/RecaptchaProvider';
import { getStoredParams } from '@/lib/google-ads-tracking';

interface FinalCTAProps {
  title: string;
  description: string;
  backgroundImage: string;
  phone: string;
  compactMobile?: boolean;
}

export default function FinalCTA({
  title,
  description,
  backgroundImage,
  phone,
  compactMobile,
}: FinalCTAProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const { getToken } = useRecaptcha();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const formData = new FormData(e.currentTarget);
    const recaptchaToken = await getToken('contact');
    const googleAds = getStoredParams();
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      address: formData.get('address') || '',
      message: formData.get('questions') || '',
      recaptchaToken: recaptchaToken || undefined,
      ...(googleAds && { googleAds }),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (response.ok) {
        setSubmitStatus('success');
        setErrorMessage('');
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        setSubmitStatus('error');
        setErrorMessage(responseData.error || responseData.details || `Server error: ${response.status}`);
        console.error('Form submission error:', responseData);
      }
    } catch (error: any) {
      setSubmitStatus('error');
      setErrorMessage(error?.message || 'Network error. Please check your connection and try again.');
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section ref={ref} className={`relative overflow-hidden ${compactMobile ? 'py-10 sm:py-16 lg:py-24' : 'py-12 sm:py-16 lg:py-24'}`}>
      {/* Background Image with Dark Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      >
        <div className="absolute inset-0 bg-[#1A1A1A]/75" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className={`grid grid-cols-1 lg:grid-cols-2 items-center ${compactMobile ? 'gap-8 sm:gap-12' : 'gap-12'}`}>
          {/* Left Column - Text Content */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="text-[26px] sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
            >
              {title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
              className="text-white text-base md:text-lg mb-10 leading-relaxed"
            >
              {description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start w-full sm:w-auto"
            >
              <a
                href={`tel:${phone}`}
                className="w-full sm:w-[240px] flex items-center justify-center bg-[#46EA00] text-white py-3.5 rounded-[12px] font-bold text-base uppercase hover:bg-[#3BC700] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                CALL US: {phone}
              </a>
              <QuoteButton
                className="w-full sm:w-[240px] flex items-center justify-center bg-white text-[#46EA00] border-2 border-[#46EA00] py-3.5 rounded-[12px] font-bold text-base uppercase hover:bg-[#46EA00] hover:text-white transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              />
            </motion.div>
          </div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="bg-white rounded-[12px] shadow-2xl p-5 sm:p-8"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 text-center uppercase tracking-tight">
              GET YOUR FREE ESTIMATE
            </h3>
            <p className="text-gray-600 text-center mb-6 sm:mb-8 text-sm sm:text-base">
              Fill out the below form and we'll respond back to you shortly.
            </p>

            {submitStatus === 'success' ? (
              <div className="text-center py-8">
                <div className="text-[#46EA00] text-5xl mb-4">✓</div>
                <p className="text-gray-900 font-bold text-xl mb-2">Thank You!</p>
                <p className="text-gray-600 text-base">Someone from our team will be reaching out to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-[12px] shadow-sm focus:ring-2 focus:ring-[#46EA00] outline-none transition-all text-gray-800 placeholder:text-gray-500"
                    placeholder="Name"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-[12px] shadow-sm focus:ring-2 focus:ring-[#46EA00] outline-none transition-all text-gray-800 placeholder:text-gray-500"
                    placeholder="Email Address"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-[12px] shadow-sm focus:ring-2 focus:ring-[#46EA00] outline-none transition-all text-gray-800 placeholder:text-gray-500"
                    placeholder="Phone Number"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-[12px] shadow-sm focus:ring-2 focus:ring-[#46EA00] outline-none transition-all text-gray-800 placeholder:text-gray-500"
                    placeholder="Address"
                  />
                </div>
                <div>
                  <textarea
                    id="questions"
                    name="questions"
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-[12px] shadow-sm focus:ring-2 focus:ring-[#46EA00] outline-none transition-all resize-none text-gray-800 placeholder:text-gray-500"
                    placeholder="Your Questions (Optional)"
                  ></textarea>
                </div>
                {submitStatus === 'error' && (
                  <p className="text-red-600 text-sm text-center">
                    {errorMessage || 'Something went wrong. Please try again or call us.'}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#46EA00] hover:bg-[#3BC700] text-white px-8 py-4 rounded-[12px] font-bold text-base uppercase transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'SUBMITTING...' : 'GET MY FREE ESTIMATE'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
