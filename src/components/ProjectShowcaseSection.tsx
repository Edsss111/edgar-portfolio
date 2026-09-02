import React, { useState } from 'react';
import {
  ArrowUpRight,
  Target,
  Filter,
  Briefcase,
  ChevronRight,
  CalendarDays,
  MapPin,
} from 'lucide-react';
import { Project } from '../types/portfolio';
import { projectsData } from '../data/portfolioData';
import { ProjectDetailModal } from './ProjectDetailModal';
import { soundManager } from '../utils/audio';

interface ProjectShowcaseSectionProps {
  darkMode: boolean;
  projects?: Project[];
  onDiscussRole: (roleName: string) => void;
  onNavigate: (sectionId: string) => void;
}

export const ProjectShowcaseSection: React.FC<ProjectShowcaseSectionProps> = ({
  darkMode,
  projects = projectsData,
  onDiscussRole,
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const list = projects.length > 0 ? projects : projectsData;
  const categories = ['All', ...Array.from(new Set(list.map((p) => p.category)))];

  const filtered =
    selectedCategory === 'All' ? list : list.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-indigo-400 font-semibold mb-2">
              <Briefcase className="w-4 h-4" />
              <span>Professional Experience</span>
            </div>
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Career History in Detail
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-xl">
              Every role below opens into a full breakdown — the challenge, my approach, the duties I
              owned, and what I contributed.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-900/80 border border-slate-800 self-start md:self-auto">
            <Filter className="w-3.5 h-3.5 text-slate-500 ml-2 mr-1 hidden sm:inline" />
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  soundManager.playTone(600, 0.03);
                  setSelectedCategory(cat);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filtered.map((project) => (
            <div
              key={project.id}
              onClick={() => {
                soundManager.playTone(720, 0.05);
                setActiveModalProject(project);
              }}
              className={`group rounded-2xl border transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer hover:-translate-y-1.5 ${
                darkMode
                  ? 'bg-slate-900/70 hover:bg-slate-900 border-slate-800/80 hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-500/10'
                  : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-indigo-400 shadow-md hover:shadow-xl'
              }`}
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                <img
                  src={project.coverImage}
                  alt={project.clientName}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                  <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-indigo-300 border border-slate-700/60">
                    {project.category}
                  </span>
                  {project.year.includes('Present') && (
                    <span className="text-[11px] font-mono px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 backdrop-blur-md">
                      Current
                    </span>
                  )}
                </div>

                <div className="absolute bottom-3 left-3 right-3">
                  <div className="text-white font-extrabold text-sm tracking-tight">
                    {project.clientLogoText}
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-400 font-mono mb-2">
                    <span className="flex items-center gap-1">
                      <CalendarDays className="w-3 h-3" />
                      {project.year}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {project.location}
                    </span>
                  </div>

                  <h3
                    className={`text-lg font-bold tracking-tight transition-colors ${
                      darkMode
                        ? 'text-white group-hover:text-indigo-400'
                        : 'text-slate-900 group-hover:text-indigo-600'
                    }`}
                  >
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 line-clamp-3 mt-2 leading-relaxed">
                    {project.subtitle}
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-slate-800/60">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="text-[11px] px-1.5 py-0.5 rounded bg-slate-800/60 text-slate-400 font-mono">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold text-indigo-400 group-hover:text-indigo-300 pt-1">
                    <span className="flex items-center gap-1">
                      <span>View full role breakdown</span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-950/40 via-purple-950/30 to-slate-900 border border-indigo-500/20 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-bold text-indigo-400 uppercase tracking-wider">
              <Target className="w-3.5 h-3.5" />
              <span>Hiring for a sales role?</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              See exactly how this experience maps to your vacancy
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Use the Role Fit Check to match my background against your specific requirements.
            </p>
          </div>

          <button
            onClick={() => {
              soundManager.playTone(650, 0.04);
              onNavigate('fit');
            }}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-indigo-600/30 transition-all shrink-0 active:scale-95 cursor-pointer"
          >
            Open Role Fit Check
          </button>
        </div>
      </div>

      <ProjectDetailModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
        onDiscussRole={onDiscussRole}
        darkMode={darkMode}
      />
    </section>
  );
};
