import React from 'react';
import {
  Users,
  BarChart3,
  ClipboardList,
  TrendingUp,
  CheckCircle2,
  Briefcase,
  Wrench,
  ArrowRight,
} from 'lucide-react';
import { capabilitiesData } from '../data/portfolioData';
import { soundManager } from '../utils/audio';

interface ServicesSectionProps {
  darkMode: boolean;
  onSelectCapability: (title: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  darkMode,
  onSelectCapability,
}) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Users':
        return <Users className="w-5 h-5 text-indigo-400" />;
      case 'BarChart3':
        return <BarChart3 className="w-5 h-5 text-emerald-400" />;
      case 'ClipboardList':
        return <ClipboardList className="w-5 h-5 text-purple-400" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-pink-400" />;
      default:
        return <Briefcase className="w-5 h-5 text-indigo-400" />;
    }
  };

  const proficiencyStyle = (p: string) =>
    p === 'Expert'
      ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
      : p === 'Advanced'
      ? 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30'
      : 'bg-slate-500/15 text-slate-400 border-slate-500/30';

  return (
    <section id="services" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-indigo-400 font-semibold mb-3 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            <Briefcase className="w-3.5 h-3.5" />
            <span>What I Bring to a Team</span>
          </div>
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Core Professional Capabilities
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3">
            Four areas where I add value from day one — each backed by documented experience across
            FMCG, real estate, retail and procurement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {capabilitiesData.map((cap) => (
            <div
              key={cap.id}
              className={`rounded-3xl border p-8 flex flex-col justify-between relative transition-all duration-300 ${
                cap.popular
                  ? 'border-indigo-500/80 bg-slate-900/90 shadow-2xl shadow-indigo-500/10 ring-1 ring-indigo-500/50'
                  : darkMode
                  ? 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700'
                  : 'bg-white border-slate-200 shadow-lg'
              }`}
            >
              {cap.popular && (
                <div className="absolute -top-3.5 left-8 px-3.5 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-[11px] font-bold uppercase tracking-wider shadow-md">
                  Primary Strength
                </div>
              )}

              <div className="space-y-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 shrink-0">
                      {getIcon(cap.iconName)}
                    </div>
                    <div>
                      <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {cap.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 mt-1.5">
                        <span
                          className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded border ${proficiencyStyle(
                            cap.proficiency
                          )}`}
                        >
                          {cap.proficiency}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono">
                          {cap.yearsApplied}+ years applied
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className={`p-4 rounded-2xl border ${
                    darkMode ? 'bg-slate-950/60 border-slate-800/60' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase text-slate-400 mb-1">
                    <Wrench className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Tools &amp; methods</span>
                  </div>
                  <div className={`text-xs font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                    {cap.toolsUsed}
                  </div>
                </div>

                <div>
                  <p className={`text-sm font-medium leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    {cap.tagline}
                  </p>
                  <p className="text-xs text-slate-400 mt-2 bg-slate-800/40 p-2.5 rounded-xl border border-slate-800/50">
                    <strong className="text-slate-300">Best fit for:</strong> {cap.idealFor}
                  </p>
                </div>

                <div className="space-y-2.5 pt-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                    Documented experience
                  </div>
                  <ul className="space-y-2">
                    {cap.deliverables.map((d, i) => (
                      <li
                        key={i}
                        className={`flex items-start gap-2.5 text-xs sm:text-sm ${
                          darkMode ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8 mt-6 border-t border-slate-800/60">
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playTone(700, 0.04);
                    onSelectCapability(cap.title);
                  }}
                  className={`w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    cap.popular
                      ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30'
                      : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                  }`}
                >
                  <span>Discuss this for your role</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Working principles */}
        <div className="mt-16 p-8 rounded-3xl bg-slate-900/50 border border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              color: 'text-indigo-400',
              dot: 'bg-indigo-400',
              title: 'Data before opinion',
              body: 'Every recommendation I make is backed by conversion, productivity or performance numbers.',
            },
            {
              color: 'text-purple-400',
              dot: 'bg-purple-400',
              title: 'Admin discipline',
              body: 'Clean records, tight documentation and reliable approvals so the sales team can actually sell.',
            },
            {
              color: 'text-pink-400',
              dot: 'bg-pink-400',
              title: 'People first leadership',
              body: 'Training and mentoring staff so performance is repeatable, not dependent on one person.',
            },
            {
              color: 'text-emerald-400',
              dot: 'bg-emerald-400',
              title: 'Cross-team alignment',
              body: 'Comfortable working across Finance, Marketing, Logistics and Documentation to remove blockers.',
            },
          ].map((p) => (
            <div key={p.title} className="space-y-1.5">
              <div className={`${p.color} font-bold text-sm flex items-center gap-2`}>
                <span className={`w-2 h-2 rounded-full ${p.dot}`} />
                <span>{p.title}</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
