'use client';

import Hero from '@/components/Hero';
import QuoteButton from '@/components/QuoteButton';
import WhyChooseUs from '@/components/WhyChooseUs';
import StatsBar from '@/components/StatsBar';
import FinalCTA from '@/components/FinalCTA';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { SiteData } from '@/types/site-data';

interface AboutPageClientProps {
  data: SiteData;
}

export default function AboutPageClient({ data }: AboutPageClientProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <main>
      {/* Hero Section */}
      <Hero
        title={data.aboutPage.hero.title}
        subtitle={data.aboutPage.hero.subtitle}
        backgroundImage={data.aboutPage.hero.backgroundImage}
        phone={data.companyInfo.companyPhone}
        quoteLink="/contact"
        backgroundPosition="center top 30%"
        height="small"
      />

      {/* Company Story Section - Create custom component without stats */}
      <section ref={ref} className="py-10 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-stretch">
            {/* Left Side - Image with Testimonial */}
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative flex justify-center lg:justify-start"
            >
              <div className="relative flex-1 w-full aspect-square lg:aspect-auto lg:min-h-[500px] rounded-lg overflow-hidden shadow-2xl border-2 border-[#46EA00]">
                <Image
                  src={data.aboutPage.story.image}
                  alt="Our Story"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Google Review Card */}
              {false && data.about.testimonial.text && (
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                  className="absolute -bottom-8 left-8 right-8 bg-white p-6 rounded-lg shadow-xl"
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
                              i < data.about.testimonial.rating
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
                  <p className="text-gray-700 text-sm mb-3 leading-relaxed">{data.about.testimonial.text}</p>
                  {/* Author Info */}
                  <div className="pt-3 border-t border-gray-100">
                    <p className="font-semibold text-gray-900 text-sm">{data.about.testimonial.author}</p>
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
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-[#46EA00] font-semibold text-sm uppercase tracking-wider mb-4"
              >
                {data.aboutPage.story.eyebrow}
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-[26px] sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight"
              >
                {data.aboutPage.story.title}
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-gray-600 text-[16px] sm:text-lg mb-6 leading-relaxed"
              >
                <p>{data.aboutPage.story.description}</p>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start w-full sm:w-auto"
              >
                <a
                  href={`tel:${data.companyInfo.companyPhone}`}
                  className="w-full sm:w-[240px] flex items-center justify-center bg-[#46EA00] text-white py-3.5 rounded-[12px] font-bold text-base uppercase hover:bg-[#3BC700] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  CALL US: {data.companyInfo.companyPhone}
                </a>
                <QuoteButton
                  className="w-full sm:w-[240px] flex items-center justify-center bg-white text-[#46EA00] border-2 border-[#46EA00] py-3.5 rounded-[12px] font-bold text-base uppercase hover:bg-[#46EA00] hover:text-white transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <StatsBar
        stats={data.statsBar.stats}
        backgroundImage={data.statsBar.backgroundImage}
        compactMobile
      />

      {/* Why Choose Us */}
      <WhyChooseUs
        eyebrow={data.whyChoose.eyebrow}
        title={data.whyChoose.title}
        description={data.whyChoose.description}
        features={data.whyChoose.features}
        trustBadge={data.whyChoose.trustBadge}
        reviewCount={data.whyChoose.reviewCount}
        image="/images/high-caliber/about-why-choose-us.webp"
        phone={data.companyInfo.companyPhone}
        compactMobile
        hideReviewOverlay
        imagePosition="52% 50%"
      />

      {/* Final CTA */}
      <FinalCTA
        title={data.finalCTA.title}
        description={data.finalCTA.description}
        backgroundImage={data.finalCTA.backgroundImage}
        phone={data.companyInfo.companyPhone}
        compactMobile
      />
    </main>
  );
}

