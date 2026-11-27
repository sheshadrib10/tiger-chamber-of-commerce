import React from 'react';
import { TigerChamberLogo } from './TigerChamberLogo';

interface LayrTestimonialsAndFooterProps {
  onOpenModal: (reason?: string) => void;
  onScrollTo: (id: string) => void;
}

const PROOF_BLOCKS = [
  {
    stat: '500+',
    statLabel: 'ACCREDITED DELEGATES',
    quote:
      '"Tiger Chamber of Commerce is built as a standalone Singapore institution—uniting SMEs, sovereign wealth allocators, and enterprise leaders through practical commercial introductions rather than empty rhetoric."',
    author: 'BABU JAMES · FOUNDING CHAIRMAN, TIGER CHAMBER OF COMMERCE',
  },
  {
    stat: 'S$14.8B+',
    statLabel: 'MEMBER ENTERPRISE VALUE',
    quote:
      '"The Johor-Singapore Special Economic Zone and the Gulf–ASEAN corridor represent the single highest-conviction capital arbitrage in Asia today. Having a double-blind IBIC desk changes how deals get done."',
    author: 'MANAGING DIRECTOR · STRAITS SOVEREIGN & FAMILY OFFICE COUNCIL',
  },
  {
    stat: '1,200+',
    statLabel: 'CONSENTED INTRODUCTIONS / YR',
    quote:
      '"Zero cold outreach, zero pay-to-play awards. Every counterparty we meet through the Chamber is screened for readiness, governance integrity, and bilateral fit."',
    author: 'REGIONAL CEO · PAN-ASIAN ADVANCED MANUFACTURING CONSORTIUM',
  },
  {
    stat: '5 HUBS',
    statLabel: 'SG · MY · IN · UAE · AU',
    quote:
      '"From Marina Bay Sands plenaries to Kuala Lumpur site missions, Mumbai deep-tech exchanges, and Dubai LP conclaves—it is undeniably time for the Asian Tigers."',
    author: 'CHAPTER LEAD · BILATERAL TRADE & INVESTMENT DESK',
  },
];

