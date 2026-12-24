'use client';

import { motion } from 'motion/react';
import type { GoldenLightWashProps } from './GoldenLightWash.types';

export function GoldenLightWash({ active, reducedMotion = false }: GoldenLightWashProps) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[25]"
      initial={false}
      animate={
        active
          ? reducedMotion
            ? { opacity: 0.2 }
            : { opacity: [0, 0.8, 0.22] }
          : { opacity: 0 }
      }
      transition={
        active && !reducedMotion
          ? { duration: 2.2, times: [0, 0.42, 1], ease: 'easeOut' }
          : { duration: reducedMotion ? 0.1 : 0.3 }
      }
      style={{
        background:
          'radial-gradient(ellipse at 50% 46%, rgba(255, 243, 210, 0.78) 0%, rgba(235, 205, 145, 0.38) 32%, rgba(214, 185, 120, 0.12) 58%, transparent 78%)',
      }}
    />
  );
}
