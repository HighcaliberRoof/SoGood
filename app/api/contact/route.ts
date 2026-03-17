import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';
import { loadSiteData } from '@/lib/load-data';
import { verifyRecaptcha } from '@/lib/recaptcha';

// Helper function to escape HTML to prevent XSS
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

// Add GET handler for debugging
export async function GET() {
  return NextResponse.json(
    { 
      message: 'Contact API is working',
      method: 'GET',
      timestamp: new Date().toISOString()
    },
    { status: 200 }
  );
}

export async function POST(request: NextRequest) {
  try {
    // Check if Resend API key is configured
    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not set in environment variables');
      return NextResponse.json(
        { error: 'Email service is not configured. Please contact support.' },
        { status: 500 }
      );
    }

    // Initialize Resend with API key
    const resend = new Resend(process.env.RESEND_API_KEY);
    
    // Load site data with error handling
    let data;
    let companyName = 'High Caliber Roofs';
    let companyEmail = process.env.TO_EMAIL || 'info@highcaliberroofs.com';
    
    try {
      data = loadSiteData();
      companyName = data.companyInfo.companyName;
      companyEmail = data.companyInfo.companyEmail;
    } catch (loadError: any) {
      console.error('Error loading site data:', loadError);
      // Continue with defaults if config file can't be loaded
    }
    
    // Parse request body with error handling
    let body;
    try {
      body = await request.json();
    } catch (jsonError: any) {
      console.error('Error parsing request body:', jsonError);
      return NextResponse.json(
        { error: 'Invalid request format' },
        { status: 400 }
      );
    }
    
    const { name, email, phone, address, message, serviceType, recaptchaToken, googleAds } = body;

    // Verify reCAPTCHA when secret key is configured
    if (process.env.RECAPTCHA_SECRET_KEY) {
      if (!recaptchaToken) {
        return NextResponse.json(
          { error: 'Security verification failed. Please refresh and try again.' },
          { status: 400 }
        );
      }
      const recaptchaResult = await verifyRecaptcha(recaptchaToken);
      if (!recaptchaResult.success) {
        return NextResponse.json(
          { error: 'Security verification failed. Please try again.' },
          { status: 400 }
        );
      }
      // Optional: enforce minimum score (0.0 = bot, 1.0 = human)
      const score = recaptchaResult.score ?? 0;
      if (score < 0.5) {
        return NextResponse.json(
          { error: 'Security verification failed. Please try again.' },
          { status: 400 }
        );
      }
    }

    // Validate required fields
    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'Name, email, and phone are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Escape and format message for HTML display
    const escapedName = escapeHtml(name);
    const escapedEmail = email;
    const escapedPhone = phone;
    const escapedAddress = address ? escapeHtml(address) : '';
    const escapedServiceType = serviceType ? escapeHtml(serviceType) : '';
    const escapedMessage = message ? escapeHtml(message).replace(/\n/g, '<br>') : '';

    // Build Google Ads section for email
    const googleAdsSafe = googleAds && typeof googleAds === 'object' && !Array.isArray(googleAds) ? googleAds : null;
    const googleAdsRows = googleAdsSafe && Object.keys(googleAdsSafe).length > 0
      ? Object.entries(googleAdsSafe)
          .map(([k, v]) => v ? `<tr><td style="padding: 8px 0; border-bottom: 1px solid #e0e0e0;"><strong style="color: #1F1F1F; font-size: 12px;">${escapeHtml(k)}:</strong><span style="color: #666666; font-size: 12px; margin-left: 8px;">${escapeHtml(String(v))}</span></td></tr>` : '')
          .join('')
      : '';
    
    // Create styled HTML email template
    const emailHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Contact Form Submission</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
  <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f5f5f5;">
    <tr>
      <td style="padding: 40px 20px;">
        <table role="presentation" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="padding: 30px; background-color: #1F1F1F; border-radius: 8px 8px 0 0;">
              <h1 style="margin: 0; color: #46EA00; font-size: 24px; font-weight: bold;">New Contact Form Submission</h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 30px;">
              <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                You have received a new contact form submission from your website.
              </p>
              
              <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e0e0e0;">
                    <strong style="color: #1F1F1F; font-size: 14px;">Name:</strong>
                    <span style="color: #666666; font-size: 14px; margin-left: 10px;">${escapedName}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e0e0e0;">
                    <strong style="color: #1F1F1F; font-size: 14px;">Email:</strong>
                    <span style="color: #666666; font-size: 14px; margin-left: 10px;"><a href="mailto:${escapedEmail}" style="color: #46EA00; text-decoration: none;">${escapedEmail}</a></span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e0e0e0;">
                    <strong style="color: #1F1F1F; font-size: 14px;">Phone:</strong>
                    <span style="color: #666666; font-size: 14px; margin-left: 10px;"><a href="tel:${escapedPhone}" style="color: #46EA00; text-decoration: none;">${escapedPhone}</a></span>
                  </td>
                </tr>
                ${address ? `
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e0e0e0;">
                    <strong style="color: #1F1F1F; font-size: 14px;">Address:</strong>
                    <span style="color: #666666; font-size: 14px; margin-left: 10px;">${escapedAddress}</span>
                  </td>
                </tr>
                ` : ''}
                ${serviceType ? `
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e0e0e0;">
                    <strong style="color: #1F1F1F; font-size: 14px;">Service Type:</strong>
                    <span style="color: #666666; font-size: 14px; margin-left: 10px;">${escapedServiceType}</span>
                  </td>
                </tr>
                ` : ''}
                ${googleAdsRows ? `
                <tr>
                  <td style="padding: 12px 0;">
                    <strong style="color: #1F1F1F; font-size: 14px; display: block; margin-bottom: 8px;">Google Ads Attribution</strong>
                    <table role="presentation" style="width: 100%; border-collapse: collapse; margin-top: 8px;">${googleAdsRows}</table>
                  </td>
                </tr>
                ` : ''}
                ${message ? `
                <tr>
                  <td style="padding: 12px 0;">
                    <strong style="color: #1F1F1F; font-size: 14px; display: block; margin-bottom: 8px;">Message:</strong>
                    <div style="color: #666666; font-size: 14px; margin: 0; line-height: 1.6;">${escapedMessage}</div>
                  </td>
                </tr>
                ` : ''}
              </table>
              
              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0;">
                <p style="margin: 0; color: #999999; font-size: 12px;">
                  Submitted from ${companyName} website
                </p>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;

    const googleAdsText = googleAdsSafe && Object.keys(googleAdsSafe).length > 0
      ? '\nGoogle Ads Attribution:\n' + Object.entries(googleAdsSafe).filter(([, v]) => v).map(([k, v]) => `  ${k}: ${v}`).join('\n')
      : '';

    const emailText = `
New Contact Form Submission

Name: ${name}
Email: ${email}
Phone: ${phone}
${address ? `Address: ${address}` : ''}
${serviceType ? `Service Type: ${serviceType}` : ''}
${googleAdsText}
${message ? `Message: ${message}` : ''}

Submitted from ${companyName} website
    `;

    const fromEmail = process.env.FROM_EMAIL || 'High Caliber Roofs <onboarding@resend.dev>';
    const toEmail = process.env.TO_EMAIL || companyEmail;

    console.log('Attempting to send email:', {
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      hasApiKey: !!process.env.RESEND_API_KEY,
      apiKeyLength: process.env.RESEND_API_KEY?.length || 0,
    });

    try {
      const result = await resend.emails.send({
        from: fromEmail,
        to: toEmail,
        replyTo: email,
        subject: `New Contact Form Submission from ${name}`,
        html: emailHtml,
        text: emailText,
      });

      console.log('Resend API response:', JSON.stringify(result, null, 2));

      // Resend SDK returns { data, error } structure
      if (result.error) {
        console.error('Resend API error:', result.error);
        return NextResponse.json(
          { 
            error: 'Failed to send email',
            details: result.error.message || JSON.stringify(result.error) || 'Unknown error from email service'
          },
          { status: 500 }
        );
      }

      if (!result.data) {
        console.error('Resend API returned no data:', result);
        return NextResponse.json(
          { 
            error: 'Failed to send email',
            details: 'Email service returned an unexpected response'
          },
          { status: 500 }
        );
      }

      // Fire Zapier webhook (non-blocking — failure doesn't affect the response)
      if (process.env.ZAPIER_WEBHOOK_URL) {
        fetch(process.env.ZAPIER_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, phone, address, message, serviceType, googleAds }),
        }).catch((err) => console.error('Zapier webhook error:', err));
      }

      return NextResponse.json(
        { 
          message: 'Email sent successfully',
          emailId: result.data.id 
        },
        { status: 200 }
      );
    } catch (resendError: any) {
      // Resend SDK might throw errors instead of returning them
      console.error('Resend SDK threw an error:', resendError);
      console.error('Resend error details:', {
        message: resendError?.message,
        name: resendError?.name,
        stack: resendError?.stack,
      });
      
      return NextResponse.json(
        { 
          error: 'Failed to send email',
          details: resendError?.message || 'Email service error occurred'
        },
        { status: 500 }
      );
    }
  } catch (error: any) {
    console.error('Error sending email:', error);
    console.error('Error details:', {
      message: error?.message,
      stack: error?.stack,
      name: error?.name,
    });
    return NextResponse.json(
      { 
        error: 'Failed to send email',
        details: error?.message || 'Unknown error occurred'
      },
      { status: 500 }
    );
  }
}





