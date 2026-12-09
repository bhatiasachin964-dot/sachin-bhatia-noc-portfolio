import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  AlertTriangle,
  ChevronRight,
  Copy,
  ExternalLink,
  FileJson,
  FileSpreadsheet,
  Github,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';
import { PORTFOLIO_DATA, ToastMessage } from '../data/portfolioData';

export interface LogEntry {
  id: number;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'CRITICAL' | 'CONTAINED';
  message: string;
}

export const BASELINE_LOGS: LogEntry[] = [
  {
    id: 1,
    timestamp: '10:14:02',
    level: 'INFO',
    message: 'sshd[2104]: Server listening on 0.0.0.0 port 22. LogSentinel daemon attached.',
  },
  {
    id: 2,
    timestamp: '10:14:08',
    level: 'INFO',
    message: 'logsentinel: Sliding window initialized (threshold=5 failed logins / 60s).',
  },
  {
    id: 3,
    timestamp: '10:14:15',
    level: 'INFO',
    message: 'sshd[2189]: Accepted publickey for ops-admin from 10.24.0.14 port 51204 ssh2',
  },
];

export const ATTACK_SEQUENCE: Array<{
  delay: number;
  level: LogEntry['level'];
  message: string;
  failedDelta: number;
}> = [
  {
    delay: 250,
    level: 'WARN',
    message: 'sshd[2240]: Failed password for invalid user admin from 185.220.101.47 port 44312 ssh2',
    failedDelta: 1,
  },
  {
    delay: 620,
    level: 'WARN',
    message: 'sshd[2241]: Failed password for root from 185.220.101.47 port 44318 ssh2',
    failedDelta: 1,
  },
  {
    delay: 980,
    level: 'WARN',
    message: 'sshd[2243]: Failed password for root from 185.220.101.47 port 44329 ssh2',
    failedDelta: 1,
  },
  {
    delay: 1320,
    level: 'WARN',
    message: 'sshd[2245]: Failed password for invalid user ubuntu from 185.220.101.47 port 44340 ssh2',
    failedDelta: 1,
  },
  {
    delay: 1680,
    level: 'CRITICAL',
    message:
      'sshd[2248]: Failed password for root from 185.220.101.47 port 44351 ssh2 [THRESHOLD EXCEEDED]',
    failedDelta: 1,
  },
  {
    delay: 2020,
    level: 'CRITICAL',
    message:
      'logsentinel[ALERT]: Brute-force & Root Enum detected -> MITRE T1110 / T1078 | Severity: CRITICAL | IP: 185.220.101.47',
    failedDelta: 0,
  },
];

export interface LogSentinelShowcaseProps {
  pushToast: (title: string, description: string, tone?: ToastMessage['tone']) => void;
}

