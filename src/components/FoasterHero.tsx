import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Play, Shield, MapPin, Sparkles } from 'lucide-react';
import { TigerChamberLogo } from './TigerChamberLogo';

interface FoasterHeroProps {
  onOpenModal: (reason?: string) => void;
  onOpenVideoModal: () => void;
  onSelectTab: (tabId: string) => void;
}

export const FoasterHero: React.FC<FoasterHeroProps> = ({ onOpenModal, onOpenVideoModal, onSelectTab }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* 1. Top Partnership Notice (Foaster AI Header Ribbon) */}
      <a 
        href="#announcement" 
        onClick={(e) => { e.preventDefault(); onSelectTab('announcement'); }}
        className="partnership-notice"
      >
        <span className="badge">Singapore × Malaysia</span>
        <span>Tiger Chamber of Commerce · Unlocking the Johor-Singapore Special Economic Zone (JS-SEZ)</span>
        <span className="arr">↗</span>
      </a>

      {/* 2. Foaster Minimal Header */}
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <nav className="lh-nav">
          
          {/* Official Tiger Chamber of Commerce Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <TigerChamberLogo size="sm" showSubtitle={false} />
          </a>

          {/* Centered Navigation Links */}
          <div className="lh-links">
            <a href="#platform" onClick={(e) => { e.preventDefault(); onSelectTab('platform'); }}>Platform</a>
            <a href="#corridors" onClick={(e) => { e.preventDefault(); onSelectTab('corridors'); }}>Corridors</a>
            <a href="#deal-desk" onClick={(e) => { e.preventDefault(); onSelectTab('deal-desk'); }}>IBIC Deal Desk</a>
            <a href="#convening" onClick={(e) => { e.preventDefault(); onSelectTab('convening'); }}>Convening</a>
            <a href="#awards" onClick={(e) => { e.preventDefault(); onSelectTab('awards'); }}>Awards</a>
            <a href="#membership" onClick={(e) => { e.preventDefault(); onSelectTab('membership'); }}>Membership</a>
            <a href="#governance" onClick={(e) => { e.preventDefault(); onSelectTab('governance'); }}>Governance</a>
          </div>

          {/* Right CTA Pill Button */}
          <div className="justify-self-end flex items-center gap-3">
            <button
              onClick={() => onOpenModal('Header Delegation CTA')}
              className="lh-button"
            >
              <span>Request delegation</span>
              <span>↗</span>
            </button>
          </div>

        </nav>
      </header>

      {/* 3. Foaster Cinematic Hero Section with High-Resolution Backdrop & Film Vignette */}
      <section className="lh-hero-cinematic relative overflow-hidden" id="top">
        
        {/* Real High-Resolution Photography: Singapore Marina Bay Skyline at Dusk */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/singapore-skyline.jpg"
            alt="Singapore Marina Bay Skyline at Twilight"
            className="w-full h-full object-cover filter brightness-[0.45] contrast-[1.12] scale-105 transform motion-safe:animate-pulse duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d1217]/95 via-[#0d1217]/85 to-[#0d1217]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1217] via-transparent to-[#0d1217]/70" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 lh-hero-copy">
          <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-mono uppercase tracking-wider text-[#F5D061] mb-6">
            <span className="w-2 h-2 rounded-full bg-[#F5D061] animate-ping"></span>
            The Davos of the East · Singapore 2027
          </div>

          <h1 id="hero-title" className="text-white drop-shadow-sm">
            For leaders setting a new standard in Asian enterprise.
          </h1>

          <p className="sub drop-shadow-sm">
            <strong className="text-white font-medium">Tiger Chamber of Commerce</strong> is the independent international business and investment institution connecting high-growth enterprises and global sovereign capital across Asia and key global corridors.
          </p>

          <div className="lh-hero-row">
            <button
              onClick={() => onOpenModal('Hero Delegation Access')}
              className="lh-button lh-button-white shadow-xl hover:shadow-2xl"
            >
              <span>Request delegation access</span>
              <span>↗</span>
            </button>

            <span className="lh-yc">
              <b>TC</b> Standalone Singapore Chamber
            </span>

            <button 
              type="button" 
              onClick={onOpenVideoModal}
              className="lh-sound shadow-lg group"
            >
              <Play className="w-3.5 h-3.5 fill-current text-[#F5D061] group-hover:scale-110 transition-transform" />
              <span>Watch convening film · 1:45</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Foaster Intro Section (Take on bigger markets) */}
      <section className="lh-intro" id="a-new-scale">
        <div className="lh-intro-grid wrap">
          <div>
            <h2 id="launch-title">
              Take on bigger cross-border markets.
            </h2>
          </div>
          <div>
            <p className="lh-statement">
              Bilateral trade corridors. Permission-based deal flow. Sovereign capital. An independent institution connecting Singapore, Malaysia, India, Dubai, and Australia.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
