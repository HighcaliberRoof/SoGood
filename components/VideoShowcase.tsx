'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import Image from 'next/image';

interface VideoShowcaseProps {
  title: string;
  description: string;
  videoUrl: string;
  thumbnailImage: string;
}

export default function VideoShowcase({
  title,
  description,
  videoUrl,
  thumbnailImage,
}: VideoShowcaseProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = () => {
    setIsPlaying(true);
  };

  return (
    <section ref={ref} className="relative min-h-[400px] lg:h-[500px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={thumbnailImage}
          alt="Roofing project showcase"
          fill
          sizes="100vw"
          className="object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 py-12 lg:py-0 flex items-center justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
          {/* Left Side - Play Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex justify-center items-center order-first"
          >
            {!isPlaying ? (
              <button
                onClick={handlePlayClick}
                className="group relative w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300"
                aria-label="Play video"
              >
                {/* Play icon */}
                <svg
                  className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-[#46EA00] ml-1 sm:ml-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>

                {/* Pulse animation */}
                <span className="absolute inset-0 rounded-full bg-white animate-ping opacity-20"></span>
              </button>
            ) : (
              <div className="w-full max-w-2xl aspect-video">
                <iframe
                  src={videoUrl}
                  className="w-full h-full rounded-lg shadow-2xl"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            )}
          </motion.div>

          {/* Right Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-white"
          >
            <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              {title}
            </h2>
            <p className="text-[16px] sm:text-lg leading-relaxed opacity-90">
              {description}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
