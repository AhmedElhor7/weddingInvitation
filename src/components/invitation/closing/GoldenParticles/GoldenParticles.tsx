import type { GoldenParticlesProps } from './GoldenParticles.types';

const PARTICLES = [
  { left: '8%', top: '18%', size: 4, delay: '0s', duration: '7s' },
  { left: '18%', top: '72%', size: 3, delay: '1.4s', duration: '9s' },
  { left: '27%', top: '32%', size: 5, delay: '2.2s', duration: '8s' },
  { left: '36%', top: '84%', size: 3, delay: '0.8s', duration: '10s' },
  { left: '44%', top: '14%', size: 4, delay: '3.1s', duration: '7.5s' },
  { left: '53%', top: '66%', size: 3, delay: '1.9s', duration: '9.5s' },
  { left: '62%', top: '26%', size: 5, delay: '0.4s', duration: '8.5s' },
  { left: '71%', top: '78%', size: 3, delay: '2.7s', duration: '10.5s' },
  { left: '79%', top: '20%', size: 4, delay: '1.1s', duration: '7s' },
  { left: '88%', top: '58%', size: 4, delay: '3.5s', duration: '9s' },
  { left: '14%', top: '45%', size: 2, delay: '2.9s', duration: '8s' },
  { left: '48%', top: '48%', size: 2, delay: '0.6s', duration: '11s' },
  { left: '84%', top: '38%', size: 2, delay: '2.1s', duration: '8.8s' },
  { left: '31%', top: '60%', size: 3, delay: '1.7s', duration: '9.2s' },
  { left: '67%', top: '90%', size: 2, delay: '3.3s', duration: '10s' },
  { left: '93%', top: '82%', size: 3, delay: '1.2s', duration: '8.4s' },
];

export function GoldenParticles({ count = PARTICLES.length }: GoldenParticlesProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {PARTICLES.slice(0, count).map((particle, index) => (
        <span
          key={index}
          className="golden-particle absolute rounded-full bg-goldLight"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
          }}
        />
      ))}
    </div>
  );
}
