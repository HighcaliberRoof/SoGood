import { loadSiteData } from '@/lib/load-data';
import WorkPageClient from './WorkPageClient';

export default function WorkPage() {
  const data = loadSiteData();
  
  return <WorkPageClient data={data} />;
}
