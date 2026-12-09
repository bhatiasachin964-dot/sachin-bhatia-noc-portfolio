import { useState, useEffect, useCallback } from 'react';
import {
  Network,
} from 'lucide-react';
import type { ToastMessage, BgTheme } from './types/index';
import { BG_THEMES } from './data/portfolioData';
import { GlobalStyles } from './components/GlobalStyles';
import { Preloader } from './components/Preloader';
import { NetworkCanvas } from './components/NetworkCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechMarquee } from './components/TechMarquee';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { LogSentinelShowcase } from './components/LogSentinelShowcase';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { ToastContainer } from './components/ToastContainer';
import { Footer } from './components/Footer';

export default function App() {
  const [showPreloader, setShowPreloader] = useState<boolean>(true);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [activeTheme, setActiveTheme] = useState<BgTheme>(BG_THEMES[0]);

  const handleFinishPreloader = useCallback(() => {
    setShowPreloader(false);
  }, []);

  // Allow ESC key to skip boot preloader immediately
  useEffect(() => {
    if (!showPreloader) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowPreloader(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showPreloader]);

  const pushToast = useCallback(
    (title: string, description: string, tone: ToastMessage['tone'] = 'cyan') => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev, { id, title, description, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleSelectTheme = useCallback(
    (theme: BgTheme) => {
      setActiveTheme(theme);
      pushToast('Theme Updated', `Switched background to ${theme.name} (${theme.bg}).`, 'cyan');
    },
    [pushToast]
  );

  return (
    <>
      <GlobalStyles theme={activeTheme} />
      <div
        data-theme={activeTheme.mode}
        style={{ backgroundColor: activeTheme.bg }}
        className="relative min-h-screen overflow-x-clip text-slate-100 transition-colors duration-500 selection:bg-sky-500/30 selection:text-sky-900"
      >
        {/* Background Atmospheric Radial Glows & NOC Grid */}
        <div
          aria-hidden="true"
          className="noc-grid-bg pointer-events-none fixed inset-0 z-0 opacity-60"
        />
        <div
          aria-hidden="true"
          style={{ backgroundColor: activeTheme.glowA }}
          className="pointer-events-none fixed -left-32 -top-32 z-0 h-[28rem] w-[28rem] rounded-full blur-[120px] transition-colors duration-500"
        />
        <div
          aria-hidden="true"
          style={{ backgroundColor: activeTheme.glowB }}
          className="pointer-events-none fixed -bottom-32 -right-32 z-0 h-[28rem] w-[28rem] rounded-full blur-[130px] transition-colors duration-500"
        />

        {/* 60fps Interactive Network Topology Canvas */}
        <NetworkCanvas isLight={activeTheme.mode === 'light'} />

        {/* NOC Boot Sequence Preloader */}
        <Preloader visible={showPreloader} onFinish={handleFinishPreloader} />

        {/* Pinned Telemetry Scroll Bar & Floating Glass Navbar */}
        <Navbar currentThemeId={activeTheme.id} onSelectTheme={handleSelectTheme} />

        {/* Main Portfolio Sections */}
        <main className="relative z-10">
          <Hero />
          <TechMarquee />
          <SkillsSection />
          <ExperienceTimeline />
          <LogSentinelShowcase />
          <CredentialsSection />
          <ContactSection pushToast={pushToast} />
        </main>

        <Footer />

        {/* Animated Toast Notification Stack */}
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </div>
    </>
  );
}
