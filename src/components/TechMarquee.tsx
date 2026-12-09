import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const TechMarquee: React.FC = () => {
  const rowOne = [...PORTFOLIO_DATA.marqueeRowOne, ...PORTFOLIO_DATA.marqueeRowOne];
  const rowTwo = [...PORTFOLIO_DATA.marqueeRowTwo, ...PORTFOLIO_DATA.marqueeRowTwo];

  return (
    <section
      aria-label="Core Infrastructure Stack"
      className="relative z-10 border-y border-sky-400/15 bg-slate-950/50 py-7 backdrop-blur-md"
    >
      {/* Left/Right Edge Fade Masks */}
      <div
        style={{ background: 'linear-gradient(to right, var(--bg-main), transparent)' }}
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28"
      />
      <div
        style={{ background: 'linear-gradient(to left, var(--bg-main), transparent)' }}
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28"
      />

      <div className="marquee-group space-y-3.5 overflow-hidden">
        {/* Row 1: Leftward Stream */}
        <div className="marquee-track-left gap-3.5">
          {rowOne.map((item, idx) => (
            <div
              key={`r1-${idx}-${item.label}`}
              className="flex shrink-0 items-center gap-2.5 rounded-xl border border-sky-400/15 bg-[#0B1120]/90 px-4 py-2 transition hover:border-sky-400/45"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              <span className="text-xs font-semibold text-slate-200 sm:text-sm">{item.label}</span>
              <span className="font-mono-tech rounded bg-sky-500/10 px-1.5 py-0.5 text-[10px] text-sky-400">
                {item.category}
              </span>
            </div>
          ))}
        </div>

        {/* Row 2: Rightward Stream */}
        <div className="marquee-track-right gap-3.5">
          {rowTwo.map((item, idx) => (
            <div
              key={`r2-${idx}-${item.label}`}
              className="flex shrink-0 items-center gap-2.5 rounded-xl border border-emerald-400/15 bg-[#0B1120]/90 px-4 py-2 transition hover:border-emerald-400/45"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="text-xs font-semibold text-slate-200 sm:text-sm">{item.label}</span>
              <span className="font-mono-tech rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] text-emerald-400">
                {item.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
