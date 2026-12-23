'use client';

import { approvedCopy } from '@/config/copy';
import type { ChatbotLauncherProps } from './ChatbotLauncher.types';

export function ChatbotLauncher({ onClick }: ChatbotLauncherProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`فتح محادثة ${approvedCopy.chatbotName}`}
      title={approvedCopy.chatbotName}
      className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-goldLight bg-gradient-to-br from-goldDark via-gold to-goldLight text-ivory shadow-palace transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-goldDark focus-visible:ring-offset-2"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4 3v-3H6.5A2.5 2.5 0 0 1 4 14.5v-8Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M8 9h8M8 12.5h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </button>
  );
}
