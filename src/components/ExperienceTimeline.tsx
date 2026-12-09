import React, { useEffect, useRef } from 'react';
import {
  Activity,
  Briefcase,
  ChevronRight,
  MapPin,
} from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let targetScale = 0;
    let currentScale = 0;
    let rafId = 0;

    const calcProgress = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const start = viewH * 0.78;
      const total = rect.height + viewH * 0.18;
      const progressed = start - rect.top;
      targetScale = total > 0 ? Math.min(1, Math.max(0, progressed / total)) : 0;
    };

    const tick = () => {
      currentScale += (targetScale - currentScale) * 0.14;
      if (lineRef.current) {
        lineRef.current.style.transform = `scaleY(${currentScale.toFixed(4)})`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    calcProgress();
    window.addEventListener('scroll', calcProgress, { passive: true });
    window.addEventListener('resize', calcProgress);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', calcProgress);
      window.removeEventListener('resize', calcProgress);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="experience"
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24"
    >
      <div className="mb-12">
        <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-sky-400">
          02 // OPERATIONAL TRACK RECORD
        </span>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Work Experience
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Live-broadcast L1 NOC monitoring, network incident triage, remote enterprise support, and
          cyber security internships.
        </p>
      </div>

      <div ref={containerRef} className="relative pl-7 sm:pl-12">
        {/* Static Track Rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-[11px] top-2 w-[2px] bg-slate-700/40 sm:left-[19px]"
        />
        {/* Scroll-Drawn Glowing Signal Line */}
        <div
          ref={lineRef}
          aria-hidden="true"
          style={{ transform: 'scaleY(0)', transformOrigin: '50% 0%' }}
          className="absolute bottom-2 left-[11px] top-2 w-[2px] bg-gradient-to-b from-sky-400 via-cyan-400 to-emerald-400 shadow-[0_0_12px_rgba(14,165,233,0.75)] sm:left-[19px]"
        />

        <div className="space-y-8">
          {PORTFOLIO_DATA.experience.map((exp) => (
            <div key={exp.id} className="relative">
              {/* Pulsing Radar Node */}
              <div
                aria-hidden="true"
                className="absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center sm:-left-[37px]"
              >
                {exp.status === 'ACTIVE' && (
                  <span className="absolute inline-flex h-5 w-5 animate-ping rounded-full bg-emerald-400/50" />
                )}
                <span
                  className={`relative h-3.5 w-3.5 rounded-full border-2 ${
                    exp.status === 'ACTIVE'
                      ? 'border-emerald-300 bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.85)]'
                      : 'border-sky-300 bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.65)]'
                  }`}
                />
              </div>

              <SpotlightCard>
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`font-mono-tech inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[10px] font-bold tracking-wider ${
                            exp.status === 'ACTIVE'
                              ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-400'
                              : 'border-sky-400/30 bg-sky-500/10 text-sky-400'
                          }`}
                        >
                          <Briefcase className="h-3 w-3" />
                          {exp.tag}
                        </span>
                        <span className="font-mono-tech text-xs text-slate-400">{exp.period}</span>
                      </div>

                      <h3 className="mt-2.5 text-xl font-bold text-white">{exp.role}</h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-sm font-medium text-sky-400">
                        <span>{exp.company}</span>
                        <span className="text-slate-500">•</span>
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {exp.status === 'ACTIVE' && (
                      <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-400">
                        <Activity className="h-3 w-3 animate-pulse" />
                        CURRENT ROLE
                      </span>
                    )}
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {exp.highlights.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                      >
                        <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-sky-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Operational Stack Chips */}
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-4">
                    <span className="font-mono-tech mr-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Stack:
                    </span>
                    {exp.tools.map((tool) => (
                      <span
                        key={tool}
                        className="font-mono-tech rounded-md border border-sky-400/20 bg-sky-500/[0.07] px-2 py-0.5 text-[11px] text-sky-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
