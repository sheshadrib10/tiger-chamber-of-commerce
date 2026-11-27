import React, { useState } from 'react';
import { AGENDA_SESSIONS, Session } from '../data/summitData';
import { Calendar, Clock, MapPin, Lock, Users, Sparkles, Filter, ChevronRight, Bookmark } from 'lucide-react';

interface AgendaSectionProps {
  onOpenModal: () => void;
}

export const AgendaSection: React.FC<AgendaSectionProps> = ({ onOpenModal }) => {
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [selectedTrack, setSelectedTrack] = useState<string>('All');
  const [bookmarkedSessions, setBookmarkedSessions] = useState<string[]>([]);

  const toggleBookmark = (id: string) => {
    setBookmarkedSessions(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const tracks = ['All', 'Plenary', 'Private Markets & PE', 'Bilateral Corridors', 'Tech & AI', 'Chatham House'];

  const filteredSessions = AGENDA_SESSIONS.filter(s => {
    const dayMatch = s.day === selectedDay;
    const trackMatch = selectedTrack === 'All' || s.track === selectedTrack;
    return dayMatch && trackMatch;
  });

  return (
    <section id="convening" className="py-20 md:py-28 bg-[#FAFAFA] border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <span className="font-editorial-mono text-[11px] font-semibold text-[#0B1320] tracking-wider uppercase px-2.5 py-1 rounded-sm bg-neutral-100 border border-neutral-300 inline-block mb-3">
              04 / ANNUAL CONVENING & YEAR-ROUND CADENCE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1320] tracking-tight">
              The Flagship Summit & Programme.
            </h2>
            <p className="mt-3 text-base text-neutral-600 font-normal">
              A high-density three-day gathering in Singapore uniting 500+ global delegates, reinforced by 12 monthly clinics, 4 quarterly closed-door roundtables, and bi-annual cross-border trade missions.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B1320] text-white text-xs font-semibold hover:bg-[#162238] transition-all shadow-xs"
            >
              <span>Download Official Guide PDF</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#C29236]" />
            </button>
          </div>
        </div>

        {/* Year-Round Cadence Ribbon (Page 3 of Business Plan) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {[
            {
              freq: 'Monthly',
              title: 'Curated Introductions & Clinics',
              desc: 'Structured B2B matchmaking, buyer/supplier discovery clinics, and SME growth advisory sessions.'
            },
            {
              freq: 'Quarterly',
              title: 'Closed-Door Roundtables',
              desc: 'Chatham House discussions with central bankers, tax counsel, and senior executives on regulatory barriers.'
            },
            {
              freq: 'Twice Yearly',
              title: 'Bilateral Trade Missions',
              desc: 'Executive cross-border delegations with site inspections in Johor SEZ, Kuala Lumpur, and Singapore.'
            },
            {
              freq: 'Annually',
              title: 'Tiger Summit & Awards Gala',
              desc: 'The premier international convening, high-level plenaries, and black-tie awards banquet in Singapore.'
            }
          ].map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-white border border-neutral-200/90 shadow-2xs">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-amber-50 text-[#A3751E] border border-amber-200 font-semibold inline-block mb-2">
                {item.freq}
              </span>
              <h4 className="text-sm font-bold text-[#0B1320] mb-1">{item.title}</h4>
              <p className="text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Summit Days Selector Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200 mb-8">
          
          <div className="flex items-center gap-2">
            {[
              { day: 1, date: 'Thu, Nov 18', title: 'Day 1: Macro & Sovereign Capital' },
              { day: 2, date: 'Fri, Nov 19', title: 'Day 2: Bilateral Corridors & Private M&A' },
              { day: 3, date: 'Sat, Nov 20', title: 'Day 3: Industrial AI & Tiger Awards Gala' }
            ].map(d => (
              <button
                key={d.day}
                onClick={() => setSelectedDay(d.day)}
                className={`px-4 py-2.5 rounded-xl text-left transition-all border ${
                  selectedDay === d.day
                    ? 'bg-[#0B1320] text-white border-neutral-900 shadow-sm'
                    : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                }`}
              >
                <div className="text-[10px] font-mono uppercase opacity-75">{d.date}</div>
                <div className="text-xs font-bold tracking-tight truncate">{d.title}</div>
              </button>
            ))}
          </div>

          {/* Track Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-neutral-500 font-mono text-[11px] mr-1 hidden lg:inline">Filter Track:</span>
            {tracks.map(t => (
              <button
                key={t}
                onClick={() => setSelectedTrack(t)}
                className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
                  selectedTrack === t
                    ? 'bg-[#C29236] text-black font-semibold'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

        </div>

        {/* Sessions List */}
        <div className="space-y-4">
          {filteredSessions.length > 0 ? (
            filteredSessions.map((session) => {
              const isSaved = bookmarkedSessions.includes(session.id);
              return (
                <div
                  key={session.id}
                  className="bg-white rounded-xl border border-neutral-200 p-6 shadow-2xs hover:shadow-md transition-all group"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-neutral-500 font-mono">
                      <span className="flex items-center gap-1 font-bold text-[#0B1320] bg-neutral-100 px-2.5 py-1 rounded-md">
                        <Clock className="w-3.5 h-3.5 text-[#C29236]" />
                        {session.time}
                      </span>
                      <span className="flex items-center gap-1 bg-neutral-50 border border-neutral-200 px-2 py-1 rounded-md">
                        <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                        {session.venue}
                      </span>
                      <span className="px-2 py-1 rounded-md bg-neutral-100 text-neutral-700 font-medium">
                        {session.track}
                      </span>
                      {session.isClosedDoor && (
                        <span className="flex items-center gap-1 px-2 py-1 rounded-md bg-red-50 text-red-700 border border-red-200 font-semibold">
                          <Lock className="w-3 h-3" />
                          CHATHAM HOUSE RULE · CLOSED DOOR
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => toggleBookmark(session.id)}
                      className={`inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-md border transition-all ${
                        isSaved
                          ? 'bg-[#C29236]/15 text-[#A3751E] border-[#C29236]/40 font-semibold'
                          : 'bg-neutral-50 text-neutral-600 border-neutral-200 hover:bg-neutral-100'
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-[#C29236]' : ''}`} />
                      <span>{isSaved ? 'In Itinerary' : 'Save Session'}</span>
                    </button>
                  </div>

                  <h3 className="text-xl font-bold text-[#0B1320] mb-2 group-hover:text-[#A3751E] transition-colors">
                    {session.title}
                  </h3>

                  <p className="text-sm text-neutral-600 leading-relaxed mb-6 font-normal max-w-4xl">
                    {session.description}
                  </p>

                  {/* Speakers Lineup */}
                  <div className="pt-4 border-t border-neutral-100 flex flex-wrap items-center gap-6">
                    <span className="text-xs font-mono uppercase text-neutral-600 tracking-wider">
                      Confirmed Conveners:
                    </span>
                    <div className="flex flex-wrap items-center gap-4">
                      {session.speakers.map((sp, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-neutral-900 text-white flex items-center justify-center text-xs font-bold font-mono">
                            {sp.name.charAt(0)}
                          </div>
                          <div>
                            <span className="text-xs font-bold text-neutral-900 block">{sp.name}</span>
                            <span className="text-[11px] text-neutral-600 block">{sp.title}, {sp.organization}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-12 text-center bg-white rounded-xl border border-neutral-200 text-neutral-500">
              No sessions found matching this track filter. Please choose another track or day.
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
