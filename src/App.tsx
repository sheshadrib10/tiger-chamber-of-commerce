import React, { useState, useEffect } from 'react';
import { LayrSplashAndNav } from './components/LayrSplashAndNav';
import { LayrHeroAndManifesto } from './components/LayrHeroAndManifesto';
import { LayrRedMarqueeAndSplit } from './components/LayrRedMarqueeAndSplit';
import { LayrPillarsAccordion } from './components/LayrPillarsAccordion';
import { LayrWhiteShowcase } from './components/LayrWhiteShowcase';
import { LayrDirectories } from './components/LayrDirectories';
import { LayrTestimonialsAndFooter } from './components/LayrTestimonialsAndFooter';
import { DelegationModal } from './components/DelegationModal';
import { youtubeAudio } from './utils/youtubeAudio';

export const App: React.FC = () => {
  const [entered, setEntered] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalReason, setModalReason] = useState<string | undefined>(undefined);

  useEffect(() => {
    youtubeAudio.init('yt-industry-player');
    return () => {
      youtubeAudio.stop();
    };
  }, []);

  const handleEnter = () => {
    setEntered(true);
    youtubeAudio.startFrom65();
    setSoundOn(true);
  };

  const handleToggleSound = () => {
    const nextState = youtubeAudio.toggle();
    setSoundOn(nextState);
  };

  const handleOpenModal = (reason?: string) => {
    setModalReason(reason);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalReason(undefined);
  };

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans-body selection:bg-[#FF0033] selection:text-white">
      {/* Hidden YouTube IFrame Audio Player (Industry Soundtrack looped 65s -> 165s) */}
      <div
        id="yt-industry-player"
        className="fixed -top-10 -left-10 w-1 h-1 opacity-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* 1. LAYR Entry Gate (Sound Required) & Fixed Top Navigation */}
      <LayrSplashAndNav
        entered={entered}
        onEnter={handleEnter}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        onOpenModal={handleOpenModal}
      />

      {/* 2. LAYR Full-Bleed Real Video Hero & Dark Manifesto */}
      <LayrHeroAndManifesto onOpenModal={handleOpenModal} />

      {/* 3. LAYR Signature Electric Red Marquee & 50/50 Split Video Section */}
      <LayrRedMarqueeAndSplit
        onOpenModal={handleOpenModal}
        onScrollTo={handleScrollTo}
      />

      {/* 4. LAYR 01-05 Accordion & 01/02/03 Monumental Video Feature Cards */}
      <LayrPillarsAccordion onScrollTo={handleScrollTo} />

      {/* 5. LAYR Pure-White Horizontal Video Showcase */}
      <LayrWhiteShowcase
        onOpenModal={handleOpenModal}
        onScrollTo={handleScrollTo}
      />

      {/* 6. Full Interactive Chamber Directories (100% LAYR Black/White/Red Design) */}
      <LayrDirectories onOpenModal={handleOpenModal} />

      {/* 7. LAYR Dark Institutional Proof & Punchy Footer */}
      <LayrTestimonialsAndFooter
        onOpenModal={handleOpenModal}
        onScrollTo={handleScrollTo}
      />

      {/* Interactive Accreditation & Pass Modal */}
      <DelegationModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        defaultTierOrReason={modalReason}
      />
    </div>
  );
};

export default App;
