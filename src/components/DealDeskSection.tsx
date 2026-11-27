import React, { useState } from 'react';
import { ArrowRight, Check, ShieldCheck, Lock, UserCheck, Shuffle, FileText, Send, Sparkles } from 'lucide-react';

interface DealDeskSectionProps {
  onOpenModal: () => void;
}

export const DealDeskSection: React.FC<DealDeskSectionProps> = ({ onOpenModal }) => {
  // Interactive Simulator State
  const [profileType, setProfileType] = useState<'sme' | 'investor' | 'corporate'>('corporate');
  const [targetCorridor, setTargetCorridor] = useState<'sg-my' | 'sg-in' | 'sg-uae'>('sg-my');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState<any>(null);

  const handleSimulate = () => {
    setIsSimulating(true);
    setTimeout(() => {
      let matchedData = {
        corridorTitle: targetCorridor === 'sg-my' ? 'Singapore ⇄ Malaysia JS-SEZ' : targetCorridor === 'sg-in' ? 'Singapore ⇄ India Tech Corridor' : 'Singapore ⇄ UAE/Dubai Sovereign Link',
        screenedCandidates: targetCorridor === 'sg-my' ? '14 Screened Industrial Enterprises' : targetCorridor === 'sg-in' ? '9 Vetted DeepTech Scaleups' : '6 Sovereign & Family Office LPs',
        matchingScore: '96% Strategic Fit',
        governanceCompliance: 'Conflict Check Passed · Independent Clearance',
        nextStep: 'Double-blind permission request dispatched to principals'
      };
      setSimulationResult(matchedData);
      setIsSimulating(false);
    }, 600);
  };

  return (
    <section id="deal-desk" className="py-20 md:py-28 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="font-editorial-mono text-[11px] font-semibold text-[#0B1320] tracking-wider uppercase px-2.5 py-1 rounded-sm bg-neutral-100 border border-neutral-300 inline-block mb-3">
            03 / YEAR-ROUND COMMERCIAL MATCHMAKING
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1320] tracking-tight">
            The International Business & Investment Connect Desk (IBIC).
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-600 font-normal leading-relaxed">
            Conferences end in three days; business growth requires continuous facilitation. The IBIC Desk operates 365 days a year as a high-trust information gateway, engineering permission-based introductions between verified buyers, suppliers, enterprise partners, and capital allocators.
          </p>
        </div>

        {/* 5-Step Disciplined Matchmaking Protocol (From Business Plan) */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-16">
          {[
            {
              step: '01',
              title: 'Objective & Profile Screening',
              desc: 'Detailed screening for completeness, corporate legitimacy, commercial readiness, and zero conflicts of interest.'
            },
            {
              step: '02',
              title: 'Counterpart Identification',
              desc: 'Matching across accredited buyers, vetted suppliers, strategic partners, and institutional investors.'
            },
            {
              step: '03',
              title: 'Double-Blind Consent',
              desc: 'Introductions made strictly with mutual written permission from both principals. No cold lists or spam.'
            },
            {
              step: '04',
              title: 'Facilitated Connect & Briefing',
              desc: 'Structured confidential briefing curated by chapter leads, ensuring clear commercial agendas before meeting.'
            },
            {
              step: '05',
              title: 'Outcome & Milestone Tracking',
              desc: 'Audited post-meeting follow-up, recording voluntary partnership milestones and commercial expansion.'
            }
          ].map((item, idx) => (
            <div key={idx} className="p-5 rounded-xl bg-neutral-50 border border-neutral-200 relative group hover:border-[#C29236]/60 transition-all">
              <div className="font-editorial-mono text-xs font-bold text-[#C29236] mb-2">{item.step} / PROTOCOL</div>
              <h4 className="text-sm font-bold text-[#0B1320] mb-2">{item.title}</h4>
              <p className="text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Interactive Matchmaking Simulation Box */}
        <div className="bg-[#0B1320] text-white rounded-2xl p-6 sm:p-10 border border-neutral-800 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Controls */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-[#C29236]" />
                <span className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">
                  Interactive IBIC Matchmaking Simulator
                </span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-4">
                Test Your Enterprise Connectivity Profile.
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 mb-6 leading-relaxed">
                See how Tiger Summit’s permission-based facilitation pairs your balance sheet and strategic goals with pre-screened counterparts in our Singapore, Malaysia, India, or Gulf networks.
              </p>

              {/* Selector 1: Entity Type */}
              <div className="mb-4">
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-2">
                  1. Your Institutional Role:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'corporate', label: 'Established Corporate (S$15M+)' },
                    { id: 'sme', label: 'High-Growth SME' },
                    { id: 'investor', label: 'Family Office / Private Equity' }
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => { setProfileType(t.id as any); setSimulationResult(null); }}
                      className={`p-2.5 text-xs font-medium rounded-lg text-left border transition-all ${
                        profileType === t.id
                          ? 'bg-white text-[#0B1320] border-white font-semibold'
                          : 'bg-neutral-900/60 text-neutral-300 border-neutral-700 hover:border-neutral-500'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selector 2: Priority Corridor */}
              <div className="mb-6">
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-2">
                  2. Target Bilateral Corridor:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'sg-my', label: '🇸🇬 🇲🇾 Singapore–Malaysia' },
                    { id: 'sg-in', label: '🇸🇬 🇮🇳 Singapore–India' },
                    { id: 'sg-uae', label: '🇸🇬 🇦🇪 Singapore–Dubai GCC' }
                  ].map((c) => (
                    <button
                      key={c.id}
                      onClick={() => { setTargetCorridor(c.id as any); setSimulationResult(null); }}
                      className={`p-2.5 text-xs font-medium rounded-lg text-left border transition-all ${
                        targetCorridor === c.id
                          ? 'bg-[#C29236] text-black border-[#C29236] font-semibold'
                          : 'bg-neutral-900/60 text-neutral-300 border-neutral-700 hover:border-neutral-500'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleSimulate}
                disabled={isSimulating}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0B1320] text-xs font-bold hover:bg-neutral-100 transition-all shadow-md active:scale-95"
              >
                {isSimulating ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-[#0B1320] border-t-transparent rounded-full animate-spin"></span>
                    <span>Screening Corridor Directory...</span>
                  </>
                ) : (
                  <>
                    <Shuffle className="w-4 h-4 text-[#C29236]" />
                    <span>Run Matchmaking Screen</span>
                  </>
                )}
              </button>
            </div>

            {/* Simulated Result Box */}
            <div className="lg:col-span-5">
              <div className="p-6 rounded-xl bg-neutral-900/90 border border-neutral-700/80 shadow-inner">
                <div className="text-[11px] font-mono text-[#D4AF37] uppercase tracking-wider mb-3 flex items-center justify-between">
                  <span>IBIC Screen Terminal</span>
                  <span className="text-neutral-400 font-normal">v3.4 · Live</span>
                </div>

                {simulationResult ? (
                  <div className="space-y-4 animate-in fade-in duration-300">
                    <div className="p-3.5 rounded-lg bg-neutral-800 border border-neutral-700">
                      <div className="text-xs text-neutral-400">Target Corridor:</div>
                      <div className="text-sm font-bold text-white mt-0.5">{simulationResult.corridorTitle}</div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-lg bg-neutral-800 border border-neutral-700">
                        <div className="text-[10px] text-neutral-400 uppercase font-mono">Screened Cohort</div>
                        <div className="text-xs font-bold text-emerald-400 mt-1">{simulationResult.screenedCandidates}</div>
                      </div>
                      <div className="p-3 rounded-lg bg-neutral-800 border border-neutral-700">
                        <div className="text-[10px] text-neutral-400 uppercase font-mono">Compatibility</div>
                        <div className="text-xs font-bold text-[#D4AF37] mt-1">{simulationResult.matchingScore}</div>
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-neutral-800/80 border border-neutral-700 text-xs text-neutral-300">
                      <div className="flex items-center gap-1.5 text-emerald-400 font-semibold mb-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>{simulationResult.governanceCompliance}</span>
                      </div>
                      <p className="text-[11px] text-neutral-400">
                        Next: {simulationResult.nextStep}.
                      </p>
                    </div>

                    <button
                      onClick={onOpenModal}
                      className="w-full py-2.5 rounded-lg bg-[#C29236] text-black text-xs font-bold hover:bg-[#d4af37] transition-colors text-center"
                    >
                      Request Formal IBIC Onboarding →
                    </button>
                  </div>
                ) : (
                  <div className="py-12 text-center text-neutral-400 space-y-2">
                    <UserCheck className="w-8 h-8 mx-auto text-neutral-600" />
                    <p className="text-xs">Select your institutional role and target corridor above, then click "Run Matchmaking Screen" to simulate vetted deal flow.</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Regulatory & Advisory Disclaimer Strip (Directly addressing Page 3 of plan) */}
        <div className="mt-8 p-4 rounded-xl bg-neutral-50 border border-neutral-200 text-xs text-neutral-500 leading-relaxed flex items-start gap-3">
          <ShieldCheck className="w-4 h-4 text-[#C29236] shrink-0 mt-0.5" />
          <div>
            <strong className="text-neutral-700">Regulatory Integrity Notice:</strong> Tiger Summit’s IBIC Desk operates strictly as an institutional facilitator and information gateway under Singapore law. Regulated investment activities, securities brokerage, and client fund custody are referred to appropriately licensed financial professionals and regulated partners. Zero transaction-based success fees are charged.
          </div>
        </div>

      </div>
    </section>
  );
};
