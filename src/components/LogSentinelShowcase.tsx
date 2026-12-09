import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  AlertTriangle,
  ChevronRight,
  ExternalLink,
  FileJson,
  Github,
  Lock,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

export interface LogEntry {
  id: number;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'CRITICAL' | 'CONTAINED';
  message: string;
}

export const ATTACK_SCRIPT: Array<{ level: LogEntry['level']; message: string; delayMs: number }> = [
  {
    level: 'INFO',
    message: 'sshd[4102]: Connection from 185.220.101.47 port 51822 on 10.0.4.12 port 22',
    delayMs: 250,
  },
  {
    level: 'WARN',
    message: 'sshd[4102]: Invalid user admin from 185.220.101.47 port 51822 (enum attempt #1)',
    delayMs: 720,
  },
  {
    level: 'WARN',
    message: 'sshd[4105]: Failed password for root from 185.220.101.47 port 51904 ssh2',
    delayMs: 1200,
  },
  {
    level: 'WARN',
    message: 'sshd[4109]: Failed password for root from 185.220.101.47 port 52011 ssh2',
    delayMs: 1650,
  },
  {
    level: 'CRITICAL',
    message:
      'sshd[4114]: Failed password for root from 185.220.101.47 port 52188 ssh2 [window: 5/60s]',
    delayMs: 2100,
  },
  {
    level: 'CRITICAL',
    message:
      '[LOGSENTINEL ALERT] Threshold exceeded! Mapped MITRE ATT&CK T1110 (Brute Force) & T1078 (Valid Accounts)',
    delayMs: 2600,
  },
];

export const BASELINE_LOGS: LogEntry[] = [
  {
    id: 1,
    timestamp: '11:42:08',
    level: 'INFO',
    message: '[logsentinel] Watching /var/log/auth.log (sliding_window=60s, threshold=5)',
  },
  {
    id: 2,
    timestamp: '11:42:11',
    level: 'INFO',
    message: 'sshd[3988]: Accepted publickey for ops_sachin from 10.24.0.15 port 49110 ssh2',
  },
];

