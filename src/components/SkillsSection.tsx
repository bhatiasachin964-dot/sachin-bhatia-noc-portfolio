import React, { useState, useMemo } from 'react';
import {
  Cloud,
  Layers,
  Monitor,
  Network,
  Search,
  Shield,
  Terminal,
  X,
} from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';
import { PORTFOLIO_DATA, SKILL_FILTERS, SkillCategory } from '../data/portfolioData';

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
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredCategories = useMemo(() => {
    const byTab =
      activeFilter === 'All'
        ? PORTFOLIO_DATA.skillCategories
        : activeFilter === 'ITSM'
        ? PORTFOLIO_DATA.skillCategories.filter(
            (cat) => cat.filterKey === 'ITSM' || cat.filterKey === 'Remote'
          )
        : PORTFOLIO_DATA.skillCategories.filter((cat) => cat.filterKey === activeFilter);

    const q = searchQuery.trim().toLowerCase();
    if (!q) return byTab;

    return byTab
      .map((cat) => {
        const titleMatch =
          cat.title.toLowerCase().includes(q) || cat.subtitle.toLowerCase().includes(q);
        const matchedSkills = cat.skills.filter((s) => s.toLowerCase().includes(q));
        if (titleMatch) return cat;
        if (matchedSkills.length > 0) return { ...cat, skills: matchedSkills };
        return null;
      })
      .filter((item): item is SkillCategory => item !== null);
  }, [activeFilter, searchQuery]);

  const totalVisibleSkills = useMemo(
    () => filteredCategories.reduce((acc, cat) => acc + cat.skills.length, 0),
    [filteredCategories]
  );

  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24"
    >
      <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-sky-400">
            01 // TECHNICAL ARCHITECTURE
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Core Skills &amp; NOC Stack
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-400">
            Filter or search across Cloud Administration, Networking, Linux CLI, ITSM &amp; Remote
            Support, and Cyber Security disciplines.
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
                    ? 'cta-primary-btn bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 shadow-[0_0_15px_rgba(56,189,248,0.45)]'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Instant Skill Search Bar */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search skill (e.g., Azure, DNS, Bash, Jira)..."
            aria-label="Search technical skills"
            className="w-full rounded-xl border border-sky-400/20 bg-slate-950/80 py-2.5 pl-10 pr-9 font-mono-tech text-xs text-white placeholder-slate-400 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear skill search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-sky-400"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <div className="font-mono-tech text-xs text-slate-400">
          Showing <span className="font-bold text-sky-400">{totalVisibleSkills}</span> verified
          capabilities across{' '}
          <span className="font-bold text-sky-400">{filteredCategories.length}</span> domains
        </div>
      </div>

      {/* 6-Card Bento Grid */}
      {filteredCategories.length === 0 ? (
        <div className="glass-panel flex flex-col items-center justify-center rounded-2xl p-10 text-center">
          <Search className="h-7 w-7 text-sky-400 opacity-80" />
          <p className="mt-3 font-mono-tech text-sm font-semibold text-white">
            No matching skill modules for &ldquo;{searchQuery}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveFilter('All');
            }}
            className="mt-4 rounded-xl border border-sky-400/35 bg-sky-500/15 px-4 py-2 font-mono-tech text-xs font-semibold text-sky-300 transition hover:bg-sky-500/25"
          >
            Reset Skill Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {filteredCategories.map((cat) => (
            <div
              key={`${activeFilter}-${cat.id}`}
              className={`animate-noc-fade-up ${
                activeFilter === 'All' && !searchQuery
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
                        className="font-mono-tech rounded-lg border border-sky-400/15 bg-slate-900/85 px-2.5 py-1 text-xs text-slate-200 transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-sky-300"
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
      )}
    </section>
  );
};
