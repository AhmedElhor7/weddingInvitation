import type { ChatbotMessageItem } from '@/types/chatbot';

export interface ChatbotPanelProps {
  title: string;
  messages: ChatbotMessageItem[];
  isTyping: boolean;
  onClose: () => void;
  onSend: (message: string) => void;
}
