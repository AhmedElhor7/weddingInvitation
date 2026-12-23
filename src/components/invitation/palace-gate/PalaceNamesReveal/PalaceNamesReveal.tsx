'use client';

import { motion, useReducedMotion } from 'motion/react';
import { OrnamentalFrame } from '@/components/common/OrnamentalFrame/OrnamentalFrame';
import { approvedCopy } from '@/config/copy';
import type { PalaceNamesRevealProps } from './PalaceNamesReveal.types';

export function PalaceNamesReveal({
  groomName,
  brideName,
  visible,
}: PalaceNamesRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (!visible) return null;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: prefersReducedMotion ? 0.1 : 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4"
    >
      <OrnamentalFrame className="w-full max-w-md text-center">
        <p className="font-amiri text-4xl text-goldDark sm:text-5xl">{groomName}</p>
        <p className="my-2 font-amiri text-2xl text-muted">{approvedCopy.conjunction}</p>
        <p className="font-amiri text-4xl text-goldDark sm:text-5xl">{brideName}</p>
      </OrnamentalFrame>
    </motion.div>
  );
}
