import React from 'react';

interface LayrRedMarqueeAndSplitProps {
  onOpenModal: (reason?: string) => void;
  onScrollTo: (id: string) => void;
}

export const LayrRedMarqueeAndSplit: React.FC<LayrRedMarqueeAndSplitProps> = ({
  onOpenModal,
  onScrollTo,
}) => {
  return (
    <>
      <section className="group flex h-[22vw] md:h-[12vw] w-full items-center overflow-hidden bg-[#FF0033] text-black select-none">
        <div className="animate-layr-marquee flex items-center whitespace-nowrap">
          {[1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="font-display text-[15vw] md:text-[9vw] leading-none uppercase tracking-tight mx-4"
            >
              IT&apos;S TIME FOR THE ASIAN TIGERS <span className="text-white">•</span> SINGAPORE{' '}
              <span className="text-white">•</span> MALAYSIA <span className="text-white">•</span> INDIA{' '}
              <span className="text-white">•</span> DUBAI <span className="text-white">•</span> AUSTRALIA{' '}
              <span className="text-white">•</span>
            </span>
          ))}
        </div>
      </section>

      <section className="flex flex-col lg:flex-row w-full bg-black text-white border-b border-white/15">
        <div className="w-full lg:w-1/2 px-[6vw] md:px-[4vw] py-16 md:py-24 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/15">
          <div>
            <div className="flex items-baseline gap-2 mb-8">
              <h2 className="font-display text-[12vw] md:text-[6vw] leading-[0.88] uppercase text-white">
                WE&apos;RE TIGER CHAMBER
              </h2>
              <span className="font-display text-[12vw] md:text-[6vw] leading-[0.88] text-[#FF0033]">.</span>
            </div>

            <p className="font-sans-body text-base md:text-xl text-white/80 leading-relaxed mb-8 max-w-xl">
              From Johor-Singapore SEZ roundtables to closed-door sovereign LP deal rooms, from ambitious SMEs to global family offices — we convene sovereign capital, engineer high-trust introductions, and execute cross-border expansion.
            </p>

            <button
              onClick={() => onScrollTo('projects')}
              className="inline-flex items-center gap-3 font-mono-tech text-xs uppercase tracking-widest text-white border-b border-[#FF0033] pb-1.5 hover:text-[#FF0033] transition-colors cursor-pointer mb-12"
            >
              <span>VIEW INSTITUTIONAL SHOWCASE</span>
              <span>→</span>
            </button>
          </div>

          <div className="pt-8 border-t border-white/15">
            <p className="font-sans-body text-sm md:text-base text-white/60 leading-relaxed mb-6 max-w-lg">
              We don&apos;t host ceremonial conferences; we operate an independent Singapore institution that compounds cross-border commercial relationships year-round.
            </p>
            <button
              onClick={() => onOpenModal('Institutional Charter')}
              className="inline-flex items-center gap-3 font-mono-tech text-xs uppercase tracking-widest text-white/90 hover:text-[#FF0033] transition-colors cursor-pointer"
            >
              <span>INSTITUTIONAL CHARTER</span>
              <span>→</span>
            </button>
          </div>
        </div>

        {/* Unique Video 5: Asian Executives Boardroom */}
        <div className="w-full lg:w-1/2 relative min-h-[420px] lg:min-h-[620px] overflow-hidden bg-black">
          <video
            src="videos/asian-execs.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover filter brightness-[0.78] contrast-[1.08]"
          />
        </div>
      </section>
    </>
  );
};
