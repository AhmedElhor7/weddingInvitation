import { approvedCopy } from '@/config/copy';
import type { ScratchInstructionProps } from './ScratchInstruction.types';

export function ScratchInstruction({
  text = approvedCopy.scratchInstruction,
}: ScratchInstructionProps) {
  return (
    <p className="text-center font-tajawal text-sm leading-relaxed text-olive sm:text-base">
      {text}
    </p>
  );
}
