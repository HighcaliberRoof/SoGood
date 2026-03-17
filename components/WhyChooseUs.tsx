'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import QuoteButton from './QuoteButton';

interface FeatureCard {
  title: string;
  description: string;
}

interface WhyChooseUsProps {
  eyebrow: string;
  title: string;
  description: string;
  features: FeatureCard[];
  trustBadge: {
    title: string;
    description: string;
  };
  image: string;
  video?: string;
  phone: string;
  compactMobile?: boolean;
  reviewCount?: string;
  hideReviewOverlay?: boolean;
  imagePosition?: string;
}

export default function WhyChooseUs({
  eyebrow,
  title,
  description,
  features,
  trustBadge,
  image,
  video,
  phone,
  compactMobile,
  reviewCount,
  hideReviewOverlay,
  imagePosition,
}: WhyChooseUsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className={`bg-white ${compactMobile ? 'py-10 sm:py-16 lg:py-20' : 'py-12 sm:py-16 lg:py-20'}`}>
      <div className="max-w-7xl mx-auto px-4">
          <div className={`grid grid-cols-1 lg:grid-cols-2 items-stretch ${compactMobile ? 'gap-8 sm:gap-10 lg:gap-12' : 'gap-12'}`}>
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="text-center lg:text-left mb-8">
              <p className="text-[#46EA00] font-semibold text-sm uppercase tracking-wider mb-4">
                {eyebrow}
              </p>
              <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {title}
              </h2>
              <p className="text-gray-600 text-[16px] sm:text-lg leading-relaxed">
                {description}
              </p>
            </div>

            {/* Feature List with Checkboxes */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="space-y-6"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
                  className="flex items-start gap-4"
                >
                  {/* Checkbox Icon */}
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 rounded-full bg-[#46EA00] flex items-center justify-center shadow-md">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </motion.div>

          {/* Right Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative flex"
          >
            <div className="relative flex-1 min-h-[350px] sm:min-h-[450px] lg:min-h-[500px] rounded-lg overflow-hidden shadow-2xl">
              {video ? (
                <video
                  src={video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                  style={imagePosition ? { objectPosition: imagePosition } : undefined}
                />
              ) : (
                <Image
                  src={image}
                  alt="Roofing project"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  style={imagePosition ? { objectPosition: imagePosition } : undefined}
                />
              )}
            </div>

            {!hideReviewOverlay && (
              <>
                {/* Google Review Card — desktop only */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
                  className="hidden lg:block absolute bottom-4 left-4 max-w-[420px] bg-white rounded-xl shadow-xl p-4"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 font-medium">Google Review</span>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed mb-2">
                    &ldquo;Highly recommend this company. Fast and very responsive. We had multiple issues throughout our warehouse, they came out to take care of the problems in a timely manner with their coatings without going through a tear off and replacement.&rdquo;
                  </p>
                  <p className="text-gray-900 text-xs font-semibold">Cody Sellars</p>
                </motion.div>

                {/* Compact Google badge — mobile only */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
                  className="lg:hidden absolute bottom-4 left-4 bg-white rounded-xl shadow-xl px-4 py-3 flex items-center gap-3"
                >
                  <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="none">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  <div>
                    <div className="flex items-center gap-1 mb-0.5">
                      <span className="text-sm font-bold text-gray-900">5.0</span>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 leading-tight">Based on 40+ Google reviews</p>
                  </div>
                </motion.div>
              </>
            )}
          </motion.div>
        </div>

        {/* CTA Buttons - Centered */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center ${compactMobile ? 'mt-8 sm:mt-12' : 'mt-12'}`}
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
      </div>
    </section>
  );
}
