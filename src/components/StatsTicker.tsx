import React from 'react';
import { SUMMIT_METRICS } from '../data/summitData';
import { Landmark, ArrowUpRight, TrendingUp, Handshake, Users, Globe2 } from 'lucide-react';

export const StatsTicker: React.FC = () => {
  return (
    <section className="bg-white border-b border-neutral-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SUMMIT_METRICS.map((metric, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-xl bg-neutral-50/70 border border-neutral-200/80 hover:border-[#C29236]/50 hover:bg-white transition-all group shadow-2xs"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-editorial-mono text-[11px] font-semibold text-neutral-600 uppercase tracking-wider">
                  0{idx + 1} / METRIC
                </span>
                <span className="w-2 h-2 rounded-full bg-[#C29236] group-hover:scale-125 transition-transform" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#0B1320] tracking-tight mb-1 font-mono">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-neutral-800 mb-0.5">
                {metric.label}
              </div>
              <div className="text-xs text-neutral-600 font-normal">
                {metric.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Corridor Stream Ticker (WEF Davos / Chamber style) */}
        <div className="mt-10 pt-8 border-t border-neutral-200/60 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-600">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-neutral-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Priority Focus Sectors & Regional Initiatives:
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {[
              'Johor-Singapore SEZ Infrastructure',
              'GCC Sovereign Capital Flows',
              'Semiconductor & Advanced Packaging',
              'Cross-Border Digital Trade & Settlement',
              'Industrial AI & Robotics',
              'Clean Energy Cross-Grid Corridors',
              'Private Credit & Mid-Market M&A'
            ].map((sector, i) => (
              <span 
                key={i}
                className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-700 text-[11px] font-medium border border-neutral-200 hover:border-neutral-300 transition-colors"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
