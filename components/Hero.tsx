import Link from 'next/link';
import QuoteButton from './QuoteButton';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClockRotateLeft, faAward, faClipboardCheck } from '@fortawesome/free-solid-svg-icons';

interface HeroProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
  backgroundVideo?: string;
  phone: string;
  quoteLink: string;
  backgroundPosition?: string;
  height?: 'default' | 'small';
}

export default function Hero({
  title,
  subtitle,
  backgroundImage,
  backgroundVideo,
  phone,
  quoteLink,
  backgroundPosition = 'center',
  height = 'default',
}: HeroProps) {
  const heightClasses = height === 'small' 
    ? 'min-h-[350px] md:min-h-[400px] lg:min-h-[450px]'
    : 'min-h-[400px] md:min-h-[500px] lg:min-h-[600px]';
  
  return (
    <section className={`relative ${heightClasses} flex items-center justify-center pt-20 md:pt-24 pb-12 md:pb-16 overflow-hidden`}>
      {/* Background Video/Image with Overlay */}
      {backgroundVideo ? (
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={backgroundVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/65" />
        </div>
      ) : (
        <div
          className="absolute inset-0 bg-cover"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundPosition: backgroundPosition,
          }}
        >
          <div className="absolute inset-0 bg-black/75" />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        <h1 className="text-[28px] sm:text-[38px] md:text-[48px] lg:text-[60px] font-bold text-white mb-4 leading-tight whitespace-pre-line">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto">
          {subtitle}
        </p>

        {/* Credibility Badges (USPs) - stacked on mobile, row on md+ */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5 px-4 pb-8 sm:pb-12">
          {/* 24/7 Emergency Services */}
          <div className="flex items-center gap-2 sm:gap-3 text-white flex-shrink-0">
            <FontAwesomeIcon icon={faClockRotateLeft} className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0" />
            <span className="text-base sm:text-lg font-medium whitespace-nowrap">24/7 Emergency Services</span>
          </div>

          {/* Platinum Certified Quality */}
          <div className="flex items-center gap-2 sm:gap-3 text-white flex-shrink-0">
            <FontAwesomeIcon icon={faAward} className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0" />
            <span className="text-base sm:text-lg font-medium whitespace-nowrap">Exceptional Quality</span>
          </div>

          {/* Free Consultations */}
          <div className="flex items-center gap-2 sm:gap-3 text-white flex-shrink-0">
            <FontAwesomeIcon icon={faClipboardCheck} className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0" />
            <span className="text-base sm:text-lg font-medium whitespace-nowrap">Free Roof Consultations</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto px-4 sm:px-0 mb-12">
          <a
            href={`tel:${phone}`}
            className="w-full sm:w-[240px] bg-[#46EA00] text-white py-3.5 rounded-[12px] font-bold hover:bg-[#3BC700] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2 text-base uppercase"
          >
            CALL US: {phone}
          </a>
          {quoteLink.startsWith('#') ? (
            <a
              href={quoteLink}
              className="w-full sm:w-[240px] bg-white text-[#46EA00] border-2 border-[#46EA00] py-3.5 rounded-[12px] font-bold hover:bg-[#46EA00] hover:text-white transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2 text-base uppercase"
            >
              GET A FREE QUOTE
            </a>
          ) : (
            <QuoteButton
              className="w-full sm:w-[240px] bg-white text-[#46EA00] border-2 border-[#46EA00] py-3.5 rounded-[12px] font-bold hover:bg-[#46EA00] hover:text-white transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2 text-base uppercase"
            />
          )}
        </div>

        {/* Review Badges */}
        <div className="w-full px-4 pb-4 flex justify-center">
          <div className="inline-flex flex-col items-stretch">
            {/* Top Horizontal Line */}
            <div className="border-t border-white mb-0"></div>
            
            <div className="flex flex-wrap md:flex-nowrap justify-center items-center my-2 gap-y-3 gap-x-1 sm:gap-x-2">
              {/* Google Reviews */}
              <div className="flex items-center gap-2 px-2 sm:px-4">
                <div className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 sm:w-10 sm:h-10 md:w-12 md:h-12" viewBox="0 0 24 24" fill="none">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </div>
                <div className="flex flex-col justify-center">
                  <div className="flex justify-start items-center gap-1 -mb-0.5">
                    <div className="text-white text-xs sm:text-base font-bold">5.0</div>
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <svg key={i} className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                  </div>
                  <div className="text-white text-[10px] sm:text-[11px] md:text-xs sm:text-sm text-left leading-tight">Google Reviews</div>
                </div>
              </div>

              {/* Vertical Divider */}
              <div className="hidden sm:block h-12 sm:h-14 md:h-16 border-r border-white"></div>

              {/* Facebook Reviews */}
              <div className="flex items-center gap-2 px-2 sm:px-4">
                <div className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 sm:w-10 sm:h-10 md:w-12 md:h-12" viewBox="0 0 24 24" fill="#1877F2">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </div>
                <div className="flex flex-col justify-center">
                  <div className="flex justify-start items-center gap-1 -mb-0.5">
                    <div className="text-white text-xs sm:text-base font-bold">5.0</div>
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <svg key={i} className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                  </div>
                  <div className="text-white text-[10px] sm:text-[11px] md:text-xs sm:text-sm text-left leading-tight">Facebook Reviews</div>
                </div>
              </div>

              {/* Vertical Divider */}
              <div className="hidden sm:block h-12 sm:h-14 md:h-16 border-r border-white"></div>

              {/* BBB Accredited */}
              <div className="flex items-center gap-2 px-2 sm:px-4">
                <div className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                  <Image
                    src="/bbb_a_rating-removebg-preview-e1758780005476.png"
                    alt="BBB Accredited"
                    width={40}
                    height={40}
                    className="w-6 h-6 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <div className="text-white text-xs sm:text-base font-bold text-left whitespace-nowrap">A+ Rating</div>
                  <div className="text-white text-[10px] sm:text-[11px] md:text-xs sm:text-sm text-left whitespace-nowrap leading-tight">BBB Accredited</div>
                </div>
              </div>

            </div>

            {/* Bottom Horizontal Line */}
            <div className="border-t border-white mt-0"></div>
          </div>
        </div>
      </div>

    </section>
  );
}
