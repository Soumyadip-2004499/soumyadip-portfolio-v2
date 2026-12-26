import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Disc3,
  ListMusic,
  Loader2,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import { sfx } from '../utils/sfx';

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const MusicView: React.FC = () => {
  const {
    tracks,
    currentIndex,
    currentTrack,
    isPlaying,
    isLoading,
    mode,
    fallbackNotice,
    volume,
    elapsed,
    duration,
    drawerOpen,
    crackleOn,
    togglePlay,
    selectTrack,
    nextTrack,
    prevTrack,
    setVolume,
    seek,
    setMode,
    setDrawerOpen,
    toggleCrackle,
  } = useMusic();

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

  // Dial rotation angle: -135deg (0%) -> +135deg (100%)
  const knobAngle = -135 + volume * 270;
  const pct = Math.round(volume * 100);
  const progressPct = duration > 0 ? Math.min(100, (elapsed / duration) * 100) : 0;

  return (
    <div className="crt-scroll relative flex h-full w-full flex-col items-center justify-start overflow-y-auto px-4 py-4 sm:px-8 lg:justify-center lg:overflow-hidden">
      <div className="relative flex w-full max-w-6xl flex-col items-center justify-center gap-5 lg:flex-row lg:gap-0">
        {/* ===== DESKTOP EXPANDABLE CURVED ARC PLAYLIST (Left Side) ===== */}
        <AnimatePresence>
          {drawerOpen && (
            <motion.div
              key="desktop-arc-drawer"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              className="crt-scroll hidden lg:flex lg:max-h-[470px] lg:w-[370px] lg:-translate-x-10 lg:flex-col lg:gap-2 lg:overflow-y-auto lg:pr-4"
            >
              <div className="font-mono-hud sticky top-0 z-10 flex items-center justify-between pb-1.5 text-[9.5px] text-[var(--phosphor-muted)] backdrop-blur-sm">
                <span>PLAYLIST // {tracks.length} TRACKS</span>
                <span className="text-[var(--accent)]">
                  {mode === 'preview' ? '30S PREVIEWS' : 'LO-FI SYNTH'}
                </span>
              </div>
              {tracks.map((track, idx) => {
                const isActive = idx === currentIndex;
                // Gentle arc horizontal indent based on distance from active track
                const arcOffset = Math.min(28, Math.abs(idx - currentIndex) * 6);
                return (
                  <motion.button
                    key={track.id}
                    type="button"
                    whileHover={{ x: 6 }}
                    onClick={() => selectTrack(idx, true)}
                    style={{
                      marginLeft: `${arcOffset}px`,
                      background: isActive ? 'var(--accent-soft)' : 'var(--pill-bg)',
                      borderColor: isActive ? 'var(--accent)' : 'var(--crt-border)',
                    }}
                    className="group flex cursor-pointer items-center gap-3 rounded-full border p-1.5 pr-4 text-left transition-colors"
                  >
                    <img
                      src={track.artworkUrl}
                      alt={track.title}
                      loading="lazy"
                      className={`h-11 w-11 shrink-0 rounded-full object-cover ${
                        isActive && isPlaying ? 'animate-slow-spin' : ''
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[13px] font-semibold text-[var(--phosphor)]">
                        {track.title}
                      </div>
                      <div className="font-mono-hud truncate text-[8.5px] text-[var(--phosphor-muted)]">
                        {track.artist}
                      </div>
                    </div>
                    <span
                      className="font-mono-hud shrink-0 text-[9px] font-semibold"
                      style={{ color: isActive ? 'var(--accent)' : 'var(--phosphor-muted)' }}
                    >
                      {isActive ? (isPlaying ? 'ACTIVE' : 'PAUSED') : 'PLAY'}
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ===== TURNTABLE DECK ===== */}
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 250, damping: 28 }}
          className="relative w-full max-w-[410px] shrink-0 rounded-[18px] border p-5 shadow-2xl"
          style={{
            background: 'var(--crt-surface)',
            borderColor: 'var(--crt-border)',
          }}
        >
          {/* Top Controls Row: Rotary Volume Knob + Tonearm */}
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
                {/* Center Circular Album Label */}
                <div className="relative h-[82px] w-[82px] overflow-hidden rounded-full border-2 border-black/60 shadow-inner sm:h-[90px] sm:w-[90px]">
                  <img
                    src={currentTrack.artworkUrl}
                    alt={currentTrack.title}
                    className="h-full w-full object-cover"
                  />
                  {/* Spindle Hole */}
                  <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-[#0a0b0e]" />
                </div>
              </button>
            </div>

            {/* Interactive SVG Tonearm (Top Right) */}
            <button
              type="button"
              onClick={togglePlay}
              data-cursor={isPlaying ? '[LIFT ARM]' : '[DROP NEEDLE]'}
              aria-label="Toggle tonearm"
              className="absolute right-0 top-0 z-20 h-[210px] w-[108px] cursor-pointer focus:outline-none"
            >
              <svg viewBox="0 0 110 210" className="h-full w-full overflow-visible">
                {/* Pivot Base Plate */}
                <circle
                  cx="74"
                  cy="30"
                  r="22"
                  fill="var(--crt-dial)"
                  stroke="var(--crt-border-strong)"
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
                {/* Rotating Tonearm */}
                <g
                  style={{
                    transformOrigin: '74px 30px',
                    transform: isPlaying ? 'rotate(22deg)' : 'rotate(-16deg)',
                    transition: 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  {/* Arm Shaft */}
                  <path
                    d="M74 44 L74 148 L64 166"
                    fill="none"
                    stroke="var(--phosphor-soft)"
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
                    stroke="var(--phosphor-soft)"
                    strokeWidth="1.4"
                  />
                  {/* Glowing Stylus Tip */}
                  <circle cx="55" cy="181" r="2.6" fill="var(--accent)" />
                </g>
                {/* Live Elapsed Time inside Pivot Hub */}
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
                  }}
                >
                  {formatTime(elapsed)}
                </text>
              </svg>
            </button>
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
                title="Open full track on Spotify"
                className="text-[var(--phosphor-muted)] transition-colors hover:text-[var(--accent)]"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="font-mono-hud mt-0.5 text-[9.5px] text-[var(--phosphor-muted)]">
              {currentTrack.artist}
            </div>

            {/* Slim Clickable Progress Scrubber */}
            <div
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
                seek(ratio * duration);
              }}
              className="group mt-3 flex w-full cursor-pointer items-center gap-2"
            >
              <span className="font-mono-raw w-8 text-right text-[9px] text-[var(--phosphor-muted)]">
                {formatTime(elapsed)}
              </span>
              <div
                className="relative h-1.5 flex-1 overflow-hidden rounded-full"
                style={{ background: 'var(--crt-recess)' }}
              >
                <div
                  className="h-full rounded-full transition-[width] duration-150"
                  style={{ width: `${progressPct}%`, background: 'var(--accent)' }}
                />
              </div>
              <span className="font-mono-raw w-8 text-[9px] text-[var(--phosphor-muted)]">
                {formatTime(duration)}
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
                aria-label="Toggle playlist drawer"
                title="Toggle playlist"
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

          {/* Audio Source Mode Strip (Official Previews vs Built-in Lo-Fi Vinyl Synth) */}
          <div
            className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3"
            style={{ borderColor: 'var(--crt-border-subtle)' }}
          >
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMode('preview')}
                className="font-mono-hud cursor-pointer rounded-[3px] border px-2 py-0.5 text-[8.5px] transition-colors"
                style={{
                  background: mode === 'preview' ? 'var(--accent-badge)' : 'transparent',
                  borderColor: mode === 'preview' ? 'var(--accent-badge)' : 'var(--crt-border)',
                  color: mode === 'preview' ? 'var(--accent-badge-ink)' : 'var(--phosphor-muted)',
                }}
              >
                PREVIEW
              </button>
              <button
                type="button"
                onClick={() => setMode('lofi')}
                className="font-mono-hud cursor-pointer rounded-[3px] border px-2 py-0.5 text-[8.5px] transition-colors"
                style={{
                  background: mode === 'lofi' ? 'var(--accent-badge)' : 'transparent',
                  borderColor: mode === 'lofi' ? 'var(--accent-badge)' : 'var(--crt-border)',
                  color: mode === 'lofi' ? 'var(--accent-badge-ink)' : 'var(--phosphor-muted)',
                }}
              >
                LO-FI SYNTH
              </button>
            </div>

            {mode === 'lofi' ? (
              <button
                type="button"
                onClick={toggleCrackle}
                className="font-mono-hud inline-flex cursor-pointer items-center gap-1 text-[8.5px]"
                style={{ color: crackleOn ? 'var(--accent)' : 'var(--phosphor-muted)' }}
              >
                <Sparkles className="h-2.5 w-2.5" />
                <span>VINYL DUST: {crackleOn ? 'ON' : 'OFF'}</span>
              </button>
            ) : (
              <a
                href={currentTrack.appleMusicUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-hud inline-flex items-center gap-1 text-[8.5px] text-[var(--phosphor-muted)] hover:text-[var(--accent)]"
              >
                <Disc3 className="h-2.5 w-2.5" />
                <span>FULL TRACK ↗</span>
              </a>
            )}
          </div>

          {fallbackNotice && (
            <div className="font-mono-raw mt-2 rounded-[4px] bg-[var(--accent-soft)] px-2.5 py-1 text-center text-[9.5px] text-[var(--accent)]">
              {fallbackNotice}
            </div>
          )}
        </motion.div>

        {/* ===== MOBILE / TABLET STACKED PLAYLIST PILLS ===== */}
        <div className="flex w-full max-w-[410px] flex-col gap-2 pb-4 lg:hidden">
          <div className="font-mono-hud flex items-center justify-between px-1 text-[9px] text-[var(--phosphor-muted)]">
            <span>QUEUE // {tracks.length} TRACKS</span>
            <span className="text-[var(--accent)]">
              {mode === 'preview' ? 'OFFICIAL PREVIEWS' : 'LO-FI SYNTH'}
            </span>
          </div>
          {tracks.map((track, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => selectTrack(idx, true)}
                style={{
                  background: isActive ? 'var(--accent-soft)' : 'var(--pill-bg)',
                  borderColor: isActive ? 'var(--accent)' : 'var(--crt-border)',
                }}
                className="flex cursor-pointer items-center gap-3 rounded-full border p-1.5 pr-4 text-left transition-colors"
              >
                <img
                  src={track.artworkUrl}
                  alt={track.title}
                  loading="lazy"
                  className="h-10 w-10 shrink-0 rounded-full object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-semibold text-[var(--phosphor)]">
                    {track.title}
                  </div>
                  <div className="font-mono-hud truncate text-[8.5px] text-[var(--phosphor-muted)]">
                    {track.artist}
                  </div>
                </div>
                <span
                  className="font-mono-hud shrink-0 text-[9px] font-semibold"
                  style={{ color: isActive ? 'var(--accent)' : 'var(--phosphor-muted)' }}
                >
                  {isActive ? 'ACTIVE' : 'PLAY'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Helpful hint on desktop when drawer is collapsed */}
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
          <span>OPEN {tracks.length}-TRACK ARC PLAYLIST</span>
        </button>
      )}
    </div>
  );
};
