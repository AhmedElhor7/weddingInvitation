import { PalaceDoor } from '@/components/invitation/palace-gate/PalaceDoor/PalaceDoor';
import type { PalaceDoorPairProps } from './PalaceDoorPair.types';

export function PalaceDoorPair({ isOpen }: PalaceDoorPairProps) {
  return (
    <div
      className="relative mx-auto flex h-[min(62vh,480px)] w-[min(86vw,440px)] items-stretch justify-center"
      style={{ perspective: 1400 }}
    >
      <div className="pointer-events-none absolute inset-0 rounded-t-[50%] bg-gradient-to-b from-[#FFF6DC] via-[#EAD9B7]/60 to-transparent blur-xl" />
      <PalaceDoor side="right" isOpen={isOpen} />
      <PalaceDoor side="left" isOpen={isOpen} />
    </div>
  );
}
