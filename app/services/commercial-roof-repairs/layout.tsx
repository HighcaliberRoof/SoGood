import { generatePageMetadata } from '@/lib/load-seo';

export const metadata = generatePageMetadata('services/commercial-roof-repairs');

const siteUrl = 'https://highcaliberroofs.com';

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/services/commercial-roof-repairs#service`,
  name: 'Commercial Roof Repairs',
  serviceType: 'Commercial Roof Repair',
  description: 'Expert commercial roof repair services for all system types including TPO, EPDM, PVC, metal, and single-ply membranes. We fix ponding water, exposed seams, blisters, loose fasteners, punctures, and leaks. Free inspections available.',
  url: `${siteUrl}/services/commercial-roof-repairs`,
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
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Commercial Roof Repair Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Roll Roofing Restoration' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'EPDM Restoration' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Single Ply Restoration System' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Membrane Restoration System' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Fabric Reinforced Coating System' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Spray Foam Coating System' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Metal Roof Restoration' } },
    ],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services/commercial-roof-repairs` },
    { '@type': 'ListItem', position: 3, name: 'Commercial Roof Repairs', item: `${siteUrl}/services/commercial-roof-repairs` },
  ],
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${siteUrl}/services/commercial-roof-repairs#webpage`,
  url: `${siteUrl}/services/commercial-roof-repairs`,
  name: 'Commercial Roof Repairs | High Caliber Roofs | SC, NC, GA & TN',
  isPartOf: { '@id': `${siteUrl}/#website` },
  about: { '@id': `${siteUrl}/services/commercial-roof-repairs#service` },
  breadcrumb: { '@id': `${siteUrl}/services/commercial-roof-repairs#breadcrumb` },
};

export default function CommercialRoofRepairsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      {children}
    </>
  );
}
