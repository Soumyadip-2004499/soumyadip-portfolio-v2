import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Globe2, LayoutGrid } from 'lucide-react';
import {
  orbitStackItems,
  stackGroups,
  stackItems,
  type TechGroup,
  type TechItem,
} from '../data/stack';
import { useTheme } from '../context/ThemeContext';
import { sfx } from '../utils/sfx';

interface StackGlobeViewProps {
  onSelectTech: (item: TechItem) => void;
}

const MARQUEE_ITEMS = [
  'PYTHON',
  'TYPESCRIPT',
  'REACT 19',
  'NEXT.JS 16',
  'FASTAPI',
  'XGBOOST',
  'GEMINI AI',
  'YOLOV8 & OPENCV',
  'AWS',
  'DOCKER',
  'KUBERNETES',
  'REDIS STREAMS',
  'POSTGRESQL',
  'PROMETHEUS & GRAFANA',
  'SERVICENOW',
];

function getSphereCoords(i: number, total: number) {
  const phi = Math.acos(1 - (2 * (i + 0.5)) / total);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  return {
    x: Math.sin(phi) * Math.cos(theta),
    y: Math.cos(phi) * 0.78,
    z: Math.sin(phi) * Math.sin(theta),
  };
}

export const StackGlobeView: React.FC<StackGlobeViewProps> = ({ onSelectTech }) => {
  const { theme } = useTheme();
  const [viewMode, setViewMode] = useState<'globe' | 'grid'>('globe');
  const [selectedGroup, setSelectedGroup] = useState<'ALL' | TechGroup>('ALL');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rotRef = useRef({ yaw: -0.35, pitch: 0.16, vYaw: 0.0028, vPitch: 0 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, moved: false });
  const hoveredRef = useRef(false);

  // Interactive 3D Wireframe Globe + Spherical Orbiting Tech Plates
  useEffect(() => {
    if (viewMode !== 'globe') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const coords = orbitStackItems.map((_, i) => getSphereCoords(i, orbitStackItems.length));
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const project = (x: number, y: number, z: number, yaw: number, pitch: number) => {
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      return { x: x1, y: y2, z: z2 };
    };

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * (w < 640 ? 0.37 : 0.39);
      const isLight = theme === 'light';

      ctx.clearRect(0, 0, w, h);

      const r = rotRef.current;
      if (!dragRef.current.active) {
        const targetAuto = hoveredRef.current ? 0.0006 : 0.0028;
        r.vYaw += (targetAuto - r.vYaw) * 0.03;
        r.vPitch *= 0.94;
        r.yaw += r.vYaw;
        r.pitch = Math.max(-0.55, Math.min(0.55, r.pitch + r.vPitch));
      }

      // Latitude rings
      ctx.lineWidth = 1;
      for (let lat = -60; lat <= 60; lat += 30) {
        const phi = (lat * Math.PI) / 180;
        const ringR = Math.cos(phi);
        const ry = Math.sin(phi);
        ctx.beginPath();
        for (let a = 0; a <= 72; a++) {
          const theta = (a / 72) * Math.PI * 2;
          const p = project(ringR * Math.cos(theta), ry, ringR * Math.sin(theta), r.yaw, r.pitch);
          const sx = cx + p.x * radius;
          const sy = cy + p.y * radius;
          if (a === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = isLight ? 'rgba(20, 20, 23, 0.14)' : 'rgba(255, 255, 255, 0.11)';
        ctx.stroke();
      }

      // Longitude meridians
      for (let lon = 0; lon < 180; lon += 30) {
        const theta = (lon * Math.PI) / 180;
        ctx.beginPath();
        for (let a = 0; a <= 72; a++) {
          const phi = (a / 72) * Math.PI * 2;
          const px = Math.cos(phi) * Math.cos(theta);
          const py = Math.sin(phi);
          const pz = Math.cos(phi) * Math.sin(theta);
          const p = project(px, py, pz, r.yaw, r.pitch);
          const sx = cx + p.x * radius;
          const sy = cy + p.y * radius;
          if (a === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = isLight ? 'rgba(20, 20, 23, 0.11)' : 'rgba(255, 255, 255, 0.09)';
        ctx.stroke();
      }

      // Accent equator
      ctx.beginPath();
      for (let a = 0; a <= 90; a++) {
        const theta = (a / 90) * Math.PI * 2;
        const p = project(Math.cos(theta), 0, Math.sin(theta), r.yaw, r.pitch);
        const sx = cx + p.x * radius;
        const sy = cy + p.y * radius;
        if (a === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = isLight ? 'rgba(76, 94, 0, 0.45)' : 'rgba(232, 240, 32, 0.34)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Update orbiting tech plates
      coords.forEach((c, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return;
        const p = project(c.x, c.y, c.z, r.yaw, r.pitch);
        const depth = (p.z + 1) / 2;
        const scale = 0.64 + depth * 0.4;
        const orbitR = radius * 1.16;
        const tx = cx + p.x * orbitR;
        const ty = cy + p.y * orbitR;
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = (0.26 + depth * 0.74).toFixed(3);
        el.style.zIndex = String(Math.round(depth * 40) + (depth > 0.5 ? 20 : 1));
      });

      rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [viewMode, theme]);

  const onPointerDown = (e: React.PointerEvent) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) dragRef.current.moved = true;
    rotRef.current.yaw += dx * 0.0065;
    rotRef.current.pitch = Math.max(-0.55, Math.min(0.55, rotRef.current.pitch + dy * 0.005));
    rotRef.current.vYaw = dx * 0.0022;
    rotRef.current.vPitch = dy * 0.0018;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
  };
  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  const filteredItems =
    selectedGroup === 'ALL'
      ? stackItems
      : stackItems.filter((item) => item.group === selectedGroup);

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden">
      {/* Top Marquee Ticker */}
      <div
        className="z-20 w-full overflow-hidden border-b py-2"
        style={{ background: 'var(--crt-recess)', borderColor: 'var(--crt-border)' }}
      >
        <div className="marquee-track font-mono-hud gap-8 text-[9.5px] text-[var(--phosphor-muted)]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((txt, idx) => (
            <span key={idx} className="flex items-center gap-8 whitespace-nowrap">
              <span>{txt}</span>
              <span className="text-[var(--accent)]">✳</span>
            </span>
          ))}
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="z-30 flex items-center justify-center gap-2 pt-3">
        <button
          onClick={() => {
            sfx.tap();
            setViewMode('globe');
          }}
          className="font-mono-hud inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border px-3 py-1 text-[9.5px] transition-colors"
          style={{
            background: viewMode === 'globe' ? 'var(--accent-badge)' : 'var(--crt-surface)',
            borderColor: viewMode === 'globe' ? 'var(--accent-badge)' : 'var(--crt-border)',
            color: viewMode === 'globe' ? 'var(--accent-badge-ink)' : 'var(--phosphor-muted)',
          }}
        >
          <Globe2 className="h-3 w-3" />
          <span>3D GLOBE</span>
        </button>
        <button
          onClick={() => {
            sfx.tap();
            setViewMode('grid');
          }}
          className="font-mono-hud inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border px-3 py-1 text-[9.5px] transition-colors"
          style={{
            background: viewMode === 'grid' ? 'var(--accent-badge)' : 'var(--crt-surface)',
            borderColor: viewMode === 'grid' ? 'var(--accent-badge)' : 'var(--crt-border)',
            color: viewMode === 'grid' ? 'var(--accent-badge-ink)' : 'var(--phosphor-muted)',
          }}
        >
          <LayoutGrid className="h-3 w-3" />
          <span>INDEX GRID</span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === 'globe' ? (
          <motion.div
            key="stack-globe-view"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
            data-cursor="[SPIN GLOBE]"
            className="relative flex-1 cursor-grab select-none overflow-hidden active:cursor-grabbing"
          >
            <canvas ref={canvasRef} className="pointer-events-none absolute inset-0" />

            {/* Centered Editorial Display Title */}
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center">
              <div className="font-editorial text-[66px] leading-none tracking-[0.06em] text-[var(--phosphor)] opacity-90 sm:text-[106px]">
                STACK
              </div>
              <div className="font-mono-hud mt-1 text-[9.5px] text-[var(--accent)]">
                {stackItems.length} TECHNOLOGIES · 5 DOMAINS
              </div>
            </div>

            {/* Orbiting Tech Plates */}
            {orbitStackItems.map((item, idx) => (
              <button
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                onMouseEnter={() => {
                  hoveredRef.current = true;
                }}
                onMouseLeave={() => {
                  hoveredRef.current = false;
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (dragRef.current.moved) return;
                  sfx.modalOpen();
                  onSelectTech(item);
                }}
                data-cursor="[INSPECT TECH]"
                className="group absolute left-0 top-0 flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-left shadow-xl backdrop-blur-md transition-[border-color] hover:border-[var(--accent)]"
                style={{
                  background: 'var(--pill-bg)',
                  borderColor: 'var(--crt-border)',
                  opacity: 0,
                  willChange: 'transform, opacity',
                }}
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ background: item.accent }}
                />
                <div className="leading-tight">
                  <div className="whitespace-nowrap text-[12px] font-semibold text-[var(--phosphor)] group-hover:text-[var(--accent)] sm:text-[12.5px]">
                    {item.shortLabel}
                  </div>
                  <div className="font-mono-hud whitespace-nowrap text-[7px] text-[var(--phosphor-muted)]">
                    {item.code}
                  </div>
                </div>
              </button>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="stack-grid-view"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="crt-scroll mx-auto mt-3 flex-1 w-full max-w-6xl overflow-y-auto px-5 pb-6 sm:px-8"
          >
            {/* Group Filter Pills */}
            <div className="mb-4 flex flex-wrap items-center justify-center gap-1.5">
              {(['ALL', ...stackGroups] as const).map((grp) => {
                const active = selectedGroup === grp;
                return (
                  <button
                    key={grp}
                    type="button"
                    onClick={() => {
                      sfx.tap();
                      setSelectedGroup(grp);
                    }}
                    className="font-mono-hud cursor-pointer rounded-[4px] border px-2.5 py-1 text-[9px] transition-colors"
                    style={{
                      background: active ? 'var(--accent-soft)' : 'transparent',
                      borderColor: active ? 'var(--accent)' : 'var(--crt-border)',
                      color: active ? 'var(--accent)' : 'var(--phosphor-muted)',
                    }}
                  >
                    {grp}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    sfx.modalOpen();
                    onSelectTech(item);
                  }}
                  className="group flex cursor-pointer flex-col justify-between rounded-[8px] border p-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]"
                  style={{
                    background: 'var(--crt-surface)',
                    borderColor: 'var(--crt-border)',
                  }}
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono-hud text-[8px] text-[var(--phosphor-muted)]">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ background: item.accent }}
                        />
                        {item.group}
                      </span>
                      <span
                        className="font-mono-hud rounded-[2px] px-1.5 py-0.5 text-[7.5px] font-bold text-[#0b0c0f]"
                        style={{ background: item.accent }}
                      >
                        {item.level}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Cpu className="h-4 w-4 shrink-0" style={{ color: item.accent }} />
                      <h3 className="font-editorial text-[23px] leading-none text-[var(--phosphor)] group-hover:text-[var(--accent)]">
                        {item.name}
                      </h3>
                    </div>
                    <p className="mt-2 line-clamp-2 font-mono-raw text-[11px] text-[var(--phosphor-muted)]">
                      {item.summary}
                    </p>
                  </div>
                  <div
                    className="mt-3 flex flex-wrap gap-1 border-t pt-2 font-mono-hud text-[7.5px] text-[var(--phosphor-muted)]"
                    style={{ borderColor: 'var(--crt-border-subtle)' }}
                  >
                    {item.usedIn.slice(0, 2).map((proj) => (
                      <span key={proj}>// {proj}</span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {viewMode === 'globe' && (
        <div className="font-mono-hud z-20 pb-3 text-center text-[9px] text-[var(--phosphor-muted)]">
          DRAG TO ORBIT TECH STACK · CLICK ANY NODE FOR DETAILS &amp; PROJECTS
        </div>
      )}
    </div>
  );
};
