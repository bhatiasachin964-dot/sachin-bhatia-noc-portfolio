import React, { useState, useEffect, useCallback } from 'react';
import {
  CheckCircle2,
  Radio,
} from 'lucide-react';
import { BOOT_LINES } from '../data/portfolioData';

export interface PreloaderProps {
  visible: boolean;
  isLight: boolean;
  onFinish: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ visible, isLight, onFinish }) => {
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

    const t1 = window.setTimeout(() => setStep(1), 200);
    const t2 = window.setTimeout(() => setStep(2), 520);
    const t3 = window.setTimeout(() => setStep(3), 840);
    const tDone = window.setTimeout(() => triggerExit(), 1180);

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
      className={`fixed inset-0 z-50 flex items-center justify-center px-4 transition-all duration-300 ease-out ${
        isLight ? 'bg-[#F4F8FC] text-slate-900' : 'keep-dark bg-[#060913] text-slate-100'
      } ${
        exiting ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      <div
        className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl ${
          isLight
            ? 'border-sky-500/25 bg-white/95 shadow-sky-900/10'
            : 'border-sky-400/25 bg-[#0B1120]/95 shadow-sky-950/60'
        }`}
      >
        <div
          className={`mb-4 flex items-center justify-between border-b pb-3 ${
            isLight ? 'border-slate-200' : 'border-slate-800'
          }`}
        >
          <div className="flex items-center gap-2 font-mono-tech text-xs font-bold tracking-wider text-sky-600">
            <Radio className="h-4 w-4 animate-pulse text-sky-500" />
            <span>NOC // BOOT SEQUENCE</span>
          </div>
          <button
            type="button"
            onClick={triggerExit}
            className={`rounded-lg border px-2.5 py-1 font-mono-tech text-[11px] transition ${
              isLight
                ? 'border-slate-300 bg-slate-100 text-slate-700 hover:border-sky-500 hover:text-sky-700'
                : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-sky-400/50 hover:text-white'
            }`}
          >
            Skip [ESC]
          </button>
        </div>

        <div className="min-h-[88px] space-y-2 font-mono-tech text-xs sm:text-sm">
          {BOOT_LINES.slice(0, step).map((line) => (
            <div key={line} className="animate-noc-log-in flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
              <span className={isLight ? 'text-slate-700' : 'text-slate-200'}>{line}</span>
            </div>
          ))}
        </div>

        <div
          className={`mt-5 h-1.5 w-full overflow-hidden rounded-full ${
            isLight ? 'bg-slate-200' : 'bg-slate-800'
          }`}
        >
          <div
            style={{ width: `${Math.min(100, (step / BOOT_LINES.length) * 100)}%` }}
            className="h-full rounded-full bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400 transition-all duration-300"
          />
        </div>
      </div>
    </div>
  );
};
