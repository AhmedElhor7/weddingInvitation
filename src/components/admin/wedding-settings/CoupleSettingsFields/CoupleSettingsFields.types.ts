import type { SettingsFieldHandler } from '@/types/admin';

export interface CoupleSettingsFieldsProps {
  groomName: string;
  brideName: string;
  displayTimeLabel: string;
  onChange: SettingsFieldHandler;
}
