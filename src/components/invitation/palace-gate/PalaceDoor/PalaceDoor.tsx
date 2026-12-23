'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { PalaceDoorProps } from './PalaceDoor.types';

export function PalaceDoor({ side, isOpen }: PalaceDoorProps) {
  const prefersReducedMotion = useReducedMotion();
  const isRight = side === 'right';

  return (
    <motion.div
      aria-hidden="true"
      className={`relative h-full w-1/2 overflow-hidden rounded-t-[48%] border-y-4 border-goldDark/60 ${
        isRight ? 'border-r-4 rounded-tr-none' : 'border-l-4 rounded-tl-none'
      }`}
      style={{
        transformPerspective: 1200,
        transformOrigin: isRight ? 'right center' : 'left center',
        background:
          'linear-gradient(180deg, #5B6247 0%, #4A533B 45%, #3B422F 100%)',
        boxShadow: isRight
          ? 'inset 12px 0 24px rgba(0,0,0,0.28)'
          : 'inset -12px 0 24px rgba(0,0,0,0.28)',
      }}
      initial={false}
      animate={{
        rotateY: isOpen ? (isRight ? -108 : 108) : 0,
        x: isOpen ? (isRight ? '8%' : '-8%') : 0,
        opacity: isOpen ? 0.25 : 1,
      }}
      transition={{
        duration: prefersReducedMotion ? 0.15 : 1.4,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div
        className="absolute inset-3 rounded-t-[45%] border border-gold/70"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, transparent 0 14px, rgba(214, 185, 120, 0.35) 14px 15px), repeating-linear-gradient(-45deg, transparent 0 14px, rgba(214, 185, 120, 0.35) 14px 15px)',
        }}
      />
      <div className="absolute inset-y-8 left-1/2 w-px -translate-x-1/2 bg-gold/60" />
      <div className="absolute inset-x-8 top-1/2 h-px bg-gold/50" />
      <div
        className={`absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-goldLight bg-goldDark shadow-[0_0_12px_rgba(214,185,120,0.8)] ${
          isRight ? 'left-4' : 'right-4'
        }`}
      />
    </motion.div>
  );
}
