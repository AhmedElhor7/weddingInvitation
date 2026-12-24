'use client';

import { motion } from 'motion/react';
import { Bismillah } from '@/components/invitation/palace-gate/Bismillah/Bismillah';
import { approvedCopy } from '@/config/copy';
import type { PalaceIntroHeaderProps } from './PalaceIntroHeader.types';

export function PalaceIntroHeader({ isOpen, reducedMotion = false }: PalaceIntroHeaderProps) {
  return (
    <motion.div
      className="relative z-30 text-center"
      initial={false}
      animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? -14 : 0 }}
      transition={{ duration: reducedMotion ? 0.1 : 0.5, ease: 'easeOut' }}
      aria-hidden={isOpen}
    >
      <Bismillah
        tone="light"
        className="drop-shadow-[0_2px_10px_rgba(24,17,8,0.85)] text-base sm:text-2xl"
      />
      <div className="mx-auto mt-3 h-px w-28 bg-gradient-to-r from-transparent via-goldLight to-transparent sm:mt-4 sm:w-40" />
      <p className="mt-2 font-amiri text-2xl tracking-wide text-ivory drop-shadow-[0_2px_10px_rgba(24,17,8,0.85)] sm:mt-3 sm:text-3xl">
        {approvedCopy.invitationTitle}
      </p>
    </motion.div>
  );
}
