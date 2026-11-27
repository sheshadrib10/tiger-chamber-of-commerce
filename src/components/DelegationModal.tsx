import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight, ShieldCheck, Download, Printer, Sparkles, Building2, Globe } from 'lucide-react';

interface DelegationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTierOrReason?: string;
}

export const DelegationModal: React.FC<DelegationModalProps> = ({ isOpen, onClose, defaultTierOrReason }) => {
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    title: '',
    organization: '',
    country: 'Singapore',
    corridorInterest: 'Singapore & Malaysia JS-SEZ',
    delegationType: defaultTierOrReason || 'Corporate Delegate',
    comments: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [accreditationPassId, setAccreditationPassId] = useState<string>('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      const generatedId = `TS-SG-${Math.floor(100000 + Math.random() * 900000)}`;
      setAccreditationPassId(generatedId);
      setIsSubmitting(false);
      setStep(3); // Success Screen
    }, 700);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-white text-black rounded-2xl border border-neutral-200 shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto relative my-auto">
        
        {/* Modal Top Bar */}
        <div className="bg-[#0B1320] text-white px-6 py-4 flex items-center justify-between border-b border-neutral-800">
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#C29236] animate-pulse"></div>
            <div>
              <span className="font-bold text-sm tracking-tight">Tiger Summit · Delegation Accreditation</span>
              <span className="block text-[10px] text-neutral-400 font-mono">Singapore 2027 · Independent Protocol</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          
          {step === 1 && (
            <div>
              <div className="mb-6">
                <span className="font-mono text-xs uppercase text-[#A3751E] font-semibold">Step 01 of 02</span>
                <h3 className="text-2xl font-bold text-[#0B1320] mt-1">Select Accreditation Category</h3>
                <p className="text-xs text-neutral-500 mt-1">
                  Accreditation ensures entry to relevant plenary sessions, closed-door roundtables, and IBIC deal desk matching.
                </p>
              </div>

              <div className="space-y-3 mb-8">
                {[
                  {
                    id: 'Executive / Corporate Delegate',
                    title: 'Executive / Corporate Delegate',
                    desc: 'For C-Suite leaders, Managing Directors, and senior corporate officers.'
                  },
                  {
                    id: 'Sovereign & Institutional LP',
                    title: 'Sovereign Wealth & Institutional Investor',
                    desc: 'For sovereign funds, family offices, pension allocators, and GP/LPs.'
                  },
                  {
                    id: 'SME Fellowship Applicant',
                    title: 'High-Growth SME Fellow',
                    desc: 'For small-to-mid enterprise founders expanding into bilateral corridors.'
                  },
                  {
                    id: 'Tiger Awards Nominee Representative',
                    title: 'Tiger Excellence Awards Nominee',
                    desc: 'Submitting a merit nomination for one of the eight award categories.'
                  }
                ].map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setFormData({ ...formData, delegationType: item.id })}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      formData.delegationType === item.id
                        ? 'bg-[#0B1320] text-white border-neutral-900 shadow-md ring-2 ring-[#C29236]/30'
                        : 'bg-neutral-50 text-neutral-800 border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <div className="font-bold text-sm">{item.title}</div>
                    <div className={`text-xs mt-0.5 ${formData.delegationType === item.id ? 'text-neutral-300' : 'text-neutral-500'}`}>
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0B1320] text-white text-xs font-semibold hover:bg-[#162238] transition-all"
                >
                  <span>Continue to Executive Details</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C29236]" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <span className="font-mono text-xs uppercase text-[#A3751E] font-semibold">Step 02 of 02</span>
                <h3 className="text-2xl font-bold text-[#0B1320] mt-1">Executive Credentials & Objectives</h3>
                <p className="text-xs text-neutral-500 mt-1">
                  Credentials are verified against Singapore company records and institutional directories.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">Full Legal Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dato Dr. Kenneth Tan"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-neutral-300 focus:outline-none focus:border-[#0B1320]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">Corporate Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="k.tan@enterprise.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-neutral-300 focus:outline-none focus:border-[#0B1320]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">Executive Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Managing Director / Group CEO"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-neutral-300 focus:outline-none focus:border-[#0B1320]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">Organization / Enterprise *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apex Industrial Technologies"
                    value={formData.organization}
                    onChange={e => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-neutral-300 focus:outline-none focus:border-[#0B1320]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">Primary Bilateral Corridor</label>
                  <select
                    value={formData.corridorInterest}
                    onChange={e => setFormData({ ...formData, corridorInterest: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-neutral-300 focus:outline-none focus:border-[#0B1320] bg-white"
                  >
                    <option value="Singapore & Malaysia JS-SEZ">Singapore & Malaysia JS-SEZ Corridor</option>
                    <option value="Singapore & India Tech Corridor">Singapore & India Tech Corridor</option>
                    <option value="Singapore & UAE / Dubai GCC">Singapore & UAE / Dubai GCC Link</option>
                    <option value="Australia & Indo-Pacific">Australia & Indo-Pacific</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">Country Headquarters</label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={e => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-neutral-300 focus:outline-none focus:border-[#0B1320]"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-xs font-medium text-neutral-700 mb-1">Brief Commercial Objectives / Introduction Needs</label>
                <textarea
                  rows={3}
                  placeholder="Specify key markets, target buyer/investor profile, or specific bilateral working groups..."
                  value={formData.comments}
                  onChange={e => setFormData({ ...formData, comments: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-neutral-300 focus:outline-none focus:border-[#0B1320]"
                />
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-semibold text-neutral-500 hover:text-black"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0B1320] text-white text-xs font-semibold hover:bg-[#162238] transition-all shadow-md active:scale-95"
                >
                  {isSubmitting ? (
                    <span>Screening & Issuing Pass...</span>
                  ) : (
                    <>
                      <span>Submit Accreditation Request</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C29236]" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="text-center py-4">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4 border border-emerald-200">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <h3 className="text-2xl font-bold text-[#0B1320] tracking-tight mb-1">
                Accreditation Request Provisionally Approved
              </h3>
              <p className="text-xs text-neutral-500 max-w-md mx-auto mb-6">
                Your credentials have been logged in the Tiger Summit Singapore Delegate Registry. An institutional confirmation package has been queued for {formData.email || 'your email'}.
              </p>

              {/* Digital Delegate Pass Card */}
              <div className="max-w-md mx-auto bg-gradient-to-br from-[#0B1320] to-[#162238] text-white rounded-2xl p-6 text-left border border-[#C29236]/40 shadow-xl mb-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#C29236]/10 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between pb-3 border-b border-neutral-800 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm tracking-wider uppercase text-white">TIGER SUMMIT</span>
                    <span className="text-[10px] bg-[#C29236] text-black font-mono px-1.5 py-0.2 rounded-sm font-bold">SG 2027</span>
                  </div>
                  <span className="text-xs font-mono text-[#D4AF37] font-bold">
                    {accreditationPassId}
                  </span>
                </div>

                <div className="mb-4">
                  <div className="text-[10px] uppercase font-mono text-neutral-400">Accredited Delegate</div>
                  <div className="text-lg font-bold text-white mt-0.5">{formData.name || 'Executive Delegate'}</div>
                  <div className="text-xs text-neutral-300">{formData.title || 'Director'} · {formData.organization || 'Enterprise Member'}</div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs pt-3 border-t border-neutral-800">
                  <div>
                    <span className="text-[10px] uppercase font-mono text-neutral-400 block">Corridor Allocation</span>
                    <span className="font-semibold text-neutral-200">{formData.corridorInterest}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono text-neutral-400 block">Convening Venue</span>
                    <span className="font-semibold text-neutral-200">Marina Bay Sands & Fullerton</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-800 flex items-center justify-between text-[11px] text-neutral-400 font-mono">
                  <span>18–20 November 2027</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    Verified Standalone Institution
                  </span>
                </div>
              </div>

              <div className="flex justify-center gap-3">
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-100 text-[#0B1320] text-xs font-semibold hover:bg-neutral-200 transition-colors"
                >
                  <Printer className="w-4 h-4 text-neutral-600" />
                  <span>Print Delegate Pass</span>
                </button>
                <button
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0B1320] text-white text-xs font-semibold hover:bg-[#162238] transition-colors"
                >
                  <span>Close Window</span>
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
