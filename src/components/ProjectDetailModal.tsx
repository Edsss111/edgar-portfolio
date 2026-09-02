import React, { useState } from 'react';
import {
  X,
  CheckCircle,
  Layers,
  Building2,
  MapPin,
  CalendarDays,
  ArrowRight,
  Mail,
  ListChecks,
} from 'lucide-react';
import { Project } from '../types/portfolio';
import { soundManager } from '../utils/audio';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onDiscussRole: (roleName: string) => void;
  darkMode: boolean;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onDiscussRole,
  darkMode,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'responsibilities' | 'impact'>('overview');

  if (!project) return null;

  const handleTabChange = (tab: typeof activeTab) => {
    soundManager.playTone(620, 0.04);
    setActiveTab(tab);
  };

  const panel = darkMode ? 'bg-slate-950/50 border-slate-800' : 'bg-slate-50 border-slate-200';
  const heading = darkMode ? 'text-white' : 'text-slate-900';
  const body = darkMode ? 'text-slate-300' : 'text-slate-600';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div
        className={`w-full max-w-4xl rounded-2xl md:rounded-3xl shadow-2xl border flex flex-col my-auto max-h-[92vh] overflow-hidden ${
          darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-800/80 bg-slate-950/40">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              {project.category}
            </span>
            <span className="text-xs text-slate-400 font-mono truncate">{project.employmentType}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-8 space-y-8">
          {/* Header */}
          <div>
            <h2 className={`text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight ${heading}`}>
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-3xl leading-relaxed">
              {project.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 text-xs">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Building2 className="w-3.5 h-3.5 text-indigo-400" />
                {project.clientName}
              </span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <CalendarDays className="w-3.5 h-3.5 text-indigo-400" />
                {project.year}
              </span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                {project.location}
              </span>
            </div>
          </div>

          {/* Banner image */}
          <div className="rounded-2xl overflow-hidden border border-slate-800 relative aspect-[21/9] bg-slate-950">
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-full object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-end p-5">
              <div>
                <div className="text-white font-bold text-sm sm:text-base">{project.clientLogoText}</div>
                <div className="text-slate-300 text-xs mt-0.5">{project.tags.slice(0, 4).join(' · ')}</div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-slate-800/80">
            <div className="flex gap-4 overflow-x-auto">
              {([
                ['overview', 'Context & Approach'],
                ['responsibilities', 'Key Responsibilities'],
                ['impact', 'Contribution & Outcomes'],
              ] as const).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleTabChange(key)}
                  className={`pb-3 text-sm font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === key
                      ? 'border-indigo-500 text-indigo-400'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Overview */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/20 space-y-2">
                  <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider font-mono">
                    The Business Challenge
                  </h4>
                  <p className={`text-sm leading-relaxed ${body}`}>{project.problem}</p>
                </div>

                <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
                  <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-wider font-mono">
                    My Approach
                  </h4>
                  <p className={`text-sm leading-relaxed ${body}`}>{project.solution}</p>
                </div>
              </div>

              {project.beforeAfter && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="p-6 rounded-2xl bg-rose-500/5 border border-rose-500/30 space-y-3">
                    <span className="text-xs font-mono uppercase text-rose-400 font-bold px-2.5 py-1 rounded bg-rose-500/10 border border-rose-500/20">
                      Before
                    </span>
                    <div className="text-2xl font-extrabold text-rose-400 font-mono pt-1">
                      {project.beforeAfter.beforeMetric}
                    </div>
                    <p className={`text-xs sm:text-sm leading-relaxed ${body}`}>
                      {project.beforeAfter.beforeText}
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/30 space-y-3">
                    <span className="text-xs font-mono uppercase text-emerald-400 font-bold px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20">
                      After
                    </span>
                    <div className="text-2xl font-extrabold text-emerald-400 font-mono pt-1">
                      {project.beforeAfter.afterMetric}
                    </div>
                    <p className={`text-xs sm:text-sm leading-relaxed ${body}`}>
                      {project.beforeAfter.afterText}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Responsibilities */}
          {activeTab === 'responsibilities' && (
            <div className="space-y-6">
              <div className={`p-5 rounded-2xl border space-y-3 ${panel}`}>
                <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-semibold flex items-center gap-2">
                  <ListChecks className="w-4 h-4" />
                  Duties Performed in This Role
                </h4>
                <ul className="space-y-2.5">
                  {project.architectureHighlights.map((hl, i) => (
                    <li key={i} className={`flex items-start gap-2.5 text-sm ${body}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0 mt-2" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                  Function Areas
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {project.techStack.map((t, idx) => (
                    <div key={idx} className={`p-3 rounded-xl border ${panel}`}>
                      <div className={`text-xs font-bold ${heading}`}>{t.name}</div>
                      <div className="text-[11px] text-indigo-400 font-mono mt-0.5">{t.role}</div>
                      <span className="inline-block text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 mt-2">
                        {t.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Impact */}
          {activeTab === 'impact' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {project.metrics.map((m, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-gradient-to-b from-indigo-500/10 to-transparent border border-indigo-500/20 text-center"
                  >
                    <div className={`text-2xl sm:text-3xl font-extrabold font-mono tracking-tight ${heading}`}>
                      {m.value}
                    </div>
                    <div className="text-xs font-bold text-indigo-300 mt-1 uppercase tracking-wider">
                      {m.label}
                    </div>
                    <div className="text-xs text-slate-400 mt-2 leading-relaxed">{m.description}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-400" />
                  What I Delivered
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.deliverables.map((d, idx) => (
                    <div key={idx} className={`p-3 rounded-xl border flex items-start gap-3 ${panel}`}>
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <div className={`text-xs font-bold ${heading}`}>{d.name}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{d.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-4 border-t border-slate-800/80 bg-slate-950/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400 text-center sm:text-left">
            Want to know how this experience applies to your open role?
          </p>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition-colors w-full sm:w-auto cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => {
                soundManager.playTone(750, 0.05);
                onDiscussRole(project.clientName);
                onClose();
              }}
              className="flex items-center justify-center gap-1.5 px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all cursor-pointer w-full sm:w-auto"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Discuss This Experience</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
