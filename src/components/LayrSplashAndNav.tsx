import React, { useState } from 'react';
import { TigerChamberLogo } from './TigerChamberLogo';

interface LayrSplashAndNavProps {
  entered: boolean;
  onEnter: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  onOpenModal: (reason?: string) => void;
}

export const LayrSplashAndNav: React.FC<LayrSplashAndNavProps> = ({
  entered,
  onEnter,
  soundOn,
  onToggleSound,
  onOpenModal,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* 1. Entry Gate — Sound Required */}
      {!entered && (
        <div className="fixed inset-0 z-[1000] bg-black text-white flex flex-col justify-between p-[6vw] md:p-[4vw] overflow-y-auto select-none">
          <div className="flex items-center justify-between">
            <TigerChamberLogo variant="light" size="lg" showSubtitle={true} />
            <span className="hidden sm:inline font-mono-tech text-xs text-[#FF0033] uppercase tracking-widest">
              AUDIO EXPERIENCE
            </span>
          </div>

          <div className="max-w-5xl my-auto">
            <h1 className="font-display text-[14vw] md:text-[9vw] leading-[0.86] uppercase tracking-tight text-white mb-6">
              IT&apos;S TIME FOR THE <span className="text-[#FF0033]">ASIAN TIGERS.</span>
            </h1>
            <p className="font-sans-body text-sm md:text-lg text-white/70 max-w-xl mb-10 leading-relaxed">
              The Davos of the East. An independent Singapore institution uniting high-growth enterprise, sovereign capital, and bilateral trade corridors across Asia and the Gulf.
            </p>

            <button
              onClick={onEnter}
              className="group relative inline-flex items-center gap-5 px-10 py-5 bg-[#FF0033] text-white font-display text-2xl md:text-3xl tracking-wider uppercase hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer"
            >
              <span>ENTER</span>
              <span className="font-mono-tech text-base">→</span>
            </button>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono-tech uppercase text-white/40 border-t border-white/15 pt-5">
            <span>SINGAPORE · MALAYSIA · INDIA · DUBAI · AUSTRALIA</span>
            <span>FOUNDING CHAIRMAN: BABU JAMES</span>
          </div>
        </div>
      )}

      {/* 2. Fixed Top Navigation (Bigger Logo, No Red Dot) */}
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-[6vw] md:px-[4vw] py-[4vw] md:py-[1.6vw] z-50 select-none bg-gradient-to-b from-black/90 via-black/45 to-transparent">
        <div className="flex items-center gap-[4vw] md:gap-[3vw]">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('top');
            }}
            className="flex items-center group"
            aria-label="Tiger Chamber of Commerce Home"
          >
            <TigerChamberLogo variant="light" size="lg" showSubtitle={false} />
          </a>

          <button
            onClick={onToggleSound}
            className="flex items-center gap-2 font-mono-tech text-[11px] md:text-xs uppercase tracking-wider transition-colors duration-300 text-white/85 hover:text-white cursor-pointer"
            aria-label="Toggle Sound"
          >
            <span>[ Sound:</span>
            <span className={soundOn ? 'text-[#FF0033] font-bold' : 'text-white/60'}>
              {soundOn ? 'On' : 'Off'}
            </span>
            {soundOn && (
              <span className="inline-flex items-end gap-[2px] h-3 ml-1">
                <span className="w-[2px] bg-[#FF0033] eq-bar-1" />
                <span className="w-[2px] bg-[#FF0033] eq-bar-2" />
                <span className="w-[2px] bg-[#FF0033] eq-bar-3" />
                <span className="w-[2px] bg-[#FF0033] eq-bar-4" />
              </span>
            )}
            <span>]</span>
          </button>
        </div>

        <div className="flex items-center gap-6 md:gap-[3.5vw]">
          <button
            onClick={() => onOpenModal('Delegation Credentials')}
            className="hidden md:inline-block group relative font-mono-tech text-xs uppercase tracking-wider text-white hover:text-[#FF0033] transition-colors cursor-pointer"
          >
            <span className="absolute -top-1.5 -left-2.5 text-[#FF0033] opacity-80 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">┌</span>
            <span>REQUEST DELEGATION</span>
            <span className="absolute -bottom-1.5 -right-2.5 text-[#FF0033] opacity-80 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform">┘</span>
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="font-mono-tech text-xs uppercase tracking-wider text-white hover:text-[#FF0033] transition-colors cursor-pointer"
          >
            {menuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </nav>

      {/* 3. Fullscreen Navigation Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-black text-white flex flex-col justify-between px-[6vw] md:px-[4vw] pt-28 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-auto">
            <div className="flex flex-col space-y-2">
              {[
                { label: 'HOME', id: 'top' },
                { label: 'PILLARS', id: 'pillars' },
                { label: 'SHOWCASE', id: 'projects' },
                { label: 'CORRIDORS', id: 'corridors' },
                { label: 'IBIC DESK', id: 'deal-desk' },
                { label: 'CONVENING', id: 'convening' },
                { label: 'AWARDS', id: 'awards' },
                { label: 'MEMBERSHIP', id: 'membership' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left font-display text-[9vw] md:text-[4.2vw] leading-[0.95] uppercase text-white hover:text-[#FF0033] transition-colors cursor-pointer"
                >
                  [ {item.label} ]
                </button>
              ))}
            </div>

            <div className="flex flex-col justify-end md:items-end text-left md:text-right space-y-6">
              <div>
                <p className="font-mono-tech text-xs uppercase text-white/50 mb-2">HEADQUARTERS</p>
                <p className="font-sans-body text-base text-white">Marina Bay Financial Centre, Singapore</p>
              </div>
              <div>
                <p className="font-mono-tech text-xs uppercase text-white/50 mb-2">SECRETARIAT</p>
                <p className="font-sans-body text-base text-[#FF0033]">secretariat@tigerchamber.org</p>
              </div>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onOpenModal('Menu Delegation Request');
                }}
                className="px-7 py-3.5 bg-[#FF0033] text-white font-display text-2xl tracking-wider uppercase hover:bg-white hover:text-black transition-colors cursor-pointer w-fit"
              >
                REQUEST DELEGATION →
              </button>
            </div>
          </div>

          <div className="flex flex-wrap justify-between items-center text-xs font-mono-tech text-white/40 border-t border-white/15 pt-4">
            <span>© 2026–2027 TIGER CHAMBER OF COMMERCE — SINGAPORE</span>
            <span>INDEPENDENT INTERNATIONAL BUSINESS INSTITUTION</span>
          </div>
        </div>
      )}
    </>
  );
};
