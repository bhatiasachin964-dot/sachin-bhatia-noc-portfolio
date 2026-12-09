import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Clock,
  Download,
  Github,
  Linkedin,
  MapPin,
  Terminal,
} from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useInViewOnce } from '../hooks/useInViewOnce';

export const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/_-';

export const ScrambleName: React.FC<{ text: string }> = ({ text }) => {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(text);
      return;
    }

    let iteration = 0;
    const timer = window.setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          })
          .join('')
      );
      iteration += 0.45;
      if (iteration >= text.length) {
        setDisplay(text);
        window.clearInterval(timer);
      }
    }, 34);

    return () => window.clearInterval(timer);
  }, [text]);

  return <span>{display}</span>;
};

export const RoleTypewriter: React.FC<{ roles: string[] }> = ({ roles }) => {
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let delay = deleting ? 28 : 54;

    if (!deleting && charIdx === current.length) {
      delay = 1950;
    } else if (deleting && charIdx === 0) {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1);
      } else {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [roles, roleIdx, charIdx, deleting]);

  return (
    <span className="font-mono-tech inline-flex items-center text-sky-400">
      <span>{roles[roleIdx].slice(0, charIdx)}</span>
      <span className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-sky-400" />
    </span>
  );
};

export interface MagneticButtonProps {
  href: string;
  download?: boolean;
  target?: string;
  rel?: string;
  className: string;
  children: React.ReactNode;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  href,
  download,
  target,
  rel,
  className,
  children,
}) => {
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const ref = useRef<HTMLAnchorElement | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({ x: dx, y: dy });
  };

  return (
    <a
      ref={ref}
      href={href}
      download={download}
      target={target}
      rel={rel}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      style={{
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition: 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={className}
    >
      {children}
    </a>
  );
};

export const CountUpStat: React.FC<{ value: number; prefix?: string; suffix?: string }> = ({
  value,
  prefix = '',
  suffix = '',
}) => {
  const [ref, inView] = useInViewOnce(0.2);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 900;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(eased * value));
      if (progress < 1) rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {current}
      {suffix}
    </span>
  );
};

