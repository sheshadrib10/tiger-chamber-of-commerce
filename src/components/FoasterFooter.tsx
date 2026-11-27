import React from 'react';
import { TigerChamberLogo } from './TigerChamberLogo';

interface FoasterFooterProps {
  onOpenModal: (reason?: string) => void;
  onSelectTab: (tabId: string) => void;
}

export const FoasterFooter: React.FC<FoasterFooterProps> = ({ onOpenModal, onSelectTab }) => {
  return (
    <footer className="ff-footer ff-b relative overflow-hidden" id="contact">
      
      {/* Foaster AI Signature .ff-material Architectural Library Background */}
      <div className="absolute inset-y-0 right-0 w-[55%] pointer-events-none z-0 hidden md:block">
        <img 
          src="/images/bookshelf-warm.jpg" 
          alt="Warm Architectural Executive Library"
          className="w-full h-full object-cover filter brightness-[0.4] contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#201e1b] via-[#201e1b]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#201e1b] via-transparent to-[#201e1b]" />
      </div>

      <div className="ff-copy relative z-10">
        
        {/* Brand Mark in Footer */}
        <div className="mb-6">
          <TigerChamberLogo variant="light" size="md" />
        </div>

        <p className="eyebrow" style={{ color: 'rgba(255,255,255,0.6)', borderColor: 'rgba(255,255,255,0.15)' }}>
          The Davos of the East · Singapore
        </p>
        
        <h2>
          Rethink how Asian commerce connects.
        </h2>

        <div className="ff-actions">
          <button
            onClick={() => onOpenModal('Footer Delegation Request')}
            className="ff-button shadow-xl hover:shadow-2xl"
          >
            <span>Request delegation access</span>
            <span aria-hidden="true">↗</span>
          </button>

          <button
            onClick={() => onSelectTab('membership')}
            className="ff-button"
            style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }}
          >
            <span>Explore fellowship tiers</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>

      {/* Mandatory Institutional Independence Disclaimer (Page 1, 2, 6 of Business Plan) */}
      <div className="max-w-[1440px] mx-auto px-[clamp(24px,5.4vw,112px)] pb-10 text-[11px] leading-relaxed text-neutral-400 space-y-2 border-t border-white/10 pt-6 relative z-10">
        <p>
          <strong className="text-white">Institutional Independence & Non-Affiliation:</strong> “The Davos of the East” is a descriptive positioning phrase for a high-trust international business ecosystem. <strong className="text-white">Tiger Chamber of Commerce</strong> is an independent Singapore institution and is not affiliated with, endorsed by, or associated with the World Economic Forum or the Davos annual meeting.
        </p>
        <p>
          Babu James is proposed as Founding Chairman. Aerial Holdings is referenced solely as part of his professional background and credibility, and is not an owner, operator, or sponsor of the chamber. All investment and commercial matchmaking conducted by the International Business & Investment Connect Desk (IBIC) is strictly non-custodial and non-transactional.
        </p>
      </div>

      {/* Legal Strip */}
      <div className="ff-legal relative z-10">
        <span>© 2026–2027 Tiger Chamber of Commerce Ltd.</span>
        <span>Singapore HQ · Marina Bay Financial Centre</span>
        <div className="flex gap-4">
          <a href="#governance" onClick={(e) => { e.preventDefault(); onSelectTab('governance'); }}>Governance</a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); onOpenModal('Secretariat Contact'); }}>Secretariat ↗</a>
        </div>
      </div>
    </footer>
  );
};
