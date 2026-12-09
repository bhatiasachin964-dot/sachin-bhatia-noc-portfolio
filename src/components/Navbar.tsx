import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronRight,
  Command,
  Download,
  Menu,
  Palette,
  Search,
  X,
} from 'lucide-react';
import { BG_THEMES, BgTheme, NAV_ITEMS, PORTFOLIO_DATA } from '../data/portfolioData';

export interface NavbarProps {
  currentThemeId: string;
  onSelectTheme: (theme: BgTheme) => void;
  onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentThemeId,
  onSelectTheme,
  onOpenCommandPalette,
}) => {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const themeMenuRef = useRef<HTMLDivElement | null>(null);

  // Close theme dropdown when clicking outside or pressing Escape
  useEffect(() => {
    if (!themeMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setThemeMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [themeMenuOpen]);

  // Smooth spring-interpolated scroll progress bar & active section tracking
  useEffect(() => {
    let targetProgress = 0;
    let currentProgress = 0;
    let rafId = 0;

    const updateScrollMetrics = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      targetProgress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      // Determine active section
      const offset = scrollTop + 160;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= offset) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    const animateBar = () => {
      currentProgress += (targetProgress - currentProgress) * 0.16;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${currentProgress.toFixed(4)})`;
      }
      rafId = window.requestAnimationFrame(animateBar);
    };

    updateScrollMetrics();
    window.addEventListener('scroll', updateScrollMetrics, { passive: true });
    rafId = window.requestAnimationFrame(animateBar);

    return () => {
      window.removeEventListener('scroll', updateScrollMetrics);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Telemetry Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-50 h-[3px] bg-sky-500/10"
      >
        <div
          ref={progressBarRef}
          style={{ transform: 'scaleX(0)', transformOrigin: '0% 50%' }}
          className="h-full w-full bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400 shadow-[0_0_12px_rgba(14,165,233,0.75)]"
        />
      </div>

      {/* Floating Glass Navbar */}
      <header className="fixed left-0 right-0 top-3 z-40 px-3 sm:px-6">
        <div
          className={`glass-panel mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-shadow duration-300 ${
            scrolled ? 'shadow-lg shadow-sky-900/10' : ''
          }`}
        >
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-500/15 font-mono-tech text-xs font-bold text-sky-400">
              SB
            </span>
            <div className="leading-tight">
              <div className="font-mono-tech text-xs font-bold tracking-wider text-white">
                SACHIN.NOC
              </div>
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>AZ-104 // ONLINE</span>
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                    isActive ? 'text-sky-400' : 'text-slate-300 hover:text-sky-400'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-1 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-300 ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Desktop Action Buttons: Command Palette, Background Theme Switcher & Resume */}
          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              title="Open Quick Command Palette (Ctrl+K)"
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/25 bg-slate-900/75 px-2.5 py-2 font-mono-tech text-xs font-medium text-slate-300 transition hover:border-sky-400/55 hover:text-sky-300"
            >
              <Command className="h-3.5 w-3.5 text-sky-400" />
              <span className="hidden lg:inline">Quick</span>
              <kbd className="rounded border border-slate-600/60 bg-slate-800/80 px-1.5 py-0.5 text-[10px]">
                ⌘K
              </kbd>
            </button>

            <div ref={themeMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setThemeMenuOpen((prev) => !prev)}
                aria-expanded={themeMenuOpen}
                aria-label="Change background color"
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/25 bg-slate-900/75 px-3 py-2 font-mono-tech text-xs font-medium text-slate-200 transition hover:border-sky-400/55 hover:text-sky-300"
              >
                <Palette className="h-3.5 w-3.5 text-sky-400" />
                <span>Theme</span>
              </button>

              {themeMenuOpen && (
                <div className="animate-noc-log-in glass-panel absolute right-0 mt-2 w-56 rounded-2xl border border-sky-400/25 p-2 shadow-2xl">
                  <div className="px-2.5 py-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    NOC Backdrop Palette
                  </div>
                  <div className="space-y-1">
                    {BG_THEMES.map((t) => {
                      const active = t.id === currentThemeId;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            onSelectTheme(t);
                            setThemeMenuOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition ${
                            active
                              ? 'bg-sky-500/15 font-semibold text-sky-400'
                              : 'text-slate-300 hover:bg-sky-500/10'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span
                              style={{ backgroundColor: t.swatch }}
                              className="h-4 w-4 rounded-full border border-slate-400/50 shadow-inner"
                            />
                            <span>{t.name}</span>
                          </span>
                          <span className="font-mono-tech text-[10px] uppercase text-slate-400">
                            {t.mode}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <a
              href={PORTFOLIO_DATA.identity.resumeUrl}
              download
              className="cta-primary-btn inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-3.5 py-2 text-xs font-bold text-slate-950 shadow-md shadow-sky-500/20 transition hover:brightness-110"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-slate-900/70 text-sky-400"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-slate-900/70 text-slate-200"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Out Drawer */}
        {mobileOpen && (
          <div className="animate-noc-log-in glass-panel mx-auto mt-2 max-w-6xl rounded-2xl p-4 md:hidden">
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                      isActive ? 'bg-sky-500/15 text-sky-400' : 'text-slate-200 hover:bg-sky-500/10'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="h-4 w-4 opacity-60" />
                  </button>
                );
              })}
            </div>

            <div className="mt-4 border-t border-slate-800/80 pt-3">
              <div className="mb-2 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Background Theme
              </div>
              <div className="flex flex-wrap gap-2">
                {BG_THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onSelectTheme(t)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono-tech text-[11px] ${
                      t.id === currentThemeId
                        ? 'border-sky-400 bg-sky-500/15 text-sky-400'
                        : 'border-slate-700/60 text-slate-300'
                    }`}
                  >
                    <span
                      style={{ backgroundColor: t.swatch }}
                      className="h-3 w-3 rounded-full border border-slate-400/50"
                    />
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            <a
              href={PORTFOLIO_DATA.identity.resumeUrl}
              download
              className="cta-primary-btn mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-4 py-3 text-sm font-bold text-slate-950"
            >
              <Download className="h-4 w-4" />
              Download Resume PDF
            </a>
          </div>
        )}
      </header>
    </>
  );
};
