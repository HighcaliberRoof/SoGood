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

export const metadata = generatePageMetadata('services/membrane-recovery');

export default function MembraneRecoveryPage() {
  const data = loadSiteData();

  const recentProjectImages = data.latestProjects.projects.map((p) => p.image);

  const aboutParagraphs = [
    `Preventative maintenance is the best way to add longevity to a commercial roof. But if you've let routine maintenance slip, or if you inherited roof problems after buying a building, consider a roof recovery. A roof recovery system uses a new membrane over your existing roof.`,
    `If the structural integrity of your roof deck is still intact, our Membrane Recovery Systems can be installed to ensure the prevention of leaks and other types of damage. A Membrane Recovery System by High Caliber Roofs can be your best and most economical option for an aging or damaged roof.`,
  ];

  const aboutFeatures = [
    'Exposed fibers or lining of the membrane',
    'Cracked or deteriorating surface',
    'Punctures, rips, tears',
    'Loose or wrinkling membrane',
    'Opened seams',
  ];

  const processSteps = [
    {
      title: 'Prep & Prime',
      description: 'Pressure wash roof with minimum 3,500 PSI using WAC II cleaner to remove contaminants, then prime the entire surface with tack coat to ensure proper adhesion to the existing roof.',
    },
    {
      title: 'Seam Waterproofing',
      description: 'Waterproof all seams using 5" wide kevlar fabric with 5-way stretch to shift and move under normal expansion and contraction, embedded in an acrylic base coat.',
    },
    {
      title: 'Protective Top Coat',
      description: 'Seal the entire roof with top coat to provide UV protection, 85% reflectivity, and a tack-free, dirt-resistant finish.',
    },
  ];

  const testimonial = {
    text: 'Dillon and his crew were amazing. Great communication and completed the job quickly and neatly. Highly recommend these guys!',
    author: 'Amanda Freeman',
    location: 'Google Review',
    rating: 5,
  };

  const faqs = [
    {
      question: 'What is a membrane recovery system?',
      answer: 'A membrane recovery system installs a new membrane coating over your existing commercial roof. It\'s a cost-effective alternative to a full roof replacement that can extend the life of your roof while preventing leaks and other damage.',
    },
    {
      question: 'Is a roof recovery more affordable than replacement?',
      answer: 'Yes. Reroofing is a time-consuming and expensive process requiring stripping off each layer of roofing. Roof recovery systems use the existing insulation and other roof materials to avoid a full replacement, offering a much more cost-effective solution.',
    },
    {
      question: 'What types of roofs are compatible with membrane recovery?',
      answer: 'Our membrane recovery systems are applicable to Modified Bitumen, Rolled Roofing, BUR (Built Up Roofing), EPDM, PVC, and TPO roofing systems.',
    },
    {
      question: 'When is a roof recovery NOT the best option?',
      answer: 'If a roof is severely aged or has extensive damage, we will recommend a roof replacement instead. A damaged roof deck is not a viable foundation for a recovery system. High Caliber can assess any damage to determine the best course of action.',
    },
    {
      question: 'What are the environmental benefits of roof recovery?',
      answer: 'High Caliber can reuse much of your existing roof materials, saving you the expense of unnecessary new material and producing less consumption and waste compared to a full tear-off and replacement.',
    },
    {
      question: 'What products do you use for membrane recovery?',
      answer: 'Conklin membrane coating is High Caliber\'s preferred option for membrane recovery systems. It provides excellent UV protection, reflectivity, and long-term durability.',
    },
  ];

  return (
    <main>
      <ServicePageHero
        title="Membrane Recovery System"
        description={`A practical approach that adds longevity to your roof. ${data.companyInfo.companyName} can install a new membrane coating system over your existing roof for a fraction of the cost of replacement.`}
        mobileDescription={[
          'Cost-effective membrane recovery systems that extend the life of your commercial roof. New coatings over your existing roof to prevent leaks and reduce costs.',
        ]}
        bullets={[
          'Cost-effective alternative to replacement',
          'Extends roof life significantly',
          'Free consultation, no obligation',
        ]}
        trustBadges={[
          { icon: 'shield', text: 'Licensed & Insured' },
          { icon: 'award', text: '20+ Years Experience' },
          { icon: 'star', text: '5/5 Rated' },
        ]}
        backgroundImage="/images/high-caliber/membrane-recovery-after.webp"
        backgroundPosition="left center"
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
        title="Signs of Roof Membrane Damage"
        paragraphs={aboutParagraphs}
        features={aboutFeatures}
        image="/images/high-caliber/membrane-recovery-large.webp"
        phone={data.companyInfo.companyPhone}
      />

      <ServiceProcess
        title='The High Caliber Membrane Recovery "Process"'
        description="Our proven membrane recovery process ensures comprehensive protection and lasting results for your commercial roof."
        steps={processSteps}
        phone={data.companyInfo.companyPhone}
      />

      <ServiceTestimonials
        title="What Our Customers Say"
        subtitle="See why property owners choose our membrane recovery systems."
        testimonial={testimonial}
        backgroundImage="/images/high-caliber/commercial-roof-project-10.webp"
        phone={data.companyInfo.companyPhone}
      />

      <WhyChooseUs
        eyebrow={data.whyChoose.eyebrow}
        title={data.whyChoose.title}
        description={data.whyChoose.description}
        features={data.whyChoose.features}
        trustBadge={data.whyChoose.trustBadge}
        reviewCount={data.whyChoose.reviewCount}
        image="/images/high-caliber/membrane-recovery-after-800x534.webp"
        phone={data.companyInfo.companyPhone}
        hideReviewOverlay
      />

      <ServiceLocations
        title="Serving SC, NC, GA & TN"
        description="Professional membrane recovery services throughout South Carolina, North Carolina, Georgia & Tennessee."
        locations={data.serviceLocations}
      />

      <ServiceFAQ
        title="Membrane Recovery FAQs"
        description="Get answers to common questions about our membrane recovery systems"
        faqs={faqs}
      />

      <FinalCTA
        title="Get a Free Roof Recovery Consultation Today"
        description="High Caliber Roofs has experts on the latest roof recovery system solutions. Schedule a free consultation and estimate today. We're here for you 7 days a week."
        backgroundImage="/images/sections/final-cta-bg.webp"
        phone={data.companyInfo.companyPhone}
      />
    </main>
  );
}
