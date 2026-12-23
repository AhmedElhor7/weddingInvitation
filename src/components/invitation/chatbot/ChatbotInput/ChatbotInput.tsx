'use client';

import { useState } from 'react';
import type { ChatbotInputProps } from './ChatbotInput.types';

export function ChatbotInput({ onSend, disabled = false }: ChatbotInputProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 border-t border-champagne bg-ivory px-3 py-3"
    >
      <input
        type="text"
        value={value}
        maxLength={400}
        onChange={(event) => setValue(event.target.value)}
        placeholder="اكتب سؤالك هنا..."
        aria-label="اكتب سؤالك للمساعد"
        className="flex-1 rounded-full border border-champagne bg-cream/40 px-4 py-2 font-tajawal text-sm text-ink outline-none placeholder:text-muted/70 focus:border-gold"
      />
      <button
        type="submit"
        disabled={disabled || value.trim().length === 0}
        aria-label="إرسال السؤال"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-ivory transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path
            d="M4 12h15m0 0-6-6m6 6-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </form>
  );
}
