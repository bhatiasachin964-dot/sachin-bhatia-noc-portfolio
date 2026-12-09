import React, { useState, useEffect, useCallback } from 'react';
import {
  CheckCircle2,
  Radio,
} from 'lucide-react';

export const BOOT_LINES = [
  '[OK] Mounting Grafana & Prometheus Telemetry...',
  '[OK] Microsoft Azure AZ-104 Profile Verified',
  '[OK] Initializing NOC Command Dashboard...',
];

export interface PreloaderProps {
  visible: boolean;
  onFinish: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ visible, onFinish }) => {
  const [step, setStep] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  const triggerExit = useCallback(() => {
    setExiting(true);
    window.setTimeout(() => {
      onFinish();
      setUnmounted(true);
    }, 360);
  }, [onFinish]);

  useEffect(() => {
    if (!visible) {
      setExiting(true);
      const t = window.setTimeout(() => setUnmounted(true), 360);
      return () => window.clearTimeout(t);
    }

    const t1 = window.setTimeout(() => setStep(1), 220);
    const t2 = window.setTimeout(() => setStep(2), 560);
    const t3 = window.setTimeout(() => setStep(3), 900);
    const tDone = window.setTimeout(() => triggerExit(), 1250);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tDone);
    };
  }, [visible, triggerExit]);

  if (unmounted) return null;

  return (
    <div
      role="status"
      aria-label="Loading NOC Portfolio"
      className={`keep-dark fixed inset-0 z-50 flex items-center justify-center bg-[#060913] px-4 text-slate-100 transition-all duration-300 ease-out ${
        exiting ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="w-full max-w-lg rounded-2xl border border-sky-400/25 bg-[#0B1120]/95 p-6 shadow-2xl shadow-sky-950/60">
        <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 font-mono-tech text-xs font-bold tracking-wider text-sky-400">
            <Radio className="h-4 w-4 animate-pulse" />
            <span>NOC // BOOT SEQUENCE</span>
          </div>
          <button
            type="button"
            onClick={triggerExit}
            className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono-tech text-[11px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
          >
            Skip [ESC]
          </button>
        </div>

        <div className="min-h-[88px] space-y-2 font-mono-tech text-xs sm:text-sm">
          {BOOT_LINES.slice(0, step).map((line) => (
            <div key={line} className="animate-noc-log-in flex items-center gap-2 text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span className="text-slate-200">{line}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            style={{ width: `${Math.min(100, (step / BOOT_LINES.length) * 100)}%` }}
            className="h-full rounded-full bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400 transition-all duration-300"
          />
        </div>
      </div>
    </div>
  );
};
