export interface SubMenuItem {
  label: string;
  href: string;
}

export interface MenuItem {
  label: string;
  href: string;
  hasDropdown: boolean;
  subItems?: SubMenuItem[];
}

export interface ServiceCard {
  title: string;
  description: string;
  icon: string;
  link: string;
}

export interface Testimonial {
  text: string;
  rating: number;
  customerName: string;
  location: string;
  avatar: string;
}

export interface FooterSection {
  title: string;
  links: Array<{
    label: string;
    href: string;
  }>;
}

export interface SocialMedia {
  facebook: string;
  instagram: string;
  twitter: string;
  linkedin: string;
  googleReviewLink?: string;
}

export interface CompanyInfo {
  companyName: string;
  companyPhone: string;
  companyEmail: string;
  companyAddress: string;
  serviceArea: string;
  topBarServiceArea?: string;
}

export interface Logo {
  logoPath: string;
  logoAlt: string;
  footerLogoPath?: string;
  footerLogoAlt?: string;
}

export interface CTAButton {
  primaryCTA: string;
  primaryCTALink: string;
  primaryCTAPhone: string;
}

export interface HeroSection {
  heroTitle: string;
  heroSubtitle: string;
  heroBackgroundImage?: string;
  heroPrimaryButton: string;
  heroPrimaryButtonLink: string;
  heroSecondaryButton: string;
  heroSecondaryButtonLink: string;
}

export interface ServicesSection {
  sectionTitle: string;
  sectionSubtitle: string;
  serviceCards: ServiceCard[];
}

export interface AboutSection {
  eyebrow: string;
  title: string;
  description: string;
  serviceAreas: string[];
  image: string;
  stats: Array<{
    number: string;
    label: string;
  }>;
  testimonial: {
    text: string;
    author: string;
    source: string;
    rating: number;
  };
  ctaText: string;
  ctaLink: string;
}

export interface CarouselCard {
  title: string;
  subtitle: string;
  image: string;
  buttonText: string;
  buttonLink: string;
}

export interface ServicesCarousel {
  title: string;
  cards: CarouselCard[];
}

export interface WhyChooseUs {
  eyebrow: string;
  title: string;
  description: string;
  features: Array<{
    title: string;
    description: string;
  }>;
  trustBadge: {
    title: string;
    description: string;
  };
  image: string;
  reviewCount?: string;
}

export interface ProcessStep {
  title: string;
  description: string;
  icon: string;
}

export interface ProcessSection {
  eyebrow: string;
  title: string;
  description: string;
  steps: ProcessStep[];
  backgroundImage: string;
}

export interface ServicesOffered {
  eyebrow: string;
  title: string;
  description: string;
  services: string[];
  image: string;
}

export interface StatsBar {
  stats: Array<{
    number: string;
    label: string;
  }>;
  backgroundImage: string;
}

export interface ProjectCard {
  location: string;
  title: string;
  image: string;
  link: string;
}

export interface LatestProjects {
  eyebrow: string;
  title: string;
  description: string;
  projects: ProjectCard[];
}

export interface TestimonialsSection {
  sectionTitle: string;
  sectionSubtitle: string;
  testimonials: Testimonial[];
}

export interface ContactForm {
  sectionTitle: string;
  sectionSubtitle: string;
  contactFormTitle: string;
}

export interface FinalCTA {
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  backgroundImage: string;
}

export interface Footer {
  companyTagline: string;
  copyrightText: string;
  privacyPolicyLink: string;
  termsOfServiceLink: string;
  sections: FooterSection[];
  contactInfo: {
    phone: string;
    email: string;
    hours: string;
    address: string;
    googleMapsLink: string;
    googleMapsEmbedUrl: string;
  };
  socialMedia: SocialMedia;
}

export interface SiteData {
  companyInfo: CompanyInfo;
  serviceLocations: string[];
  logo: Logo;
  navigation: MenuItem[];
  cta: CTAButton;
  hero: HeroSection;
  services: ServicesSection;
  about: AboutSection;
  carousel: ServicesCarousel;
  whyChoose: WhyChooseUs;
  process: ProcessSection;
  servicesOffered: ServicesOffered;
  statsBar: StatsBar;
  latestProjects: LatestProjects;
  testimonials: TestimonialsSection;
  contact: ContactForm;
  finalCTA: FinalCTA;
  footer: Footer;
  aboutPage: AboutPage;
}

export interface AboutPage {
  hero: {
    title: string;
    subtitle: string;
    backgroundImage: string;
    primaryButtonText: string;
    primaryButtonLink: string;
    secondaryButtonText: string;
    secondaryButtonLink: string;
  };
  story: {
    eyebrow: string;
    title: string;
    description: string;
    ctaText: string;
    ctaLink: string;
    image: string;
  };
}
