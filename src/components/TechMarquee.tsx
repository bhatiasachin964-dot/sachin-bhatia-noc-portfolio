import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const TechMarquee: React.FC = () => {
  const row1 = [...PORTFOLIO_DATA.marqueeRow1, ...PORTFOLIO_DATA.marqueeRow1];
  const row2 = [...PORTFOLIO_DATA.marqueeRow2, ...PORTFOLIO_DATA.marqueeRow2];

  return (
    <section
      aria-label="Core Technology Stack"
      className="marquee-track relative z-10 overflow-hidden border-y border-sky-400/15 bg-slate-900/70 py-5 backdrop-blur-sm"
    >
      <div className="space-y-3">
        <div className="animate-marquee-left gap-3">
          {row1.map((tool, idx) => (
            <span
              key={`r1-${idx}`}
              className="font-mono-tech mx-1.5 inline-flex items-center gap-2 rounded-xl border border-sky-400/20 bg-slate-950/80 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-400/60 hover:text-sky-400"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              {tool}
            </span>
          ))}
        </div>

        <div className="animate-marquee-right gap-3">
          {row2.map((tool, idx) => (
            <span
              key={`r2-${idx}`}
              className="font-mono-tech mx-1.5 inline-flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-slate-950/80 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-emerald-400/60 hover:text-emerald-400"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
