import type { VenueSettingsFieldsProps } from './VenueSettingsFields.types';

const inputClass =
  'w-full rounded-xl border border-champagne bg-ivory px-4 py-2.5 font-tajawal text-sm text-ink outline-none focus:border-gold focus:ring-2 focus:ring-gold/20';

export function VenueSettingsFields({
  venueName,
  venueAddress,
  googleMapsUrl,
  onChange,
}: VenueSettingsFieldsProps) {
  return (
    <div className="space-y-4">
      <label className="block space-y-2 text-right">
        <span className="font-tajawal text-sm font-medium text-olive">اسم القاعة</span>
        <input
          type="text"
          value={venueName ?? ''}
          onChange={(event) => onChange('venueName', event.target.value)}
          className={inputClass}
        />
      </label>
      <label className="block space-y-2 text-right">
        <span className="font-tajawal text-sm font-medium text-olive">عنوان القاعة</span>
        <input
          type="text"
          value={venueAddress ?? ''}
          onChange={(event) => onChange('venueAddress', event.target.value)}
          className={inputClass}
        />
      </label>
      <label className="block space-y-2 text-right">
        <span className="font-tajawal text-sm font-medium text-olive">رابط Google Maps</span>
        <input
          type="url"
          dir="ltr"
          value={googleMapsUrl ?? ''}
          onChange={(event) => onChange('googleMapsUrl', event.target.value)}
          className={`${inputClass} text-left`}
        />
      </label>
    </div>
  );
}
