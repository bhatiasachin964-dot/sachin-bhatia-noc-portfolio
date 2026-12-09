import React from 'react';
import {
  Award,
  GraduationCap,
  Monitor,
  Shield,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useRevealInView } from '../hooks/useRevealInView';
import { SpotlightCard } from './SpotlightCard';

export const AnimatedCgpaRing: React.FC<{ value: number; max: number }> = ({ value, max }) => {
  const { ref, inView } = useRevealInView(0.4);

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const ratio = value / max;
  const targetOffset = circumference * (1 - ratio);

  return (
    <div ref={ref} className="relative flex h-28 w-28 shrink-0 items-center justify-center">
      <svg className="h-28 w-28 -rotate-90" viewBox="0 0 108 108">
        <circle
          cx="54"
          cy="54"
          r={radius}
          fill="none"
          stroke="rgba(56, 189, 248, 0.16)"
          strokeWidth="8"
        />
        <circle
          cx="54"
          cy="54"
          r={radius}
          fill="none"
          stroke="url(#cgpaGradient)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={inView ? targetOffset : circumference}
          style={{ transition: 'stroke-dashoffset 1.35s cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
        <defs>
          <linearGradient id="cgpaGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono-tech text-xl font-extrabold text-white">{value}</span>
        <span className="font-mono-tech text-[10px] text-slate-400">/ {max} CGPA</span>
      </div>
    </div>
  );
};

export const CredentialsSection: React.FC = () => {
  const primaryCert = PORTFOLIO_DATA.certifications.find((c) => c.featured)!;
  const secondaryCerts = PORTFOLIO_DATA.certifications.filter((c) => !c.featured);
  const { ref, inView } = useRevealInView(0.15);

  return (
    <section
      id="credentials"
      ref={ref}
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24"
    >
      <div className="mb-10">
        <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-sky-400">
          04 // VERIFIED CREDENTIALS
        </span>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Certifications &amp; Academic Foundation
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Featured Primary AZ-104 Card with Rotating Border Beam */}
        <div
          className={`transition-all duration-500 lg:col-span-7 ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
          <SpotlightCard borderBeam spotlightColor="rgba(14, 165, 233, 0.24)">
            <div className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-500/15 px-3 py-1 text-[11px] font-bold text-sky-300">
                    <Award className="h-3.5 w-3.5" />
                    {primaryCert.badgeText}
                  </span>
                  <span className="font-mono-tech rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-300">
                    VERIFIED • {primaryCert.code}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
                  {primaryCert.title}
                </h3>
                <p className="mt-1 font-mono-tech text-xs text-sky-400">
                  Issued by {primaryCert.issuer}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {primaryCert.description}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-800/90 pt-5 sm:grid-cols-4">
                {['Azure VNet & DNS', 'IAM & RBAC', 'Azure Monitor', 'Compute & Storage'].map(
                  (domain) => (
                    <div
                      key={domain}
                      className="rounded-lg border border-sky-400/15 bg-slate-900/75 px-2.5 py-2 text-center font-mono-tech text-[11px] text-slate-300"
                    >
                      {domain}
                    </div>
                  )
                )}
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Right Column: Education Card with Animated SVG CGPA Ring */}
        <div
          style={{ transitionDelay: '100ms' }}
          className={`transition-all duration-500 lg:col-span-5 ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
          <SpotlightCard spotlightColor="rgba(16, 185, 129, 0.20)">
            <div className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                    <GraduationCap className="h-3.5 w-3.5" />
                    EDUCATION
                  </span>
                  <span className="font-mono-tech text-xs text-slate-400">
                    {PORTFOLIO_DATA.education.period}
                  </span>
                </div>

                <h3 className="text-lg font-bold leading-snug text-white sm:text-xl">
                  {PORTFOLIO_DATA.education.degree}
                </h3>
                <p className="mt-1.5 text-sm text-sky-300">
                  {PORTFOLIO_DATA.education.institution}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-slate-800/90 bg-slate-950/75 p-4">
                <div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                    Academic Score
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-200">
                    Cyber Security Specialization
                  </div>
                  <div className="font-mono-tech mt-0.5 text-xs text-emerald-400">
                    Completed {PORTFOLIO_DATA.education.period}
                  </div>
                </div>

                <AnimatedCgpaRing
                  value={PORTFOLIO_DATA.education.cgpa}
                  max={PORTFOLIO_DATA.education.cgpaMax}
                />
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Secondary Security Certifications */}
        {secondaryCerts.map((cert, idx) => (
          <div
            key={cert.id}
            style={{ transitionDelay: `${160 + idx * 80}ms` }}
            className={`transition-all duration-500 lg:col-span-6 ${
              inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <SpotlightCard>
              <div className="flex h-full items-start gap-4 p-5 sm:p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono-tech text-[10px] font-semibold tracking-wider text-sky-400">
                    {cert.badgeText} • {cert.issuer}
                  </div>
                  <h4 className="mt-1 text-base font-bold text-white sm:text-lg">{cert.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {cert.description}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </div>
        ))}
      </div>
    </section>
  );
};
