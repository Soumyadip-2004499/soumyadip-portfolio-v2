import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 520, damping: 38, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 520, damping: 38, mass: 0.4 });

  useEffect(() => {
    const isFine = window.matchMedia?.('(pointer: fine)').matches;
    if (!isFine) return;

    const onMove = (e: PointerEvent) => {
      const flipX = e.clientX > window.innerWidth - 165;
      const flipY = e.clientY > window.innerHeight - 52;
      mouseX.set(flipX ? e.clientX - 148 : e.clientX + 16);
      mouseY.set(flipY ? e.clientY - 36 : e.clientY + 18);
      const target = (e.target as HTMLElement | null)?.closest?.('[data-cursor]') as HTMLElement | null;
      if (target) {
        const nextLabel = target.getAttribute('data-cursor');
        setLabel(nextLabel);
        setVisible(Boolean(nextLabel));
      } else {
        setVisible(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!label) return null;

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.88 }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed left-0 top-0 z-[120] hidden sm:block"
    >
      <div
        className="font-mono-hud rounded-[3px] border px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-[#F4F4F0] shadow-lg backdrop-blur-md"
        style={{
          background: 'var(--cursor-bg)',
          borderColor: 'var(--crt-border-strong)',
        }}
      >
        {label}
      </div>
    </motion.div>
  );
};
