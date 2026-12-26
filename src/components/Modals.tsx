import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Cpu,
  ExternalLink,
  FileText,
  Mail,
  X,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import type { ProjectItem } from '../data/projects';
import type { VaultItem } from '../data/certifications';
import type { TechItem } from '../data/stack';
import { profile } from '../data/profile';
import { ProjectCoverArt } from './ProjectCoverArt';
import { sfx } from '../utils/sfx';

/* ================= Shared CRT Jitter Modal Shell ================= */
const CrtDialog: React.FC<{
  onClose: () => void;
  maxWidth?: string;
  children: React.ReactNode;
}> = ({ onClose, maxWidth = 'max-w-3xl', children }) => {
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setSettled(true), 420);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
      style={{ background: 'var(--backdrop-bg)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`${settled ? '' : 'is-crt-jitter '}relative max-h-[88dvh] w-full ${maxWidth} overflow-hidden rounded-[12px] border shadow-2xl flex flex-col`}
        style={{
          background: 'var(--crt-surface)',
          borderColor: 'var(--crt-border-strong)',
        }}
      >
        {children}
      </div>
    </div>
  );
};

/* ================= Project Spec Modal ================= */
export const ProjectModal: React.FC<{
  project: ProjectItem;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}> = ({ project, onClose, onPrev, onNext }) => {
  const [showMetrics, setShowMetrics] = useState(false);

  useEffect(() => {
    setShowMetrics(false);
  }, [project.id]);

  return (
    <CrtDialog onClose={onClose} maxWidth="max-w-3xl">
      {/* Top Bar */}
      <div
        className="flex items-center justify-between border-b px-4 py-3 sm:px-5"
        style={{ borderColor: 'var(--crt-border)' }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              sfx.scrollTick();
              onPrev();
            }}
            aria-label="Previous project"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] border text-[var(--phosphor-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{ borderColor: 'var(--crt-border)' }}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span
            className="font-mono-hud text-[10px] font-semibold"
            style={{ color: project.accent }}
          >
            {project.tapeCode} // {project.year}
          </span>
          <button
            onClick={() => {
              sfx.scrollTick();
              onNext();
            }}
            aria-label="Next project"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] border text-[var(--phosphor-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{ borderColor: 'var(--crt-border)' }}
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          onClick={() => {
            sfx.tap();
            onClose();
          }}
          className="font-mono-hud inline-flex cursor-pointer items-center gap-1 rounded-[4px] border px-2.5 py-1 text-[9.5px] text-[var(--phosphor-muted)] hover:border-[var(--phosphor)] hover:text-[var(--phosphor)]"
          style={{ borderColor: 'var(--crt-border)' }}
        >
          <span>CLOSE</span>
          <X className="h-3 w-3" />
        </button>
      </div>

      {/* Color Tape Bar */}
      <div className="h-[4px] w-full shrink-0" style={{ background: project.accent }} />

      {/* Scrollable Body */}
      <div className="crt-scroll overflow-y-auto p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Media Column */}
          <div className="md:col-span-5">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-white/10 bg-[#08090c]">
              {showMetrics && project.secondaryImage ? (
                <img
                  src={project.secondaryImage}
                  alt={`${project.title} metrics`}
                  className="h-full w-full object-contain bg-white p-1"
                />
              ) : (
                <ProjectCoverArt project={project} />
              )}
            </div>
            {project.secondaryImage && (
              <button
                onClick={() => {
                  sfx.tap();
                  setShowMetrics((s) => !s);
                }}
                className="font-mono-hud mt-2 w-full cursor-pointer rounded-[4px] border py-1.5 text-[9px] text-[var(--accent)] transition-colors hover:bg-[var(--accent-soft)]"
                style={{ borderColor: 'var(--crt-border)' }}
              >
                {showMetrics ? '[ SHOW COVER ART ]' : '[ VIEW R² REGRESSION CHART ]'}
              </button>
            )}
          </div>

          {/* Info Column */}
          <div className="md:col-span-7">
            <div className="font-mono-hud text-[9.5px] text-[var(--phosphor-muted)]">
              {project.categoryLabel} · {project.role}
            </div>
            <h2 className="font-editorial mt-1 text-[34px] leading-[1.04] text-[var(--phosphor)] sm:text-[40px]">
              {project.title}
            </h2>
            <p className="mt-2.5 font-mono-raw text-[12px] leading-relaxed text-[var(--phosphor-soft)]">
              {project.description}
            </p>

            {/* Key Features */}
            <div className="mt-4">
              <div className="font-mono-hud mb-2 text-[9px] text-[var(--accent)]">
                [KEY ENGINEERING HIGHLIGHTS]
              </div>
              <ul className="space-y-1.5">
                {project.features.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 font-mono-raw text-[11.5px] text-[var(--phosphor-muted)]"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ background: project.accent }} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Problem / Solution Grid */}
        <div
          className="mt-5 grid grid-cols-1 gap-3 border-t pt-4 sm:grid-cols-2"
          style={{ borderColor: 'var(--crt-border-subtle)' }}
        >
          <div
            className="rounded-[6px] border p-3"
            style={{ background: 'var(--crt-recess)', borderColor: 'var(--crt-border-subtle)' }}
          >
            <div className="font-mono-hud mb-1 text-[8.5px] text-[var(--phosphor-muted)]">
              PROBLEM
            </div>
            <p className="font-mono-raw text-[11px] leading-relaxed text-[var(--phosphor-soft)]">
              {project.problem}
            </p>
          </div>
          <div
            className="rounded-[6px] border p-3"
            style={{ background: 'var(--crt-recess)', borderColor: 'var(--crt-border-subtle)' }}
          >
            <div className="font-mono-hud mb-1 text-[8.5px]" style={{ color: project.accent }}>
              SOLUTION
            </div>
            <p className="font-mono-raw text-[11px] leading-relaxed text-[var(--phosphor-soft)]">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Stack & CTAs */}
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono-hud rounded-[3px] border px-2 py-0.5 text-[8.5px] text-[var(--phosphor-muted)]"
                style={{ borderColor: 'var(--crt-border)' }}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => sfx.tap()}
                className="font-mono-hud inline-flex items-center gap-1.5 rounded-[4px] border px-3 py-1.5 text-[9.5px] text-[var(--phosphor)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{ borderColor: 'var(--crt-border-strong)' }}
              >
                <GitHubIcon className="h-3 w-3" />
                <span>GITHUB ↗</span>
              </a>
            )}
            {project.paper && (
              <a
                href={project.paper}
                target="_blank"
                rel="noreferrer"
                onClick={() => sfx.tap()}
                className="font-mono-hud inline-flex items-center gap-1.5 rounded-[4px] border px-3 py-1.5 text-[9.5px] text-[var(--phosphor)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{ borderColor: 'var(--crt-border-strong)' }}
              >
                <BookOpen className="h-3 w-3" />
                <span>IEEE ↗</span>
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                onClick={() => sfx.tap()}
                className="font-mono-hud inline-flex items-center gap-1.5 rounded-[4px] px-3 py-1.5 text-[9.5px] font-semibold"
                style={{
                  background: 'var(--accent-badge)',
                  color: 'var(--accent-badge-ink)',
                }}
              >
                <span>VISIT SITE</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </CrtDialog>
  );
};

