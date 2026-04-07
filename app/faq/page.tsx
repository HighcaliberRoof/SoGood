import { loadSiteData } from '@/lib/load-data';
import { generatePageMetadata } from '@/lib/load-seo';
import Hero from '@/components/Hero';
import FinalCTA from '@/components/FinalCTA';
import Link from 'next/link';

export const metadata = generatePageMetadata('faq');

export default function FAQPage() {
  const data = loadSiteData();

  return (
    <main>
      <Hero
        title="Frequently Asked Questions"
        subtitle="Straight answers on commercial roofing—inspections, systems we install, timelines, and how we work with property managers across the Southeast."
        backgroundImage="/images/about-why-choose-us.webp"
        backgroundPosition="center 30%"
        phone={data.companyInfo.companyPhone}
        quoteLink="/contact"
        height="small"
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-xl mx-auto rounded-[12px] border-2 border-dashed border-gray-200 bg-gray-50/80 px-8 py-12 text-center">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-[#46EA00]/15 flex items-center justify-center">
              <svg
                className="w-7 h-7 text-[#46EA00]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">FAQ deployment test three</h2>
            <p className="text-gray-600 text-sm sm:text-base mb-8 leading-relaxed">
              We&apos;re organizing answers to the questions property owners ask most often. Need something now? Reach out and we&apos;ll help directly.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-[#46EA00] hover:bg-[#3BC700] text-white px-8 py-3.5 rounded-[12px] font-bold text-sm uppercase transition-colors shadow-md hover:shadow-lg"
            >
              Get a free estimate
            </Link>
          </div>
        </div>
      </section>

      <FinalCTA
        title={data.finalCTA.title}
        description={data.finalCTA.description}
        backgroundImage={data.finalCTA.backgroundImage}
        phone={data.companyInfo.companyPhone}
      />
    </main>
  );
}
