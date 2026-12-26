import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Command,
  Moon,
  Pause,
  Play,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ProfileView, type NavTab } from './components/ProfileView';
import { ProjectsView } from './components/ProjectsView';
import { StackGlobeView } from './components/StackGlobeView';
import { CertsGlobeView } from './components/CertsGlobeView';
import { MusicView } from './components/MusicView';
import { EmailModal, ProjectModal, StackModal, VaultModal } from './components/Modals';
import { CommandPalette } from './components/CommandPalette';
import { CustomCursor } from './components/CustomCursor';
import { HamburgerIcon, MobileMenu } from './components/MobileMenu';
import { projects, type ProjectItem } from './data/projects';
import type { TechItem } from './data/stack';
import type { VaultItem } from './data/certifications';
import { profile } from './data/profile';
import { useTheme } from './context/ThemeContext';
import { useMusic } from './context/MusicContext';
import { sfx } from './utils/sfx';

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

function formatSessionTimer(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}

function getIstClock(): string {
  try {
    return (
      new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date()) + ' IST'
    );
  } catch {
    return '00:00 IST';
  }
}

function tabFromPath(): NavTab {
  if (typeof window === 'undefined') return 'profile';
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/projects') return 'projects';
  if (path === '/stack' || path === '/skills') return 'stack';
  if (path === '/certs' || path === '/design') return 'certs';
  if (path === '/music') return 'music';
  return 'profile';
}

