import { loadSiteData } from '@/lib/load-data';
import { generatePageMetadata } from '@/lib/load-seo';
import Hero from '@/components/Hero';
import FinalCTA from '@/components/FinalCTA';
import Link from 'next/link';

export const metadata = generatePageMetadata('blog');

export default function BlogPage() {
  const data = loadSiteData();

  return (
    <main>
      <Hero
        title={'Roofing Insights & Updates'}
        subtitle="Practical guidance for property managers and building owners—maintenance tips, system overviews, and news from our crew across the Southeast."
        backgroundImage="/images/commercial-roofing-north-carolina.webp"
        backgroundPosition="center 30%"
        phone={data.companyInfo.companyPhone}
        quoteLink="/contact"
        height="small"
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-xl mx-auto rounded-[12px] border-2 border-dashed border-gray-200 bg-gray-50/80 px-8 py-12 text-center">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-[#46EA00]/15 flex items-center justify-center">
              <svg className="w-7 h-7 text-[#46EA00]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">New posts coming soon</h2>
            <p className="text-gray-600 text-sm sm:text-base mb-8 leading-relaxed">
              Need help with your roof today? Request a consultation and we&apos;ll walk you through your options.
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
