import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Cpu,
  Disc3,
  FileText,
  Film,
  Mail,
  Moon,
  Search,
  Sun,
  User,
} from 'lucide-react';
import { projects, type ProjectItem } from '../data/projects';
import { vaultItems, type VaultItem } from '../data/certifications';
import { stackItems, type TechItem } from '../data/stack';
import { profile } from '../data/profile';
import { useTheme } from '../context/ThemeContext';
import { useMusic } from '../context/MusicContext';
import type { NavTab } from './ProfileView';
import { sfx } from '../utils/sfx';

interface ActionItem {
  id: string;
  group: string;
  label: string;
  sub?: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<{
  onClose: () => void;
  onNavigate: (tab: NavTab) => void;
  onSelectProject: (p: ProjectItem, idx: number) => void;
  onSelectTech: (t: TechItem) => void;
  onSelectVault: (v: VaultItem) => void;
  onOpenEmail: () => void;
}> = ({ onClose, onNavigate, onSelectProject, onSelectTech, onSelectVault, onOpenEmail }) => {
  const [query, setQuery] = useState('');
  const { theme, toggleTheme } = useTheme();
  const { togglePlay, isPlaying } = useMusic();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const actions = useMemo<ActionItem[]>(() => {
    const base: ActionItem[] = [
      {
        id: 'nav-profile',
        group: 'NAVIGATION',
        label: 'Go to Profile',
        sub: 'Bio, experience & quick note',
        icon: <User className="h-3.5 w-3.5" />,
        run: () => onNavigate('profile'),
      },
      {
        id: 'nav-projects',
        group: 'NAVIGATION',
        label: 'Go to Projects (VHS Arc)',
        sub: '12 featured builds & archive',
        icon: <Film className="h-3.5 w-3.5" />,
        run: () => onNavigate('projects'),
      },
      {
        id: 'nav-stack',
        group: 'NAVIGATION',
        label: 'Go to Tech Stack Globe',
        sub: `${stackItems.length} skills & tools in 3D view`,
        icon: <Cpu className="h-3.5 w-3.5" />,
        run: () => onNavigate('stack'),
      },
      {
        id: 'nav-certs',
        group: 'NAVIGATION',
        label: 'Go to Certs & IEEE Globe',
        sub: '7× verified credentials & PDFs',
        icon: <Award className="h-3.5 w-3.5" />,
        run: () => onNavigate('certs'),
      },
      {
        id: 'nav-music',
        group: 'NAVIGATION',
        label: 'Go to Music Turntable',
        sub: '11 full-length local tracks',
        icon: <Disc3 className="h-3.5 w-3.5" />,
        run: () => onNavigate('music'),
      },
      {
        id: 'act-theme',
        group: 'SYSTEM',
        label: theme === 'dark' ? 'Switch to Light Paper Mode' : 'Switch to Dark CRT Mode',
        sub: 'Radial screen transition',
        icon: theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />,
        run: () => toggleTheme(),
      },
      {
        id: 'act-music',
        group: 'SYSTEM',
        label: isPlaying ? 'Pause Turntable Audio' : 'Play Turntable Audio',
        icon: <Disc3 className="h-3.5 w-3.5" />,
        run: () => togglePlay(),
      },
      {
        id: 'act-email',
        group: 'SYSTEM',
        label: 'Compose Direct Email',
        sub: profile.email,
        icon: <Mail className="h-3.5 w-3.5" />,
        run: () => onOpenEmail(),
      },
      {
        id: 'act-resume',
        group: 'SYSTEM',
        label: 'Open Resume PDF',
        icon: <FileText className="h-3.5 w-3.5" />,
        run: () => window.open(profile.resumeUrl, '_blank', 'noreferrer'),
      },
    ];

    projects.forEach((p, idx) => {
      base.push({
        id: `proj-${p.id}`,
        group: 'PROJECTS',
        label: `${p.tapeCode} · ${p.title}`,
        sub: p.categoryLabel,
        icon: <Film className="h-3.5 w-3.5" />,
        run: () => {
          onNavigate('projects');
          onSelectProject(p, idx);
        },
      });
    });

    stackItems.forEach((t) => {
      base.push({
        id: `stack-${t.id}`,
        group: 'TECH STACK',
        label: t.name,
        sub: `${t.group} · ${t.level}`,
        icon: <Cpu className="h-3.5 w-3.5" />,
        run: () => {
          onNavigate('stack');
          onSelectTech(t);
        },
      });
    });

    vaultItems.forEach((v) => {
      base.push({
        id: `vault-${v.id}`,
        group: 'CERTIFICATIONS & PAPERS',
        label: v.title,
        sub: v.issuer,
        icon: <Award className="h-3.5 w-3.5" />,
        run: () => {
          onNavigate('certs');
          onSelectVault(v);
        },
      });
    });

    return base;
  }, [theme, isPlaying, onNavigate, onSelectProject, onSelectTech, onSelectVault, onOpenEmail, toggleTheme, togglePlay]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions.slice(0, 14);
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.sub?.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-[110] flex items-start justify-center p-4 pt-[12vh]"
      style={{ background: 'var(--backdrop-bg)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="is-crt-jitter w-full max-w-xl overflow-hidden rounded-[10px] border shadow-2xl"
        style={{
          background: 'var(--crt-surface)',
          borderColor: 'var(--crt-border-strong)',
        }}
      >
        <div
          className="flex items-center gap-2.5 border-b px-4 py-3"
          style={{ borderColor: 'var(--crt-border)' }}
        >
          <Search className="h-4 w-4 shrink-0 text-[var(--accent)]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, certs, tabs, commands..."
            className="w-full bg-transparent font-mono-raw text-[12.5px] text-[var(--phosphor)] placeholder:text-[var(--phosphor-muted)] focus:outline-none"
          />
          <span className="font-mono-hud rounded-[3px] border px-1.5 py-0.5 text-[8px] text-[var(--phosphor-muted)]" style={{ borderColor: 'var(--crt-border)' }}>
            ESC
          </span>
        </div>

        <div className="crt-scroll max-h-[340px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center font-mono-hud text-[10px] text-[var(--phosphor-muted)]">
              NO MATCHING SIGNALS FOUND
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  sfx.tap();
                  item.run();
                  onClose();
                }}
                className="flex w-full cursor-pointer items-center gap-3 rounded-[6px] px-3 py-2 text-left transition-colors hover:bg-[var(--accent-soft)]"
              >
                <span className="text-[var(--accent)]">{item.icon}</span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12.5px] font-medium text-[var(--phosphor)]">
                    {item.label}
                  </div>
                  {item.sub && (
                    <div className="font-mono-raw truncate text-[10px] text-[var(--phosphor-muted)]">
                      {item.sub}
                    </div>
                  )}
                </div>
                <span className="font-mono-hud shrink-0 text-[8px] text-[var(--phosphor-muted)]">
                  {item.group}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
