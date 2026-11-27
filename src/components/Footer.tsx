import React from 'react';
import { ArrowUpRight, ShieldCheck, MapPin, Mail, Phone, Globe } from 'lucide-react';

interface FooterProps {
  onOpenModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenModal }) => {
  return (
    <footer className="bg-[#0B1320] text-white pt-20 pb-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Hero Callout (Foaster AI editorial style) */}
        <div className="pb-16 border-b border-neutral-800/80 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <span className="font-editorial-mono text-xs uppercase tracking-widest text-[#D4AF37] block mb-3">
              THE DAVOS OF THE EAST · INAUGURAL CONVENING 2027
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              A permanent high-trust bridge between Asian enterprise and global capital.
            </h2>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <button
              onClick={onOpenModal}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C29236] text-black font-semibold text-xs hover:bg-[#d4af37] shadow-lg transition-all"
            >
              <span>Request Delegation Credentials</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="#membership"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-neutral-900 text-neutral-300 font-semibold text-xs hover:bg-neutral-800 border border-neutral-700 transition-all text-center"
            >
              <span>Explore Membership Tiers</span>
            </a>
          </div>
        </div>

        {/* Multi-Column Institutional Directory */}
        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 text-xs border-b border-neutral-800/80">
          
          {/* Col 1: Brand & Mission */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 rounded-sm bg-[#C29236] flex items-center justify-center text-black font-bold">
                T
              </div>
              <span className="text-base font-bold tracking-tight text-white uppercase">
                TIGER SUMMIT
              </span>
            </div>
            <p className="text-neutral-400 leading-relaxed mb-6 max-w-sm">
              An independent, membership-led international business institution incorporated in Singapore. Connecting businesses, capital, and bilateral economic corridors across Asia, the Gulf, and the Indo-Pacific.
            </p>
            <div className="space-y-1.5 text-neutral-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C29236]" />
                <span>Headquarters: Marina Bay Financial Centre, Singapore 018981</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C29236]" />
                <span>Secretariat: secretariat@tigersummit.org</span>
              </div>
            </div>
          </div>

          {/* Col 2: The Convening */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#D4AF37] font-semibold mb-3">
              The Convening
            </h4>
            <ul className="space-y-2 text-neutral-400">
              <li><a href="#convening" className="hover:text-white transition-colors">Summit Plenaries & Agenda</a></li>
              <li><a href="#convening" className="hover:text-white transition-colors">Chatham House Roundtables</a></li>
              <li><a href="#corridors" className="hover:text-white transition-colors">Johor-Singapore SEZ Mission</a></li>
              <li><a href="#awards" className="hover:text-white transition-colors">Tiger Excellence Awards Gala</a></li>
              <li><a href="#membership" className="hover:text-white transition-colors">Member Directory Registry</a></li>
            </ul>
          </div>

          {/* Col 3: Strategic Corridors */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#D4AF37] font-semibold mb-3">
              Corridor Desks
            </h4>
            <ul className="space-y-2 text-neutral-400">
              <li><a href="#corridors" className="hover:text-white transition-colors">🇸🇬 🇲🇾 Singapore & Malaysia</a></li>
              <li><a href="#corridors" className="hover:text-white transition-colors">🇮🇳 Singapore & India Corridor</a></li>
              <li><a href="#corridors" className="hover:text-white transition-colors">🇦🇪 UAE / Dubai & GCC Gateway</a></li>
              <li><a href="#corridors" className="hover:text-white transition-colors">🇦🇺 Australia & Indo-Pacific</a></li>
              <li><a href="#deal-desk" className="hover:text-white transition-colors">IBIC Matchmaking Desk</a></li>
            </ul>
          </div>

          {/* Col 4: Governance & Integrity */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#D4AF37] font-semibold mb-3">
              Governance & Legal
            </h4>
            <ul className="space-y-2 text-neutral-400">
              <li><a href="#governance" className="hover:text-white transition-colors">Founding Chairman & Board</a></li>
              <li><a href="#governance" className="hover:text-white transition-colors">Fiduciary Safeguards Code</a></li>
              <li><a href="#awards" className="hover:text-white transition-colors">Independent Awards Jury</a></li>
              <li><a href="#intelligence" className="hover:text-white transition-colors">Macro Intelligence Dispatch</a></li>
              <li><a href="#governance" className="hover:text-white transition-colors">Annual Financial Audit</a></li>
            </ul>
          </div>

        </div>

        {/* Mandatory Legal & Independence Disclosure (Strictly adhering to business plan pages 1, 2, 6) */}
        <div className="py-6 border-b border-neutral-800 text-[11px] text-neutral-500 leading-relaxed space-y-2">
          <p>
            <strong className="text-neutral-400">Institutional Independence & Disclaimer:</strong> “The Davos of the East” is a descriptive aspirational phrase denoting a high-trust international business ecosystem. Tiger Summit Forum is a standalone, legally independent Singapore institution and maintains no affiliation with, endorsement from, or official connection to the World Economic Forum or the annual Davos meeting.
          </p>
          <p>
            Babu James serves as Founding Chairman; Aerial Holdings is referenced solely as part of his professional background and credibility, and is not an owner, operator, or sponsor of the forum. All investment and commercial matchmaking conducted by the International Business & Investment Connect Desk (IBIC) is non-custodial and non-transactional; regulated investment and securities matters are referred to appropriately licensed financial practitioners.
          </p>
        </div>

        {/* Bottom Legal Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 gap-4">
          <div>
            © 2026–2027 Tiger Summit Forum. Registered in the Republic of Singapore. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-neutral-300 transition-colors">Privacy Charter</a>
            <a href="#" className="hover:text-neutral-300 transition-colors">Terms of Accreditation</a>
            <a href="#" className="hover:text-neutral-300 transition-colors">Anti-Bribery Code</a>
            <a href="#" className="hover:text-neutral-300 transition-colors">Constitution & Bylaws</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
