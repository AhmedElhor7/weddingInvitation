import type { ChatbotWelcomeProps } from './ChatbotWelcome.types';

export function ChatbotWelcome({ text }: ChatbotWelcomeProps) {
  return (
    <p className="max-w-[88%] rounded-2xl rounded-tr-sm border border-champagne bg-cream/70 px-4 py-3 font-tajawal text-sm leading-relaxed text-ink">
      {text}
    </p>
  );
}
