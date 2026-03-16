'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import QuoteButton from './QuoteButton';

interface Testimonial {
  text: string;
  rating: number;
  customerName: string;
  location: string;
  date?: string;
}

interface GoogleTestimonialsProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  testimonials: Testimonial[];
  phone: string;
  quoteLink: string;
}

export default function GoogleTestimonials({
  eyebrow,
  title,
  subtitle,
  testimonials,
  phone,
  quoteLink,
}: GoogleTestimonialsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  // Update items per view based on screen size
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerView(3);
      } else if (window.innerWidth >= 768) {
        setItemsPerView(2);
      } else {
        setItemsPerView(1);
      }
    };

    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - itemsPerView);

  const goToSlide = (index: number) => {
    const newMaxIndex = Math.max(0, testimonials.length - itemsPerView);
    setCurrentIndex(Math.max(0, Math.min(index, newMaxIndex)));
  };

  const nextSlide = () => {
    const newMaxIndex = Math.max(0, testimonials.length - itemsPerView);
    setCurrentIndex((prev) => (prev >= newMaxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    const newMaxIndex = Math.max(0, testimonials.length - itemsPerView);
    setCurrentIndex((prev) => (prev <= 0 ? newMaxIndex : prev - 1));
  };

  // Auto-advance carousel
  useEffect(() => {
    if (testimonials.length <= itemsPerView) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const newMaxIndex = Math.max(0, testimonials.length - itemsPerView);
        return prev >= newMaxIndex ? 0 : prev + 1;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, itemsPerView, testimonials.length]);

  return (
    <section ref={ref} className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-[90rem] mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          {eyebrow && (
            <p className="text-[#46EA00] font-semibold text-sm uppercase tracking-wider mb-4">
              {eyebrow}
            </p>
          )}
          <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-gray-600 text-[16px] sm:text-lg max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {/* Testimonials Carousel */}
        <div className="relative px-12 lg:px-20">
          {/* Carousel Container */}
          <div className="overflow-hidden pl-1">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(calc(-${currentIndex} * ((100% - ${(itemsPerView - 1) * 1.5}rem) / ${itemsPerView} + 1.5rem)))`,
              }}
            >
              {testimonials.map((testimonial, index) => {
                const gapCount = itemsPerView - 1;
                const totalGapWidth = gapCount * 1.5; // 1.5rem per gap
                const cardWidth = `calc((100% - ${totalGapWidth}rem) / ${itemsPerView})`;
                return (
                  <div
                    key={index}
                    className="flex-shrink-0"
                    style={{ 
                      width: cardWidth,
                      marginRight: index < testimonials.length - 1 ? '1.5rem' : '0',
                    }}
                  >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow h-full"
                  >
              {/* Google Logo and Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex-shrink-0">
                  {/* Google Logo SVG */}
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${
                          i < testimonial.rating
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300 fill-current'
                        }`}
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500">Google Review</p>
                </div>
              </div>

              {/* Review Text */}
              <p className="text-gray-700 text-sm leading-relaxed mb-4 line-clamp-4">
                {testimonial.text}
              </p>

              {/* Author Info */}
              <div className="pt-4 border-t border-gray-100">
                <p className="font-semibold text-gray-900 text-sm">
                  {testimonial.customerName}
                </p>
              </div>
                  </motion.div>
                </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Buttons */}
          {testimonials.length > itemsPerView && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 bg-white border border-gray-300 rounded-full p-2 shadow-lg hover:bg-gray-50 transition-all z-10"
                aria-label="Previous testimonials"
              >
                <svg
                  className="w-6 h-6 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 bg-white border border-gray-300 rounded-full p-2 shadow-lg hover:bg-gray-50 transition-all z-10"
                aria-label="Next testimonials"
              >
                <svg
                  className="w-6 h-6 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </>
          )}

          {/* Dots Indicator */}
          {testimonials.length > itemsPerView && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: Math.max(0, testimonials.length - itemsPerView) + 1 }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-[#46EA00] w-8'
                      : 'bg-gray-300 w-2 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12"
        >
          <a
            href={`tel:${phone}`}
            className="w-full sm:w-[240px] bg-[#46EA00] text-white py-3.5 rounded-[12px] font-bold hover:bg-[#3BC700] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2 text-base uppercase"
          >
            CALL US: {phone}
          </a>
          {quoteLink.startsWith('#') ? (
            <a
              href={quoteLink}
              className="w-full sm:w-[240px] bg-white text-[#46EA00] border-2 border-[#46EA00] py-3.5 rounded-[12px] font-bold hover:bg-[#46EA00] hover:text-white transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2 text-base uppercase"
            >
              GET A FREE QUOTE
            </a>
          ) : (
            <QuoteButton
              className="w-full sm:w-[240px] bg-white text-[#46EA00] border-2 border-[#46EA00] py-3.5 rounded-[12px] font-bold hover:bg-[#46EA00] hover:text-white transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2 text-base uppercase"
            />
          )}
        </motion.div>
      </div>
    </section>
  );
}

