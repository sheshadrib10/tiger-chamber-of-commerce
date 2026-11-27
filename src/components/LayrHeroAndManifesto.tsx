import React, { useState, useEffect } from 'react';

interface LayrHeroAndManifestoProps {
  onOpenModal: (reason?: string) => void;
}

const HERO_VIDEOS = [
  'videos/singapore-drone.mp4',
  'videos/exec-lounge-deals.mp4',
];

export const LayrHeroAndManifesto: React.FC<LayrHeroAndManifestoProps> = ({
  onOpenModal,
}) => {
  const [videoIdx, setVideoIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setVideoIdx((prev) => (prev + 1) % HERO_VIDEOS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* 1. Full-Bleed Real Stock Video Hero (Singapore Skyline Leads) */}
      <header
        id="top"
        onClick={() => setVideoIdx((prev) => (prev + 1) % HERO_VIDEOS.length)}
        className="relative w-full min-h-screen bg-black overflow-hidden flex flex-col justify-end px-[6vw] md:px-[4vw] pt-28 pb-10 cursor-pointer select-none"
      >
        {HERO_VIDEOS.map((src, idx) => (
          <video
            key={src}
            src={src}
            autoPlay
            loop
            muted
            playsInline
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 filter brightness-[0.45] contrast-[1.1] ${
              idx === videoIdx ? 'opacity-100 z-0' : 'opacity-0 -z-10'
            }`}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/60 pointer-events-none z-[1]" />

        <div className="relative z-10 my-auto">
          <div className="flex flex-wrap items-baseline gap-x-2 sm:gap-x-4 md:gap-x-6">
            <h1 className="font-display text-[16.5vw] sm:text-[15vw] md:text-[13.5vw] leading-[0.82] uppercase tracking-tight text-white">
              TIGER
            </h1>
            <span className="font-display text-[16.5vw] sm:text-[15vw] md:text-[13.5vw] leading-[0.82] text-[#FF0033]">
              .
            </span>
            <h1 className="font-display text-[16.5vw] sm:text-[15vw] md:text-[13.5vw] leading-[0.82] uppercase tracking-tight text-white">
              CHAMBER
            </h1>
          </div>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 pt-6">
          <span className="font-mono-tech text-xs uppercase tracking-widest text-white/70">
            Scroll
          </span>

          <div className="md:text-right max-w-xl">
            <div className="font-display text-2xl md:text-4xl uppercase tracking-wide text-white mb-1">
              CAPITAL. CORRIDORS. CONVICTION.
            </div>
            <p className="font-sans-body text-xs md:text-sm uppercase tracking-wider text-white/80">
              AN INDEPENDENT SINGAPORE INSTITUTION UNITING THE ASIAN TIGERS &amp; GLOBAL SOVEREIGN CAPITAL.
            </p>
          </div>
        </div>
      </header>

      {/* 2. Dark Manifesto Section */}
      <section className="relative bg-black w-full px-[6vw] md:px-[4vw] py-16 md:py-28">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-[8.5vw] md:text-[4.6vw] leading-[0.95] uppercase text-white tracking-tight max-w-6xl">
            HEADQUARTERED IN SINGAPORE, WE&apos;RE BUILDING AN INSTITUTION THAT DOESN&apos;T JUST CONVENE{' '}
            <span className="text-[#FF0033]">→</span> IT MOVES CAPITAL ACROSS ASIAN BORDERS.
          </h2>

          <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <p className="font-sans-body text-base md:text-xl text-white/70 leading-relaxed max-w-2xl">
              Connecting SMEs, established enterprises, sovereign wealth funds, and family offices across Singapore, Malaysia, India, Dubai, and Australia.
            </p>
            <button
              onClick={() => onOpenModal('Manifesto Delegation CTA')}
              className="px-8 py-4 bg-white text-black font-display text-2xl uppercase tracking-wider hover:bg-[#FF0033] hover:text-white transition-colors duration-200 cursor-pointer w-fit shrink-0"
            >
              REQUEST DELEGATION →
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
