import type { SettingsFieldHandler } from '@/types/admin';

export interface WeddingDateFieldProps {
  weddingDate: string | null;
  weddingTime: string | null;
  onChange: SettingsFieldHandler;
}
