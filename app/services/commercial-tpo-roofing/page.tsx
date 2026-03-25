import { loadSiteData } from '@/lib/load-data';
import { generatePageMetadata } from '@/lib/load-seo';
import ServicePageHero from '@/components/ServicePageHero';
import TrustIndexReviews from '@/components/TrustIndexReviews';
import RecentProjects from '@/components/RecentProjects';
import ServiceAbout from '@/components/ServiceAbout';
import ServiceProcess from '@/components/ServiceProcess';
import ServiceTestimonials from '@/components/ServiceTestimonials';
import WhyChooseUs from '@/components/WhyChooseUs';
import ServiceLocations from '@/components/ServiceLocations';
import ServiceFAQ from '@/components/ServiceFAQ';
import FinalCTA from '@/components/FinalCTA';

export const metadata = generatePageMetadata('services/commercial-tpo-roofing');

export default function CommercialTPORoofingPage() {
  const data = loadSiteData();

  const recentProjectImages = data.latestProjects.projects.map((p) => p.image);

  const aboutParagraphs = [
    `TPO (Thermoplastic Polyolefin) is one of the most popular commercial roofing materials for flat and low-slope roofs. Its reflective surface helps reduce cooling costs, while its durable single-ply membrane provides excellent weather resistance and long-term protection.`,
    `As TPO membranes age, they can become weathered, crack, and pick up dirt, diminishing their effectiveness and energy-saving properties. High Caliber can address these problems and add years of life to your commercial TPO roof.`,
  ];

  const aboutFeatures = [
    'Energy-efficient reflective surface',
    'Excellent resistance to UV, ozone, and chemical exposure',
    'Heat-welded seams for superior leak protection',
    'Lightweight and flexible for various roof configurations',
    'Cost-effective installation and maintenance',
    'Environmentally friendly and recyclable',
  ];

  const processSteps = [
    {
      title: 'Assessment & Prep',
      description: 'Comprehensive inspection of your existing TPO roof or roof deck to determine the best approach, then thorough cleaning and preparation to ensure optimal adhesion and performance.',
    },
    {
      title: 'TPO Installation/Repair',
      description: 'Expert installation or repair using commercial-grade TPO membrane with heat-welded seams for maximum weather protection and durability.',
    },
    {
      title: 'Quality Inspection',
      description: 'Final walkthrough and quality inspection to verify all seams, penetrations, and flashings are properly sealed and the system meets our high standards.',
    },
  ];

  const testimonial = {
    text: 'Don\'t replace your roof until you give these guys a call. They have various options to improve your existing roof at a fraction of the cost along with warranties up to 18 years!',
    author: 'Brian Headings',
    location: 'Google Review',
    rating: 5,
  };

  const faqs = [
    {
      question: 'What is TPO roofing?',
      answer: 'TPO (Thermoplastic Polyolefin) is a single-ply roofing membrane widely used on commercial flat and low-slope roofs. It consists of a blend of polypropylene and ethylene-propylene rubber, providing excellent durability, energy efficiency, and weather resistance.',
    },
    {
      question: 'How long does a TPO roof last?',
      answer: 'A properly installed and maintained TPO roof can last 20-30 years. Regular inspections and maintenance help maximize its lifespan and ensure continued energy efficiency.',
    },
    {
      question: 'Is TPO roofing energy efficient?',
      answer: 'Yes, TPO roofing is highly energy efficient. Its reflective white surface reduces heat absorption, lowering cooling costs by reflecting UV rays. Many TPO products are Energy Star rated.',
    },
    {
      question: 'Can you repair a TPO roof without replacing it?',
      answer: 'In many cases, yes. Depending on the extent of damage, we can perform targeted repairs to seams, penetrations, and membrane areas. For more extensive wear, a coating restoration system may be recommended.',
    },
    {
      question: 'What makes TPO different from EPDM and PVC roofing?',
      answer: 'TPO combines the benefits of both EPDM and PVC roofing at a lower cost. It offers the energy efficiency of PVC with the flexibility and weather resistance similar to EPDM, plus heat-welded seams for superior leak protection.',
    },
    {
      question: 'Do you offer TPO roof maintenance programs?',
      answer: 'Yes, we recommend regular maintenance to maximize your TPO roof\'s lifespan. Our maintenance programs include periodic inspections, cleaning, and minor repairs to prevent small issues from becoming costly problems.',
    },
  ];

  return (
    <main>
      <ServicePageHero
        title="Commercial TPO Roofing"
        description={`Flat roofs are the most vulnerable part of any commercial building. TPO gives you a single-ply membrane with heat-welded seams that won't split, crack, or let water in, installed by a crew that's done it hundreds of times.`}
        mobileDescription={[
          'Flat roofs fail when seams fail. Our TPO installations use heat-welded seams and Energy Star rated membranes built to handle the heat, rain, and UV your building takes every day.',
        ]}
        bullets={[
          'Heat-welded seams with no adhesives that fail over time',
          'Energy Star rated, lowers cooling costs',
          'Free consultation, no obligation',
        ]}
        trustBadges={[
          { icon: 'shield', text: 'Licensed & Insured' },
          { icon: 'award', text: '20+ Years Experience' },
          { icon: 'star', text: '5/5 Rated' },
        ]}
        backgroundImage="/images/tpo-roofing.webp"
        backgroundPosition="center"
        phone={data.companyInfo.companyPhone}
      />

      <TrustIndexReviews />

      <RecentProjects
        title="Recent Projects"
        description="See examples of our commercial roofing work across SC, NC, GA & TN. Each project reflects our commitment to craftsmanship and customer satisfaction."
        images={recentProjectImages}
        phone={data.companyInfo.companyPhone}
      />

      <ServiceAbout
        title="Benefits of Commercial TPO Roofing"
        paragraphs={aboutParagraphs}
        features={aboutFeatures}
        image="/images/tpo-roofing-installation-south-carolina.webp"
        phone={data.companyInfo.companyPhone}
      />

      <ServiceProcess
        title="Our TPO Roofing Process"
        description="Our comprehensive TPO roofing process ensures your commercial property gets maximum protection and energy efficiency."
        steps={processSteps}
        phone={data.companyInfo.companyPhone}
      />

      <ServiceTestimonials
        title="What Our Customers Say"
        subtitle="See why property owners choose our TPO roofing services."
        testimonial={testimonial}
        backgroundImage="/images/commercial-roofing-project-spartanburg-sc.webp"
        phone={data.companyInfo.companyPhone}
      />

      <WhyChooseUs
        eyebrow={data.whyChoose.eyebrow}
        title={data.whyChoose.title}
        description={data.whyChoose.description}
        features={data.whyChoose.features}
        trustBadge={data.whyChoose.trustBadge}
        reviewCount={data.whyChoose.reviewCount}
        image="/images/commercial-tpo-roofing-project-sc.webp"
        phone={data.companyInfo.companyPhone}
        hideReviewOverlay
      />

      <ServiceLocations
        title="Serving SC, NC, GA & TN"
        description="Professional commercial TPO roofing services throughout South Carolina, North Carolina, Georgia & Tennessee."
        locations={data.serviceLocations}
      />

      <ServiceFAQ
        title="Commercial TPO Roofing FAQs"
        description="Get answers to common questions about our commercial TPO roofing services"
        faqs={faqs}
      />

      <FinalCTA
        title="Get a Free TPO Roofing Consultation Today"
        description="For premium commercial TPO roofing services at a great value, rely on High Caliber. Contact us for a free consultation and estimate. We're here for you 7 days a week."
        backgroundImage="/images/final-cta-bg.webp"
        phone={data.companyInfo.companyPhone}
      />
    </main>
  );
}
