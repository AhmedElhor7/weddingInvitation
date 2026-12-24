import type { PalaceArchFrameProps } from './PalaceArchFrame.types';

const CENTER_X = 400;
const CENTER_Y = 360;
const START_ANGLE = 160;
const END_ANGLE = 380;

function pointAt(radius: number, angleDegrees: number) {
  const radians = (angleDegrees * Math.PI) / 180;
  return {
    x: CENTER_X + radius * Math.cos(radians),
    y: CENTER_Y + radius * Math.sin(radians),
  };
}

const voussoirs = Array.from({ length: 12 }, (_, index) => {
  const angle = START_ANGLE + ((END_ANGLE - START_ANGLE) / 12) * (index + 1);
  const inner = pointAt(292, angle);
  const outer = pointAt(348, angle);
  return { x1: inner.x, y1: inner.y, x2: outer.x, y2: outer.y };
});

const OUTER_PATH = 'M 71 760 L 71 480 A 350 350 0 1 1 729 480 L 729 760 Z';
const INNER_PATH = 'M 127.5 760 L 127.5 459.2 A 290 290 0 1 1 672.5 459.2 L 672.5 760 Z';

export function PalaceArchFrame({ className = '' }: PalaceArchFrameProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 780"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute -inset-x-[6%] -inset-y-[4%] h-[108%] w-[112%] drop-shadow-[0_24px_40px_rgba(24,17,8,0.55)] sm:-inset-x-[8%] sm:-inset-y-[5%] sm:h-[110%] sm:w-[116%] ${className}`}
    >
      <defs>
        <linearGradient id="palace-stone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F2E6CE" />
          <stop offset="38%" stopColor="#DCC7A2" />
          <stop offset="72%" stopColor="#C2A77C" />
          <stop offset="100%" stopColor="#9C8056" />
        </linearGradient>
        <linearGradient id="palace-stone-edge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF6E1" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#7C623C" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id="palace-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D6B978" />
          <stop offset="50%" stopColor="#B89146" />
          <stop offset="100%" stopColor="#8A6729" />
        </linearGradient>
      </defs>

      <path
        d={`${OUTER_PATH} ${INNER_PATH}`}
        fill="url(#palace-stone)"
        fillRule="evenodd"
        stroke="url(#palace-stone-edge)"
        strokeWidth="2"
      />

      <path
        d="M 57 480 A 364 364 0 1 1 743 480"
        fill="none"
        stroke="url(#palace-gold)"
        strokeWidth="2.2"
        strokeOpacity="0.75"
      />
      <path
        d="M 96 470 A 325 325 0 1 1 704 470"
        fill="none"
        stroke="#8A6729"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      <path
        d="M 113 459 A 308 308 0 1 1 687 459"
        fill="none"
        stroke="url(#palace-gold)"
        strokeWidth="1.5"
        strokeOpacity="0.8"
      />

      {voussoirs.map((line, index) => (
        <line
          key={index}
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          stroke="#8A6729"
          strokeWidth="1"
          strokeOpacity="0.35"
        />
      ))}

      <path
        d="M 71 760 L 729 760 L 729 778 L 71 778 Z"
        fill="url(#palace-stone)"
        stroke="url(#palace-gold)"
        strokeWidth="1.5"
      />
      <line x1="71" y1="754" x2="729" y2="754" stroke="url(#palace-gold)" strokeWidth="1.2" strokeOpacity="0.7" />
      <line x1="71" y1="480" x2="127.5" y2="459.2" stroke="#8A6729" strokeWidth="1" strokeOpacity="0.4" />
      <line x1="729" y1="480" x2="672.5" y2="459.2" stroke="#8A6729" strokeWidth="1" strokeOpacity="0.4" />

      <g fill="url(#palace-gold)" fillOpacity="0.55">
        <path d="M 400 16 L 414 36 L 400 56 L 386 36 Z" />
        <circle cx="400" cy="36" r="4" fill="#F4EBD9" fillOpacity="0.9" />
        <path d="M 92 104 L 102 118 L 92 132 L 82 118 Z" />
        <path d="M 708 104 L 718 118 L 708 132 L 698 118 Z" />
      </g>
    </svg>
  );
}
