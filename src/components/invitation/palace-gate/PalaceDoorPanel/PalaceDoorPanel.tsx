import type { PalaceDoorPanelProps } from './PalaceDoorPanel.types';

const starCenters = [
  { x: 150, y: 455 },
  { x: 78, y: 535 },
  { x: 222, y: 535 },
];

function eightPointStar(cx: number, cy: number, size: number): string {
  const points: string[] = [];
  for (let index = 0; index < 16; index += 1) {
    const angle = (index * Math.PI) / 8 - Math.PI / 2;
    const radius = index % 2 === 0 ? size : size * 0.42;
    points.push(`${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`);
  }
  return points.join(' ');
}

export function PalaceDoorPanel({ side }: PalaceDoorPanelProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 600"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id={`panel-edge-${side}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D6B978" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#8A6729" stopOpacity="0.5" />
        </linearGradient>
        <radialGradient id={`panel-glow-${side}`} cx="50%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#D6B978" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#1E1A13" stopOpacity="0.22" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="300" height="600" fill={`url(#panel-glow-${side})`} />

      <rect
        x="16"
        y="28"
        width="268"
        height="544"
        rx="8"
        fill="none"
        stroke={`url(#panel-edge-${side})`}
        strokeWidth="2"
      />
      <rect
        x="26"
        y="38"
        width="248"
        height="524"
        rx="6"
        fill="none"
        stroke="#D6B978"
        strokeOpacity="0.4"
        strokeWidth="0.9"
      />

      <path
        d="M 44 292 L 44 148 C 44 86 92 56 150 56 C 208 56 256 86 256 148 L 256 292 Z"
        fill="rgba(28, 23, 15, 0.28)"
        stroke={`url(#panel-edge-${side})`}
        strokeWidth="1.6"
      />
      <path
        d="M 56 280 L 56 150 C 56 98 98 70 150 70 C 202 70 244 98 244 150 L 244 280 Z"
        fill="none"
        stroke="#D6B978"
        strokeOpacity="0.5"
        strokeWidth="0.9"
      />
      <path
        d="M 74 268 L 74 158 C 74 112 108 88 150 88 C 192 88 226 112 226 158 L 226 268 Z"
        fill="none"
        stroke="#D6B978"
        strokeOpacity="0.3"
        strokeWidth="0.8"
      />

      <g>
        <polygon
          points={eightPointStar(150, 175, 48)}
          fill="none"
          stroke="#D6B978"
          strokeOpacity="0.75"
          strokeWidth="1.4"
        />
        <polygon
          points={eightPointStar(150, 175, 28)}
          fill="none"
          stroke="#D6B978"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <circle cx="150" cy="175" r="5" fill="#D6B978" fillOpacity="0.8" />
      </g>

      <path
        d="M 44 320 L 256 320 L 256 548 L 44 548 Z"
        fill="rgba(24, 20, 13, 0.22)"
        stroke={`url(#panel-edge-${side})`}
        strokeWidth="1.6"
      />
      <path
        d="M 56 332 L 244 332 L 244 536 L 56 536 Z"
        fill="none"
        stroke="#D6B978"
        strokeOpacity="0.35"
        strokeWidth="0.8"
      />

      <g>
        {starCenters.map((star, index) => (
          <polygon
            key={index}
            points={eightPointStar(star.x, star.y, 24)}
            fill="none"
            stroke="#D6B978"
            strokeOpacity={index === 0 ? '0.7' : '0.42'}
            strokeWidth="1.1"
          />
        ))}
        <path
          d="M 62 368 L 238 368 M 62 500 L 238 500 M 150 332 L 150 536"
          stroke="#D6B978"
          strokeOpacity="0.2"
          strokeWidth="0.8"
        />
      </g>

      <g fill="#D6B978" fillOpacity="0.65">
        <circle cx="38" cy="50" r="2.5" />
        <circle cx="262" cy="50" r="2.5" />
        <circle cx="38" cy="550" r="2.5" />
        <circle cx="262" cy="550" r="2.5" />
      </g>
    </svg>
  );
}
