import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  FileText,
  Mail,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Menu,
  X,
  Target,
  Download,
} from 'lucide-react';
import { ProfileInfo } from '../types/portfolio';
import { soundManager } from '../utils/audio';

interface NavbarProps {
  profile: ProfileInfo;
  darkMode: boolean;
  onToggleTheme: () => void;
  onOpenCustomizer: () => void;
  onOpenDeck: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  darkMode,
  onToggleTheme,
  onOpenCustomizer,
  onOpenDeck,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundActive, setSoundActive] = useState(soundManager.isEnabled());

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSoundToggle = () => setSoundActive(soundManager.toggleSound());

  const navLinks = [
    { label: 'Experience', href: '#projects' },
    { label: 'Dashboard', href: '#sample-dashboard' },
    { label: 'Capabilities', href: '#services' },
    { label: 'Role Fit Check', href: '#fit', highlight: true },
    { label: 'How I Work', href: '#process' },
    { label: 'Skills', href: '#stack' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Education', href: '#education' },
    { label: 'FAQ', href: '#faq' },
  ];

  const handleLinkClick = (href: string) => {
    soundManager.playTone(600, 0.04);
    setMobileMenuOpen(false);
    onNavigate(href.replace('#', ''));
  };

  return (
    <>
      <header
        className={`sticky top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? darkMode
              ? 'bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 py-3 shadow-xl shadow-black/20'
              : 'bg-white/90 backdrop-blur-md border-b border-slate-200 py-3 shadow-md'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Identity */}
          <button
            onClick={() => handleLinkClick('#hero')}
            className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
          >
            <div className="relative shrink-0">
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="w-10 h-10 rounded-full object-cover object-top bg-slate-800 ring-2 ring-indigo-500/40 group-hover:ring-indigo-400 transition-all"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-slate-950 animate-pulse" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  className={`font-bold tracking-tight text-base sm:text-lg group-hover:text-indigo-400 transition-colors ${
                    darkMode ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {profile.name}
                </span>
                {profile.clientNameTarget && (
                  <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                    ⚡ For {profile.clientNameTarget}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="hidden sm:inline">Sales Supervisor · Open to opportunities</span>
                <span className="sm:hidden">Open to work</span>
              </div>
            </div>
          </button>

          {/* Desktop links */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleLinkClick(link.href)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                  link.highlight
                    ? 'text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20'
                    : darkMode
                    ? 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                soundManager.playTone(700, 0.05);
                onOpenCustomizer();
              }}
              title="Tailor this portfolio for a specific employer"
              className={`hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                darkMode
                  ? 'bg-slate-900/80 hover:bg-slate-800 text-indigo-300 border-indigo-500/30 hover:border-indigo-400'
                  : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Tailor for Employer</span>
            </button>

            <button
              onClick={() => {
                soundManager.playTone(550, 0.04);
                onOpenDeck();
              }}
              title="View and print the one-page CV summary"
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                darkMode
                  ? 'bg-slate-900/80 hover:bg-slate-800 text-slate-200 border-slate-700'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
              }`}
            >
              <FileText className="w-4 h-4 text-indigo-400" />
              <span className="hidden sm:inline">One-Page CV</span>
            </button>

            <button
              onClick={onToggleTheme}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                darkMode
                  ? 'bg-slate-900/80 hover:bg-slate-800 text-amber-300 border-slate-700'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={handleSoundToggle}
              title={soundActive ? 'Mute interface sounds' : 'Enable interface sounds'}
              className={`hidden md:flex p-2 rounded-lg border transition-colors cursor-pointer ${
                soundActive
                  ? 'bg-indigo-500/20 text-indigo-400 border-indigo-500/40'
                  : darkMode
                  ? 'bg-slate-900/80 text-slate-500 border-slate-800'
                  : 'bg-slate-100 text-slate-400 border-slate-200'
              }`}
            >
              {soundActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              onClick={() => handleLinkClick('#contact')}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-md shadow-indigo-500/25 transition-all active:scale-95 cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Contact Me</span>
              <span className="sm:hidden">Hire</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`xl:hidden p-2 rounded-lg border cursor-pointer ${
                darkMode
                  ? 'bg-slate-900 text-slate-200 border-slate-800'
                  : 'bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div
          className={`fixed inset-x-0 top-[68px] z-30 p-6 border-b shadow-2xl xl:hidden max-h-[80vh] overflow-y-auto ${
            darkMode
              ? 'bg-slate-950/97 backdrop-blur-xl border-slate-800 text-slate-100'
              : 'bg-white/97 backdrop-blur-xl border-slate-200 text-slate-900'
          }`}
        >
          <div className="flex flex-col gap-2.5">
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-emerald-300 font-medium">
                {profile.availabilityText}
              </span>
            </div>

            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleLinkClick(link.href)}
                className={`flex items-center justify-between p-3 rounded-xl text-left text-sm font-medium transition-colors cursor-pointer ${
                  link.highlight
                    ? 'bg-indigo-500/15 text-indigo-400 font-semibold'
                    : darkMode
                    ? 'hover:bg-slate-800/80 text-slate-300'
                    : 'hover:bg-slate-100 text-slate-700'
                }`}
              >
                <span>{link.label}</span>
                {link.highlight && <Target className="w-4 h-4 text-indigo-400" />}
              </button>
            ))}

            <div className="pt-3 border-t border-slate-800/50 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDeck();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-700"
              >
                <Download className="w-4 h-4 text-indigo-400" />
                <span>One-Page CV Summary (Print / PDF)</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCustomizer();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30"
              >
                <Sparkles className="w-4 h-4" />
                <span>Tailor for a Specific Employer</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
