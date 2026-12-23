'use client';

import { useCallback, useEffect, useState } from 'react';
import { ErrorMessage } from '@/components/common/ErrorMessage/ErrorMessage';
import { OrnamentalFrame } from '@/components/common/OrnamentalFrame/OrnamentalFrame';
import { SectionTransition } from '@/components/common/SectionTransition/SectionTransition';
import { useScratchReveal } from '@/hooks/useScratchReveal';
import { RevealAlternativeButton } from '@/components/invitation/scratch-reveal/RevealAlternativeButton/RevealAlternativeButton';
import { RevealedWeddingDate } from '@/components/invitation/scratch-reveal/RevealedWeddingDate/RevealedWeddingDate';
import { ScratchCanvas } from '@/components/invitation/scratch-reveal/ScratchCanvas/ScratchCanvas';
import { ScratchInstruction } from '@/components/invitation/scratch-reveal/ScratchInstruction/ScratchInstruction';
import type { ScratchRevealProps } from './ScratchReveal.types';

export function ScratchReveal({ onRevealed }: ScratchRevealProps) {
  const { revealDate, isRevealed, isLoading, error, reveal } = useScratchReveal();
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    if (isRevealed && revealDate) onRevealed(revealDate);
  }, [isRevealed, revealDate, onRevealed]);

  const handleThreshold = useCallback(() => {
    setIsFadingOut(true);
    reveal();
  }, [reveal]);

  return (
    <SectionTransition id="date" className="mx-auto w-full max-w-2xl">
      <OrnamentalFrame>
        <div className="space-y-5">
          {isRevealed && revealDate ? (
            <RevealedWeddingDate revealDate={revealDate} />
          ) : (
            <>
              <ScratchInstruction />
              <div className="relative h-48 overflow-hidden rounded-2xl border border-gold/60 bg-cream sm:h-56">
                <div
                  aria-hidden="true"
                  className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_center,#FFF9E8_0%,#F4EBD9_70%)]"
                >
                  <span className="font-amiri text-3xl text-gold/40">✦</span>
                </div>
                <ScratchCanvas
                  onThreshold={handleThreshold}
                  isFadingOut={isFadingOut || isLoading}
                />
              </div>
              <div className="flex justify-center">
                <RevealAlternativeButton onReveal={reveal} />
              </div>
              {error && <ErrorMessage message={error} />}
            </>
          )}
        </div>
      </OrnamentalFrame>
    </SectionTransition>
  );
}
