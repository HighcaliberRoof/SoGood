'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import QuoteButton from './QuoteButton';

interface CarouselCard {
  title: string;
  subtitle: string;
  image: string;
  buttonText: string;
  buttonLink: string;
}

interface ServicesCarouselProps {
  title: string;
  cards: CarouselCard[];
  phone: string;
}

export default function ServicesCarousel({ title, cards, phone }: ServicesCarouselProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="pt-6 pb-1 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
      {/* Title Container - Full Width */}
      <div className="relative bg-[#46EA00] py-6 px-4 mb-1 sm:mb-12">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-[26px] sm:text-4xl lg:text-5xl font-bold text-white text-center relative z-10"
        >
          {title}
        </motion.h2>
      </div>

      {/* White Background Container for Services */}
      <div className="w-full px-4 relative z-10">
        <div className="relative bg-white pt-12 pb-6 px-4">
          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-5">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                className="bg-white rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:scale-105"
              >
                {/* Card Image */}
                <div className="relative h-80 sm:h-96">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 480px"
                    className="object-cover"
                    style={card.title === 'Roof Repair' ? { objectPosition: 'right center' } : undefined}
                  />
                  <div className="absolute inset-0 bg-[#1A1A1A]/60"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

                  {/* Card Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white flex flex-col">
                    <h3 className="text-2xl font-bold mb-0 min-h-[3.5rem]">
                      {card.title.split('\n').map((line, i) => (
                        <span key={i}>{i > 0 && <br />}{line}</span>
                      ))}
                    </h3>
                    <p className="text-sm mb-4 opacity-90 min-h-[3.75rem] line-clamp-3">{card.subtitle}</p>
                    <Link
                      href={card.buttonLink}
                      className="inline-block border-2 border-white text-white px-6 py-2 rounded-[12px] font-semibold hover:bg-white hover:text-[#46EA00] transition-all self-start"
                    >
                      {card.buttonText}
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10"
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
      </div>
    </section>
  );
}