/* ================= Credential / Publication Modal ================= */
export const VaultModal: React.FC<{
  item: VaultItem;
  onClose: () => void;
}> = ({ item, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [showPdf, setShowPdf] = useState(false);

  const copyId = () => {
    if (!item.credentialId) return;
    navigator.clipboard?.writeText(item.credentialId).catch(() => {});
    setCopied(true);
    sfx.tap();
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <CrtDialog onClose={onClose} maxWidth="max-w-2xl">
      <div
        className="flex items-center justify-between border-b px-5 py-3"
        style={{ borderColor: 'var(--crt-border)' }}
      >
        <span
          className="font-mono-hud text-[10px] font-semibold"
          style={{ color: item.accent }}
        >
          {item.kind} // {item.code}
        </span>
        <button
          onClick={() => {
            sfx.tap();
            onClose();
          }}
          className="font-mono-hud inline-flex cursor-pointer items-center gap-1 rounded-[4px] border px-2.5 py-1 text-[9.5px] text-[var(--phosphor-muted)] hover:text-[var(--phosphor)]"
          style={{ borderColor: 'var(--crt-border)' }}
        >
          <span>CLOSE</span>
          <X className="h-3 w-3" />
        </button>
      </div>
      <div className="h-[4px] w-full shrink-0" style={{ background: item.accent }} />

      {showPdf && item.documentPath ? (
        <div className="flex flex-1 flex-col">
          <div
            className="flex items-center justify-between gap-2 border-b px-4 py-2.5"
            style={{ background: 'var(--crt-recess)', borderColor: 'var(--crt-border)' }}
          >
            <button
              type="button"
              onClick={() => {
                sfx.tap();
                setShowPdf(false);
              }}
              className="font-mono-hud inline-flex cursor-pointer items-center gap-1 rounded-[4px] border px-2.5 py-1 text-[9px] text-[var(--phosphor)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{ borderColor: 'var(--crt-border)' }}
            >
              <ChevronLeft className="h-3 w-3" />
              <span>BACK TO DETAILS</span>
            </button>
            <span className="font-mono-hud hidden truncate text-[9px] text-[var(--phosphor-muted)] sm:inline">
              {item.title}
            </span>
            <a
              href={item.documentPath}
              target="_blank"
              rel="noreferrer"
              onClick={() => sfx.tap()}
              className="font-mono-hud inline-flex items-center gap-1 rounded-[4px] px-2.5 py-1 text-[9px] font-semibold"
              style={{ background: 'var(--accent-badge)', color: 'var(--accent-badge-ink)' }}
            >
              <span>OPEN TAB ↗</span>
            </a>
          </div>
          <div className="h-[68dvh] w-full bg-white">
            <object
              data={`${item.documentPath}#view=FitH`}
              type="application/pdf"
              className="block h-full w-full"
            >
              <iframe
                src={item.documentPath}
                title={item.title}
                className="block h-full w-full border-0"
              />
            </object>
          </div>
        </div>
      ) : (
        <div className="crt-scroll overflow-y-auto p-5 sm:p-6">
          <div className="flex items-start gap-3">
            {item.kind === 'PUBLICATION' ? (
              <BookOpen className="mt-1.5 h-6 w-6 shrink-0" style={{ color: item.accent }} />
            ) : (
              <Award className="mt-1.5 h-6 w-6 shrink-0" style={{ color: item.accent }} />
            )}
            <div>
              <div className="font-mono-hud text-[9.5px] text-[var(--phosphor-muted)]">
                {item.issuer} · {item.date}
              </div>
              <h2 className="font-editorial mt-1 text-[30px] leading-[1.08] text-[var(--phosphor)] sm:text-[36px]">
                {item.title}
              </h2>
            </div>
          </div>

          <p className="mt-4 font-mono-raw text-[12px] leading-relaxed text-[var(--phosphor-soft)]">
            {item.description}
          </p>

          {item.credentialId && (
            <div
              className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[6px] border px-3 py-2"
              style={{ background: 'var(--crt-recess)', borderColor: 'var(--crt-border)' }}
            >
              <div className="min-w-0">
                <div className="font-mono-hud text-[8px] text-[var(--phosphor-muted)]">
                  CREDENTIAL / DOC ID
                </div>
                <div className="font-mono-raw truncate text-[11px] text-[var(--phosphor)]">
                  {item.credentialId}
                </div>
              </div>
              <button
                onClick={copyId}
                className="font-mono-hud inline-flex cursor-pointer items-center gap-1 rounded-[3px] border px-2.5 py-1 text-[8.5px] text-[var(--accent)] hover:bg-[var(--accent-soft)]"
                style={{ borderColor: 'var(--crt-border)' }}
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? 'COPIED' : 'COPY'}</span>
              </button>
            </div>
          )}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.skills.map((s) => (
              <span
                key={s}
                className="font-mono-hud rounded-[3px] border px-2 py-0.5 text-[8.5px] text-[var(--phosphor-muted)]"
                style={{ borderColor: 'var(--crt-border)' }}
              >
                {s}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {item.documentPath && (
              <>
                <button
                  onClick={() => {
                    sfx.tap();
                    setShowPdf(true);
                  }}
                  className="font-mono-hud inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border px-3.5 py-1.5 text-[9.5px] text-[var(--phosphor)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{ borderColor: 'var(--crt-border-strong)' }}
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>PREVIEW CERTIFICATE PDF</span>
                </button>
                <a
                  href={item.documentPath}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sfx.tap()}
                  className="font-mono-hud inline-flex items-center gap-1.5 rounded-[4px] border px-3 py-1.5 text-[9.5px] text-[var(--phosphor-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{ borderColor: 'var(--crt-border)' }}
                >
                  <span>OPEN PDF ↗</span>
                </a>
              </>
            )}
            {item.verifyLink && (
              <a
                href={item.verifyLink}
                target="_blank"
                rel="noreferrer"
                onClick={() => sfx.tap()}
                className="font-mono-hud inline-flex items-center gap-1.5 rounded-[4px] px-3.5 py-1.5 text-[9.5px] font-semibold"
                style={{ background: 'var(--accent-badge)', color: 'var(--accent-badge-ink)' }}
              >
                <span>VERIFY ONLINE</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      )}
    </CrtDialog>
  );
};

/* ================= Tech Stack Modal ================= */
export const StackModal: React.FC<{
  item: TechItem;
  onClose: () => void;
  onOpenProjectByName: (name: string) => void;
}> = ({ item, onClose, onOpenProjectByName }) => {
  return (
    <CrtDialog onClose={onClose} maxWidth="max-w-lg">
      <div
        className="flex items-center justify-between border-b px-5 py-3"
        style={{ borderColor: 'var(--crt-border)' }}
      >
        <span
          className="font-mono-hud text-[10px] font-semibold"
          style={{ color: item.accent }}
        >
          {item.group} // {item.code}
        </span>
        <button
          onClick={() => {
            sfx.tap();
            onClose();
          }}
          className="font-mono-hud inline-flex cursor-pointer items-center gap-1 rounded-[4px] border px-2.5 py-1 text-[9.5px] text-[var(--phosphor-muted)] hover:text-[var(--phosphor)]"
          style={{ borderColor: 'var(--crt-border)' }}
        >
          <span>CLOSE</span>
          <X className="h-3 w-3" />
        </button>
      </div>
      <div className="h-[4px] w-full shrink-0" style={{ background: item.accent }} />

      <div className="p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border"
            style={{ background: 'var(--crt-recess)', borderColor: item.accent }}
          >
            <Cpu className="h-5 w-5" style={{ color: item.accent }} />
          </span>
          <div>
            <div className="font-mono-hud text-[9px] text-[var(--phosphor-muted)]">
              TIER // {item.level}
            </div>
            <h2 className="font-editorial text-[32px] leading-none text-[var(--phosphor)] sm:text-[36px]">
              {item.name}
            </h2>
          </div>
        </div>

        <p className="mt-4 font-mono-raw text-[12px] leading-relaxed text-[var(--phosphor-soft)]">
          {item.summary}
        </p>

        <div className="mt-5">
          <div className="font-mono-hud mb-2 text-[9px] text-[var(--accent)]">
            [USED IN / APPLIED TO]
          </div>
          <div className="flex flex-wrap gap-1.5">
            {item.usedIn.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  sfx.tap();
                  onOpenProjectByName(label);
                }}
                className="font-mono-hud inline-flex cursor-pointer items-center gap-1 rounded-[4px] border px-2.5 py-1 text-[9px] text-[var(--phosphor)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{ background: 'var(--crt-recess)', borderColor: 'var(--crt-border)' }}
              >
                <span>{label}</span>
                <ArrowUpRight className="h-2.5 w-2.5" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </CrtDialog>
  );
};

/* ================= Email Direct Transmission Modal ================= */
export const EmailModal: React.FC<{
  prefill?: { subject?: string; body?: string };
  onClose: () => void;
  onNotify: (msg: string) => void;
}> = ({ prefill, onClose, onNotify }) => {
  const [subject, setSubject] = useState(
    prefill?.subject || 'Internship / AI Engineering Inquiry'
  );
  const [body, setBody] = useState(
    prefill?.body || 'Hey Soumyadip,\n\nI came across your retro CRT portfolio and would love to connect regarding...'
  );
  const [copied, setCopied] = useState(false);

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  const copyAddr = () => {
    navigator.clipboard?.writeText(profile.email).catch(() => {});
    setCopied(true);
    sfx.tap();
    onNotify('Email address copied to clipboard.');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <CrtDialog onClose={onClose} maxWidth="max-w-lg">
      <div
        className="flex items-center justify-between border-b px-5 py-3"
        style={{ borderColor: 'var(--crt-border)' }}
      >
        <span className="font-mono-hud flex items-center gap-2 text-[10px] text-[var(--accent)]">
          <Mail className="h-3.5 w-3.5" />
          <span>DIRECT TRANSMISSION // EMAIL</span>
        </span>
        <button
          onClick={() => {
            sfx.tap();
            onClose();
          }}
          className="font-mono-hud cursor-pointer text-[9.5px] text-[var(--phosphor-muted)] hover:text-[var(--phosphor)]"
        >
          [CLOSE]
        </button>
      </div>

      <div className="space-y-3.5 p-5">
        <div>
          <label className="font-mono-hud mb-1 block text-[8.5px] text-[var(--phosphor-muted)]">
            SEND TO
          </label>
          <input
            type="text"
            readOnly
            value={profile.email}
            className="w-full rounded-[4px] border px-3 py-2 font-mono-raw text-[11.5px] text-[var(--accent)] focus:outline-none"
            style={{ background: 'var(--crt-recess)', borderColor: 'var(--crt-border)' }}
          />
        </div>

        <div>
          <label className="font-mono-hud mb-1 block text-[8.5px] text-[var(--phosphor-muted)]">
            SUBJECT
          </label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-[4px] border px-3 py-2 font-mono-raw text-[11.5px] text-[var(--phosphor)] focus:border-[var(--accent)] focus:outline-none"
            style={{ background: 'var(--crt-recess)', borderColor: 'var(--crt-border)' }}
          />
        </div>

        <div>
          <label className="font-mono-hud mb-1 block text-[8.5px] text-[var(--phosphor-muted)]">
            MESSAGE
          </label>
          <textarea
            rows={5}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full resize-none rounded-[4px] border px-3 py-2 font-mono-raw text-[11.5px] text-[var(--phosphor)] focus:border-[var(--accent)] focus:outline-none"
            style={{ background: 'var(--crt-recess)', borderColor: 'var(--crt-border)' }}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <a
            href={gmailUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => sfx.tap()}
            className="font-mono-hud inline-flex flex-1 items-center justify-center gap-1.5 rounded-[4px] px-4 py-2 text-[10px] font-semibold"
            style={{ background: 'var(--phosphor)', color: 'var(--crt-screen)' }}
          >
            <span>OPEN IN GMAIL ↗</span>
          </a>
          <a
            href={mailtoUrl}
            onClick={() => sfx.tap()}
            className="font-mono-hud inline-flex items-center justify-center rounded-[4px] border px-3 py-2 text-[10px] text-[var(--phosphor-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{ borderColor: 'var(--crt-border)' }}
          >
            MAIL APP
          </a>
          <button
            type="button"
            onClick={copyAddr}
            className="font-mono-hud inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border px-3 py-2 text-[10px] text-[var(--accent)] hover:bg-[var(--accent-soft)]"
            style={{ borderColor: 'var(--crt-border)' }}
          >
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? 'COPIED ✓' : 'COPY ADDRESS'}</span>
          </button>
        </div>
      </div>
    </CrtDialog>
  );
};
