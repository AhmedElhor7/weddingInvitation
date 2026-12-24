'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { PalaceBackdropProps } from './PalaceBackdrop.types';

const DEFAULT_IMAGE_SRC = '/images/hero/palace-courtyard.webp';

export function PalaceBackdrop({
  imageSrc = DEFAULT_IMAGE_SRC,
  videoSrc = null,
  illuminated = false,
}: PalaceBackdropProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Warm architectural gradient remains as a graceful fallback if the photograph cannot load. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 38%, #F6E6C2 0%, #EAD9B7 36%, #D8C39A 72%, #B89146 130%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, transparent 0 22px, rgba(138, 103, 41, 0.4) 22px 23px), repeating-linear-gradient(-45deg, transparent 0 22px, rgba(138, 103, 41, 0.4) 22px 23px)',
        }}
      />

      {!imageFailed && (
        <Image
          src={imageSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          onError={() => setImageFailed(true)}
          className="object-cover object-[center_38%] sm:object-center"
        />
      )}

      {/* Optional locally hosted video background: muted, looping, with the photograph as poster. */}
      {videoSrc && (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={imageSrc}
          className="absolute inset-0 h-full w-full object-cover object-[center_38%] sm:object-center"
        >
          <source src={videoSrc} />
        </video>
      )}

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(33, 24, 13, 0.52) 0%, rgba(33, 24, 13, 0.12) 28%, rgba(33, 24, 13, 0.06) 62%, rgba(33, 24, 13, 0.55) 100%)',
        }}
      />
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ opacity: illuminated ? 0.9 : 0.22 }}
        transition={{ duration: prefersReducedMotion ? 0.1 : 1.2 }}
        style={{
          background:
            'radial-gradient(circle at 50% 46%, rgba(255, 244, 214, 0.42) 0%, rgba(214, 185, 120, 0.16) 42%, transparent 72%)',
        }}
      />
    </div>
  );
}
