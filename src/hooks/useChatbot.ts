'use client';

import { useCallback, useState } from 'react';
import { approvedCopy } from '@/config/copy';
import type { ChatbotMessageItem } from '@/types/chatbot';

export function useChatbot(dateRevealed: boolean) {
  const [messages, setMessages] = useState<ChatbotMessageItem[]>([
    { id: 'welcome', role: 'assistant', text: approvedCopy.chatbotWelcome },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isTyping) return;

      const userMessage: ChatbotMessageItem = {
        id: `user-${Date.now()}`,
        role: 'user',
        text: trimmed,
      };
      setMessages((current) => [...current, userMessage]);
      setIsTyping(true);

      try {
        const response = await fetch('/api/grok', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: trimmed, dateRevealed }),
        });
        const payload = (await response.json()) as { reply?: string };
        setMessages((current) => [
          ...current,
          {
            id: `assistant-${Date.now()}`,
            role: 'assistant',
            text: payload.reply || 'عذرًا، لم أتمكن من الإجابة الآن. جرّب مرة أخرى.',
          },
        ]);
      } catch {
        setMessages((current) => [
          ...current,
          {
            id: `assistant-${Date.now()}`,
            role: 'assistant',
            text: 'عذرًا، المساعد غير متاح حاليًا. يرجى المحاولة بعد قليل.',
          },
        ]);
      } finally {
        setIsTyping(false);
      }
    },
    [dateRevealed, isTyping],
  );

  return { messages, isTyping, sendMessage };
}
