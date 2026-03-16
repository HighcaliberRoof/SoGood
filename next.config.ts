import type { NextConfig } from "next";
import fs from 'fs';
import path from 'path';

// Load config for site URL
function getConfig() {
  const configPath = path.join(process.cwd(), 'High_Caliber_Roofs_config.json');
  const configContent = fs.readFileSync(configPath, 'utf-8');
  return JSON.parse(configContent);
}

const config = getConfig();
const siteUrl = new URL(config.seo.siteUrl);

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      // Page renames
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/contact-us/', destination: '/contact', permanent: true },
      { source: '/recent-projects', destination: '/work', permanent: true },
      { source: '/recent-projects/', destination: '/work', permanent: true },
      { source: '/terms-conditions', destination: '/terms-of-service', permanent: true },
      { source: '/terms-conditions/', destination: '/terms-of-service', permanent: true },
      // Services moved under /services/
      { source: '/commercial-roof-repairs', destination: '/services/commercial-roof-repairs', permanent: true },
      { source: '/commercial-roof-repairs/', destination: '/services/commercial-roof-repairs', permanent: true },
      { source: '/metal-roof-restoration', destination: '/services/metal-roof-restoration', permanent: true },
      { source: '/metal-roof-restoration/', destination: '/services/metal-roof-restoration', permanent: true },
      { source: '/spray-foam-roofing-system', destination: '/services/spray-foam-roofing', permanent: true },
      { source: '/spray-foam-roofing-system/', destination: '/services/spray-foam-roofing', permanent: true },
      { source: '/membrane-recovery-system', destination: '/services/membrane-recovery', permanent: true },
      { source: '/membrane-recovery-system/', destination: '/services/membrane-recovery', permanent: true },
      // Old location page → homepage
      { source: '/roofing-contractor-in-boiling-springs-sc', destination: '/', permanent: true },
      { source: '/roofing-contractor-in-boiling-springs-sc/', destination: '/', permanent: true },
      // Old deal/coupon page → contact
      { source: '/save', destination: '/contact', permanent: true },
      { source: '/save/', destination: '/contact', permanent: true },
      // Old blog posts & misc → homepage
      { source: '/hello-world', destination: '/', permanent: true },
      { source: '/hello-world/', destination: '/', permanent: true },
      { source: '/category/uncategorized', destination: '/', permanent: true },
      { source: '/category/uncategorized/', destination: '/', permanent: true },
      { source: '/va-du-mar-mcmillan-park-in-boiling-springs-sc-a-great-place-to-spend-a-day-with-the-family', destination: '/', permanent: true },
      { source: '/va-du-mar-mcmillan-park-in-boiling-springs-sc-a-great-place-to-spend-a-day-with-the-family/', destination: '/', permanent: true },
      { source: '/how-to-install-a-roof-the-ultimate-guide', destination: '/', permanent: true },
      { source: '/how-to-install-a-roof-the-ultimate-guide/', destination: '/', permanent: true },
      { source: '/cowpens-sc-a-small-town-with-a-big-history', destination: '/', permanent: true },
      { source: '/cowpens-sc-a-small-town-with-a-big-history/', destination: '/', permanent: true },
      { source: '/otter-creek-waterpark-in-boiling-springs-sc-a-fun-and-exciting-place-to-spend-the-day', destination: '/', permanent: true },
      { source: '/otter-creek-waterpark-in-boiling-springs-sc-a-fun-and-exciting-place-to-spend-the-day/', destination: '/', permanent: true },
      { source: '/albino-skunk-music-festival-in-boiling-springs-sc-a-unique-southern-event', destination: '/', permanent: true },
      { source: '/albino-skunk-music-festival-in-boiling-springs-sc-a-unique-southern-event/', destination: '/', permanent: true },
    ];
  },
  images: {
    domains: [siteUrl.hostname],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: siteUrl.hostname,
      },
    ],
  },
};

export default nextConfig;
