import { motion, useReducedMotion } from 'motion/react';
import { approvedCopy } from '@/config/copy';
import { formatWeddingDateArabic } from '@/lib/date/wedding-date';
import type { RevealedWeddingDateProps } from './RevealedWeddingDate.types';

export function RevealedWeddingDate({ revealDate }: RevealedWeddingDateProps) {
  const prefersReducedMotion = useReducedMotion();
  const formattedDate = formatWeddingDateArabic(
    revealDate.weddingDate,
    revealDate.weddingTime,
  );

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-3 text-center"
    >
      <p className="font-amiri text-2xl text-goldDark sm:text-3xl">
        {approvedCopy.revealHeading}
      </p>
      {formattedDate ? (
        <p className="font-amiri text-2xl leading-relaxed text-olive sm:text-4xl">
          {formattedDate}
        </p>
      ) : (
        <p className="font-tajawal text-sm text-muted">
          الموعد سيُعلن فور تحديده من قِبل إدارة الدعوة.
        </p>
      )}
      <p className="font-tajawal text-sm text-muted">{revealDate.displayTimeLabel}</p>
    </motion.div>
  );
}
