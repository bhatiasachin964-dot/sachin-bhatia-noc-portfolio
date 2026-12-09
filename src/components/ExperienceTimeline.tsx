import React, { useEffect, useRef } from 'react';
import {
  Briefcase,
  ChevronRight,
  Cloud,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useRevealInView } from '../hooks/useRevealInView';
import { SpotlightCard } from './SpotlightCard';

export const ExperienceTimeline: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const reveal = useRevealInView(0.12);

  useEffect(() => {
    let current = 0;
    let target = 0;
    let rafId = 0;

    const tick = () => {
      current += (target - current) * 0.14;
      if (lineRef.current) {
        lineRef.current.style.transform = `scaleY(${current.toFixed(4)})`;
      }
      if (Math.abs(target - current) > 0.001) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onScroll = () => {
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.75;
      target = Math.min(1, Math.max(0, (triggerY - rect.top) / Math.max(1, rect.height)));
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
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
    <section
      id="experience"
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24"
    >
      <div className="mb-12">
        <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-sky-400">
          02 // OPERATIONAL LOG
        </span>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Work Experience &amp; Incident Ops
        </h2>
        <p className="mt-2 max-w-xl text-sm text-slate-400">
          Live-broadcast L1 Cloud Support, network &amp; protocol diagnostics, vendor management,
          and hands-on cyber security internship engagements.
        </p>
      </div>

      {/* Relative container for scroll-driven vertical signal line */}
      <div
        ref={(node) => {
          timelineRef.current = node;
          reveal.ref.current = node;
        }}
        className="relative pl-8 sm:pl-12"
      >
        {/* Static Track */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-slate-800 sm:left-4"
        />

        {/* Scroll-Drawn Glowing Signal Line */}
        <div
          ref={lineRef}
          aria-hidden="true"
          style={{ transform: 'scaleY(0)', transformOrigin: '50% 0%' }}
          className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-gradient-to-b from-sky-400 via-cyan-300 to-emerald-400 shadow-[0_0_14px_rgba(56,189,248,0.85)] sm:left-4"
        />

        <div className="space-y-8">
          {PORTFOLIO_DATA.experience.map((exp, idx) => (
            <div
              key={exp.id}
              style={{ transitionDelay: `${idx * 100}ms` }}
              className={`relative transition-all duration-500 ease-out ${
                reveal.inView ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
              }`}
            >
              {/* Pulsing Radar Milestone Dot */}
              <div className="absolute -left-[29px] top-6 flex h-5 w-5 items-center justify-center sm:-left-[41px]">
                {exp.status === 'ACTIVE' && (
                  <span className="absolute inline-flex h-5 w-5 animate-ping rounded-full bg-emerald-400 opacity-50" />
                )}
                <span
                  style={{ borderColor: 'var(--bg-main)' }}
                  className={`relative inline-flex h-3.5 w-3.5 rounded-full border-2 ${
                    exp.status === 'ACTIVE'
                      ? 'bg-emerald-400 shadow-[0_0_12px_#10B981]'
                      : 'bg-sky-400 shadow-[0_0_10px_#38BDF8]'
                  }`}
                />
              </div>

              <SpotlightCard
                spotlightColor={
                  exp.status === 'ACTIVE' ? 'rgba(16, 185, 129, 0.16)' : 'rgba(56, 189, 248, 0.16)'
                }
              >
                <div className="p-5 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="mb-1.5 flex flex-wrap items-center gap-2">
                        <span
                          className={`font-mono-tech rounded-md px-2 py-0.5 text-[10px] font-bold tracking-wider ${
                            exp.status === 'ACTIVE'
                              ? 'border border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                              : 'border border-sky-400/25 bg-sky-500/10 text-sky-300'
                          }`}
                        >
                          {exp.tag}
                        </span>
                        <span className="font-mono-tech text-xs text-slate-400">{exp.period}</span>
                      </div>

                      <h3 className="text-lg font-bold text-white sm:text-xl">{exp.role}</h3>
                      <div className="mt-1 flex items-center gap-2 text-sm font-medium text-sky-300">
                        <Briefcase className="h-4 w-4 text-sky-400" />
                        <span>
                          {exp.company}, {exp.location}
                        </span>
                      </div>
                    </div>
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
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
