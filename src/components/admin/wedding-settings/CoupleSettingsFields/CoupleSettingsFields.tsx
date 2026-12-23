import type { CoupleSettingsFieldsProps } from './CoupleSettingsFields.types';

const inputClass =
  'w-full rounded-xl border border-champagne bg-ivory px-4 py-2.5 font-tajawal text-sm text-ink outline-none focus:border-gold focus:ring-2 focus:ring-gold/20';

export function CoupleSettingsFields({
  groomName,
  brideName,
  displayTimeLabel,
  onChange,
}: CoupleSettingsFieldsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <label className="space-y-2 text-right">
        <span className="font-tajawal text-sm font-medium text-olive">اسم العريس</span>
        <input
          type="text"
          value={groomName}
          onChange={(event) => onChange('groomName', event.target.value)}
          className={inputClass}
        />
      </label>
      <label className="space-y-2 text-right">
        <span className="font-tajawal text-sm font-medium text-olive">اسم العروسة</span>
        <input
          type="text"
          value={brideName}
          onChange={(event) => onChange('brideName', event.target.value)}
          className={inputClass}
        />
      </label>
      <label className="space-y-2 text-right">
        <span className="font-tajawal text-sm font-medium text-olive">الوقت المعروض</span>
        <input
          type="text"
          value={displayTimeLabel}
          onChange={(event) => onChange('displayTimeLabel', event.target.value)}
          className={inputClass}
        />
      </label>
    </div>
  );
}
