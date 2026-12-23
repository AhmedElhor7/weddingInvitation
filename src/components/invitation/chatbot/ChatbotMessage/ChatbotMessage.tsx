import { ChatbotWelcome } from '@/components/invitation/chatbot/ChatbotWelcome/ChatbotWelcome';
import type { ChatbotMessageProps } from './ChatbotMessage.types';

export function ChatbotMessage({ message }: ChatbotMessageProps) {
  if (message.id === 'welcome') return <ChatbotWelcome text={message.text} />;

  const isUser = message.role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-start' : 'justify-end'}`}>
      <p
        className={`max-w-[88%] rounded-2xl px-4 py-3 font-tajawal text-sm leading-relaxed ${
          isUser
            ? 'rounded-tl-sm bg-gold text-ivory'
            : 'rounded-tr-sm border border-champagne bg-cream/70 text-ink'
        }`}
      >
        {message.text}
      </p>
    </div>
  );
}
