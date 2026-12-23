import type { ChatbotMessageItem } from '@/types/chatbot';

export interface ChatbotMessagesProps {
  messages: ChatbotMessageItem[];
  isTyping: boolean;
}
