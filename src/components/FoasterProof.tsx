import React from 'react';
import { TigerChamberLogo } from './TigerChamberLogo';

interface FoasterProofProps {
  onSelectTab: (tabId: string) => void;
}

export const FoasterProof: React.FC<FoasterProofProps> = ({ onSelectTab }) => {
  return (
    <section id="proof" className="wrap home-proof">
      
      {/* Left: Giant N-Count Counter with Emblem Showcase */}
      <div className="n-count">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#c29236]/40 shadow-md bg-black shrink-0">
            <img 
              src="/images/tiger-chamber-logo.jpg" 
              alt="Tiger Chamber of Commerce Official Emblem" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#a3751e] font-semibold block">
              Official Institutional Crest
            </span>
            <span className="text-sm font-bold text-[#181818]">
              Tiger Chamber of Commerce
            </span>
          </div>
        </div>

        <span className="n-count-num">500+</span>
        <span className="n-count-label">
          accredited leaders, investors, and enterprise founders convened across key Asian Tiger economic hubs.
        </span>
        <ul>
          <li>Singapore</li>
          <li>Malaysia</li>
          <li>India</li>
          <li>United Arab Emirates</li>
          <li>Australia</li>
        </ul>
      </div>

      {/* Right: Institutional Independence Narrative */}
      <div>
        <span className="eyebrow">Built on institutional trust</span>
        <h2 id="proof-title" className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight mb-6">
          Built in Singapore. Independent by charter.
        </h2>
        <p className="text-neutral-600 text-base sm:text-lg leading-relaxed mb-6 font-normal">
          Founded in Singapore by Founding Chairman Babu James, <strong className="text-neutral-900 font-medium">Tiger Chamber of Commerce</strong> is structured as a standalone, membership-led institution. It is legally, operationally, and financially independent—with its own constitution, independent governing board, and autonomous CEO secretariat.
        </p>
        <p className="text-neutral-600 text-sm leading-relaxed mb-8 font-normal">
          Zero pay-to-play. Commercial sponsorships and membership revenues are strictly separated from our judicial awards panel and introduction workflows, ensuring that every connection is founded on authentic commercial merit.
        </p>
        <a 
          href="#governance" 
          onClick={(e) => { e.preventDefault(); onSelectTab('governance'); }}
          className="text-link"
        >
          <span>Explore our governance & independence charter</span>
          <span className="arr">↗</span>
        </a>
      </div>

    </section>
  );
};
