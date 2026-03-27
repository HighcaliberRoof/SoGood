import Image from 'next/image';

const STATIC_LOGO_CELL_BASE =
  'flex items-center justify-center w-full min-w-0';

/** Full-width grid cell: column tracks are equal, so spacing between columns is uniform. */
const STATIC_LOGO_DIMS_DEFAULT =
  'min-h-[62px] h-[62px] sm:min-h-[74px] sm:h-[74px] lg:min-h-[84px] lg:h-[84px]';

const MARQUEE_LOGO_CELL_BASE = 'flex items-center justify-center';

/** Fixed-width slot for the scrolling marquee track. */
const MARQUEE_LOGO_DIMS_DEFAULT =
  'shrink-0 w-[134px] h-[62px] sm:w-[160px] sm:h-[74px] lg:w-[178px] lg:h-[84px]';

type LogoEntry = {
  src: string;
  alt: string;
  /** Optional larger slot for static grid (e.g. wide or detailed marks). */
  staticDims?: string;
  /** Optional larger slot for marquee track. */
  marqueeDims?: string;
};

/** Fixed display order (left → right on large screens). */
const LOGOS: LogoEntry[] = [
  {
    src: '/images/american-weatherstar-logo-web-1.png',
    alt: 'American WeatherStar',
    staticDims:
      'min-h-[132px] h-[132px] sm:min-h-[158px] sm:h-[158px] lg:min-h-[184px] lg:h-[184px]',
    marqueeDims:
      'shrink-0 w-[286px] h-[132px] sm:w-[342px] sm:h-[158px] lg:w-[396px] lg:h-[184px]',
  },
  { src: '/images/partner-owens-corning.webp', alt: 'SPFA Professional Certification Program' },
  { src: '/images/fm-approved-logo.webp', alt: 'FM Approved' },
  { src: '/images/conklin-logo.webp', alt: 'Conklin' },
  { src: '/images/225293730_105726081809940_4492757995952246683_n.png', alt: 'Everest Systems' },
  { src: '/images/Topps-2020-r6.jpg', alt: 'TOPPS Roofing Systems' },
  { src: '/images/energy-star-logo.webp', alt: 'Energy Star' },
  { src: '/images/crrc-logo.webp', alt: 'CRRC' },
];

interface LogoMarqueeProps {
  variant?: 'marquee' | 'static';
  compactTop?: boolean;
}

export default function LogoMarquee({ variant = 'marquee', compactTop }: LogoMarqueeProps) {
  if (variant === 'static') {
    const topPadding = compactTop ? 'pt-8 sm:pt-16' : 'pt-10 sm:pt-24';
    return (
      <section className={`${topPadding} pb-0 bg-white overflow-hidden`}>
        <div className="w-full max-w-none mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid w-full grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 items-center gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-5 lg:gap-x-4 lg:gap-y-6">
            {LOGOS.map((logo) => (
              <div
                key={logo.src}
                className={`${STATIC_LOGO_CELL_BASE} ${logo.staticDims ?? STATIC_LOGO_DIMS_DEFAULT}`}
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={200}
                  height={100}
                  draggable={false}
                  className="object-contain h-full w-full max-h-full select-none"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const marqueeLogos = [...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS];

  return (
    <section className="py-10 sm:py-14 bg-white overflow-hidden">
      <div className="relative flex w-full">
        <div className="marquee-track flex shrink-0 gap-6 sm:gap-10 px-4 sm:px-8">
          {marqueeLogos.map((logo, i) => (
            <div
              key={`${logo.src}-${i}`}
              className={`${MARQUEE_LOGO_CELL_BASE} ${logo.marqueeDims ?? MARQUEE_LOGO_DIMS_DEFAULT}`}
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={200}
                height={100}
                draggable={false}
                className="object-contain w-full h-full select-none"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
