'use client';

import { motion } from 'motion/react';
import { PalaceDoorPanel } from '@/components/invitation/palace-gate/PalaceDoorPanel/PalaceDoorPanel';
import { PalaceGoldenHandle } from '@/components/invitation/palace-gate/PalaceGoldenHandle/PalaceGoldenHandle';
import type { PalaceDoorProps } from './PalaceDoor.types';

export function PalaceDoor({
  side,
  isOpen,
  reducedMotion = false,
}: PalaceDoorProps) {
  const isRight = side === 'right';
  const doorEase: [number, number, number, number] = [0.32, 0.72, 0, 1];

  return (
    <motion.div
      aria-hidden="true"
      className={`relative h-full w-1/2 overflow-hidden rounded-t-[48%] border-y-[3px] border-goldLight/70 ${
        isRight ? 'border-r-[3px] rounded-tr-none' : 'border-l-[3px] rounded-tl-none'
      }`}
      style={{
        transformStyle: 'preserve-3d',
        transformPerspective: 1600,
        transformOrigin: isRight ? 'right center' : 'left center',
        willChange: 'transform',
        backgroundImage: [
          'repeating-linear-gradient(90deg, rgba(255, 232, 186, 0.035) 0 2px, transparent 2px 11px)',
          'linear-gradient(180deg, rgba(32, 25, 16, 0.58) 0%, rgba(24, 19, 12, 0.72) 100%)',
          "url('/images/hero/door-texture.webp')",
          'linear-gradient(90deg, #2B251B 0%, #463A28 24%, #544430 48%, #3B3123 76%, #241F17 100%)',
        ].join(', '),
        backgroundSize: 'auto, auto, 165% 145%, auto',
        backgroundPosition: 'center, center, center 62%, center',
        boxShadow: isRight
          ? 'inset 16px 0 30px rgba(0, 0, 0, 0.42), inset -4px 0 12px rgba(214, 185, 120, 0.15), -14px 8px 32px rgba(16, 11, 5, 0.55)'
          : 'inset -16px 0 30px rgba(0, 0, 0, 0.42), inset 4px 0 12px rgba(214, 185, 120, 0.15), 14px 8px 32px rgba(16, 11, 5, 0.55)',
      }}
      initial={false}
      animate={{
        rotateY: isOpen ? (isRight ? -112 : 112) : 0,
        x: isOpen ? (isRight ? '2%' : '-2%') : 0,
        opacity: isOpen ? 0.45 : 1,
      }}
      transition={{
        rotateY: { duration: reducedMotion ? 0.15 : 1.55, ease: doorEase },
        x: { duration: reducedMotion ? 0.15 : 1.55, ease: doorEase },
        opacity: {
          duration: reducedMotion ? 0.1 : 0.65,
          delay: reducedMotion ? 0 : 0.95,
        },
      }}
    >
      <PalaceDoorPanel side={side} />
      <PalaceGoldenHandle side={side} />
      <div
        className={`pointer-events-none absolute inset-y-3 border-y border-goldLight/50 ${
          isRight ? 'right-3 border-r' : 'left-3 border-l'
        }`}
      />
    </motion.div>
  );
}
