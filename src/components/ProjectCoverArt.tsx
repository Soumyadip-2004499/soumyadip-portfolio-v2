import React from 'react';
import type { ProjectItem } from '../data/projects';

interface Props {
  project: ProjectItem;
  className?: string;
}

export const ProjectCoverArt: React.FC<Props> = ({ project, className = '' }) => {
  if (project.image) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#0a0b0e] ${className}`}>
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(180deg, rgba(11,12,15,0.22) 0%, rgba(11,12,15,0.12) 45%, rgba(11,12,15,0.88) 100%)`,
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-25 mix-blend-screen"
          style={{
            background: `radial-gradient(circle at 80% 15%, ${project.accent}, transparent 60%)`,
          }}
        />
      </div>
    );
  }

  // Bespoke retro graphic sleeves for builds without raster photos
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0a0b0e] p-3.5 ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 75% 22%, ${project.accent}28, transparent 58%)`,
      }}
    >
      {project.coverPattern === 'terminal' && (
        <div className="font-mono-raw space-y-1.5 text-[9px] leading-relaxed text-white/55">
          <div className="flex items-center gap-1.5 pb-1 text-white/40">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500/80" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
            <span className="ml-1 text-[8px]">scheduler://cluster</span>
          </div>
          <p className="text-[#E8F020]">$ redis-stream --workers=4</p>
          <p>› job.cron: OK (12ms)</p>
          <p>› dlq.retry: backoff=2x</p>
          <p>› heartbeat: HEALTHY</p>
          <p>› grafana: :3000 LIVE</p>
          <div className="mt-2 grid grid-cols-6 gap-1 pt-1">
            {[35, 62, 48, 84, 70, 92].map((h, i) => (
              <div key={i} className="flex h-8 items-end bg-white/[0.04]">
                <div
                  className="w-full rounded-[1px]"
                  style={{ height: `${h}%`, background: project.accent }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {project.coverPattern === 'ledger' && (
        <div className="space-y-2">
          <div className="flex items-center justify-between font-mono-hud text-[8px] text-white/50">
            <span>CASHFLOW</span>
            <span style={{ color: project.accent }}>+18.4%</span>
          </div>
          <div className="font-editorial text-2xl leading-none text-white">₹42,890</div>
          <svg viewBox="0 0 180 64" className="w-full">
            <defs>
              <linearGradient id={`pw-${project.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={project.accent} stopOpacity="0.45" />
                <stop offset="100%" stopColor={project.accent} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 50 Q24 38 42 42 T88 26 T134 30 T180 10 L180 64 L0 64 Z"
              fill={`url(#pw-${project.id})`}
            />
            <path
              d="M0 50 Q24 38 42 42 T88 26 T134 30 T180 10"
              fill="none"
              stroke={project.accent}
              strokeWidth="2"
            />
          </svg>
          <div className="space-y-1 font-mono-raw text-[8px] text-white/50">
            <div className="flex justify-between"><span>SAVINGS RATE</span><span>34%</span></div>
            <div className="h-1 w-full bg-white/10"><div className="h-full w-1/3" style={{ background: project.accent }} /></div>
          </div>
        </div>
      )}

      {project.coverPattern === 'lamp' && (
        <div className="relative flex h-full w-full flex-col items-center justify-start pt-1">
          <div className="h-9 w-[1.5px] bg-white/40" />
          <svg viewBox="0 0 120 110" className="w-28">
            <defs>
              <radialGradient id="lampGlow" cx="50%" cy="46%" r="52%">
                <stop offset="0%" stopColor="#FACC15" stopOpacity="0.6" />
                <stop offset="65%" stopColor="#FACC15" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="60" cy="52" r="50" fill="url(#lampGlow)" />
            <polygon points="36,28 84,28 98,52 22,52" fill="#181920" stroke="#ffffff55" strokeWidth="1.5" />
            <circle cx="60" cy="56" r="10" fill="#FEF08A" />
            <path d="M56 56 L60 50 L64 56" fill="none" stroke="#CA8A04" strokeWidth="1.2" />
            <line x1="20" y1="98" x2="100" y2="98" stroke="#ffffff33" strokeDasharray="3 3" />
          </svg>
          <span className="font-mono-hud mt-auto text-[8px] tracking-[0.18em] text-[#FACC15]">
            PHYSICS · WEB AUDIO
          </span>
        </div>
      )}
    </div>
  );
};
