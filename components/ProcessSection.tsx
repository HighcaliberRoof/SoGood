'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface ProcessStep {
  title: string;
  description: string;
  icon: string;
}

interface ProcessSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  steps: ProcessStep[];
  backgroundImage: string;
}

export default function ProcessSection({
  eyebrow,
  title,
  description,
  steps,
  backgroundImage,
}: ProcessSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-16 sm:py-20 lg:py-24 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#1A1A1A]/75"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <p className="text-[#46EA00] font-semibold text-sm uppercase tracking-wider mb-4">
            {eyebrow}
          </p>
          <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight px-4">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-white/90 max-w-3xl mx-auto leading-relaxed px-4">
            {description}
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-6 xl:gap-8 px-4 sm:px-0 ${steps.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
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
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 text-center">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-center flex-grow">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

