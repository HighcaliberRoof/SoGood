import Hero from '@/components/Hero';
import TrustIndexReviews from '@/components/TrustIndexReviews';
import AboutSection from '@/components/AboutSection';
import LogoMarquee from '@/components/LogoMarquee';
import ServicesCarousel from '@/components/ServicesCarousel';
import WhyChooseUs from '@/components/WhyChooseUs';
import ProcessSection from '@/components/ProcessSection';
import ServicesOffered from '@/components/ServicesOffered';
import StatsBar from '@/components/StatsBar';
import LatestProjects from '@/components/LatestProjects';
import ServiceLocations from '@/components/ServiceLocations';
import FinalCTA from '@/components/FinalCTA';
import { loadSiteData } from '@/lib/load-data';
import { generatePageMetadata } from '@/lib/load-seo';

export const metadata = generatePageMetadata('home');

export default function Home() {
  const siteData = loadSiteData();

  return (
    <div>
      <Hero
        title={siteData.hero.heroTitle}
        subtitle={siteData.hero.heroSubtitle}
        backgroundImage={siteData.hero.heroBackgroundImage}
        backgroundVideo="/videos/0313.mp4"
        backgroundPosition="center 30%"
        phone={siteData.companyInfo.companyPhone}
        quoteLink="/contact"
      />
      <TrustIndexReviews />
      <AboutSection
        eyebrow={siteData.about.eyebrow}
        title={siteData.about.title}
        description={siteData.about.description}
        serviceAreas={siteData.about.serviceAreas}
        stats={siteData.about.stats}
        testimonial={siteData.about.testimonial}
        image={siteData.about.image}
        phone={siteData.companyInfo.companyPhone}
      />
      <LogoMarquee variant="static" compactTop />
      <ServicesCarousel
        title={siteData.carousel.title}
        cards={siteData.carousel.cards}
        phone={siteData.companyInfo.companyPhone}
      />

      <WhyChooseUs
        eyebrow={siteData.whyChoose.eyebrow}
        title={siteData.whyChoose.title}
        description={siteData.whyChoose.description}
        features={siteData.whyChoose.features}
        trustBadge={siteData.whyChoose.trustBadge}
        reviewCount={siteData.whyChoose.reviewCount}
        image={siteData.whyChoose.image}
        phone={siteData.companyInfo.companyPhone}
        imagePosition="31% 50%"
      />
      <ProcessSection
        eyebrow={siteData.process.eyebrow}
        title={siteData.process.title}
        description={siteData.process.description}
        steps={siteData.process.steps}
        backgroundImage={siteData.process.backgroundImage}
      />
      <ServicesOffered
        eyebrow={siteData.servicesOffered.eyebrow}
        title={siteData.servicesOffered.title}
        description={siteData.servicesOffered.description}
        services={siteData.servicesOffered.services}
        image={siteData.servicesOffered.image}
        phone={siteData.companyInfo.companyPhone}
      />
      <StatsBar
        stats={siteData.statsBar.stats}
        backgroundImage={siteData.statsBar.backgroundImage}
      />
      <LatestProjects
        eyebrow={siteData.latestProjects.eyebrow}
        title={siteData.latestProjects.title}
        description={siteData.latestProjects.description}
        projects={siteData.latestProjects.projects}
        phone={siteData.companyInfo.companyPhone}
      />
      <ServiceLocations
        title="Serving SC, NC, GA & TN"
        description={`Professional commercial roofing services throughout South Carolina, North Carolina, Georgia & Tennessee. We serve property owners across all four states with expert commercial roof restoration, repair, and coating solutions.`}
        locations={siteData.serviceLocations}
      />
      <FinalCTA
        title={siteData.finalCTA.title}
        description={siteData.finalCTA.description}
        backgroundImage={siteData.finalCTA.backgroundImage}
        phone={siteData.companyInfo.companyPhone}
      />
    </div>
  );
}
