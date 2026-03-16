'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Hero from '@/components/Hero';
import FinalCTA from '@/components/FinalCTA';
import { SiteData } from '@/types/site-data';

interface WorkPageClientProps {
  data: SiteData;
}

export default function WorkPageClient({ data }: WorkPageClientProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const projects = [
    { image: '/images/high-caliber/membrane-recovery-after.webp', title: 'Membrane Recovery' },
    { image: '/images/high-caliber/commercial-roofing-property.webp', title: 'Commercial Roofing' },
    { image: '/images/high-caliber/commercial-roof-project-10.webp', title: 'Commercial Roof Project' },
    { image: '/images/high-caliber/roof-coating-project-15.webp', title: 'Roof Coating Project' },
    { image: '/images/high-caliber/metal-roof-coating-project.webp', title: 'Metal Roof Coating' },
    { image: '/images/high-caliber/membrane-recovery-finish.webp', title: 'Membrane Recovery Finish' },
    { image: '/images/high-caliber/membrane-recovery-roof-commercial.webp', title: 'Membrane Recovery' },
    { image: '/images/high-caliber/new-roof-installation-nc.webp', title: 'New Roof Installation' },
    { image: '/images/high-caliber/roof-coatings-nc.webp', title: 'Roof Coatings' },
    { image: '/images/high-caliber/commercial-roof-5700.webp', title: 'Commercial Roof' },
    { image: '/images/high-caliber/roof-restoration-7079.webp', title: 'Roof Restoration' },
    { image: '/images/high-caliber/roof-repair-after.webp', title: 'Roof Repair' },
    { image: '/images/high-caliber/white-roof-coating.webp', title: 'White Roof Coating' },
    { image: '/images/high-caliber/commercial-roof-project-8733.webp', title: 'Commercial Roof Project' },
    { image: '/images/high-caliber/commercial-roofing-nc.webp', title: 'Commercial Roofing NC' },
    { image: '/images/high-caliber/warehouse-roofing-project.webp', title: 'Warehouse Roofing' },
    { image: '/images/high-caliber/spartanburg-roofing.webp', title: 'Spartanburg Roofing' },
    { image: '/images/high-caliber/commercial-roofing-project-1702.webp', title: 'Commercial Roofing Project' },
  ];

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev + 1) % projects.length);
  }, [projects.length]);

  const prevImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev - 1 + projects.length) % projects.length);
  }, [projects.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        nextImage();
      } else if (e.key === 'ArrowLeft') {
        prevImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, closeLightbox, nextImage, prevImage]);

  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [lightboxOpen]);

  return (
    <main>
      {/* Hero Section */}
      <Hero
        title="Our Work"
        subtitle={`Explore our portfolio of completed commercial roofing projects. See the quality and craftsmanship that sets us apart.`}
        backgroundImage="/images/high-caliber/work-hero.webp"
        phone={data.companyInfo.companyPhone}
        quoteLink="/contact"
        height="small"
      />

      {/* Projects Grid */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                onClick={() => openLightbox(index)}
                className="relative h-64 sm:h-80 lg:h-96 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer group"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
            aria-label="Close lightbox"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-4 text-white hover:text-gray-300 transition-colors z-10"
            aria-label="Previous image"
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-4 text-white hover:text-gray-300 transition-colors z-10"
            aria-label="Next image"
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full h-full flex items-center justify-center"
          >
            <div className="relative w-full h-full max-h-[90vh]">
              <Image
                src={projects[currentImageIndex].image}
                alt={projects[currentImageIndex].title}
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      )}

      {/* Final CTA */}
      <FinalCTA
        title="Ready to Start Your Project?"
        description="See your vision come to life with our expert roofing services. Browse our portfolio of completed projects and discover the quality we bring to every job. Contact us today for a free consultation and estimate."
        backgroundImage={data.finalCTA.backgroundImage}
        phone={data.companyInfo.companyPhone}
      />
    </main>
  );
}



