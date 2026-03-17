'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FooterSection, SocialMedia } from '@/types/site-data';
import { useState } from 'react';

interface FooterProps {
  companyName: string;
  companyTagline: string;
  copyrightText: string;
  logoPath?: string;
  logoAlt?: string;
  sections: FooterSection[];
  contactInfo: {
    phone: string;
    email: string;
    hours: string;
    address: string;
    googleMapsLink: string;
    googleMapsEmbedUrl: string;
  };
  socialMedia: SocialMedia;
  privacyPolicyLink: string;
  termsOfServiceLink: string;
}

export default function Footer({
  companyName,
  companyTagline,
  copyrightText,
  logoPath,
  logoAlt,
  sections,
  contactInfo,
  socialMedia,
  privacyPolicyLink,
  termsOfServiceLink,
}: FooterProps) {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <footer className="bg-[#080808] text-white relative overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: 'url(/images/footer-background-01-noise.webp)',
          backgroundBlendMode: 'overlay',
        }}
      />
      <div className="max-w-screen-2xl mx-auto px-4 py-16 pb-24 lg:pb-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-6 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-3 lg:pr-4">
            <Link href="/" className="inline-block mb-3">
              {logoPath ? (
                <Image
                  src={logoPath}
                  alt={logoAlt || companyName}
                  width={251}
                  height={111}
                  className="w-20 sm:w-24 lg:w-28 h-auto object-contain"
                />
              ) : (
                <h3 className="text-2xl font-bold">{companyName}</h3>
              )}
            </Link>
            <p className="text-gray-400 text-sm mb-6">{companyTagline}</p>

            {/* Social Media */}
            <div className="flex gap-3 mt-6">
              {socialMedia.facebook && (
                <a
                  href={socialMedia.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-[#46EA00] hover:bg-[#3BC700] rounded-full flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              )}
              {socialMedia.instagram && (
                <a
                  href={socialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-[#46EA00] hover:bg-[#3BC700] rounded-full flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              )}
              {socialMedia.linkedin && (
                <a
                  href={socialMedia.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-[#46EA00] hover:bg-[#3BC700] rounded-full flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Footer Sections */}
          {sections.map((section, index) => (
            <div key={section.title} className={`lg:col-span-2 ${index === 0 ? 'lg:px-2' : index === 1 ? 'lg:px-2' : ''}`}>
              <h4 className="text-lg font-bold mb-4 text-white">{section.title}</h4>
              <ul className="space-y-2.5 text-sm">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-[#46EA00] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column */}
          <div className="lg:col-span-2 lg:px-2">
            <h4 className="text-lg font-bold mb-4 text-white">Contact</h4>
            <div className="space-y-3 text-gray-300 text-sm">
              <p className="flex items-start gap-3">
                <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                {contactInfo.googleMapsLink ? (
                  <a 
                    href={contactInfo.googleMapsLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="leading-relaxed hover:text-[#46EA00] transition-colors"
                  >
                    {contactInfo.address}
                  </a>
                ) : (
                  <span className="leading-relaxed">{contactInfo.address}</span>
                )}
              </p>
              <p className="flex items-center gap-3">
                <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <a href={`tel:${contactInfo.phone}`} className="hover:text-[#46EA00] transition-colors">
                  {contactInfo.phone}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <a href={`mailto:${contactInfo.email}`} className="hover:text-[#46EA00] transition-colors">
                  Send us an Email
                </a>
              </p>
              <p className="flex items-center gap-3">
                <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                <span>{contactInfo.hours}</span>
              </p>
            </div>
          </div>

          {/* Google Maps Embed Column */}
          {contactInfo.googleMapsEmbedUrl && (
            <div className="lg:col-span-3 lg:pl-4">
              <h4 className="text-lg font-bold mb-4 text-white">Find Us</h4>
              <div className="w-full h-48 rounded-lg overflow-hidden grayscale">
                {(() => {
                  const iframeMatch = contactInfo.googleMapsEmbedUrl.match(/src="([^"]+)"/);
                  const mapSrc = iframeMatch ? iframeMatch[1] : contactInfo.googleMapsEmbedUrl;
                  return (
                    <iframe
                      src={mapSrc}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`${companyName} Location Map`}
                      className="w-full h-full grayscale"
                    />
                  );
                })()}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          {/* Mobile: Legal pages above, copyright centered below */}
          <div className="flex items-center gap-6 order-1 md:order-2 text-xs md:text-sm">
            {socialMedia.googleReviewLink && (
              <a
                href={socialMedia.googleReviewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#46EA00] transition-colors flex items-center gap-1.5"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Leave a Review!
              </a>
            )}
            <Link href={privacyPolicyLink} className="hover:text-[#46EA00] transition-colors">
              Privacy Policy
            </Link>
            <Link href={termsOfServiceLink} className="hover:text-[#46EA00] transition-colors">
              Terms of Service
            </Link>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 order-2 md:order-1 text-center md:text-left">
            <p>
              {copyrightText}. Site designed by{' '}
              <a
                href="https://jweis.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#46EA00] hover:text-[#3BC700] transition-colors"
              >
                JWeis Agency
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
