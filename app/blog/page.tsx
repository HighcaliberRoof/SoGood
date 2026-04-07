import { loadSiteData } from '@/lib/load-data';
import { generatePageMetadata } from '@/lib/load-seo';
import Hero from '@/components/Hero';
import FinalCTA from '@/components/FinalCTA';
import Link from 'next/link';
import { blogPosts } from '@/data/blog-posts';

export const metadata = generatePageMetadata('blog');

export default function BlogPage() {
  const data = loadSiteData();

  return (
    <main>
      <Hero
        title={'Roofing Insights & Updates'}
        subtitle="Practical guidance for property managers and building owners—maintenance tips, system overviews, and news from our crew across the Southeast."
        backgroundImage="/images/commercial-tpo-roof-blog-hero.webp"
        backgroundPosition="center 30%"
        phone={data.companyInfo.companyPhone}
        quoteLink="/contact"
        height="small"
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mb-10 sm:mb-12">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#46EA00] mb-3">
              Latest Article
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Practical guidance for owners and facility teams
            </h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              Browse our roofing articles for plain-language explanations of systems, restoration options, and
              maintenance decisions that affect commercial buildings.
            </p>
          </div>

          <div className="grid gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="rounded-[20px] border border-gray-200 bg-white shadow-[0_12px_40px_rgba(0,0,0,0.08)] overflow-hidden"
              >
                <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
                  <div className="p-6 sm:p-8 lg:p-10">
                    <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-[0.15em] mb-4">
                      <span>{post.location}</span>
                      <span className="text-[#46EA00]">•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">{post.title}</h3>
                    <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">{post.excerpt}</p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 bg-[#46EA00] hover:bg-[#3BC700] text-white px-6 py-3 rounded-[12px] font-bold text-sm uppercase transition-colors shadow-md hover:shadow-lg"
                    >
                      Read article
                      <span aria-hidden>→</span>
                    </Link>
                  </div>
                  <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2A2A2A] p-6 sm:p-8 lg:p-10 text-white flex flex-col justify-between">
                    <div>
                      <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#46EA00] mb-3">
                        In This Article
                      </p>
                      <ul className="space-y-3 text-sm sm:text-base text-gray-200">
                        {post.sections.map((section) => (
                          <li key={section.heading}>{section.heading}</li>
                        ))}
                      </ul>
                    </div>
                    <p className="mt-8 text-sm text-gray-300 leading-relaxed">
                      Looking for help now? Reach out for a roof evaluation and we&apos;ll walk you through your
                      options.
                    </p>
                  </div>
                </div>
              </article>
            ))}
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
