import { useState, useEffect, useMemo, useCallback } from 'react';
import { BackToTopButton, CommandAction, CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Footer, ToastContainer } from './components/Feedback';
import { GlobalStyles } from './components/GlobalStyles';
import { Hero } from './components/Hero';
import { LogSentinelShowcase } from './components/LogSentinelShowcase';
import { Navbar } from './components/Navbar';
import { NetworkCanvas } from './components/NetworkCanvas';
import { Preloader } from './components/Preloader';
import { SkillsSection } from './components/SkillsSection';
import { TechMarquee } from './components/TechMarquee';
import { BG_THEMES, BgTheme, NAV_ITEMS, PORTFOLIO_DATA, ToastMessage } from './data/portfolioData';

export default function App() {
  const [showPreloader, setShowPreloader] = useState<boolean>(true);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [activeTheme, setActiveTheme] = useState<BgTheme>(BG_THEMES[0]);
  const [cmdOpen, setCmdOpen] = useState<boolean>(false);

  const handleFinishPreloader = useCallback(() => {
    setShowPreloader(false);
  }, []);

  // Allow ESC key to skip boot preloader & Cmd+K / Ctrl+K to open NOC Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showPreloader && e.key === 'Escape') {
        setShowPreloader(false);
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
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

  const commandActions = useMemo<CommandAction[]>(() => {
    const scrollTo = (id: string) => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };
    return [
      ...NAV_ITEMS.map((item) => ({
        id: `nav-${item.id}`,
        label: `Jump to ${item.label}`,
        category: 'NAVIGATE',
        hint: `Scroll smoothly to #${item.id}`,
        run: () => scrollTo(item.id),
      })),
      {
        id: 'act-copy-email',
        label: 'Copy Direct Email',
        category: 'ACTION',
        hint: PORTFOLIO_DATA.identity.email,
        run: () => {
          const val = PORTFOLIO_DATA.identity.email;
          if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(val).catch(() => {});
          } else {
            const temp = document.createElement('textarea');
            temp.value = val;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
          }
          pushToast('Email Copied', `${val} copied to clipboard.`, 'emerald');
        },
      },
      {
        id: 'act-toggle-mode',
        label:
          activeTheme.mode === 'light'
            ? 'Switch to Dark NOC Mode (Midnight Indigo)'
            : 'Switch to Light Mode (Azure Daylight)',
        category: 'THEME',
        hint: 'Toggle between light and dark telemetry palettes',
        run: () => {
          const next =
            activeTheme.mode === 'light'
              ? BG_THEMES.find((t) => t.id === 'indigo')!
              : BG_THEMES[0];
          handleSelectTheme(next);
        },
      },
      {
        id: 'act-resume',
        label: 'Download Resume PDF',
        category: 'FILE',
        hint: 'Sachin-Bhatia-Cloud-L1-Support-Resume.pdf',
        run: () => {
          const link = document.createElement('a');
          link.href = PORTFOLIO_DATA.identity.resumeUrl;
          link.download = '';
          link.click();
          pushToast('Resume Download', 'Initiated Sachin Bhatia Resume PDF download.', 'cyan');
        },
      },
    ];
  }, [activeTheme.mode, handleSelectTheme, pushToast]);

  return (
    <>
      <GlobalStyles theme={activeTheme} />
      <div
        data-theme={activeTheme.mode}
        style={{ backgroundColor: activeTheme.bg }}
        className={`relative min-h-screen overflow-x-clip text-slate-100 transition-colors duration-500 selection:bg-sky-500/30 ${
          activeTheme.mode === 'light' ? 'selection:text-sky-950' : 'selection:text-sky-100'
        }`}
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
        <Preloader
          visible={showPreloader}
          isLight={activeTheme.mode === 'light'}
          onFinish={handleFinishPreloader}
        />

        {/* Pinned Telemetry Scroll Bar & Floating Glass Navbar */}
        <Navbar
          currentThemeId={activeTheme.id}
          onSelectTheme={handleSelectTheme}
          onOpenCommandPalette={() => setCmdOpen(true)}
        />

        {/* Main Portfolio Sections */}
        <main className="relative z-10">
          <Hero />
          <TechMarquee />
          <SkillsSection />
          <ExperienceTimeline />
          <LogSentinelShowcase pushToast={pushToast} />
          <CredentialsSection />
          <ContactSection pushToast={pushToast} />
        </main>

        <Footer />

        {/* Quick Command Palette (Ctrl+K / Cmd+K) */}
        <CommandPalette
          open={cmdOpen}
          onClose={() => setCmdOpen(false)}
          actions={commandActions}
        />

        {/* Floating Back to Top Button */}
        <BackToTopButton />

        {/* Animated Toast Notification Stack */}
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </div>
    </>
  );
}
