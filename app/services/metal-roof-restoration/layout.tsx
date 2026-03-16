import { generatePageMetadata } from '@/lib/load-seo';

export const metadata = generatePageMetadata('services/metal-roof-restoration');

const siteUrl = 'https://highcaliberroofs.com';

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/services/metal-roof-restoration#service`,
  name: 'Metal Roof Restoration',
  serviceType: 'Metal Roof Restoration',
  description: 'Professional metal roof restoration and coating systems that extend roof life, stop rust, prevent leaks, and improve energy efficiency. Our coatings provide moisture resistance, UV protection, and 85% reflectivity for commercial metal roofs.',
  url: `${siteUrl}/services/metal-roof-restoration`,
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
      description: 'Free inspection. Custom quotes based on scope of work.',
    },
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services/metal-roof-restoration` },
    { '@type': 'ListItem', position: 3, name: 'Metal Roof Restoration', item: `${siteUrl}/services/metal-roof-restoration` },
  ],
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${siteUrl}/services/metal-roof-restoration#webpage`,
  url: `${siteUrl}/services/metal-roof-restoration`,
  name: 'Metal Roof Restoration | High Caliber Roofs | SC, NC, GA & TN',
  isPartOf: { '@id': `${siteUrl}/#website` },
  about: { '@id': `${siteUrl}/services/metal-roof-restoration#service` },
};

export default function MetalRoofRestorationLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      {children}
    </>
  );
}
