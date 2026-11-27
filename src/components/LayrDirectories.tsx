import React, { useState } from 'react';
import {
  CORRIDORS_DATA,
  AGENDA_SESSIONS,
  AWARDS_CATEGORIES,
  MEMBERSHIP_TIERS,
  GOVERNANCE_LEADERS,
  WHITEPAPERS_DATA,
} from '../data/summitData';

interface LayrDirectoriesProps {
  onOpenModal: (reason?: string) => void;
}

export const LayrDirectories: React.FC<LayrDirectoriesProps> = ({ onOpenModal }) => {
  // 1. Corridors State
  const [selectedCorridorId, setSelectedCorridorId] = useState(CORRIDORS_DATA[0].id);
  const activeCorridor = CORRIDORS_DATA.find((c) => c.id === selectedCorridorId) || CORRIDORS_DATA[0];

  // 2. IBIC Simulator State
  const [profileType, setProfileType] = useState<'corporate' | 'sme' | 'investor'>('corporate');
  const [targetCorridor, setTargetCorridor] = useState<'sg-my' | 'sg-in' | 'sg-uae'>('sg-my');
  const [simResult, setSimResult] = useState<{
    corridor: string;
    cohort: string;
    fit: string;
    compliance: string;
  } | null>(null);

  // 3. Agenda State
  const [selectedDay, setSelectedDay] = useState(1);
  const [selectedTrack, setSelectedTrack] = useState('All');
  const [savedSessions, setSavedSessions] = useState<string[]>([]);

  // 4. Awards State
  const [activeAwardId, setActiveAwardId] = useState(AWARDS_CATEGORIES[0].id);
  const activeAward = AWARDS_CATEGORIES.find((a) => a.id === activeAwardId) || AWARDS_CATEGORIES[0];

  // 5. Membership State
  const [billingCycle, setBillingCycle] = useState<'annual' | 'founding'>('annual');

  const runSimulation = () => {
    setSimResult({
      corridor:
        targetCorridor === 'sg-my'
          ? 'SINGAPORE ⇄ MALAYSIA JS-SEZ'
          : targetCorridor === 'sg-in'
          ? 'SINGAPORE ⇄ INDIA TECH CORRIDOR'
          : 'SINGAPORE ⇄ DUBAI GCC SOVEREIGN LINK',
      cohort:
        targetCorridor === 'sg-my'
          ? '14 SCREENED INDUSTRIAL ENTERPRISES'
          : targetCorridor === 'sg-in'
          ? '9 VETTED DEEPTECH SCALEUPS'
          : '6 SOVEREIGN & FAMILY OFFICE LPS',
      fit: '96% STRATEGIC FIT',
      compliance: 'CONFLICT CHECK PASSED · DOUBLE-BLIND CONSENT READY',
    });
  };

  const filteredSessions = AGENDA_SESSIONS.filter(
    (s) => s.day === selectedDay && (selectedTrack === 'All' || s.track === selectedTrack)
  );

  return (
    <div id="membership-anchor">
      {/* ===================================================================== */}
      {/* 01. BILATERAL CORRIDORS (PURE BLACK #000)                             */}
      {/* ===================================================================== */}
      <section id="corridors" className="w-full bg-black text-white px-[6vw] md:px-[4vw] py-20 md:py-28 border-t border-white/15">
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#FF0033] block mb-2">
              01 / BILATERAL CORRIDORS
            </span>
            <h2 className="font-display text-[10vw] md:text-[5.5vw] leading-[0.9] uppercase text-white">
              FIVE STRATEGIC ASIAN &amp; GULF HUBS.
            </h2>
          </div>
          <p className="font-sans-body text-sm text-white/60 max-w-md">
            Structured bilateral delegations and working groups turning regional policy into executed cross-border contracts.
          </p>
        </div>

        {/* Corridor Selector Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/20 mb-12">
          {CORRIDORS_DATA.map((corridor) => {
            const active = corridor.id === selectedCorridorId;
            return (
              <button
                key={corridor.id}
                onClick={() => setSelectedCorridorId(corridor.id)}
                className={`p-6 text-left border-r border-b border-white/20 transition-colors cursor-pointer ${
                  active ? 'bg-[#FF0033] text-white' : 'bg-black text-white hover:bg-neutral-950'
                }`}
              >
                <div className="font-mono-tech text-[10px] uppercase tracking-widest opacity-80 mb-2">
                  {corridor.status}
                </div>
                <div className="font-display text-2xl md:text-3xl uppercase leading-none">
                  {corridor.country}
                </div>
                <div className="font-mono-tech text-xs mt-2 opacity-80">{corridor.tradeVolume}</div>
              </button>
            );
          })}
        </div>

        {/* Active Corridor Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border border-white/20 p-6 md:p-10 bg-neutral-950">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="font-mono-tech text-xs uppercase text-[#FF0033] mb-1">
                HUB: {activeCorridor.capital}
              </div>
              <h3 className="font-display text-4xl md:text-5xl uppercase text-white">
                {activeCorridor.country} CORRIDOR
              </h3>
            </div>

            <p className="font-sans-body text-sm md:text-base text-white/80 leading-relaxed">
              {activeCorridor.description}
            </p>

            <div className="border-l-2 border-[#FF0033] pl-4 py-1">
              <div className="font-mono-tech text-[10px] uppercase text-white/50 mb-1">
                STRATEGIC FOCUS
              </div>
              <div className="font-sans-body text-sm text-white font-medium">
                {activeCorridor.strategicFocus}
              </div>
            </div>

            <ul className="space-y-2 pt-2">
              {activeCorridor.keyInitiatives.map((init, i) => (
                <li key={i} className="font-mono-tech text-xs text-white/75 flex items-start gap-3">
                  <span className="text-[#FF0033]">→</span>
                  <span>{init}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/20 pt-8 lg:pt-0 lg:pl-10 space-y-6">
            <div className="grid grid-cols-1 gap-4">
              {activeCorridor.metrics.map((m, i) => (
                <div key={i} className="border-b border-white/15 pb-3 flex items-baseline justify-between">
                  <span className="font-mono-tech text-xs uppercase text-white/50">{m.label}</span>
                  <span className="font-display text-3xl text-white">{m.value}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => onOpenModal(`${activeCorridor.country} Delegation`)}
              className="w-full py-4 bg-white text-black font-display text-2xl uppercase tracking-wider hover:bg-[#FF0033] hover:text-white transition-colors cursor-pointer"
            >
              JOIN {activeCorridor.country.toUpperCase()} DELEGATION →
            </button>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 02. IBIC CONNECT DESK SIMULATOR (PURE WHITE #FFF)                     */}
      {/* ===================================================================== */}
      <section id="deal-desk" className="w-full bg-white text-black px-[6vw] md:px-[4vw] py-20 md:py-28">
        <div className="mb-12">
          <span className="font-mono-tech text-xs uppercase tracking-widest text-[#FF0033] font-bold block mb-2">
            02 / INTERNATIONAL BUSINESS &amp; INVESTMENT CONNECT DESK
          </span>
          <h2 className="font-display text-[10vw] md:text-[5.5vw] leading-[0.9] uppercase text-black">
            PERMISSION-BASED DEAL FLOW.
          </h2>
        </div>

        {/* 5-Step Protocol */}
        <div className="grid grid-cols-1 md:grid-cols-5 border-t border-l border-black/20 mb-14">
          {[
            { n: '01', t: 'PROFILE SCREENING', d: 'Legitimacy, readiness & conflict checks.' },
            { n: '02', t: 'TARGET MATCHING', d: 'Vetted buyers, suppliers & sovereign LPs.' },
            { n: '03', t: 'DOUBLE-BLIND OPT-IN', d: 'Written mutual consent before contact.' },
            { n: '04', t: 'FACILITATED BRIEFING', d: 'Structured commercial agenda & intro.' },
            { n: '05', t: 'OUTCOME TRACKING', d: 'Audited partnership & deal milestones.' },
          ].map((s) => (
            <div key={s.n} className="p-6 border-r border-b border-black/20">
              <div className="font-mono-tech text-xs text-[#FF0033] font-bold mb-2">{s.n}</div>
              <div className="font-display text-2xl uppercase text-black mb-2">{s.t}</div>
              <p className="font-sans-body text-xs text-neutral-600 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>

        {/* Interactive Simulator */}
        <div className="bg-black text-white p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-display text-3xl md:text-5xl uppercase text-white">
              SIMULATE YOUR IBIC MATCHMAKING PIPELINE.
            </h3>

            <div>
              <div className="font-mono-tech text-[11px] uppercase text-white/50 mb-2">
                1. INSTITUTIONAL ROLE
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { id: 'corporate', label: 'CORPORATE (S$15M+)' },
                  { id: 'sme', label: 'HIGH-GROWTH SME' },
                  { id: 'investor', label: 'SOVEREIGN / PE / FO' },
                ].map((r) => (
                  <button
                    key={r.id}
                    onClick={() => {
                      setProfileType(r.id as 'corporate' | 'sme' | 'investor');
                      setSimResult(null);
                    }}
                    className={`py-3 px-4 font-mono-tech text-xs uppercase border transition-colors cursor-pointer ${
                      profileType === r.id
                        ? 'bg-[#FF0033] border-[#FF0033] text-white font-bold'
                        : 'bg-black border-white/25 text-white/80 hover:border-white'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="font-mono-tech text-[11px] uppercase text-white/50 mb-2">
                2. TARGET CORRIDOR
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { id: 'sg-my', label: 'SINGAPORE ⇄ MALAYSIA' },
                  { id: 'sg-in', label: 'SINGAPORE ⇄ INDIA' },
                  { id: 'sg-uae', label: 'SINGAPORE ⇄ DUBAI GCC' },
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setTargetCorridor(c.id as 'sg-my' | 'sg-in' | 'sg-uae');
                      setSimResult(null);
                    }}
                    className={`py-3 px-4 font-mono-tech text-xs uppercase border transition-colors cursor-pointer ${
                      targetCorridor === c.id
                        ? 'bg-white border-white text-black font-bold'
                        : 'bg-black border-white/25 text-white/80 hover:border-white'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={runSimulation}
              className="px-8 py-4 bg-[#FF0033] text-white font-display text-2xl uppercase tracking-wider hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              RUN MATCHMAKING SCREEN →
            </button>
          </div>

          <div className="lg:col-span-5 border border-white/20 p-6 bg-neutral-950 min-h-[240px] flex flex-col justify-between">
            <div className="font-mono-tech text-[11px] uppercase text-[#FF0033] border-b border-white/15 pb-3">
              IBIC SCREEN TERMINAL
            </div>
            {simResult ? (
              <div className="space-y-4 py-4">
                <div>
                  <div className="font-mono-tech text-[10px] text-white/50">CORRIDOR</div>
                  <div className="font-display text-2xl text-white">{simResult.corridor}</div>
                </div>
                <div className="grid grid-cols-2 gap-4 border-t border-b border-white/15 py-3">
                  <div>
                    <div className="font-mono-tech text-[10px] text-white/50">VETTED COHORT</div>
                    <div className="font-mono-tech text-xs text-white font-bold mt-1">{simResult.cohort}</div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] text-white/50">COMPATIBILITY</div>
                    <div className="font-mono-tech text-xs text-[#FF0033] font-bold mt-1">{simResult.fit}</div>
                  </div>
                </div>
                <div className="font-mono-tech text-[11px] text-white/75">{simResult.compliance}</div>
                <button
                  onClick={() => onOpenModal('IBIC Onboarding')}
                  className="w-full py-3 bg-white text-black font-display text-xl uppercase hover:bg-[#FF0033] hover:text-white transition-colors cursor-pointer"
                >
                  REQUEST FORMAL ONBOARDING →
                </button>
              </div>
            ) : (
              <div className="py-12 font-mono-tech text-xs text-white/45 uppercase">
                SELECT ROLE AND CORRIDOR, THEN CLICK RUN MATCHMAKING SCREEN.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 03. FLAGSHIP 3-DAY AGENDA (PURE BLACK #000)                           */}
      {/* ===================================================================== */}
      <section id="convening" className="w-full bg-black text-white px-[6vw] md:px-[4vw] py-20 md:py-28 border-t border-white/15">
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#FF0033] block mb-2">
              03 / SINGAPORE CONVENING · 18–20 NOVEMBER 2027
            </span>
            <h2 className="font-display text-[10vw] md:text-[5.5vw] leading-[0.9] uppercase text-white">
              THREE-DAY SUMMIT PROGRAMME.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[1, 2, 3].map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDay(d)}
                className={`px-5 py-2.5 font-mono-tech text-xs uppercase border transition-colors cursor-pointer ${
                  selectedDay === d
                    ? 'bg-[#FF0033] border-[#FF0033] text-white font-bold'
                    : 'bg-black border-white/25 text-white/75 hover:border-white'
                }`}
              >
                DAY 0{d}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {['All', 'Plenary', 'Private Markets & PE', 'Bilateral Corridors', 'Tech & AI', 'Chatham House'].map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTrack(t)}
              className={`px-3.5 py-1.5 font-mono-tech text-[11px] uppercase border transition-colors cursor-pointer ${
                selectedTrack === t
                  ? 'bg-white text-black border-white font-bold'
                  : 'bg-black text-white/60 border-white/20 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="border-t border-white/20">
          {filteredSessions.map((sess) => {
            const saved = savedSessions.includes(sess.id);
            return (
              <div key={sess.id} className="py-8 border-b border-white/20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-3 space-y-1">
                  <div className="font-mono-tech text-sm text-[#FF0033] font-bold">{sess.time}</div>
                  <div className="font-mono-tech text-xs text-white/60 uppercase">{sess.venue}</div>
                  <div className="font-mono-tech text-[10px] text-white/40 uppercase">
                    {sess.track} {sess.isClosedDoor ? '· CHATHAM HOUSE' : ''}
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  <h3 className="font-display text-3xl md:text-4xl uppercase text-white leading-none">
                    {sess.title}
                  </h3>
                  <p className="font-sans-body text-sm text-white/70 leading-relaxed">
                    {sess.description}
                  </p>
                  <div className="flex flex-wrap gap-4 pt-2 font-mono-tech text-[11px] text-white/55 uppercase">
                    {sess.speakers.map((sp, i) => (
                      <span key={i}>
                        {sp.name} ({sp.organization})
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-2 flex lg:justify-end">
                  <button
                    onClick={() =>
                      setSavedSessions((prev) =>
                        prev.includes(sess.id) ? prev.filter((x) => x !== sess.id) : [...prev, sess.id]
                      )
                    }
                    className={`px-4 py-2 font-mono-tech text-xs uppercase border transition-colors cursor-pointer ${
                      saved
                        ? 'bg-[#FF0033] border-[#FF0033] text-white font-bold'
                        : 'bg-black border-white/25 text-white hover:border-white'
                    }`}
                  >
                    {saved ? 'SAVED ✓' : 'SAVE SESSION'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 04. TIGER EXCELLENCE AWARDS (PURE WHITE #FFF)                         */}
      {/* ===================================================================== */}
      <section id="awards" className="w-full bg-white text-black px-[6vw] md:px-[4vw] py-20 md:py-28">
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#FF0033] font-bold block mb-2">
              04 / BLACK-TIE GALA · ZERO PAY-TO-PLAY CHARTER
            </span>
            <h2 className="font-display text-[10vw] md:text-[5.5vw] leading-[0.9] uppercase text-black">
              TIGER EXCELLENCE AWARDS.
            </h2>
          </div>
          <p className="font-mono-tech text-xs uppercase text-neutral-600 max-w-sm border-l-2 border-[#FF0033] pl-4">
            INDEPENDENT JUDICIAL PANEL · SPONSORSHIPS LEGALLY SEGREGATED FROM JUDGING
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-black/20 mb-10">
          {AWARDS_CATEGORIES.map((cat) => {
            const active = cat.id === activeAwardId;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveAwardId(cat.id)}
                className={`p-6 text-left border-r border-b border-black/20 transition-colors cursor-pointer ${
                  active ? 'bg-black text-white' : 'bg-white text-black hover:bg-neutral-100'
                }`}
              >
                <div className="font-mono-tech text-xs text-[#FF0033] font-bold mb-2">
                  {cat.number} / CATEGORY
                </div>
                <div className="font-display text-2xl uppercase leading-tight mb-2">{cat.title}</div>
                <div className={`font-sans-body text-xs ${active ? 'text-white/70' : 'text-neutral-600'}`}>
                  {cat.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        <div className="border border-black p-6 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-3xl space-y-3">
            <span className="font-mono-tech text-xs uppercase text-[#FF0033] font-bold">
              CATEGORY {activeAward.number} CRITERIA
            </span>
            <h3 className="font-display text-3xl md:text-4xl uppercase text-black">
              {activeAward.title}
            </h3>
            <p className="font-sans-body text-sm md:text-base text-neutral-700 leading-relaxed">
              {activeAward.criteria}
            </p>
          </div>
          <button
            onClick={() => onOpenModal(`Nomination: ${activeAward.title}`)}
            className="px-8 py-4 bg-[#FF0033] text-white font-display text-2xl uppercase tracking-wider hover:bg-black transition-colors cursor-pointer shrink-0"
          >
            SUBMIT NOMINATION →
          </button>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 05. MEMBERSHIP & FELLOWSHIP TIERS (PURE BLACK #000)                   */}
      {/* ===================================================================== */}
      <section id="membership" className="w-full bg-black text-white px-[6vw] md:px-[4vw] py-20 md:py-28 border-t border-white/15">
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#FF0033] block mb-2">
              05 / INSTITUTIONAL FELLOWSHIP
            </span>
            <h2 className="font-display text-[10vw] md:text-[5.5vw] leading-[0.9] uppercase text-white">
              MEMBERSHIP &amp; PATRON TIERS.
            </h2>
          </div>

          <div className="flex border border-white/25">
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-5 py-2.5 font-mono-tech text-xs uppercase cursor-pointer ${
                billingCycle === 'annual' ? 'bg-white text-black font-bold' : 'bg-black text-white/70'
              }`}
            >
              ANNUAL (SGD)
            </button>
            <button
              onClick={() => setBillingCycle('founding')}
              className={`px-5 py-2.5 font-mono-tech text-xs uppercase cursor-pointer ${
                billingCycle === 'founding' ? 'bg-[#FF0033] text-white font-bold' : 'bg-black text-white/70'
              }`}
            >
              2-YR CHARTER (-15%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border-t border-l border-white/20">
          {MEMBERSHIP_TIERS.map((tier) => {
            const fee = billingCycle === 'founding' ? Math.round(tier.annualFeeSGD * 0.85) : tier.annualFeeSGD;
            return (
              <div
                key={tier.id}
                className={`p-6 border-r border-b border-white/20 flex flex-col justify-between ${
                  tier.recommended ? 'bg-neutral-950 border-t-2 border-t-[#FF0033]' : 'bg-black'
                }`}
              >
                <div>
                  <div className="font-mono-tech text-[10px] uppercase text-[#FF0033] font-bold mb-2">
                    {tier.badge}
                  </div>
                  <h3 className="font-display text-2xl uppercase text-white mb-2">{tier.name}</h3>
                  <div className="font-display text-4xl text-white mb-4">
                    S${fee.toLocaleString()}
                    <span className="font-mono-tech text-xs text-white/50"> /YR</span>
                  </div>
                  <p className="font-sans-body text-xs text-white/65 mb-6 leading-relaxed">
                    {tier.tagline}
                  </p>
                  <ul className="space-y-2.5 mb-8">
                    {tier.features.map((f, i) => (
                      <li key={i} className="font-sans-body text-xs text-white/80 flex items-start gap-2">
                        <span className="text-[#FF0033] font-bold">→</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onOpenModal(tier.id)}
                  className={`w-full py-3 font-display text-xl uppercase tracking-wider transition-colors cursor-pointer ${
                    tier.recommended
                      ? 'bg-[#FF0033] text-white hover:bg-white hover:text-black'
                      : 'bg-white text-black hover:bg-[#FF0033] hover:text-white'
                  }`}
                >
                  APPLY →
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 06. GOVERNANCE & INTELLIGENCE WHITEPAPERS (PURE WHITE #FFF)           */}
      {/* ===================================================================== */}
      <section id="governance" className="w-full bg-white text-black px-[6vw] md:px-[4vw] py-20 md:py-28">
        <div className="mb-12">
          <span className="font-mono-tech text-xs uppercase tracking-widest text-[#FF0033] font-bold block mb-2">
            06 / INSTITUTIONAL INDEPENDENCE &amp; RESEARCH
          </span>
          <h2 className="font-display text-[10vw] md:text-[5.5vw] leading-[0.9] uppercase text-black">
            GOVERNANCE &amp; INTELLIGENCE.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-black/20 mb-16">
          {GOVERNANCE_LEADERS.map((g, i) => (
            <div key={i} className="p-6 border-r border-b border-black/20">
              <div className="font-mono-tech text-[10px] uppercase text-[#FF0033] font-bold mb-2">
                {g.role}
              </div>
              <h3 className="font-display text-2xl uppercase text-black mb-3">{g.name}</h3>
              <p className="font-sans-body text-xs text-neutral-600 leading-relaxed">{g.bio}</p>
            </div>
          ))}
        </div>

        <div id="intelligence" className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-black/20">
          {WHITEPAPERS_DATA.map((wp) => (
            <div key={wp.id} className="p-6 border-r border-b border-black/20 flex flex-col justify-between">
              <div>
                <div className="font-mono-tech text-[10px] uppercase text-[#FF0033] font-bold mb-2">
                  {wp.code} · {wp.date}
                </div>
                <h4 className="font-display text-2xl uppercase text-black leading-tight mb-3">
                  {wp.title}
                </h4>
                <p className="font-sans-body text-xs text-neutral-600 leading-relaxed mb-6">
                  {wp.summary}
                </p>
              </div>
              <button
                onClick={() => onOpenModal(`Whitepaper Request: ${wp.code}`)}
                className="w-fit font-mono-tech text-xs uppercase font-bold border-b border-black pb-1 hover:text-[#FF0033] hover:border-[#FF0033] transition-colors cursor-pointer"
              >
                REQUEST BRIEFING ({wp.downloadSize}) →
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
