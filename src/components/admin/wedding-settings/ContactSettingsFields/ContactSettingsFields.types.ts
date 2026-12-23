import type { SettingsFieldHandler } from '@/types/admin';

export interface ContactSettingsFieldsProps {
  contactPhone: string | null;
  whatsappNumber: string | null;
  onChange: SettingsFieldHandler;
}
