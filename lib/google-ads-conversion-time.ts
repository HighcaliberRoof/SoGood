/**
 * Google Ads offline conversion import expects a click conversion time as:
 *   yyyy-MM-dd HH:mm:ss±HH:mm
 * in the Google Ads account's time zone.
 *
 * Fixed to UTC−05:00 (Google Ads style “(GMT-05:00) …”) via IANA `Etc/GMT+5`.
 * We always send ISO 8601 UTC as well for Zapier / other tools.
 */
const GOOGLE_ADS_ACCOUNT_TIMEZONE_IANA = 'Etc/GMT+5';
const GOOGLE_ADS_ACCOUNT_TIMEZONE_LABEL = '(GMT-05:00) Central Time';

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/** e.g. +05:30 or -04:00 for `date` interpreted in `timeZone` (IANA). */
function offsetForTimeZone(date: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'longOffset',
  }).formatToParts(date);
  const raw = parts.find((p) => p.type === 'timeZoneName')?.value ?? 'GMT+00:00';
  const m = raw.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
  if (!m) return '+00:00';
  const sign = m[1];
  const h = pad2(parseInt(m[2], 10));
  const min = pad2(parseInt(m[3] ?? '0', 10));
  return `${sign}${h}:${min}`;
}

/**
 * Wall time in `timeZone` plus offset suffix, as used by Google offline conversions.
 */
export function formatGoogleAdsOfflineConversionTime(
  date: Date,
  timeZone: string
): string {
  const wall = new Intl.DateTimeFormat('sv-SE', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
  const offset = offsetForTimeZone(date, timeZone);
  return `${wall.replace('T', ' ')}${offset}`;
}

export function getGoogleAdsConversionTimes(now: Date = new Date()): {
  conversionDateTime: string;
  googleAdsOfflineConversionTime: string;
  googleAdsAccountTimeZone: string;
} {
  return {
    conversionDateTime: now.toISOString(),
    googleAdsOfflineConversionTime: formatGoogleAdsOfflineConversionTime(
      now,
      GOOGLE_ADS_ACCOUNT_TIMEZONE_IANA
    ),
    googleAdsAccountTimeZone: GOOGLE_ADS_ACCOUNT_TIMEZONE_LABEL,
  };
}
