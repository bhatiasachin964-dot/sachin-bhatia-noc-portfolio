import React, { useState, useMemo } from 'react';
import {
  Cloud,
  Layers,
  Monitor,
  Network,
  Shield,
  Terminal,
} from 'lucide-react';
import type { SkillCategory } from '../types/index';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

export const SKILL_FILTERS: Array<{
  id: 'All' | 'Cloud' | 'Networking' | 'Linux' | 'ITSM' | 'Security';
  label: string;
}> = [
  { id: 'All', label: 'All' },
  { id: 'Cloud', label: 'Cloud' },
  { id: 'Networking', label: 'Networking' },
  { id: 'Linux', label: 'Linux' },
  { id: 'ITSM', label: 'ITSM & Remote' },
  { id: 'Security', label: 'Security' },
];

export const SkillCategoryIcon: React.FC<{ name: SkillCategory['iconName']; color: string }> = ({
  name,
  color,
}) => {
  const props = { className: 'h-5 w-5', style: { color } };
  switch (name) {
    case 'cloud':
      return <Cloud {...props} />;
    case 'network':
      return <Network {...props} />;
    case 'terminal':
      return <Terminal {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'monitor':
      return <Monitor {...props} />;
    case 'shield':
      return <Shield {...props} />;
  }
};

export const SkillsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<
    'All' | 'Cloud' | 'Networking' | 'Linux' | 'ITSM' | 'Security'
  >('All');

  const filteredCategories = useMemo(() => {
    if (activeFilter === 'All') return PORTFOLIO_DATA.skillCategories;
    if (activeFilter === 'ITSM') {
      return PORTFOLIO_DATA.skillCategories.filter(
        (cat) => cat.filterKey === 'ITSM' || cat.filterKey === 'Remote'
      );
    }
    return PORTFOLIO_DATA.skillCategories.filter((cat) => cat.filterKey === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24"
    >
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-sky-400">
            01 // TECHNICAL ARCHITECTURE
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Core Skills &amp; NOC Stack
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-400">
            Filter across Cloud Administration, Networking, Linux CLI, ITSM &amp; Remote Support,
            and Cyber Security disciplines.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skill categories"
          className="flex flex-wrap gap-1.5 rounded-2xl border border-sky-400/15 bg-slate-900/75 p-1.5 backdrop-blur-md"
        >
          {SKILL_FILTERS.map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative rounded-xl px-3.5 py-2 font-mono-tech text-xs font-medium transition-all duration-200 ${
                  isSelected
                    ? 'bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 shadow-[0_0_15px_rgba(56,189,248,0.45)]'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 6-Card Bento Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
        {filteredCategories.map((cat) => (
          <div
            key={`${activeFilter}-${cat.id}`}
            className={`animate-noc-fade-up ${
              activeFilter === 'All'
                ? cat.spanClass
                : filteredCategories.length === 1
                ? 'md:col-span-2 lg:col-span-6'
                : 'md:col-span-1 lg:col-span-3'
            }`}
          >
            <SpotlightCard spotlightColor={`${cat.accent}28`}>
              <div className="flex h-full flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl border bg-slate-900/90"
                      style={{ borderColor: `${cat.accent}45` }}
                    >
                      <SkillCategoryIcon name={cat.iconName} color={cat.accent} />
                    </div>
                    <span className="font-mono-tech rounded-md border border-slate-700/80 bg-slate-900/80 px-2 py-0.5 text-[10px] text-slate-400">
                      {cat.skills.length} MODULES
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white">{cat.title}</h3>
                  <p className="mt-1 text-xs text-slate-400">{cat.subtitle}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono-tech rounded-lg border border-sky-400/15 bg-slate-900/85 px-2.5 py-1 text-xs text-slate-200 transition hover:border-sky-400/45 hover:text-sky-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </div>
        ))}
      </div>
    </section>
  );
};
