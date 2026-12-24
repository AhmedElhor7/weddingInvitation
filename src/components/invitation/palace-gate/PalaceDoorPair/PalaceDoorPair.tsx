'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { PalaceDoor } from '@/components/invitation/palace-gate/PalaceDoor/PalaceDoor';
import type { PalaceDoorPairProps } from './PalaceDoorPair.types';

export function PalaceDoorPair({
  isOpen,
  reducedMotion = false,
  onEnter,
}: PalaceDoorPairProps) {
  return (
    <div
      className="palace-photo-door relative"
      style={{
        perspective: 1500,
        perspectiveOrigin: '50% 46%',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Light from the courtyard, visible through the doorway as the leaves swing inward. */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        initial={false}
        animate={{ opacity: isOpen ? 0.85 : 0.3 }}
        transition={{ duration: reducedMotion ? 0.1 : 1.2 }}
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(255, 240, 205, 0.62) 0%, rgba(222, 190, 132, 0.24) 40%, rgba(24, 17, 8, 0.28) 74%, transparent 92%)',
        }}
      />

      <PalaceDoor
        side="right"
        isOpen={isOpen}
        reducedMotion={reducedMotion}
        onEnter={onEnter}
      />
      <PalaceDoor
        side="left"
        isOpen={isOpen}
        reducedMotion={reducedMotion}
        onEnter={onEnter}
      />

      {/* Photographed stone arch surround and threshold remain stationary. */}
      <Image
        src="/images/hero/door-frame.webp"
        alt=""
        fill
        priority
        unoptimized
        draggable={false}
        sizes="(max-width: 640px) 70vw, 460px"
        className="pointer-events-none z-20 select-none object-fill drop-shadow-[0_18px_38px_rgba(20,14,6,0.55)]"
      />

      {/* Subtle ambient shadow blending the doorway into the palace courtyard. */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[22]"
        initial={false}
        animate={{ opacity: isOpen ? 0.18 : 0.32 }}
        transition={{ duration: reducedMotion ? 0.1 : 1.1 }}
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 42%, rgba(16, 11, 5, 0.5) 100%)',
        }}
      />
    </div>
  );
}
