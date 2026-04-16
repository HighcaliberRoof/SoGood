'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    initNumberPool?: () => void;
  }
}

/**
 * GHL number_pool.js only runs initNumberPool() on first DOMContentLoaded.
 * Next.js App Router client navigations mount new tel: links without a full reload,
 * so we re-run the pool after each route change once the new DOM is painted.
 */
export default function GhlNumberPoolRouteSync() {
  const pathname = usePathname();
  const isFirstRoute = useRef(true);

  useEffect(() => {
    if (isFirstRoute.current) {
      isFirstRoute.current = false;
      return;
    }

    const run = () => {
      if (typeof window.initNumberPool === 'function') {
        window.initNumberPool();
      }
    };

    // Let React commit route content; pool script walks document.body.
    const t1 = window.setTimeout(() => {
      requestAnimationFrame(() => {
        run();
        if (typeof window.initNumberPool !== 'function') {
          window.setTimeout(run, 400);
        }
      });
    }, 0);

    return () => window.clearTimeout(t1);
  }, [pathname]);

  return null;
}
