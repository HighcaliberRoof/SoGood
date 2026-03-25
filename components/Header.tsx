'use client';

import Link from 'next/link';
import QuoteButton from './QuoteButton';
import Image from 'next/image';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { MenuItem, SocialMedia } from '@/types/site-data';

interface HeaderProps {
  companyName: string;
  companyPhone: string;
  companyEmail: string;
  serviceArea: string;
  logoPath: string;
  logoAlt: string;
  navigation: MenuItem[];
  ctaText: string;
  ctaLink: string;
  socialMedia: SocialMedia;
}

export default function Header({
  companyName,
  companyPhone,
  companyEmail,
  serviceArea,
  logoPath,
  logoAlt,
  navigation,
  ctaText,
  ctaLink,
  socialMedia,
}: HeaderProps) {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  const isActive = (href: string, subItems?: { href: string }[]) => {
    if (href === pathname) return true;
    if (subItems?.some((sub) => pathname.startsWith(sub.href))) return true;
    return false;
  };

  const toggleMobileDropdown = (label: string) => {
    setMobileDropdown(mobileDropdown === label ? null : label);
  };

  return (
    <header className="w-full fixed top-0 left-0 right-0 z-50">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-[#1A1A1A] via-[#2D2D2D] to-[#1A1A1A] text-white">
        <div className="max-w-screen-2xl mx-auto px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-4 text-base">
            {/* Mobile: Phone + Google Rating */}
            <div className="flex md:hidden items-center justify-between w-full">
              <a href={`tel:${companyPhone}`} className="flex items-center gap-2">
                <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span className="font-semibold text-sm">{companyPhone}</span>
              </a>
              {socialMedia.googleReviewLink && (
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                  </div>
                  <div className="flex flex-col leading-none">
                    <div className="flex items-center gap-0.5">
                      <span className="text-white font-bold text-xs">5.0</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-2.5 h-2.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Desktop: Left Side - Phone Number with "Call Us Now!" */}
            <div className="hidden md:flex items-center gap-2">
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              <span className="font-medium">Call Us Now!</span>
              <a href={`tel:${companyPhone}`} className="hover:underline font-semibold">
                {companyPhone}
              </a>
            </div>

            {/* Desktop: Center - Email */}
            <div className="hidden md:flex items-center gap-2">
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <a href={`mailto:${companyEmail}`} className="hover:underline font-medium">
                {companyEmail}
              </a>
            </div>

            {/* Desktop: Right Side - Google Rating + Leave a Review + Social Media Icons */}
            <div className="hidden md:flex items-center gap-3">
              {/* Google Rating Badge */}
              {socialMedia.googleReviewLink && (
                <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5">
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                  </div>
                  <div className="flex flex-col leading-none">
                    <div className="flex items-center gap-1">
                      <span className="text-white font-bold text-sm">5.0</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {/* Leave a Review CTA */}
              {socialMedia.googleReviewLink && (
                <a
                  href={socialMedia.googleReviewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 bg-white text-[#2A2A2A] px-3 py-1.5 rounded-full text-sm font-semibold hover:bg-gray-100 transition-colors"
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
              {socialMedia.facebook && (
                <a
                  href={socialMedia.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-white rounded-full flex items-center justify-center transition-colors hover:bg-gray-100"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              )}
              {socialMedia.instagram && (
                <a
                  href={socialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-white rounded-full flex items-center justify-center transition-colors hover:bg-gray-100"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5 text-[#E4405F]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation - White Background */}
      <nav className="bg-white text-[#1A1A1A] relative">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6">
          <div className="relative flex items-center h-20 sm:h-24 lg:h-28">
            {/* Mobile Logo - Left */}
            <div className="lg:hidden">
              <Link href="/">
                {logoPath ? (
                  <Image
                    src={logoPath}
                    alt={logoAlt}
                    width={150}
                    height={45}
                    className="h-8 w-auto object-contain"
                    priority
                  />
                ) : (
                  <span className="text-[#1A1A1A] font-bold text-sm uppercase tracking-wide whitespace-nowrap">
                    {companyName}
                  </span>
                )}
              </Link>
            </div>

            {/* Desktop Navigation - Centered Layout */}
            <div className="hidden lg:flex flex-1 items-center">
              {/* Left Navigation Items */}
              <div className="flex items-center gap-12 flex-1 justify-end pr-28 lg:pr-36">
                {navigation.slice(0, 2).map((item) => (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => item.hasDropdown && setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link
                      href={item.href}
                      className={`${isActive(item.href, item.subItems) ? 'text-[#46EA00]' : 'text-[#1A1A1A]'} hover:text-[#46EA00] transition-colors flex items-center gap-1 py-2 text-[18px] font-medium whitespace-nowrap`}
                    >
                      {item.label}
                      {item.hasDropdown && (
                        <svg
                          className="w-3.5 h-3.5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </Link>

                    {/* Dropdown Menu */}
                    {item.hasDropdown && item.subItems && openDropdown === item.label && (
                      <div className="absolute top-full left-0 mt-0 bg-white text-black shadow-lg rounded-md py-2 min-w-[280px] z-50">
                        {item.subItems.map((subItem) => (
                          <Link
                            key={subItem.label}
                            href={subItem.href}
                            className={`block px-4 py-2 hover:text-[#46EA00] transition-colors text-sm ${pathname === subItem.href ? 'text-[#46EA00] font-semibold' : ''}`}
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Center Logo - Absolutely centered */}
              <Link
                href="/"
                className="absolute left-1/2 -translate-x-1/2 flex items-center flex-shrink-0"
              >
                <div className="flex items-center justify-center">
                  {logoPath ? (
                    <Image
                      src={logoPath}
                      alt={logoAlt}
                      width={300}
                      height={90}
                      className="h-7 sm:h-8 lg:h-9 w-auto object-contain"
                      priority
                    />
                  ) : (
                    <span className="text-[#1A1A1A] font-bold text-sm sm:text-base text-center leading-tight uppercase tracking-wide whitespace-nowrap">
                      {companyName}
                    </span>
                  )}
                </div>
              </Link>

              {/* Right Navigation Items */}
              <div className="flex items-center gap-12 flex-1 justify-start pl-28 lg:pl-36">
                {navigation.slice(2).map((item) => (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => item.hasDropdown && setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link
                      href={item.href}
                      className={`${isActive(item.href, item.subItems) ? 'text-[#46EA00]' : 'text-[#1A1A1A]'} hover:text-[#46EA00] transition-colors flex items-center gap-1 py-2 text-[18px] font-medium whitespace-nowrap`}
                    >
                      {item.label}
                      {item.hasDropdown && (
                        <svg
                          className="w-3.5 h-3.5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </Link>

                    {/* Dropdown Menu */}
                    {item.hasDropdown && item.subItems && openDropdown === item.label && (
                      <div className="absolute top-full left-0 mt-0 bg-white text-black shadow-lg rounded-md py-2 min-w-[280px] z-50">
                        {item.subItems.map((subItem) => (
                          <Link
                            key={subItem.label}
                            href={subItem.href}
                            className={`block px-4 py-2 hover:text-[#46EA00] transition-colors text-sm ${pathname === subItem.href ? 'text-[#46EA00] font-semibold' : ''}`}
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button - Absolute Right on Desktop */}
            <div className="hidden lg:block absolute right-4 sm:right-6">
              <QuoteButton
                className="bg-[#46EA00] text-white px-6 py-3 rounded-[12px] font-bold text-sm uppercase hover:bg-[#3BC700] transition-colors whitespace-nowrap shadow-md hover:shadow-lg"
              >
                {ctaText}
              </QuoteButton>
            </div>


            {/* Mobile Menu Button - Right */}
            <button
              className="lg:hidden text-[#1A1A1A] p-2 ml-auto"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed top-0 right-0 h-full w-full bg-white border-l border-gray-200 z-50 shadow-xl">
            <div className="max-h-full overflow-y-auto">
              <div className="flex items-center justify-end px-6 py-4 border-b border-gray-200">
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="text-[#1A1A1A] p-1"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="border-b border-gray-200">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-6 py-4 text-[#1A1A1A] hover:text-[#46EA00] active:text-[#46EA00] transition-colors text-base font-medium"
                >
                  Home
                </Link>
              </div>
              {navigation.map((item) => (
                <div key={item.label} className="border-b border-gray-200">
                  {item.hasDropdown ? (
                    <>
                      <button
                        onClick={() => toggleMobileDropdown(item.label)}
                        className={`w-full flex items-center justify-between px-6 py-4 transition-colors ${
                          mobileDropdown === item.label 
                            ? 'text-[#46EA00]' 
                            : 'text-[#1A1A1A] hover:text-[#46EA00]'
                        }`}
                      >
                        <span className="text-base font-medium">{item.label}</span>
                        <svg
                          className={`w-5 h-5 transition-transform duration-200 ${
                            mobileDropdown === item.label ? 'rotate-180' : ''
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                      {mobileDropdown === item.label && item.subItems && (
                        <div className="bg-gray-50">
                          {item.subItems.map((subItem) => (
                            <Link
                              key={subItem.label}
                              href={subItem.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block px-10 py-3 text-[#1A1A1A] hover:text-[#46EA00] active:text-[#46EA00] transition-colors text-sm"
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-6 py-4 text-[#1A1A1A] hover:text-[#46EA00] active:text-[#46EA00] transition-colors text-base font-medium"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}

              {/* Mobile: Leave a Review */}
              {socialMedia.googleReviewLink && (
                <div className="border-b border-gray-200">
                  <a
                    href={socialMedia.googleReviewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 px-6 py-4 text-[#1A1A1A] hover:text-[#46EA00] active:text-[#46EA00] transition-colors text-base font-medium"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    Leave a Review!
                  </a>
                </div>
              )}

              {/* Mobile CTA */}
              <div className="p-6">
                <a
                  href={`tel:${companyPhone}`}
                  className="block w-full bg-[#46EA00] text-white text-center py-4 rounded-[12px] font-bold text-base uppercase mb-3"
                >
                  CALL US: {companyPhone}
                </a>
                <QuoteButton
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full bg-white text-[#46EA00] border-2 border-[#46EA00] text-center py-4 rounded-[12px] font-bold text-base uppercase hover:bg-[#46EA00] hover:text-white transition-colors"
                >
                  {ctaText}
                </QuoteButton>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
