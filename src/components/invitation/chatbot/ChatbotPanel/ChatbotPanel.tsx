import { motion, useReducedMotion } from 'motion/react';
import { ChatbotHeader } from '@/components/invitation/chatbot/ChatbotHeader/ChatbotHeader';
import { ChatbotInput } from '@/components/invitation/chatbot/ChatbotInput/ChatbotInput';
import { ChatbotMessages } from '@/components/invitation/chatbot/ChatbotMessages/ChatbotMessages';
import type { ChatbotPanelProps } from './ChatbotPanel.types';

export function ChatbotPanel({
  title,
  messages,
  isTyping,
  onClose,
  onSend,
}: ChatbotPanelProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      role="dialog"
      aria-label={title}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25 }}
      className="flex h-[min(70dvh,520px)] w-[min(92vw,370px)] flex-col overflow-hidden rounded-2xl border border-gold/60 bg-ivory shadow-palace"
    >
      <ChatbotHeader title={title} onClose={onClose} />
      <ChatbotMessages messages={messages} isTyping={isTyping} />
      <ChatbotInput onSend={onSend} disabled={isTyping} />
    </motion.div>
  );
}
