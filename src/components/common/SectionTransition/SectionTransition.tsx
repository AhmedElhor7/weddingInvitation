'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { SectionTransitionProps } from './SectionTransition.types';

export function SectionTransition({
  children,
  id,
  className = '',
  delay = 0,
}: SectionTransitionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}
