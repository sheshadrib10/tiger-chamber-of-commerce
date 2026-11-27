import React, { useState } from 'react';
import { AWARDS_CATEGORIES, AwardCategory } from '../data/summitData';
import { Award, ShieldCheck, CheckCircle2, ChevronRight, Scale, ExternalLink } from 'lucide-react';

interface AwardsSectionProps {
  onOpenModal: (categoryName?: string) => void;
}

export const AwardsSection: React.FC<AwardsSectionProps> = ({ onOpenModal }) => {
  const [activeCategory, setActiveCategory] = useState<AwardCategory | null>(AWARDS_CATEGORIES[0]);

  return (
    <section id="awards" className="py-20 md:py-28 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <span className="font-editorial-mono text-[11px] font-semibold text-[#0B1320] tracking-wider uppercase px-2.5 py-1 rounded-sm bg-neutral-100 border border-neutral-300 inline-block mb-3">
              05 / ANNUAL RECOGNITION & CREDIBILITY
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1320] tracking-tight">
              The Tiger Excellence Awards.
            </h2>
            <p className="mt-3 text-base text-neutral-600 font-normal">
              Conferred at the Black-Tie Gala Dinner in Singapore. We celebrate authentic cross-border enterprise builders, institutional leaders, and innovators across eight merit-based categories.
            </p>
          </div>

          {/* Strict Integrity Badge */}
          <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 lg:max-w-xs">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#0B1320] mb-1">
              <Scale className="w-4 h-4 text-[#C29236]" />
              <span>Independent Judging Charter</span>
            </div>
            <p className="text-[11px] text-neutral-500 leading-normal">
              Zero pay-to-play. Commercial sponsorships and membership revenues are legally segregated from the independent judging panel.
            </p>
          </div>
        </div>

        {/* 8 Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {AWARDS_CATEGORIES.map((cat) => {
            const isSelected = activeCategory?.id === cat.id;
            return (
              <div
                key={cat.id}
                onClick={() => setActiveCategory(cat)}
                className={`p-5 rounded-xl border text-left cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-[#0B1320] text-white border-neutral-900 shadow-lg ring-2 ring-[#C29236]/30'
                    : 'bg-[#FAFAFA] text-neutral-900 border-neutral-200 hover:border-neutral-300 hover:bg-white shadow-2xs'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`font-mono text-xs font-bold ${isSelected ? 'text-[#D4AF37]' : 'text-[#C29236]'}`}>
                    {cat.number} / CATEGORY
                  </span>
                  <Award className={`w-4 h-4 ${isSelected ? 'text-[#D4AF37]' : 'text-neutral-400'}`} />
                </div>
                <h3 className={`text-base font-bold tracking-tight mb-1.5 ${isSelected ? 'text-white' : 'text-[#0B1320]'}`}>
                  {cat.title}
                </h3>
                <p className={`text-xs leading-relaxed line-clamp-2 ${isSelected ? 'text-neutral-300' : 'text-neutral-500'}`}>
                  {cat.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {/* Detailed Criteria Box for Selected Category */}
        {activeCategory && (
          <div className="p-8 rounded-2xl bg-[#F8F9FA] border border-neutral-200/90 shadow-md mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-xs font-semibold text-[#A3751E] bg-amber-50 px-2.5 py-0.5 rounded-sm border border-amber-200">
                    Category {activeCategory.number}
                  </span>
                  <span className="text-xs text-neutral-400 font-mono">Merit-Based Nomination</span>
                </div>
                <h3 className="text-2xl font-bold text-[#0B1320] mb-2">{activeCategory.title}</h3>
                <p className="text-sm font-medium text-neutral-600 mb-4">{activeCategory.subtitle}</p>

                <div className="space-y-3 mb-6">
                  <div>
                    <span className="text-xs font-mono uppercase text-neutral-500 block mb-1">Judging & Evaluation Criteria:</span>
                    <p className="text-sm text-neutral-800 leading-relaxed font-normal">{activeCategory.criteria}</p>
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase text-neutral-500 block mb-1">Eligible Corridors & Sectors:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {activeCategory.eligibleSectors.map((sec, i) => (
                        <span key={i} className="text-xs bg-white border border-neutral-300 text-neutral-700 px-2.5 py-0.5 rounded-md font-medium">
                          {sec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-center items-start lg:items-end">
                <div className="p-5 rounded-xl bg-white border border-neutral-200 shadow-2xs w-full mb-4">
                  <div className="text-xs font-mono uppercase text-neutral-500 mb-1">Nomination Window</div>
                  <div className="text-sm font-bold text-[#0B1320]">Open for 2027 Cohort</div>
                  <div className="text-[11px] text-neutral-500 mt-1">Independent panel reviews close August 31, 2027.</div>
                </div>

                <button
                  onClick={() => onOpenModal(`Nomination: ${activeCategory.title}`)}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0B1320] text-white text-xs font-semibold hover:bg-[#162238] transition-all shadow-xs"
                >
                  <span>Nominate Enterprise or Leader</span>
                  <ChevronRight className="w-4 h-4 text-[#C29236]" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Governance & Integrity Safeguards Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-neutral-200 text-xs text-neutral-600">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#C29236] shrink-0 mt-0.5" />
            <div>
              <strong className="text-neutral-900 block font-semibold mb-0.5">Recusal & Conflict Declarations</strong>
              Jury members with current directorships or commercial equity recuse themselves from deliberations.
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#C29236] shrink-0 mt-0.5" />
            <div>
              <strong className="text-neutral-900 block font-semibold mb-0.5">Separated Sponsorships</strong>
              Corporate summit sponsors are strictly barred from receiving guaranteed nominations or awards.
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#C29236] shrink-0 mt-0.5" />
            <div>
              <strong className="text-neutral-900 block font-semibold mb-0.5">Audited Criteria</strong>
              Quantitative financials (revenue, EBITDA, employee growth) verified prior to shortlisting.
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
