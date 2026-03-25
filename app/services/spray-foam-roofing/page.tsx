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

export const metadata = generatePageMetadata('services/spray-foam-roofing');

export default function SprayFoamRoofingPage() {
  const data = loadSiteData();

  const recentProjectImages = data.latestProjects.projects.map((p) => p.image);

  const aboutParagraphs = [
    `SPF (Spray Polyurethane Foam) roofing systems provide a seamless, protective barrier between the outside and the inside of your building. This roofing product is defined by a sturdy foam that conforms to any shape and permanently adheres to the roof.`,
    `Spray foam roof systems can be a suitable alternative to a full roof replacement. An SPF-treated roof reflects the Sun's damaging infrared and ultraviolet rays, reducing heat atop and inside your building through a process called "thermal remittance." You get a long-term warranty with High Caliber's SPF Roof Systems.`,
  ];

  const aboutFeatures = [
    'Eliminates the need for counter flashing',
    'Seals seams around skylights, HVAC equipment, and vents',
    'Stops water pooling by creating drainage contours',
    'Reduces energy use by transferring less heat to the building',
    'Can be applied directly over pre-existing materials',
    'Lifespan of over 30 years',
  ];

  const processSteps = [
    {
      title: 'Assessment & Prep',
      description: 'Thorough inspection of your existing roof to determine if SPF is the right solution, then clean and prepare the surface. Removal of existing material is rarely necessary, reducing waste and costs.',
    },
    {
      title: 'SPF Application',
      description: 'Apply spray polyurethane foam at varying thicknesses to create contours that facilitate drainage and provide uniform insulation across the entire roof.',
    },
    {
      title: 'Protective Coating',
      description: 'Apply UV-protective top coating to shield the foam from sun damage and provide a durable, weather-resistant finish with high reflectivity.',
    },
  ];

  const testimonial = {
    text: 'Dillon is simply put as good as they come. I could not give more of a recommendation. Needed some help with my roof and he answered, was true to his time commitment, and did a fantastic job. I wish I could give more stars because he truly deserves it.',
    author: 'Joshua Neal',
    location: 'Google Review',
    rating: 5,
  };

  const faqs = [
    {
      question: 'What is spray foam roofing (SPF)?',
      answer: 'SPF (Spray Polyurethane Foam) is a seamless roofing system that provides a protective barrier for your building. The sturdy foam conforms to any shape and permanently adheres to the roof, creating a watertight seal that also provides excellent insulation.',
    },
    {
      question: 'How does SPF roofing reduce energy costs?',
      answer: 'SPF roofing reduces energy bills by keeping your roof from absorbing excessive heat through a process called thermal remittance. The foam reflects the sun\'s damaging infrared and ultraviolet rays, reducing heat inside your building. According to the EPA, treated roofs reduce energy use by transferring less heat to the building.',
    },
    {
      question: 'Can SPF be applied over an existing roof?',
      answer: 'Yes! One of the biggest advantages of SPF roofing is that it can be directly applied over pre-existing materials. In many cases, there is no need for messy and expensive tear-offs, which also reduces waste in landfills.',
    },
    {
      question: 'How long does a spray foam roof last?',
      answer: 'With proper maintenance and periodic recoating, SPF roofing systems have a lifespan of over 30 years. They are renowned for reliability and extended protection from ice, wind, hail, snow and rain.',
    },
    {
      question: 'What happens if an SPF roof gets damaged?',
      answer: 'SPF adheres to roofs in a uniquely beneficial way that minimizes common causes of water damage. If damage occurs, the affected area can be efficiently repaired by refoaming it, making repairs much easier and less time consuming than other roofing systems.',
    },
    {
      question: 'Is SPF roofing environmentally friendly?',
      answer: 'Yes. SPF roofing helps the environment by reducing the "urban heat island" effect, lowering greenhouse gas emissions through reduced energy demand, and eliminating the need for tear-offs which reduces landfill waste.',
    },
  ];

  return (
    <main>
      <ServicePageHero
        title="Spray Foam Roofing System"
        description={`High energy bills and recurring leaks aren't a maintenance problem. They're a roofing problem. Our SPF systems seal your building completely, cut energy costs, and can be applied directly over your existing roof with no tear-off.`}
        mobileDescription={[
          'Stop paying for energy your roof is letting escape. Our spray foam systems eliminate leaks and reduce energy costs, applied right over your existing roof with no tear-off needed.',
        ]}
        bullets={[
          'Cuts energy costs with 85%+ thermal reflectance',
          'Seamless seal with no seams and no leaks',
          'Free consultation, no obligation',
        ]}
        trustBadges={[
          { icon: 'shield', text: 'Licensed & Insured' },
          { icon: 'award', text: '20+ Years Experience' },
          { icon: 'star', text: '5/5 Rated' },
        ]}
        backgroundImage="/images/high-caliber-roofs-commercial-roofing-team.webp"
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
        title="Benefits of SPF Roofing Systems"
        paragraphs={aboutParagraphs}
        features={aboutFeatures}
        image="/images/spray-foam-roofing.webp"
        imagePosition="30% center"
        phone={data.companyInfo.companyPhone}
      />

      <ServiceProcess
        title="Our Spray Foam Roofing Process"
        description="Our comprehensive SPF installation process ensures your commercial property gets maximum protection and energy efficiency."
        steps={processSteps}
        phone={data.companyInfo.companyPhone}
      />

      <ServiceTestimonials
        title="What Our Customers Say"
        subtitle="See why property owners choose our spray foam roofing systems."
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
        image="/images/spray-foam-roofing-application.webp"
        phone={data.companyInfo.companyPhone}
        hideReviewOverlay
        imagePosition="31% 50%"
      />

      <ServiceLocations
        title="Serving SC, NC, GA & TN"
        description="Professional spray foam roofing services throughout South Carolina, North Carolina, Georgia & Tennessee."
        locations={data.serviceLocations}
      />

      <ServiceFAQ
        title="Spray Foam Roofing FAQs"
        description="Get answers to common questions about our spray foam roofing systems"
        faqs={faqs}
      />

      <FinalCTA
        title="Get a Free SPF Roofing Consultation Today"
        description="When it comes to spray polyurethane foam roofing, you need a contractor that gives you thorough confidence. High Caliber Roofs has the expertise and experience to deliver outstanding results."
        backgroundImage="/images/final-cta-bg.webp"
        phone={data.companyInfo.companyPhone}
      />
    </main>
  );
}
