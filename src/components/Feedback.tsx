import React from 'react';
import {
  X,
} from 'lucide-react';
import { ToastMessage } from '../data/portfolioData';

export const ToastContainer: React.FC<{
  toasts: ToastMessage[];
  onDismiss: (id: number) => void;
}> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex w-full max-w-xs flex-col gap-2.5 sm:max-w-sm"
    >
      {toasts.map((t) => {
        const accentBorder =
          t.tone === 'emerald'
            ? 'border-emerald-400/45'
            : t.tone === 'amber'
            ? 'border-amber-400/45'
            : 'border-sky-400/45';
        return (
          <div
            key={t.id}
            className={`glass-panel animate-noc-log-in flex items-start justify-between gap-3 rounded-xl border p-3.5 shadow-xl ${accentBorder}`}
          >
            <div className="min-w-0">
              <div className="font-mono-tech text-xs font-bold text-white">{t.title}</div>
              <div className="mt-0.5 text-xs text-slate-300">{t.description}</div>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(t.id)}
              aria-label="Dismiss notification"
              className="rounded-md p-1 text-slate-400 hover:text-sky-400"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export const Footer: React.FC = () => (
  <footer className="relative z-10 border-t border-sky-400/15 py-8">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
      <div className="font-mono-tech text-xs text-slate-400">
        © {new Date().getFullYear()} <span className="font-semibold text-white">Sachin Bhatia</span>{' '}
        — Cloud Support • Azure (AZ-104) • NOC Operations
      </div>
      <div className="flex items-center gap-2 font-mono-tech text-[11px] text-emerald-400">
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
        <span>ALL TELEMETRY SYSTEMS OPERATIONAL</span>
      </div>
    </div>
  </footer>
);
