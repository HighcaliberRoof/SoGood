import { loadSiteData } from '@/lib/load-data';
import AboutPageClient from './AboutPageClient';

export default function AboutPage() {
  const data = loadSiteData();

  return <AboutPageClient data={data} />;
}
