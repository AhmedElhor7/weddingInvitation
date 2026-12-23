import { approvedCopy } from './copy';
import type { WeddingSettingsPublic } from '@/types/wedding';

export const defaultWeddingSettings: WeddingSettingsPublic = {
  groomName: 'أحمد الحر',
  brideName: 'أ',
  displayTimeLabel: 'بعد صلاة العشاء',
  venueName: null,
  venueAddress: null,
  googleMapsUrl: null,
  contactPhone: null,
  whatsappNumber: null,
  invitationContent: approvedCopy.invitationBody,
  closingContent: `${approvedCopy.closingMessageOne}\n${approvedCopy.closingMessageTwo}`,
  chatbotPublicInfo: null,
};
