'use client';

import type { SectionNavigationProps } from './SectionNavigation.types';

export function SectionNavigation({ sections }: SectionNavigationProps) {
  return (
    <nav
      aria-label="أقسام الدعوة"
      className="mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-champagne bg-ivory/85 px-3 py-2 shadow-frame backdrop-blur-sm"
    >
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className="rounded-full px-3 py-1.5 font-tajawal text-xs text-olive transition-colors hover:bg-champagne/50 hover:text-goldDark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-sm"
        >
          {section.label}
        </a>
      ))}
    </nav>
  );
}
