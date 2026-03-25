'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClockRotateLeft, faAward, faClipboardCheck, faShieldHalved } from '@fortawesome/free-solid-svg-icons';
import { useRecaptcha } from '@/components/RecaptchaProvider';
import { getStoredParams } from '@/lib/google-ads-tracking';

interface ServicePageHeroProps {
  title: string;
  description: string;
  mobileDescription?: string[];
  bullets: string[];
  backgroundImage: string;
  phone: string;
  backgroundPosition?: string;
  trustBadges?: Array<{
    icon?: string;
    text: string;
  }>;
  showFreeInspection?: boolean;
}

export default function ServicePageHero({
  title,
  description,
  mobileDescription,
  bullets,
  backgroundImage,
  phone,
  backgroundPosition = 'center',
  trustBadges,
  showFreeInspection = false,
}: ServicePageHeroProps) {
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
      message: formData.get('message') || '',
      serviceType: title,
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

  // Form component to reuse
  const FormContent = ({ className = '' }: { className?: string }) => (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
      transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
      className={`bg-white rounded-[12px] shadow-2xl p-5 sm:p-8 border-2 border-[#46EA00] ${className}`}
    >
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 text-center uppercase tracking-tight">
        GET YOUR FREE ESTIMATE
      </h2>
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
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="w-full px-4 py-3 bg-gray-100 border-0 rounded-[12px] shadow-sm focus:ring-2 focus:ring-[#46EA00] outline-none transition-all text-gray-800 placeholder:text-gray-500"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 bg-gray-100 border-0 rounded-[12px] shadow-sm focus:ring-2 focus:ring-[#46EA00] outline-none transition-all text-gray-800 placeholder:text-gray-500"
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            className="w-full px-4 py-3 bg-gray-100 border-0 rounded-[12px] shadow-sm focus:ring-2 focus:ring-[#46EA00] outline-none transition-all text-gray-800 placeholder:text-gray-500"
            required
          />
          <input
            type="text"
            name="address"
            placeholder="Address (Optional)"
            className="w-full px-4 py-3 bg-gray-100 border-0 rounded-[12px] shadow-sm focus:ring-2 focus:ring-[#46EA00] outline-none transition-all text-gray-800 placeholder:text-gray-500"
          />
          <textarea
            name="message"
            placeholder="Your Questions (Optional)"
            rows={3}
            className="w-full px-4 py-3 bg-gray-100 border-0 rounded-[12px] shadow-sm focus:ring-2 focus:ring-[#46EA00] outline-none transition-all resize-none text-gray-800 placeholder:text-gray-500"
          />
          {submitStatus === 'error' && (
            <p className="text-red-600 text-sm text-center">
              {errorMessage || 'Something went wrong. Please try again or call us.'}
            </p>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#46EA00] hover:bg-[#3BC700] text-white py-4 rounded-[12px] font-bold text-base uppercase transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'SUBMITTING...' : 'GET MY FREE ESTIMATE'}
          </button>
        </form>
      )}
    </motion.div>
  );

  return (
    <>
      <section ref={ref} className="relative overflow-hidden flex items-center min-h-[350px] md:min-h-[400px] lg:min-h-0 pt-20 md:pt-24 lg:pt-20 pb-12 md:pb-16">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundPosition: backgroundPosition,
          }}
        >
          <div className="absolute inset-0 bg-[#1A1A1A]/75" />
        </div>

        <div className="max-w-[1400px] mx-auto px-4 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-12 items-center">
            {/* Left Content - Mobile: centered like Hero, Desktop: left-aligned */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="text-white text-center lg:text-left flex flex-col items-center lg:items-start w-full max-w-6xl mx-auto lg:max-w-none lg:mx-0"
            >
              <h1 className="text-[28px] sm:text-[38px] md:text-4xl lg:text-5xl font-bold mb-4 leading-tight max-w-3xl">
                {title}
              </h1>
              {mobileDescription ? (
                <p className="lg:hidden text-white/90 text-base mb-4 sm:mb-8 max-w-3xl mx-auto">
                  {mobileDescription.join(' ')}
                </p>
              ) : (
                <p className="lg:hidden text-white/90 text-base mb-4 sm:mb-8 max-w-3xl mx-auto">
                  {description}
                </p>
              )}
              <p className="hidden lg:block text-white/90 text-base sm:text-lg lg:text-[20px] leading-relaxed mb-4 sm:mb-6 max-w-xl mx-auto lg:mx-0">
                {description}
              </p>

              {/* Credibility Badges (USPs) - above CTAs on mobile, desktop order differs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
                className="flex lg:hidden flex-col items-center gap-2 sm:gap-3 px-4 pb-7 sm:pb-8"
              >
                <div className="flex items-center gap-2 sm:gap-3 text-white flex-shrink-0">
                  <FontAwesomeIcon icon={faClockRotateLeft} className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0" />
                  <span className="text-base sm:text-lg font-medium whitespace-nowrap">Available 7 Days a Week</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 text-white flex-shrink-0">
                  <FontAwesomeIcon icon={faAward} className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0" />
                  <span className="text-base sm:text-lg font-medium whitespace-nowrap">Exceptional Quality</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 text-white flex-shrink-0">
                  <FontAwesomeIcon icon={faShieldHalved} className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0" />
                  <span className="text-base sm:text-lg font-medium whitespace-nowrap">Licensed & Insured</span>
                </div>
                {showFreeInspection && (
                  <div className="flex items-center gap-2 sm:gap-3 text-white flex-shrink-0">
                    <FontAwesomeIcon icon={faClipboardCheck} className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0" />
                    <span className="text-sm sm:text-base font-medium whitespace-nowrap">Free Roof Inspection</span>
                  </div>
                )}
              </motion.div>

              {/* Bullets - Desktop only, show on lg */}
              <div className="hidden lg:flex justify-center lg:justify-start mb-6 sm:mb-8">
                <ul className="space-y-2 max-w-xl mx-auto lg:mx-0">
                  {bullets.map((bullet, index) => (
                    <li key={index} className="flex items-start gap-3 text-white/90 text-sm sm:text-[18px] leading-snug justify-start">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#46EA00] flex items-center justify-center mt-[2px]">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-left">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Buttons - Mobile: match Hero (Call + Quote), Desktop: hidden (Call button below) */}
              <div className="flex lg:hidden flex-col sm:flex-row gap-4 justify-center items-center w-full px-4 sm:px-0 mb-4 sm:mb-8">
                <a
                  href={`tel:${phone}`}
                  className="w-full sm:w-[240px] flex items-center justify-center gap-2 bg-[#46EA00] text-white py-3.5 rounded-[12px] font-bold hover:bg-[#3BC700] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-base uppercase"
                >
                  <svg className="w-5 h-5 lg:hidden" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  CALL US: {phone}
                </a>
                <Link
                  href="/contact"
                  className="w-full sm:w-[240px] flex items-center justify-center bg-white text-[#46EA00] border-2 border-[#46EA00] py-3.5 rounded-[12px] font-bold hover:bg-[#46EA00] hover:text-white transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-base uppercase"
                >
                  GET A FREE ESTIMATE
                </Link>
              </div>

              {/* Credibility Badges - Desktop only (mobile USPs are above CTAs) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
                className="hidden lg:flex flex-wrap justify-start items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5 mb-4"
              >
                <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 text-white flex-shrink-0">
                  <FontAwesomeIcon icon={faClockRotateLeft} className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0" />
                  <span className="text-sm sm:text-base font-medium whitespace-nowrap">Available 7 Days a Week</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 text-white flex-shrink-0">
                  <FontAwesomeIcon icon={faAward} className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0" />
                  <span className="text-sm sm:text-base font-medium whitespace-nowrap">Exceptional Quality</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 text-white flex-shrink-0">
                  <FontAwesomeIcon icon={faShieldHalved} className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0" />
                  <span className="text-sm sm:text-base font-medium whitespace-nowrap">Licensed & Insured</span>
                </div>
                {showFreeInspection && (
                  <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 text-white flex-shrink-0">
                    <FontAwesomeIcon icon={faClipboardCheck} className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0" />
                    <span className="text-sm sm:text-base font-medium whitespace-nowrap">Free Roof Inspection</span>
                  </div>
                )}
              </motion.div>

              {/* Review Badges - mobile matches Hero spacing exactly */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
                className="w-full px-4 pb-4 lg:pb-0 lg:mb-6 flex justify-center lg:justify-start"
              >
                <div className="inline-flex flex-col items-stretch lg:items-stretch">
                  {/* Top Horizontal Line - spans badge width only */}
                  <div className="border-t border-white w-full"></div>
                  
                  <div className="flex flex-nowrap justify-center lg:justify-start items-center my-2 lg:my-1.5 gap-x-0 sm:gap-x-2 lg:gap-x-4">
                    {/* Google Reviews */}
                    <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-1.5 px-1 sm:px-4 lg:px-4">
                      <div className="w-8 h-8 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-12 lg:h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-7 lg:h-7" viewBox="0 0 24 24" fill="none">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                      </div>
                      <div className="flex flex-col justify-center">
                        <div className="flex justify-start items-center gap-1 lg:gap-0.5 -mb-0.5">
                          <div className="text-white text-[10px] sm:text-base lg:text-sm font-bold">5.0</div>
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <svg key={i} className="w-2 h-2 sm:w-3 sm:h-3 lg:w-3 lg:h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                        <div className="text-white text-[9px] sm:text-[11px] md:text-xs lg:text-[10px] text-left leading-tight">Google Reviews</div>
                      </div>
                    </div>

                    {/* Vertical Divider */}
                    <div className="block h-8 sm:h-14 md:h-16 lg:h-10 border-r border-white"></div>

                    {/* Facebook Reviews */}
                    <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-1.5 px-1 sm:px-4 lg:px-4">
                      <div className="w-8 h-8 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-12 lg:h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-7 lg:h-7" viewBox="0 0 24 24" fill="#1877F2">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                      </div>
                      <div className="flex flex-col justify-center">
                        <div className="flex justify-start items-center gap-1 lg:gap-0.5 -mb-0.5">
                          <div className="text-white text-[10px] sm:text-base lg:text-sm font-bold">5.0</div>
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <svg key={i} className="w-2 h-2 sm:w-3 sm:h-3 lg:w-3 lg:h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                        <div className="text-white text-[9px] sm:text-[11px] md:text-xs lg:text-[10px] text-left leading-tight">Facebook Reviews</div>
                      </div>
                    </div>

                    {/* Vertical Divider */}
                    <div className="block h-8 sm:h-14 md:h-16 lg:h-10 border-r border-white"></div>

                    {/* BBB Accredited */}
                    <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-1.5 px-1 sm:px-4 lg:px-4">
                      <div className="w-8 h-8 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-12 lg:h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                        <Image
                          src="/images/bbb-accredited-a-plus-rating.webp"
                          alt="BBB Accredited"
                          width={40}
                          height={40}
                          className="w-5 h-5 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-7 lg:h-7 object-contain"
                        />
                      </div>
                      <div className="flex flex-col justify-center">
                        <div className="text-white text-[10px] sm:text-base lg:text-sm font-bold text-left whitespace-nowrap">A+ Rating</div>
                        <div className="text-white text-[9px] sm:text-[11px] md:text-xs lg:text-[10px] text-left whitespace-nowrap leading-tight">BBB Accredited</div>
                      </div>
                    </div>

                  </div>

                  {/* Bottom Horizontal Line - spans badge width only */}
                  <div className="border-t border-white w-full mt-0"></div>
                </div>
              </motion.div>

              {/* Call Button - Desktop only (mobile has CTAs above) */}
              <a
                href={`tel:${phone}`}
                className="hidden lg:inline-flex items-center justify-center gap-2 sm:gap-3 bg-[#46EA00] hover:bg-[#3BC700] text-white px-10 py-4 rounded-[12px] font-bold text-base sm:text-lg transition-all shadow-lg hover:shadow-xl"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span style={{ margin: 0, padding: 0 }}>CALL US: {phone}</span>
              </a>
            </motion.div>

            {/* Right Form - Desktop Only */}
            <div className="hidden lg:block">
              <FormContent />
            </div>
          </div>
        </div>
      </section>

      {/* Form - Mobile Only (Outside Hero) */}
      <div className="lg:hidden pt-8 sm:pt-12 px-4 pb-8 sm:pb-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <FormContent />
        </div>
      </div>
    </>
  );
}
