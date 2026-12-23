import { OrnamentalCorner } from '@/components/common/OrnamentalCorner/OrnamentalCorner';
import type { OrnamentalFrameProps } from './OrnamentalFrame.types';

export function OrnamentalFrame({
  children,
  className = '',
  innerClassName = '',
}: OrnamentalFrameProps) {
  return (
    <div
      className={`relative rounded-[28px] border border-gold/50 bg-ivory/90 p-2 shadow-frame ${className}`}
    >
      <div
        className={`relative rounded-[22px] border border-champagne bg-gradient-to-b from-ivory to-cream/50 px-5 py-7 sm:px-10 sm:py-10 ${innerClassName}`}
      >
        <OrnamentalCorner className="right-1 top-1" />
        <OrnamentalCorner className="left-1 top-1 -scale-x-100" />
        <OrnamentalCorner className="bottom-1 right-1 -scale-y-100" />
        <OrnamentalCorner className="bottom-1 left-1 -scale-x-100 -scale-y-100" />
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}
