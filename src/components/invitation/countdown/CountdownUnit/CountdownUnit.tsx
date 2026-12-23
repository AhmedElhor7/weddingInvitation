import type { CountdownUnitProps } from './CountdownUnit.types';

export function CountdownUnit({ value, label }: CountdownUnitProps) {
  return (
    <div className="flex min-w-[68px] flex-col items-center rounded-xl border border-gold/50 bg-ivory/90 px-3 py-3 shadow-frame sm:min-w-[88px] sm:px-4 sm:py-4">
      <span className="font-amiri text-2xl text-goldDark tabular-nums sm:text-4xl">
        {String(value).padStart(2, '0')}
      </span>
      <span className="mt-1 font-tajawal text-xs text-muted sm:text-sm">{label}</span>
    </div>
  );
}
