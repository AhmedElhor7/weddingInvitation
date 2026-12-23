import type { ChatbotRequest } from '@/types/chatbot';
import type { ValidationResult } from './rsvp.schema';

export function validateChatRequest(input: unknown): ValidationResult<ChatbotRequest> {
  if (typeof input !== 'object' || input === null) {
    return { success: false, error: 'الرسالة غير صالحة.' };
  }

  const record = input as Record<string, unknown>;
  const message = typeof record.message === 'string' ? record.message.trim() : '';

  if (message.length < 1 || message.length > 400) {
    return { success: false, error: 'يرجى كتابة سؤال مختصر.' };
  }

  return {
    success: true,
    data: { message, dateRevealed: record.dateRevealed === true },
  };
}
