import { loadSiteData } from '@/lib/load-data';
import { generatePageMetadata } from '@/lib/load-seo';
import Hero from '@/components/Hero';
import ContactForm from './ContactForm';
import fs from 'fs';
import path from 'path';

export const metadata = generatePageMetadata('contact');

export default function ContactPage() {
  const data = loadSiteData();

  // Load config for Google Maps embed URL
  const configPath = path.join(process.cwd(), 'High_Caliber_Roofs_config.json');
  const configContent = fs.readFileSync(configPath, 'utf-8');
  const config = JSON.parse(configContent);

  // Extract src from iframe embed URL or fallback to generated URL
  let mapEmbedUrl = '';
  if (config.contact.googleMapsEmbedUrl) {
    const iframeMatch = config.contact.googleMapsEmbedUrl.match(/src="([^"]+)"/);
    mapEmbedUrl = iframeMatch ? iframeMatch[1] : config.contact.googleMapsEmbedUrl;
  } else {
    // Fallback to generated URL
    const encodedAddress = encodeURIComponent(data.companyInfo.companyAddress);
    mapEmbedUrl = `https://maps.google.com/maps?q=${encodedAddress}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  }

  return (
    <main>
      {/* Hero Section */}
      <Hero
        title="Contact Us"
        subtitle={`Get in touch with ${data.companyInfo.companyName} for all your roofing needs. We're here to help with free estimates, emergency services, and expert advice.`}
        backgroundImage="/images/commercial-roofing-north-carolina.webp"
        backgroundPosition="center 30%"
        phone={data.companyInfo.companyPhone}
        quoteLink="#contact-form"
        height="small"
      />

      {/* Contact Info Boxes */}
      <section className="pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 lg:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Phone */}
            <div className="relative overflow-hidden rounded-[12px] min-h-[220px] sm:min-h-[260px] bg-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300">
              <div className="flex flex-col items-center justify-center h-full p-6 sm:p-8 text-center">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#46EA00] text-white rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-lg">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                  Call Us
                </h3>
                <a
                  href={`tel:${data.companyInfo.companyPhone}`}
                  className="text-base sm:text-lg text-gray-700 hover:text-[#46EA00] font-semibold transition-colors"
                >
                  {data.companyInfo.companyPhone}
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="relative overflow-hidden rounded-[12px] min-h-[220px] sm:min-h-[260px] bg-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300">
              <div className="flex flex-col items-center justify-center h-full p-6 sm:p-8 text-center">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#46EA00] text-white rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-lg">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                  Email Us
                </h3>
                <a
                  href={`mailto:${data.companyInfo.companyEmail}`}
                  className="text-base sm:text-lg text-gray-700 hover:text-[#46EA00] font-semibold transition-colors"
                >
                  Send us an Email
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="relative overflow-hidden rounded-[12px] min-h-[220px] sm:min-h-[260px] bg-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300">
              <div className="flex flex-col items-center justify-center h-full p-6 sm:p-8 text-center">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#46EA00] text-white rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-lg">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                  Address
                </h3>
                {config.contact.googleMapsLink ? (
                  <a
                    href={config.contact.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base sm:text-lg text-gray-700 hover:text-[#46EA00] font-semibold transition-colors inline-block"
                  >
                    {data.companyInfo.companyAddress}
                  </a>
                ) : (
                  <p className="text-base sm:text-lg text-gray-700 font-semibold">
                    {data.companyInfo.companyAddress}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section with Gray Background */}
      <section id="contact-form" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Get a Free Roof Estimate Today
              </h2>
              <p className="text-gray-600 text-[16px] sm:text-lg leading-relaxed mb-8">
                No cost. No obligation. Just honest answers from a team that shows up and does the job right.
              </p>
              <ul className="flex flex-col gap-3 mb-8 w-full">
                {[
                  'Free roof consultation, no strings attached',
                  'Available 7 days a week',
                  'Commercial roofing specialists',
                  'Licensed & insured',
                  '5-star rated across SC, NC, GA & TN',
                ].map((usp) => (
                  <li key={usp} className="flex items-center gap-3 text-gray-800 font-medium text-[15px] sm:text-base justify-center lg:justify-start">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#46EA00] flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    {usp}
                  </li>
                ))}
              </ul>
              <a
                href={`tel:${data.companyInfo.companyPhone}`}
                className="inline-block bg-[#46EA00] hover:bg-[#3BC700] text-white px-8 py-4 rounded-[12px] font-bold text-base uppercase transition-all shadow-lg hover:shadow-xl text-center"
              >
                CALL US {data.companyInfo.companyPhone}
              </a>
            </div>

            {/* Right Column - Form */}
            <div className="bg-white rounded-[12px] shadow-2xl p-5 sm:p-8">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 text-center uppercase tracking-tight">
                GET YOUR FREE ESTIMATE
              </h3>
              <p className="text-gray-600 text-center mb-6 sm:mb-8 text-sm sm:text-base">
                Fill out the below form and we'll respond back to you shortly.
              </p>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="w-full h-[400px] sm:h-[500px] lg:h-[600px] grayscale">
        <iframe
          src={mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={`${data.companyInfo.companyName} Location Map`}
        />
      </section>
    </main>
  );
}
