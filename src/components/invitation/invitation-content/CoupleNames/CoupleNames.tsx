import { approvedCopy } from '@/config/copy';
import type { CoupleNamesProps } from './CoupleNames.types';

export function CoupleNames({ groomName, brideName }: CoupleNamesProps) {
  return (
    <div className="text-center">
      <p className="font-amiri text-4xl text-goldDark sm:text-6xl">{groomName}</p>
      <p className="my-2 font-amiri text-2xl text-gold/80">{approvedCopy.conjunction}</p>
      <p className="font-amiri text-4xl text-goldDark sm:text-6xl">{brideName}</p>
    </div>
  );
}
