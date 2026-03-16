import fs from 'fs';
import path from 'path';

export interface SEOData {
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
}

function extractValue(content: string, key: string): string {
  const regex = new RegExp(`\\*\\*${key}\\*\\*:\\s*(.+)`, 'i');
  const match = content.match(regex);
  return match ? match[1].trim() : '';
}

export function loadSEO(pagePath: string): SEOData {
  const filePath = path.join(process.cwd(), 'data', 'seo', `${pagePath}.md`);

  try {
    const fileContent = fs.readFileSync(filePath, 'utf-8');

    return {
      title: extractValue(fileContent, 'title'),
      description: extractValue(fileContent, 'description'),
      keywords: extractValue(fileContent, 'keywords'),
      ogTitle: extractValue(fileContent, 'ogTitle'),
      ogDescription: extractValue(fileContent, 'ogDescription'),
      ogImage: extractValue(fileContent, 'ogImage'),
    };
  } catch (error) {
    // Return defaults if file not found
    return {
      title: 'High Caliber Roofs',
      description: 'Professional commercial roofing services in SC, NC, GA & TN.',
      keywords: 'commercial roofing, roof restoration, roof repair, South Carolina, commercial roofing contractor',
      ogTitle: 'High Caliber Roofs',
      ogDescription: 'Professional commercial roofing services in SC, NC, GA & TN.',
      ogImage: '/images/commercial-roofing-property.webp',
    };
  }
}

// Helper to generate metadata for Next.js pages
export function generatePageMetadata(pagePath: string) {
  const seo = loadSEO(pagePath);
  
  // Load config for site URL
  const configPath = path.join(process.cwd(), 'High_Caliber_Roofs_config.json');
  let siteUrl = 'https://highcaliberroofs.com';
  try {
    const configContent = fs.readFileSync(configPath, 'utf-8');
    const config = JSON.parse(configContent);
    siteUrl = config.seo?.siteUrl || siteUrl;
  } catch (error) {
    // Use default if config not found
  }

  // Convert relative OG image path to absolute URL
  const ogImageUrl = seo.ogImage.startsWith('http') 
    ? seo.ogImage 
    : `${siteUrl}${seo.ogImage.startsWith('/') ? '' : '/'}${seo.ogImage}`;

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: `${siteUrl}/${pagePath === 'home' ? '' : pagePath}`,
    },
    openGraph: {
      title: seo.ogTitle,
      description: seo.ogDescription,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: seo.ogTitle,
        },
      ],
      url: `${siteUrl}/${pagePath === 'home' ? '' : pagePath}`,
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.ogTitle,
      description: seo.ogDescription,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
