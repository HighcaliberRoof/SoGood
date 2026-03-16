import { generatePageMetadata } from '@/lib/load-seo';
import fs from 'fs';
import path from 'path';

export const metadata = generatePageMetadata('about');

function getConfig() {
  const configPath = path.join(process.cwd(), 'High_Caliber_Roofs_config.json');
  const configContent = fs.readFileSync(configPath, 'utf-8');
  return JSON.parse(configContent);
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const config = getConfig();
  const siteUrl = config.seo?.siteUrl || 'https://highcaliberroofs.com';
  
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteUrl}/about`,
    name: config.company.name,
    legalName: config.company.legalName,
    description: `Commercial roofing contractor serving ${config.geography.serviceArea.primary}. Expert commercial roof restoration, repair, metal roof restoration, spray foam roofing, and membrane recovery systems.`,
    url: `${siteUrl}/about`,
    telephone: config.contact.phone.display,
    email: config.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: config.contact.address.streetAddress,
      addressLocality: config.contact.address.addressLocality,
      addressRegion: config.contact.address.addressRegion,
      postalCode: config.contact.address.postalCode,
      addressCountry: config.contact.address.addressCountry,
    },
    geo: config.contact.geoCoordinates.latitude && config.contact.geoCoordinates.longitude ? {
      '@type': 'GeoCoordinates',
      latitude: config.contact.geoCoordinates.latitude,
      longitude: config.contact.geoCoordinates.longitude,
    } : undefined,
    areaServed: [
      {
        '@type': 'City',
        name: 'Spartanburg',
        addressRegion: 'SC',
      },
      {
        '@type': 'City',
        name: 'Greenville',
        addressRegion: 'SC',
      },
      {
        '@type': 'City',
        name: 'Anderson',
        addressRegion: 'SC',
      },
      {
        '@type': 'City',
        name: 'Columbia',
        addressRegion: 'SC',
      },
      {
        '@type': 'City',
        name: 'Charleston',
        addressRegion: 'SC',
      },
      {
        '@type': 'City',
        name: 'Charlotte',
        addressRegion: 'NC',
      },
      {
        '@type': 'City',
        name: 'Asheville',
        addressRegion: 'NC',
      },
      {
        '@type': 'City',
        name: 'Knoxville',
        addressRegion: 'TN',
      },
      {
        '@type': 'City',
        name: 'Dalton',
        addressRegion: 'GA',
      },
    ],
    priceRange: '$$',
    image: `${siteUrl}${config.branding.logo.header?.path || config.branding.logo.path}`,
    logo: `${siteUrl}${config.branding.logo.header?.path || config.branding.logo.path}`,
    aggregateRating: config.social?.rating ? {
      '@type': 'AggregateRating',
      ratingValue: config.social.rating.ratingValue,
      reviewCount: config.social.rating.ratingCount,
      bestRating: config.social.rating.bestRating,
      worstRating: config.social.rating.worstRating,
    } : undefined,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    sameAs: [
      config.social?.socialMedia?.facebook || '',
      config.social?.socialMedia?.instagram || '',
      config.social?.socialMedia?.linkedin || '',
    ].filter(Boolean),
  };

  if (!structuredData.geo) {
    delete structuredData.geo;
  }
  if (!structuredData.aggregateRating) {
    delete structuredData.aggregateRating;
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {children}
    </>
  );
}
