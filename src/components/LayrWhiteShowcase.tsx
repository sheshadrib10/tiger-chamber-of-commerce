import React from 'react';

interface LayrWhiteShowcaseProps {
  onOpenModal: (reason?: string) => void;
  onScrollTo: (id: string) => void;
}

const SHOWCASE_CARDS = [
  {
    title: 'SINGAPORE MARINA BAY HQ',
    subtitle: 'Financial & Sovereign Capital Anchor',
    video: 'videos/sg-aerial.mp4',
    target: 'convening',
  },
  {
    title: 'JOHOR-SINGAPORE SEZ',
    subtitle: 'S$ 153B Cross-Border Trade & Energy Grid',
    video: 'videos/malaysia-corridor.mp4',
    target: 'corridors',
  },
  {
    title: 'EXECUTIVE DEAL ROOMS',
    subtitle: 'Double-Blind IBIC Matchmaking Protocol',
    video: 'videos/deal-room-execs.mp4',
    target: 'deal-desk',
  },
  {
    title: 'ACHIEVEMENTS & PLENARIES',
    subtitle: 'The Fullerton Hotel · 8 Merit Categories',
    video: 'videos/presentation.mp4',
    target: 'awards',
  },
];

export const LayrWhiteShowcase: React.FC<LayrWhiteShowcaseProps> = ({
  onOpenModal,
  onScrollTo,
}) => {
  return (
    <section id="projects" className="relative w-full overflow-hidden bg-white text-black py-20 md:py-28">
      <div className="px-[6vw] md:px-[4vw] mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="font-display text-[11vw] md:text-[6.2vw] leading-[0.88] uppercase text-black tracking-tight">
            IT&apos;S TIME FOR THE <br />
            ASIAN TIGERS.
          </h2>
        </div>

        <button
          onClick={() => onOpenModal('Showcase Delegation Request')}
          className="inline-flex items-center gap-3 px-7 py-4 bg-black text-white font-display text-2xl uppercase tracking-wider hover:bg-[#FF0033] transition-colors cursor-pointer w-fit"
        >
          <span>REQUEST DELEGATION</span>
          <span>➔</span>
        </button>
      </div>

      <div className="projects-track flex gap-6 overflow-x-auto px-[6vw] md:px-[4vw] pb-6 snap-x snap-mandatory">
        {SHOWCASE_CARDS.map((card) => (
          <div
            key={card.title}
            onClick={() => onScrollTo(card.target)}
            className="snap-start shrink-0 w-[82vw] sm:w-[46vw] lg:w-[34vw] group cursor-pointer border border-black/15 bg-white hover:border-[#FF0033] transition-colors"
          >
            <div className="relative h-72 md:h-88 overflow-hidden bg-black">
              <video
                src={card.video}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover filter contrast-[1.08] group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="p-6 flex items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-3xl uppercase text-black group-hover:text-[#FF0033] transition-colors">
                  {card.title}
                </h3>
                <p className="font-sans-body text-xs md:text-sm text-neutral-600 mt-1">
                  {card.subtitle}
                </p>
              </div>
              <span className="font-mono-tech text-xl text-black group-hover:text-[#FF0033] group-hover:translate-x-1 transition-all">
                ➔
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
