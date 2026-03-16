import { generatePageMetadata } from '@/lib/load-seo';

export const metadata = generatePageMetadata('services/spray-foam-roofing');

const siteUrl = 'https://highcaliberroofs.com';

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/services/spray-foam-roofing#service`,
  name: 'Spray Foam Roofing System (SPF)',
  serviceType: 'Spray Polyurethane Foam Roofing',
  description: 'Seamless spray polyurethane foam (SPF) roofing systems for commercial properties. SPF roofing provides a protective barrier that conforms to any shape, permanently adheres to the roof, eliminates leaks, and reduces energy costs through thermal remittance. Lifespan of 30+ years. Can be applied directly over existing roofing material with no tear-off required.',
  url: `${siteUrl}/services/spray-foam-roofing`,
  provider: {
    '@type': 'LocalBusiness',
    '@id': `${siteUrl}/#organization`,
    name: 'High Caliber Roofs',
  },
  areaServed: [
    { '@type': 'State', name: 'South Carolina' },
    { '@type': 'State', name: 'North Carolina' },
    { '@type': 'State', name: 'Georgia' },
    { '@type': 'State', name: 'Tennessee' },
  ],
  offers: {
    '@type': 'Offer',
    availability: 'https://schema.org/InStock',
    priceSpecification: {
      '@type': 'PriceSpecification',
      priceCurrency: 'USD',
      description: 'Free consultation. Custom quotes based on roof size and scope.',
    },
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Spray Foam Roofing Benefits',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SPF Application Over Existing Roof' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'UV-Protective Top Coating' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Drainage Contour Creation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Skylight and HVAC Sealing' } },
    ],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services/spray-foam-roofing` },
    { '@type': 'ListItem', position: 3, name: 'Spray Foam Roofing System', item: `${siteUrl}/services/spray-foam-roofing` },
  ],
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${siteUrl}/services/spray-foam-roofing#webpage`,
  url: `${siteUrl}/services/spray-foam-roofing`,
  name: 'Spray Foam Roofing System (SPF) | High Caliber Roofs | SC, NC, GA & TN',
  isPartOf: { '@id': `${siteUrl}/#website` },
  about: { '@id': `${siteUrl}/services/spray-foam-roofing#service` },
};

export default function SprayFoamRoofingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      {children}
    </>
  );
}
