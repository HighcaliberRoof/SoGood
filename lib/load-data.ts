import fs from 'fs';
import path from 'path';
import { SiteData } from '@/types/site-data';

interface ConfigData {
  company: {
    name: string;
    legalName: string;
    businessType: string;
    slogan: string;
    description: string;
    yearEstablished: string;
    openingHours: string;
    paymentMethods: string[];
  };
  contact: {
    phone: {
      display: string;
      link: string;
    };
    email: string;
    address: {
      streetAddress: string;
      addressLocality: string;
      addressRegion: string;
      postalCode: string;
      addressCountry: string;
    };
    geoCoordinates: {
      latitude: string;
      longitude: string;
    };
    googleMapsLink: string;
    googleMapsEmbedUrl: string;
  };
  branding: {
    logo: {
      path?: string;
      width?: number;
      height?: number;
      alt?: string;
      header?: {
        path: string;
        width: number;
        height: number;
        alt: string;
      };
      footer?: {
        path: string;
        width: number;
        height: number;
        alt: string;
      };
    };
    favicon: {
      main: string;
      sizes: {
        '16x16': string;
        '32x32': string;
        '192x192': string;
        appleTouchIcon: string;
      };
    };
    footerBackground: string;
    colors: {
      primary: string;
      accent: string;
      button: string;
      background: {
        light: string;
        white: string;
        lightGray: string;
      };
      text: {
        primary: string;
        gray: string;
        charcoal: string;
      };
      theme: {
        light: string;
        dark: string;
      };
    };
  };
  seo: {
    siteUrl: string;
    siteTitle: string;
    metaDescription: string;
    keywords: string;
    ogImage: {
      url: string;
      width: number;
      height: number;
      alt: string;
      fileName: string;
    };
  };
  geography: {
    serviceArea: {
      primary: string;
      state: string;
      displayText: string;
    };
    serviceCounties: string[];
    geoMeta: {
      region: string;
      placename: string;
      position: string;
      ICBM: string;
    };
  };
  social: {
    rating: {
      ratingValue: string;
      ratingCount: string;
      bestRating: string;
      worstRating: string;
    };
    showcaseVideo: {
      url: string;
      title: string;
    };
    googleReviewBadge: {
      path: string;
      rating: string;
      text: string;
    };
    socialMedia?: {
      facebook?: string;
      instagram?: string;
      twitter?: string;
      linkedin?: string;
    };
  };
  content: {
    homeHero: {
      backgroundImage: string;
      title: string;
      subtitle: string;
      features: string[];
      ctaText: string;
    };
    videoShowcase: {
      title: string;
      description: string;
      videoUrl: string;
    };
    contactCTA: {
      title: string;
      description: string;
      backgroundImage: string;
    };
  };
}

