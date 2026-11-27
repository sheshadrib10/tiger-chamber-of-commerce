import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X, Shield, ChevronDown } from 'lucide-react';

interface NavbarProps {
  onOpenModal: (tierId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Announcement Bar (Foaster AI style) */}
      <aside aria-label="Summit Notice" className="bg-[#0B1320] text-slate-200 text-xs py-2 px-4 border-b border-neutral-800/80 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#C29236]/20 text-[#D4AF37] border border-[#C29236]/30 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse"></span>
              Singapore 2027
            </span>
            <span className="text-neutral-300 font-normal">
              Inaugural Convening: <strong className="font-medium text-white">November 18–20, 2027</strong> · Marina Bay Sands & Fullerton Hotel
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[11px] text-neutral-400">
            <span className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#C29236]" />
              Independent Institutional Governance
            </span>
            <span className="text-neutral-600">|</span>
            <a href="#governance" className="hover:text-white transition-colors underline-offset-4 hover:underline">
              Charter & Fiduciary Safeguards
            </a>
          </div>
        </div>
      </aside>

      {/* Main Frosted Glass Navigation Bar */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-xs border-b border-neutral-200/90 py-3.5' 
            : 'bg-[#FAFAFA]/90 backdrop-blur-xs border-b border-neutral-200/50 py-4.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Mark */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-md bg-[#0B1320] flex items-center justify-center text-[#C29236] border border-[#C29236]/30 shadow-xs group-hover:border-[#C29236] transition-all">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 100 100">
                <path d="M28 72 L50 24 L72 72 L58 72 L50 48 L42 72 Z" fill="#C29236" />
                <circle cx="50" cy="35" r="4.5" fill="#FFFFFF" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base font-extrabold tracking-tight text-[#0B1320] uppercase">
                  Tiger Summit
                </span>
                <span className="text-[10px] tracking-widest px-1.5 py-0.5 rounded-sm bg-neutral-100 text-neutral-600 uppercase font-mono font-semibold">
                  SG
                </span>
              </div>
              <p className="text-[10.5px] tracking-wider uppercase text-neutral-600 font-medium font-editorial-serif italic">
                The Davos of the East
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-[13.5px] font-medium text-neutral-600">
            <a href="#convening" className="hover:text-[#0B1320] transition-colors">Convening</a>
            <a href="#corridors" className="hover:text-[#0B1320] transition-colors">Bilateral Corridors</a>
            <a href="#deal-desk" className="hover:text-[#0B1320] transition-colors">IBIC Deal Desk</a>
            <a href="#awards" className="hover:text-[#0B1320] transition-colors">Tiger Awards</a>
            <a href="#membership" className="hover:text-[#0B1320] transition-colors">Fellowship Tiers</a>
            <a href="#governance" className="hover:text-[#0B1320] transition-colors">Governance</a>
            <a href="#intelligence" className="hover:text-[#0B1320] transition-colors">Intelligence</a>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#membership"
              className="text-xs font-semibold text-neutral-700 hover:text-[#0B1320] px-3 py-2 transition-colors"
            >
              Member Directory
            </a>
            <button
              onClick={() => onOpenModal()}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-[#0B1320] text-white hover:bg-[#162238] shadow-xs hover:shadow-md transition-all active:scale-[0.98] border border-neutral-800"
            >
              <span>Request Delegation</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C29236]" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-neutral-700 hover:text-black focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-[#0B1320]" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[88px] z-30 bg-white border-b border-neutral-200 shadow-xl px-6 py-6 animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-4 text-sm font-medium text-neutral-800">
            <a 
              href="#convening" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 border-b border-neutral-100 flex items-center justify-between"
            >
              <span>The Convening & Agenda</span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400" />
            </a>
            <a 
              href="#corridors" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 border-b border-neutral-100 flex items-center justify-between"
            >
              <span>Bilateral Corridors</span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400" />
            </a>
            <a 
              href="#deal-desk" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 border-b border-neutral-100 flex items-center justify-between"
            >
              <span>IBIC Deal Desk</span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400" />
            </a>
            <a 
              href="#awards" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 border-b border-neutral-100 flex items-center justify-between"
            >
              <span>Tiger Excellence Awards</span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400" />
            </a>
            <a 
              href="#membership" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 border-b border-neutral-100 flex items-center justify-between"
            >
              <span>Fellowship & Membership Tiers</span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400" />
            </a>
            <a 
              href="#governance" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 border-b border-neutral-100 flex items-center justify-between"
            >
              <span>Institutional Governance</span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400" />
            </a>
            <a 
              href="#intelligence" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 border-b border-neutral-100 flex items-center justify-between"
            >
              <span>Intelligence & Research</span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400" />
            </a>
            <div className="pt-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0B1320] text-white font-medium text-sm shadow-md"
              >
                <span>Request Delegation Credentials</span>
                <ArrowUpRight className="w-4 h-4 text-[#C29236]" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
