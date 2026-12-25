'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EnterInvitationButton } from '@/components/invitation/palace-gate/EnterInvitationButton/EnterInvitationButton';
import { Bismillah } from '@/components/invitation/palace-gate/Bismillah/Bismillah';
import { approvedCopy } from '@/config/copy';
import type { PalaceGateProps } from './PalaceGate.types';

const DEFAULT_VIDEO_SRC = '/videos/hero/palace-entrance-opening.mp4';

export function PalaceGate({
  groomName,
  brideName,
  onEnter,
  onComplete,
  videoSrc = DEFAULT_VIDEO_SRC,
}: PalaceGateProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const completedRef = useRef(false);
  const startedRef = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [hasStarted, setHasStarted] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [playbackError, setPlaybackError] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, []);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsFadingOut(true);
    const delay = prefersReducedMotion ? 60 : 700;
    timers.current.push(setTimeout(() => onComplete(), delay));
  }, [onComplete, prefersReducedMotion]);

  const startEntrance = useCallback(async () => {
    if (startedRef.current || completedRef.current) return;
    startedRef.current = true;
    setPlaybackError(null);

    const video = videoRef.current;
    if (!video) {
      startedRef.current = false;
      setPlaybackError('تعذر تشغيل فيديو الدخول. ملف الفيديو مطلوب.');
      return;
    }

    try {
      try {
        video.pause();
        video.currentTime = 0;
      } catch {
        // Ignore seek errors (e.g. metadata not ready yet); play() will still start from current frame.
      }

      const playPromise = video.play();
      if (playPromise) await playPromise;

      setHasStarted(true);
      // Start background music after the explicit user interaction / successful play.
      onEnter();
    } catch {
      startedRef.current = false;
      setPlaybackError('تعذر تشغيل فيديو الدخول. يرجى التأكد من توفر ملف الفيديو ثم المحاولة مرة أخرى.');
    }
  }, [onEnter]);

  const handleEnded = useCallback(() => {
    finish();
  }, [finish]);

  const handleVideoError = useCallback(() => {
    if (completedRef.current) return;
    setPlaybackError('ملف فيديو الدخول غير متوفر حالياً. الملف المطلوب: public/videos/hero/palace-entrance-opening.mp4');
  }, []);

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#1a140d]">
      {/* The complete palace scene is a single cinematic video. No separate door/background layers. */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover object-[center_45%] sm:object-center"
        preload="auto"
        playsInline
        muted
        onEnded={handleEnded}
        onError={handleVideoError}
        onLoadedData={() => {
          // Ensure the first frame is painted when no poster image is used.
          const video = videoRef.current;
          if (video && !startedRef.current && video.currentTime === 0) {
            try {
              video.currentTime = 0.001;
            } catch {
              // Ignore seek errors before metadata/frame is ready.
            }
          }
          setPlaybackError(null);
        }}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>

      {/* Soft readability veil for text only (not an architectural layer). */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        initial={false}
        animate={{ opacity: hasStarted ? 0.08 : 0.42 }}
        transition={{ duration: prefersReducedMotion ? 0.01 : 0.8, ease: 'easeOut' }}
        style={{
          background:
            'linear-gradient(180deg, rgba(26,20,13,0.58) 0%, rgba(26,20,13,0.18) 28%, rgba(26,20,13,0.10) 55%, rgba(26,20,13,0.64) 100%)',
        }}
      />

      {/* Invisible accessible hotspot over the real central door area in the video. */}
      <button
        type="button"
        onClick={() => void startEntrance()}
        disabled={hasStarted}
        aria-label={`${approvedCopy.enterInvitation} — فتح باب القصر`}
        className="absolute left-1/2 top-[48%] z-20 h-[46%] w-[36%] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-[2px] bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-goldLight disabled:pointer-events-none sm:h-[52%] sm:w-[22%] md:w-[18%]"
      />

      {/* Invitation text overlay (UI only). */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-between px-4 py-8 sm:px-8 sm:py-10"
        initial={false}
        animate={{ opacity: hasStarted ? 0 : 1, y: hasStarted ? -10 : 0 }}
        transition={{ duration: prefersReducedMotion ? 0.01 : 0.7, ease: 'easeOut' }}
        aria-hidden={hasStarted}
      >
        <div className="pt-2 text-center sm:pt-4">
          <Bismillah
            tone="light"
            className="text-base drop-shadow-[0_2px_10px_rgba(20,14,8,0.9)] sm:text-2xl"
          />
          <div className="mx-auto mt-3 h-px w-28 bg-gradient-to-r from-transparent via-goldLight to-transparent sm:mt-4 sm:w-40" />
          <p className="mt-2 font-amiri text-2xl tracking-wide text-ivory drop-shadow-[0_2px_10px_rgba(20,14,8,0.9)] sm:mt-3 sm:text-3xl">
            {approvedCopy.invitationTitle}
          </p>
          <p className="mt-3 font-amiri text-2xl text-[#f6e7c8] drop-shadow-[0_2px_10px_rgba(20,14,8,0.9)] sm:text-4xl">
            <span>{groomName}</span>
            <span className="mx-3 text-goldLight">{approvedCopy.conjunction}</span>
            <span>{brideName}</span>
          </p>
        </div>

        <div className="pointer-events-auto flex flex-col items-center gap-3 pb-2 sm:pb-4">
          {playbackError && (
            <p
              role="status"
              className="max-w-[min(90vw,34rem)] rounded-md bg-black/35 px-4 py-2 text-center font-tajawal text-sm text-ivory/95 backdrop-blur-[2px]"
            >
              {playbackError}
            </p>
          )}
          <EnterInvitationButton
            onEnter={() => void startEntrance()}
            disabled={hasStarted}
            className="border border-goldLight/80 px-8 py-3.5 shadow-palace sm:px-10 sm:text-lg"
          />
        </div>
      </motion.div>

      {/* End transition veil. */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-40 bg-[#1a140d]"
        initial={false}
        animate={{ opacity: isFadingOut ? 1 : 0 }}
        transition={{ duration: prefersReducedMotion ? 0.01 : 0.7, ease: 'easeInOut' }}
      />
    </div>
  );
}
