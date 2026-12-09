import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ArrowUp,
  Search,
} from 'lucide-react';

export interface CommandAction {
  id: string;
  label: string;
  category: string;
  hint: string;
  run: () => void;
}

export const CommandPalette: React.FC<{
  open: boolean;
  onClose: () => void;
  actions: CommandAction[];
}> = ({ open, onClose, actions }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="NOC Quick Command Palette"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/55 px-4 pt-20 backdrop-blur-sm sm:pt-28"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-noc-log-in glass-panel w-full max-w-lg overflow-hidden rounded-2xl border border-sky-400/30 shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-slate-800/80 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-sky-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, copy email, switch theme..."
            className="w-full bg-transparent font-mono-tech text-xs text-white placeholder-slate-400 outline-none sm:text-sm"
          />
          <kbd className="rounded-md border border-slate-700 bg-slate-900/80 px-2 py-0.5 font-mono-tech text-[10px] text-slate-400">
            ESC
          </kbd>
        </div>

        <div className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center font-mono-tech text-xs text-slate-400">
              No NOC commands match &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((action, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={action.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    action.run();
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition ${
                    active ? 'bg-sky-500/15 text-sky-400' : 'text-slate-200 hover:bg-sky-500/10'
                  }`}
                >
                  <div>
                    <div className="text-xs font-semibold sm:text-sm">{action.label}</div>
                    <div className="font-mono-tech text-[10px] text-slate-400">{action.hint}</div>
                  </div>
                  <span className="font-mono-tech rounded-md border border-sky-400/20 bg-slate-900/70 px-2 py-0.5 text-[10px] text-sky-400">
                    {action.category}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-800/80 px-4 py-2 font-mono-tech text-[10px] text-slate-400">
          <span>↑↓ Navigate • ↵ Execute</span>
          <span>SACHIN.NOC CLI</span>
        </div>
      </div>
    </div>
  );
};

export const BackToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="glass-panel animate-noc-log-in fixed bottom-5 left-5 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/35 text-sky-400 shadow-lg transition hover:-translate-y-0.5 hover:border-sky-400"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
};
