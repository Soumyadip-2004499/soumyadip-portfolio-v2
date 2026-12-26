import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ListMusic,
  Loader2,
  Pause,
  Play,
} from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import { sfx } from '../utils/sfx';

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

// Physical tonearm angles (SVG clockwise-positive around pivot (74, 30))
const ARM_PARKED = -16;
const ARM_OUTER_GROOVE = 16;
const ARM_INNER_GROOVE = 38;
const ARM_DROP_THRESHOLD = 11; // >= 11deg counts as on the record; < 11deg lifts off & pauses
const ARM_MIN = -22;
const ARM_MAX = 40;

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export const MusicView: React.FC = () => {
  const {
    tracks,
    currentIndex,
    currentTrack,
    isPlaying,
    isLoading,
    streamError,
    volume,
    elapsed,
    duration,
    drawerOpen,
    togglePlay,
    play,
    pause,
    selectTrack,
    nextTrack,
    prevTrack,
    setVolume,
    seek,
    setDrawerOpen,
  } = useMusic();

  // Separate wheel visual focus index synced to active playing track so users can spin the arc freely before picking
  const [wheelIdx, setWheelIdx] = useState(currentIndex);
  useEffect(() => {
    setWheelIdx(currentIndex);
  }, [currentIndex]);

  const count = tracks.length;
  const spinBy = useCallback(
    (delta: number) => {
      sfx.scrollTick();
      setWheelIdx((prev) => (prev + delta + count) % count);
    },
    [count]
  );

  // Wheel scroll throttle on circular arc
  const wheelLockRef = useRef(0);
  const onArcWheel = (e: React.WheelEvent) => {
    e.stopPropagation();
    const now = performance.now();
    if (now - wheelLockRef.current < 130) return;
    if (Math.abs(e.deltaY) > 10) {
      wheelLockRef.current = now;
      spinBy(e.deltaY > 0 ? 1 : -1);
    }
  };

  // Drag spin on circular arc
  const arcDragRef = useRef<number | null>(null);
  const onArcPointerDown = (e: React.PointerEvent) => {
    arcDragRef.current = e.clientY;
  };
  const onArcPointerUp = (e: React.PointerEvent) => {
    if (arcDragRef.current === null) return;
    const dy = arcDragRef.current - e.clientY;
    arcDragRef.current = null;
    if (Math.abs(dy) > 36) {
      spinBy(dy > 0 ? 1 : -1);
    }
  };

  // Keyboard ↑ / ↓ support on Music view
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if (e.key === 'ArrowDown') spinBy(1);
      if (e.key === 'ArrowUp') spinBy(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [spinBy]);

  // Circular signed offset
  const getOffset = (idx: number) => {
    let diff = idx - wheelIdx;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  // Rotary volume knob drag handler
  const knobDragRef = useRef<{ startY: number; startVol: number } | null>(null);
  const onKnobPointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    knobDragRef.current = { startY: e.clientY, startVol: volume };
  };
  const onKnobPointerMove = (e: React.PointerEvent) => {
    if (!knobDragRef.current) return;
    const dy = knobDragRef.current.startY - e.clientY;
    setVolume(knobDragRef.current.startVol + dy / 120);
  };
  const onKnobPointerUp = () => {
    knobDragRef.current = null;
  };
  const onKnobWheel = (e: React.WheelEvent) => {
    e.stopPropagation();
    setVolume(volume + (e.deltaY < 0 ? 0.05 : -0.05));
  };

  // Mobile horizontal touch/pointer drag state (STRICTLY for < lg mobile carousel)
  const [mobileDragX, setMobileDragX] = useState(0);
  const [showMobileQueueList, setShowMobileQueueList] = useState(false);
  const lastMobileDragEndRef = useRef(0);
  const mobileDragRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    moved: boolean;
    lastX: number;
  } | null>(null);

  const onMobilePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    mobileDragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      moved: false,
      lastX: e.clientX,
    };
    setMobileDragX(0);
  };

  const onMobilePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = mobileDragRef.current;
    if (!d || !d.active || e.pointerId !== d.pointerId) return;
    const dx = e.clientX - d.startX;
    d.lastX = e.clientX;
    if (Math.abs(dx) > 6) d.moved = true;
    // Gentle resistance when dragging far past one slot
    setMobileDragX(Math.max(-140, Math.min(140, dx)));
  };

  const onMobilePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = mobileDragRef.current;
    if (!d || !d.active || e.pointerId !== d.pointerId) return;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    const dx = d.lastX - d.startX;
    const wasDrag = d.moved;
    mobileDragRef.current = null;
    setMobileDragX(0);

    if (wasDrag) {
      lastMobileDragEndRef.current = performance.now();
    }

    if (wasDrag && Math.abs(dx) > 36) {
      // Swipe left -> next song, swipe right -> prev song; AUTO-SWITCH & PLAY immediately!
      const steps = Math.max(1, Math.round(Math.abs(dx) / 90));
      const delta = dx < 0 ? steps : -steps;
      const nextIdx = ((currentIndex + delta) % count + count) % count;
      setWheelIdx(nextIdx);
      selectTrack(nextIdx, true);
    }
  };

  // Dial rotation angle: -135deg (0%) -> +135deg (100%)
  const knobAngle = -135 + volume * 270;
  const pct = Math.round(volume * 100);
  const progressPct = duration > 0 ? Math.min(100, (elapsed / duration) * 100) : 0;

  // Accurate pixel-perfect click & drag scrubber state (measured strictly on inner bar)
  const scrubTrackRef = useRef<HTMLDivElement | null>(null);
  const [scrubRatio, setScrubRatio] = useState<number | null>(null);
  const scrubActiveRef = useRef(false);

  const ratioFromScrubPointer = (clientX: number): number => {
    const el = scrubTrackRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return 0;
    return clamp((clientX - rect.left) / rect.width, 0, 1);
  };

  const onScrubPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!duration) return;
    e.stopPropagation();
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    scrubActiveRef.current = true;
    const ratio = ratioFromScrubPointer(e.clientX);
    setScrubRatio(ratio);
  };

  const onScrubPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!scrubActiveRef.current || !duration) return;
    e.stopPropagation();
    setScrubRatio(ratioFromScrubPointer(e.clientX));
  };

  const onScrubPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!scrubActiveRef.current) return;
    e.stopPropagation();
    scrubActiveRef.current = false;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
    const ratio = ratioFromScrubPointer(e.clientX);
    setScrubRatio(null);
    if (duration > 0) {
      seek(ratio * duration);
    }
  };

  const displayProgressPct = scrubRatio !== null ? scrubRatio * 100 : progressPct;
  const displayElapsedSec =
    scrubRatio !== null && duration > 0 ? scrubRatio * duration : elapsed;

  // Interactive draggable tonearm physics
  const armSvgRef = useRef<SVGSVGElement | null>(null);
  const [dragArmAngle, setDragArmAngle] = useState<number | null>(null);
  const armDragMetaRef = useRef<{
    active: boolean;
    pointerId: number;
    startAngle: number;
    startTime: number;
    movedDeg: number;
    lastAngle: number;
    pausedDuringDrag: boolean;
  } | null>(null);

  // When playing naturally, track slowly from outer groove (16°) -> inner groove (38°)
  const trackRatio = duration > 0 ? clamp(elapsed / duration, 0, 1) : 0;
  const restingArmAngle = isPlaying
    ? ARM_OUTER_GROOVE + trackRatio * (ARM_INNER_GROOVE - ARM_OUTER_GROOVE)
    : ARM_PARKED;
  const armAngle = dragArmAngle !== null ? dragArmAngle : restingArmAngle;

  // Live preview time inside pivot hub while scrubbing over grooves
  const isOverRecord = armAngle >= ARM_DROP_THRESHOLD;
  const previewRatio = clamp(
    (armAngle - ARM_OUTER_GROOVE) / (ARM_INNER_GROOVE - ARM_OUTER_GROOVE),
    0,
    1
  );
  const hubDisplaySec =
    dragArmAngle !== null && isOverRecord && duration > 0
      ? previewRatio * duration
      : elapsed;

  const angleFromPointer = (clientX: number, clientY: number): number => {
    const svg = armSvgRef.current;
    if (!svg) return restingArmAngle;
    const rect = svg.getBoundingClientRect();
    // Convert viewport pointer to SVG viewBox (110 × 210)
    const px = ((clientX - rect.left) / rect.width) * 110;
    const py = ((clientY - rect.top) / rect.height) * 210;
    const dx = px - 74;
    const dy = py - 30;
    const rawDeg = (Math.atan2(-dx, dy) * 180) / Math.PI;
    return clamp(rawDeg, ARM_MIN, ARM_MAX);
  };

  const onArmPointerDown = (e: React.PointerEvent<SVGGElement>) => {
    e.stopPropagation();
    e.preventDefault();
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    const startAngle = restingArmAngle;
    armDragMetaRef.current = {
      active: true,
      pointerId: e.pointerId,
      startAngle,
      startTime: performance.now(),
      movedDeg: 0,
      lastAngle: startAngle,
      pausedDuringDrag: false,
    };
    setDragArmAngle(startAngle);
  };

  const onArmPointerMove = (e: React.PointerEvent<SVGGElement>) => {
    const meta = armDragMetaRef.current;
    if (!meta || !meta.active || e.pointerId !== meta.pointerId) return;
    e.stopPropagation();
    const nextAngle = angleFromPointer(e.clientX, e.clientY);
    meta.movedDeg = Math.max(meta.movedDeg, Math.abs(nextAngle - meta.startAngle));
    meta.lastAngle = nextAngle;
    setDragArmAngle(nextAngle);

    // Real-time feedback: lifting needle off the record stops audio immediately!
    if (nextAngle < ARM_DROP_THRESHOLD && isPlaying && !meta.pausedDuringDrag) {
      meta.pausedDuringDrag = true;
      sfx.scrollTick();
      pause();
    }
  };

  const onArmPointerUp = (e: React.PointerEvent<SVGGElement>) => {
    const meta = armDragMetaRef.current;
    if (!meta || !meta.active || e.pointerId !== meta.pointerId) return;
    e.stopPropagation();
    try {
      (e.currentTarget as Element).releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
    const elapsedMs = performance.now() - meta.startTime;
    const finalAngle = meta.lastAngle;
    const isQuickClick = meta.movedDeg < 4.5 && elapsedMs < 240;
    armDragMetaRef.current = null;
    setDragArmAngle(null);

    if (isQuickClick) {
      togglePlay();
      return;
    }

    if (finalAngle >= ARM_DROP_THRESHOLD) {
      // Dropped onto vinyl groove — seek directly to that groove & play!
      const ratio = clamp(
        (finalAngle - ARM_OUTER_GROOVE) / (ARM_INNER_GROOVE - ARM_OUTER_GROOVE),
        0,
        1
      );
      if (duration > 0) {
        seek(ratio * duration);
      }
      sfx.needleDrop();
      play();
    } else {
      // Moved off the record — ensure paused and glide back to parked rest post
      if (isPlaying) sfx.scrollTick();
      pause();
    }
  };

  return (
    <div className="crt-scroll relative flex h-full w-full flex-col items-center justify-start overflow-y-auto px-4 py-4 sm:px-8 lg:justify-center lg:overflow-hidden">
      <div className="relative flex w-full max-w-6xl flex-col items-center justify-center gap-6 lg:flex-row lg:gap-0">
        {/* ===== DESKTOP CIRCULAR ARC PLAYLIST WHEEL (Hugs Left Curve of Turntable) ===== */}
        <AnimatePresence>
          {drawerOpen && (
            <motion.div
              key="desktop-circular-arc"
              initial={{ opacity: 0, x: -36, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -36, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              onWheel={onArcWheel}
              onPointerDown={onArcPointerDown}
              onPointerUp={onArcPointerUp}
              data-cursor="[SPIN PLAYLIST]"
              className="relative hidden h-[490px] w-[420px] shrink-0 select-none items-center lg:flex lg:-mr-6"
            >
              {/* Subtle Circular Orbit Track Guide */}
              <svg
                viewBox="0 0 420 490"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="515"
                  cy="245"
                  r="410"
                  fill="none"
                  stroke="var(--crt-border)"
                  strokeDasharray="4 6"
                  strokeWidth="1"
                  opacity="0.7"
                />
                <circle
                  cx="515"
                  cy="245"
                  r="392"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1"
                  opacity="0.16"
                />
              </svg>

              {/* Top & Bottom Arc Spin Controls + Counter */}
              <div className="absolute left-6 top-2 z-30 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => spinBy(-1)}
                  aria-label="Spin playlist up"
                  className="deck-btn flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[var(--phosphor-muted)] hover:text-[var(--accent)]"
                >
                  <ChevronUp className="h-3.5 w-3.5" />
                </button>
                <span className="font-mono-hud text-[9px] text-[var(--accent)]">
                  {String(wheelIdx + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </span>
                <span className="font-mono-hud text-[8.5px] text-[var(--phosphor-muted)]">
                  SCROLL ARC
                </span>
              </div>

              <div className="absolute bottom-2 left-6 z-30 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => spinBy(1)}
                  aria-label="Spin playlist down"
                  className="deck-btn flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[var(--phosphor-muted)] hover:text-[var(--accent)]"
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                <span className="font-mono-hud text-[8.5px] text-[var(--phosphor-muted)]">
                  ↑ ↓ KEYS · CLICK TO PLAY
                </span>
              </div>

              {/* Curved Orbiting Track Pills */}
              <div className="relative h-full w-full">
                {tracks.map((track, idx) => {
                  const diff = getOffset(idx);
                  const abs = Math.abs(diff);
                  if (abs > 3) return null;

                  const angleRad = diff * 0.295;
                  // Concave arc hugging the left semicircle of the spinning turntable!
                  const x = (1 - Math.cos(angleRad)) * 225 + 14;
                  const y = Math.sin(angleRad) * 268;
                  const rotateDeg = -diff * 6.5;
                  const scale = abs === 0 ? 1.03 : abs === 1 ? 0.92 : abs === 2 ? 0.8 : 0.68;
                  const opacity = abs === 0 ? 1 : abs === 1 ? 0.8 : abs === 2 ? 0.48 : 0.18;
                  const isActive = idx === currentIndex;
                  const isFocused = diff === 0;

                  return (
                    <motion.button
                      key={track.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setWheelIdx(idx);
                        selectTrack(idx, true);
                      }}
                      initial={false}
                      animate={{
                        x,
                        y,
                        rotate: rotateDeg,
                        scale,
                        opacity,
                      }}
                      transition={{ type: 'spring', stiffness: 270, damping: 28, mass: 0.85 }}
                      style={{
                        zIndex: 30 - abs * 6,
                        background: isActive ? 'var(--accent-soft)' : 'var(--pill-bg)',
                        borderColor: isActive
                          ? 'var(--accent)'
                          : isFocused
                          ? 'var(--crt-border-strong)'
                          : 'var(--crt-border)',
                        boxShadow: isActive
                          ? '0 14px 34px rgba(0,0,0,0.45), 0 0 0 1px var(--accent)'
                          : '0 10px 24px rgba(0,0,0,0.34)',
                      }}
                      className="group absolute left-0 top-1/2 flex w-[312px] -translate-y-1/2 cursor-pointer items-center gap-3 rounded-full border p-1.5 pr-4 text-left backdrop-blur-md transition-[border-color]"
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/15">
                        <img
                          src={track.artworkUrl}
                          alt={track.title}
                          loading="lazy"
                          className={`h-full w-full object-cover ${
                            isActive && isPlaying ? 'animate-slow-spin' : ''
                          }`}
                        />
                        <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0a0b0e]/90" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[13.5px] font-semibold text-[var(--phosphor)] group-hover:text-[var(--accent)]">
                          {track.title}
                        </div>
                        <div className="font-mono-hud truncate text-[8px] text-[var(--phosphor-muted)]">
                          {track.artist}
                        </div>
                      </div>
                      <span
                        className="font-mono-hud shrink-0 text-[8.5px] font-semibold"
                        style={{ color: isActive ? 'var(--accent)' : 'var(--phosphor-muted)' }}
                      >
                        {isActive ? (isPlaying ? 'ACTIVE' : 'PAUSED') : 'PLAY'}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ===== TURNTABLE DECK ===== */}
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 250, damping: 28 }}
          className="relative z-20 w-full max-w-[410px] shrink-0 rounded-[18px] border p-5 shadow-2xl"
          style={{
            background: 'var(--crt-surface)',
            borderColor: 'var(--crt-border)',
          }}
        >
          {/* Top Controls Row: Rotary Volume Knob + Vinyl Platter + Tonearm */}
          <div className="relative h-[242px] w-full select-none sm:h-[262px]">
            {/* Rotary Volume Knob (Top Left) */}
            <div className="absolute left-0 top-0 z-20 flex flex-col items-center gap-1.5">
              <div
                onPointerDown={onKnobPointerDown}
                onPointerMove={onKnobPointerMove}
                onPointerUp={onKnobPointerUp}
                onWheel={onKnobWheel}
                data-cursor="[DRAG / SCROLL VOL]"
                className="relative flex h-12 w-12 cursor-ns-resize items-center justify-center rounded-full border"
                style={{
                  background: 'var(--crt-dial)',
                  borderColor: 'var(--crt-border-strong)',
                  boxShadow: 'var(--knob-shadow)',
                }}
              >
                <div
                  className="absolute inset-0 flex items-start justify-center pt-1.5 transition-transform duration-75"
                  style={{ transform: `rotate(${knobAngle}deg)` }}
                >
                  <span
                    className="h-3 w-[2.5px] rounded-full"
                    style={{ background: 'var(--accent)' }}
                  />
                </div>
              </div>
              <span className="font-mono-hud text-[9.5px] font-semibold text-[var(--accent)]">
                {pct}%
              </span>
            </div>

            {/* Spinning Vinyl Platter */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <button
                type="button"
                onClick={togglePlay}
                data-cursor={isPlaying ? '[PAUSE VINYL]' : '[DROP NEEDLE]'}
                aria-label={isPlaying ? 'Pause music' : 'Play music'}
                className={`vinyl-platter flex h-[212px] w-[212px] cursor-pointer items-center justify-center sm:h-[234px] sm:w-[234px] ${
                  isPlaying ? 'is-spinning' : ''
                }`}
              >
                <div className="relative h-[82px] w-[82px] overflow-hidden rounded-full border-2 border-black/60 shadow-inner sm:h-[90px] sm:w-[90px]">
                  <img
                    src={currentTrack.artworkUrl}
                    alt={currentTrack.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-[#0a0b0e]" />
                </div>
              </button>
            </div>

            {/* Interactive Draggable SVG Tonearm (Top Right) */}
            <div className="pointer-events-none absolute right-0 top-0 z-20 h-[210px] w-[110px]">
              <svg
                ref={armSvgRef}
                viewBox="0 0 110 210"
                className="h-full w-full overflow-visible"
                aria-label="Draggable turntable tonearm"
              >
                {/* Pivot Base Plate */}
                <circle
                  cx="74"
                  cy="30"
                  r="22"
                  fill="var(--crt-dial)"
                  stroke={dragArmAngle !== null ? 'var(--accent)' : 'var(--crt-border-strong)'}
                  strokeWidth="1.5"
                />
                {/* Rest Post */}
                <rect
                  x="64"
                  y="1"
                  width="20"
                  height="8"
                  rx="4"
                  fill="var(--phosphor-muted)"
                  opacity="0.55"
                />
                {/* Rotating Draggable Tonearm */}
                <g
                  onPointerDown={onArmPointerDown}
                  onPointerMove={onArmPointerMove}
                  onPointerUp={onArmPointerUp}
                  onPointerCancel={onArmPointerUp}
                  data-cursor={dragArmAngle !== null ? '[MOVING NEEDLE]' : '[DRAG NEEDLE]'}
                  role="slider"
                  aria-label="Turntable needle — drag onto record to play or seek, off record to pause"
                  aria-valuemin={0}
                  aria-valuemax={Math.round(duration || 100)}
                  aria-valuenow={Math.round(hubDisplaySec)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      togglePlay();
                    }
                  }}
                  style={{
                    transformOrigin: '74px 30px',
                    transform: `rotate(${armAngle.toFixed(2)}deg)`,
                    transition:
                      dragArmAngle !== null
                        ? 'none'
                        : 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
                    pointerEvents: 'auto',
                    cursor: dragArmAngle !== null ? 'grabbing' : 'grab',
                    touchAction: 'none',
                  }}
                >
                  {/* Generous invisible hit rail so catching the needle feels effortless */}
                  <path
                    d="M74 34 L74 150 L60 176"
                    fill="none"
                    stroke="transparent"
                    strokeWidth="26"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Arm Shaft */}
                  <path
                    d="M74 44 L74 148 L64 166"
                    fill="none"
                    stroke={dragArmAngle !== null ? 'var(--accent)' : 'var(--phosphor-soft)'}
                    strokeWidth="4.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Headshell Cartridge */}
                  <rect
                    x="53"
                    y="158"
                    width="14"
                    height="24"
                    rx="3"
                    transform="rotate(28 60 170)"
                    fill="var(--crt-recess)"
                    stroke={dragArmAngle !== null ? 'var(--accent)' : 'var(--phosphor-soft)'}
                    strokeWidth="1.4"
                  />
                  {/* Glowing Stylus Tip */}
                  <circle cx="55" cy="181" r="3" fill="var(--accent)" />
                  {/* Subtle grab ring around headshell when hovering/dragging */}
                  <circle
                    cx="59"
                    cy="170"
                    r="15"
                    fill="transparent"
                    stroke={dragArmAngle !== null ? 'var(--accent)' : 'transparent'}
                    strokeWidth="1"
                    strokeDasharray="3 3"
                    opacity="0.7"
                  />
                </g>
                {/* Live Elapsed / Groove Scrub Time inside Pivot Hub */}
                <text
                  x="74"
                  y="33.5"
                  textAnchor="middle"
                  fill="var(--accent)"
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '9.5px',
                    fontWeight: 600,
                    letterSpacing: '0.04em',
                    pointerEvents: 'none',
                  }}
                >
                  {formatTime(hubDisplaySec)}
                </text>
              </svg>
            </div>
          </div>

          {/* Track Metadata + Live Equalizer */}
          <div className="mt-2 flex flex-col items-center text-center">
            <div className="flex items-center gap-2.5">
              <div
                className={`wave-bars flex items-end gap-[2.5px] text-[var(--accent)] ${
                  isPlaying ? 'is-active' : 'opacity-40'
                }`}
              >
                <span className="wave-bar" style={{ animationDelay: '0s' }} />
                <span className="wave-bar" style={{ animationDelay: '0.18s' }} />
                <span className="wave-bar" style={{ animationDelay: '0.35s' }} />
              </div>
              <h2 className="max-w-[260px] truncate text-[19px] font-bold tracking-[-0.01em] text-[var(--phosphor)]">
                {currentTrack.title}
              </h2>
              <a
                href={currentTrack.spotifySearchUrl}
                target="_blank"
                rel="noreferrer"
                title="Open on Spotify"
                className="text-[var(--phosphor-muted)] transition-colors hover:text-[var(--accent)]"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="font-mono-hud mt-0.5 text-[9.5px] text-[var(--phosphor-muted)]">
              {currentTrack.artist}
            </div>

            {/* Full-Track Accurate Click & Drag Progress Scrubber */}
            <div className="mt-2.5 flex w-full select-none items-center gap-2">
              <span className="font-mono-raw w-9 shrink-0 text-right text-[9px] text-[var(--phosphor-muted)]">
                {formatTime(displayElapsedSec)}
              </span>

              {/* Generous 24px vertical hit area mapped 1:1 to inner bar width */}
              <div
                ref={scrubTrackRef}
                role="slider"
                aria-label="Seek song position"
                aria-valuemin={0}
                aria-valuemax={Math.round(duration || 0)}
                aria-valuenow={Math.round(displayElapsedSec)}
                tabIndex={0}
                onPointerDown={onScrubPointerDown}
                onPointerMove={onScrubPointerMove}
                onPointerUp={onScrubPointerUp}
                onPointerCancel={onScrubPointerUp}
                onKeyDown={(e) => {
                  if (!duration) return;
                  if (e.key === 'ArrowRight') seek(Math.min(duration, elapsed + 5));
                  if (e.key === 'ArrowLeft') seek(Math.max(0, elapsed - 5));
                }}
                data-cursor="[SEEK]"
                style={{ touchAction: 'none' }}
                className="group relative flex h-6 flex-1 cursor-pointer items-center"
              >
                <div
                  className="relative h-1.5 w-full overflow-hidden rounded-full"
                  style={{ background: 'var(--crt-recess)' }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${displayProgressPct}%`,
                      background: 'var(--accent)',
                    }}
                  />
                </div>
                {/* Crisp draggable playhead thumb */}
                <span
                  className={`pointer-events-none absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-md transition-transform ${
                    scrubRatio !== null ? 'scale-125' : 'scale-90 group-hover:scale-110'
                  }`}
                  style={{
                    left: `${displayProgressPct}%`,
                    background: 'var(--accent)',
                  }}
                />
              </div>

              <span className="font-mono-raw w-9 shrink-0 text-[9px] text-[var(--phosphor-muted)]">
                {duration > 0 ? formatTime(duration) : '--:--'}
              </span>
            </div>
          </div>

          {/* 3D Tactile Transport Controls */}
          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={prevTrack}
              aria-label="Previous track"
              className="deck-btn flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[var(--phosphor)] hover:text-[var(--accent)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="deck-btn flex h-12 w-12 cursor-pointer items-center justify-center rounded-full"
                style={{ color: 'var(--accent)' }}
              >
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : isPlaying ? (
                  <Pause className="h-5 w-5 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  sfx.tap();
                  setDrawerOpen((o) => !o);
                }}
                aria-label="Toggle circular playlist"
                title="Toggle circular playlist"
                className="deck-btn hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full lg:flex"
                style={{
                  color: drawerOpen ? 'var(--accent)' : 'var(--phosphor-muted)',
                }}
              >
                <ListMusic className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={nextTrack}
              aria-label="Next track"
              className="deck-btn flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[var(--phosphor)] hover:text-[var(--accent)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Minimal Clean Status Line */}
          <div
            className="mt-4 flex items-center justify-between border-t pt-3 font-mono-hud text-[8.5px] text-[var(--phosphor-muted)]"
            style={{ borderColor: 'var(--crt-border-subtle)' }}
          >
            <span className="text-[var(--accent)]">{currentTrack.vibeTag} · FULL TRACK</span>
            <span>
              {String(currentIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
          </div>

          {streamError && (
            <div className="font-mono-raw mt-2 rounded-[4px] bg-[var(--accent-soft)] px-2.5 py-1 text-center text-[9.5px] text-[var(--accent)]">
              {streamError}
            </div>
          )}
        </motion.div>

        {/* ===== MOBILE / TABLET INTERACTIVE DRAGGABLE CIRCULAR CAROUSEL (< lg only; desktop unchanged) ===== */}
        <div className="flex w-full max-w-[440px] flex-col items-center gap-2.5 pb-5 lg:hidden">
          {/* Header Row with Quick Arrows & Expand Full Queue Toggle */}
          <div className="font-mono-hud flex w-full items-center justify-between px-2 text-[9px] text-[var(--phosphor-muted)]">
            <button
              type="button"
              onClick={prevTrack}
              aria-label="Previous song"
              className="deck-btn flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[var(--phosphor)]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                sfx.tap();
                setShowMobileQueueList((v) => !v);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[8.5px] text-[var(--accent)]"
              style={{ background: 'var(--crt-surface)', borderColor: 'var(--crt-border)' }}
            >
              <ListMusic className="h-3 w-3" />
              <span>
                {String(currentIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} ·{' '}
                {showMobileQueueList ? 'HIDE LIST' : 'ALL SONGS'}
              </span>
            </button>

            <button
              type="button"
              onClick={nextTrack}
              aria-label="Next song"
              className="deck-btn flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[var(--phosphor)]"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Swipeable / Draggable Circular Arc of Record Discs */}
          <div
            onPointerDown={onMobilePointerDown}
            onPointerMove={onMobilePointerMove}
            onPointerUp={onMobilePointerUp}
            onPointerCancel={onMobilePointerUp}
            onWheel={onArcWheel}
            style={{ touchAction: 'pan-y' }}
            className="relative flex h-[108px] w-full cursor-grab select-none items-center justify-center overflow-hidden active:cursor-grabbing"
          >
            {/* Subtle concave guide curve behind the discs */}
            <svg
              viewBox="0 0 380 110"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <path
                d="M 18 82 Q 190 12 362 82"
                fill="none"
                stroke="var(--crt-border)"
                strokeDasharray="3 5"
                strokeWidth="1"
              />
            </svg>

            {tracks.map((track, idx) => {
              // Signed circular distance relative to currently PLAYING track (auto-switches on drag!)
              let diff = idx - currentIndex;
              if (diff > count / 2) diff -= count;
              if (diff < -count / 2) diff += count;
              // Continuous floating offset tracks finger drag smoothly in real time!
              const dragShift = mobileDragX / 88;
              const liveDiff = diff + dragShift;
              const abs = Math.abs(liveDiff);
              if (abs > 2.6) return null;

              const angle = liveDiff * 0.44;
              const x = Math.sin(angle) * 195;
              const y = (1 - Math.cos(angle)) * 78 - 4;
              const scale = Math.max(0.54, 1.02 - abs * 0.22);
              const opacity = Math.max(0.18, 1 - abs * 0.34);
              const isActive = idx === currentIndex;

              return (
                <motion.button
                  key={track.id}
                  type="button"
                  onClick={(e) => {
                    // Ignore click synthesized immediately after a drag gesture
                    if (performance.now() - lastMobileDragEndRef.current < 180) return;
                    e.stopPropagation();
                    if (isActive) {
                      togglePlay();
                    } else {
                      setWheelIdx(idx);
                      selectTrack(idx, true);
                    }
                  }}
                  initial={false}
                  animate={{ x, y, scale, opacity }}
                  transition={
                    mobileDragX !== 0
                      ? { duration: 0.04, ease: 'linear' }
                      : { type: 'spring', stiffness: 290, damping: 28 }
                  }
                  style={{ zIndex: Math.round(30 - abs * 8) }}
                  className="absolute flex cursor-pointer items-center justify-center focus:outline-none"
                  aria-label={isActive ? `${track.title} (now playing)` : `Play ${track.title}`}
                >
                  <div
                    className="relative h-[70px] w-[70px] overflow-hidden rounded-full border-2 shadow-xl"
                    style={{
                      borderColor: isActive ? 'var(--accent)' : 'var(--crt-border)',
                      boxShadow: isActive
                        ? '0 8px 24px rgba(0,0,0,0.5), 0 0 0 2px var(--accent-soft)'
                        : '0 6px 16px rgba(0,0,0,0.4)',
                    }}
                  >
                    <img
                      src={track.artworkUrl}
                      alt={track.title}
                      draggable={false}
                      className={`pointer-events-none h-full w-full object-cover ${
                        isActive && isPlaying ? 'animate-slow-spin' : ''
                      }`}
                    />
                    <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-[#0a0b0e]" />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Active Song Title — Centered cleanly BELOW the middle disc of the circle */}
          <div className="flex w-full max-w-[280px] flex-col items-center px-3 text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTrack.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                <div className="truncate text-[14px] font-bold text-[var(--phosphor)]">
                  {currentTrack.title}
                </div>
                <div className="font-mono-hud mt-0.5 truncate text-[8.5px] text-[var(--phosphor-muted)]">
                  {currentTrack.artist}
                </div>
                <div className="font-mono-hud mt-1 text-[8px] font-semibold text-[var(--accent)]">
                  {isPlaying ? 'NOW PLAYING · SWIPE TO SWITCH' : 'DRAG OR TAP TO SWITCH'}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Expandable Full 11-Song List so Mobile Users Can See & Tap Every Track */}
          <AnimatePresence>
            {showMobileQueueList && (
              <motion.div
                key="mobile-full-queue"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="w-full overflow-hidden"
              >
                <div
                  className="mt-2 flex flex-col gap-1.5 rounded-[12px] border p-2"
                  style={{ background: 'var(--crt-recess)', borderColor: 'var(--crt-border)' }}
                >
                  {tracks.map((track, idx) => {
                    const active = idx === currentIndex;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => {
                          setWheelIdx(idx);
                          selectTrack(idx, true);
                        }}
                        style={{
                          background: active ? 'var(--accent-soft)' : 'var(--crt-surface)',
                          borderColor: active ? 'var(--accent)' : 'var(--crt-border-subtle)',
                        }}
                        className="flex cursor-pointer items-center gap-2.5 rounded-full border p-1 pr-3 text-left transition-colors"
                      >
                        <img
                          src={track.artworkUrl}
                          alt={track.title}
                          loading="lazy"
                          className={`h-9 w-9 shrink-0 rounded-full object-cover ${
                            active && isPlaying ? 'animate-slow-spin' : ''
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[12px] font-semibold text-[var(--phosphor)]">
                            {track.title}
                          </div>
                          <div className="font-mono-hud truncate text-[7.5px] text-[var(--phosphor-muted)]">
                            {track.artist}
                          </div>
                        </div>
                        <span
                          className="font-mono-hud shrink-0 text-[8px] font-semibold"
                          style={{ color: active ? 'var(--accent)' : 'var(--phosphor-muted)' }}
                        >
                          {active ? (isPlaying ? 'ACTIVE' : 'PAUSED') : 'PLAY'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Desktop re-open button if user collapses the circular arc */}
      {!drawerOpen && (
        <button
          type="button"
          onClick={() => {
            sfx.tap();
            setDrawerOpen(true);
          }}
          className="font-mono-hud mt-4 hidden cursor-pointer items-center gap-1.5 text-[9.5px] text-[var(--phosphor-muted)] transition-colors hover:text-[var(--accent)] lg:inline-flex"
        >
          <ListMusic className="h-3.5 w-3.5" />
          <span>OPEN CIRCULAR PLAYLIST</span>
        </button>
      )}
    </div>
  );
};
