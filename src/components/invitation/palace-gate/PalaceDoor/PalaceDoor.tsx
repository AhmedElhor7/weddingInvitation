'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { approvedCopy } from '@/config/copy';
import type { PalaceDoorProps } from './PalaceDoor.types';

const DOOR_ASSETS = {
  left: '/images/hero/door-left.webp',
  right: '/images/hero/door-right.webp',
} as const;

const HINGE_ORIGIN = {
  left: '9.5% 50%',
  right: '90.5% 50%',
} as const;

const OPEN_ANGLE = {
  left: 108,
  right: -108,
} as const;

const DOOR_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

export function PalaceDoor({
  side,
  isOpen,
  reducedMotion = false,
  onEnter,
}: PalaceDoorProps) {
  const isRight = side === 'right';

  return (
    <motion.div
      aria-hidden={isOpen}
      className="pointer-events-none absolute inset-0"
      style={{
        transformOrigin: HINGE_ORIGIN[side],
        transformStyle: 'preserve-3d',
        backfaceVisibility: 'hidden',
        willChange: 'transform',
        zIndex: isRight ? 12 : 14,
      }}
      initial={false}
      animate={{ rotateY: isOpen ? OPEN_ANGLE[side] : 0 }}
      transition={{
        rotateY: { duration: reducedMotion ? 0.15 : 1.55, ease: DOOR_EASE },
      }}
    >
      <Image
        src={DOOR_ASSETS[side]}
        alt=""
        fill
        priority
        unoptimized
        draggable={false}
        sizes="(max-width: 640px) 70vw, 460px"
        className="pointer-events-none select-none object-fill"
      />
      <button
        type="button"
        onClick={onEnter}
        disabled={isOpen}
        aria-label={
          isRight
            ? `${approvedCopy.enterInvitation} — الباب الأيمن`
            : `${approvedCopy.enterInvitation} — الباب الأيسر`
        }
        className={`pointer-events-auto absolute inset-y-0 cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-goldLight disabled:pointer-events-none ${
          isRight ? 'right-0 w-1/2' : 'left-0 w-1/2'
        }`}
      />
    </motion.div>
  );
}
