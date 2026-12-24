import { approvedCopy } from '@/config/copy';
import type { BismillahProps } from './Bismillah.types';

export function Bismillah({
  text = approvedCopy.bismillah,
  className = '',
  tone = 'gold',
}: BismillahProps) {
  return (
    <p
      dir="rtl"
      lang="ar"
      className={`font-amiri text-lg sm:text-2xl ${tone === 'light' ? 'text-ivory' : 'text-goldDark'} ${className}`}
    >
      {text}
    </p>
  );
}
