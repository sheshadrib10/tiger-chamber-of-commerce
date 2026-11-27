import React, { useState } from 'react';

interface LayrPillarsAccordionProps {
  onScrollTo: (id: string) => void;
}

const ACCORDION_PILLARS = [
  {
    num: '01',
    title: 'BILATERAL CORRIDORS',
    subtitle: 'Singapore & Malaysia JS-SEZ · India · Dubai · Australia',
    desc: 'Structured cross-border trade missions, regulatory briefings, and factory/port site visits uniting Singapore sovereign finance with Malaysian industrial scale, Indian deep-tech, and GCC capital.',
    target: 'corridors',
  },
  {
    num: '02',
    title: 'IBIC DEAL DESK',
    subtitle: 'Permission-Based Matchmaking & Investment Gateway',
    desc: 'Our International Business & Investment Connect Desk screens profiles for legitimacy and conflicts, then engineers double-blind consented introductions between vetted buyers, suppliers, and investors.',
    target: 'deal-desk',
  },
  {
    num: '03',
    title: 'CLOSED-DOOR ROUNDTABLES',
    subtitle: 'Quarterly Chatham House Executive Sessions',
    desc: 'Strict Chatham House Rule dialogues uniting central bankers, institutional LPs, family office principals, and senior executives on cross-border tax shields, M&A clearances, and capital mobility.',
    target: 'convening',
  },
  {
    num: '04',
    title: 'FLAGSHIP SUMMIT 2027',
    subtitle: 'Marina Bay Sands & The Fullerton Hotel · Singapore',
    desc: 'Three days of high-density plenaries, sovereign LP deal rooms, and SME scaleup showcases uniting 500+ accredited global leaders across Asia and the Indo-Pacific.',
    target: 'convening',
  },
  {
    num: '05',
    title: 'TIGER EXCELLENCE AWARDS',
    subtitle: 'Eight Merit-Based Categories · Independent Jury',
    desc: 'Honoring Asian SMEs, emerging entrepreneurs, women in leadership, and corporate governance champions. Zero pay-to-play; sponsorships are legally segregated from judging.',
    target: 'awards',
  },
];

const FEATURE_BLOCKS = [
  {
    num: '01',
    kicker: 'Singapore HQ & Regional Corridors',
    headline: 'WE CONNECT CORRIDORS.',
    copy: 'Singapore–Malaysia Johor SEZ delegations, India deep-tech linkages, and Dubai GCC sovereign bridges. Built for real cross-border execution, not generic talk.',
    cta: 'Explore Corridors',
    target: 'corridors',
    video: 'videos/sg-skyline.mp4',
  },
  {
    num: '02',
    kicker: 'Year-Round Deal Flow',
    headline: 'WE ENGINEER INTRODUCTIONS.',
    copy: 'The IBIC Connect Desk operates 365 days a year. Every buyer, supplier, and investor introduction is pre-screened for readiness and executed only with mutual written consent.',
    cta: 'Launch IBIC Simulator',
    target: 'deal-desk',
    video: 'videos/warm-greetings.mp4',
  },
  {
    num: '03',
    kicker: 'Official Celebrations & Gala',
    headline: 'WE HONOR CHAMPIONS.',
    copy: '500+ leaders at Marina Bay Sands and The Fullerton Singapore. Three days of macro plenaries culminating in the Black-Tie Tiger Excellence Awards Gala.',
    cta: 'View Summit Agenda',
    target: 'convening',
    video: 'videos/trophy-winning.mp4',
  },
];

export const LayrPillarsAccordion: React.FC<LayrPillarsAccordionProps> = ({ onScrollTo }) => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="pillars" className="w-full bg-black text-white px-[6vw] md:px-[4vw] py-20 md:py-28 border-b border-white/15">
      <div className="mb-24 border-t border-white/20">
        {ACCORDION_PILLARS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.num}
              onClick={() => setOpenIndex(idx)}
              className="border-b border-white/20 py-6 md:py-8 cursor-pointer group transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-baseline gap-6 md:gap-12">
                  <span className="font-mono-tech text-sm md:text-lg text-[#FF0033] font-bold">
                    {item.num}
                  </span>
                  <h3 className="font-display text-3xl md:text-6xl uppercase tracking-tight text-white group-hover:text-[#FF0033] transition-colors">
                    {item.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6">
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-white/60">
                    {item.subtitle}
                  </span>
                  <span className="font-mono-tech text-xl text-white">
                    {isOpen ? '−' : '+'}
                  </span>
                </div>
              </div>

              {isOpen && (
                <div className="mt-6 md:pl-20 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <p className="md:col-span-8 font-sans-body text-sm md:text-base text-white/75 leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="md:col-span-4 flex md:justify-end">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onScrollTo(item.target);
                      }}
                      className="px-5 py-2.5 bg-white text-black font-mono-tech text-xs uppercase font-bold tracking-wider hover:bg-[#FF0033] hover:text-white transition-colors cursor-pointer"
                    >
                      OPEN {item.title} →
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="space-y-12">
        {FEATURE_BLOCKS.map((block) => (
          <div
            key={block.num}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-white/15 bg-black p-6 md:p-10 group hover:border-[#FF0033] transition-colors"
          >
            <div className="lg:col-span-1 font-display text-5xl md:text-6xl text-[#FF0033]">
              {block.num}
            </div>

            <div className="lg:col-span-6 space-y-4">
              <span className="font-mono-tech text-xs uppercase tracking-widest text-white/50 block">
                {block.kicker}
              </span>
              <h3 className="font-display text-4xl md:text-6xl uppercase leading-[0.9] text-white">
                {block.headline}
              </h3>
              <p className="font-sans-body text-sm md:text-base text-white/75 leading-relaxed max-w-xl">
                {block.copy}
              </p>
              <button
                onClick={() => onScrollTo(block.target)}
                className="inline-flex items-center gap-3 font-mono-tech text-xs uppercase tracking-widest text-white border-b border-[#FF0033] pb-1 hover:text-[#FF0033] transition-colors cursor-pointer pt-2"
              >
                <span>{block.cta}</span>
                <span>→</span>
              </button>
            </div>

            <div className="lg:col-span-5 h-64 md:h-72 overflow-hidden relative bg-neutral-950">
              <video
                src={block.video}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover filter brightness-[0.8] contrast-[1.08]"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
