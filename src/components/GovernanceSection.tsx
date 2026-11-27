import React from 'react';
import { GOVERNANCE_LEADERS } from '../data/summitData';
import { ShieldCheck, Scale, FileText, CheckCircle2, Building2, UserCheck, Lock } from 'lucide-react';

export const GovernanceSection: React.FC = () => {
  return (
    <section id="governance" className="py-20 md:py-28 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <span className="font-editorial-mono text-[11px] font-semibold text-[#0B1320] tracking-wider uppercase px-2.5 py-1 rounded-sm bg-neutral-100 border border-neutral-300 inline-block mb-3">
            07 / INSTITUTIONAL INTEGRITY & GOVERNANCE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1320] tracking-tight">
            Institutional Independence & Safeguards.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-600 font-normal leading-relaxed">
            Tiger Summit is established as a standalone, membership-led international business institution incorporated in Singapore. Fiduciary independence, strict conflict-of-interest protocols, and separate governance structures ensure complete operational autonomy and trust.
          </p>
        </div>

        {/* Governance Structure Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {GOVERNANCE_LEADERS.map((leader, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-2xl bg-neutral-50/80 border border-neutral-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-white border border-neutral-200 text-neutral-600 font-semibold">
                    Tier 0{idx + 1}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-[#C29236]" />
                </div>
                <h3 className="text-lg font-bold text-[#0B1320] mb-1">
                  {leader.name}
                </h3>
                <div className="text-xs font-semibold text-[#A3751E] font-mono mb-3">
                  {leader.role}
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed font-normal mb-6">
                  {leader.bio}
                </p>
              </div>

              <div className="pt-3 border-t border-neutral-200/60 text-[11px] font-mono text-neutral-500">
                {leader.institution}
              </div>
            </div>
          ))}
        </div>

        {/* 5 Standing Committees Grid (Page 2 of Business Plan) */}
        <div className="p-8 rounded-2xl bg-[#0B1320] text-white border border-neutral-800 shadow-xl mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-neutral-800 mb-6">
            <div>
              <span className="text-xs font-mono uppercase text-[#D4AF37] tracking-wider block mb-1">
                Institutional Oversight Architecture
              </span>
              <h4 className="text-xl font-bold tracking-tight text-white">
                Five Standing Oversight Committees
              </h4>
            </div>
            <div className="text-xs text-neutral-400 font-mono">
              Governed by Singapore Companies Act & Corporate Charters
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { name: 'Membership & Accreditation', role: 'Vetting member background, integrity, and admission standards.' },
              { name: 'Business & Investment Facilitation', role: 'Supervising IBIC Desk workflows, consent rules, and regulatory compliance.' },
              { name: 'Programmes & Global Convening', role: 'Curating summit agendas, bilateral trade missions, and speaker selection.' },
              { name: 'Awards & Judicial Ethics', role: 'Autonomous jury with complete recusal protocols for cross-border awards.' },
              { name: 'Finance, Audit & Risk', role: 'Independent dual-authorisation controls, annual external audits, and budgets.' }
            ].map((comm, i) => (
              <div key={i} className="p-4 rounded-xl bg-neutral-900 border border-neutral-800">
                <div className="font-mono text-xs text-[#C29236] font-bold mb-1.5">0{i + 1} / COMMITTEE</div>
                <h5 className="text-sm font-bold text-white mb-2">{comm.name}</h5>
                <p className="text-xs text-neutral-400 leading-relaxed">{comm.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Institutional Safeguards Strip (Page 2 of Business Plan) */}
        <div className="p-6 rounded-2xl bg-neutral-50 border border-neutral-200">
          <h4 className="text-sm font-bold text-[#0B1320] mb-4 flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#C29236]" />
            <span>Fiduciary Safeguards & Independence Charter</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-neutral-600 leading-relaxed">
            <div>
              <strong className="text-neutral-900 block mb-1">Standalone Legal Entity:</strong>
              Incorporated under Singapore corporate law with its own constitution, independent bank accounts, employee contracts, and member records.
            </div>
            <div>
              <strong className="text-neutral-900 block mb-1">Non-Affiliation Positioning:</strong>
              “The Davos of the East” is a descriptive aspirational phrase for a high-trust international ecosystem; Tiger Summit operates with complete brand independence.
            </div>
            <div>
              <strong className="text-neutral-900 block mb-1">Related-Party Protections:</strong>
              Strict disclosure rules governing founder associations, board recusals, and independent control over all commercial contracts.
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