export const LogSentinelShowcase: React.FC<LogSentinelShowcaseProps> = ({ pushToast }) => {
  const [logs, setLogs] = useState<LogEntry[]>(BASELINE_LOGS);
  const [simState, setSimState] = useState<'IDLE' | 'ATTACKING' | 'ALERT' | 'CONTAINED'>('IDLE');
  const [activeTab, setActiveTab] = useState<'terminal' | 'json' | 'csv'>('terminal');
  const [failedCount, setFailedCount] = useState<number>(0);

  const timersRef = useRef<number[]>([]);
  const nextIdRef = useRef<number>(10);
  const terminalViewportRef = useRef<HTMLDivElement | null>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  useEffect(() => {
    if (activeTab === 'terminal' && terminalViewportRef.current) {
      terminalViewportRef.current.scrollTop = terminalViewportRef.current.scrollHeight;
    }
  }, [logs, activeTab]);

  const nowTime = () =>
    new Date().toLocaleTimeString('en-GB', {
      hour12: false,
    });

  const handleSimulateBruteForce = () => {
    clearTimers();
    setActiveTab('terminal');
    setSimState('ATTACKING');
    setFailedCount(0);
    setLogs(BASELINE_LOGS);

    ATTACK_SEQUENCE.forEach((step, idx) => {
      const id = window.setTimeout(() => {
        nextIdRef.current += 1;
        setLogs((prev) => [
          ...prev,
          {
            id: nextIdRef.current,
            timestamp: nowTime(),
            level: step.level,
            message: step.message,
          },
        ]);
        if (step.failedDelta > 0) {
          setFailedCount((c) => c + step.failedDelta);
        }
        if (idx === ATTACK_SEQUENCE.length - 1) {
          setSimState('ALERT');
        }
      }, step.delay);
      timersRef.current.push(id);
    });
  };

  const handleFirewallContain = () => {
    clearTimers();
    setSimState('CONTAINED');
    nextIdRef.current += 1;
    const ruleId = nextIdRef.current;
    nextIdRef.current += 1;
    const ackId = nextIdRef.current;

    setLogs((prev) => [
      ...prev,
      {
        id: ruleId,
        timestamp: nowTime(),
        level: 'CONTAINED',
        message: 'exec: sudo iptables -A INPUT -s 185.220.101.47 -j DROP',
      },
      {
        id: ackId,
        timestamp: nowTime(),
        level: 'CONTAINED',
        message:
          'firewall[OK]: Host 185.220.101.47 blocked at L3/L4 perimeter. Incident archived to JSON/CSV report.',
      },
    ]);

    pushToast(
      'Firewall Rule Applied',
      '185.220.101.47 dropped via iptables containment rule.',
      'emerald'
    );
  };

  const handleReset = () => {
    clearTimers();
    setLogs(BASELINE_LOGS);
    setFailedCount(0);
    setSimState('IDLE');
  };

  const jsonReport = useMemo(
    () =>
      JSON.stringify(
        {
          tool: 'LogSentinel',
          window_seconds: 60,
          status:
            simState === 'CONTAINED'
              ? 'CONTAINED'
              : simState === 'ALERT'
              ? 'CRITICAL_ALERT'
              : simState === 'ATTACKING'
              ? 'ANALYZING'
              : 'NOMINAL',
          incidents:
            simState === 'IDLE'
              ? []
              : [
                  {
                    severity: 'CRITICAL',
                    source_ip: '185.220.101.47',
                    failed_attempts: Math.max(failedCount, 1),
                    targeted_accounts: ['root', 'admin', 'ubuntu'],
                    mitre_attack: ['T1110 (Brute Force)', 'T1078 (Valid Accounts)'],
                    firewall_action:
                      simState === 'CONTAINED'
                        ? 'BLOCKED (iptables -A INPUT -s 185.220.101.47 -j DROP)'
                        : 'RECOMMENDED: iptables -A INPUT -s 185.220.101.47 -j DROP',
                  },
                ],
        },
        null,
        2
      ),
    [simState, failedCount]
  );

  const csvReport = useMemo(() => {
    const header =
      'severity,source_ip,failed_attempts,targeted_accounts,mitre_attack,firewall_action';
    if (simState === 'IDLE') {
      return `${header}\n# No active high-risk SSH anomalies detected in current 60s window`;
    }
    const action =
      simState === 'CONTAINED'
        ? 'BLOCKED (iptables DROP)'
        : 'RECOMMENDED: iptables -A INPUT -s 185.220.101.47 -j DROP';
    return `${header}\nCRITICAL,185.220.101.47,${Math.max(
      failedCount,
      1
    )},"root;admin;ubuntu","T1110;T1078","${action}"`;
  }, [simState, failedCount]);

  const handleCopyReport = async () => {
    const payload = activeTab === 'csv' ? csvReport : jsonReport;
    const formatLabel = activeTab === 'csv' ? 'CSV' : 'JSON';
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(payload);
      } else {
        const temp = document.createElement('textarea');
        temp.value = payload;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      pushToast(
        `${formatLabel} Report Copied`,
        `LogSentinel incident ${formatLabel} payload copied to clipboard.`,
        'emerald'
      );
    } catch {
      pushToast('Report Ready', `LogSentinel ${formatLabel} output is ready in the viewer.`, 'cyan');
    }
  };

  return (
    <section
      id="project"
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-sky-400">
            03 // FEATURED SECURITY ENGINEERING PROJECT
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {PORTFOLIO_DATA.featuredProject.name} — Live Threat Simulator
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            {PORTFOLIO_DATA.featuredProject.subtitle}. Interact with the live SSH authentication log
            simulator below to test sliding-window detection and automated containment.
          </p>
        </div>

        <a
          href={PORTFOLIO_DATA.featuredProject.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-sky-400/30 bg-slate-900/80 px-4 py-2.5 font-mono-tech text-xs font-semibold text-sky-300 transition hover:border-sky-400 hover:bg-sky-500/15"
        >
          <Github className="h-4 w-4" />
          <span>View Source on GitHub</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Rotating Border-Beam Highlight Container */}
      <div className="border-beam-wrap shadow-2xl shadow-sky-900/10">
        <div aria-hidden="true" className="border-beam-ring" />
        <SpotlightCard tilt={false} className="rounded-[14px] border-0">
          <div className="grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-12">
            {/* Left Case Study & MITRE Telemetry Panel */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex flex-wrap gap-2">
                  {PORTFOLIO_DATA.featuredProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-tech rounded-md border border-sky-400/25 bg-sky-500/10 px-2.5 py-1 text-[11px] font-semibold text-sky-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="mt-4 text-2xl font-bold text-white">
                  {PORTFOLIO_DATA.featuredProject.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-sky-400">
                  {PORTFOLIO_DATA.featuredProject.subtitle}
                </p>

                <ul className="mt-5 space-y-3">
                  {PORTFOLIO_DATA.featuredProject.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Live Threat Status & MITRE ATT&CK Mapping Card */}
              <div className="mt-6 rounded-xl border border-slate-800/80 bg-slate-900/75 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Detector Engine State
                  </span>
                  <span
                    className={`font-mono-tech inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      simState === 'IDLE'
                        ? 'bg-emerald-500/15 text-emerald-400'
                        : simState === 'ATTACKING'
                        ? 'animate-pulse bg-amber-500/20 text-amber-300'
                        : simState === 'ALERT'
                        ? 'animate-pulse bg-red-500/20 text-red-400'
                        : 'bg-emerald-500/20 text-emerald-400'
                    }`}
                  >
                    {simState === 'IDLE'
                      ? 'NOMINAL'
                      : simState === 'ATTACKING'
                      ? 'INGESTING ANOMALY'
                      : simState === 'ALERT'
                      ? 'CRITICAL THREAT'
                      : 'IP CONTAINED'}
                  </span>
                </div>

                {/* Sliding-Window Threshold Progress Meter */}
                <div className="mb-3.5">
                  <div className="mb-1 flex items-center justify-between font-mono-tech text-[11px]">
                    <span className="text-slate-400">60s Sliding Window Threshold</span>
                    <span
                      className={
                        failedCount >= 5
                          ? 'font-bold text-red-400'
                          : failedCount > 0
                          ? 'font-bold text-amber-300'
                          : 'text-slate-400'
                      }
                    >
                      {failedCount} / 5 failed logins
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
                    <div
                      style={{ width: `${Math.min(100, (failedCount / 5) * 100)}%` }}
                      className={`h-full rounded-full transition-all duration-300 ${
                        simState === 'CONTAINED'
                          ? 'bg-emerald-400'
                          : failedCount >= 5
                          ? 'bg-red-500'
                          : 'bg-amber-400'
                      }`}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span
                    className={`font-mono-tech inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                      simState === 'ALERT'
                        ? 'animate-pulse border-red-500/50 bg-red-500/15 text-red-400'
                        : simState === 'ATTACKING'
                        ? 'border-amber-400/50 bg-amber-500/15 text-amber-300'
                        : 'border-slate-700/70 bg-slate-950/80 text-slate-400'
                    }`}
                  >
                    <ShieldAlert className="h-3.5 w-3.5" />
                    MITRE T1110: Brute Force
                  </span>

                  <span
                    className={`font-mono-tech inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                      simState === 'ALERT'
                        ? 'animate-pulse border-amber-400/50 bg-amber-500/15 text-amber-300'
                        : 'border-slate-700/70 bg-slate-950/80 text-slate-400'
                    }`}
                  >
                    <AlertTriangle className="h-3.5 w-3.5" />
                    MITRE T1078: Valid Accounts
                  </span>
                </div>
              </div>
            </div>

            {/* Right Interactive Linux SSH Terminal (Preserves Authentic Dark Console) */}
            <div className="keep-dark flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#070C17] text-slate-200 shadow-inner lg:col-span-7">
              {/* Terminal Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono-tech text-[11px] text-slate-400">
                    root@noc-edge-01:/var/log/auth.log
                  </span>
                </div>

                {/* Terminal / JSON / CSV Report Switcher */}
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
                  <button
                    type="button"
                    onClick={() => setActiveTab('csv')}
                    className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono-tech text-[11px] transition ${
                      activeTab === 'csv'
                        ? 'bg-sky-500/20 text-sky-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <FileSpreadsheet className="h-3 w-3" />
                    report.csv
                  </button>
                </div>
              </div>

              {/* Terminal / JSON / CSV Viewport */}
              <div
                ref={terminalViewportRef}
                className="h-[290px] flex-1 overflow-y-auto p-4 font-mono-tech text-xs leading-relaxed"
              >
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
                ) : activeTab === 'json' ? (
                  <pre className="overflow-x-auto whitespace-pre-wrap text-[11px] text-sky-200">
                    {jsonReport}
                  </pre>
                ) : (
                  <pre className="overflow-x-auto whitespace-pre-wrap text-[11px] text-emerald-200">
                    {csvReport}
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

                <div className="flex items-center gap-2">
                  {activeTab !== 'terminal' && (
                    <button
                      type="button"
                      onClick={handleCopyReport}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-500/15 px-3 py-2 font-mono-tech text-xs text-sky-300 transition hover:bg-sky-500/25"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy {activeTab.toUpperCase()}
                    </button>
                  )}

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
      </div>
    </section>
  );
};
