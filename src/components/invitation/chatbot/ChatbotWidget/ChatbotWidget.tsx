'use client';

import { useState } from 'react';
import { ChatbotLauncher } from '@/components/invitation/chatbot/ChatbotLauncher/ChatbotLauncher';
import { ChatbotPanel } from '@/components/invitation/chatbot/ChatbotPanel/ChatbotPanel';
import { approvedCopy } from '@/config/copy';
import { useChatbot } from '@/hooks/useChatbot';
import type { ChatbotWidgetProps } from './ChatbotWidget.types';

export function ChatbotWidget({ dateRevealed }: ChatbotWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { messages, isTyping, sendMessage } = useChatbot(dateRevealed);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <ChatbotPanel
          title={approvedCopy.chatbotName}
          messages={messages}
          isTyping={isTyping}
          onClose={() => setIsOpen(false)}
          onSend={sendMessage}
        />
      )}
      <ChatbotLauncher onClick={() => setIsOpen((open) => !open)} />
    </div>
  );
}
