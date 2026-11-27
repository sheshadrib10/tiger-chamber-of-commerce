import React from 'react';

interface TigerChamberLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  variant?: 'light' | 'dark' | 'emblem-only';
  showSubtitle?: boolean;
}

export const TigerChamberLogo: React.FC<TigerChamberLogoProps> = ({
  className = '',
  size = 'lg',
  variant = 'light',
  showSubtitle = false
}) => {
  const iconSizes = {
    sm: 'w-8 h-8 sm:w-9 sm:h-9',
    md: 'w-9 h-9 sm:w-11 sm:h-11',
    lg: 'w-9 h-9 sm:w-12 sm:h-12 md:w-14 md:h-14',
    hero: 'w-14 h-14 md:w-20 md:h-20'
  };

  const titleSizes = {
    sm: 'text-sm md:text-base',
    md: 'text-base md:text-lg',
    lg: 'text-base sm:text-xl md:text-2xl',
    hero: 'text-2xl sm:text-3xl'
  };

  const subSizes = {
    sm: 'text-[7.5px]',
    md: 'text-[8.5px]',
    lg: 'text-[8px] sm:text-[9.5px] md:text-[10.5px]',
    hero: 'text-xs'
  };

  const isLight = variant === 'light';
  const goldStroke = '#C99E48';

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      {/* Print-Ready Monoline Tiger Crest (Distinct Rounded Ears, Forehead Wang Stripes & Cheek Ruff) */}
      <svg
        viewBox="0 0 100 100"
        className={`${iconSizes[size]} shrink-0 transition-transform duration-300 group-hover:scale-105`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Octagonal Sovereign Frame */}
        <polygon
          points="30,6 70,6 94,30 94,70 70,94 30,94 6,70 6,30"
          stroke={goldStroke}
          strokeWidth="2.4"
          strokeLinejoin="miter"
        />

        {/* Rounded Tiger Ears (Distinct from pointed cat ears) */}
        <path
          d="M27,31 C22,20 31,15 38,24"
          stroke={goldStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M73,31 C78,20 69,15 62,24"
          stroke={goldStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Top Crown & Broad Cheek Ruff / Jawline */}
        <path
          d="M38,24 Q50,21 62,24"
          stroke={goldStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M27,31 L18,46 L23,55 L19,61 L33,73 L43,82 L50,84 L57,82 L67,73 L81,61 L77,55 L82,46 L73,31"
          stroke={goldStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Signature Forehead Tiger Stripes ("Wang" / King Marking) */}
        <line x1="50" y1="26" x2="50" y2="42" stroke={goldStroke} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M40,29 Q50,32 60,29" stroke={goldStroke} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M36,36 Q50,39 64,36" stroke={goldStroke} strokeWidth="2.2" strokeLinecap="round" />

        {/* Cheek & Temple Tiger Stripes */}
        <path d="M23,44 L31,46" stroke={goldStroke} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M21,52 L32,53" stroke={goldStroke} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M26,60 L35,59" stroke={goldStroke} strokeWidth="2.2" strokeLinecap="round" />

        <path d="M77,44 L69,46" stroke={goldStroke} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M79,52 L68,53" stroke={goldStroke} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M74,60 L65,59" stroke={goldStroke} strokeWidth="2.2" strokeLinecap="round" />

        {/* Fierce Tiger Eyes & Brow Ridge */}
        <path d="M32,42 L43,46 L34,48 Z" stroke={goldStroke} strokeWidth="2" strokeLinejoin="round" />
        <path d="M68,42 L57,46 L66,48 Z" stroke={goldStroke} strokeWidth="2" strokeLinejoin="round" />

        {/* Nose Bridge, Broad Tiger Nose & Muzzle */}
        <path d="M44,46 L42,58 M56,46 L58,58" stroke={goldStroke} strokeWidth="2" strokeLinecap="round" />
        <polygon
          points="43,59 57,59 50,66"
          stroke={goldStroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Muzzle / Mouth & Chin */}
        <path
          d="M36,68 Q43,75 50,69 Q57,75 64,68"
          stroke={goldStroke}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <line x1="50" y1="66" x2="50" y2="69" stroke={goldStroke} strokeWidth="2.2" />
        <path d="M41,75 Q50,80 59,75" stroke={goldStroke} strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* Human-Crafted Stacked Wordmark (Zero Boxes or Badges) */}
      {variant !== 'emblem-only' && (
        <div className="flex flex-col justify-center leading-none">
          <span
            className={`font-sans-body font-semibold uppercase tracking-[0.2em] ${titleSizes[size]} ${
              isLight ? 'text-white' : 'text-[#111110]'
            }`}
          >
            TIGER
          </span>
          <span
            className={`font-sans-body font-medium uppercase tracking-[0.24em] mt-1 ${subSizes[size]}`}
            style={{ color: goldStroke }}
          >
            CHAMBER OF COMMERCE
          </span>
          {showSubtitle && (
            <span
              className={`font-mono-tech text-[9px] tracking-[0.18em] uppercase mt-1.5 ${
                isLight ? 'text-white/55' : 'text-neutral-500'
              }`}
            >
              SINGAPORE
            </span>
          )}
        </div>
      )}
    </div>
  );
};
