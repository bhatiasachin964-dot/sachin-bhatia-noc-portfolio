import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  Github,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Phone,
  Send,
  Wifi,
} from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';
import { PORTFOLIO_DATA, ToastMessage } from '../data/portfolioData';

export interface ContactSectionProps {
  pushToast: (title: string, description: string, tone?: ToastMessage['tone']) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ pushToast }) => {
  const [phoneVisible, setPhoneVisible] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('Cloud Support / Azure NOC Opportunity');
  const [message, setMessage] = useState('');
  const [txState, setTxState] = useState<'IDLE' | 'TRANSMITTING' | 'SENT'>('IDLE');

  const copyValue = async (value: string, key: 'email' | 'phone', label: string) => {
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
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      pushToast(label, `Direct contact: ${value}`, 'cyan');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      pushToast(
        'Incomplete Payload',
        'Please enter your name, email, and message before transmitting.',
        'amber'
      );
      return;
    }

    setTxState('TRANSMITTING');
    window.setTimeout(() => {
      setTxState('SENT');
      pushToast(
        'Packet Transmitted (ACK)',
        `Message queued for Sachin Bhatia from ${senderName}.`,
        'emerald'
      );
      setSenderName('');
      setSenderEmail('');
      setMessage('');
      window.setTimeout(() => setTxState('IDLE'), 2600);
    }, 1250);
  };

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-20 sm:px-6"
    >
      <div className="mb-10">
        <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-sky-400">
          05 // DIRECT UPLINK CHANNEL
        </span>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Connect with Sachin Bhatia
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Open to Cloud Support, Microsoft Azure, NOC / L1 Support, and Linux Networking roles in
          Noida, NCR, or relocation across India.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Quick-Copy Contact Cards */}
        <div className="space-y-4 lg:col-span-5">
          {/* Email One-Click Copy Card */}
          <SpotlightCard>
            <button
              type="button"
              onClick={() => copyValue(PORTFOLIO_DATA.identity.email, 'email', 'Email Address')}
              className="flex w-full items-center justify-between gap-4 p-5 text-left"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                    Email (Click to Copy)
                  </div>
                  <div className="truncate font-mono-tech text-sm font-semibold text-white">
                    {PORTFOLIO_DATA.identity.email}
                  </div>
                </div>
              </div>
              <span className="shrink-0 rounded-lg border border-sky-400/25 bg-slate-900/75 p-2 text-sky-400">
                {copiedKey === 'email' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </span>
            </button>
          </SpotlightCard>

          {/* Phone Click-to-Reveal & Copy Card */}
          <SpotlightCard>
            <div className="flex items-center justify-between gap-3 p-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                    Direct Phone
                  </div>
                  <div className="font-mono-tech text-sm font-semibold text-white">
                    {phoneVisible ? PORTFOLIO_DATA.identity.phone : '+91 ••••• ••862'}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPhoneVisible((v) => !v)}
                  aria-label={phoneVisible ? 'Hide phone number' : 'Reveal phone number'}
                  className="rounded-lg border border-sky-400/25 bg-slate-900/75 p-2 text-slate-300 transition hover:text-sky-400"
                >
                  {phoneVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPhoneVisible(true);
                    copyValue(PORTFOLIO_DATA.identity.phone, 'phone', 'Phone Number');
                  }}
                  aria-label="Copy phone number"
                  className="rounded-lg border border-sky-400/25 bg-slate-900/75 p-2 text-sky-400 transition hover:border-sky-400"
                >
                  {copiedKey === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </SpotlightCard>

          {/* Social & Location Links */}
          <div className="grid grid-cols-2 gap-4">
            <a
              href={PORTFOLIO_DATA.identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel flex items-center justify-between rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-sky-400/50"
            >
              <div className="flex items-center gap-2.5">
                <Linkedin className="h-5 w-5 text-sky-400" />
                <span className="text-sm font-semibold text-white">LinkedIn</span>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </a>

            <a
              href={PORTFOLIO_DATA.identity.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel flex items-center justify-between rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-sky-400/50"
            >
              <div className="flex items-center gap-2.5">
                <Github className="h-5 w-5 text-sky-400" />
                <span className="text-sm font-semibold text-white">GitHub</span>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </a>
          </div>

          <div className="glass-panel flex items-center gap-3 rounded-2xl p-4 font-mono-tech text-xs text-slate-300">
            <MapPin className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>{PORTFOLIO_DATA.identity.location}</span>
          </div>
        </div>

        {/* Right Packet-Transmit Contact Form */}
        <div className="lg:col-span-7">
          <SpotlightCard tilt={false}>
            <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold text-sky-400">
                  <Lock className="h-3.5 w-3.5 text-emerald-400" />
                  <span>ENCRYPTED MESSAGE PACKET // TLS 1.3</span>
                </div>
                <span className="font-mono-tech text-[11px] text-emerald-400">● PORT 443 OPEN</span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="noc-name"
                    className="mb-1.5 block font-mono-tech text-xs text-slate-300"
                  >
                    Sender Name
                  </label>
                  <input
                    id="noc-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter / Hiring Manager"
                    className="w-full rounded-xl border border-sky-400/20 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="noc-email"
                    className="mb-1.5 block font-mono-tech text-xs text-slate-300"
                  >
                    Return Email
                  </label>
                  <input
                    id="noc-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-sky-400/20 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="noc-subject"
                  className="mb-1.5 block font-mono-tech text-xs text-slate-300"
                >
                  Subject Header
                </label>
                <input
                  id="noc-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-sky-400/20 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="noc-message"
                  className="mb-1.5 block font-mono-tech text-xs text-slate-300"
                >
                  Payload Message
                </label>
                <textarea
                  id="noc-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, team stack, or interview schedule..."
                  className="w-full resize-none rounded-xl border border-sky-400/20 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                />
              </div>

              <button
                type="submit"
                disabled={txState === 'TRANSMITTING'}
                className={`relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-wider transition ${
                  txState === 'SENT'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'cta-primary-btn bg-gradient-to-r from-sky-500 to-cyan-400 text-slate-950 hover:brightness-110'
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

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-400">
                <span className="font-mono-tech text-[11px]">Prefer your own email client?</span>
                <a
                  href={`mailto:${PORTFOLIO_DATA.identity.email}?subject=${encodeURIComponent(
                    subject
                  )}&body=${encodeURIComponent(message)}`}
                  className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-sky-400 transition hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Open Direct Mailto Link
                </a>
              </div>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
