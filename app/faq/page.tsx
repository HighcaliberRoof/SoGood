import { loadSiteData } from '@/lib/load-data';
import { generatePageMetadata } from '@/lib/load-seo';
import Hero from '@/components/Hero';
import FinalCTA from '@/components/FinalCTA';
import Link from 'next/link';
import ServiceFAQ from '@/components/ServiceFAQ';

export const metadata = generatePageMetadata('faq');

const faqs = [
  {
    id: 'advanced-coatings-faq',
    question: 'What are advanced coatings?',
    answer:
      'Advanced coatings are engineered protective layers applied to surfaces to improve performance, durability, and resistance to environmental damage. In commercial roofing, advanced roof coatings create a seamless barrier that protects against water intrusion, UV rays, corrosion, and weathering while extending the life of the existing roof. These coatings can also improve energy efficiency by reflecting heat and reducing thermal stress on the building.',
  },
];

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

      <ServiceFAQ
        title="Commercial Roofing FAQ"
        description="Clear answers to common commercial roofing questions so building owners can understand restoration options before committing to major work."
        faqs={faqs}
      />

      <section className="pb-12 sm:pb-16 lg:pb-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="rounded-[20px] border border-gray-200 bg-gray-50 p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#46EA00] mb-3">Related Reading</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Read the full blog article</h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
              Want the longer explanation? We broke down what advanced roof coatings are, how they work, and why
              they can be a strong alternative to full replacement.
            </p>
            <Link
              href="/blog/what-are-advanced-coatings"
              className="inline-flex items-center gap-2 bg-[#46EA00] hover:bg-[#3BC700] text-white px-6 py-3 rounded-[12px] font-bold text-sm uppercase transition-colors shadow-md hover:shadow-lg"
            >
              Read the full blog
              <span aria-hidden>→</span>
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
