import React from 'react';
import {
  Activity,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Footer: React.FC = () => (
  <footer className="relative z-10 border-t border-sky-400/15 bg-slate-950/75 py-8 backdrop-blur-md">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
      <div className="font-mono-tech text-xs text-slate-400">
        <span className="font-bold text-slate-200">{PORTFOLIO_DATA.identity.name}</span> —{' '}
        {PORTFOLIO_DATA.identity.headline}
      </div>
      <div className="font-mono-tech flex items-center gap-2 text-[11px] text-emerald-400">
        <Activity className="h-3.5 w-3.5" />
        <span>ALL TELEMETRY SYSTEMS OPERATIONAL</span>
      </div>
    </div>
  </footer>
);
