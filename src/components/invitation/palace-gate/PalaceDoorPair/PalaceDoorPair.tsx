import { motion } from 'motion/react';
import { PalaceArchFrame } from '@/components/invitation/palace-gate/PalaceArchFrame/PalaceArchFrame';
import { PalaceDoor } from '@/components/invitation/palace-gate/PalaceDoor/PalaceDoor';
import type { PalaceDoorPairProps } from './PalaceDoorPair.types';

export function PalaceDoorPair({
  isOpen,
  reducedMotion = false,
}: PalaceDoorPairProps) {
  return (
    <div
      className="relative h-[min(56dvh,460px)] max-h-full w-[min(82vw,340px)] sm:h-[min(72dvh,660px)] sm:w-[min(66vw,640px)] lg:h-[min(70dvh,660px)] lg:w-[min(56vw,640px)]"
      style={{ perspective: 1600 }}
    >
      <PalaceArchFrame />

      <div
        className="relative flex h-full w-full items-stretch justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-t-[48%] bg-[#1B140B]/35 blur-lg"
          initial={false}
          animate={{ opacity: isOpen ? 0 : 1 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.5 }}
        />
        <PalaceDoor side="right" isOpen={isOpen} reducedMotion={reducedMotion} />
        <PalaceDoor side="left" isOpen={isOpen} reducedMotion={reducedMotion} />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-goldLight/60"
          initial={false}
          animate={{ opacity: isOpen ? 0 : 1 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.35 }}
        />
      </div>
    </div>
  );
}
