import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Cloud,
  Copy,
  Download,
  Eye,
  EyeOff,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Wifi,
} from 'lucide-react';
import type { ToastMessage } from '../types/index';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

export interface ContactSectionProps {
  pushToast: (title: string, description: string, tone?: ToastMessage['tone']) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ pushToast }) => {
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  // Form states
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('Cloud Support / NOC L1 Role Inquiry');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [txState, setTxState] = useState<'IDLE' | 'TRANSMITTING' | 'SENT'>('IDLE');

  const copyText = async (value: string, key: 'email' | 'phone', label: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const temp = document.createElement('textarea');
        temp.value = value;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopiedKey(key);
      pushToast(`${label} Copied`, `${value} copied to clipboard.`, 'emerald');
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      pushToast('Copy Ready', value, 'cyan');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setFormError('Please fill in your name, email, and message payload before transmitting.');
      return;
    }
    setFormError('');
    setTxState('TRANSMITTING');

    window.setTimeout(() => {
      setTxState('SENT');
      pushToast(
        'Packet Delivered (200 OK)',
        `Thanks ${senderName.trim()}! Sachin will respond shortly at ${senderEmail.trim()}.`,
        'emerald'
      );
      setSenderName('');
      setSenderEmail('');
      setMessage('');

      window.setTimeout(() => {
        setTxState('IDLE');
      }, 3200);
    }, 1300);
  };

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-20 sm:px-6 md:pt-24"
    >
      <div className="mb-10">
        <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-sky-400">
          05 // ESTABLISH CONNECTION
        </span>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Direct NOC &amp; Recruitment Uplink
        </h2>
        <p className="mt-2 max-w-xl text-sm text-slate-400">
          Open to Cloud Support, Microsoft Azure, NOC / L1 Support, and Linux Networking roles
          across Noida and relocation opportunities.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Click-to-Copy Contact Cards */}
        <div className="space-y-4 lg:col-span-5">
          {/* Email Click-to-Copy Card */}
          <SpotlightCard>
            <div className="flex items-center justify-between gap-3 p-5">
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-sky-400">
                  <Mail className="h-3.5 w-3.5" />
                  Direct Email
                </div>
                <div className="mt-1 truncate font-mono-tech text-sm font-semibold text-white">
                  {PORTFOLIO_DATA.identity.email}
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText(PORTFOLIO_DATA.identity.email, 'email', 'Email')}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-sky-400/30 bg-sky-500/15 px-3 py-2 font-mono-tech text-xs font-semibold text-sky-300 transition hover:bg-sky-500/25"
              >
                {copiedKey === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </SpotlightCard>

          {/* Phone Click-to-Reveal & Copy Card */}
          <SpotlightCard>
            <div className="flex items-center justify-between gap-3 p-5">
              <div>
                <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-emerald-400">
                  <Phone className="h-3.5 w-3.5" />
                  Phone Line
                </div>
                <div className="mt-1 font-mono-tech text-sm font-semibold text-white">
                  {phoneRevealed
                    ? PORTFOLIO_DATA.identity.phone
                    : PORTFOLIO_DATA.identity.phoneMasked}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {!phoneRevealed ? (
                  <button
                    type="button"
                    onClick={() => {
                      setPhoneRevealed(true);
                      pushToast('Phone Revealed', PORTFOLIO_DATA.identity.phone, 'cyan');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 font-mono-tech text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Reveal
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setPhoneRevealed(false)}
                      aria-label="Hide phone number"
                      className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-slate-400 hover:text-white"
                    >
                      <EyeOff className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => copyText(PORTFOLIO_DATA.identity.phone, 'phone', 'Phone')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 font-mono-tech text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
                    >
                      {copiedKey === 'phone' ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedKey === 'phone' ? 'Copied' : 'Copy'}
                    </button>
                  </>
                )}
              </div>
            </div>
          </SpotlightCard>

          {/* Location & Direct Profiles Card */}
          <SpotlightCard>
            <div className="space-y-4 p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                    Current Base
                  </div>
                  <div className="text-sm font-medium text-slate-100">
                    {PORTFOLIO_DATA.identity.location}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 border-t border-slate-800 pt-4">
                <a
                  href={PORTFOLIO_DATA.identity.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-sky-400/20 bg-slate-900/80 px-3 py-2.5 font-mono-tech text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300"
                >
                  <Linkedin className="h-4 w-4 text-sky-400" />
                  LinkedIn
                </a>
                <a
                  href={PORTFOLIO_DATA.identity.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-sky-400/20 bg-slate-900/80 px-3 py-2.5 font-mono-tech text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300"
                >
                  <Github className="h-4 w-4 text-sky-400" />
                  GitHub
                </a>
              </div>

              <a
                href={PORTFOLIO_DATA.identity.resumeUrl}
                download
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/15 px-4 py-2.5 font-mono-tech text-xs font-bold text-sky-300 transition hover:bg-sky-500/25 hover:text-white"
              >
                <Download className="h-4 w-4" />
                Download Full Resume (PDF)
              </a>
            </div>
          </SpotlightCard>
        </div>

        {/* Right Column: Interactive Packet-Transmit Contact Form */}
        <div className="lg:col-span-7">
          <SpotlightCard enableTilt={false}>
            <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="font-mono-tech text-xs font-semibold text-sky-300">
                  DISPATCH // MESSAGE PAYLOAD
                </span>
                <span className="font-mono-tech text-[11px] text-emerald-400">TLS 1.3 READY</span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono-tech text-xs text-slate-300"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter / Hiring Manager"
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono-tech text-xs text-slate-300"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono-tech text-xs text-slate-300"
                >
                  Channel / Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono-tech text-xs text-slate-300"
                >
                  Message Payload *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, Azure / NOC shift expectations, or interview availability..."
                  className="w-full resize-none rounded-xl border border-slate-700/80 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                />
              </div>

              {formError && (
                <p className="font-mono-tech text-xs text-amber-300">{formError}</p>
              )}

              <button
                type="submit"
                disabled={txState === 'TRANSMITTING'}
                className={`relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-wider transition ${
                  txState === 'SENT'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-gradient-to-r from-sky-500 to-cyan-400 text-slate-950 hover:brightness-110'
                } disabled:opacity-80`}
              >
                {txState === 'TRANSMITTING' && (
                  <>
                    <span className="inline-flex animate-spin">
                      <Wifi className="h-4 w-4" />
                    </span>
                    <span>Transmitting Packet...</span>
                  </>
                )}
                {txState === 'SENT' && (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Packet Acknowledged (ACK)</span>
                  </>
                )}
                {txState === 'IDLE' && (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Transmit Message Packet</span>
                  </>
                )}
              </button>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
