import React from 'react';
import { ArrowUp, MapPin, Clock, Sparkles, Mail, FileText, Phone } from 'lucide-react';
import { ProfileInfo } from '../types/portfolio';
import { soundManager } from '../utils/audio';

interface FooterProps {
  profile: ProfileInfo;
  darkMode?: boolean;
  onOpenCustomizer: () => void;
  onOpenDeck: () => void;
}

export const Footer: React.FC<FooterProps> = ({ profile, onOpenCustomizer, onOpenDeck }) => {
  const scrollToTop = () => {
    soundManager.playTone(650, 0.04);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const links = [
    ['#projects', 'Professional Experience'],
    ['#services', 'Core Capabilities'],
    ['#fit', 'Role Fit Check'],
    ['#process', 'How I Work'],
    ['#stack', 'Skills & Tools'],
    ['#achievements', 'Achievements'],
    ['#education', 'Education'],
    ['#faq', 'FAQ'],
  ];

  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 text-slate-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800/60">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="w-11 h-11 rounded-full object-cover object-top bg-slate-800 ring-2 ring-indigo-500/40"
              />
              <div>
                <h4 className="text-white font-bold text-base">{profile.name}</h4>
                <p className="text-xs text-slate-400">{profile.title}</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Sales supervisor and operations professional with {profile.yearsExperience}+ years across
              FMCG, real estate, retail and procurement — driving revenue, leading teams and turning
              sales data into decisions.
            </p>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{profile.availabilityText}</span>
            </div>
          </div>

          {/* Nav */}
          <div className="md:col-span-3 space-y-3">
            <h5 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
              Explore
            </h5>
            <ul className="space-y-2 text-xs">
              {links.map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="hover:text-indigo-400 transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div className="md:col-span-4 space-y-3">
            <h5 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
              Quick Actions
            </h5>
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={onOpenDeck}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 text-xs text-slate-300 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-indigo-400" />
                  One-Page CV Summary
                </span>
                <span className="text-[10px] font-mono text-slate-400">Print / PDF</span>
              </button>

              <button
                type="button"
                onClick={onOpenCustomizer}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 text-xs text-slate-300 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  Tailor for an Employer
                </span>
                <span className="text-[10px] font-mono text-indigo-400">Customise</span>
              </button>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 text-[11px] text-slate-400 space-y-1.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-1.5 hover:text-indigo-400 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span className="font-mono truncate">{profile.email}</span>
                </a>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-1.5 hover:text-indigo-400 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span className="font-mono">{profile.phone}</span>
                </a>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>{profile.timezone}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            © {new Date().getFullYear()} {profile.name}. Professional portfolio · References available on
            request.
          </div>

          <div className="flex items-center gap-4">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              title="Back to top"
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors ml-2 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
