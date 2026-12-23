import type { SettingsFieldHandler } from '@/types/admin';

export interface VenueSettingsFieldsProps {
  venueName: string | null;
  venueAddress: string | null;
  googleMapsUrl: string | null;
  onChange: SettingsFieldHandler;
}
