import { loadSiteData } from '@/lib/load-data';
import { generatePageMetadata } from '@/lib/load-seo';
import Hero from '@/components/Hero';
import FinalCTA from '@/components/FinalCTA';
import ServiceFAQ from '@/components/ServiceFAQ';

export const metadata = generatePageMetadata('faq');

const faqs = [
  {
    id: 'advanced-coatings-faq',
    question: 'What are advanced coatings?',
    answer:
      'Advanced coatings are engineered protective layers applied to surfaces to improve performance, durability, and resistance to environmental damage. In commercial roofing, advanced roof coatings create a seamless barrier that protects against water intrusion, UV rays, corrosion, and weathering while extending the life of the existing roof. These coatings can also improve energy efficiency by reflecting heat and reducing thermal stress on the building.',
    linkHref: '/blog/what-are-advanced-coatings',
    linkLabel: 'Read the full blog',
  },
  {
    id: 'high-performance-coatings-faq',
    question: 'What are high performance coatings?',
    answer:
      'High performance coatings are specialized protective coatings engineered to provide superior durability, weather resistance, and long-term protection compared to standard paints or sealants. In commercial roofing, these coatings are designed to withstand harsh conditions such as UV exposure, standing water, temperature swings, and heavy wear while protecting the underlying roof system. They are commonly used on commercial buildings to extend roof lifespan, improve energy efficiency, and prevent leaks without a full replacement.',
    linkHref: '/blog/what-are-high-performance-coatings',
    linkLabel: 'Check out our Blog',
  },
  {
    id: 'rolled-roofing-insurance-requirements-faq',
    question: 'Why do insurance providers have specific requirements for rolled roofing?',
    answer:
      'Insurance providers often have strict requirements for rolled roofing because it is typically installed on low-slope or flat roofs, which are more prone to leaks, drainage issues, and weather damage. Rolled roofing materials also tend to have a shorter lifespan and can be more easily punctured compared to more durable roofing systems, increasing the likelihood of insurance claims. Because of this higher risk, some insurers may charge higher premiums, limit coverage, or require roof upgrades.',
    linkHref: '/blog/why-do-insurance-providers-have-specific-requirements-for-rolled-roofing',
    linkLabel: 'Check out our Blog',
  },
  {
    id: 'flat-roof-lifespan-faq',
    question: 'What is the lifespan of a flat roof?',
    answer:
      'The lifespan of a flat roof typically ranges from 20 to 30 years when it is properly installed and well maintained. The exact lifespan depends on the roofing material, drainage performance, climate conditions, and how often the roof is inspected and maintained. Many commercial flat roofs can last even longer when protective roof coatings are applied to prevent UV damage, leaks, and standing water issues.',
    linkHref: '/blog/what-is-the-lifespan-of-a-flat-roof',
    linkLabel: 'Check out our Blog',
  },
  {
    id: 'twenty-five-percent-rule-roofing-faq',
    question: 'What is the 25% rule in roofing?',
    answer:
      'The 25% rule in roofing is a building code guideline that states if more than 25% of a roof is repaired or replaced within a 12-month period, the entire roof may need to be brought up to current building codes. This rule is designed to prevent repeated patchwork on aging roofs and ensure the entire system meets modern safety and performance standards. While it is most commonly enforced in states like Florida, similar code requirements can impact large repair projects elsewhere.',
    linkHref: '/blog/what-is-the-25-percent-rule-in-roofing',
    linkLabel: 'Check out our Blog',
  },
  {
    id: 'where-flat-roofs-leak-most-faq',
    question: 'Where do flat roofs leak most?',
    answer:
      'Flat roofs most commonly leak at seams, flashing details, and areas where water tends to pond due to poor drainage. Seams between roofing materials can separate over time, while flashing around HVAC units, vents, and edges is especially vulnerable to cracks and gaps. Ponding water is another major cause, as standing water can slowly break down the roofing system and lead to leaks.',
    linkHref: '/blog/where-do-flat-roofs-leak-most',
    linkLabel: 'Check out our Blog',
  },
  {
    id: 'recoat-rubber-roof-faq',
    question: 'Can you recoat a rubber roof?',
    answer:
      'Yes, a rubber roof can be recoated, and it is one of the most effective ways to extend the lifespan of a commercial roofing system without full replacement. Applying Commercial Metal or Flat Roof Coatings over an EPDM rubber roof helps restore waterproofing, protect against UV exposure, and seal seams and minor defects. This process eliminates the need for tear-off, reduces operational disruption, and supports long-term asset performance. Building owners and facility managers in Greenville, South Carolina rely on High Caliber Roof to evaluate EPDM systems and apply coating solutions designed for durability and efficiency.',
    linkHref: '/blog/can-you-recoat-a-rubber-roof',
    linkLabel: 'Check out our Blog',
  },
  {
    id: 'spray-foam-insurance-faq',
    question: 'Why don’t insurance companies like spray foam?',
    answer:
      'Spray foam can raise concerns in commercial roofing because it may trap moisture, conceal structural issues, and make inspections more difficult over time. When applied to the underside of a roof system, it can hide leaks, corrosion, or substrate deterioration, preventing early detection and maintenance. This can complicate long-term asset management and increase the risk of undetected damage. For commercial properties, systems like TPO, EPDM, or Commercial Metal or Flat Roof Coatings are often preferred because they allow for better inspection, maintenance, and long-term performance.',
    linkHref: '/blog/why-dont-insurance-companies-like-spray-foam',
    linkLabel: 'Check out our Blog',
  },
  {
    id: 'metal-roof-refinished-faq',
    question: 'Can a metal roof be refinished?',
    answer:
      'Yes, a metal roof can be refinished, but it must be handled carefully to protect the integrity of the existing system and maintain manufacturer warranty compliance. Refinishing typically involves cleaning the surface, repairing problem areas, and applying commercial metal roof coatings to restore protection, improve energy efficiency, and extend the roof’s service life. Many building owners and facility managers choose coatings instead of full replacement because they seal leaks, prevent corrosion, and avoid costly tear-off. Commercial property owners in Greenville, South Carolina, trust High Caliber Roofs to assess and refinish metal roofing systems using professional-grade coating solutions.',
    linkHref: '/blog/can-a-metal-roof-be-refinished',
    linkLabel: 'Check out our Blog',
  },
  {
    id: 'recover-flat-roof-faq',
    question: 'Can you recover a flat roof?',
    answer:
      'Yes, a flat roof can often be recovered instead of replaced, depending on its condition and structural integrity. Recovery typically involves repairing damaged areas and applying Commercial Metal or Flat Roof Coatings over the existing system to restore waterproofing and extend its lifespan. This approach eliminates tear-off, reduces costs, and minimizes disruption to business operations. Building owners and facility managers in Greenville, South Carolina rely on High Caliber Roofs to evaluate flat roofing systems, including TPO and EPDM, and provide restoration solutions that meet commercial performance standards.',
    linkHref: '/blog/can-you-recover-a-flat-roof',
    linkLabel: 'Check out our Blog',
  },
  {
    id: 'recoat-flat-roof-multiple-times-faq',
    question: 'How many times can you recoat a flat roof?',
    answer:
      'A flat roof can be recoated multiple times as long as the underlying roofing system remains structurally sound. Most commercial roofing systems, including TPO and EPDM, can go through several coating cycles using Commercial Metal or Flat Roof Coatings. Acrylic coatings typically require recoating every 5 to 7 years, while silicone coatings can last 10 to 15 years before reapplication. Each recoat adds another protective layer, extending the roof’s service life and supporting long-term asset performance without requiring full replacement. Building owners and facility managers in Greer, South Carolina rely on High Caliber Roofs to evaluate coating systems and implement maintenance strategies that maximize roof lifespan.',
    linkHref: '/blog/how-many-times-can-you-recoat-a-flat-roof',
    linkLabel: 'Check out our Blog',
  },
  {
    id: 'silicone-roof-coating-lifespan-faq',
    question: 'How long will a silicone roof coating last?',
    answer:
      'A silicone roof coating typically lasts between 10 and 20 years, with many systems reaching 15 years or more when properly installed and maintained. Its durability comes from strong resistance to UV exposure, ponding water, and temperature fluctuations, making it ideal for commercial roofing systems such as TPO and EPDM. Regular inspections, proper application thickness, and ongoing maintenance play a key role in maximizing lifespan. Recoating can further extend protection without requiring a full replacement, supporting long-term asset performance. Building owners and facility managers in Spartanburg, South Carolina rely on High Caliber Roofs to apply and maintain Commercial Metal or Flat Roof Coatings that deliver consistent, long-term results.',
    linkHref: '/blog/how-long-will-a-silicone-roof-coating-last',
    linkLabel: 'Check out our Blog',
  },
  {
    id: 'roofs-replaced-too-early-faq',
    question: 'Is it true that roofs are often replaced too early?',
    answer:
      'Yes, many commercial roofs are replaced earlier than necessary, especially when restoration or coating systems could extend their lifespan. If the underlying structure is still sound, applying Commercial Metal or Flat Roof Coatings to systems like TPO or EPDM can restore waterproofing, improve performance, and delay costly replacement for years. Premature replacement often happens due to lack of inspections or awareness of restoration options. Building owners and facility managers in Greenville, SC can rely on High Caliber Roofs to determine whether a roof truly needs replacement or can be restored with a cost-effective coating solution.',
    linkHref: '/blog/is-it-true-that-roofs-are-often-replaced-too-early',
    linkLabel: 'Check out our Blog',
  },
];

export default function FAQPage() {
  const data = loadSiteData();
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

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

      <FinalCTA
        title={data.finalCTA.title}
        description={data.finalCTA.description}
        backgroundImage={data.finalCTA.backgroundImage}
        phone={data.companyInfo.companyPhone}
      />
    </main>
  );
}
