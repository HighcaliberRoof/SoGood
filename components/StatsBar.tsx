'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

interface Stat {
  number: string;
  label: string;
}

interface StatsBarProps {
  stats: Stat[];
  backgroundImage: string;
  compactMobile?: boolean;
}

export default function StatsBar({ stats, backgroundImage, compactMobile }: StatsBarProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className={`relative overflow-hidden ${compactMobile ? 'py-8 sm:py-12 lg:py-16' : 'py-10 sm:py-12 lg:py-16'}`}>
      {/* Background Image with Dark Overlay - Parallax */}
      <div
        className="absolute inset-0 bg-cover"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundPosition: 'center 30%',
          backgroundAttachment: 'fixed',
          backgroundSize: 'cover',
        }}
      >
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Stats Content */}
      <div className="relative z-10 max-w-screen-2xl mx-auto px-4">
        <div className={`grid grid-cols-3 max-w-4xl mx-auto ${compactMobile ? 'gap-4 sm:gap-8' : 'gap-8'}`}>
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
              className="text-center"
            >
              <div className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2">
                {stat.number}
              </div>
              <div className="text-white text-sm sm:text-base md:text-lg font-light">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
