'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EnterInvitationButton } from '@/components/invitation/palace-gate/EnterInvitationButton/EnterInvitationButton';
import { GoldenLightWash } from '@/components/invitation/palace-gate/GoldenLightWash/GoldenLightWash';
import { PalaceBackdrop } from '@/components/invitation/palace-gate/PalaceBackdrop/PalaceBackdrop';
import { PalaceDoorPair } from '@/components/invitation/palace-gate/PalaceDoorPair/PalaceDoorPair';
import { PalaceIntroHeader } from '@/components/invitation/palace-gate/PalaceIntroHeader/PalaceIntroHeader';
import { PalaceNamesReveal } from '@/components/invitation/palace-gate/PalaceNamesReveal/PalaceNamesReveal';
import { PalaceOrnaments } from '@/components/invitation/palace-gate/PalaceOrnaments/PalaceOrnaments';
import type { PalaceGateProps } from './PalaceGate.types';

export function PalaceGate({
  groomName,
  brideName,
  onEnter,
  onComplete,
  imageSrc = '/images/hero/palace-courtyard.webp',
  videoSrc = null,
}: PalaceGateProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showNames, setShowNames] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const resolvedVideoSrc = videoSrc ?? (process.env.NEXT_PUBLIC_PALACE_VIDEO_URL?.trim() || null);

  useEffect(() => {
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, []);

  const startEntrance = useCallback(() => {
    if (isOpen) return;
    setIsOpen(true);
    onEnter();

    const namesDelay = prefersReducedMotion ? 150 : 1550;
    const completeDelay = prefersReducedMotion ? 450 : 2900;

    timers.current.push(
      setTimeout(() => setShowNames(true), namesDelay),
      setTimeout(() => onComplete(), completeDelay),
    );
  }, [isOpen, onEnter, onComplete, prefersReducedMotion]);

  return (
    <div className="relative flex h-dvh w-full flex-col items-center justify-between overflow-hidden px-4 py-6 sm:px-8 sm:py-10">
      <PalaceBackdrop
        imageSrc={imageSrc}
        videoSrc={resolvedVideoSrc}
        illuminated={isOpen}
      />
      <PalaceOrnaments className="opacity-40" />

      <PalaceIntroHeader isOpen={isOpen} reducedMotion={prefersReducedMotion} />

      <div className="relative z-20 flex w-full min-h-0 flex-1 items-center justify-center py-2">
        <PalaceDoorPair
          isOpen={isOpen}
          reducedMotion={prefersReducedMotion}
          onEnter={startEntrance}
        />
        <PalaceNamesReveal
          groomName={groomName}
          brideName={brideName}
          visible={showNames}
        />
      </div>

      <motion.div
        className="relative z-30 flex justify-center pb-1"
        initial={false}
        animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? 12 : 0 }}
        transition={{ duration: prefersReducedMotion ? 0.1 : 0.45, ease: 'easeOut' }}
        aria-hidden={isOpen}
      >
        <EnterInvitationButton
          onEnter={startEntrance}
          disabled={isOpen}
          className="border border-goldLight/80 px-8 py-3.5 shadow-palace sm:px-10 sm:text-lg"
        />
      </motion.div>

      <GoldenLightWash active={isOpen} reducedMotion={prefersReducedMotion} />
    </div>
  );
}
