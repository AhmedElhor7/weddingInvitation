'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { Bismillah } from '@/components/invitation/palace-gate/Bismillah/Bismillah';
import { EnterInvitationButton } from '@/components/invitation/palace-gate/EnterInvitationButton/EnterInvitationButton';
import { PalaceBackdrop } from '@/components/invitation/palace-gate/PalaceBackdrop/PalaceBackdrop';
import { PalaceDoorPair } from '@/components/invitation/palace-gate/PalaceDoorPair/PalaceDoorPair';
import { PalaceNamesReveal } from '@/components/invitation/palace-gate/PalaceNamesReveal/PalaceNamesReveal';
import { PalaceOrnaments } from '@/components/invitation/palace-gate/PalaceOrnaments/PalaceOrnaments';
import type { PalaceGateProps } from './PalaceGate.types';

export function PalaceGate({
  groomName,
  brideName,
  onEnter,
  onComplete,
}: PalaceGateProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showNames, setShowNames] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, []);

  const handleEnter = useCallback(() => {
    if (isOpen) return;
    setIsOpen(true);
    onEnter();

    const namesDelay = prefersReducedMotion ? 100 : 850;
    const completeDelay = prefersReducedMotion ? 350 : 2300;

    timers.current.push(
      setTimeout(() => setShowNames(true), namesDelay),
      setTimeout(() => onComplete(), completeDelay),
    );
  }, [isOpen, onEnter, onComplete, prefersReducedMotion]);

  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center justify-between overflow-hidden px-4 py-8 sm:py-12">
      <PalaceBackdrop illuminated={isOpen} />
      <PalaceOrnaments />

      <div className="relative z-10 mt-10 text-center sm:mt-14">
        <Bismillah />
        <div className="mx-auto mt-4 h-px w-24 bg-gold/60" />
      </div>

      <div className="relative z-10 flex w-full flex-1 items-center justify-center">
        <PalaceDoorPair isOpen={isOpen} />
        <PalaceNamesReveal
          groomName={groomName}
          brideName={brideName}
          visible={showNames}
        />
      </div>

      <div className="relative z-10 mb-4 flex justify-center">
        <EnterInvitationButton onEnter={handleEnter} disabled={isOpen} />
      </div>
    </div>
  );
}
