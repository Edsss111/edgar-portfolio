import React, { useState } from 'react';
import { 
  Code2, 
  Server, 
  Cpu, 
  Sparkles, 
  CheckCircle, 
  Zap, 
  ShieldCheck, 
  Flame 
} from 'lucide-react';
import { SkillCategory } from '../types/portfolio';
import { skillCategoriesData } from '../data/portfolioData';
import { soundManager } from '../utils/audio';

interface SkillsAndStackSectionProps {
  darkMode: boolean;
  skills?: SkillCategory[];
}

export const SkillsAndStackSection: React.FC<SkillsAndStackSectionProps> = ({
  darkMode,
  skills = skillCategoriesData,
}) => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number>(0);
  const categoriesToDisplay = skills && skills.length > 0 ? skills : skillCategoriesData;

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return <Code2 className="w-4 h-4 text-indigo-400" />;
      case 'Server':
        return <Server className="w-4 h-4 text-purple-400" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4 text-emerald-400" />;
      case 'Sparkles':
        return <Sparkles className="w-4 h-4 text-pink-400" />;
      default:
        return <Code2 className="w-4 h-4 text-indigo-400" />;
    }
  };

  const handleCategorySelect = (index: number) => {
    soundManager.playTone(630, 0.03);
    setActiveCategoryIndex(index);
  };

  const safeIndex = Math.min(activeCategoryIndex, Math.max(0, categoriesToDisplay.length - 1));
  const activeCategory = categoriesToDisplay[safeIndex] || categoriesToDisplay[0];

  return (
    <section id="stack" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-indigo-400 font-semibold mb-3 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            <Code2 className="w-3.5 h-3.5" />
            <span>Technical Competencies</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Battle-Tested Technology Stack
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3">
            I work with modern, resilient technologies that balance velocity for early-stage MVPs with rock-solid scalability for enterprise workloads.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {categoriesToDisplay.map((cat, idx) => (
            <button
              key={cat.title}
              type="button"
              onClick={() => handleCategorySelect(idx)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeCategoryIndex === idx
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25 ring-1 ring-indigo-400'
                  : darkMode
                  ? 'bg-slate-900/70 border border-slate-800 text-slate-300 hover:bg-slate-800'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {getCategoryIcon(cat.icon)}
              <span>{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Active Category Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-16">
          {activeCategory.skills.map((skill) => (
            <div
              key={skill.name}
              className={`p-5 rounded-2xl border transition-all ${
                darkMode
                  ? 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700'
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{skill.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[11px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                      {skill.level}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {skill.years}+ years
                    </span>
                  </div>
                </div>
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              </div>

              <p className="text-xs text-slate-400 mt-3 pt-3 border-t border-slate-800/60 leading-relaxed">
                {skill.highlight}
              </p>
            </div>
          ))}
        </div>

        {/* Why Clients Choose This Stack */}
        <div className={`rounded-3xl border p-8 sm:p-10 ${
          darkMode ? 'border-slate-800 bg-slate-900/40' : 'border-slate-200 bg-white shadow-md'
        }`}>
          <div className="max-w-2xl mb-8">
            <h3 className={`text-xl sm:text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Why Ambitious Teams Choose This Modern Architecture
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
              Every tool in my stack is chosen to maximize your startup's runway and technical defensibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={`p-5 rounded-2xl border space-y-2 ${
              darkMode ? 'bg-slate-950/60 border-slate-800/80' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500 w-fit">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Rapid Time to Market</h4>
              <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Modern TypeScript and component systems eliminate months of repetitive boilerplate, letting you launch in weeks instead of quarters.
              </p>
            </div>

            <div className={`p-5 rounded-2xl border space-y-2 ${
              darkMode ? 'bg-slate-950/60 border-slate-800/80' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-500 w-fit">
                <Flame className="w-5 h-5" />
              </div>
              <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Scale Without Costly Rewrites</h4>
              <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                PostgreSQL, serverless edge networks, and clean domain layers scale from your first 10 beta users to 1,000,000+ without re-architecting.
              </p>
            </div>

            <div className={`p-5 rounded-2xl border space-y-2 ${
              darkMode ? 'bg-slate-950/60 border-slate-800/80' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 w-fit">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Maintainable for Future Hires</h4>
              <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Zero bespoke convoluted frameworks. Strict TypeScript types and clean Storybook tokens allow any new engineer to onboard in under 48 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
