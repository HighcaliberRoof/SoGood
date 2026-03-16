import { generatePageMetadata } from '@/lib/load-seo';

export const metadata = generatePageMetadata('services/membrane-recovery');

const siteUrl = 'https://highcaliberroofs.com';

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/services/membrane-recovery#service`,
  name: 'Membrane Recovery System',
  serviceType: 'Commercial Roof Membrane Recovery',
  description: 'Cost-effective membrane recovery systems installed over existing commercial roofs as an alternative to full replacement. New membrane coatings extend roof life, prevent leaks, and protect your investment without the cost and disruption of a complete tear-off and replacement.',
  url: `${siteUrl}/services/membrane-recovery`,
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
      description: 'Free inspection. Typically more cost-effective than full roof replacement.',
    },
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services/membrane-recovery` },
    { '@type': 'ListItem', position: 3, name: 'Membrane Recovery System', item: `${siteUrl}/services/membrane-recovery` },
  ],
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${siteUrl}/services/membrane-recovery#webpage`,
  url: `${siteUrl}/services/membrane-recovery`,
  name: 'Membrane Recovery System | High Caliber Roofs | SC, NC, GA & TN',
  isPartOf: { '@id': `${siteUrl}/#website` },
  about: { '@id': `${siteUrl}/services/membrane-recovery#service` },
};

export default function MembraneRecoveryLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      {children}
    </>
  );
}
