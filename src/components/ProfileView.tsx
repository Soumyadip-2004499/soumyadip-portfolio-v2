import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  FileText,
  Mail,
  Send,
  GraduationCap,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { profile, type ProfileHighlight } from '../data/profile';
import { sfx } from '../utils/sfx';

export type NavTab = 'profile' | 'projects' | 'stack' | 'certs' | 'music';

interface ProfileViewProps {
  onNavigate: (tab: NavTab) => void;
  onOpenEmail: (prefill?: { subject?: string; body?: string }) => void;
  onNotify: (msg: string) => void;
}

const socialIcon = (key: string) => {
  switch (key) {
    case 'mail':
      return <Mail className="h-3.5 w-3.5" />;
    case 'github':
      return <GitHubIcon className="h-3.5 w-3.5" />;
    case 'linkedin':
      return <LinkedInIcon className="h-3.5 w-3.5" />;
    case 'ieee':
      return <BookOpen className="h-3.5 w-3.5" />;
    default:
      return <GraduationCap className="h-3.5 w-3.5" />;
  }
};

export const ProfileView: React.FC<ProfileViewProps> = ({
  onNavigate,
  onOpenEmail,
  onNotify,
}) => {
  const [activeHighlight, setActiveHighlight] = useState<ProfileHighlight | null>(null);
  const [senderName, setSenderName] = useState('');
  const [noteBody, setNoteBody] = useState('');

  // Subtle 3D tilt on VHS sleeve card
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const rotateY = useSpring(useTransform(cardX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 260,
    damping: 24,
  });
  const rotateX = useSpring(useTransform(cardY, [-0.5, 0.5], [8, -8]), {
    stiffness: 260,
    damping: 24,
  });

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    cardX.set((e.clientX - r.left) / r.width - 0.5);
    cardY.set((e.clientY - r.top) / r.height - 0.5);
  };

  const handleCardLeave = () => {
    cardX.set(0);
    cardY.set(0);
  };

  const handleNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sfx.tap();
    if (!noteBody.trim()) {
      onNotify('Write a short note first before transmitting.');
      return;
    }
    const cleanName = senderName.trim() || 'Visitor';
    onOpenEmail({
      subject: `Note from ${cleanName} — Retro Portfolio`,
      body: `Hey Soumyadip,\n\n${noteBody.trim()}\n\n— ${cleanName}`,
    });
    setSenderName('');
    setNoteBody('');
  };

  return (
    <div className="crt-scroll h-full w-full overflow-y-auto px-5 py-6 sm:px-8 lg:px-12 lg:py-8">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* ===== LEFT COLUMN: VHS SLEEVE + QUICK NOTE ===== */}
        <div className="flex flex-col items-center gap-5 lg:col-span-4 lg:items-stretch">
          {/* Interactive 3D-Tilt VHS Sleeve Card */}
          <motion.div
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[290px]"
            data-cursor="[VHS-01 // PROFILE]"
          >
            <div
              className="rounded-[10px] border p-3 shadow-2xl"
              style={{
                background: 'var(--crt-surface)',
                borderColor: 'var(--crt-border)',
              }}
            >
              {/* Top Sleeve Label */}
              <div className="mb-2 flex items-center justify-between font-mono-hud text-[9px] text-[var(--phosphor-muted)]">
                <span>
                  {profile.wordmark} // {profile.year}
                </span>
                <span className="text-[var(--accent)]">REC ●</span>
              </div>
              <div className="vhs-spectrum mb-3">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

              {/* 4:5 Portrait Window */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[6px] border border-white/10 bg-[#08090c]">
                <img
                  src={profile.avatar}
                  alt={profile.fullName}
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
                {/* Subtle retro vignette & bottom label scrim */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080b] via-[#07080b]/15 to-[#07080b]/45" />
                <div className="pointer-events-none absolute left-2.5 right-2.5 top-2.5 flex items-center justify-between font-mono-hud text-[8.5px] text-white/85">
                  <span>{profile.university}</span>
                  <span>{profile.graduation}</span>
                </div>
                <div className="pointer-events-none absolute bottom-3 left-3 right-3">
                  <div className="font-editorial text-[34px] italic leading-[0.9] text-white drop-shadow">
                    {profile.firstName}
                  </div>
                  <div className="font-mono-hud mt-1 text-[9px] font-semibold tracking-[0.16em] text-[#EF4444]">
                    {profile.subtitle}
                  </div>
                  <div className="font-mono-hud mt-1 flex items-center justify-between text-[8.5px] text-white/65">
                    <span>{profile.location}</span>
                    <span>VHS-01</span>
                  </div>
                </div>
              </div>

              {/* Social Links Row */}
              <div className="mt-3 grid grid-cols-5 gap-1.5">
                {profile.socials.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    target={item.key === 'mail' ? undefined : '_blank'}
                    rel={item.key === 'mail' ? undefined : 'noreferrer'}
                    title={item.label}
                    aria-label={item.label}
                    onClick={(e) => {
                      sfx.tap();
                      if (item.key === 'mail') {
                        e.preventDefault();
                        onOpenEmail();
                      }
                    }}
                    className="flex h-8 items-center justify-center rounded-[5px] border text-[var(--phosphor-muted)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    style={{
                      background: 'var(--crt-recess)',
                      borderColor: 'var(--crt-border)',
                    }}
                  >
                    {socialIcon(item.key)}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Direct Quick Message Box */}
          <motion.form
            onSubmit={handleNoteSubmit}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[290px] rounded-[8px] border p-3.5"
            style={{
              background: 'var(--crt-recess)',
              borderColor: 'var(--crt-border)',
            }}
          >
            <div className="mb-2.5 flex items-center justify-between">
              <span
                className="font-mono-hud text-[9.5px] font-semibold"
                style={{ color: 'var(--whatsapp)' }}
              >
                LEAVE A NOTE FOR SOUMYADIP
              </span>
              <span
                className="h-1.5 w-1.5 animate-pulse rounded-full"
                style={{ background: 'var(--whatsapp)' }}
              />
            </div>
            <div className="space-y-2">
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-[4px] border px-2.5 py-1.5 font-mono-raw text-[11px] text-[var(--phosphor)] placeholder:text-[var(--phosphor-muted)] focus:border-[var(--accent)] focus:outline-none"
                style={{
                  background: 'var(--crt-surface)',
                  borderColor: 'var(--crt-border)',
                }}
              />
              <textarea
                rows={2}
                value={noteBody}
                onChange={(e) => setNoteBody(e.target.value)}
                placeholder="Write a quick note..."
                className="w-full resize-none rounded-[4px] border px-2.5 py-1.5 font-mono-raw text-[11px] text-[var(--phosphor)] placeholder:text-[var(--phosphor-muted)] focus:border-[var(--accent)] focus:outline-none"
                style={{
                  background: 'var(--crt-surface)',
                  borderColor: 'var(--crt-border)',
                }}
              />
              <button
                type="submit"
                className="font-mono-hud flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[4px] py-1.5 text-[10px] font-semibold text-[#0b0c0f] transition-transform hover:-translate-y-0.5 active:translate-y-0"
                style={{ background: 'var(--whatsapp)', color: '#fff' }}
              >
                <Send className="h-3 w-3" />
                <span>[ SEND ↗ ]</span>
              </button>
            </div>
          </motion.form>
        </div>

        {/* ===== RIGHT COLUMN: EDITORIAL HERO + INTERACTIVE LISTS ===== */}
        <div className="relative flex flex-col gap-6 lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="font-mono-hud mb-3 flex flex-wrap items-center gap-2 text-[10px] text-[var(--accent)]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span>{profile.kicker}</span>
            </div>

            <h1 className="font-editorial text-[34px] leading-[1.06] tracking-[-0.015em] text-[var(--phosphor)] sm:text-[46px] lg:text-[52px]">
              {profile.headline}
            </h1>

            <p className="mt-4 max-w-2xl font-mono-raw text-[12px] leading-relaxed text-[var(--phosphor-muted)] sm:text-[13px]">
              {profile.bio}
            </p>

            {/* Quick Telemetry Strip */}
            <div
              className="mt-5 grid grid-cols-2 gap-2 border-y py-3.5 sm:grid-cols-4"
              style={{ borderColor: 'var(--crt-border)' }}
            >
              {profile.metrics.map((m) => (
                <div key={m.label} className="flex flex-col">
                  <span className="font-editorial text-2xl leading-none text-[var(--phosphor)] sm:text-[28px]">
                    {m.value}
                  </span>
                  <span className="font-mono-hud mt-1 text-[9.5px] text-[var(--phosphor-muted)]">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Interactive Two-Column Lists with Floating Detail Card */}
          <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Column 1 */}
            <div>
              <div className="font-mono-hud mb-3 text-[10px] text-[var(--phosphor-muted)]">
                [EXPERIENCE &amp; BUILDS]
              </div>
              <ul className="space-y-1.5">
                {profile.experienceAndBuilds.map((item) => {
                  const isActive = activeHighlight?.id === item.id;
                  return (
                    <li
                      key={item.id}
                      onMouseEnter={() => {
                        setActiveHighlight(item);
                        sfx.scrollTick();
                      }}
                      onMouseLeave={() => setActiveHighlight(null)}
                      onClick={() => {
                        setActiveHighlight(isActive ? null : item);
                        sfx.tap();
                      }}
                      className="group flex cursor-pointer items-baseline justify-between gap-2 rounded-[4px] border px-2.5 py-2 transition-all"
                      style={{
                        background: isActive ? 'var(--accent-soft)' : 'transparent',
                        borderColor: isActive ? 'var(--accent)' : 'var(--crt-border-subtle)',
                      }}
                    >
                      <span className="font-mono-hud text-[10.5px] font-medium text-[var(--phosphor)] transition-colors group-hover:text-[var(--accent)]">
                        {item.label}
                      </span>
                      <span className="font-mono-hud shrink-0 text-[9px] text-[var(--phosphor-muted)]">
                        {item.meta}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <div className="font-mono-hud mb-3 text-[10px] text-[var(--phosphor-muted)]">
                [STACK &amp; RECOGNITION]
              </div>
              <ul className="space-y-1.5">
                {profile.stackAndRecognition.map((item) => {
                  const isActive = activeHighlight?.id === item.id;
                  return (
                    <li
                      key={item.id}
                      onMouseEnter={() => {
                        setActiveHighlight(item);
                        sfx.scrollTick();
                      }}
                      onMouseLeave={() => setActiveHighlight(null)}
                      onClick={() => {
                        setActiveHighlight(isActive ? null : item);
                        sfx.tap();
                      }}
                      className="group flex cursor-pointer items-baseline justify-between gap-2 rounded-[4px] border px-2.5 py-2 transition-all"
                      style={{
                        background: isActive ? 'var(--accent-soft)' : 'transparent',
                        borderColor: isActive ? 'var(--accent)' : 'var(--crt-border-subtle)',
                      }}
                    >
                      <span className="font-mono-hud text-[10.5px] font-medium text-[var(--phosphor)] transition-colors group-hover:text-[var(--accent)]">
                        {item.label}
                      </span>
                      <span className="font-mono-hud shrink-0 text-[9px] text-[var(--phosphor-muted)]">
                        {item.meta}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Floating Tilted Inspection Card on desktop (sm+); clean inline card on narrow phones (< sm) */}
            <AnimatePresence mode="wait">
              {activeHighlight && (
                <motion.div
                  key={activeHighlight.id}
                  initial={{ opacity: 0, y: 12, rotate: -1.8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, rotate: -0.7, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  className="pointer-events-none z-30 w-full rounded-[6px] border p-3.5 shadow-2xl backdrop-blur-md sm:absolute sm:-top-2 sm:left-auto sm:right-0 sm:max-w-md sm:-translate-y-[108%]"
                  style={{
                    background: 'var(--pill-bg)',
                    borderColor: activeHighlight.accent,
                  }}
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span
                      className="font-mono-hud text-[9px] font-semibold"
                      style={{ color: activeHighlight.accent }}
                    >
                      {activeHighlight.cardKicker}
                    </span>
                    {activeHighlight.link && (
                      <span className="font-mono-hud inline-flex items-center gap-1 text-[8.5px] text-[var(--phosphor-muted)]">
                        LINK <ArrowUpRight className="h-3 w-3" />
                      </span>
                    )}
                  </div>
                  <h3 className="font-editorial text-[22px] leading-tight text-[var(--phosphor)]">
                    {activeHighlight.cardTitle}
                  </h3>
                  <p className="mt-1 font-mono-raw text-[11px] leading-relaxed text-[var(--phosphor-muted)]">
                    {activeHighlight.cardDesc}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Primary Action Bar */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              onClick={() => {
                sfx.tap();
                onNavigate('projects');
              }}
              className="font-mono-hud cursor-pointer rounded-[4px] border px-4 py-2 text-[10.5px] font-semibold transition-transform hover:-translate-y-0.5"
              style={{
                background: 'var(--accent-badge)',
                borderColor: 'var(--accent-badge)',
                color: 'var(--accent-badge-ink)',
              }}
            >
              [ EXPLORE 12 VHS PROJECTS → ]
            </button>
            <button
              onClick={() => {
                sfx.tap();
                onNavigate('certs');
              }}
              className="font-mono-hud cursor-pointer rounded-[4px] border px-4 py-2 text-[10.5px] text-[var(--phosphor)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{
                background: 'var(--crt-surface)',
                borderColor: 'var(--crt-border)',
              }}
            >
              [ 7× CERTS &amp; IEEE GLOBE ]
            </button>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => sfx.tap()}
              className="font-mono-hud inline-flex items-center gap-1.5 rounded-[4px] border px-4 py-2 text-[10.5px] text-[var(--phosphor-muted)] transition-all hover:-translate-y-0.5 hover:border-[var(--crt-border-strong)] hover:text-[var(--phosphor)]"
              style={{
                background: 'var(--crt-surface)',
                borderColor: 'var(--crt-border)',
              }}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>RESUME PDF ↗</span>
            </a>
          </div>

          {/* Tech Philosophy Strip */}
          <div
            className="mt-1 flex flex-wrap items-center justify-between gap-2 rounded-[5px] border px-3 py-2 font-mono-raw text-[10.5px] text-[var(--phosphor-muted)]"
            style={{
              background: 'var(--crt-recess)',
              borderColor: 'var(--crt-border-subtle)',
            }}
          >
            <code className="text-[var(--phosphor-soft)]">{profile.philosophy}</code>
            <span className="font-mono-hud text-[9px]">PRESS CTRL+K FOR CMD PALETTE</span>
          </div>
        </div>
      </div>
    </div>
  );
};
