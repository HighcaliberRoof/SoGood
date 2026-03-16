'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import QuoteButton from './QuoteButton';

interface ProjectCard {
  location: string;
  title: string;
  image: string;
  link: string;
}

interface LatestProjectsProps {
  eyebrow: string;
  title: string;
  description: string;
  projects: ProjectCard[];
  phone: string;
}

export default function LatestProjects({
  eyebrow,
  title,
  description,
  projects,
  phone,
}: LatestProjectsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
        {/* Text Content - Top */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-12"
        >
          <p className="text-[#46EA00] font-semibold text-sm uppercase tracking-wider mb-4">
            {eyebrow}
          </p>
          <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {title}
          </h2>
          <p className="text-gray-600 text-base leading-relaxed max-w-3xl mx-auto">
            {description}
          </p>
        </motion.div>

        {/* Project Cards - Full Width */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
              className="relative h-72 sm:h-80 md:h-96 rounded overflow-hidden shadow-lg group"
            >
              {/* Project Image */}
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />

            </motion.div>
          ))}
        </div>

        {/* Buttons Below Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12 px-4 sm:px-0"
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
