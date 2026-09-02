import React, { useState } from 'react';
import {
  X,
  Printer,
  Copy,
  Check,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  CheckCircle2,
} from 'lucide-react';
import { ProfileInfo, Project } from '../types/portfolio';
import { projectsData, capabilitiesData, educationData, skillCategoriesData } from '../data/portfolioData';
import { soundManager } from '../utils/audio';

interface OnePagePitchModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: ProfileInfo;
  projects?: Project[];
  darkMode: boolean;
}

export const OnePagePitchModal: React.FC<OnePagePitchModalProps> = ({
  isOpen,
  onClose,
  profile,
  projects = projectsData,
  darkMode,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const roleList = projects.length > 0 ? projects : projectsData;

  const handlePrint = () => {
    soundManager.playTone(700, 0.05);
    window.print();
  };

  const handleCopy = () => {
    soundManager.playTone(600, 0.04);
    const summary = `${profile.name} — ${profile.title}
${profile.location} | ${profile.email} | ${profile.phone}

PROFESSIONAL SUMMARY
${profile.headline} ${profile.bio}

EXPERIENCE
${roleList.map((r) => `- ${r.clientName} (${r.year}) — ${r.category}`).join('\n')}

EDUCATION
${educationData.map((e) => `- ${e.credential}, ${e.school}, ${e.location} (${e.period})`).join('\n')}

KEY SKILLS
${skillCategoriesData.map((c) => `- ${c.title}: ${c.skills.map((s) => s.name).join(', ')}`).join('\n')}`;

    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md overflow-y-auto print:p-0 print:bg-white">
      <div
        className={`w-full max-w-4xl rounded-2xl md:rounded-3xl shadow-2xl border flex flex-col my-auto max-h-[92vh] overflow-hidden print:max-h-none print:border-none print:shadow-none print:rounded-none ${
          darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Action bar */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-800/80 bg-slate-950/60 print:hidden">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              One-Page CV
            </span>
            <span className="text-xs text-slate-400 hidden sm:inline">Recruiter summary sheet</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-xs text-slate-300 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy as text'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors ml-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sheet */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-7 print:p-8 print:overflow-visible print:text-black">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 pb-5 border-b border-slate-800 print:border-black">
            <div className="flex items-center gap-4">
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="w-20 h-20 rounded-2xl object-cover object-top bg-slate-800 ring-2 ring-indigo-500 print:ring-black"
              />
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white print:text-black">
                  {profile.name}
                </h1>
                <p className="text-xs sm:text-sm text-indigo-400 print:text-slate-700 font-semibold">
                  {profile.title}
                </p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 print:text-slate-600 mt-1.5">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-indigo-400" /> {profile.location}
                  </span>
                  <span>•</span>
                  <span>{profile.yearsExperience}+ years experience</span>
                </div>
              </div>
            </div>

            <div className="space-y-1 text-xs text-slate-400 print:text-slate-800 font-mono sm:text-right">
              <div className="flex items-center sm:justify-end gap-1.5">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                <span>{profile.email}</span>
              </div>
              <div className="flex items-center sm:justify-end gap-1.5">
                <Phone className="w-3.5 h-3.5 text-indigo-400" />
                <span>{profile.phone}</span>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 print:text-slate-800 font-bold">
              Professional Summary
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 print:text-black leading-relaxed">
              {profile.headline} {profile.bio}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { v: `${profile.yearsExperience}+`, l: 'Years Experience', c: 'text-white print:text-black' },
              { v: `${profile.organizationsSupported}`, l: 'Companies', c: 'text-indigo-400 print:text-black' },
              { v: `${profile.industriesCovered}`, l: 'Industries', c: 'text-emerald-400 print:text-black' },
              { v: 'PH + AU', l: 'Work Markets', c: 'text-purple-400 print:text-black' },
            ].map((s) => (
              <div
                key={s.l}
                className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 print:border-slate-300 text-center"
              >
                <div className={`text-2xl font-extrabold font-mono ${s.c}`}>{s.v}</div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wider mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>

          {/* Experience */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 print:text-slate-800 font-bold flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5" /> Professional Experience
            </h3>

            <div className="space-y-2.5">
              {roleList.map((p) => (
                <div
                  key={p.id}
                  className="p-4 rounded-xl bg-slate-950/50 border border-slate-800 print:border-slate-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white print:text-black">{p.clientName}</div>
                      <div className="text-[11px] text-indigo-300 print:text-slate-700">
                        {p.category} · {p.location}
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 print:text-slate-600 shrink-0">
                      {p.year}
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1">
                    {p.architectureHighlights.slice(0, 3).map((h, i) => (
                      <li
                        key={i}
                        className="text-[11px] text-slate-300 print:text-black flex items-start gap-1.5"
                      >
                        <span className="w-1 h-1 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 print:text-slate-800 font-bold flex items-center gap-2">
              <GraduationCap className="w-3.5 h-3.5" /> Education
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {educationData.map((e) => (
                <div
                  key={e.school}
                  className="p-4 rounded-xl bg-slate-950/50 border border-slate-800 print:border-slate-300"
                >
                  <div className="text-xs font-bold text-white print:text-black">{e.credential}</div>
                  <div className="text-[11px] text-indigo-300 print:text-slate-700 mt-0.5">
                    {e.school}, {e.location}
                  </div>
                  <div className="text-[11px] text-slate-400 print:text-slate-600 mt-0.5 font-mono">
                    {e.period}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 print:text-slate-800 font-bold">
              Key Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skillCategoriesData.map((c) => (
                <div
                  key={c.title}
                  className="p-3 rounded-xl bg-slate-950/50 border border-slate-800 print:border-slate-300"
                >
                  <div className="text-[11px] font-bold text-indigo-300 print:text-slate-800 uppercase tracking-wide">
                    {c.title}
                  </div>
                  <div className="text-[11px] text-slate-300 print:text-black mt-1">
                    {c.skills.map((s) => s.name).join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Capabilities footer */}
          <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 print:border-slate-300 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-slate-300 print:text-slate-800">
            {capabilitiesData.map((c) => (
              <div key={c.id} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>{c.title}</span>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-slate-500 print:text-slate-600 text-center">
            References available on request · {profile.workAuthorization}
          </p>
        </div>
      </div>
    </div>
  );
};
