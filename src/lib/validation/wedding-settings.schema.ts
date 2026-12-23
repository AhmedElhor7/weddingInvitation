import type { WeddingSettingsUpdateInput } from '@/types/wedding';
import type { ValidationResult } from './rsvp.schema';

const MAX_TEXT = 5000;

function cleanOptional(value: unknown, max: number = 500): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed.slice(0, max) : null;
}

export function validateWeddingSettingsInput(
  input: unknown,
): ValidationResult<WeddingSettingsUpdateInput> {
  if (typeof input !== 'object' || input === null) {
    return { success: false, error: 'البيانات المُرسلة غير صالحة.' };
  }

  const record = input as Record<string, unknown>;
  const groomName = typeof record.groomName === 'string' ? record.groomName.trim() : '';
  const brideName = typeof record.brideName === 'string' ? record.brideName.trim() : '';
  const displayTimeLabel =
    typeof record.displayTimeLabel === 'string' ? record.displayTimeLabel.trim() : '';
  const invitationContent =
    typeof record.invitationContent === 'string' ? record.invitationContent.trim() : '';
  const closingContent =
    typeof record.closingContent === 'string' ? record.closingContent.trim() : '';

  if (!groomName || !brideName || !displayTimeLabel || !invitationContent || !closingContent) {
    return { success: false, error: 'يرجى تعبئة الحقول الأساسية.' };
  }

  const weddingDate = cleanOptional(record.weddingDate, 10);
  if (weddingDate && !/^\d{4}-\d{2}-\d{2}$/.test(weddingDate)) {
    return { success: false, error: 'صيغة تاريخ الزفاف غير صالحة.' };
  }

  const weddingTime = cleanOptional(record.weddingTime, 5);
  if (weddingTime && !/^\d{2}:\d{2}$/.test(weddingTime)) {
    return { success: false, error: 'صيغة وقت الزفاف غير صالحة.' };
  }

  if (
    [groomName, brideName, displayTimeLabel, invitationContent, closingContent].some(
      (value) => value.length > MAX_TEXT,
    )
  ) {
    return { success: false, error: 'أحد الحقول أطول من الحد المسموح.' };
  }

  return {
    success: true,
    data: {
      groomName,
      brideName,
      weddingDate,
      weddingTime,
      displayTimeLabel,
      venueName: cleanOptional(record.venueName),
      venueAddress: cleanOptional(record.venueAddress, 1000),
      googleMapsUrl: cleanOptional(record.googleMapsUrl, 1000),
      contactPhone: cleanOptional(record.contactPhone, 50),
      whatsappNumber: cleanOptional(record.whatsappNumber, 50),
      invitationContent,
      closingContent,
      chatbotPublicInfo: cleanOptional(record.chatbotPublicInfo, 2000),
    },
  };
}
