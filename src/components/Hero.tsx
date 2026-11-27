import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Calendar, MapPin, ShieldCheck, Globe, Building2, TrendingUp, Sparkles, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenModal: (tierId?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenModal }) => {
  // Live countdown to November 18, 2027
  const [timeLeft, setTimeLeft] = useState({ days: 362, hours: 14, minutes: 28, seconds: 40 });

  useEffect(() => {
    const targetDate = new Date('2027-11-18T09:00:00+08:00').getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;
      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden bg-[#FAFAFA] border-b border-neutral-200/80">
      
      {/* Background Architectural Subtle Accents */}
      <div className="absolute inset-0 bg-grid-subtle opacity-70 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-b from-[#C29236]/8 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-gradient-to-t from-slate-200/40 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Eyebrow Tag (Foaster AI style) */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="font-editorial-mono text-[11px] font-semibold text-[#0B1320] tracking-wider uppercase px-2.5 py-1 rounded-sm bg-neutral-100 border border-neutral-300">
            01 / INTERNATIONAL CONVENING & INSTITUTION
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-neutral-600 font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#C29236]" />
            Singapore HQ · Bilateral Corridors across Asia & Gulf
          </span>
        </div>

        {/* Editorial Headline & Subtitle */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          <div className="lg:col-span-7">
            <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-bold text-[#0B1320] tracking-tight leading-[1.08] mb-6">
              The Davos of the East.
              <span className="block mt-2 font-editorial-serif font-normal italic text-3xl sm:text-4xl lg:text-[46px] text-[#2C3E50]">
                Connecting Asian Enterprise with Global Sovereign Capital.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed max-w-2xl font-normal mb-8">
              Headquartered in Singapore, Tiger Summit is an independent, membership-led international business institution. We connect ambitious SMEs, multinational enterprises, family offices, and institutional investors across <strong className="font-semibold text-neutral-900">Singapore, Malaysia, India, Dubai, and Australia</strong> through permission-based introductions, bilateral trade corridors, and year-round high-trust convenings.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                onClick={() => onOpenModal()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0B1320] text-white font-medium text-sm hover:bg-[#162238] shadow-md hover:shadow-xl transition-all active:scale-[0.98] border border-neutral-900 group"
              >
                <span>Request Delegation Credentials</span>
                <ArrowUpRight className="w-4 h-4 text-[#C29236] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <a
                href="#convening"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-neutral-800 font-medium text-sm hover:bg-neutral-50 border border-neutral-300 shadow-xs hover:border-neutral-400 transition-all"
              >
                <span>Explore Summit Agenda</span>
                <Calendar className="w-4 h-4 text-neutral-600" />
              </a>

              <a
                href="#deal-desk"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-xs font-semibold text-neutral-600 hover:text-[#0B1320] transition-colors"
              >
                <span>How IBIC Matchmaking Works →</span>
              </a>
            </div>

            {/* Fiduciary / Governance Trust Strip */}
            <div className="pt-6 border-t border-neutral-200/90 flex flex-wrap items-center gap-y-3 gap-x-6 text-xs text-neutral-600">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#C29236]" />
                <span>Founding Chairman: Babu James</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#C29236]" />
                <span>Standalone Singapore Legal Charter</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#C29236]" />
                <span>Zero Pay-to-Play Awards Integrity</span>
              </div>
            </div>

          </div>

          {/* Hero Interactive Terminal & Delegation Card (Foaster AI Aesthetic) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-white border border-neutral-200 shadow-xl overflow-hidden p-6 transition-all hover:shadow-2xl">
              
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-neutral-100">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="font-editorial-mono text-xs uppercase font-medium text-neutral-600">
                    2027 Singapore Plenary
                  </span>
                </div>
                <span className="text-[11px] font-mono bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded-sm">
                  CHATHAM HOUSE VERIFIED
                </span>
              </div>

              {/* Countdown Ticker */}
              <div className="mb-6 p-4 rounded-xl bg-neutral-50/80 border border-neutral-200/70">
                <div className="text-[11px] uppercase tracking-wider text-neutral-500 font-mono mb-2 flex items-center justify-between">
                  <span>Convenes In Singapore</span>
                  <span className="text-[#C29236] font-semibold">18–20 NOV 2027</span>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center">
                  <div className="bg-white p-2 rounded-lg border border-neutral-200">
                    <span className="block font-mono text-xl sm:text-2xl font-bold text-[#0B1320]">{timeLeft.days}</span>
                    <span className="text-[10px] uppercase text-neutral-600">Days</span>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-neutral-200">
                    <span className="block font-mono text-xl sm:text-2xl font-bold text-[#0B1320]">{timeLeft.hours}</span>
                    <span className="text-[10px] uppercase text-neutral-600">Hours</span>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-neutral-200">
                    <span className="block font-mono text-xl sm:text-2xl font-bold text-[#0B1320]">{timeLeft.minutes}</span>
                    <span className="text-[10px] uppercase text-neutral-600">Mins</span>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-neutral-200">
                    <span className="block font-mono text-xl sm:text-2xl font-bold text-[#C29236]">{timeLeft.seconds}</span>
                    <span className="text-[10px] uppercase text-neutral-600">Secs</span>
                  </div>
                </div>
              </div>

              {/* Bilateral Trade Velocity Feed */}
              <div className="space-y-3 mb-6">
                <div className="text-[11px] uppercase tracking-wider text-neutral-500 font-mono">
                  Active Corridor Pipeline
                </div>

                <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-200 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-base">🇸🇬 🇲🇾</span>
                    <div>
                      <p className="font-semibold text-neutral-900">Johor-Singapore SEZ Mission</p>
                      <p className="text-[11px] text-neutral-500">Cross-Border Clean Energy & Tech</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono font-medium text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    Delegation Full
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-200 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-base">🇦🇪 🇸🇬</span>
                    <div>
                      <p className="font-semibold text-neutral-900">GCC-Asia Sovereign LP Conclave</p>
                      <p className="text-[11px] text-neutral-500">Private Credit & Real Asset Allocation</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono font-medium text-[#A3751E] bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                    Accepting LPs
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-200 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-base">🇮🇳 🇸🇬</span>
                    <div>
                      <p className="font-semibold text-neutral-900">India Tech & DeepTech Linkage</p>
                      <p className="text-[11px] text-neutral-500">Cross-Border Scaleups Vetted</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono font-medium text-neutral-700 bg-neutral-100 px-2 py-0.5 rounded-full">
                    Screening (16)
                  </span>
                </div>
              </div>

              {/* Bottom Card Action */}
              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-neutral-500">Inaugural Cohort Allocation</p>
                  <p className="text-xs font-bold text-[#0B1320]">100 Founding Memberships</p>
                </div>
                <button
                  onClick={() => onOpenModal('sme')}
                  className="text-xs font-semibold px-3.5 py-1.5 rounded-md bg-[#C29236]/10 text-[#A3751E] hover:bg-[#C29236]/20 border border-[#C29236]/30 transition-colors"
                >
                  Verify Eligibility →
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
