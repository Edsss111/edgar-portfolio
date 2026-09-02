import React from 'react';
import { GraduationCap, MapPin, CalendarDays, BookOpen, Languages, Plane } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import { ProfileInfo } from '../types/portfolio';

interface EducationSectionProps {
  darkMode: boolean;
  profile: ProfileInfo;
}

export const EducationSection: React.FC<EducationSectionProps> = ({ darkMode, profile }) => {
  const heading = darkMode ? 'text-white' : 'text-slate-900';
  const body = darkMode ? 'text-slate-400' : 'text-slate-600';
  const card = darkMode
    ? 'bg-slate-900/60 border-slate-800/80 hover:border-indigo-500/40'
    : 'bg-white border-slate-200 shadow-md';

  return (
    <section id="education" className="py-20 md:py-28 relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-indigo-400 font-semibold mb-3 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Qualifications</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight ${heading}`}>
            Education &amp; Credentials
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3">
            Formal business and leadership qualifications earned in the Philippines and Australia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {educationData.map((e) => (
            <div key={e.school} className={`p-7 rounded-3xl border transition-all ${card}`}>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className={`text-lg font-bold leading-snug ${heading}`}>{e.credential}</h3>
                  <p className="text-sm font-semibold text-indigo-400 mt-1">{e.school}</p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                      {e.location}
                    </span>
                    <span className="flex items-center gap-1.5 font-mono">
                      <CalendarDays className="w-3.5 h-3.5 text-indigo-400" />
                      {e.period}
                    </span>
                  </div>

                  <p className={`text-xs mt-3 leading-relaxed ${body}`}>{e.focus}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Extra credentials strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className={`p-5 rounded-2xl border ${card}`}>
            <div className="flex items-center gap-2 text-indigo-400 mb-1.5">
              <BookOpen className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Systems &amp; Tools</span>
            </div>
            <p className={`text-xs ${body}`}>{profile.keySystems}</p>
          </div>

          <div className={`p-5 rounded-2xl border ${card}`}>
            <div className="flex items-center gap-2 text-emerald-400 mb-1.5">
              <Plane className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Mobility</span>
            </div>
            <p className={`text-xs ${body}`}>
              {profile.openToRelocate ? 'Open to relocation. ' : ''}
              {profile.workAuthorization}
            </p>
          </div>

          <div className={`p-5 rounded-2xl border ${card}`}>
            <div className="flex items-center gap-2 text-purple-400 mb-1.5">
              <Languages className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Languages</span>
            </div>
            <p className={`text-xs ${body}`}>
              English (professional working proficiency) · Filipino / Tagalog (native)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
