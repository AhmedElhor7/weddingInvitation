import type { SettingsFieldHandler } from '@/types/admin';

export interface InvitationTextFieldsProps {
  invitationContent: string;
  closingContent: string;
  chatbotPublicInfo: string | null;
  onChange: SettingsFieldHandler;
}
