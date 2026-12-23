import type { ChatbotHeaderProps } from './ChatbotHeader.types';

export function ChatbotHeader({ title, onClose }: ChatbotHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-3 rounded-t-2xl border-b border-champagne bg-gradient-to-l from-goldDark to-gold px-4 py-3 text-ivory">
      <h2 className="font-amiri text-xl">{title}</h2>
      <button
        type="button"
        onClick={onClose}
        aria-label="إغلاق المحادثة"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/50 text-ivory transition-colors hover:bg-ivory/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </header>
  );
}
