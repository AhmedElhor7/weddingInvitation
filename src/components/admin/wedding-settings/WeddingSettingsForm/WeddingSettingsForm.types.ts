import type { WeddingSettingsFull } from '@/types/wedding';

export interface WeddingSettingsFormProps {
  settings: WeddingSettingsFull;
  onSaved: (settings: WeddingSettingsFull) => void;
}
