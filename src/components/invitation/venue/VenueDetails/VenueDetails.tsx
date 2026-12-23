import type { VenueDetailsProps } from './VenueDetails.types';

export function VenueDetails({ settings }: VenueDetailsProps) {
  if (!settings.venueName && !settings.venueAddress && !settings.contactPhone) return null;

  return (
    <div className="space-y-2 text-center">
      {settings.venueName && (
        <p className="font-amiri text-2xl text-goldDark sm:text-3xl">{settings.venueName}</p>
      )}
      {settings.venueAddress && (
        <p className="font-tajawal text-sm text-ink sm:text-base">{settings.venueAddress}</p>
      )}
      {settings.contactPhone && (
        <a
          href={`tel:${settings.contactPhone.replace(/[^\d+]/g, '')}`}
          dir="ltr"
          className="inline-block font-tajawal text-sm text-olive underline-offset-4 hover:underline"
        >
          {settings.contactPhone}
        </a>
      )}
    </div>
  );
}
