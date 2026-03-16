/**
 * Google Ads offline conversion tracking
 * Captures gclid, wbraid, gbraid, and UTM params from URL for conversion attribution
 */

const STORAGE_KEY = '_gads_conv';

export interface GoogleAdsParams {
  gclid?: string;
  wbraid?: string;
  gbraid?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_keyword?: string;
  utm_matchtype?: string;
  campaign_id?: string;
  ad_group_id?: string;
  ad_id?: string;
  lpurl?: string;
}

const TRACKING_PARAMS = [
  'gclid',
  'wbraid',
  'gbraid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_keyword',
  'utm_matchtype',
  'campaign_id',
  'ad_group_id',
  'ad_id',
] as const;

function getFromStorage(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function setInStorage(value: string) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Storage full or disabled
  }
}

/**
 * Extract Google Ads params from current URL
 */
export function captureFromUrl(): GoogleAdsParams | null {
  if (typeof window === 'undefined') return null;

  const params = new URLSearchParams(window.location.search);
  const result: Record<string, string> = {};

  for (const key of TRACKING_PARAMS) {
    const value = params.get(key);
    if (value) result[key] = value;
  }

  // Store landing page URL
  if (Object.keys(result).length > 0) {
    result.lpurl = window.location.href.split('?')[0];
  }

  return Object.keys(result).length > 0 ? (result as GoogleAdsParams) : null;
}

/**
 * Store params in localStorage (overwrites existing if new params present)
 */
export function storeParams(params: GoogleAdsParams) {
  if (Object.keys(params).length === 0) return;
  setInStorage(JSON.stringify(params));
}

/**
 * Get stored params from localStorage (for form submission)
 */
export function getStoredParams(): GoogleAdsParams | null {
  const raw = getFromStorage();
  if (!raw) return null;
  try {
    return JSON.parse(raw) as GoogleAdsParams;
  } catch {
    return null;
  }
}

/**
 * Capture from URL and store if any tracking params present
 */
export function captureAndStore() {
  const params = captureFromUrl();
  if (params) {
    storeParams(params);
  }
}
