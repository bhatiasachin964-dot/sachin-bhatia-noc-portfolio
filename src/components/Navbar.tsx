import React, { useState, useEffect, useRef } from 'react';
import {
  Check,
  ChevronRight,
  Download,
  Menu,
  Palette,
  Radio,
  X,
} from 'lucide-react';
import type { BgTheme } from '../types/index';
import { PORTFOLIO_DATA, NAV_ITEMS, BG_THEMES } from '../data/portfolioData';

export interface NavbarProps {
  currentThemeId: string;
  onSelectTheme: (theme: BgTheme) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentThemeId, onSelectTheme }) => {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let targetProgress = 0;
    let currentProgress = 0;
    let rafId = 0;

    const tick = () => {
      currentProgress += (targetProgress - currentProgress) * 0.16;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${currentProgress.toFixed(4)})`;
      }
      if (Math.abs(targetProgress - currentProgress) > 0.0005) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 24);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      targetProgress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }

      const scrollPos = scrollTop + 180;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Top Pinned Scroll Telemetry Bar */}
      <div
        ref={progressBarRef}
        style={{ transform: 'scaleX(0)', transformOrigin: '0% 50%' }}
        className="fixed left-0 right-0 top-0 z-50 h-[3px] bg-gradient-to-r from-sky-500 via-cyan-300 to-emerald-400 shadow-[0_0_12px_rgba(56,189,248,0.9)]"
      />

      <header
        className={`fixed left-0 right-0 top-0 z-40 px-4 transition-all duration-300 sm:px-6 ${
          scrolled ? 'pt-3' : 'pt-5'
        }`}
      >
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
            scrolled
              ? 'glass-panel shadow-lg shadow-sky-950/40'
              : 'border border-sky-400/10 bg-slate-950/40 backdrop-blur-md'
          }`}
        >
          {/* Brand / Node Identity */}
          <a
            href="#hero"
            onClick={() => setActiveSection('hero')}
            className="group flex items-center gap-2.5"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-500/15 text-sky-400 shadow-[0_0_15px_rgba(14,165,233,0.2)] transition group-hover:border-sky-400/70">
              <Radio className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <div className="font-mono-tech text-xs font-bold tracking-wider text-white sm:text-sm">
                SACHIN<span className="text-sky-400">.NOC</span>
              </div>
              <div className="font-mono-tech flex items-center gap-1.5 text-[10px] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                AZ-104 • L1 CLOUD
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                    isActive ? 'text-sky-300' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 shadow-[0_0_8px_rgba(56,189,248,0.8)] transition-all duration-300 ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop Action Buttons: Background Theme Switcher & Resume */}
          <div className="hidden items-center gap-2.5 md:flex">
            <div className="relative">
              <button
                type="button"
                onClick={() => setThemeMenuOpen((prev) => !prev)}
                aria-label="Change background color"
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/25 bg-slate-900/75 px-3 py-2 font-mono-tech text-xs font-medium text-slate-200 transition hover:border-sky-400/55 hover:text-sky-300"
              >
                <Palette className="h-3.5 w-3.5 text-sky-400" />
                <span>Theme</span>
              </button>

              {themeMenuOpen && (
                <div className="animate-noc-log-in absolute right-0 mt-2 w-52 rounded-2xl border border-sky-400/25 bg-slate-950/95 p-2 shadow-2xl backdrop-blur-xl">
                  <div className="px-2.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-slate-400">
                    Background Palette
                  </div>
                  {BG_THEMES.map((theme) => {
                    const active = theme.id === currentThemeId;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => {
                          onSelectTheme(theme);
                          setThemeMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition ${
                          active
                            ? 'bg-sky-500/15 font-semibold text-sky-300'
                            : 'text-slate-300 hover:bg-slate-800/80'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-slate-400/40"
                            style={{ backgroundColor: theme.swatch }}
                          />
                          {theme.name}
                        </span>
                        {active && <Check className="h-3.5 w-3.5 text-emerald-400" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <a
              href={PORTFOLIO_DATA.identity.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-500/15 px-3.5 py-2 font-mono-tech text-xs font-semibold text-sky-300 transition hover:bg-sky-500/25 hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              Resume.pdf
            </a>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-slate-900/70 text-slate-200 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      <div
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <aside
        className={`fixed bottom-0 right-0 top-0 z-50 flex w-72 flex-col justify-between border-l border-sky-400/20 bg-[#0B1120]/95 p-6 backdrop-blur-xl transition-transform duration-300 ease-out md:hidden ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div>
          <div className="mb-6 flex items-center justify-between border-b border-slate-800 pb-4">
            <span className="font-mono-tech text-xs font-bold tracking-widest text-sky-400">
              NOC // NAVIGATION
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border border-slate-700 p-2 text-slate-300"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => {
                  setActiveSection(item.id);
                  setMobileOpen(false);
                }}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                  activeSection === item.id
                    ? 'border border-sky-400/30 bg-sky-500/15 text-sky-300'
                    : 'text-slate-300 hover:bg-slate-800/70'
                }`}
              >
                <span>{item.label}</span>
                <ChevronRight className="h-4 w-4 opacity-60" />
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-3 border-t border-slate-800 pt-5">
          <div>
            <div className="mb-2 font-mono-tech text-[10px] uppercase tracking-wider text-slate-400">
              Background Color
            </div>
            <div className="flex items-center gap-2">
              {BG_THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  title={theme.name}
                  onClick={() => onSelectTheme(theme)}
                  className={`h-7 w-7 rounded-full border-2 transition ${
                    theme.id === currentThemeId
                      ? 'scale-110 border-sky-400 ring-2 ring-sky-400/40'
                      : 'border-slate-400/40 hover:border-sky-400/60'
                  }`}
                  style={{ backgroundColor: theme.swatch }}
                />
              ))}
            </div>
          </div>

          <a
            href={PORTFOLIO_DATA.identity.resumeUrl}
            download
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 px-4 py-3 font-mono-tech text-xs font-bold text-slate-950"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>
          <p className="font-mono-tech text-center text-[11px] text-slate-400">
            {PORTFOLIO_DATA.identity.location}
          </p>
        </div>
      </aside>
    </>
  );
};
