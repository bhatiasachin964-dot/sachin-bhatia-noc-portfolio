import React from 'react';
import {
  Award,
  CheckCircle2,
  Cloud,
  GraduationCap,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useInViewOnce } from '../hooks/useInViewOnce';

export const CredentialsSection: React.FC = () => {
  const [ringRef, ringInView] = useInViewOnce(0.3);
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const ratio = PORTFOLIO_DATA.education.cgpa / PORTFOLIO_DATA.education.cgpaMax;
  const dashOffset = ringInView ? circumference * (1 - ratio) : circumference;

  const primaryCert = PORTFOLIO_DATA.certifications[0];
  const secondaryCerts = PORTFOLIO_DATA.certifications.slice(1);

  return (
    <section
      id="credentials"
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24"
    >
      <div className="mb-10">
        <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-sky-400">
          04 // VERIFIED CREDENTIALS &amp; ACADEMICS
        </span>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Certifications &amp; Education
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Certifications Column */}
        <div className="space-y-5 lg:col-span-7">
          {/* Primary AZ-104 Rotating Border-Beam Spotlight Card */}
          <div className="border-beam-wrap shadow-xl shadow-sky-900/10">
            <div aria-hidden="true" className="border-beam-ring" />
            <SpotlightCard className="rounded-[14px] border-0">
              <div className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/40 bg-sky-500/15 text-sky-400">
                      <Cloud className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="font-mono-tech inline-flex items-center gap-1 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                        <CheckCircle2 className="h-3 w-3" />
                        PRIMARY CERTIFICATION
                      </span>
                      <h3 className="mt-1 text-xl font-bold text-white">{primaryCert.title}</h3>
                    </div>
                  </div>

                  <span className="font-mono-tech rounded-lg border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-400">
                    {primaryCert.code}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {primaryCert.description}
                </p>

                <div className="mt-4 flex items-center gap-2 font-mono-tech text-xs text-slate-400">
                  <Award className="h-4 w-4 text-sky-400" />
                  <span>Issued by {primaryCert.issuer}</span>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Secondary Security Certifications */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {secondaryCerts.map((cert) => (
              <SpotlightCard key={cert.id}>
                <div className="flex h-full flex-col justify-between p-5">
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <span className="font-mono-tech rounded-md border border-slate-700/70 bg-slate-900/80 px-2 py-0.5 text-[10px] text-slate-400">
                        {cert.code}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white">{cert.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {cert.description}
                    </p>
                  </div>
                  <div className="mt-4 font-mono-tech text-[11px] font-medium text-sky-400">
                    {cert.issuer}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Right Education & Animated SVG CGPA Ring Column */}
        <div className="lg:col-span-5">
          <SpotlightCard className="h-full">
            <div ref={ringRef} className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/10 text-emerald-400">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <span className="font-mono-tech rounded-md border border-sky-400/25 bg-sky-500/10 px-2.5 py-1 text-xs font-semibold text-sky-400">
                    {PORTFOLIO_DATA.education.period}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold leading-snug text-white">
                  {PORTFOLIO_DATA.education.degree}
                </h3>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-300">
                  <MapPin className="h-4 w-4 text-sky-400" />
                  {PORTFOLIO_DATA.education.institution}
                </p>
              </div>

              {/* Animated SVG CGPA Progress Ring */}
              <div className="my-7 flex flex-col items-center justify-center rounded-2xl border border-sky-400/15 bg-slate-900/75 py-6">
                <div className="relative flex h-36 w-36 items-center justify-center">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
                    <defs>
                      <linearGradient id="cgpaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#0EA5E9" />
                        <stop offset="100%" stopColor="#10B981" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke="rgba(148, 163, 184, 0.22)"
                      strokeWidth="9"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke="url(#cgpaGrad)"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      style={{
                        transition: 'stroke-dashoffset 1200ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-mono-tech text-2xl font-extrabold text-white">
                      {PORTFOLIO_DATA.education.cgpa}
                    </span>
                    <span className="font-mono-tech text-[11px] text-slate-400">
                      / {PORTFOLIO_DATA.education.cgpaMax} CGPA
                    </span>
                  </div>
                </div>
                <span className="font-mono-tech mt-2 text-xs text-emerald-400">
                  B.TECH SPECIALIZATION: CYBER SECURITY
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-slate-800/80 pt-4 font-mono-tech text-xs text-slate-400">
                <span>Degree Status</span>
                <span className="font-semibold text-emerald-400">COMPLETED (2024)</span>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