export const LayrTestimonialsAndFooter: React.FC<LayrTestimonialsAndFooterProps> = ({
  onOpenModal,
  onScrollTo,
}) => {
  return (
    <>
      {/* 1. Dark Institutional Proof & Metrics Section (LAYR Media Testimonials layout) */}
      <section id="proof" className="w-full bg-black text-white px-[6vw] md:px-[4vw] py-20 md:py-28 border-t border-white/15">
        <div className="mb-14 flex flex-wrap items-center gap-3 font-mono-tech text-xs uppercase tracking-widest text-white/50">
          <span className="text-[#FF0033] font-bold">institutional proof</span>
          <span>|</span>
          <span>real corridors</span>
          <span>|</span>
          <span>real capital</span>
          <span>|</span>
          <span>real outcomes</span>
        </div>

        <div className="divide-y divide-white/15 border-t border-b border-white/15">
          {PROOF_BLOCKS.map((item, idx) => (
            <div
              key={idx}
              className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-4">
                <div className="font-display text-[16vw] sm:text-[10vw] lg:text-[6.5vw] leading-[0.85] text-white">
                  {item.stat}
                </div>
                <div className="font-mono-tech text-xs uppercase tracking-widest text-[#FF0033] mt-2 font-bold">
                  {item.statLabel}
                </div>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <p className="font-sans-body text-lg md:text-2xl text-white/90 leading-relaxed font-normal">
                  {item.quote}
                </p>
                <p className="font-mono-tech text-xs uppercase tracking-wider text-white/50">
                  [ {item.author} ]
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Punchy LAYR-Style Footer */}
      <footer className="w-full bg-black text-white pt-16 pb-12 px-[6vw] md:px-[4vw] overflow-x-clip">
        {/* Top CTA Block ("Got a project idea? We're here to team up.") */}
        <div className="pb-16 border-b border-white/15 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#FF0033] mb-4">
              [ SINGAPORE CONVENING 2027 ]
            </p>
            <h2 className="font-display text-[11vw] md:text-[5.5vw] leading-[0.9] uppercase text-white">
              REQUEST DELEGATION <br />
              ACCREDITATION.
            </h2>
            <a
              href="mailto:secretariat@tigerchamber.org"
              onClick={(e) => {
                e.preventDefault();
                onOpenModal('Footer Secretariat Inquiry');
              }}
              className="inline-block font-mono-tech text-base md:text-2xl text-white/80 hover:text-[#FF0033] border-b border-white/30 hover:border-[#FF0033] pb-1 mt-6 transition-colors"
            >
              secretariat@tigerchamber.org ↗
            </a>
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => onOpenModal('Footer Delegation CTA')}
              className="px-8 py-4 bg-[#FF0033] text-white font-display text-2xl uppercase tracking-wider hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              REQUEST DELEGATION →
            </button>
            <button
              onClick={() => onScrollTo('membership-anchor')}
              className="px-8 py-4 bg-transparent border border-white/30 text-white font-display text-2xl uppercase tracking-wider hover:border-white transition-colors cursor-pointer"
            >
              FELLOWSHIP TIERS
            </button>
          </div>
        </div>

        {/* Giant Footer Wordmark + Links */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-b border-white/15">
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-4">
              <TigerChamberLogo variant="light" size="md" />
            </div>
            <p className="font-mono-tech text-xs uppercase tracking-wider text-white/50">
              Singapore HQ — Marina Bay Financial Centre, Republic of Singapore
            </p>
          </div>

          <div className="md:col-span-6 flex flex-wrap md:justify-end gap-6 font-mono-tech text-xs uppercase tracking-wider text-white/70">
            <button onClick={() => onScrollTo('top')} className="hover:text-[#FF0033] cursor-pointer">HOME</button>
            <button onClick={() => onScrollTo('corridors')} className="hover:text-[#FF0033] cursor-pointer">CORRIDORS</button>
            <button onClick={() => onScrollTo('deal-desk')} className="hover:text-[#FF0033] cursor-pointer">IBIC DESK</button>
            <button onClick={() => onScrollTo('convening')} className="hover:text-[#FF0033] cursor-pointer">CONVENING</button>
            <button onClick={() => onScrollTo('awards')} className="hover:text-[#FF0033] cursor-pointer">AWARDS</button>
            <button onClick={() => onScrollTo('membership')} className="hover:text-[#FF0033] cursor-pointer">MEMBERSHIP</button>
            <button onClick={() => onScrollTo('governance')} className="hover:text-[#FF0033] cursor-pointer">GOVERNANCE</button>
          </div>
        </div>

        {/* Institutional Independence Disclaimer */}
        <div className="py-6 text-[11px] font-sans-body text-white/45 leading-relaxed space-y-1.5 border-b border-white/10">
          <p>
            <strong className="text-white/70">Institutional Independence &amp; Non-Affiliation:</strong> “The Davos of the East” is a descriptive positioning phrase for a high-trust international business ecosystem. Tiger Chamber of Commerce is a standalone, independent Singapore institution and is not affiliated with, endorsed by, or associated with the World Economic Forum or the Davos annual meeting.
          </p>
          <p>
            Babu James serves as Founding Chairman; Aerial Holdings is referenced solely as part of his professional background and is not an owner, operator, or sponsor of the chamber. All IBIC Desk introductions are strictly non-custodial and non-transactional.
          </p>
        </div>

        <div className="pt-6 flex flex-wrap justify-between items-center gap-4 font-mono-tech text-[11px] text-white/40 uppercase">
          <span>© 2026–2027 TIGER CHAMBER OF COMMERCE LTD. ALL RIGHTS RESERVED.</span>
          <span>SINGAPORE · MALAYSIA · INDIA · DUBAI · AUSTRALIA</span>
        </div>
      </footer>
    </>
  );
};
