import { approvedCopy } from '@/config/copy';
import type { QuranicVerseProps } from './QuranicVerse.types';

export function QuranicVerse({
  verse = approvedCopy.quranicVerse,
  reference = approvedCopy.quranicReference,
}: QuranicVerseProps) {
  return (
    <figure className="mx-auto max-w-3xl px-2 text-center">
      <blockquote
        dir="rtl"
        lang="ar"
        className="font-amiri text-xl leading-[2.2] text-olive sm:text-2xl sm:leading-[2.3]"
      >
        {verse}
      </blockquote>
      <figcaption className="mt-4 font-tajawal text-xs text-muted sm:text-sm">
        {reference}
      </figcaption>
    </figure>
  );
}