export const LiveGrafanaPanel: React.FC = () => {
  type MetricKey = 'rtt' | 'loss' | 'bitrate';
  const [activeMetric, setActiveMetric] = useState<MetricKey>('rtt');
  const [series, setSeries] = useState<Record<MetricKey, number[]>>({
    rtt: [13.4, 14.1, 13.8, 15.2, 14.0, 13.6, 14.5, 13.9, 14.8, 13.7, 14.2, 13.9, 14.0, 14.3],
    loss: [0.02, 0.01, 0.03, 0.02, 0.01, 0.04, 0.02, 0.01, 0.02, 0.01, 0.03, 0.02, 0.01, 0.02],
    bitrate: [18.4, 18.7, 19.1, 18.9, 19.3, 18.8, 19.0, 19.4, 18.9, 19.2, 19.1, 19.5, 19.2, 19.3],
  });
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
      setSeries((prev) => ({
        rtt: [...prev.rtt.slice(1), Number((13.1 + Math.random() * 2.2).toFixed(1))],
        loss: [...prev.loss.slice(1), Number((0.01 + Math.random() * 0.035).toFixed(2))],
        bitrate: [...prev.bitrate.slice(1), Number((18.4 + Math.random() * 1.2).toFixed(1))],
      }));
    }, 1150);

    return () => {
      window.clearInterval(clockTimer);
      window.clearInterval(waveTimer);
    };
  }, []);

  const metricConfig: Record<
    MetricKey,
    { label: string; promql: string; min: number; max: number; unit: string; color: string }
  > = {
    rtt: {
      label: 'RTT Latency',
      promql: 'promql: avg(rate(network_rtt_ms[1m]))',
      min: 11.5,
      max: 16.5,
      unit: 'ms',
      color: '#0EA5E9',
    },
    loss: {
      label: 'Packet Loss',
      promql: 'promql: sum(rate(udp_pkt_drop_ratio[1m]))',
      min: 0.0,
      max: 0.08,
      unit: '%',
      color: '#10B981',
    },
    bitrate: {
      label: 'Live Feed',
      promql: 'promql: avg(broadcast_ingest_mbps[1m])',
      min: 17.5,
      max: 20.5,
      unit: 'Mbps',
      color: '#38BDF8',
    },
  };

  const points = series[activeMetric];
  const cfg = metricConfig[activeMetric];
  const latestVal = points[points.length - 1] ?? 0;
  const latestRtt = series.rtt[series.rtt.length - 1] ?? 14.0;

  const { linePath, areaPath, tipCoord } = useMemo(() => {
    const w = 360;
    const h = 92;
    const stepX = w / (points.length - 1);

    const coords = points.map((val, idx) => {
      const x = idx * stepX;
      const norm = (val - cfg.min) / (cfg.max - cfg.min);
      const y = h - Math.min(1, Math.max(0, norm)) * (h - 18) - 9;
      return { x, y };
    });

    const dLine = coords
      .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(' ');
    const dArea = `${dLine} L ${w} ${h} L 0 ${h} Z`;
    return {
      linePath: dLine,
      areaPath: dArea,
      tipCoord: coords[coords.length - 1] ?? { x: w, y: h / 2 },
    };
  }, [points, cfg.min, cfg.max]);

  return (
    <SpotlightCard className="shadow-2xl shadow-sky-950/15" spotlightColor="rgba(14, 165, 233, 0.22)">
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
            <div className="font-mono-tech text-[10px] uppercase tracking-wider text-emerald-400">
              Platform SLA
            </div>
            <div className="font-mono-tech mt-1 text-base font-bold text-emerald-300 sm:text-lg">
              99.98%
            </div>
            <div className="font-mono-tech text-[10px] text-slate-400">Uptime Feed</div>
          </div>

          <div className="rounded-xl border border-sky-400/20 bg-sky-500/[0.07] p-3">
            <div className="font-mono-tech text-[10px] uppercase tracking-wider text-sky-400">
              Edge Latency
            </div>
            <div className="font-mono-tech mt-1 text-base font-bold text-sky-300 sm:text-lg">
              {latestRtt.toFixed(0)}ms
            </div>
            <div className="font-mono-tech text-[10px] text-slate-400">RTT Nominal</div>
          </div>

          <div className="rounded-xl border border-amber-400/20 bg-amber-500/[0.06] p-3">
            <div className="font-mono-tech text-[10px] uppercase tracking-wider text-amber-300">
              Broadcast Node
            </div>
            <div className="font-mono-tech mt-1 text-base font-bold text-slate-100 sm:text-lg">
              L1 NOC
            </div>
            <div className="font-mono-tech text-[10px] text-emerald-400">0 P1 Alerts</div>
          </div>
        </div>

        {/* Interactive Metric Stream Selector */}
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-sky-400/20 bg-slate-900/70 p-0.5">
            {(['rtt', 'loss', 'bitrate'] as MetricKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveMetric(key)}
                className={`rounded-md px-2 py-1 font-mono-tech text-[10px] font-semibold transition ${
                  activeMetric === key
                    ? 'bg-sky-500/20 text-sky-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {metricConfig[key].label}
              </button>
            ))}
          </div>
          <span className="font-mono-tech text-xs font-bold text-sky-400">
            {activeMetric === 'loss' ? latestVal.toFixed(2) : latestVal.toFixed(1)}
            {cfg.unit}
          </span>
        </div>

        {/* Live SVG Latency Waveform (Preserves crisp dark telemetry oscilloscope look) */}
        <div className="keep-dark relative overflow-hidden rounded-xl border border-slate-800/90 bg-[#070D19] p-3">
          <div className="mb-2 flex items-center justify-between font-mono-tech text-[10px] text-slate-400">
            <span className="truncate pr-2">{cfg.promql}</span>
            <span className="shrink-0 text-emerald-400">● STREAMING 1Hz</span>
          </div>

          <svg
            viewBox="0 0 360 92"
            className="h-24 w-full overflow-visible"
            role="img"
            aria-label={`Live ${cfg.label} telemetry graph`}
          >
            <defs>
              <linearGradient id="nocWaveFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={cfg.color} stopOpacity="0.34" />
                <stop offset="100%" stopColor={cfg.color} stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {[20, 46, 72].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="360"
                y2={y}
                stroke="rgba(148,163,184,0.16)"
                strokeDasharray="4 4"
              />
            ))}

            <path d={areaPath} fill="url(#nocWaveFill)" />
            <path
              d={linePath}
              fill="none"
              stroke={cfg.color}
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx={tipCoord.x} cy={tipCoord.y} r="7" fill={cfg.color} opacity="0.22" />
            <circle cx={tipCoord.x} cy={tipCoord.y} r="3.2" fill={cfg.color} />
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
  return (
    <section
      id="hero"
      className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 md:pb-24 md:pt-36"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left Identity Column */}
        <div className="lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono-tech text-xs font-medium text-emerald-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span>AVAILABLE FOR CLOUD / AZURE / NOC ROLES</span>
            <span className="hidden text-slate-500 sm:inline">•</span>
            <span className="hidden items-center gap-1 text-slate-300 sm:inline-flex">
              <MapPin className="h-3 w-3 text-sky-400" />
              {PORTFOLIO_DATA.identity.location}
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            <ScrambleName text={PORTFOLIO_DATA.identity.name} />
          </h1>

          <div className="mt-3 min-h-[30px] text-base font-semibold sm:text-lg">
            <RoleTypewriter roles={PORTFOLIO_DATA.roles} />
          </div>

          <p className="font-mono-tech mt-2 text-xs font-medium tracking-wide text-slate-400">
            {PORTFOLIO_DATA.identity.headline}
          </p>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {PORTFOLIO_DATA.identity.summary}
          </p>

          {/* Magnetic CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              href={PORTFOLIO_DATA.identity.resumeUrl}
              download
              className="cta-primary-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-sky-500/25 transition hover:brightness-110"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </MagneticButton>

            <MagneticButton
              href="#project"
              className="inline-flex items-center gap-2 rounded-xl border border-sky-400/30 bg-slate-900/75 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-400/60 hover:text-sky-300"
            >
              <Terminal className="h-4 w-4 text-sky-400" />
              Launch LogSentinel Demo
            </MagneticButton>

            <div className="flex items-center gap-2">
              <a
                href={PORTFOLIO_DATA.identity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sachin Bhatia LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/20 bg-slate-900/75 text-slate-300 transition hover:border-sky-400/60 hover:text-sky-400"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={PORTFOLIO_DATA.identity.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sachin Bhatia GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/20 bg-slate-900/75 text-slate-300 transition hover:border-sky-400/60 hover:text-sky-400"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Mobile Location Chip */}
          <div className="mt-4 flex items-center gap-1.5 font-mono-tech text-xs text-slate-400 sm:hidden">
            <MapPin className="h-3.5 w-3.5 text-sky-400" />
            <span>{PORTFOLIO_DATA.identity.location}</span>
          </div>
        </div>

        {/* Right Live Grafana/Prometheus Telemetry Column */}
        <div className="lg:col-span-5">
          <LiveGrafanaPanel />
        </div>
      </div>
    </section>
  );
};
