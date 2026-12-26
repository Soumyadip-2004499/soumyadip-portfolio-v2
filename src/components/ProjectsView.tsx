import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Grid, Layers } from 'lucide-react';
import {
  archiveProjects,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { ProjectCoverArt } from './ProjectCoverArt';
import { sfx } from '../utils/sfx';

const CATEGORIES: ProjectCategory[] = ['ALL', 'AI / ML', 'CLOUD', 'FULL-STACK', 'VISION & 3D'];

interface ProjectsViewProps {
  onSelectProject: (project: ProjectItem, indexInAll: number) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ onSelectProject }) => {
  const [category, setCategory] = useState<ProjectCategory>('ALL');
  const [activeIdx, setActiveIdx] = useState(0);
  const [showArchive, setShowArchive] = useState(false);

  const filtered = useMemo(
    () => (category === 'ALL' ? projects : projects.filter((p) => p.category === category)),
    [category]
  );

  // Clamp index on category switch
  useEffect(() => {
    setActiveIdx(0);
  }, [category]);

  const count = filtered.length;
  const safeIdx = ((activeIdx % count) + count) % count;
  const activeProject = filtered[safeIdx];

  const stepBy = useCallback(
    (delta: number) => {
      if (count <= 1) return;
      sfx.scrollTick();
      setActiveIdx((prev) => (prev + delta + count) % count);
    },
    [count]
  );

  // Keyboard ← / → support when inside Projects view
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if (e.key === 'ArrowRight') stepBy(1);
      if (e.key === 'ArrowLeft') stepBy(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stepBy]);

  // Smooth wheel scroll throttle
  const wheelLockRef = useRef(0);
  const handleWheel = (e: React.WheelEvent) => {
    if (showArchive) return;
    const now = performance.now();
    if (now - wheelLockRef.current < 220) return;
    const primary = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(primary) > 16) {
      wheelLockRef.current = now;
      stepBy(primary > 0 ? 1 : -1);
    }
  };

  // Drag swipe support
  const dragStartRef = useRef<number | null>(null);
  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartRef.current = e.clientX;
  };
  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartRef.current === null) return;
    const dx = e.clientX - dragStartRef.current;
    dragStartRef.current = null;
    if (Math.abs(dx) > 48) {
      stepBy(dx < 0 ? 1 : -1);
    }
  };

  // Compute circular signed offset for smooth curved arc
  const getOffset = (idx: number) => {
    let diff = idx - safeIdx;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  const openProject = (proj: ProjectItem) => {
    sfx.modalOpen();
    const globalIdx = projects.findIndex((p) => p.id === proj.id);
    onSelectProject(proj, globalIdx === -1 ? 0 : globalIdx);
  };

  return (
    <div
      onWheel={handleWheel}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden px-4 py-4 sm:px-8 sm:py-5"
    >
      {/* Top Filter & Mode Strip */}
      <div className="z-20 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  sfx.tap();
                  setCategory(cat);
                  setShowArchive(false);
                }}
                className="font-mono-hud relative cursor-pointer rounded-[4px] border px-2.5 py-1 text-[9.5px] transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--crt-border)',
                  color: active ? 'var(--accent-badge-ink)' : 'var(--phosphor-muted)',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="proj-cat-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-[3px]"
                    style={{ background: 'var(--accent-badge)' }}
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => {
            sfx.tap();
            setShowArchive((v) => !v);
          }}
          className="font-mono-hud inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border px-3 py-1 text-[9.5px] text-[var(--phosphor-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          style={{
            background: 'var(--crt-surface)',
            borderColor: 'var(--crt-border)',
          }}
        >
          {showArchive ? <Layers className="h-3 w-3" /> : <Grid className="h-3 w-3" />}
          <span>{showArchive ? 'VHS ARC' : 'ARCHIVE GRID'}</span>
        </button>
      </div>

      {/* Main Content: Curved VHS Tape Arc OR Grid Archive */}
      <AnimatePresence mode="wait">
        {!showArchive ? (
          <motion.div
            key="vhs-arc-mode"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-1 flex-col items-center justify-center"
          >
            {/* Arc Stage */}
            <div
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              data-cursor="[SCROLL / DRAG]"
              style={{ touchAction: 'pan-y' }}
              className="relative flex h-[270px] w-full max-w-6xl select-none items-center justify-center overflow-visible sm:h-[345px]"
            >
              {filtered.map((proj, idx) => {
                const offset = getOffset(idx);
                const abs = Math.abs(offset);
                if (abs > 2 && count > 4) return null;

                const isCenter = offset === 0;
                const xSpread = typeof window !== 'undefined' && window.innerWidth < 640 ? 128 : 208;
                const translateX = offset * xSpread;
                const translateY = abs === 0 ? -4 : abs === 1 ? 26 : 74;
                const rotate = offset * 7.2;
                const scale = abs === 0 ? 1 : abs === 1 ? 0.89 : 0.78;
                const opacity = abs === 0 ? 1 : abs === 1 ? 0.76 : 0.38;

                return (
                  <motion.div
                    key={proj.id}
                    animate={{
                      x: translateX,
                      y: translateY,
                      rotate,
                      scale,
                      opacity,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 28, mass: 0.9 }}
                    onClick={() => {
                      if (isCenter) openProject(proj);
                      else {
                        sfx.scrollTick();
                        setActiveIdx(idx);
                      }
                    }}
                    data-cursor={isCenter ? '[OPEN VHS]' : '[CENTER TAPE]'}
                    style={{ zIndex: 20 - abs * 4 }}
                    className="group absolute w-[205px] cursor-pointer sm:w-[238px]"
                  >
                    {/* Physical VHS Cassette Jacket */}
                    <div
                      className="overflow-hidden rounded-[10px] border p-2.5 shadow-2xl transition-colors"
                      style={{
                        background: 'var(--crt-surface)',
                        borderColor: isCenter ? proj.accent : 'var(--crt-border)',
                        boxShadow: isCenter
                          ? `0 22px 50px rgba(0,0,0,0.6), 0 0 0 1px ${proj.accent}55`
                          : '0 14px 32px rgba(0,0,0,0.45)',
                      }}
                    >
                      {/* Cassette Spine Header */}
                      <div className="mb-1.5 flex items-center justify-between font-mono-hud text-[8.5px] text-[var(--phosphor-muted)]">
                        <span style={isCenter ? { color: proj.accent } : undefined}>
                          {proj.tapeCode}
                        </span>
                        <span>{proj.year}</span>
                      </div>
                      {/* Solid Color Tape Bar */}
                      <div
                        className="mb-2 h-[4px] w-full rounded-[1px]"
                        style={{ background: proj.accent }}
                      />
                      {/* Cover Art Window */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[5px] border border-white/10">
                        <ProjectCoverArt project={proj} />
                        {proj.badge && (
                          <span
                            className="font-mono-hud absolute left-2 top-2 rounded-[2px] px-1.5 py-0.5 text-[7.5px] font-bold text-[#0b0c0f]"
                            style={{ background: proj.accent }}
                          >
                            {proj.badge}
                          </span>
                        )}
                      </div>
                      {/* Bottom Cassette Label */}
                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="font-editorial truncate text-[22px] leading-none text-[var(--phosphor)]">
                            {proj.title}
                          </div>
                          <div className="font-mono-hud mt-1 truncate text-[8.5px] text-[var(--phosphor-muted)]">
                            {proj.categoryLabel}
                          </div>
                        </div>
                        {isCenter && (
                          <span
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#0b0c0f]"
                            style={{ background: proj.accent }}
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Center Metadata Readout + Controls */}
            <div className="z-20 mt-2 flex w-full max-w-2xl flex-col items-center text-center">
              <div className="mb-2 flex items-center gap-4">
                <button
                  onClick={() => stepBy(-1)}
                  aria-label="Previous project"
                  className="deck-btn flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--phosphor)] hover:text-[var(--accent)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="font-mono-hud text-[11px] text-[var(--accent)]">
                  {String(safeIdx + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </span>
                <button
                  onClick={() => stepBy(1)}
                  aria-label="Next project"
                  className="deck-btn flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--phosphor)] hover:text-[var(--accent)]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center"
                >
                  <h2 className="font-editorial text-[34px] leading-none text-[var(--phosphor)] sm:text-[42px]">
                    {activeProject.title}
                  </h2>
                  <p className="mt-2 max-w-lg font-mono-raw text-[11.5px] leading-relaxed text-[var(--phosphor-muted)] sm:text-[12.5px]">
                    {activeProject.tagline}
                  </p>
                  <div className="font-mono-hud mt-2 text-[9.5px] text-[var(--phosphor-muted)]">
                    // {activeProject.stack.join(' · ')}
                  </div>
                  <button
                    onClick={() => openProject(activeProject)}
                    className="font-mono-hud mt-3.5 cursor-pointer rounded-[4px] border px-4 py-1.5 text-[10px] font-semibold transition-transform hover:-translate-y-0.5"
                    style={{
                      background: 'var(--accent-badge)',
                      borderColor: 'var(--accent-badge)',
                      color: 'var(--accent-badge-ink)',
                    }}
                  >
                    [ INSPECT {activeProject.tapeCode} SPEC ↗ ]
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          /* ===== Full Archive Grid ===== */
          <motion.div
            key="archive-grid-mode"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="crt-scroll mx-auto mt-4 flex-1 w-full max-w-6xl overflow-y-auto pb-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((proj) => (
                <div
                  key={proj.id}
                  onClick={() => openProject(proj)}
                  data-cursor="[OPEN VHS]"
                  className="group cursor-pointer overflow-hidden rounded-[8px] border p-3 transition-all hover:-translate-y-1"
                  style={{
                    background: 'var(--crt-surface)',
                    borderColor: 'var(--crt-border)',
                  }}
                >
                  <div className="mb-2 flex items-center justify-between font-mono-hud text-[9px] text-[var(--phosphor-muted)]">
                    <span style={{ color: proj.accent }}>{proj.tapeCode}</span>
                    <span>{proj.year}</span>
                  </div>
                  <div className="mb-2.5 h-[3px] w-full" style={{ background: proj.accent }} />
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-white/10">
                    <ProjectCoverArt project={proj} />
                  </div>
                  <h3 className="font-editorial mt-2.5 text-2xl leading-tight text-[var(--phosphor)] group-hover:text-[var(--accent)]">
                    {proj.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 font-mono-raw text-[11px] text-[var(--phosphor-muted)]">
                    {proj.tagline}
                  </p>
                  <div className="font-mono-hud mt-2.5 truncate text-[8.5px] text-[var(--phosphor-muted)]">
                    {proj.stack.slice(0, 4).join(' · ')}
                  </div>
                </div>
              ))}
            </div>

            {/* Extra Repository Shelf */}
            <div className="mt-6 border-t pt-5" style={{ borderColor: 'var(--crt-border)' }}>
              <div className="font-mono-hud mb-3 text-[10px] text-[var(--accent)]">
                [MORE REPOSITORIES // GITHUB ARCHIVE]
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {archiveProjects.map((r) => (
                  <a
                    key={r.name}
                    href={r.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => sfx.tap()}
                    className="flex items-center justify-between gap-2 rounded-[5px] border px-3 py-2.5 transition-colors hover:border-[var(--accent)]"
                    style={{
                      background: 'var(--crt-recess)',
                      borderColor: 'var(--crt-border-subtle)',
                    }}
                  >
                    <div className="min-w-0">
                      <div className="font-mono-hud truncate text-[10px] text-[var(--phosphor)]">
                        {r.name}
                      </div>
                      <div className="font-mono-raw truncate text-[10px] text-[var(--phosphor-muted)]">
                        {r.stack}
                      </div>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--phosphor-muted)]" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Hint */}
      {!showArchive && (
        <div className="font-mono-hud z-20 pt-2 text-center text-[9px] text-[var(--phosphor-muted)]">
          SCROLL / DRAG OR USE ← → KEYS · CLICK CENTER TAPE TO INSPECT
        </div>
      )}
    </div>
  );
};