export default function App() {
  const [tab, setTab] = useState<NavTab>(tabFromPath);
  const [sweepKey, setSweepKey] = useState(0);
  const [sessionSec, setSessionSec] = useState(0);
  const [istTime, setIstTime] = useState(getIstClock);
  const [sfxOn, setSfxOn] = useState(() => sfx.isEnabled());
  const [toast, setToast] = useState<string | null>(null);

  // Modals
  const [activeProjectIdx, setActiveProjectIdx] = useState<number | null>(null);
  const [activeTechItem, setActiveTechItem] = useState<TechItem | null>(null);
  const [activeVaultItem, setActiveVaultItem] = useState<VaultItem | null>(null);
  const [emailOpen, setEmailOpen] = useState(false);
  const [emailPrefill, setEmailPrefill] = useState<{ subject?: string; body?: string } | undefined>();
  const [cmdOpen, setCmdOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { theme, toggleTheme } = useTheme();
  const { currentTrack, isPlaying, awaitingAutoplay, togglePlay } = useMusic();

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  const navigate = useCallback(
    (next: NavTab) => {
      if (next === tab) return;
      sfx.tap();
      setTab(next);
      setSweepKey((k) => k + 1);
      const nextUrl = next === 'profile' ? '/' : `/${next}`;
      try {
        window.history.pushState({}, '', nextUrl);
      } catch {
        // ignore
      }
    },
    [tab]
  );

  // Browser back/forward sync
  useEffect(() => {
    const onPop = () => setTab(tabFromPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Session timer & live IST clock
  useEffect(() => {
    const id = window.setInterval(() => {
      setSessionSec((s) => s + 1);
      setIstTime(getIstClock());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Ctrl+K / Cmd+K Command Palette & Konami Code Easter Egg
  useEffect(() => {
    let konamiIdx = 0;
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        sfx.modalOpen();
        setCmdOpen((o) => !o);
        return;
      }
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === KONAMI[konamiIdx]) {
        konamiIdx += 1;
        if (konamiIdx === KONAMI.length) {
          konamiIdx = 0;
          document.documentElement.classList.toggle('konami-mode');
          sfx.konamiChime();
          notify(
            document.documentElement.classList.contains('konami-mode')
              ? 'PHOSPHOR HYPERDRIVE ENABLED'
              : 'PHOSPHOR NORMALIZED'
          );
        }
      } else {
        konamiIdx = 0;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [notify]);

  const toggleSfx = () => {
    const next = !sfxOn;
    sfx.setEnabled(next);
    setSfxOn(next);
    notify(next ? 'UI sound effects enabled.' : 'UI sound effects muted.');
  };

  const openEmail = useCallback((prefill?: { subject?: string; body?: string }) => {
    sfx.modalOpen();
    setEmailPrefill(prefill);
    setEmailOpen(true);
  }, []);

  const handleSelectProject = useCallback((_proj: ProjectItem, idx: number) => {
    setActiveProjectIdx(idx);
  }, []);

  const handleOpenProjectByName = useCallback(
    (name: string) => {
      const needle = name.toLowerCase();
      const idx = projects.findIndex(
        (p) => p.title.toLowerCase() === needle || p.title.toLowerCase().includes(needle)
      );
      if (idx !== -1) {
        setActiveTechItem(null);
        navigate('projects');
        setActiveProjectIdx(idx);
      } else {
        setActiveTechItem(null);
        navigate('certs');
      }
    },
    [navigate]
  );

  const NavBtn: React.FC<{ id: NavTab; label: string }> = ({ id, label }) => {
    const active = tab === id;
    return (
      <button
        type="button"
        onClick={() => navigate(id)}
        className="font-mono-hud relative inline-flex cursor-pointer items-center gap-1.5 px-1 py-1 text-[10px] transition-colors sm:text-[10.5px]"
        style={{
          color: active ? 'var(--phosphor)' : 'var(--phosphor-muted)',
        }}
      >
        {active && (
          <motion.span
            layoutId="nav-active-square"
            transition={{ type: 'spring', stiffness: 460, damping: 32 }}
            className="inline-block h-[7px] w-[7px]"
            style={{ background: 'var(--accent)' }}
          />
        )}
        <span className={active ? 'font-semibold' : 'hover:text-[var(--phosphor)]'}>{label}</span>
      </button>
    );
  };

  return (
    <div className="relative flex h-dvh w-full items-center justify-center p-2 sm:p-3.5 lg:p-4">
      <CustomCursor />

      {/* ===== OUTER CRT MONITOR BEZEL ===== */}
      <div className="crt-shell crt-grid-bg relative flex h-full w-full flex-col overflow-hidden rounded-[24px] sm:rounded-[34px]">
        {/* Persistent CRT Vignette (under HUD chrome) & subtle Scanlines */}
        <div className="crt-vignette absolute inset-0 z-10" />
        <div className="crt-scanlines absolute inset-0 z-40" />

        {/* Tab-switch subtle horizontal sweep flash */}
        {sweepKey > 0 && (
          <div
            key={sweepKey}
            className="scan-sweep-line pointer-events-none absolute inset-x-0 top-0 z-30 h-44"
          />
        )}

        {/* ===== TOP CORNER ✳ THEME RIPPLE BADGE ===== */}
        <button
          type="button"
          onClick={(e) => toggleTheme(e)}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to light paper mode' : 'Switch to dark CRT mode'}
          data-cursor={theme === 'dark' ? '[LIGHT RIPPLE]' : '[DARK RIPPLE]'}
          className="absolute right-4 top-12 z-50 hidden h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] font-bold shadow-lg transition-transform hover:scale-110 active:scale-95 sm:flex"
          style={{
            background: 'var(--accent-badge)',
            color: 'var(--accent-badge-ink)',
          }}
        >
          <span className="animate-slow-spin text-[18px] leading-none">✳</span>
        </button>

        {/* ===== HEADER ===== */}
        {/* Mobile Header (< md): Theme Toggle left · SOUMYADIP dead center · 3-Bar Menu right */}
        <header
          className="relative z-30 grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b px-3.5 py-2.5 md:hidden"
          style={{ borderColor: 'var(--crt-border)' }}
        >
          <div className="flex items-center">
            <button
              type="button"
              onClick={(e) => toggleTheme(e)}
              aria-label="Toggle color theme"
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border text-[var(--phosphor)] transition-transform active:scale-95"
              style={{
                background: 'var(--crt-surface)',
                borderColor: 'var(--crt-border-strong)',
              }}
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>

          <button
            type="button"
            onClick={() => navigate('profile')}
            className="flex cursor-pointer flex-col items-center justify-center focus:outline-none"
          >
            <div className="flex items-center gap-1.5">
              <span
                className="font-editorial flex h-5 w-5 items-center justify-center rounded-[4px] border text-[14px] italic leading-none"
                style={{
                  borderColor: 'var(--accent)',
                  color: 'var(--accent)',
                }}
              >
                S
              </span>
              <span className="text-[12.5px] font-extrabold tracking-[0.14em] text-[var(--phosphor)]">
                {profile.wordmark}
              </span>
            </div>
            <span className="font-mono-hud mt-0.5 text-[7.5px] text-[var(--phosphor-muted)]">
              YEAR · {profile.year}
            </span>
          </button>

          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => {
                sfx.tap();
                setMobileMenuOpen((v) => !v);
              }}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-8 w-9 cursor-pointer items-center justify-center rounded-full border text-[var(--phosphor)] transition-colors active:scale-95"
              style={{
                background: 'var(--crt-surface)',
                borderColor: mobileMenuOpen ? 'var(--accent)' : 'var(--crt-border-strong)',
              }}
            >
              <HamburgerIcon isOpen={mobileMenuOpen} />
            </button>
          </div>
        </header>

        {/* Desktop Header (md+): Completely unchanged */}
        <header
          className="relative z-30 hidden grid-cols-[1fr_auto_1fr] items-center gap-2 border-b px-6 py-3 md:grid"
          style={{ borderColor: 'var(--crt-border)' }}
        >
          {/* Left Navigation */}
          <div className="flex items-center gap-2.5 sm:gap-5">
            <NavBtn id="profile" label="PROFILE" />
            <NavBtn id="projects" label="PROJECTS" />
            <span className="font-mono-raw hidden text-[10px] tracking-[0.12em] text-[var(--phosphor-muted)] lg:inline">
              {formatSessionTimer(sessionSec)}
            </span>
          </div>

          {/* Center Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigate('profile')}
            className="flex cursor-pointer flex-col items-center justify-center focus:outline-none"
          >
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span
                className="font-editorial flex h-5 w-5 items-center justify-center rounded-[4px] border text-[14px] italic leading-none sm:h-6 sm:w-6 sm:text-[16px]"
                style={{
                  borderColor: 'var(--accent)',
                  color: 'var(--accent)',
                }}
              >
                S
              </span>
              <span className="text-[11px] font-extrabold tracking-[0.12em] text-[var(--phosphor)] sm:text-[14px]">
                {profile.wordmark}
              </span>
            </div>
            <span className="font-mono-hud mt-0.5 hidden text-[8px] text-[var(--phosphor-muted)] sm:block">
              YEAR · {profile.year}
            </span>
          </button>

          {/* Right Navigation + Theme Ripple Toggle */}
          <div className="flex items-center justify-end gap-2 sm:gap-3.5 md:gap-4">
            <NavBtn id="stack" label="STACK" />
            <NavBtn id="certs" label="CERTS" />
            <NavBtn id="music" label="MUSIC" />
            <button
              type="button"
              onClick={() => openEmail()}
              className="font-mono-hud hidden cursor-pointer text-[10px] text-[var(--phosphor-muted)] transition-colors hover:text-[var(--accent)] lg:inline"
            >
              EMAIL
            </button>
            <button
              type="button"
              onClick={(e) => toggleTheme(e)}
              aria-label="Toggle color theme"
              data-cursor={theme === 'dark' ? '[LIGHT MODE]' : '[DARK MODE]'}
              className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border text-[var(--phosphor)] transition-all hover:scale-105 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{
                background: 'var(--crt-surface)',
                borderColor: 'var(--crt-border-strong)',
              }}
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </header>

        {/* ===== MAIN ANIMATED VIEW STAGE ===== */}
        <main className="relative z-20 flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, scale: 0.986, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.988, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              {tab === 'profile' && (
                <ProfileView
                  onNavigate={navigate}
                  onOpenEmail={openEmail}
                  onNotify={notify}
                />
              )}
              {tab === 'projects' && (
                <ProjectsView onSelectProject={handleSelectProject} />
              )}
              {tab === 'stack' && (
                <StackGlobeView onSelectTech={setActiveTechItem} />
              )}
              {tab === 'certs' && (
                <CertsGlobeView onSelectVaultItem={setActiveVaultItem} />
              )}
              {tab === 'music' && <MusicView />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* ===== PERSISTENT FOOTER HUD ===== */}
        <footer
          className="relative z-30 flex items-center justify-between gap-2 border-t px-3.5 py-2 sm:px-6"
          style={{ borderColor: 'var(--crt-border)' }}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono-raw text-[10px] tracking-[0.12em] text-[var(--phosphor-muted)]">
              {istTime}
            </span>
            <button
              type="button"
              onClick={toggleSfx}
              aria-label={sfxOn ? 'Mute UI SFX' : 'Enable UI SFX'}
              title={sfxOn ? 'UI SFX On' : 'UI SFX Muted'}
              className="flex cursor-pointer items-center gap-1 text-[var(--phosphor-muted)] transition-colors hover:text-[var(--accent)]"
            >
              {sfxOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                sfx.modalOpen();
                setCmdOpen(true);
              }}
              className="font-mono-hud hidden cursor-pointer items-center gap-1 rounded-[3px] border px-1.5 py-0.5 text-[8.5px] text-[var(--phosphor-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:inline-flex"
              style={{ borderColor: 'var(--crt-border)' }}
            >
              <Command className="h-2.5 w-2.5" />
              <span>K</span>
            </button>
          </div>

          {/* Persistent Mini Music Player */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause music' : 'Play music'}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] border text-[var(--phosphor)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{
                background: 'var(--crt-surface)',
                borderColor: 'var(--crt-border)',
              }}
            >
              {isPlaying ? (
                <Pause className="h-3 w-3 fill-current" />
              ) : (
                <Play className="ml-0.5 h-3 w-3 fill-current" />
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate('music')}
              className="font-mono-hud flex max-w-[155px] cursor-pointer items-center gap-2 rounded-[4px] border px-2.5 py-1 text-[9.5px] text-[var(--phosphor)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:max-w-[260px]"
              style={{
                background: 'var(--crt-surface)',
                borderColor: isPlaying ? 'var(--accent)' : 'var(--crt-border)',
              }}
            >
              <div
                className={`wave-bars flex items-end gap-[2px] text-[var(--accent)] ${
                  isPlaying ? 'is-active' : 'opacity-40'
                }`}
              >
                <span className="wave-bar !h-2.5" style={{ animationDelay: '0s' }} />
                <span className="wave-bar !h-2.5" style={{ animationDelay: '0.2s' }} />
                <span className="wave-bar !h-2.5" style={{ animationDelay: '0.36s' }} />
              </div>
              <span className="truncate">
                {awaitingAutoplay && !isPlaying
                  ? `${currentTrack.title} · TAP`
                  : currentTrack.title}
              </span>
            </button>
          </div>
        </footer>

        {/* Subtle CRT Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="font-mono-hud pointer-events-none fixed bottom-16 left-1/2 z-[115] -translate-x-1/2 rounded-[4px] border px-3.5 py-1.5 text-[9.5px] shadow-xl"
              style={{
                background: 'var(--accent-badge)',
                borderColor: 'var(--accent-badge)',
                color: 'var(--accent-badge-ink)',
              }}
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Expanding Framed Navigation Overlay */}
      <MobileMenu
        open={mobileMenuOpen}
        activeTab={tab}
        istTime={istTime}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={navigate}
        onOpenEmail={() => openEmail()}
      />

      {/* ===== MODALS & COMMAND PALETTE ===== */}
      {activeProjectIdx !== null && (
        <ProjectModal
          project={projects[activeProjectIdx]}
          onClose={() => setActiveProjectIdx(null)}
          onPrev={() =>
            setActiveProjectIdx((prev) =>
              prev === null ? 0 : (prev - 1 + projects.length) % projects.length
            )
          }
          onNext={() =>
            setActiveProjectIdx((prev) =>
              prev === null ? 0 : (prev + 1) % projects.length
            )
          }
        />
      )}

      {activeTechItem && (
        <StackModal
          item={activeTechItem}
          onClose={() => setActiveTechItem(null)}
          onOpenProjectByName={handleOpenProjectByName}
        />
      )}

      {activeVaultItem && (
        <VaultModal item={activeVaultItem} onClose={() => setActiveVaultItem(null)} />
      )}

      {emailOpen && (
        <EmailModal
          prefill={emailPrefill}
          onClose={() => setEmailOpen(false)}
          onNotify={notify}
        />
      )}

      {cmdOpen && (
        <CommandPalette
          onClose={() => setCmdOpen(false)}
          onNavigate={navigate}
          onSelectProject={handleSelectProject}
          onSelectTech={setActiveTechItem}
          onSelectVault={setActiveVaultItem}
          onOpenEmail={() => openEmail()}
        />
      )}
    </div>
  );
}
