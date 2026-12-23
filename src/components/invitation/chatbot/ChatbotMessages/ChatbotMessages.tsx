'use client';

import { useEffect, useRef } from 'react';
import { ChatbotMessage } from '@/components/invitation/chatbot/ChatbotMessage/ChatbotMessage';
import type { ChatbotMessagesProps } from './ChatbotMessages.types';

export function ChatbotMessages({ messages, isTyping }: ChatbotMessagesProps) {
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, isTyping]);

  return (
    <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
      {messages.map((message) => (
        <ChatbotMessage key={message.id} message={message} />
      ))}
      {isTyping && (
        <p className="font-tajawal text-xs text-muted">اسألني أسهل يكتب لك الرد...</p>
      )}
      <div ref={endRef} />
    </div>
  );
}
