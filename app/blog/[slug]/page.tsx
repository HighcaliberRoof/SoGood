import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import FinalCTA from '@/components/FinalCTA';
import Hero from '@/components/Hero';
import { getBlogPost, blogPosts } from '@/data/blog-posts';
import { loadSiteData } from '@/lib/load-data';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      images: [
        {
          url: post.heroImage,
        },
      ],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  const data = loadSiteData();

  if (!post) {
    notFound();
  }

  return (
    <main>
      <Hero
        title={post.title}
        subtitle={post.excerpt}
        backgroundImage={post.heroImage}
        backgroundPosition="center 30%"
        phone={data.companyInfo.companyPhone}
        quoteLink="/contact"
        height="small"
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-gray-500 mb-8">
            <span>{post.location}</span>
            <span className="text-[#46EA00]">•</span>
            <span>{post.readTime}</span>
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700">
            {post.intro.map((paragraph) => (
              <p key={paragraph} className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
                {paragraph}
              </p>
            ))}

            {post.sections.map((section) => (
              <section key={section.heading} className="mt-10">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-base sm:text-lg leading-relaxed text-gray-700 mb-5">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-3 text-base sm:text-lg text-gray-700 mb-5 pl-5 list-disc">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <section className="mt-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Final Thoughts</h2>
              {post.closing.map((paragraph) => (
                <p key={paragraph} className="text-base sm:text-lg leading-relaxed text-gray-700 mb-5">
                  {paragraph}
                </p>
              ))}
            </section>
          </div>

          <div className="mt-12 rounded-[20px] border border-gray-200 bg-gray-50 p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#46EA00] mb-3">Related Resources</p>
            <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Keep exploring roof restoration options</h3>
                <p className="text-gray-600 leading-relaxed">
                  Review the matching FAQ entry or contact our team if you need a coating assessment for your roof.
                </p>
              </div>
              <div className="flex flex-col sm:items-end gap-3">
                <Link
                  href={`/faq#${post.faqAnchor}`}
                  className="inline-flex items-center justify-center bg-[#46EA00] hover:bg-[#3BC700] text-white px-6 py-3 rounded-[12px] font-bold text-sm uppercase transition-colors shadow-md hover:shadow-lg"
                >
                  Read the FAQ
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-[#1A1A1A] hover:bg-[#2A2A2A] text-white px-6 py-3 rounded-[12px] font-bold text-sm uppercase transition-colors shadow-md hover:shadow-lg"
                >
                  Contact Us
                </Link>
                {post.videoLabel && (
                  <span className="text-sm text-gray-500">{post.videoLabel} coming soon</span>
                )}
              </div>
            </div>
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
