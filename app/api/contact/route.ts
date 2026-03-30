import { NextRequest, NextResponse } from 'next/server';
import { verifyRecaptcha } from '@/lib/recaptcha';
import { getGoogleAdsConversionTimes } from '@/lib/google-ads-conversion-time';

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

export async function GET() {
  return NextResponse.json(
    { message: 'Contact API is working', timestamp: new Date().toISOString() },
    { status: 200 }
  );
}

export async function POST(request: NextRequest) {
  try {
    if (!process.env.ZAPIER_WEBHOOK_URL) {
      console.error('ZAPIER_WEBHOOK_URL is not set');
      return NextResponse.json(
        { error: 'Form service is not configured. Please contact support.' },
        { status: 500 }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Invalid request format' }, { status: 400 });
    }

    const { name, email, phone, address, message, recaptchaToken, googleAds } = body;

    // Verify reCAPTCHA when both secret key and token are present
    if (process.env.RECAPTCHA_SECRET_KEY && recaptchaToken) {
      const recaptchaResult = await verifyRecaptcha(recaptchaToken);
      if (!recaptchaResult.success || (recaptchaResult.score ?? 1) < 0.5) {
        return NextResponse.json(
          { error: 'Security verification failed. Please try again.' },
          { status: 400 }
        );
      }
    }

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'Name, email, and phone are required' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
    }

    const conversionTimes = getGoogleAdsConversionTimes();
    const clientGoogleAds =
      googleAds && typeof googleAds === 'object' && !Array.isArray(googleAds) ? googleAds : {};

    /** Server-set click conversion time required for Google Ads offline imports (OTC). */
    const googleAdsPayload = {
      ...clientGoogleAds,
      conversionDateTime: conversionTimes.conversionDateTime,
      googleAdsOfflineConversionTime: conversionTimes.googleAdsOfflineConversionTime,
      googleAdsAccountTimeZone: conversionTimes.googleAdsAccountTimeZone,
    };

    const response = await fetch(process.env.ZAPIER_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: escapeHtml(name),
        email,
        phone,
        address: address ? escapeHtml(address) : '',
        message: message ? escapeHtml(message) : '',
        conversionDateTime: conversionTimes.conversionDateTime,
        googleAdsOfflineConversionTime: conversionTimes.googleAdsOfflineConversionTime,
        googleAdsAccountTimeZone: conversionTimes.googleAdsAccountTimeZone,
        googleAds: googleAdsPayload,
      }),
    });

    if (!response.ok) {
      console.error('Zapier webhook failed:', response.status, await response.text());
      return NextResponse.json(
        { error: 'Failed to submit form. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ message: 'Form submitted successfully' }, { status: 200 });
  } catch (error: any) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to submit form. Please try again.' },
      { status: 500 }
    );
  }
}
