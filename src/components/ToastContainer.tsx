import React from 'react';
import {
  X,
} from 'lucide-react';
import type { ToastMessage } from '../types/index';

export const ToastContainer: React.FC<{
  toasts: ToastMessage[];
  onDismiss: (id: number) => void;
}> = ({ toasts, onDismiss }) => (
  <div
    aria-live="polite"
    className="pointer-events-none fixed bottom-5 right-5 z-50 flex w-full max-w-xs flex-col gap-2.5 px-2 sm:max-w-sm"
  >
    {toasts.map((toast) => {
      const borderAccent =
        toast.tone === 'emerald'
          ? 'border-emerald-400/40'
          : toast.tone === 'amber'
          ? 'border-amber-400/40'
          : 'border-sky-400/40';
      const dotColor =
        toast.tone === 'emerald'
          ? 'bg-emerald-400'
          : toast.tone === 'amber'
          ? 'bg-amber-400'
          : 'bg-sky-400';

      return (
        <div
          key={toast.id}
          className={`animate-noc-log-in pointer-events-auto flex items-start justify-between gap-3 rounded-xl border ${borderAccent} bg-[#0B1120]/95 p-3.5 shadow-2xl backdrop-blur-xl`}
        >
          <div className="flex items-start gap-2.5">
            <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${dotColor}`} />
            <div>
              <div className="font-mono-tech text-xs font-bold text-white">{toast.title}</div>
              <div className="mt-0.5 text-xs text-slate-300">{toast.description}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            className="rounded-md p-1 text-slate-400 hover:text-white"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      );
    })}
  </div>
);
