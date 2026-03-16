'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';


interface ServiceLocationsProps {
  title: string;
  description: string;
  locations: string[];
  phone?: string;
}

export default function ServiceLocations({
  title,
  description,
  locations,
  phone = '(864) 256-1227',
}: ServiceLocationsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-12 sm:py-16 lg:py-20 overflow-hidden bg-[#46EA00]">
      {/* Map Background */}
      <div
        className="absolute inset-0 z-0 bg-no-repeat bg-center bg-cover opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'url(/images/high-caliber/service-area-map-sc-nc-ga-tn.webp)',
        }}
      />

      {/* Content */}
      <div className="max-w-screen-2xl mx-auto px-4 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-white text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              {title}
            </h2>
            <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-8">
              {description}
            </p>
            <a
              href={`tel:${phone}`}
              className="inline-flex items-center justify-center bg-white text-[#46EA00] px-8 py-4 rounded-[12px] font-bold text-lg sm:text-xl uppercase hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full sm:w-auto"
            >
              Call Us: {phone}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 sm:gap-x-8 gap-y-2 sm:gap-y-3 text-white text-sm sm:text-base mx-auto lg:mx-0"
          >
            {locations.map((location, index) => (
              <motion.div
                key={location}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.05, ease: 'easeOut' }}
                className="flex items-center gap-2"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span className="font-semibold">{location}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
