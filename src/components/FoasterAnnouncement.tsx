import React from 'react';

interface FoasterAnnouncementProps {
  onOpenModal: (reason?: string) => void;
}

export const FoasterAnnouncement: React.FC<FoasterAnnouncementProps> = ({ onOpenModal }) => {
  return (
    <section id="announcement" className="wrap home-announcement">
      <div 
        onClick={() => onOpenModal('Singapore-Malaysia Bilateral SEZ Briefing')}
        className="home-announcement-card cursor-pointer group"
      >
        <div className="home-announcement-copy">
          <div>
            <p className="home-announcement-partners">Singapore × Malaysia</p>
            <h2 id="kea-announcement-title">
              Unlocking the Johor-Singapore Special Economic Zone.
            </h2>
            <p>
              Tiger Chamber of Commerce convenes Singapore’s sovereign finance powerhouse and Malaysia’s industrial manufacturing depth across the Johor-Singapore SEZ—unlocking cross-border energy grids, passport-free QR customs, and dual-tax benefits.
            </p>
          </div>
          <span className="home-announcement-link group-hover:underline underline-offset-4">
            <span>Read the bilateral briefing & delegation schedule</span>
            <span className="arr">↗</span>
          </span>
        </div>

        {/* Visual Panel with Real High-Resolution Photography */}
        <div className="relative min-h-[340px] overflow-hidden flex flex-col justify-between p-8 text-white">
          <img
            src="/images/cross-border-bridge.jpg"
            alt="Johor-Singapore Cross-Border Infrastructure"
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.55] contrast-[1.1] group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40 pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between text-xs font-mono text-neutral-300">
            <span>BILATERAL INITIATIVE 2026/27</span>
            <span className="text-[#F5D061] font-semibold bg-black/40 px-2 py-0.5 rounded backdrop-blur-xs">
              JS-SEZ CHAPTER
            </span>
          </div>

          <div className="relative z-10 space-y-3 my-auto py-6">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🇸🇬</span>
              <span className="text-xl text-[#F5D061]">⇄</span>
              <span className="text-3xl">🇲🇾</span>
            </div>
            <div className="text-xl font-bold tracking-tight text-white leading-tight">
              Passport-Free QR Clearance & Dual-Tax Harmonization
            </div>
            <div className="text-xs text-neutral-200 font-mono">
              Signed by Bilateral Ministerial Working Group · Q2 Executive Mission Open
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-xs text-neutral-300 font-mono pt-4 border-t border-white/20">
            <span>Target: S$ 153B Annual Volume</span>
            <span className="text-white font-semibold">30 Corporate Seats Limited</span>
          </div>
        </div>
      </div>
    </section>
  );
};
