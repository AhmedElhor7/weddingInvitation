import type { RSVPCreateInput } from '@/types/rsvp';

export interface ValidationResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export function validateRSVPInput(input: unknown): ValidationResult<RSVPCreateInput> {
  if (typeof input !== 'object' || input === null) {
    return { success: false, error: 'البيانات المُرسلة غير صالحة.' };
  }

  const record = input as Record<string, unknown>;
  const guestName = typeof record.guestName === 'string' ? record.guestName.trim() : '';
  const attendanceStatus = record.attendanceStatus;
  const messageText =
    typeof record.messageText === 'string' && record.messageText.trim().length > 0
      ? record.messageText.trim()
      : null;

  if (guestName.length < 1 || guestName.length > 120) {
    return { success: false, error: 'يرجى كتابة اسمكم (حتى ١٢٠ حرفًا).' };
  }

  if (attendanceStatus !== 'yes' && attendanceStatus !== 'no') {
    return { success: false, error: 'يرجى اختيار حالة الحضور.' };
  }

  if (messageText !== null && messageText.length > 1000) {
    return { success: false, error: 'الرسالة طويلة جدًا، يرجى اختصارها.' };
  }

  return {
    success: true,
    data: { guestName, attendanceStatus, messageText },
  };
}
