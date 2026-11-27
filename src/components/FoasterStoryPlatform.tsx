import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Shield, TrendingUp, Users, Award, Lock, Sparkles, Building2, MapPin } from 'lucide-react';

interface FoasterStoryPlatformProps {
  onOpenModal: (reason?: string) => void;
  onSelectTab: (tabId: string) => void;
}

export const FoasterStoryPlatform: React.FC<FoasterStoryPlatformProps> = ({ onOpenModal, onSelectTab }) => {
  const [activeChapter, setActiveChapter] = useState<number>(1);

  return (
    <section id="platform" className="wrap py-20 md:py-32" data-platform-story="">
      
      {/* Section Heading (Foaster Style) */}
      <div className="home-section-heading">
        <span className="eyebrow">One Chamber. Bilateral expansion.</span>
        <h2 id="platform-title">A new scale of cross-border enterprise.</h2>
      </div>

      {/* 2-Column Story Reader: Left Sticky Visual Pin, Right 4 Chapters */}
      <div className="platform-story-reader">
        
        {/* Left Sticky Visual Pin */}
        <div className="platform-story-visual">
          <div className="platform-story-pin overflow-hidden relative">
            
            {/* Visual Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#cbd9e5] mb-4 text-xs font-mono text-[#526d81] relative z-10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#181818]"></span>
                <span className="font-semibold text-[#173b52] uppercase tracking-wider">
                  {activeChapter === 1 && 'Corridor 01 · JS-SEZ Bilateral Active'}
                  {activeChapter === 2 && 'IBIC Gateway · Permission Match Active'}
                  {activeChapter === 3 && 'Plenary 03 · Marina Bay Sands 2027'}
                  {activeChapter === 4 && 'Awards 04 · Independent Jury Vetting'}
                </span>
              </div>
              <span className="bg-white/80 px-2 py-0.5 rounded-sm text-[11px] font-medium text-[#173b52]">
                ACT 0{activeChapter} / 04
              </span>
            </div>

            {/* Dynamic Interactive Stage depending on active chapter */}
            <div className="flex-1 flex flex-col justify-center relative z-10">
              
              {activeChapter === 1 && (
                <div className="bg-white rounded-xl overflow-hidden border border-[#c8d8e5] shadow-md animate-in fade-in duration-300">
                  <div className="relative h-32 overflow-hidden">
                    <img 
                      src="/images/modern-architecture.jpg" 
                      alt="Asian Tiger Financial Infrastructure" 
                      className="w-full h-full object-cover filter brightness-[0.8]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-white text-xs">
                      <span className="font-bold flex items-center gap-1.5">
                        <span className="text-base">🇸🇬 ⇄ 🇲🇾</span> Johor-Singapore SEZ
                      </span>
                      <span className="text-[10px] font-mono bg-[#c29236] text-black px-2 py-0.5 rounded font-bold">
                        S$153B Active
                      </span>
                    </div>
                  </div>
                  <div className="p-4 space-y-2.5">
                    <p className="text-xs text-neutral-600">Cross-grid power, semiconductor packaging & biometric passport clearance.</p>
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                      <div className="bg-neutral-50 p-2 rounded border border-neutral-100">
                        <span className="text-neutral-400 block text-[10px]">CHAMBER COHORT</span>
                        <span className="font-bold text-[#181818]">140+ Enterprises</span>
                      </div>
                      <div className="bg-neutral-50 p-2 rounded border border-neutral-100">
                        <span className="text-neutral-400 block text-[10px]">DELEGATION SEATS</span>
                        <span className="font-bold text-[#181818]">30 Allocated</span>
                      </div>
                    </div>
                    <button
                      onClick={() => onSelectTab('corridors')}
                      className="w-full text-xs py-2 bg-[#181818] text-white rounded-lg font-medium hover:bg-[#333] transition-colors"
                    >
                      View All 5 Corridors →
                    </button>
                  </div>
                </div>
              )}

              {activeChapter === 2 && (
                <div className="bg-white rounded-xl overflow-hidden border border-[#c8d8e5] shadow-md animate-in fade-in duration-300">
                  <div className="relative h-32 overflow-hidden">
                    <img 
                      src="/images/sovereign-boardroom.jpg" 
                      alt="IBIC Deal Desk Boardroom" 
                      className="w-full h-full object-cover filter brightness-[0.75]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-white text-xs font-mono">
                      <span className="flex items-center gap-1.5 font-bold">
                        <Shield className="w-3.5 h-3.5 text-[#F5D061]" /> IBIC Connect Desk
                      </span>
                      <span className="text-emerald-400 text-[10px]">Double-Blind Opt-In</span>
                    </div>
                  </div>
                  <div className="p-4 space-y-2.5">
                    <div className="p-2.5 bg-neutral-50 rounded border border-neutral-200 text-xs">
                      <div className="text-[10px] text-neutral-400 uppercase font-mono">Screened Cohort</div>
                      <div className="font-bold text-neutral-900">GCC Sovereign LP ⇄ Singapore Industrial Scaleup</div>
                    </div>
                    <div className="flex items-center justify-between text-xs font-mono text-neutral-600">
                      <span>Annual Facilitated Deals:</span>
                      <span className="font-bold text-[#181818]">1,200+ / Year</span>
                    </div>
                    <button
                      onClick={() => onSelectTab('deal-desk')}
                      className="w-full text-xs py-2 bg-[#181818] text-white rounded-lg font-medium hover:bg-[#333] transition-colors"
                    >
                      Open Live IBIC Matchmaking Simulator →
                    </button>
                  </div>
                </div>
              )}

              {activeChapter === 3 && (
                <div className="bg-white rounded-xl overflow-hidden border border-[#c8d8e5] shadow-md animate-in fade-in duration-300">
                  <div className="relative h-32 overflow-hidden">
                    <img 
                      src="/images/roundtable.jpg" 
                      alt="Chatham House Roundtable" 
                      className="w-full h-full object-cover filter brightness-[0.75]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-white text-xs font-mono">
                      <span className="font-bold">18–20 NOV 2027</span>
                      <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded font-bold">
                        Chatham House Rule
                      </span>
                    </div>
                  </div>
                  <div className="p-4 space-y-2.5">
                    <h4 className="font-bold text-sm text-[#181818]">Marina Bay Sands & Fullerton Hotel</h4>
                    <p className="text-xs text-neutral-500">500+ global leaders, trade ministers, institutional LPs & unicorn founders.</p>
                    <button
                      onClick={() => onSelectTab('convening')}
                      className="w-full text-xs py-2 bg-[#181818] text-white rounded-lg font-medium hover:bg-[#333] transition-colors"
                    >
                      Explore Complete 3-Day Agenda Track →
                    </button>
                  </div>
                </div>
              )}

              {activeChapter === 4 && (
                <div className="bg-white rounded-xl overflow-hidden border border-[#c8d8e5] shadow-md animate-in fade-in duration-300">
                  <div className="relative h-32 overflow-hidden">
                    <img 
                      src="/images/gala-dinner.jpg" 
                      alt="Tiger Excellence Awards Gala Dinner" 
                      className="w-full h-full object-cover filter brightness-[0.75]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-white text-xs font-mono">
                      <span className="font-bold">Black-Tie Awards Gala</span>
                      <span className="text-[10px] bg-[#c29236] text-black px-2 py-0.5 rounded font-bold">
                        8 Categories
                      </span>
                    </div>
                  </div>
                  <div className="p-4 space-y-2.5">
                    <p className="text-xs text-neutral-600">Strict merit charter. Zero pay-to-play. Complete separation from sponsorships.</p>
                    <button
                      onClick={() => onSelectTab('awards')}
                      className="w-full text-xs py-2 bg-[#181818] text-white rounded-lg font-medium hover:bg-[#333] transition-colors"
                    >
                      View All Categories & Criteria →
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* Visual Footer Step Indicator */}
            <div className="pt-4 border-t border-[#cbd9e5] flex items-center justify-between text-xs text-[#526d81] font-mono relative z-10">
              <span>Tiger Chamber of Commerce · Singapore</span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4].map(num => (
                  <button
                    key={num}
                    onClick={() => setActiveChapter(num)}
                    className={`w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center transition-all ${
                      activeChapter === num
                        ? 'bg-[#181818] text-white'
                        : 'bg-white/80 text-[#526d81] hover:bg-white'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Right 4 Story Beats */}
        <div className="platform-story-beats">
          
          {/* Chapter 01 */}
          <div 
            className={`story-beat ${activeChapter === 1 ? 'is-current' : ''}`}
            onClick={() => setActiveChapter(1)}
          >
            <span className="story-beat-index">01 / 04</span>
            <h3>Bilateral trade corridors anchor expansion.</h3>
            <p>
              Rather than generic declarations, Tiger Chamber of Commerce anchors active bilateral corridors connecting Singapore, Malaysia, India, Dubai, and Australia. From the Johor-Singapore SEZ to cross-border deep tech, working groups turn policy into executed contracts.
            </p>
            <a 
              href="#corridors" 
              onClick={(e) => { e.preventDefault(); onSelectTab('corridors'); }}
              className="text-link"
            >
              <span>Explore the active corridors</span>
              <span className="arr">↗</span>
            </a>
          </div>

          {/* Chapter 02 */}
          <div 
            className={`story-beat ${activeChapter === 2 ? 'is-current' : ''}`}
            onClick={() => setActiveChapter(2)}
          >
            <span className="story-beat-index">02 / 04</span>
            <h3>The IBIC desk engineers vetted introductions.</h3>
            <p>
              Conferences end in three days; business growth requires continuous facilitation. The International Business & Investment Connect Desk operates year-round with strict double-blind consent, conflict screening, and zero cold outreach.
            </p>
            <a 
              href="#deal-desk" 
              onClick={(e) => { e.preventDefault(); onSelectTab('deal-desk'); }}
              className="text-link"
            >
              <span>How IBIC matchmaking works</span>
              <span className="arr">↗</span>
            </a>
          </div>

          {/* Chapter 03 */}
          <div 
            className={`story-beat ${activeChapter === 3 ? 'is-current' : ''}`}
            onClick={() => setActiveChapter(3)}
          >
            <span className="story-beat-index">03 / 04</span>
            <h3>High-trust convenings & roundtables.</h3>
            <p>
              500+ accredited delegates convene in Singapore at Marina Bay Sands and The Fullerton Hotel. Plenaries on macro sovereign wealth mobility, bilateral trade missions, and closed-door Chatham House sessions for institutional principals.
            </p>
            <a 
              href="#convening" 
              onClick={(e) => { e.preventDefault(); onSelectTab('convening'); }}
              className="text-link"
            >
              <span>Explore the 2027 summit agenda</span>
              <span className="arr">↗</span>
            </a>
          </div>

          {/* Chapter 04 */}
          <div 
            className={`story-beat ${activeChapter === 4 ? 'is-current' : ''}`}
            onClick={() => setActiveChapter(4)}
          >
            <span className="story-beat-index">04 / 04</span>
            <h3>Your enterprise network compounds.</h3>
            <p>
              Reusable cross-border market intelligence. Stronger supply chain linkages. The Tiger Excellence Awards honor authentic regional champions across eight categories, judged by an autonomous judicial panel with zero pay-to-play.
            </p>
            <a 
              href="#awards" 
              onClick={(e) => { e.preventDefault(); onSelectTab('awards'); }}
              className="text-link"
            >
              <span>The Tiger Excellence Awards</span>
              <span className="arr">↗</span>
            </a>
          </div>

        </div>

      </div>

    </section>
  );
};
