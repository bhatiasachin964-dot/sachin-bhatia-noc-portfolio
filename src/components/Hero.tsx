import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ArrowUpRight,
  Clock,
  Download,
  Github,
  Linkedin,
  MapPin,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import { MagneticButton } from './MagneticButton';

export const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*@';

export const CountUpStat: React.FC<{
  value: number;
  prefix?: string;
  suffix?: string;
}> = ({ value, prefix = '', suffix = '' }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1100;
    const stepTime = 24;
    const totalSteps = Math.max(1, Math.floor(duration / stepTime));
    const increment = value / totalSteps;

    const interval = window.setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplay(value);
        window.clearInterval(interval);
      } else {
        setDisplay(Math.floor(start));
      }
    }, stepTime);

    return () => window.clearInterval(interval);
  }, [value]);

  return (
    <span>
      {prefix}
      {display}
      {suffix}
    </span>
  );
};

export const LiveGrafanaPanel: React.FC = () => {
  const [points, setPoints] = useState<number[]>([
    13.4, 14.1, 13.8, 15.2, 14.0, 13.6, 14.5, 13.9, 14.8, 13.7, 14.2, 13.9, 14.0, 14.3,
  ]);
  const [clock, setClock] = useState<{ ist: string; utc: string }>({
    ist: '--:--:--',
    utc: '--:--:--',
  });

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const ist = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour12: false,
      });
      const utc = now.toLocaleTimeString('en-GB', {
        timeZone: 'UTC',
        hour12: false,
      });
      setClock({ ist, utc });
    };

    updateClock();
    const clockTimer = window.setInterval(updateClock, 1000);
    const waveTimer = window.setInterval(() => {
      setPoints((prev) => {
        const nextVal = Number((13.1 + Math.random() * 2.2).toFixed(1));
        return [...prev.slice(1), nextVal];
      });
    }, 1150);

    return () => {
      window.clearInterval(clockTimer);
      window.clearInterval(waveTimer);
    };
  }, []);

  const latestLatency = points[points.length - 1] ?? 14.0;

  // Build SVG polyline path for live telemetry waveform
  const { linePath, areaPath } = useMemo(() => {
    const w = 360;
    const h = 92;
    const min = 11.5;
    const max = 16.5;
    const stepX = w / (points.length - 1);

    const coords = points.map((val, idx) => {
      const x = idx * stepX;
      const norm = (val - min) / (max - min);
      const y = h - norm * (h - 18) - 9;
      return { x, y };
    });

    const dLine = coords
      .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(' ');
    const dArea = `${dLine} L ${w} ${h} L 0 ${h} Z`;
    return { linePath: dLine, areaPath: dArea };
  }, [points]);

  return (
    <SpotlightCard className="shadow-2xl shadow-sky-950/40" spotlightColor="rgba(14, 165, 233, 0.22)">
      <div className="p-5 sm:p-6">
        {/* Panel Top Bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono-tech text-xs font-semibold tracking-wide text-slate-200">
              GRAFANA // PROMETHEUS TELEMETRY
            </span>
          </div>
          <div className="font-mono-tech flex items-center gap-2 rounded-md border border-sky-400/20 bg-slate-900/90 px-2.5 py-1 text-[11px] text-sky-300">
            <Clock className="h-3 w-3 text-sky-400" />
            <span>IST {clock.ist}</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">UTC {clock.utc}</span>
          </div>
        </div>

        {/* Key Telemetry KPIs */}
        <div className="mb-4 grid grid-cols-3 gap-2.5">
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] p-3">
            <div className="font-mono-tech text-[10px] uppercase tracking-wider text-emerald-400/80">
              Platform SLA
            </div>
            <div className="font-mono-tech mt-1 text-base font-bold text-emerald-300 sm:text-lg">
              99.98%
            </div>
            <div className="font-mono-tech text-[10px] text-slate-400">Uptime Feed</div>
          </div>

          <div className="rounded-xl border border-sky-400/20 bg-sky-500/[0.07] p-3">
            <div className="font-mono-tech text-[10px] uppercase tracking-wider text-sky-400/90">
              Edge Latency
            </div>
            <div className="font-mono-tech mt-1 text-base font-bold text-sky-300 sm:text-lg">
              {latestLatency.toFixed(0)}ms
            </div>
            <div className="font-mono-tech text-[10px] text-slate-400">RTT Nominal</div>
          </div>

          <div className="rounded-xl border border-amber-400/20 bg-amber-500/[0.06] p-3">
            <div className="font-mono-tech text-[10px] uppercase tracking-wider text-amber-300/90">
              Broadcast Node
            </div>
            <div className="font-mono-tech mt-1 text-base font-bold text-slate-100 sm:text-lg">
              L1 NOC
            </div>
            <div className="font-mono-tech text-[10px] text-emerald-400">0 P1 Alerts</div>
          </div>
        </div>

        {/* Live SVG Latency Waveform */}
        <div className="relative overflow-hidden rounded-xl border border-slate-800/90 bg-slate-950/90 p-3">
          <div className="mb-2 flex items-center justify-between font-mono-tech text-[10px] text-slate-400">
            <span>promql: avg(rate(network_rtt_ms[1m]))</span>
            <span className="text-emerald-400">● STREAMING 1Hz</span>
          </div>

          <svg
            viewBox="0 0 360 92"
            className="h-24 w-full overflow-visible"
            role="img"
            aria-label="Live network latency telemetry graph"
          >
            <defs>
              <linearGradient id="nocWaveFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Horizontal dashed reference lines */}
            {[20, 46, 72].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="360"
                y2={y}
                stroke="rgba(148,163,184,0.12)"
                strokeDasharray="4 4"
              />
            ))}

            <path d={areaPath} fill="url(#nocWaveFill)" />
            <path
              d={linePath}
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Animated Count-Up Career Badges */}
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {PORTFOLIO_DATA.heroStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-sky-400/15 bg-slate-900/75 px-3 py-2.5 text-center"
            >
              <div className="font-mono-tech text-sm font-bold text-white sm:text-base">
                <CountUpStat value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-sky-300">{stat.label}</div>
              <div className="font-mono-tech text-[10px] text-slate-400">{stat.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </SpotlightCard>
  );
};

