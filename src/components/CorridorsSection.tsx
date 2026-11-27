import React, { useState } from 'react';
import { CORRIDORS_DATA, Corridor } from '../data/summitData';
import { Globe, ArrowRight, Shield, CheckCircle, ChevronRight, Layers, Building, TrendingUp } from 'lucide-react';

interface CorridorsSectionProps {
  onOpenModal: (corridorName?: string) => void;
}

export const CorridorsSection: React.FC<CorridorsSectionProps> = ({ onOpenModal }) => {
  const [selectedCorridorId, setSelectedCorridorId] = useState<string>(CORRIDORS_DATA[0].id);
  const activeCorridor = CORRIDORS_DATA.find(c => c.id === selectedCorridorId) || CORRIDORS_DATA[0];

  return (
    <section id="corridors" className="py-20 md:py-28 bg-[#FAFAFA] border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <span className="font-editorial-mono text-[11px] font-semibold text-[#0B1320] tracking-wider uppercase px-2.5 py-1 rounded-sm bg-neutral-100 border border-neutral-300 inline-block mb-3">
              02 / BILATERAL TRADE & CAPITAL CORRIDORS
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1320] tracking-tight">
              Connecting High-Trust Economic Corridors.
            </h2>
            <p className="mt-3 text-base text-neutral-600 font-normal">
              Rather than generic global declarations, Tiger Summit anchors structured bilateral and multilateral corridors where verified enterprises, investors, and state leaders execute tangible cross-border expansion.
            </p>
          </div>
          
          <div className="text-left md:text-right">
            <span className="text-xs font-mono uppercase text-neutral-500 block mb-1">Founding Architecture</span>
            <span className="text-sm font-semibold text-[#0B1320] bg-white px-3.5 py-1.5 rounded-full border border-neutral-200 shadow-2xs">
              Singapore HQ · Phase 1: Singapore & Malaysia
            </span>
          </div>
        </div>

        {/* Corridor Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {CORRIDORS_DATA.map((corridor) => {
            const isSelected = corridor.id === selectedCorridorId;
            return (
              <button
                key={corridor.id}
                onClick={() => setSelectedCorridorId(corridor.id)}
                className={`p-4 rounded-xl text-left transition-all border ${
                  isSelected
                    ? 'bg-[#0B1320] text-white border-neutral-900 shadow-md ring-2 ring-[#C29236]/30'
                    : 'bg-white text-neutral-800 border-neutral-200/90 hover:border-neutral-300 hover:bg-neutral-50/80 shadow-2xs'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{corridor.flag}</span>
                  <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full ${
                    isSelected ? 'bg-white/10 text-[#D4AF37]' : 'bg-neutral-100 text-neutral-600'
                  }`}>
                    {corridor.status}
                  </span>
                </div>
                <div className={`font-bold text-sm tracking-tight ${isSelected ? 'text-white' : 'text-[#0B1320]'}`}>
                  {corridor.country}
                </div>
                <div className={`text-xs mt-0.5 truncate ${isSelected ? 'text-neutral-400' : 'text-neutral-500'}`}>
                  {corridor.tradeVolume}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Corridor Deep-Dive Panel (Foaster Minimal Luxury Aesthetic) */}
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-xl overflow-hidden p-6 sm:p-10 transition-all">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left: Corridor Narrative & Strategic Focus */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="text-3xl">{activeCorridor.flag}</span>
                  <div>
                    <h3 className="text-2xl font-bold text-[#0B1320] tracking-tight">
                      {activeCorridor.country} Corridor
                    </h3>
                    <p className="text-xs text-neutral-500 font-mono">
                      Hub: {activeCorridor.capital} · Secretariat: {activeCorridor.leadPartner}
                    </p>
                  </div>
                </div>

                <p className="text-base text-neutral-700 leading-relaxed mb-6 font-normal">
                  {activeCorridor.description}
                </p>

                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 mb-6">
                  <div className="text-xs font-mono uppercase text-[#A3751E] font-semibold mb-1 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Strategic Focus & Arbitrage
                  </div>
                  <p className="text-sm font-medium text-neutral-800">
                    {activeCorridor.strategicFocus}
                  </p>
                </div>

                <div className="space-y-2.5 mb-8">
                  <div className="text-xs font-mono uppercase text-neutral-500 tracking-wider">
                    Bilateral Initiatives & Active Working Groups:
                  </div>
                  {activeCorridor.keyInitiatives.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-neutral-700 font-medium">
                      <CheckCircle className="w-4 h-4 text-[#C29236] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-neutral-100 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onOpenModal(activeCorridor.country)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B1320] text-white text-xs font-semibold hover:bg-[#162238] shadow-xs transition-all"
                >
                  <span>Join {activeCorridor.country} Delegation</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C29236]" />
                </button>
                <a
                  href="#deal-desk"
                  className="text-xs font-medium text-neutral-600 hover:text-black underline-offset-4 hover:underline"
                >
                  Explore Corridor Deal Pipeline →
                </a>
              </div>
            </div>

            {/* Right: Corridor Proof Metrics & Architecture */}
            <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-neutral-200 lg:pl-10 pt-8 lg:pt-0">
              <div>
                <div className="text-xs font-mono uppercase text-neutral-500 tracking-wider mb-4">
                  Corridor Footprint & Targets
                </div>

                <div className="space-y-4 mb-8">
                  {activeCorridor.metrics.map((m, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-neutral-50/70 border border-neutral-200">
                      <div className="text-2xl font-bold font-mono text-[#0B1320]">{m.value}</div>
                      <div className="text-xs font-medium text-neutral-600 mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Corridor Schedule Highlight */}
                <div className="p-4 rounded-xl bg-[#0B1320] text-white border border-neutral-800">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#D4AF37] uppercase mb-2">
                    <span>Next Bilateral Mission</span>
                    <span>Q2 2027</span>
                  </div>
                  <div className="text-sm font-semibold text-white mb-1">
                    Singapore–Malaysia High-Level Trade Delegation
                  </div>
                  <p className="text-xs text-neutral-400 mb-3 leading-relaxed">
                    Closed-door site visits to Johor-Singapore Special Economic Zone industrial zones, deep seaport terminals, and investor briefings in Kuala Lumpur.
                  </p>
                  <div className="text-[11px] text-neutral-300 flex items-center gap-1.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    Strictly limited to 30 Corporate & SME Delegates
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-neutral-500 font-mono mt-6">
                All delegations conducted under bilateral chamber protocols.
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
