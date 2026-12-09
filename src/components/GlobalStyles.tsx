import React from 'react';
import type { BgTheme } from '../types/index';

export const GlobalStyles: React.FC<{ theme: BgTheme }> = ({ theme }) => {
  const isLight = theme.mode === 'light';
  return (
    <style>{`
    @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

    :root {
      color-scheme: ${isLight ? 'light' : 'dark'};
      --bg-main: ${theme.bg};
      --panel-bg: ${theme.panel};
      --bg-obsidian: ${theme.bg};
      --panel-glass: ${isLight ? 'rgba(255, 255, 255, 0.84)' : 'rgba(15, 23, 42, 0.70)'};
      --border-telemetry: ${isLight ? 'rgba(14, 165, 233, 0.24)' : 'rgba(56, 189, 248, 0.16)'};
      --azure-cyan: #0EA5E9;
      --telemetry-sky: #38BDF8;
      --emerald-ops: #10B981;
      --amber-warn: #F59E0B;
      --crimson-threat: #EF4444;
    }

    html {
      scroll-behavior: smooth;
      background-color: var(--bg-main);
      color: ${isLight ? '#0F172A' : '#F8FAFC'};
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      transition: background-color 0.4s ease, color 0.3s ease;
    }

    body {
      background-color: var(--bg-main);
      margin: 0;
      padding: 0;
      overflow-x: clip;
      -webkit-font-smoothing: antialiased;
      transition: background-color 0.4s ease;
    }

    .font-mono-tech {
      font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
    }

    .font-sans-display {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    .glass-panel {
      background: ${isLight ? 'rgba(255, 255, 255, 0.86)' : 'rgba(15, 23, 42, 0.70)'};
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid ${isLight ? 'rgba(14, 165, 233, 0.22)' : 'rgba(56, 189, 248, 0.16)'};
      ${isLight ? 'box-shadow: 0 10px 30px -10px rgba(15, 23, 42, 0.08);' : ''}
    }

    .hero-name-gradient {
      background-image: ${
        isLight
          ? 'linear-gradient(to right, #0F172A, #0369A1, #0EA5E9)'
          : 'linear-gradient(to right, #FFFFFF, #E0F2FE, #38BDF8)'
      };
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    /* Light-Mode Adaptive Contrast Overrides (excludes .keep-dark SSH terminal) */
    [data-theme="light"] :is(.text-white, .text-slate-100):not(.keep-dark):not(.keep-dark *) {
      color: #0F172A !important;
    }
    [data-theme="light"] :is(.text-slate-200):not(.keep-dark):not(.keep-dark *) {
      color: #1E293B !important;
    }
    [data-theme="light"] :is(.text-slate-300):not(.keep-dark):not(.keep-dark *) {
      color: #334155 !important;
    }
    [data-theme="light"] :is(.text-slate-400):not(.keep-dark):not(.keep-dark *) {
      color: #475569 !important;
    }
    [data-theme="light"] :is(.text-slate-500):not(.keep-dark):not(.keep-dark *) {
      color: #64748B !important;
    }
    [data-theme="light"] :is(.text-sky-300):not(.keep-dark):not(.keep-dark *) {
      color: #0369A1 !important;
    }
    [data-theme="light"] :is(.text-sky-400):not(.keep-dark):not(.keep-dark *) {
      color: #0284C7 !important;
    }
    [data-theme="light"] :is(.text-cyan-300):not(.keep-dark):not(.keep-dark *) {
      color: #0E7490 !important;
    }
    [data-theme="light"] :is(.text-emerald-300):not(.keep-dark):not(.keep-dark *) {
      color: #047857 !important;
    }
    [data-theme="light"] :is(.text-emerald-400):not(.keep-dark):not(.keep-dark *) {
      color: #059669 !important;
    }
    [data-theme="light"] :is(.text-amber-300):not(.keep-dark):not(.keep-dark *) {
      color: #B45309 !important;
    }
    [data-theme="light"] :is(.text-red-300, .text-red-400):not(.keep-dark):not(.keep-dark *) {
      color: #DC2626 !important;
    }

    /* Light-Mode Surfaces & Cards */
    [data-theme="light"] :is(
      .bg-slate-950\\/90,
      .bg-slate-950\\/95,
      .bg-slate-950\\/80,
      .bg-slate-950\\/75,
      .bg-slate-950\\/50,
      .bg-slate-950\\/40,
      .bg-slate-950
    ):not(.keep-dark):not(.keep-dark *) {
      background-color: rgba(255, 255, 255, 0.88) !important;
    }
    [data-theme="light"] :is(
      .bg-slate-900\\/90,
      .bg-slate-900\\/85,
      .bg-slate-900\\/80,
      .bg-slate-900\\/75,
      .bg-slate-900\\/70,
      .bg-slate-900\\/60,
      .bg-slate-900
    ):not(.keep-dark):not(.keep-dark *) {
      background-color: rgba(241, 245, 249, 0.92) !important;
    }
    [data-theme="light"] :is(.bg-\\[\\#0B1120\\]\\/90, .bg-\\[\\#0B1120\\]\\/95):not(.keep-dark):not(.keep-dark *) {
      background-color: rgba(255, 255, 255, 0.96) !important;
    }
    [data-theme="light"] :is(.bg-slate-800\\/90, .bg-slate-800\\/80, .bg-slate-800):not(.keep-dark):not(.keep-dark *) {
      background-color: #E2E8F0 !important;
    }

    /* Light-Mode Borders & Elevation */
    [data-theme="light"] :is(
      .border-slate-800,
      .border-slate-800\\/90,
      .border-slate-700,
      .border-slate-700\\/80
    ):not(.keep-dark):not(.keep-dark *) {
      border-color: rgba(148, 163, 184, 0.38) !important;
    }
    [data-theme="light"] :is(
      .border-sky-400\\/15,
      .border-sky-400\\/20,
      .border-sky-400\\/25
    ):not(.keep-dark):not(.keep-dark *) {
      border-color: rgba(14, 165, 233, 0.24) !important;
    }
    [data-theme="light"] .shadow-2xl:not(.keep-dark) {
      box-shadow: 0 18px 40px -15px rgba(15, 23, 42, 0.10) !important;
    }
    [data-theme="light"] input::placeholder,
    [data-theme="light"] textarea::placeholder {
      color: #64748B !important;
    }

    /* NOC Scrollbar */
    ::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    ::-webkit-scrollbar-track {
      background: var(--bg-main);
    }
    ::-webkit-scrollbar-thumb {
      background: ${isLight ? 'rgba(2, 132, 199, 0.30)' : 'rgba(56, 189, 248, 0.28)'};
      border-radius: 9999px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: rgba(14, 165, 233, 0.65);
    }

    /* Rotating Border Beam Animation */
    @keyframes noc-beam-spin {
      0% {
        transform: translate(-50%, -50%) rotate(0deg);
      }
      100% {
        transform: translate(-50%, -50%) rotate(360deg);
      }
    }

    .beam-spinner {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 220%;
      height: 220%;
      background: conic-gradient(
        from 0deg,
        transparent 0deg,
        transparent 250deg,
        rgba(14, 165, 233, 0.20) 280deg,
        #0EA5E9 315deg,
        #10B981 340deg,
        transparent 360deg
      );
      animation: noc-beam-spin 5.5s linear infinite;
      pointer-events: none;
    }

    /* Dual-Row Infinite Marquee */
    @keyframes marquee-scroll-left {
      0% {
        transform: translateX(0%);
      }
      100% {
        transform: translateX(-50%);
      }
    }

    @keyframes marquee-scroll-right {
      0% {
        transform: translateX(-50%);
      }
      100% {
        transform: translateX(0%);
      }
    }

    .marquee-track-left {
      display: flex;
      width: max-content;
      animation: marquee-scroll-left 34s linear infinite;
    }

    .marquee-track-right {
      display: flex;
      width: max-content;
      animation: marquee-scroll-right 38s linear infinite;
    }

    .marquee-group:hover .marquee-track-left,
    .marquee-group:hover .marquee-track-right {
      animation-play-state: paused;
    }

    /* Subtle NOC Coordinate Grid */
    .noc-grid-bg {
      background-image:
        linear-gradient(to right, ${isLight ? 'rgba(2, 132, 199, 0.065)' : 'rgba(56, 189, 248, 0.04)'} 1px, transparent 1px),
        linear-gradient(to bottom, ${isLight ? 'rgba(2, 132, 199, 0.065)' : 'rgba(56, 189, 248, 0.04)'} 1px, transparent 1px);
      background-size: 48px 48px;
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

    @keyframes noc-log-in {
      from {
        opacity: 0;
        transform: translateY(6px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes noc-cursor-blink {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0;
      }
    }

    .animate-noc-fade-up {
      animation: noc-fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .animate-noc-log-in {
      animation: noc-log-in 0.24s ease-out both;
    }

    .animate-noc-blink {
      animation: noc-cursor-blink 0.85s step-end infinite;
    }

    @media (prefers-reduced-motion: reduce) {
      .beam-spinner,
      .marquee-track-left,
      .marquee-track-right,
      .animate-noc-fade-up,
      .animate-noc-log-in,
      .animate-noc-blink {
        animation: none !important;
      }
    }
  `}</style>
  );
};
