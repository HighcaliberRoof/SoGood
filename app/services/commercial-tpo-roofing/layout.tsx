import { generatePageMetadata } from '@/lib/load-seo';

export const metadata = generatePageMetadata('services/commercial-tpo-roofing');

const siteUrl = 'https://highcaliberroofs.com';

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/services/commercial-tpo-roofing#service`,
  name: 'Commercial TPO Roofing',
  serviceType: 'Commercial TPO Roofing Installation and Repair',
  description: 'Professional TPO (Thermoplastic Polyolefin) roofing installation and repair for commercial flat and low-slope roofs. TPO roofing provides energy-efficient, durable, and weather-resistant protection for commercial properties.',
  url: `${siteUrl}/services/commercial-tpo-roofing`,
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
      description: 'Free inspection and estimate. Custom quotes based on roof size and scope.',
    },
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services/commercial-tpo-roofing` },
    { '@type': 'ListItem', position: 3, name: 'Commercial TPO Roofing', item: `${siteUrl}/services/commercial-tpo-roofing` },
  ],
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${siteUrl}/services/commercial-tpo-roofing#webpage`,
  url: `${siteUrl}/services/commercial-tpo-roofing`,
  name: 'Commercial TPO Roofing | High Caliber Roofs | SC, NC, GA & TN',
  isPartOf: { '@id': `${siteUrl}/#website` },
  about: { '@id': `${siteUrl}/services/commercial-tpo-roofing#service` },
};

export default function CommercialTPORoofingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      {children}
    </>
  );
}
