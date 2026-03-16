/**
 * Server-side reCAPTCHA v3 verification
 */
export async function verifyRecaptcha(token: string): Promise<{ success: boolean; score?: number; action?: string }> {
  const secretKey = process.env.RECAPTCHA_SECRET_KEY;
  if (!secretKey) {
    console.warn('RECAPTCHA_SECRET_KEY not set - skipping verification');
    return { success: true };
  }

  const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `secret=${secretKey}&response=${token}`,
  });

  const data = await response.json();

  if (!data.success) {
    console.error('reCAPTCHA verification failed:', data['error-codes']);
    return { success: false };
  }

  return {
    success: true,
    score: data.score,
    action: data.action,
  };
}
