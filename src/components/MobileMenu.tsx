import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, FileText, Moon, Sun, X } from 'lucide-react';
import type { NavTab } from './ProfileView';
import { profile } from '../data/profile';
import { useTheme } from '../context/ThemeContext';
import { sfx } from '../utils/sfx';

interface MobileMenuProps {
  open: boolean;
  activeTab: NavTab;
  istTime: string;
  onClose: () => void;
  onNavigate: (tab: NavTab) => void;
  onOpenEmail: () => void;
}

const MENU_ITEMS: {
  id: NavTab | 'email';
  code: string;
  label: string;
  desc: string;
}[] = [
  { id: 'profile', code: '01', label: 'Profile', desc: 'Bio, highlights & quick note' },
  { id: 'projects', code: '02', label: 'Projects', desc: '12 VHS builds & archive' },
  { id: 'stack', code: '03', label: 'Tech Stack', desc: '26 skills in 3D globe' },
  { id: 'certs', code: '04', label: 'Certifications', desc: '7× certs, IEEE & PDFs' },
  { id: 'music', code: '05', label: 'Music', desc: 'Turntable & 11 full tracks' },
  { id: 'email', code: '06', label: 'Email', desc: 'Direct transmission' },
];

export const HamburgerIcon: React.FC<{ isOpen: boolean }> = ({ isOpen }) => (
  <div className="pointer-events-none relative flex h-3.5 w-[18px] flex-col items-center justify-between">
    <motion.span
      animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="h-[1.8px] w-full origin-center rounded-full bg-current"
    />
    <motion.span
      animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
      transition={{ duration: 0.16 }}
      className="h-[1.8px] w-full origin-center rounded-full bg-current"
    />
    <motion.span
      animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="h-[1.8px] w-full origin-center rounded-full bg-current"
    />
  </div>
);

