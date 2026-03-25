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

export const metadata = generatePageMetadata('services/metal-roof-restoration');

export default function MetalRoofRestorationPage() {
  const data = loadSiteData();

  const recentProjectImages = data.latestProjects.projects.map((p) => p.image);

  const aboutParagraphs = [
    `It's always smart to pay attention to wear and tear impacting your metal roofing. Age, severe weather events, sealing around roof penetrations, and other factors can lead to expensive damages to your building and its contents. Reach out to High Caliber to conduct an inspection. Let a professional assess the full condition of your roof!`,
  ];

  const aboutFeatures = [
    'Deteriorated pipe boots, seals, and brackets around protrusions',
    'Premature rust areas throughout the roof',
    'Cracked or dented ribs',
    'Opened, loose, or bent seams on vertical ribs or horizontal overlaps',
    'Rusted, loosened, or missing fasteners',
  ];

  const processSteps = [
    {
      title: 'Prep & Clean',
      description: 'Pressure wash the roof with minimum 3,500 PSI using rust-off cleaner, then prime the entire surface with rust-inhibiting metal primer in affected areas to ensure proper adhesion and prevent future rust.',
    },
    {
      title: 'Repairs & Waterproofing',
      description: 'Waterproof all seams with kevlar fabric, inspect and tighten or replace fasteners, encapsulate fastener heads, and seal all penetrations, joints, vents, and flashings for a watertight system.',
    },
    {
      title: 'Protective Coating',
      description: 'Apply top coat over the entire surface to provide UV protection, 85% reflectivity, and a tack-free, dirt-resistant finish.',
    },
  ];

  const testimonial = {
    text: 'We are super happy with the work High Caliber Roofs did for us! They are a great company who does high quality work and left the property nicely cleaned up after they were done. I highly recommend them for all your roofing needs! Thanks guys! 🙂',
    author: 'Nettie Musselman',
    location: 'Google',
    rating: 5,
  };

  const faqs = [
    {
      question: 'What types of metal roofs can you restore?',
      answer: 'We restore all types of metal roof panels including R-panel, tough rib, standing seam, and all other metal roof configurations. Our restoration process is effective on any metal roofing system.',
    },
    {
      question: 'How long does a metal roof restoration last?',
      answer: 'Our metal roof restoration systems come with 10-18 year non-prorated warranties on labor and material. With proper maintenance, the restoration can significantly extend beyond the warranty period.',
    },
    {
      question: 'What are the benefits of metal roof restoration vs replacement?',
      answer: 'Restoration is significantly more cost-effective than a full replacement. Benefits include UL Class A fire rating, lower utility bills, Energy Star approved coatings, 85-87% reflective ratings, and long-term non-prorated warranties.',
    },
    {
      question: 'What products do you use for metal roof restoration?',
      answer: 'We use a range of professional-grade products including silicone roof coatings, urethane roof coatings, polyurethane modified acrylic roof coatings, and acrylic roof coatings. The right product is selected based on your specific roof conditions.',
    },
    {
      question: 'How do you handle rust on a metal roof?',
      answer: 'During our restoration process, we use a specialized rust-off cleaner during pressure washing, then apply a metal primer with rust-inhibiting compounds in rusty areas to prevent future rust formation before applying the final coating system.',
    },
    {
      question: 'Do you offer free metal roof inspections?',
      answer: 'Yes, we offer free inspections and consultations for all commercial metal roof projects. We\'ll assess the full condition of your roof and provide an honest recommendation on whether restoration or replacement is the best option.',
    },
  ];

  return (
    <main>
      <ServicePageHero
        title="Metal Roof Restoration"
        description={`Replacing a metal roof costs far more than restoring it, and most metal roofs don't need to be replaced. We stop rust, seal leaks, and extend your roof's life by decades, backed by up to 18-year non-prorated warranties.`}
        mobileDescription={[
          'Don\'t replace your metal roof. Restore it. We stop rust, seal leaks, and add decades of life at a fraction of replacement cost. Up to 18-year non-prorated warranties included.',
        ]}
        bullets={[
          'Fraction of the cost of full replacement',
          'Up to 18-year non-prorated warranty',
          'Free inspection, no obligation',
        ]}
        trustBadges={[
          { icon: 'shield', text: 'Licensed & Insured' },
          { icon: 'award', text: '20+ Years Experience' },
          { icon: 'star', text: '5/5 Rated' },
        ]}
        backgroundImage="/images/metal-roof-restoration-commercial-sc.webp"
        backgroundPosition="center bottom"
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
        title="Signs of Metal Roof Damage"
        paragraphs={aboutParagraphs}
        features={aboutFeatures}
        image="/images/commercial-roof-restoration-spartanburg.webp"
        phone={data.companyInfo.companyPhone}
      />

      <ServiceProcess
        title="Our Metal Roof Restoration Process"
        description="Our proven 3-step metal roof restoration process ensures comprehensive protection and lasting results."
        steps={processSteps}
        phone={data.companyInfo.companyPhone}
      />

      <ServiceTestimonials
        title="What Our Customers Say"
        subtitle="See why property owners trust us for metal roof restoration."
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
        image={data.whyChoose.image}
        phone={data.companyInfo.companyPhone}
        hideReviewOverlay
        imagePosition="31% 50%"
      />

      <ServiceLocations
        title="Serving SC, NC, GA & TN"
        description="Professional metal roof restoration services throughout South Carolina, North Carolina, Georgia & Tennessee."
        locations={data.serviceLocations}
      />

      <ServiceFAQ
        title="Metal Roof Restoration FAQs"
        description="Get answers to common questions about our metal roof restoration services"
        faqs={faqs}
      />

      <FinalCTA
        title="Get a Free Metal Roof Inspection Today"
        description="When it comes to metal roof restoration, High Caliber Roofs has the expertise and experience to deliver outstanding results. Contact us for a free consultation and estimate."
        backgroundImage="/images/final-cta-bg.webp"
        phone={data.companyInfo.companyPhone}
      />
    </main>
  );
}
