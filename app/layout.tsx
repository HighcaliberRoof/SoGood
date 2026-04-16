import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyCallButton from "@/components/StickyCallButton";
import QuoteModalProvider from "@/components/QuoteModalProvider";
import { RecaptchaProvider } from "@/components/RecaptchaProvider";
import GoogleAdsTracking from "@/components/GoogleAdsTracking";
import GhlNumberPoolRouteSync from "@/components/GhlNumberPoolRouteSync";
import { loadSiteData } from "@/lib/load-data";
import fs from 'fs';
import path from 'path';

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

// Load config for metadata
function getConfig() {
  const configPath = path.join(process.cwd(), 'High_Caliber_Roofs_config.json');
  const configContent = fs.readFileSync(configPath, 'utf-8');
  return JSON.parse(configContent);
}

const config = getConfig();

export const metadata: Metadata = {
  title: config.seo.siteTitle || `Commercial Roofing SC, NC, GA & TN | ${config.company.name} | Free Estimates`,
  description: config.seo.metaDescription || `Expert commercial roof restoration, repair, and coating services throughout South Carolina, North Carolina, Georgia & Tennessee. Metal roof restoration, spray foam roofing, membrane recovery systems. Free estimates available.`,
  keywords: config.seo.keywords || `commercial roofing, commercial roof repair, commercial roof restoration, metal roof restoration, spray foam roofing, membrane recovery system, commercial TPO roofing, commercial roofing contractor, Spartanburg SC, Greenville SC`,
  metadataBase: new URL(config.seo.siteUrl),
  openGraph: {
    title: config.seo.siteTitle || `Commercial Roofing SC, NC, GA & TN | ${config.company.name}`,
    description: config.seo.metaDescription || `Trusted commercial roofing contractor serving South Carolina, North Carolina, Georgia & Tennessee. Expert roof restoration, repair, and coating services. Free estimates available.`,
    url: config.seo.siteUrl,
    siteName: config.company.name,
    images: [
      {
        url: config.seo.ogImage.url || '/images/og-image.webp',
        width: config.seo.ogImage.width || 1200,
        height: config.seo.ogImage.height || 630,
        alt: config.seo.ogImage.alt || `${config.company.name} Logo`,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: config.seo.siteTitle || `Commercial Roofing ${config.geography.serviceArea.displayText} | ${config.company.name}`,
    description: config.seo.metaDescription || `Trusted commercial roofing contractor in ${config.geography.serviceArea.primary}. Expert roof restoration, repair, and coating services. Free estimates available.`,
    images: [config.seo.ogImage.url || '/images/og-image.webp'],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: config.seo.siteUrl,
  },
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

const siteUrl = config.seo?.siteUrl || 'https://highcaliberroofs.com';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'RoofingContractor'],
  '@id': `${siteUrl}/#organization`,
  name: config.company.name,
  legalName: config.company.legalName,
  url: siteUrl,
  logo: {
    '@type': 'ImageObject',
    url: `${siteUrl}${config.branding.logo.header?.path || config.branding.logo.path}`,
    width: 300,
    height: 146,
  },
  image: `${siteUrl}${config.branding.logo.header?.path || config.branding.logo.path}`,
  description: `Commercial roofing contractor serving ${config.geography.serviceArea.primary}. Expert commercial roof restoration, repair, metal roof restoration, spray foam roofing, and membrane recovery systems. Licensed, insured, 5-star rated.`,
  telephone: config.contact.phone.display,
  email: config.contact.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: config.contact.address.addressLocality,
    addressRegion: config.contact.address.addressRegion,
    postalCode: config.contact.address.postalCode,
    addressCountry: config.contact.address.addressCountry,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: config.contact.geoCoordinates.latitude,
    longitude: config.contact.geoCoordinates.longitude,
  },
  areaServed: [
    { '@type': 'State', name: 'South Carolina' },
    { '@type': 'State', name: 'North Carolina' },
    { '@type': 'State', name: 'Georgia' },
    { '@type': 'State', name: 'Tennessee' },
  ],
  openingHours: 'Mo-Su 00:00-23:59',
  priceRange: '$$',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: config.social.rating.ratingValue,
    reviewCount: config.social.rating.ratingCount,
    bestRating: config.social.rating.bestRating,
    worstRating: config.social.rating.worstRating,
  },
  sameAs: [
    config.social?.socialMedia?.instagram,
    config.social?.socialMedia?.facebook,
    config.social?.socialMedia?.linkedin,
  ].filter(Boolean),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Commercial Roofing Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Commercial Roof Repairs', url: `${siteUrl}/services/commercial-roof-repairs` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Metal Roof Restoration', url: `${siteUrl}/services/metal-roof-restoration` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Spray Foam Roofing System', url: `${siteUrl}/services/spray-foam-roofing` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Membrane Recovery System', url: `${siteUrl}/services/membrane-recovery` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Commercial TPO Roofing', url: `${siteUrl}/services/commercial-tpo-roofing` } },
    ],
  },
};

const webSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  url: siteUrl,
  name: config.company.name,
  description: config.seo.metaDescription,
  publisher: { '@id': `${siteUrl}/#organization` },
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: `${siteUrl}/?s={search_term_string}` },
    'query-input': 'required name=search_term_string',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteData = loadSiteData();

  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
        />
        {/* Google Tag Manager */}
        <Script
          id="gtm-head"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-N4QF5RR2');`,
          }}
        />
        {/* Microsoft Clarity — bootstrap required before https://www.clarity.ms/tag/… runs. If Clarity is also in GTM, remove one (duplicate causes init errors). */}
        <Script
          id="clarity-bootstrap"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","vx8g7f0t68");`,
          }}
        />
      </head>
      <body className={`${poppins.variable} font-sans antialiased`} style={{ fontFamily: 'var(--font-poppins)' }}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N4QF5RR2"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* ClickCease */}
        <Script src="https://www.clickcease.com/monitor/stat.js" strategy="afterInteractive" />
        <noscript>
          <a href="https://www.clickcease.com" rel="nofollow">
            <img src="https://monitor.clickcease.com" alt="ClickCease" />
          </a>
        </noscript>
        <RecaptchaProvider>
        <GhlNumberPoolRouteSync />
        <GoogleAdsTracking />
        <QuoteModalProvider>
        <Header
          companyName={siteData.companyInfo.companyName}
          companyPhone={siteData.companyInfo.companyPhone}
          companyEmail={siteData.companyInfo.companyEmail}
          serviceArea={siteData.companyInfo.topBarServiceArea || siteData.companyInfo.serviceArea}
          logoPath={siteData.logo.logoPath}
          logoAlt={siteData.logo.logoAlt}
          navigation={siteData.navigation}
          ctaText={siteData.cta.primaryCTA}
          ctaLink={siteData.cta.primaryCTALink}
          socialMedia={siteData.footer.socialMedia}
        />
        <main className="pt-[104px] sm:pt-[120px] lg:pt-[136px]">{children}</main>
        <Footer
          companyName={siteData.companyInfo.companyName}
          companyTagline={siteData.footer.companyTagline}
          copyrightText={siteData.footer.copyrightText}
          logoPath={siteData.logo.footerLogoPath || siteData.logo.logoPath}
          logoAlt={siteData.logo.footerLogoAlt || siteData.logo.logoAlt}
          sections={siteData.footer.sections}
          contactInfo={siteData.footer.contactInfo}
          socialMedia={siteData.footer.socialMedia}
          privacyPolicyLink={siteData.footer.privacyPolicyLink}
          termsOfServiceLink={siteData.footer.termsOfServiceLink}
        />
        <StickyCallButton phone={siteData.companyInfo.companyPhone} />
        </QuoteModalProvider>
        </RecaptchaProvider>
        {/* GHL Number Pool — deferred so it runs after GTM/Clarity bootstrap */}
        <Script src="https://backend.leadconnectorhq.com/appengine/loc/6MJJkXKDfI5xwVq9nWMS/pool/6ZVsp9fRKRh4fznqaec1/number_pool.js" strategy="lazyOnload" />
        <Script src="https://backend.leadconnectorhq.com/appengine/js/user_session.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
