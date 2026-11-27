import React, { useState } from 'react';
import { WHITEPAPERS_DATA, Whitepaper } from '../data/summitData';
import { FileText, Download, ArrowUpRight, BookOpen, Sparkles, Check } from 'lucide-react';

export const IntelligenceSection: React.FC = () => {
  const [downloadedPapers, setDownloadedPapers] = useState<string[]>([]);
  const [activePaper, setActivePaper] = useState<Whitepaper | null>(null);

  const handleDownload = (id: string, title: string) => {
    setDownloadedPapers(prev => [...prev, id]);
    // Simulate instant download notification
    alert(`Tiger Summit Executive Intelligence: "${title}" requested. Download starting in your briefing vault.`);
  };

  return (
    <section id="intelligence" className="py-20 md:py-28 bg-[#FAFAFA] border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <span className="font-editorial-mono text-[11px] font-semibold text-[#0B1320] tracking-wider uppercase px-2.5 py-1 rounded-sm bg-neutral-100 border border-neutral-300 inline-block mb-3">
              08 / STRATEGIC INTELLIGENCE & RESEARCH
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1320] tracking-tight">
              Macro Intelligence & Policy Insights.
            </h2>
            <p className="mt-3 text-base text-neutral-600 font-normal">
              Authored by Tiger Summit’s independent working groups, our research translates macro shifts in capital flows, supply chains, and cross-border trade into concrete operating decisions.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-neutral-500">
            <span>Published Quarterly · Singapore Secretariat</span>
          </div>
        </div>

        {/* Whitepapers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {WHITEPAPERS_DATA.map((paper) => {
            const isDownloaded = downloadedPapers.includes(paper.id);
            return (
              <div 
                key={paper.id}
                className="bg-white rounded-2xl border border-neutral-200/90 p-6 shadow-2xs hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3 text-xs text-neutral-500 font-mono">
                    <span className="text-[#C29236] font-semibold">{paper.code}</span>
                    <span>{paper.date}</span>
                  </div>

                  <span className="inline-block text-[10px] font-mono uppercase px-2 py-0.5 rounded-sm bg-neutral-100 text-neutral-700 font-semibold mb-3">
                    {paper.category}
                  </span>

                  <h3 className="text-lg font-bold text-[#0B1320] tracking-tight mb-3 group-hover:text-[#A3751E] transition-colors leading-snug">
                    {paper.title}
                  </h3>

                  <p className="text-xs text-neutral-600 leading-relaxed font-normal mb-6">
                    {paper.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="text-neutral-600 font-mono text-[11px]">{paper.readTime}</span>
                  <button
                    onClick={() => handleDownload(paper.id, paper.title)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all ${
                      isDownloaded
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-neutral-900 text-white hover:bg-neutral-800'
                    }`}
                  >
                    {isDownloaded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Briefing Saved</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5 text-[#C29236]" />
                        <span>Download PDF</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Intelligence Briefing Subscription Ribbon */}
        <div className="p-8 rounded-2xl bg-white border border-neutral-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h4 className="text-lg font-bold text-[#0B1320] mb-1">
              Subscribe to the Monthly Asian Macro Dispatch
            </h4>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Curated corridor capital updates, regulatory changes across Singapore, Malaysia, India, and Dubai, and notice of upcoming closed-door roundtables.
            </p>
          </div>

          <form 
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thank you. You have been subscribed to the Tiger Summit Macro Dispatch.');
            }}
            className="flex items-center gap-2 w-full md:w-auto"
          >
            <input 
              type="email" 
              required 
              placeholder="executive@institution.com"
              className="px-4 py-2.5 rounded-full border border-neutral-300 text-xs w-full sm:w-64 focus:outline-none focus:border-[#0B1320]"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-[#0B1320] text-white text-xs font-semibold hover:bg-[#162238] shrink-0 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};