export function loadSiteData(): SiteData {
  const configPath = path.join(process.cwd(), 'High_Caliber_Roofs_config.json');
  const configContent = fs.readFileSync(configPath, 'utf-8');
  const config: ConfigData = JSON.parse(configContent);

  const fullAddress = config.contact.address.streetAddress
    ? `${config.contact.address.streetAddress} ${config.contact.address.addressLocality}, ${config.contact.address.addressRegion} ${config.contact.address.postalCode}`
    : `${config.contact.address.addressLocality}, ${config.contact.address.addressRegion} ${config.contact.address.postalCode}`;
  
  const serviceAreaText = config.geography.serviceArea.displayText || 
    config.geography.serviceArea.primary;

  const topBarServiceArea = 'SC, NC, GA & TN';

  const yearEstablishedNumber = config.company.yearEstablished 
    ? config.company.yearEstablished.split(' ')[0] 
    : '20+';
  
  const sharedStats = [
    {
      number: yearEstablishedNumber,
      label: 'Years Experience',
    },
    {
      number: '7',
      label: 'Days a Week',
    },
    {
      number: '100%',
      label: 'Satisfaction Guarantee',
    },
  ];

  const data: SiteData = {
    companyInfo: {
      companyName: config.company.name,
      companyPhone: config.contact.phone.display,
      companyEmail: config.contact.email,
      companyAddress: fullAddress,
      serviceArea: serviceAreaText,
      topBarServiceArea: topBarServiceArea,
    },
    serviceLocations: [
      'Spartanburg, SC',
      'Greenville, SC',
      'Anderson, SC',
      'Columbia, SC',
      'Myrtle Beach, SC',
      'Boiling Springs, SC',
      'Charleston, SC',
      'Hendersonville, NC',
      'Charlotte, NC',
      'Asheville, NC',
      'Toccoa, GA',
      'Dalton, GA',
      'Commerce, GA',
      'Knoxville, TN',
      'Pigeon Forge, TN',
    ],
    logo: {
      logoPath: config.branding.logo.header?.path || config.branding.logo.path || '',
      logoAlt: config.branding.logo.header?.alt || config.branding.logo.alt || '',
      footerLogoPath: config.branding.logo.footer?.path || config.branding.logo.header?.path || config.branding.logo.path || '',
      footerLogoAlt: config.branding.logo.footer?.alt || config.branding.logo.header?.alt || config.branding.logo.alt || '',
    },
    navigation: [
      {
        label: 'About',
        href: '/about',
        hasDropdown: false,
      },
      {
        label: 'Services',
        href: '/services/commercial-roof-repairs',
        hasDropdown: true,
        subItems: [
          { label: 'Commercial Roof Repairs', href: '/services/commercial-roof-repairs' },
          { label: 'Metal Roof Restoration', href: '/services/metal-roof-restoration' },
          { label: 'Spray Foam Roofing System', href: '/services/spray-foam-roofing' },
          { label: 'Membrane Recovery System', href: '/services/membrane-recovery' },
          { label: 'Commercial TPO Roofing', href: '/services/commercial-tpo-roofing' },
        ],
      },
      {
        label: 'Recent Projects',
        href: '/work',
        hasDropdown: false,
      },
      {
        label: 'Contact Us',
        href: '/contact',
        hasDropdown: false,
      },
    ],
    cta: {
      primaryCTA: config.content.homeHero.ctaText || 'GET A FREE ESTIMATE',
      primaryCTALink: '/contact',
      primaryCTAPhone: config.contact.phone.display,
    },
    hero: {
      heroTitle: config.content.homeHero.title || `High Caliber Means\nHigh Quality Commercial Roofing`,
      heroSubtitle: config.content.homeHero.subtitle || `Trusted, local commercial roofing specialists. From metal roof restorations to spray foam roofing systems, we deliver meticulous workmanship, great value, and rapid response throughout South Carolina, North Carolina, Georgia & Tennessee.`,
      heroBackgroundImage: config.content.homeHero.backgroundImage || '/images/heroes/founders-roofing-construction-hero-homepage.webp',
      heroPrimaryButton: 'REQUEST A CONSULTATION',
      heroPrimaryButtonLink: '/contact',
      heroSecondaryButton: 'CALL US TODAY',
      heroSecondaryButtonLink: '/contact',
    },
    services: {
      sectionTitle: 'Our Services',
      sectionSubtitle: 'Expert commercial roofing solutions',
      serviceCards: [
        {
          title: 'Commercial Roof Repairs',
          description: 'Fix small problems before they become expensive. From ponding water to exposed seams, we handle all commercial roof repair needs.',
          icon: '/icons/repair.svg',
          link: '/services/commercial-roof-repairs',
        },
        {
          title: 'Metal Roof Restoration',
          description: 'Keep your metal roof resilient with professional restoration that provides moisture resistance, rust mitigation, and extended life.',
          icon: '/icons/repair.svg',
          link: '/services/metal-roof-restoration',
        },
        {
          title: 'Spray Foam Roofing System',
          description: 'Seamless, energy-efficient SPF roofing systems that reduce energy bills and provide long-term protection for your commercial property.',
          icon: '/icons/inspection.svg',
          link: '/services/spray-foam-roofing',
        },
        {
          title: 'Membrane Recovery System',
          description: 'A cost-effective alternative to full roof replacement. New membrane coatings installed over your existing roof to prevent leaks and extend its life.',
          icon: '/icons/replacement.svg',
          link: '/services/membrane-recovery',
        },
        {
          title: 'Commercial TPO Roofing',
          description: 'Professional TPO roofing installation and repair for commercial flat and low-slope roofs. Energy-efficient and durable.',
          icon: '/icons/replacement.svg',
          link: '/services/commercial-tpo-roofing',
        },
      ],
    },
    about: {
      eyebrow: 'WHO WE ARE',
      title: 'Your Trusted Commercial Roofing Partner',
      description: `At ${config.company.name}, we're committed to making your commercial property as safe, dry, and energy efficient as it can be. We put a lot of time and energy into training our team and staying on the cutting edge of today's modern commercial roofing solutions. Property owners throughout the Greenville-Spartanburg area turn to us for fast, reliable service, meticulous workmanship, and rapid response after severe weather events hit the Carolinas.`,
      serviceAreas: [config.geography.serviceArea.primary],
      image: '/images/services/home-about.webp',
      stats: [sharedStats[0], sharedStats[1], sharedStats[2]],
      testimonial: {
        text: 'When I look at a commercial roofing company there can\'t be any sacrifice when it comes to quality, that is why I recommend High Caliber Roofing. They are a company who uses a product that provides great value and top notch materials so your roof will last!',
        author: 'Tom R.',
        source: 'Google Review',
        rating: 5,
      },
      ctaText: 'MORE ABOUT US',
      ctaLink: '/about',
    },
    carousel: {
      title: 'Commercial Roofing Services That Protect Your Property',
      cards: [
        {
          title: 'Commercial Roof Repairs',
          subtitle: 'Expert repairs that fix problems early and protect your commercial property long-term.',
          image: '/images/services/roof-repair-after.webp',
          buttonText: 'LEARN MORE',
          buttonLink: '/services/commercial-roof-repairs',
        },
        {
          title: 'Metal Roof\nRestoration',
          subtitle: 'Professional restoration and coatings that extend the life of your metal roof.',
          image: '/images/services/metal-roof-restoration.webp',
          buttonText: 'LEARN MORE',
          buttonLink: '/services/metal-roof-restoration',
        },
        {
          title: 'Spray Foam Roofing System',
          subtitle: 'Energy-efficient SPF systems that reduce costs and provide lasting protection.',
          image: '/images/services/spray-foam-roofing.webp',
          buttonText: 'LEARN MORE',
          buttonLink: '/services/spray-foam-roofing',
        },
        {
          title: 'Membrane Recovery System',
          subtitle: 'Cost-effective membrane coatings installed over your existing roof structure.',
          image: '/images/services/roof-7063.webp',
          buttonText: 'LEARN MORE',
          buttonLink: '/services/membrane-recovery',
        },
        {
          title: 'Commercial TPO Roofing',
          subtitle: 'Durable, energy-efficient TPO systems built for lasting commercial performance.',
          image: '/images/services/tpo-roofing.webp',
          buttonText: 'LEARN MORE',
          buttonLink: '/services/commercial-tpo-roofing',
        },
      ],
    },
    whyChoose: {
      eyebrow: 'WHY CHOOSE US',
      title: 'Why High Caliber Roofs Is The Right Choice',
      description: `High Caliber Roofs takes pride in every project we undertake and we'll never cut corners. Your best interest is our #1 interest. We deliver accurate, honest estimates, fast turnaround on projects, and an emphasis on customer service throughout ${config.geography.serviceArea.primary}.`,
      features: [
        {
          title: 'Adept Project Management',
          description: `High Caliber Roofs manages every commercial roofing project with precision and care. From initial inspection to final coating, we coordinate every detail so your project is completed on time and within budget.`,
        },
        {
          title: 'Accurate, Honest Estimates',
          description: 'We provide transparent, detailed proposals with no hidden costs. You\'ll know exactly what to expect before any work begins. Our estimates reflect the true scope of work needed to protect your property.',
        },
        {
          title: 'Fast Turnaround & Rapid Response',
          description: 'We understand that commercial roof problems can\'t wait. High Caliber Roofs responds quickly to service requests and completes projects efficiently, minimizing disruption to your business operations.',
        },
      ],
      trustBadge: {
        title: `Trusted by ${config.social.rating.ratingCount}+ Property Owners Across ${config.geography.serviceArea.displayText}`,
        description: config.social.googleReviewBadge.text || `High Caliber Roofs has built its reputation through referrals from satisfied property owners who trust our work.`,
      },
      image: '/images/high-caliber/warehouse-roofing-project.webp',
      reviewCount: config.social.rating.ratingCount,
    },
    process: {
      eyebrow: 'HOW WE WORK',
      title: 'The High Caliber Process',
      description: 'Our proven process ensures your commercial roof gets the expert attention it deserves. We handle everything from initial inspection to final coating.',
      steps: [
        {
          title: 'Free Consultation & Inspection',
          description: 'We conduct a thorough inspection of your commercial roof, identify issues, and provide honest recommendations with no obligation.',
          icon: 'consultation',
        },
        {
          title: 'Surface Preparation',
          description: 'Pressure wash the roof with minimum 3,500 PSI to achieve a surface free of dirt, oil, grease, loose rust, and contaminants.',
          icon: 'inspection',
        },
        {
          title: 'Waterproofing & Sealing',
          description: 'Prime and waterproof all seams, fasteners, penetrations, and joints using kevlar fabric and specialized coatings for maximum protection.',
          icon: 'proposal',
        },
        {
          title: 'Top Coat Application',
          description: 'Apply top coat over the entire surface to provide UV protection, 85% reflectivity, and a tack-free, dirt-resistant finish.',
          icon: 'installation',
        },
      ],
      backgroundImage: '/images/sections/roof-coatings-nc.webp',
    },
    servicesOffered: {
      eyebrow: 'WHAT WE OFFER',
      title: `Why Property Owners Choose Us`,
      description: 'We solve real problems: leaking commercial roofs, rising energy costs, aging metal roofs, and deteriorating membranes. Our solutions are designed to extend roof life, reduce costs, and protect your commercial investment.',
      services: [
        'Commercial Roof Repairs',
        'Metal Roof Restoration',
        'Spray Foam Roofing System',
        'Membrane Recovery System',
        'Commercial TPO Roofing',
        'Roof Coating Systems',
      ],
      image: '/images/high-caliber/commercial-roofing-project-1702.webp',
    },
    statsBar: {
      stats: sharedStats,
      backgroundImage: '/images/sections/stats-bar-bg.webp',
    },
    latestProjects: {
      eyebrow: 'LATEST PROJECTS',
      title: 'Real Results for Real Property Owners',
      description: 'See how we\'ve helped commercial property owners eliminate leaks, reduce energy costs, and extend the life of their roofs. Every project is completed to the highest standards.',
      projects: [
        { location: '', title: 'Membrane Recovery', image: '/images/high-caliber/membrane-recovery-after.webp', link: '/work' },
        { location: '', title: 'Commercial Roofing', image: '/images/high-caliber/commercial-roofing-property.webp', link: '/work' },
        { location: '', title: 'Commercial Roof Project', image: '/images/high-caliber/commercial-roof-project-10.webp', link: '/work' },
      ],
    },
    testimonials: {
      sectionTitle: 'What Our Customers Say',
      sectionSubtitle: 'Real reviews from satisfied property owners',
      testimonials: [
        {
          text: 'When I look at a commercial roofing company there can\'t be any sacrifice when it comes to quality, that is why I recommend High Caliber Roofing. They are a company who uses a product that provides great value and top notch materials so your roof will last!',
          rating: parseFloat(config.social.rating.ratingValue) || 5,
          customerName: 'Tom R.',
          location: 'Spartanburg, SC',
          avatar: '/images/heroes/hero-background.webp',
        },
        {
          text: 'There is not another company with this type of service. Very professional and organized. Definitely recommend these guys.',
          rating: parseFloat(config.social.rating.ratingValue) || 5,
          customerName: 'Josh C.',
          location: 'Greenville, SC',
          avatar: '/images/heroes/hero-background.webp',
        },
        {
          text: 'High Caliber Roofs did an outstanding job restoring our commercial metal roof. The team was professional, efficient, and the quality of work exceeded our expectations. Highly recommend!',
          rating: parseFloat(config.social.rating.ratingValue) || 5,
          customerName: 'Robert M.',
          location: 'Anderson, SC',
          avatar: '/images/heroes/hero-background.webp',
        },
        {
          text: 'High Caliber Roofs repaired our commercial roof quickly and effectively. The spray foam application was seamless and has already reduced our energy costs. Very impressed with their work.',
          rating: parseFloat(config.social.rating.ratingValue) || 5,
          customerName: 'Sarah K.',
          location: 'Charlotte, NC',
          avatar: '/images/heroes/hero-background.webp',
        },
        {
          text: 'Professional commercial roofing company. They completed our membrane recovery system on time and within budget. The work quality is excellent and we haven\'t had any issues since.',
          rating: parseFloat(config.social.rating.ratingValue) || 5,
          customerName: 'David L.',
          location: 'Columbia, SC',
          avatar: '/images/heroes/hero-background.webp',
        },
        {
          text: 'High Caliber Roofs provided fair pricing and quality workmanship on our commercial property. Their coating system has held up perfectly through multiple storms.',
          rating: parseFloat(config.social.rating.ratingValue) || 5,
          customerName: 'Michael T.',
          location: 'Asheville, NC',
          avatar: '/images/heroes/hero-background.webp',
        },
        {
          text: 'Excellent commercial roofing service. They handled our TPO roof repair with minimal disruption to our business operations. Quality work and great communication throughout.',
          rating: parseFloat(config.social.rating.ratingValue) || 5,
          customerName: 'Karen W.',
          location: 'Knoxville, TN',
          avatar: '/images/heroes/hero-background.webp',
        },
      ],
    },
    contact: {
      sectionTitle: 'Get Your Free Estimate Today',
      sectionSubtitle: 'Contact us for a no-obligation consultation',
      contactFormTitle: 'Request a Free Estimate',
    },
    finalCTA: {
      title: 'Ready to Protect Your Commercial Property?',
      description: 'Don\'t wait for the next leak or costly emergency repair. Get a free, no-obligation roof consultation and discover how we can extend the life of your commercial roof. Call today or request your free estimate.',
      buttonText: 'GET STARTED',
      buttonLink: '/contact',
      backgroundImage: '/images/sections/final-cta-bg.webp',
    },
    footer: {
      companyTagline: config.company.slogan || `Your trusted partner for quality commercial roofing solutions in ${config.geography.serviceArea.primary}`,
      copyrightText: `© ${new Date().getFullYear()} ${config.company.name}. All rights reserved.`,
      privacyPolicyLink: '/privacy-policy',
      termsOfServiceLink: '/terms-of-service',
      sections: [
        {
          title: 'Company',
          links: [
            { label: 'About Us', href: '/about' },
            { label: 'Recent Projects', href: '/work' },
          ],
        },
        {
          title: 'Services',
          links: [
            { label: 'Commercial Roof Repairs', href: '/services/commercial-roof-repairs' },
            { label: 'Metal Roof Restoration', href: '/services/metal-roof-restoration' },
            { label: 'Spray Foam Roofing', href: '/services/spray-foam-roofing' },
            { label: 'Membrane Recovery', href: '/services/membrane-recovery' },
            { label: 'Commercial TPO Roofing', href: '/services/commercial-tpo-roofing' },
          ],
        },
      ],
      contactInfo: {
        phone: config.contact.phone.display,
        email: config.contact.email,
        hours: config.company.openingHours,
        address: fullAddress,
        googleMapsLink: config.contact.googleMapsLink || '',
        googleMapsEmbedUrl: config.contact.googleMapsEmbedUrl || '',
      },
      socialMedia: {
        facebook: config.social?.socialMedia?.facebook || '',
        instagram: config.social?.socialMedia?.instagram || '',
        twitter: config.social?.socialMedia?.twitter || '',
        linkedin: config.social?.socialMedia?.linkedin || '',
        googleReviewLink: (config.social as Record<string, unknown>)?.googleReviewLink as string || '',
      },
    },
    aboutPage: {
      hero: {
        title: `We Have a Solution for Your Roofing Needs`,
        subtitle: `Carolina's trusted source for commercial roofing. Quality, integrity, and protecting your property investment are our foundation.`,
        backgroundImage: '/images/heroes/spartanburg_roofing.webp',
        primaryButtonText: 'REQUEST A CONSULTATION',
        primaryButtonLink: '/contact',
        secondaryButtonText: 'CALL US TODAY',
        secondaryButtonLink: `tel:${config.contact.phone.link}`,
      },
      story: {
        eyebrow: 'WHO WE ARE',
        title: 'Your Commercial Roofing Partner',
        description: config.company.description || `Since its founding, High Caliber Roofs has helped property owners in the South-Eastern area, including South Carolina, North Carolina, Georgia and Tennessee to achieve their goals with the best roofing repair, maintenance, and installation services in the area. As a local roofing contractor, we are dedicated to getting the highest performance and most years out of your roof, getting you more money for your investment and making your property look better than ever.

Our team is equipped to handle everything from minor repairs to full roof recovery systems, backed by long term non-prorated warranties to extend the life of your existing roof. High Caliber Roofs is attuned to your commercial roofing needs and strives to exceed your expectations.`,
        ctaText: 'CONTACT US',
        ctaLink: '/contact',
        image: '/images/services/membrane-recovery-roof-commercial.webp',
      },
    },
  };

  return data;
}
