'use client';

import { useEffect } from 'react';
import { captureAndStore } from '@/lib/google-ads-tracking';

/**
 * Captures gclid, wbraid, gbraid, and UTM params from URL on page load.
 * Stores in cookie for 90 days so they're available when user submits a form.
 * Add to layout so it runs on every page.
 */
export default function GoogleAdsTracking() {
  useEffect(() => {
    captureAndStore();
  }, []);

  return null;
}
