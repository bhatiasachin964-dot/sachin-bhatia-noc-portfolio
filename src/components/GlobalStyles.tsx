import React from 'react';
import { BgTheme } from '../data/portfolioData';

export const GlobalStyles: React.FC<{ theme: BgTheme }> = ({ theme }) => {
  const isLight = theme.mode === 'light';
  const css = `
    @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

    :root {
      --bg-main: ${theme.bg};
      --panel-bg: ${theme.panel};
      --panel-border: ${theme.border};
    }

    html {
      scroll-behavior: smooth;
      background-color: var(--bg-main);
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    body {
      margin: 0;
      background-color: var(--bg-main);
      color: ${isLight ? '#0F172A' : '#F1F5F9'};
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }

    .font-mono-tech {
      font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
    }

    .glass-panel {
      background: var(--panel-bg);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid var(--panel-border);
      box-shadow: ${
        isLight
          ? '0 10px 30px -12px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.04)'
          : '0 16px 36px -14px rgba(2, 6, 23, 0.55)'
      };
    }

    .noc-grid-bg {
      background-image:
        linear-gradient(to right, ${
          isLight ? 'rgba(2, 132, 199, 0.065)' : 'rgba(56, 189, 248, 0.055)'
        } 1px, transparent 1px),
        linear-gradient(to bottom, ${
          isLight ? 'rgba(2, 132, 199, 0.065)' : 'rgba(56, 189, 248, 0.055)'
        } 1px, transparent 1px);
      background-size: 46px 46px;
    }

    /* Rotating Conic Border-Beam for AZ-104 & LogSentinel */
    @keyframes noc-beam-spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    .border-beam-wrap {
      position: relative;
      padding: 1.5px;
      border-radius: 1rem;
      overflow: hidden;
    }

    .border-beam-ring {
      position: absolute;
      inset: -120%;
      background: conic-gradient(
        from 0deg,
        transparent 0deg 220deg,
        #0EA5E9 265deg,
        #38BDF8 300deg,
        #10B981 335deg,
        transparent 360deg
      );
      animation: noc-beam-spin 5.5s linear infinite;
      pointer-events: none;
    }

    /* Dual-Row Infinite Marquee */
    @keyframes marquee-left {
      0% { transform: translate3d(0, 0, 0); }
      100% { transform: translate3d(-50%, 0, 0); }
    }

    @keyframes marquee-right {
      0% { transform: translate3d(-50%, 0, 0); }
      100% { transform: translate3d(0, 0, 0); }
    }

    .animate-marquee-left {
      display: flex;
      width: max-content;
      animation: marquee-left 32s linear infinite;
    }

    .animate-marquee-right {
      display: flex;
      width: max-content;
      animation: marquee-right 34s linear infinite;
    }

    .marquee-track:hover .animate-marquee-left,
    .marquee-track:hover .animate-marquee-right {
      animation-play-state: paused;
    }

    /* Micro Entrance Animations */
    @keyframes noc-log-in {
      from {
        opacity: 0;
        transform: translateY(-6px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .animate-noc-log-in {
      animation: noc-log-in 0.22s ease-out both;
    }

    @keyframes noc-fade-up {
      from {
        opacity: 0;
        transform: translateY(14px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .animate-noc-fade-up {
      animation: noc-fade-up 0.36s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    @media (prefers-reduced-motion: reduce) {
      .border-beam-ring,
      .animate-marquee-left,
      .animate-marquee-right,
      .animate-noc-log-in,
      .animate-noc-fade-up {
        animation: none !important;
      }
    }

    /* Light-Mode Adaptive Surface & Contrast Overrides (Preserves .keep-dark consoles) */
    [data-theme="light"] {
      color: #0F172A;
    }

    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).text-white {
      color: #0F172A !important;
    }
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).text-slate-100 {
      color: #0F172A !important;
    }
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).text-slate-200 {
      color: #1E293B !important;
    }
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).text-slate-300 {
      color: #334155 !important;
    }
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).text-slate-400 {
      color: #475569 !important;
    }
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).text-sky-300 {
      color: #0369A1 !important;
    }
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).text-sky-400 {
      color: #0284C7 !important;
    }
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).text-emerald-300,
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).text-emerald-400 {
      color: #047857 !important;
    }
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).text-amber-300 {
      color: #B45309 !important;
    }
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).text-red-400 {
      color: #DC2626 !important;
    }

    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).bg-slate-900\\/75,
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).bg-slate-900\\/70,
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).bg-slate-900\\/80,
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).bg-slate-900\\/85,
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).bg-slate-900\\/90,
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).bg-slate-950\\/80,
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).bg-slate-950\\/90,
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).bg-slate-950\\/95 {
      background-color: rgba(241, 245, 249, 0.92) !important;
    }

    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).bg-slate-800\\/80,
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).bg-slate-800\\/90 {
      background-color: rgba(226, 232, 240, 0.95) !important;
    }

    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).border-slate-800,
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).border-slate-800\\/80,
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).border-slate-800\\/90,
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).border-slate-700,
    [data-theme="light"] :not(.keep-dark):not(.keep-dark *).border-slate-700\\/80 {
      border-color: rgba(148, 163, 184, 0.38) !important;
    }

    [data-theme="light"] input,
    [data-theme="light"] textarea {
      color: #0F172A !important;
      background-color: #FFFFFF !important;
    }

    [data-theme="light"] input::placeholder,
    [data-theme="light"] textarea::placeholder {
      color: #64748B !important;
    }

    /* Crisp Light-Mode CTA & Focus Accessibility Polish */
    [data-theme="light"] .cta-primary-btn {
      color: #FFFFFF !important;
      background-image: linear-gradient(135deg, #0284C7 0%, #0EA5E9 100%) !important;
      box-shadow: 0 10px 24px -8px rgba(2, 132, 199, 0.55) !important;
    }
    [data-theme="light"] .cta-primary-btn * {
      color: #FFFFFF !important;
    }

    *:focus-visible {
      outline: 2px solid #0EA5E9;
      outline-offset: 2px;
    }

    /* NOC Scrollbar */
    ::-webkit-scrollbar {
      width: 9px;
      height: 9px;
    }
    ::-webkit-scrollbar-track {
      background: var(--bg-main);
    }
    ::-webkit-scrollbar-thumb {
      background: ${isLight ? 'rgba(2, 132, 199, 0.28)' : 'rgba(56, 189, 248, 0.28)'};
      border-radius: 999px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: ${isLight ? 'rgba(2, 132, 199, 0.52)' : 'rgba(56, 189, 248, 0.55)'};
    }
  `;

  return <style dangerouslySetInnerHTML={{ __html: css }} />;
};
