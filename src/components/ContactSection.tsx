import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Calendar,
  Sparkles,
  Copy,
  Check,
  CheckCircle2,
  CalendarCheck,
  Building,
  User,
  FileText,
  Plane,
  Home,
} from 'lucide-react';
import { ProfileInfo } from '../types/portfolio';
import { soundManager, triggerConfetti } from '../utils/audio';

interface ContactSectionProps {
  profile: ProfileInfo;
  darkMode: boolean;
  exportedScope: {
    roleTitle: string;
    industry: string;
    requirements: string[];
    workSetup: string;
    matchScore: number;
  } | null;
  onOpenDeck: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  profile,
  darkMode,
  exportedScope,
  onOpenDeck,
}) => {
  const [activeTab, setActiveTab] = useState<'opportunity' | 'interview'>('opportunity');

  const [recruiterName, setRecruiterName] = useState('');
  const [recruiterEmail, setRecruiterEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [roleTitle, setRoleTitle] = useState('Sales Supervisor');
  const [workSetup, setWorkSetup] = useState('On-site — Philippines');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [selectedDay, setSelectedDay] = useState('Tuesday, next week');
  const [selectedTime, setSelectedTime] = useState('10:00 AM PHT');
  const [booked, setBooked] = useState(false);

  const [emailCopied, setEmailCopied] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);

  useEffect(() => {
    if (exportedScope) {
      setRoleTitle(exportedScope.roleTitle);
      setWorkSetup(exportedScope.workSetup);
      setMessage(
        `Role: ${exportedScope.roleTitle}\nIndustry: ${exportedScope.industry}\nKey requirements: ${exportedScope.requirements.join(
          ', '
        )}\nIndicative fit from your Role Fit Check: ${exportedScope.matchScore}%`
      );
    }
  }, [exportedScope]);

  const inputClass = `w-full px-4 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
    darkMode
      ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500'
      : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
  }`;

  const infoBox = darkMode
    ? 'bg-slate-950/60 border-slate-800 text-slate-200'
    : 'bg-slate-50 border-slate-200 text-slate-800';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playSuccess();
    triggerConfetti();
    setSubmitted(true);
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playSuccess();
    triggerConfetti();
    setBooked(true);
  };

  const copy = (value: string, setter: (v: boolean) => void) => {
    soundManager.playTone(720, 0.04);
    navigator.clipboard.writeText(value);
    setter(true);
    setTimeout(() => setter(false), 2000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-indigo-400 font-semibold mb-3 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Let’s Talk</span>
          </div>
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Get in Touch About a Role
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3">
            Share the opportunity or book a short introductory call. I respond to every genuine
            enquiry personally.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: contact details */}
          <div className="lg:col-span-4 space-y-6">
            <div
              className={`p-6 sm:p-7 rounded-3xl border shadow-xl space-y-6 ${
                darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Current Status</span>
                </div>
                <p className="text-xs text-slate-300 mt-1 font-medium">{profile.availabilityText}</p>
                <div className="text-[11px] text-slate-400 mt-1">{profile.noticePeriod}</div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div>
                  <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Email</span>
                  <div className={`flex items-center justify-between p-3 rounded-xl border ${infoBox}`}>
                    <span className="font-mono truncate">{profile.email}</span>
                    <button
                      type="button"
                      onClick={() => copy(profile.email, setEmailCopied)}
                      className={`p-1.5 rounded-lg ml-2 transition-colors cursor-pointer ${
                        darkMode ? 'bg-slate-800 hover:bg-slate-700 text-slate-300' : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
                      }`}
                    >
                      {emailCopied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Phone</span>
                  <div className={`flex items-center justify-between p-3 rounded-xl border ${infoBox}`}>
                    <span className="flex items-center gap-2 font-mono">
                      <Phone className="w-4 h-4 text-indigo-500 shrink-0" />
                      {profile.phone}
                    </span>
                    <button
                      type="button"
                      onClick={() => copy(profile.phone, setPhoneCopied)}
                      className={`p-1.5 rounded-lg ml-2 transition-colors cursor-pointer ${
                        darkMode ? 'bg-slate-800 hover:bg-slate-700 text-slate-300' : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
                      }`}
                    >
                      {phoneCopied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1">
                    Address &amp; Working Hours
                  </span>
                  <div className={`p-3 rounded-xl border space-y-1.5 ${infoBox}`}>
                    <div className="flex items-start gap-2">
                      <Home className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                      <span className="text-xs leading-relaxed">{profile.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 text-xs pl-6">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{profile.timezone}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/60 space-y-2 text-xs">
                <div className="flex items-start gap-2 text-slate-300">
                  <Plane className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{profile.openToRelocate ? 'Open to relocation and international roles' : 'Local roles only'}</span>
                </div>
                <div className="flex items-start gap-2 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <span>{profile.workAuthorization}</span>
                </div>
                <div className="flex items-start gap-2 text-slate-300">
                  <MapPin className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span>References available on request</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenDeck}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-indigo-400" />
                <span>View One-Page CV</span>
              </button>
            </div>
          </div>

          {/* Right: forms */}
          <div className="lg:col-span-8">
            <div
              className={`rounded-3xl border shadow-2xl p-6 sm:p-8 ${
                darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              {/* Tabs */}
              <div className="flex items-center gap-3 p-1.5 rounded-2xl bg-slate-950 border border-slate-800 mb-8 max-w-md">
                <button
                  type="button"
                  onClick={() => setActiveTab('opportunity')}
                  className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    activeTab === 'opportunity' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Send className="w-4 h-4" />
                  <span>Send an Opportunity</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('interview')}
                  className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    activeTab === 'interview' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book a Call</span>
                </button>
              </div>

              {/* Opportunity form */}
              {activeTab === 'opportunity' &&
                (submitted ? (
                  <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4 py-12">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Thank you, {recruiterName || 'and welcome'}!</h3>
                    <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                      Your enquiry about the <strong className="text-indigo-400">{roleTitle}</strong> role
                      {companyName ? (
                        <>
                          {' '}at <strong className="text-white">{companyName}</strong>
                        </>
                      ) : null}{' '}
                      has been recorded. I will reply to{' '}
                      <strong className="text-white">{recruiterEmail}</strong> personally.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs text-indigo-400 hover:text-indigo-300 underline cursor-pointer"
                    >
                      Send another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {exportedScope && (
                      <div className="p-4 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <Sparkles className="w-5 h-5 text-indigo-400 shrink-0" />
                          <div>
                            <div className="text-xs font-bold text-indigo-300">
                              Details imported from the Role Fit Check
                            </div>
                            <div className="text-[11px] text-slate-300 mt-0.5">
                              {exportedScope.roleTitle} · {exportedScope.industry} ·{' '}
                              {exportedScope.matchScore}% indicative match
                            </div>
                          </div>
                        </div>
                        <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/30 shrink-0">
                          Auto-filled
                        </span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-indigo-400" /> Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Maria Santos"
                          value={recruiterName}
                          onChange={(e) => setRecruiterName(e.target.value)}
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-indigo-400" /> Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. maria@company.com"
                          value={recruiterEmail}
                          onChange={(e) => setRecruiterEmail(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                          <Building className="w-3.5 h-3.5 text-indigo-400" /> Company
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Ayala Land"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Role Title</label>
                        <input
                          type="text"
                          value={roleTitle}
                          onChange={(e) => setRoleTitle(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Work Setup</label>
                      <select
                        value={workSetup}
                        onChange={(e) => setWorkSetup(e.target.value)}
                        className={inputClass}
                      >
                        <option>On-site — Philippines</option>
                        <option>On-site — Requires relocation</option>
                        <option>Hybrid</option>
                        <option>Fully remote</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Role Details
                      </label>
                      <textarea
                        rows={5}
                        required
                        placeholder="Tell me about the team, the targets, and what success looks like in this role..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-bold text-sm shadow-xl shadow-indigo-500/25 transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Opportunity to Edgar</span>
                    </button>
                  </form>
                ))}

              {/* Interview booking */}
              {activeTab === 'interview' &&
                (booked ? (
                  <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4 py-12">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
                      <CalendarCheck className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Call request received</h3>
                    <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                      Your preferred slot — <strong className="text-indigo-400">{selectedDay}</strong> at{' '}
                      <strong className="text-indigo-400">{selectedTime}</strong> — has been noted. I will
                      confirm by email shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setBooked(false)}
                      className="text-xs text-indigo-400 hover:text-indigo-300 underline cursor-pointer"
                    >
                      Choose a different slot
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBook} className="space-y-6">
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-white">Book a 30-minute introduction</h3>
                      <p className="text-xs text-slate-400">
                        A short call to discuss the role, my experience and expectations on both sides.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-slate-300">Preferred day</label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {['Monday, next week', 'Tuesday, next week', 'Thursday, next week'].map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => {
                              soundManager.playTone(600, 0.03);
                              setSelectedDay(d);
                            }}
                            className={`p-3 rounded-xl text-left border text-xs font-semibold transition-all cursor-pointer ${
                              selectedDay === d
                                ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                                : darkMode
                                ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                                : 'bg-slate-50 border-slate-200 text-slate-800'
                            }`}
                          >
                            <div className="font-bold">{d.split(',')[0]}</div>
                            <div className="text-[10px] opacity-80 font-mono mt-0.5">{d.split(',')[1]}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-slate-300">
                        Preferred time (PHT / UTC+8)
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {['09:00 AM PHT', '10:00 AM PHT', '02:00 PM PHT', '05:00 PM PHT'].map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => {
                              soundManager.playTone(630, 0.03);
                              setSelectedTime(t);
                            }}
                            className={`p-2.5 rounded-xl text-center border text-xs font-mono transition-all cursor-pointer ${
                              selectedTime === t
                                ? 'bg-indigo-600 text-white border-indigo-500 font-bold'
                                : darkMode
                                ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                                : 'bg-slate-50 border-slate-200 text-slate-800'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Your Name *</label>
                        <input
                          type="text"
                          required
                          value={recruiterName}
                          onChange={(e) => setRecruiterName(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Your Email *</label>
                        <input
                          type="email"
                          required
                          value={recruiterEmail}
                          onChange={(e) => setRecruiterEmail(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-bold text-sm shadow-xl shadow-indigo-500/25 transition-all cursor-pointer"
                    >
                      <CalendarCheck className="w-4 h-4" />
                      <span>Request This Slot</span>
                    </button>
                  </form>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
