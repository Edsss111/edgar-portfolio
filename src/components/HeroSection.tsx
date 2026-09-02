import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Target,
  Sparkles,
  BadgeCheck,
  Clock,
  MapPin,
  Briefcase,
  Mail,
  Phone,
  Plane,
  BarChart3,
  Users,
  Camera,
} from 'lucide-react';
import { ProfileInfo } from '../types/portfolio';
import { soundManager } from '../utils/audio';

interface HeroSectionProps {
  profile: ProfileInfo;
  darkMode: boolean;
  onNavigate: (sectionId: string) => void;
  onOpenCustomizer: () => void;
  onOpenDeck: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  darkMode,
  onNavigate,
  onOpenCustomizer,
  onOpenDeck,
}) => {
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const t = new Date().toLocaleTimeString('en-PH', {
          timeZone: 'Asia/Manila',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        });
        setLocalTime(`${t} PHT`);
      } catch {
        setLocalTime('Philippine Time');
      }
    };
    update();
    const i = setInterval(update, 10000);
    return () => clearInterval(i);
  }, []);

  const statCard = darkMode
    ? 'bg-slate-950/60 border-slate-800/70'
    : 'bg-slate-50 border-slate-200';

  return (
    <section id="hero" className="relative pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden border-b border-slate-800/40">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[450px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/15 to-emerald-500/10 blur-[130px] -z-10 pointer-events-none rounded-full" />
      <div className="absolute inset-0 bg-grid-pattern opacity-60 -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Availability / tailored banner */}
        {profile.clientNameTarget ? (
          <div className="inline-flex flex-wrap items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-emerald-500/20 border border-indigo-500/40 shadow-lg mb-6 backdrop-blur-md">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500" />
            </span>
            <span className="text-xs sm:text-sm font-semibold text-indigo-100">
              🤝 Application prepared for{' '}
              <strong className="text-white underline decoration-indigo-400">
                {profile.clientNameTarget}
              </strong>
            </span>
            <button
              onClick={onOpenCustomizer}
              className="text-[11px] text-indigo-300 hover:text-white underline cursor-pointer"
            >
              Edit
            </button>
          </div>
        ) : (
          <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 shadow-sm mb-6 backdrop-blur-md">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-xs font-medium text-slate-300">{profile.availabilityText}</span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <button
              onClick={onOpenCustomizer}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1 cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              Tailor for your company
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-indigo-400 font-semibold">
                <Briefcase className="w-4 h-4" />
                <span>{profile.title}</span>
              </div>
              <h1
                className={`text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08] ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                I build sales teams and systems that{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400">
                  consistently hit target.
                </span>
              </h1>
            </div>

            <p className={`text-base sm:text-lg leading-relaxed max-w-2xl ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              {profile.headline} {profile.bio}
            </p>

            {/* Quick proof badges */}
            <div className={`flex flex-wrap gap-3 pt-1 text-xs font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${darkMode ? 'bg-slate-900/60 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'}`}>
                <Users className="w-4 h-4 text-indigo-500" />
                <span>Team supervision experience</span>
              </div>
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${darkMode ? 'bg-slate-900/60 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'}`}>
                <BarChart3 className="w-4 h-4 text-emerald-500" />
                <span>Power BI &amp; Excel analytics</span>
              </div>
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${darkMode ? 'bg-slate-900/60 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'}`}>
                <Plane className="w-4 h-4 text-purple-500" />
                <span>PH &amp; Australia work experience</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                onClick={() => {
                  soundManager.playTone(700, 0.05);
                  onNavigate('projects');
                }}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>View Career Experience</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  soundManager.playTone(600, 0.05);
                  onNavigate('fit');
                }}
                className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm border transition-all hover:-translate-y-0.5 cursor-pointer ${
                  darkMode
                    ? 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700/80'
                    : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300 shadow-sm'
                }`}
              >
                <Target className="w-4 h-4 text-indigo-400" />
                <span>Check Fit for Your Role</span>
              </button>

              <button
                onClick={() => {
                  soundManager.playTone(550, 0.05);
                  onOpenDeck();
                }}
                className={`flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>One-Page CV</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right column — profile card */}
          <div className="lg:col-span-5">
            <div
              className={`p-6 sm:p-7 rounded-3xl border shadow-2xl ${
                darkMode
                  ? 'bg-slate-900/70 border-slate-800 backdrop-blur-xl'
                  : 'bg-white/90 border-slate-200 backdrop-blur-xl'
              }`}
            >
              {/* Header */}
              <div className={`flex items-center gap-4 pb-5 border-b ${darkMode ? 'border-slate-800/60' : 'border-slate-200'}`}>
                <div className="relative shrink-0 group/photo">
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover object-top bg-slate-800 ring-2 ring-indigo-500/50 shadow-md"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-emerald-500 p-1 rounded-full ring-2 ring-slate-900">
                    <BadgeCheck className="w-3.5 h-3.5 text-white" />
                  </div>

                  {/* Quick access to replace the photo */}
                  <button
                    type="button"
                    onClick={onOpenCustomizer}
                    title="Upload your own photo"
                    className="absolute -top-1.5 -left-1.5 p-1.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300 opacity-0 group-hover/photo:opacity-100 focus:opacity-100 hover:bg-indigo-600 hover:text-white hover:border-indigo-500 transition-all cursor-pointer shadow-lg"
                  >
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="min-w-0">
                  <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {profile.name}
                  </h3>
                  <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Sales Supervisor · B2B &amp; Retail
                  </p>
                  <div className={`flex items-center gap-1.5 text-xs mt-1.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    <MapPin className="w-3 h-3 text-indigo-500 shrink-0" />
                    <span className="truncate">Angeles City, Pampanga</span>
                  </div>
                  <div className={`flex items-center gap-1.5 text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    <Clock className="w-3 h-3 text-indigo-500 shrink-0" />
                    <span className="font-mono text-indigo-400">{localTime}</span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className={`grid grid-cols-2 gap-3.5 py-5 border-b ${darkMode ? 'border-slate-800/60' : 'border-slate-200'}`}>
                <div className={`p-3 rounded-xl border ${statCard}`}>
                  <div className="text-[11px] text-slate-400 uppercase tracking-wider font-mono">Experience</div>
                  <div className={`text-2xl font-extrabold mt-0.5 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {profile.yearsExperience}+ yrs
                  </div>
                  <div className="text-[11px] text-emerald-500 mt-0.5">Sales &amp; operations</div>
                </div>

                <div className={`p-3 rounded-xl border ${statCard}`}>
                  <div className="text-[11px] text-slate-400 uppercase tracking-wider font-mono">Companies</div>
                  <div className={`text-2xl font-extrabold mt-0.5 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {profile.organizationsSupported}
                  </div>
                  <div className="text-[11px] text-indigo-500 mt-0.5">Incl. Century Pacific</div>
                </div>

                <div className={`p-3 rounded-xl border ${statCard}`}>
                  <div className="text-[11px] text-slate-400 uppercase tracking-wider font-mono">Industries</div>
                  <div className={`text-2xl font-extrabold mt-0.5 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {profile.industriesCovered}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">FMCG · Property · Retail</div>
                </div>

                <div className={`p-3 rounded-xl border ${statCard}`}>
                  <div className="text-[11px] text-slate-400 uppercase tracking-wider font-mono">Education</div>
                  <div className={`text-2xl font-extrabold mt-0.5 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    Dip + BSBA
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Leadership · Marketing</div>
                </div>
              </div>

              {/* Contact quick links */}
              <div className="pt-4 space-y-2 text-xs">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 text-slate-300 hover:text-indigo-400 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span className="font-mono truncate">{profile.email}</span>
                </a>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 text-slate-300 hover:text-indigo-400 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span className="font-mono">{profile.phone}</span>
                </a>
                <button
                  onClick={() => onNavigate('contact')}
                  className="w-full mt-2 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Send an Opportunity
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Company strip */}
        <div className="mt-16 pt-8 border-t border-slate-800/60">
          <p className="text-center text-xs font-mono uppercase tracking-widest text-slate-400 mb-6">
            Career experience across
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-14">
            {[
              'Pacifica Homes Development Corp.',
              'Top Juice Macquarie (AU)',
              'Century Pacific Food Inc.',
              'Technowise 360',
            ].map((c) => (
              <span
                key={c}
                className={`text-sm font-bold tracking-tight ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