export const LogSentinelShowcase: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>(BASELINE_LOGS);
  const [simState, setSimState] = useState<'IDLE' | 'ATTACKING' | 'ALERT' | 'CONTAINED'>('IDLE');
  const [activeTab, setActiveTab] = useState<'terminal' | 'json'>('terminal');
  const [failedCount, setFailedCount] = useState<number>(0);

  const timersRef = useRef<number[]>([]);
  const nextIdRef = useRef<number>(10);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const nowTime = () =>
    new Date().toLocaleTimeString('en-GB', {
      hour12: false,
    });

  const handleSimulateBruteForce = () => {
    clearTimers();
    setSimState('ATTACKING');
    setFailedCount(0);
    setActiveTab('terminal');
    setLogs([
      ...BASELINE_LOGS,
      {
        id: nextIdRef.current++,
        timestamp: nowTime(),
        level: 'INFO',
        message: '[simulator] Injecting SSH brute-force & root enumeration stream...',
      },
    ]);

    ATTACK_SCRIPT.forEach((step, idx) => {
      const t = window.setTimeout(() => {
        setLogs((prev) => [
          ...prev,
          {
            id: nextIdRef.current++,
            timestamp: nowTime(),
            level: step.level,
            message: step.message,
          },
        ]);

        if (idx >= 1 && idx <= 4) {
          setFailedCount((c) => c + 1);
        }
        if (idx === ATTACK_SCRIPT.length - 1) {
          setFailedCount(5);
          setSimState('ALERT');
        }
      }, step.delayMs);
      timersRef.current.push(t);
    });
  };

  const handleFirewallContain = () => {
    if (simState === 'IDLE' || simState === 'CONTAINED') return;
    clearTimers();
    setSimState('CONTAINED');
    setLogs((prev) => [
      ...prev,
      {
        id: nextIdRef.current++,
        timestamp: nowTime(),
        level: 'CONTAINED',
        message: '$ sudo iptables -A INPUT -s 185.220.101.47 -j DROP',
      },
      {
        id: nextIdRef.current++,
        timestamp: nowTime(),
        level: 'CONTAINED',
        message:
          '[CONTAINMENT OK] Host 185.220.101.47 blocked at perimeter. Severity-ranked JSON/CSV report exported.',
      },
    ]);
  };

  const handleReset = () => {
    clearTimers();
    setSimState('IDLE');
    setFailedCount(0);
    setLogs(BASELINE_LOGS);
  };

  const jsonReport = useMemo(
    () =>
      JSON.stringify(
        {
          tool: 'LogSentinel v1.0',
          log_source: '/var/log/auth.log',
          status:
            simState === 'CONTAINED'
              ? 'CONTAINED'
              : simState === 'ALERT' || simState === 'ATTACKING'
              ? 'HIGH_RISK_ACTIVE'
              : 'MONITORING_NOMINAL',
          sliding_window_sec: 60,
          findings:
            simState === 'IDLE'
              ? []
              : [
                  {
                    severity: 'CRITICAL',
                    source_ip: '185.220.101.47',
                    failed_attempts: Math.max(failedCount, 1),
                    targeted_accounts: ['root', 'admin'],
                    detections: [
                      'SSH Brute-Force Attack',
                      'Root Login Attempt',
                      'Username Enumeration',
                    ],
                    mitre_attack: ['T1110', 'T1078'],
                    firewall_action:
                      simState === 'CONTAINED'
                        ? 'BLOCKED (iptables DROP applied)'
                        : 'RECOMMENDED: iptables -A INPUT -s 185.220.101.47 -j DROP',
                  },
                ],
        },
        null,
        2
      ),
    [simState, failedCount]
  );

  return (
    <section
      id="logsentinel"
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-sky-400">
            03 // FEATURED SECURITY TOOLING
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            LogSentinel — SSH Threat Simulator
          </h2>
        </div>

        <a
          href={PORTFOLIO_DATA.featuredProject.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/10 px-4 py-2.5 font-mono-tech text-xs font-semibold text-sky-300 transition hover:bg-sky-500/20 hover:text-white"
        >
          <Github className="h-4 w-4" />
          github.com/bhatiasachin964-dot/log-sentinel
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Full-Width Rotating Border-Beam Showcase Container */}
      <SpotlightCard borderBeam enableTilt={false} spotlightColor="rgba(14, 165, 233, 0.16)">
        <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-12">
          {/* Left Case-Study Summary */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {PORTFOLIO_DATA.featuredProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-tech rounded-md border border-sky-400/30 bg-sky-500/10 px-2.5 py-1 text-xs font-semibold text-sky-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="text-2xl font-extrabold text-white">
                {PORTFOLIO_DATA.featuredProject.name}
              </h3>
              <p className="mt-1 font-mono-tech text-xs text-sky-400">
                {PORTFOLIO_DATA.featuredProject.subtitle}
              </p>

              <ul className="mt-5 space-y-3">
                {PORTFOLIO_DATA.featuredProject.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Live MITRE ATT&CK Detection Status Chips */}
            <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                  Live Threat Telemetry
                </span>
                <span
                  className={`font-mono-tech inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    simState === 'ALERT'
                      ? 'animate-pulse bg-red-500/20 text-red-300 ring-1 ring-red-500/50'
                      : simState === 'ATTACKING'
                      ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-500/40'
                      : simState === 'CONTAINED'
                      ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                      : 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/30'
                  }`}
                >
                  {simState === 'ALERT' && <ShieldAlert className="h-3 w-3" />}
                  {simState === 'CONTAINED' && <ShieldCheck className="h-3 w-3" />}
                  {simState === 'IDLE'
                    ? 'NOMINAL'
                    : simState === 'ATTACKING'
                    ? 'INGESTING ANOMALY'
                    : simState === 'ALERT'
                    ? 'CRITICAL THREAT'
                    : 'IP CONTAINED'}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                <div
                  className={`font-mono-tech flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition-all ${
                    simState === 'ALERT'
                      ? 'animate-pulse border-red-500/70 bg-red-500/15 text-red-300'
                      : simState === 'CONTAINED'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                      : 'border-slate-700 bg-slate-900 text-slate-400'
                  }`}
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  MITRE ATT&amp;CK T1110
                </div>

                <div
                  className={`font-mono-tech flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition-all ${
                    simState === 'ALERT'
                      ? 'animate-pulse border-amber-500/70 bg-amber-500/15 text-amber-300'
                      : simState === 'CONTAINED'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                      : 'border-slate-700 bg-slate-900 text-slate-400'
                  }`}
                >
                  <Lock className="h-3.5 w-3.5" />
                  MITRE ATT&amp;CK T1078
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Linux SSH Terminal & JSON Report */}
          <div className="flex flex-col lg:col-span-7">
            <div className="keep-dark flex h-full flex-col overflow-hidden rounded-2xl border border-sky-400/25 bg-[#050811] text-slate-100 shadow-2xl">
              {/* Terminal Chrome Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono-tech text-[11px] text-slate-400">
                    root@noc-edge-01:~# python3 logsentinel.py --watch /var/log/auth.log
                  </span>
                </div>

                {/* Terminal / JSON Report Switcher */}
                <div className="flex items-center gap-1 rounded-lg bg-slate-950 p-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('terminal')}
                    className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono-tech text-[11px] transition ${
                      activeTab === 'terminal'
                        ? 'bg-sky-500/20 text-sky-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Terminal className="h-3 w-3" />
                    auth.log
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('json')}
                    className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono-tech text-[11px] transition ${
                      activeTab === 'json'
                        ? 'bg-sky-500/20 text-sky-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <FileJson className="h-3 w-3" />
                    report.json
                  </button>
                </div>
              </div>

              {/* Terminal / JSON Viewport */}
              <div className="min-h-[275px] flex-1 overflow-y-auto p-4 font-mono-tech text-xs leading-relaxed">
                {activeTab === 'terminal' ? (
                  <div className="space-y-2">
                    {logs.map((entry) => {
                      const colorClass =
                        entry.level === 'CRITICAL'
                          ? 'text-red-400'
                          : entry.level === 'WARN'
                          ? 'text-amber-300'
                          : entry.level === 'CONTAINED'
                          ? 'text-emerald-400'
                          : 'text-slate-300';

                      return (
                        <div
                          key={entry.id}
                          className={`animate-noc-log-in flex gap-2.5 break-words ${colorClass}`}
                        >
                          <span className="shrink-0 text-slate-500">[{entry.timestamp}]</span>
                          <span>{entry.message}</span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <pre className="overflow-x-auto whitespace-pre-wrap text-[11px] text-sky-200">
                    {jsonReport}
                  </pre>
                )}
              </div>

              {/* Interactive Simulator Control Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-800 bg-slate-900/70 px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSimulateBruteForce}
                    disabled={simState === 'ATTACKING'}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/15 px-3 py-2 font-mono-tech text-xs font-semibold text-amber-300 transition hover:bg-amber-500/25 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Simulate Brute-Force
                  </button>

                  <button
                    type="button"
                    onClick={handleFirewallContain}
                    disabled={simState === 'IDLE' || simState === 'CONTAINED'}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3 py-2 font-mono-tech text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/25 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Trigger Firewall Containment
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 font-mono-tech text-xs text-slate-300 transition hover:border-slate-500 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
};
