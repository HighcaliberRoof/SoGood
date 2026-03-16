'use client';

import Image from 'next/image';

const LOGOS = [
  { src: '/images/high-caliber/partner-owens-corning.webp', alt: 'Partner logo' },
  { src: '/images/high-caliber/conklin-logo.webp', alt: 'Conklin' },
  { src: '/images/high-caliber/crrc-logo.webp', alt: 'CRRC' },
  { src: '/images/high-caliber/energy-star-logo.webp', alt: 'Energy Star' },
  { src: '/images/high-caliber/fm-approved-logo.webp', alt: 'FM Approved' },
];

interface LogoMarqueeProps {
  variant?: 'marquee' | 'static';
  compactTop?: boolean;
}

export default function LogoMarquee({ variant = 'marquee', compactTop }: LogoMarqueeProps) {
  if (variant === 'static') {
    const topPadding = compactTop ? 'pt-12 sm:pt-16' : 'pt-20 sm:pt-24';
    return (
      <section className={`${topPadding} pb-0 bg-white overflow-hidden`}>
        <div className="max-w-7xl mx-auto px-4 w-full">
          <div className="flex items-center justify-between gap-4 sm:gap-8 w-full">
            {LOGOS.map((logo, i) => (
              <div
                key={i}
                className="flex items-center justify-center flex-1 min-w-0 h-20 sm:h-24 lg:h-28"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={224}
                  height={112}
                  draggable={false}
                  className="object-contain max-h-full w-full max-w-[160px] sm:max-w-[200px] lg:max-w-[260px] select-none"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 sm:py-14 bg-white overflow-hidden">
      <div className="relative flex w-full">
        <div className="marquee-track flex shrink-0 gap-12 sm:gap-16 px-4">
          {[...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS].map((logo, i) => (
            <div
              key={i}
              className="flex items-center justify-center shrink-0 w-32 sm:w-40 h-20 sm:h-24"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={160}
                height={96}
                draggable={false}
                className="object-contain max-h-full w-auto select-none"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
