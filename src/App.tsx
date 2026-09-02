import { useState, useEffect } from 'react';
import { defaultProfile } from './data/portfolioData';
import { ProfileInfo } from './types/portfolio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectShowcaseSection } from './components/ProjectShowcaseSection';
import { SampleDashboardSection } from './components/SampleDashboardSection';
import { RoleFitAnalyzer } from './components/RoleFitAnalyzer';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { SkillsAndStackSection } from './components/SkillsAndStackSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { EducationSection } from './components/EducationSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ClientCustomizerModal } from './components/ClientCustomizerModal';
import { OnePagePitchModal } from './components/OnePagePitchModal';
import { PhotoNotice } from './components/PhotoNotice';
import { soundManager } from './utils/audio';

interface FitSummary {
  roleTitle: string;
  industry: string;
  requirements: string[];
  workSetup: string;
  matchScore: number;
}

export function App() {
  const [profile, setProfile] = useState<ProfileInfo>(() => {
    try {
      const saved = localStorage.getItem('edgar_portfolio_profile');
      return saved ? { ...defaultProfile, ...JSON.parse(saved) } : defaultProfile;
    } catch {
      return defaultProfile;
    }
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('edgar_portfolio_theme') !== 'light';
    } catch {
      return true;
    }
  });

  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [isDeckOpen, setIsDeckOpen] = useState(false);
  const [fitSummary, setFitSummary] = useState<FitSummary | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('edgar_portfolio_theme', darkMode ? 'dark' : 'light');
      document.documentElement.classList.toggle('light', !darkMode);
      document.documentElement.classList.toggle('dark', darkMode);
    } catch {
      /* ignore */
    }
  }, [darkMode]);

  const handleUpdateProfile = (updated: ProfileInfo) => {
    setProfile(updated);
    try {
      localStorage.setItem('edgar_portfolio_profile', JSON.stringify(updated));
    } catch {
      /* ignore */
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendFitToContact = (summary: FitSummary) => {
    setFitSummary(summary);
    scrollToSection('contact');
  };

  const handleGenericEnquiry = (topic: string) => {
    setFitSummary({
      roleTitle: topic,
      industry: 'To be confirmed',
      requirements: ['Discussed on call'],
      workSetup: 'To be confirmed',
      matchScore: 90,
    });
    scrollToSection('contact');
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <PhotoNotice
        usingPlaceholder={!profile.avatarUrl.startsWith('data:')}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
      />

      <Navbar
        profile={profile}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode(!darkMode)}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
        onOpenDeck={() => setIsDeckOpen(true)}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroSection
          profile={profile}
          darkMode={darkMode}
          onNavigate={scrollToSection}
          onOpenCustomizer={() => setIsCustomizerOpen(true)}
          onOpenDeck={() => setIsDeckOpen(true)}
        />

        <ProjectShowcaseSection
          darkMode={darkMode}
          onDiscussRole={(name) => handleGenericEnquiry(`Experience at ${name}`)}
          onNavigate={scrollToSection}
        />

        <SampleDashboardSection darkMode={darkMode} />

        <RoleFitAnalyzer darkMode={darkMode} onSendFitToContact={handleSendFitToContact} />

        <ServicesSection
          darkMode={darkMode}
          onSelectCapability={(title) => handleGenericEnquiry(title)}
        />

        <ProcessSection
          darkMode={darkMode}
          onBookCall={() => {
            soundManager.playTone(600, 0.04);
            scrollToSection('contact');
          }}
        />

        <SkillsAndStackSection darkMode={darkMode} />

        <TestimonialsSection
          darkMode={darkMode}
          onRequestReferences={() => handleGenericEnquiry('Reference request')}
        />

        <EducationSection darkMode={darkMode} profile={profile} />

        <FAQSection darkMode={darkMode} onAskDirect={() => scrollToSection('contact')} />

        <ContactSection
          profile={profile}
          darkMode={darkMode}
          exportedScope={fitSummary}
          onOpenDeck={() => setIsDeckOpen(true)}
        />
      </main>

      <Footer
        profile={profile}
        darkMode={darkMode}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
        onOpenDeck={() => setIsDeckOpen(true)}
      />

      <ClientCustomizerModal
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        profile={profile}
        onUpdateProfile={handleUpdateProfile}
        darkMode={darkMode}
      />

      <OnePagePitchModal
        isOpen={isDeckOpen}
        onClose={() => setIsDeckOpen(false)}
        profile={profile}
        darkMode={darkMode}
      />
    </div>
  );
}

export default App;
