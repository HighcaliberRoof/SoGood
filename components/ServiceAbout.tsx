'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import QuoteButton from './QuoteButton';
import LogoMarquee from './LogoMarquee';

interface ServiceAboutProps {
  title: string;
  paragraphs: string[];
  image: string;
  phone: string;
  features?: string[];
  imagePosition?: string;
  partnerLogo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export default function ServiceAbout({
  title,
  paragraphs,
  image,
  phone,
  features,
  imagePosition,
  partnerLogo,
}: ServiceAboutProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-12 sm:py-16 lg:py-20 bg-white pb-24 sm:pb-32 lg:pb-40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-8 sm:gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="text-center lg:text-left mb-6">
              <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                {title}
              </h2>
              {paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-gray-600 text-[16px] sm:text-lg leading-relaxed mb-4 sm:mb-6"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            {features && features.length > 0 && (
              <div className="space-y-4 mb-6">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
                    className="flex items-start gap-4"
                  >
                    {/* Checkmark Icon */}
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
                    {/* Feature Text */}
                    <p className="text-gray-700 text-base sm:text-lg leading-relaxed flex-1">
                      {feature}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href={`tel:${phone}`}
                className="w-full sm:w-[240px] flex items-center justify-center bg-[#46EA00] text-white py-3.5 rounded-[12px] font-bold text-base uppercase hover:bg-[#3BC700] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                CALL US: {phone}
              </a>
              <QuoteButton
                className="w-full sm:w-[240px] text-center bg-white text-[#46EA00] border-2 border-[#46EA00] py-3.5 rounded-[12px] font-bold text-base uppercase hover:bg-[#46EA00] hover:text-white transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="h-full"
          >
            <div className="relative w-full h-full min-h-[300px] sm:min-h-[400px] rounded-lg overflow-hidden sm:shadow-2xl">
              <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                style={imagePosition ? { objectPosition: imagePosition } : undefined}
              />
              {partnerLogo && (
                <div className="absolute bottom-4 left-4 bg-white rounded-lg px-3 py-2 shadow-lg">
                  <Image
                    src={partnerLogo.src}
                    alt={partnerLogo.alt}
                    width={partnerLogo.width}
                    height={partnerLogo.height}
                    className="h-16 w-auto object-contain"
                  />
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <LogoMarquee variant="static" />

      {/* Bottom Wave Divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block w-full h-16"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L600 0L1200 120L1200 120L0 120Z"
            className="fill-gray-50"
          />
        </svg>
      </div>
    </section>
  );
}
