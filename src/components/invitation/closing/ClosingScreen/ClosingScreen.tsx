'use client';

import { motion, useReducedMotion } from 'motion/react';
import { GoldButton } from '@/components/common/GoldButton/GoldButton';
import { OrnamentalFrame } from '@/components/common/OrnamentalFrame/OrnamentalFrame';
import { ClosingMessage } from '@/components/invitation/closing/ClosingMessage/ClosingMessage';
import { GoldenParticles } from '@/components/invitation/closing/GoldenParticles/GoldenParticles';
import type { ClosingScreenProps } from './ClosingScreen.types';

export function ClosingScreen({ content, onClose }: ClosingScreenProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      role="dialog"
      aria-label="رسالة ما بعد الزفاف"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9 }}
      className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden px-4 py-8"
      style={{
        background:
          'radial-gradient(circle at 50% 35%, rgba(255, 249, 232, 0.98) 0%, rgba(244, 235, 217, 0.98) 55%, rgba(234, 217, 183, 0.98) 100%)',
      }}
    >
      <GoldenParticles />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(214, 185, 120, 0.25), transparent 65%)',
        }}
      />
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: prefersReducedMotion ? 0 : 0.25 }}
        className="relative z-10 w-full max-w-2xl space-y-7"
      >
        <OrnamentalFrame>
          <div className="space-y-8 py-4">
            <div aria-hidden="true" className="text-center font-amiri text-4xl text-gold/70">
              ✦
            </div>
            <ClosingMessage content={content} />
          </div>
        </OrnamentalFrame>
        <div className="flex justify-center">
          <GoldButton variant="outline" size="sm" onClick={onClose}>
            العودة إلى الدعوة
          </GoldButton>
        </div>
      </motion.div>
    </motion.div>
  );
}
