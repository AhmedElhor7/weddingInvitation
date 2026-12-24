import type { PalaceGoldenHandleProps } from './PalaceGoldenHandle.types';

export function PalaceGoldenHandle({ side }: PalaceGoldenHandleProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-[52%] flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-goldLight/80 shadow-[0_6px_18px_rgba(20,14,6,0.65),0_0_14px_rgba(214,185,120,0.35)] sm:h-16 sm:w-16 ${
        side === 'right' ? 'left-3 sm:left-5' : 'right-3 sm:right-5'
      }`}
      style={{
        background: 'radial-gradient(circle at 35% 30%, #F2DDA8 0%, #C79D4F 45%, #7C5B23 100%)',
      }}
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-goldLight/90 bg-[#2E261A]/80 shadow-inner sm:h-9 sm:w-9">
        <div className="h-6 w-6 rounded-full border-[3px] border-goldLight shadow-[0_2px_6px_rgba(0,0,0,0.6)] sm:h-7 sm:w-7" />
      </div>
    </div>
  );
}
