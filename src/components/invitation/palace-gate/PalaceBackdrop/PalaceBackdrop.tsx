'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { PalaceBackdropProps } from './PalaceBackdrop.types';

export function PalaceBackdrop({ illuminated = false }: PalaceBackdropProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 38%, #F6E6C2 0%, #EAD9B7 36%, #D8C39A 72%, #B89146 130%)',
        }}
      />
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ opacity: illuminated ? 1 : 0.25 }}
        transition={{ duration: prefersReducedMotion ? 0.1 : 1.1 }}
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255, 245, 215, 0.95) 0%, rgba(214, 185, 120, 0.35) 45%, transparent 72%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, transparent 0 22px, rgba(138, 103, 41, 0.35) 22px 23px), repeating-linear-gradient(-45deg, transparent 0 22px, rgba(138, 103, 41, 0.35) 22px 23px)',
        }}
      />
      <div className="absolute left-1/2 top-0 h-full w-[min(92vw,620px)] -translate-x-1/2 rounded-t-[50%] border-x-8 border-t-8 border-goldDark/40 bg-gradient-to-b from-cream/30 to-transparent shadow-[inset_0_0_80px_rgba(138,103,41,0.25)]" />
      <div className="absolute left-1/2 top-[6%] h-full w-[min(84vw,560px)] -translate-x-1/2 rounded-t-[50%] border-x border-t border-gold/60" />
    </div>
  );
}
