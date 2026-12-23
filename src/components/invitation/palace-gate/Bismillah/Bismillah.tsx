import { approvedCopy } from '@/config/copy';
import type { BismillahProps } from './Bismillah.types';

export function Bismillah({ text = approvedCopy.bismillah, className = '' }: BismillahProps) {
  return (
    <p dir="rtl" lang="ar" className={`font-amiri text-lg text-goldDark sm:text-2xl ${className}`}>
      {text}
    </p>
  );
}
