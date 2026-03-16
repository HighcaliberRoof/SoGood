import { generatePageMetadata } from '@/lib/load-seo';

export const metadata = generatePageMetadata('work');

const siteUrl = 'https://highcaliberroofs.com';

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Recent Projects', item: `${siteUrl}/work` },
  ],
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${siteUrl}/work#webpage`,
  url: `${siteUrl}/work`,
  name: 'Recent Commercial Roofing Projects | High Caliber Roofs | SC, NC, GA & TN',
  description: 'Portfolio of completed commercial roofing projects by High Caliber Roofs across South Carolina, North Carolina, Georgia & Tennessee. Metal roof restoration, spray foam roofing, membrane recovery, TPO roofing, and more.',
  isPartOf: { '@id': `${siteUrl}/#website` },
  about: { '@id': `${siteUrl}/#organization` },
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      {children}
    </>
  );
}





