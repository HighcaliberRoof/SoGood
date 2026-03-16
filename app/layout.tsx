import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyCallButton from "@/components/StickyCallButton";
import QuoteModalProvider from "@/components/QuoteModalProvider";
import { RecaptchaProvider } from "@/components/RecaptchaProvider";
import GoogleAdsTracking from "@/components/GoogleAdsTracking";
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
      </head>
      <body className={`${poppins.variable} font-sans antialiased`} style={{ fontFamily: 'var(--font-poppins)' }}>
        <RecaptchaProvider>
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
      </body>
    </html>
  );
}
