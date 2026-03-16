'use client';

import { motion, useMotionValue, useTransform, animate, useSpring } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import QuoteButton from './QuoteButton';

interface AboutSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  serviceAreas: string[];
  stats: {
    number: string;
    label: string;
  }[];
  testimonial: {
    text: string;
    author: string;
    source: string;
    rating: number;
  };
  image: string;
  phone: string;
}

// Counter component for animating numbers
function Counter({ value }: { value: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      // Extract numeric value from string (e.g., "10+" -> 10, "7.4K" -> 7400, "100%" -> 100)
      const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
      const multiplier = value.includes('K') ? 1000 : 1;
      const targetValue = numericValue * multiplier;

      let startTime: number;
      const duration = 2000; // 2 seconds

      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);

        // Easing function
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = easeOut * targetValue;

        setDisplayValue(current);

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    }
  }, [isInView, value]);

  // Format the display value
  const formatValue = (num: number) => {
    const roundedNum = Math.round(num);
    if (value.includes('K')) {
      return `${(roundedNum / 1000).toFixed(1)}K`;
    }
    if (value.includes('%')) {
      return `${roundedNum}%`;
    }
    if (value.includes('+')) {
      return `${roundedNum}+`;
    }
    return roundedNum.toString();
  };

  return (
    <span ref={ref}>
      {formatValue(displayValue)}
    </span>
  );
}

export default function AboutSection({
  eyebrow,
  title,
  description,
  serviceAreas,
  stats,
  testimonial,
  image,
  phone,
}: AboutSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="pt-12 pb-6 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image with Testimonial */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative flex justify-center lg:justify-start mb-12 lg:mb-0"
          >
            <div className="relative flex-1 min-h-[400px] sm:min-h-[500px] lg:min-h-[550px] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src={image}
                alt="Roofing work in progress"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Google Review Card - Removed as per user request */}
            {false && testimonial.text && (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                className="absolute -bottom-8 left-4 right-4 sm:left-8 sm:right-8 bg-white p-4 sm:p-6 rounded-lg shadow-xl"
              >
                {/* Google Logo and Rating */}
                <div className="flex items-center gap-3 mb-3">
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
                <p className="text-gray-700 text-sm mb-3 leading-relaxed">{testimonial.text}</p>
                {/* Author Info */}
                <div className="pt-3 border-t border-gray-100">
                  <p className="font-semibold text-gray-900 text-sm">{testimonial.author}</p>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <p className="text-[#46EA00] font-semibold text-sm uppercase tracking-wider mb-4">
              {eyebrow}
            </p>
            <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {title}
            </h2>
            <p className="text-gray-600 text-[16px] sm:text-lg mb-6 leading-relaxed">
              {description}
            </p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="grid grid-cols-3 gap-8 sm:gap-12 lg:gap-16 mb-10 w-full max-w-2xl mx-auto lg:mx-0"
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl sm:text-4xl md:text-5xl font-bold text-[#46EA00] mb-2">
                    {stat.number === '24/7' ? stat.number : <Counter value={stat.number} />}
                  </div>
                  <div className="text-gray-600 text-xs sm:text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
              className="flex flex-col sm:flex-row gap-6 sm:gap-8 justify-center lg:justify-start w-full sm:w-auto"
            >
              <a
                href={`tel:${phone}`}
                className="w-full sm:w-[240px] flex items-center justify-center bg-[#46EA00] text-white py-3.5 rounded-[12px] font-bold text-base uppercase hover:bg-[#3BC700] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                CALL US: {phone}
              </a>
              <QuoteButton
                className="w-full sm:w-[240px] text-center bg-white text-[#46EA00] border-2 border-[#46EA00] py-3.5 rounded-[12px] font-bold text-base uppercase hover:bg-[#46EA00] hover:text-white transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