export const Hero: React.FC = () => {
  const targetName = 'SACHIN BHATIA';
  const [scrambledName, setScrambledName] = useState(targetName);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Cyber Text-Scramble Effect
  const triggerScramble = useCallback(() => {
    let iteration = 0;
    const interval = window.setInterval(() => {
      setScrambledName(
        targetName
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return targetName[idx];
            return SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
          })
          .join('')
      );
      iteration += 0.45;
      if (iteration >= targetName.length) {
        setScrambledName(targetName);
        window.clearInterval(interval);
      }
    }, 30);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const cleanup = triggerScramble();
    return cleanup;
  }, [triggerScramble]);

  // Cycling Typewriter Subtitle
  useEffect(() => {
    const currentRole = PORTFOLIO_DATA.heroRoles[roleIndex];
    const speed = isDeleting ? 28 : 54;

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText.length < currentRole.length) {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      } else if (!isDeleting && typedText.length === currentRole.length) {
        window.setTimeout(() => setIsDeleting(true), 1550);
      } else if (isDeleting && typedText.length > 0) {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      } else if (isDeleting && typedText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PORTFOLIO_DATA.heroRoles.length);
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <section
      id="hero"
      className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 md:pb-24 md:pt-36"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Identity, Scramble Name, Typewriter, Summary & CTAs */}
        <div className="animate-noc-fade-up lg:col-span-7">
          {/* Status Availability Pill */}
          <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
            <span className="font-mono-tech text-xs font-medium text-emerald-300">
              AVAILABLE FOR CLOUD SUPPORT / AZURE / NOC L1
            </span>
          </div>

          {/* Cyber Text-Scramble Name */}
          <h1
            onMouseEnter={triggerScramble}
            title="Hover to replay telemetry scramble"
            className="font-sans-display cursor-default text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
          >
            <span className="hero-name-gradient">{scrambledName}</span>
          </h1>

          {/* Cycling Typewriter Role Switcher */}
          <div className="mt-3 flex min-h-[2.25rem] items-center font-mono-tech text-base font-semibold text-sky-400 sm:text-xl">
            <span className="mr-2 text-emerald-400">$</span>
            <span>{typedText}</span>
            <span className="animate-noc-blink ml-1 inline-block h-5 w-2 bg-sky-400" />
          </div>

          {/* Exact Headline & Location */}
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono-tech text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              {PORTFOLIO_DATA.identity.location}
            </span>
            <span className="hidden text-slate-600 sm:inline">•</span>
            <span className="text-sky-300/90">AZ-104 Certified</span>
          </div>

          {/* Exact Professional Summary */}
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {PORTFOLIO_DATA.identity.summary}
          </p>

          {/* Magnetic CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              href={PORTFOLIO_DATA.identity.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-sky-500/25 transition hover:brightness-110"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </MagneticButton>

            <MagneticButton
              href="#logsentinel"
              className="inline-flex items-center gap-2 rounded-xl border border-sky-400/35 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-sky-300 backdrop-blur-md transition hover:border-sky-400/70 hover:bg-sky-500/15"
            >
              <Terminal className="h-4 w-4" />
              Launch LogSentinel Demo
            </MagneticButton>

            <MagneticButton
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/60 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              Contact Ops
              <ArrowUpRight className="h-4 w-4 text-sky-400" />
            </MagneticButton>
          </div>

          {/* Direct Social Links */}
          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <a
              href={PORTFOLIO_DATA.identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono-tech transition hover:text-sky-300"
            >
              <Linkedin className="h-4 w-4 text-sky-400" />
              linkedin.com/in/sachin-work
            </a>
            <a
              href={PORTFOLIO_DATA.identity.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono-tech transition hover:text-sky-300"
            >
              <Github className="h-4 w-4 text-sky-400" />
              github.com/bhatiasachin964-dot
            </a>
          </div>
        </div>

        {/* Right Column: Live Grafana / Prometheus Telemetry Panel */}
        <div style={{ animationDelay: '120ms' }} className="animate-noc-fade-up lg:col-span-5">
          <LiveGrafanaPanel />
        </div>
      </div>
    </section>
  );
};