export const MobileMenu: React.FC<MobileMenuProps> = ({
  open,
  activeTab,
  istTime,
  onClose,
  onNavigate,
  onOpenEmail,
}) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  // Lock body scroll & close on Escape while menu is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  const handleSelect = (id: NavTab | 'email') => {
    sfx.tap();
    onClose();
    window.setTimeout(() => {
      if (id === 'email') onOpenEmail();
      else onNavigate(id);
    }, 180);
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-[99990] flex items-center justify-center p-3 select-none md:hidden"
        >
          {/* Blurred Dim Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 backdrop-blur-md"
            style={{ background: 'var(--backdrop-bg)' }}
          />

          {/* Framed Expanding Menu Card (originates from top-right 3-bar button -> center) */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.14,
              x: 56,
              y: -44,
              borderRadius: '40px',
            }}
            animate={{
              opacity: 1,
              scale: 1,
              x: 0,
              y: 0,
              borderRadius: '26px',
            }}
            exit={{
              opacity: 0,
              scale: 0.16,
              x: 56,
              y: -44,
              borderRadius: '40px',
              transition: { duration: 0.26, ease: [0.32, 0, 0.67, 0] },
            }}
            transition={{
              duration: 0.52,
              ease: [0.16, 1, 0.3, 1], // fluid power4.out curve inspired by earlier portfolio
            }}
            style={{
              transformOrigin: 'top right',
              background: isDark ? '#101116' : '#f7f4ec',
              color: 'var(--phosphor)',
              borderColor: 'var(--crt-border-strong)',
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 flex max-h-[90dvh] w-full max-w-md flex-col overflow-hidden border shadow-2xl"
          >
            {/* Subtle CRT scanlines + dot grid inside menu card */}
            <div className="crt-grid-bg pointer-events-none absolute inset-0 opacity-60" />
            <div className="crt-scanlines pointer-events-none absolute inset-0" />

            {/* Top VHS spectrum stripe */}
            <div className="vhs-spectrum relative z-20 shrink-0 !rounded-none">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>

            {/* Menu Header */}
            <div
              className="relative z-20 flex shrink-0 items-center justify-between border-b px-5 py-4"
              style={{ borderColor: 'var(--crt-border)' }}
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 animate-pulse rounded-full"
                  style={{ background: 'var(--accent)' }}
                />
                <span className="font-mono-hud text-[9.5px] font-semibold text-[var(--phosphor-muted)]">
                  {profile.wordmark} // NAVIGATE
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => toggleTheme(e)}
                  aria-label="Toggle color theme"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border text-[var(--phosphor)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{ background: 'var(--crt-recess)', borderColor: 'var(--crt-border)' }}
                >
                  {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sfx.tap();
                    onClose();
                  }}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border text-[var(--phosphor)] transition-transform duration-300 hover:rotate-90 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{ background: 'var(--crt-recess)', borderColor: 'var(--crt-border)' }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Navigation Items List */}
            <div className="crt-scroll relative z-20 flex-1 overflow-y-auto px-5 py-4">
              <div className="flex flex-col">
                {MENU_ITEMS.map((item, i) => {
                  const isActive = item.id !== 'email' && activeTab === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.1 + i * 0.045,
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={() => handleSelect(item.id)}
                      className="group flex w-full cursor-pointer items-center justify-between border-b py-3 text-left transition-colors"
                      style={{ borderColor: 'var(--crt-border-subtle)' }}
                    >
                      <div className="flex min-w-0 items-baseline gap-3.5">
                        <span
                          className="font-mono-hud shrink-0 text-[10px] font-bold"
                          style={{ color: isActive ? 'var(--accent)' : 'var(--phosphor-muted)' }}
                        >
                          {item.code}
                        </span>
                        <div className="min-w-0">
                          <span
                            className="font-editorial block text-[30px] leading-[1.02] transition-transform duration-200 group-active:translate-x-1"
                            style={{ color: isActive ? 'var(--accent)' : 'var(--phosphor)' }}
                          >
                            {item.label}
                          </span>
                          <span className="font-mono-raw mt-0.5 block text-[10px] text-[var(--phosphor-muted)]">
                            {item.desc}
                          </span>
                        </div>
                      </div>
                      <span
                        className="ml-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors"
                        style={{
                          borderColor: isActive ? 'var(--accent)' : 'var(--crt-border)',
                          background: isActive ? 'var(--accent-soft)' : 'transparent',
                          color: isActive ? 'var(--accent)' : 'var(--phosphor-muted)',
                        }}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Quick Resume Strip */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36, duration: 0.38 }}
                className="mt-4 flex items-center justify-between gap-2 rounded-[10px] border p-3"
                style={{ background: 'var(--crt-recess)', borderColor: 'var(--crt-border)' }}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <FileText className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div className="min-w-0">
                    <div className="font-mono-hud truncate text-[9.5px] font-semibold text-[var(--phosphor)]">
                      RESUME PDF
                    </div>
                    <div className="font-mono-raw truncate text-[9.5px] text-[var(--phosphor-muted)]">
                      AI · Cloud · DevOps
                    </div>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={onClose}
                    className="font-mono-hud rounded-[5px] border px-2.5 py-1.5 text-[9px] text-[var(--phosphor)]"
                    style={{ borderColor: 'var(--crt-border-strong)' }}
                  >
                    VIEW
                  </a>
                  <a
                    href={profile.resumeUrl}
                    download="Soumyadip_Resume.pdf"
                    onClick={onClose}
                    className="font-mono-hud inline-flex items-center gap-1 rounded-[5px] px-2.5 py-1.5 text-[9px] font-semibold"
                    style={{ background: 'var(--accent-badge)', color: 'var(--accent-badge-ink)' }}
                  >
                    <Download className="h-3 w-3" />
                    PDF
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Menu Footer */}
            <div
              className="relative z-20 flex shrink-0 items-center justify-between border-t px-5 py-3 font-mono-hud text-[8.5px] text-[var(--phosphor-muted)]"
              style={{ borderColor: 'var(--crt-border)' }}
            >
              <span>{istTime}</span>
              <span className="text-[var(--accent)]">● ONLINE // {profile.year}</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
