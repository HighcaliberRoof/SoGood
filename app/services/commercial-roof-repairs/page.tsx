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

export const metadata = generatePageMetadata('services/commercial-roof-repairs');

export default function CommercialRoofRepairsPage() {
  const data = loadSiteData();

  const recentProjectImages = data.latestProjects.projects.map((p) => p.image);

  const aboutParagraphs = [
    `Not all contractors have the skills, product knowledge, and equipment to handle commercial roofs, but High Caliber Roofing does! Protecting businesses from the Carolina's unpredictable weather conditions means hiring a roofing company that understands commercial roofing systems inside-and-out.`,
    `Commercial buildings typically have flat roofs. But whether your commercial project involves a flat roof or sloped roof, High Caliber Roofs has the expertise to handle the job.`,
  ];

  const aboutFeatures = [
    'Roll Roofing Restoration',
    'EPDM Restoration',
    'Single Ply Restoration System',
    'Membrane Restoration System',
    'Fabric Reinforced Coating System',
    'Spray Foam Coating System',
    'Metal Roof Restoration',
  ];

  const processSteps = [
    {
      title: 'Free Inspection',
      description: 'We conduct a thorough assessment of your commercial roof, identifying ponding water, exposed seams, loose fasteners, blisters, and other issues.',
    },
    {
      title: 'Detailed Report',
      description: 'You receive a comprehensive report with photos documenting all damage and a clear plan of action with transparent pricing.',
    },
    {
      title: 'Expert Repair',
      description: 'Our certified crew handles everything from minor patch repairs to full restoration systems, using commercial-grade materials designed for flat and low-slope roofs.',
    },
  ];

  const testimonial = {
    text: 'I cannot say enough good things about this company and the quality of work and professionalism that they showed. They also have awesome prices. Thanks so much for all the help with our new roof.',
    author: 'Tammy Hallman',
    location: 'Google',
    rating: 5,
  };

  const faqs = [
    {
      question: 'What are the most common commercial roof problems?',
      answer: 'The most common issues we see include ponding water, opened or exposed seams, loosened or missing fastening devices, delamination or blisters, puncture holes, and stained tiles. Regular maintenance can prevent most of these from becoming costly emergencies.',
    },
    {
      question: 'How often should a commercial roof be inspected?',
      answer: 'We recommend having your commercial roof inspected at least twice a year, ideally in spring and fall. Additionally, inspections should be performed after any major storm or severe weather event to catch damage early.',
    },
    {
      question: 'Can you repair a flat roof without replacing it?',
      answer: 'In many cases, yes. Depending on the extent of the damage and the condition of the roof deck, we can often perform targeted repairs or apply a restoration coating system that extends the life of your existing roof by 10-18 years.',
    },
    {
      question: 'What types of commercial roofing systems do you repair?',
      answer: 'We repair all types of commercial roofing systems including TPO, EPDM, PVC, modified bitumen, built-up roofing (BUR), metal roofs, and single-ply membrane systems.',
    },
    {
      question: 'How important is annual roof maintenance?',
      answer: 'Annual cleaning of commercial roofing can provide leak-free protection and enhance energy savings. A clean, well-maintained roof ensures maximum roof material reflectivity and energy savings because its surface is resistant to dirt and discoloration.',
    },
    {
      question: 'Do you offer emergency commercial roof repair?',
      answer: 'Yes, we respond quickly to emergency situations. Commercial roof problems can cause significant damage to your building and its contents if not addressed promptly. Contact us immediately if you suspect roof damage.',
    },
  ];

  return (
    <main>
      <ServicePageHero
        title="Commercial Roof Repairs"
        description={`A leak caught today costs a fraction of the damage it causes tomorrow. We respond fast, diagnose accurately, and fix it right the first time so your building, tenants, and budget stay protected.`}
        mobileDescription={[
          'Leaks and damage don\'t wait. We respond fast to commercial roof repairs across SC, NC, GA & TN, diagnosing the problem and fixing it right the first time.',
        ]}
        bullets={[
          'Available 7 days a week for fast response',
          'All commercial roofing systems repaired',
          'Free roof inspection, no obligation',
        ]}
        trustBadges={[
          { icon: 'shield', text: 'Licensed & Insured' },
          { icon: 'award', text: '20+ Years Experience' },
          { icon: 'star', text: '5/5 Rated' },
        ]}
        backgroundImage="/images/commercial-roof-repairs-hero.webp"
        backgroundPosition="center 40%"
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
        title="Commercial Roof Repair. High Caliber Does it Best."
        paragraphs={aboutParagraphs}
        features={aboutFeatures}
        image="/images/roof-repair-after.webp"
        phone={data.companyInfo.companyPhone}
      />

      <ServiceProcess
        title="Our Commercial Roof Repair Process"
        description="We follow a proven process to ensure your commercial roof repair is completed to the highest standards."
        steps={processSteps}
        phone={data.companyInfo.companyPhone}
      />

      <ServiceTestimonials
        title="What Our Customers Say"
        subtitle="See why property owners trust us for their commercial roofing needs."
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
        image="/images/commercial-roof-repairs-why-choose-us-rotated.webp"
        phone={data.companyInfo.companyPhone}
        hideReviewOverlay
        imagePosition="31% 50%"
      />

      <ServiceLocations
        title="Serving SC, NC, GA & TN"
        description="Professional commercial roof repair services throughout South Carolina, North Carolina, Georgia & Tennessee. We serve property owners across all four states with expert commercial roofing solutions."
        locations={data.serviceLocations}
      />

      <ServiceFAQ
        title="Commercial Roof Repair FAQs"
        description="Get answers to common questions about our commercial roof repair services"
        faqs={faqs}
      />

      <FinalCTA
        title="Get a Free Commercial Roof Inspection Today"
        description="Worried about suspected commercial roof damage? Rest easy. Contact High Caliber Roofs for a free consultation and estimate. We're here for you 7 days a week."
        backgroundImage="/images/final-cta-bg.webp"
        phone={data.companyInfo.companyPhone}
      />
    </main>
  );
}
