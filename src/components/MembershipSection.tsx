import React, { useState } from 'react';
import { MEMBERSHIP_TIERS, MembershipTier } from '../data/summitData';
import { Check, ShieldCheck, ArrowRight, Sparkles, Building, Briefcase, Crown } from 'lucide-react';

interface MembershipSectionProps {
  onOpenModal: (tierId?: string) => void;
}

export const MembershipSection: React.FC<MembershipSectionProps> = ({ onOpenModal }) => {
  const [billingCycle, setBillingCycle] = useState<'annual' | 'founding'>('annual');

  return (
    <section id="membership" className="py-20 md:py-28 bg-[#FAFAFA] border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div className="max-w-3xl">
            <span className="font-editorial-mono text-[11px] font-semibold text-[#0B1320] tracking-wider uppercase px-2.5 py-1 rounded-sm bg-neutral-100 border border-neutral-300 inline-block mb-3">
              06 / ANNUAL FELLOWSHIP & INSTITUTIONAL MEMBERSHIP
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1320] tracking-tight">
              A High-Trust Cross-Border Ecosystem.
            </h2>
            <p className="mt-3 text-base text-neutral-600 font-normal leading-relaxed">
              Membership provides year-round access to vetted counterparty networks, permission-based introductions, and high-level bilateral trade delegations—not speculative shortcuts or privileged regulatory influence.
            </p>
          </div>

          {/* Billing Cycle Switcher */}
          <div className="flex items-center p-1 bg-white border border-neutral-300 rounded-full shadow-2xs self-start lg:self-end">
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                billingCycle === 'annual'
                  ? 'bg-[#0B1320] text-white shadow-xs'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              Annual Commitment
            </button>
            <button
              onClick={() => setBillingCycle('founding')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                billingCycle === 'founding'
                  ? 'bg-[#0B1320] text-white shadow-xs'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              <span>Founding 2-Year Charter</span>
              <span className="px-1.5 py-0.2 bg-[#C29236]/20 text-[#A3751E] rounded-full text-[10px]">Save 15%</span>
            </button>
          </div>
        </div>

        {/* Membership Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-14 items-stretch">
          {MEMBERSHIP_TIERS.map((tier) => {
            const isRec = tier.recommended;
            const fee = billingCycle === 'founding' ? Math.round(tier.annualFeeSGD * 0.85) : tier.annualFeeSGD;

            return (
              <div
                key={tier.id}
                className={`relative rounded-2xl flex flex-col justify-between p-6 transition-all border ${
                  isRec
                    ? 'bg-white border-[#C29236] shadow-xl ring-2 ring-[#C29236]/20'
                    : 'bg-white border-neutral-200/90 hover:border-neutral-300 shadow-2xs'
                }`}
              >
                {/* Recommended Badge */}
                {isRec && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#0B1320] text-white text-[10px] font-mono uppercase tracking-wider border border-[#C29236]">
                    Most Popular
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-700 font-semibold">
                      {tier.badge}
                    </span>
                    <span className="text-[10px] text-neutral-400 font-mono">SGD / yr</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0B1320] tracking-tight mb-1">
                    {tier.name}
                  </h3>
                  
                  <div className="my-3 pb-3 border-b border-neutral-100">
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold font-mono text-[#0B1320]">
                        S${fee.toLocaleString()}
                      </span>
                      <span className="text-xs text-neutral-500">/ yr</span>
                    </div>
                    <p className="text-[11px] text-neutral-500 mt-1 line-clamp-2">
                      {tier.tagline}
                    </p>
                  </div>

                  {/* Allocation cap */}
                  <div className="mb-4 text-[10.5px] font-mono text-[#A3751E] bg-amber-50/70 p-2 rounded-md border border-amber-200/50">
                    {tier.allocationLimit}
                  </div>

                  {/* Features List */}
                  <div className="space-y-2.5 mb-6 text-xs text-neutral-700">
                    {tier.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#C29236] shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-100">
                  <button
                    onClick={() => onOpenModal(tier.id)}
                    className={`w-full py-2.5 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                      isRec
                        ? 'bg-[#0B1320] text-white hover:bg-[#162238] shadow-sm'
                        : 'bg-neutral-100 text-[#0B1320] hover:bg-neutral-200'
                    }`}
                  >
                    <span>Apply for {tier.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C29236]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Transparency & Ethical Boundaries Strip (Page 3 of Business Plan) */}
        <div className="p-6 rounded-2xl bg-white border border-neutral-200 text-xs text-neutral-600 leading-relaxed shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-100 mb-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C29236]" />
              <strong className="text-sm font-bold text-[#0B1320]">Ethical Boundaries & Membership Principles</strong>
            </div>
            <span className="text-[11px] font-mono text-neutral-400">Singapore Institutional Code 2026/27</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <strong className="text-neutral-900 block mb-1">Permission-Based Introductions</strong>
              Introductions are engineered only with mutual written consent after conflict checks. We sell access to a curated process, never cold lists.
            </div>
            <div>
              <strong className="text-neutral-900 block mb-1">Sponsored SME Places</strong>
              A dedicated endowment fund supports up to 15 emerging SMEs and non-profit innovators with subsidized participation.
            </div>
            <div>
              <strong className="text-neutral-900 block mb-1">Non-Regulatory Platform</strong>
              Tiger Summit does not lobby for regulatory exemptions or offer guaranteed investment returns. Commercial merit rules.
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
