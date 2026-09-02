import React from 'react';
import {
  Award,
  TrendingUp,
  BarChart3,
  Globe,
  GraduationCap,
  Network,
  Handshake,
  ShieldCheck,
  Mail,
} from 'lucide-react';
import { achievementsData } from '../data/portfolioData';

interface TestimonialsSectionProps {
  darkMode: boolean;
  onRequestReferences: () => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  darkMode,
  onRequestReferences,
}) => {
  const getIcon = (name: string) => {
    const cls = 'w-5 h-5';
    switch (name) {
      case 'TrendingUp':
        return <TrendingUp className={`${cls} text-emerald-400`} />;
      case 'BarChart3':
        return <BarChart3 className={`${cls} text-indigo-400`} />;
      case 'Globe':
        return <Globe className={`${cls} text-purple-400`} />;
      case 'GraduationCap':
        return <GraduationCap className={`${cls} text-amber-400`} />;
      case 'Network':
        return <Network className={`${cls} text-sky-400`} />;
      case 'Handshake':
        return <Handshake className={`${cls} text-pink-400`} />;
      default:
        return <Award className={`${cls} text-indigo-400`} />;
    }
  };

  return (
    <section id="achievements" className="py-20 md:py-28 relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-indigo-400 font-semibold mb-3 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            <Award className="w-3.5 h-3.5" />
            <span>Track Record</span>
          </div>
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Career Achievements &amp; Milestones
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3">
            Concrete, verifiable highlights taken directly from my professional history — from
            internal promotion to international supervisory experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievementsData.map((a) => (
            <div
              key={a.id}
              className={`p-6 rounded-3xl border flex flex-col justify-between transition-all hover:-translate-y-1 ${
                darkMode
                  ? 'bg-slate-900/60 border-slate-800/80 hover:border-indigo-500/40'
                  : 'bg-white border-slate-200 shadow-md hover:shadow-lg'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="p-2.5 rounded-2xl bg-slate-950 border border-slate-800 shrink-0">
                    {getIcon(a.icon)}
                  </div>
                  <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 text-right">
                    {a.metricHighlight}
                  </span>
                </div>

                <div>
                  <h3 className={`text-base font-bold leading-snug ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {a.title}
                  </h3>
                  <p className={`text-xs mt-2 leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {a.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs">
                <span className={`font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  {a.company}
                </span>
                <span className="text-slate-400 font-mono">{a.period}</span>
              </div>
            </div>
          ))}
        </div>

        {/* References panel */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-950/40 via-slate-900 to-slate-900 border border-indigo-500/25 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Professional references available on request</h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl leading-relaxed">
                Referees from my supervisory roles at Century Pacific Food Inc., Top Juice Macquarie
                and Pacifica Homes Development Corporation can be provided directly to hiring managers
                on request. Employment dates and responsibilities are fully verifiable.
              </p>
            </div>
          </div>

          <button
            onClick={onRequestReferences}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-indigo-600/25 transition-all shrink-0 cursor-pointer active:scale-95"
          >
            <Mail className="w-4 h-4" />
            <span>Request References</span>
          </button>
        </div>
      </div>
    </section>
  );
};
