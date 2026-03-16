'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import QuoteButton from './QuoteButton';

interface ProcessStep {
  title: string;
  description: string;
}

interface ServiceProcessProps {
  title: string;
  description: string;
  steps: ProcessStep[];
  phone: string;
}

export default function ServiceProcess({
  title,
  description,
  steps,
  phone,
}: ServiceProcessProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {title}
          </h2>
          <p className="text-gray-600 text-[16px] sm:text-lg leading-relaxed mb-6 sm:mb-8 px-4">
            {description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className={`grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-6 xl:gap-8 mb-8 sm:mb-12 ${steps.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
              className="bg-white/95 backdrop-blur-sm rounded-lg p-5 sm:p-6 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 h-full flex flex-col"
            >
              {/* Step Number */}
              <div className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#46EA00] text-white font-bold text-xl sm:text-2xl mb-4 mx-auto">
                {index + 1}
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-gray-900 mb-2 text-center whitespace-nowrap">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-center flex-grow">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row justify-center gap-4"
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
