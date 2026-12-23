'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const MUSIC_URL = process.env.NEXT_PUBLIC_MUSIC_URL?.trim() ?? '';

export function useBackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const hasSource = Boolean(MUSIC_URL);

  const getAudio = useCallback(() => {
    if (!MUSIC_URL) return null;
    if (!audioRef.current) {
      const audio = new Audio(MUSIC_URL);
      audio.loop = true;
      audio.preload = 'none';
      audio.volume = 0.55;
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const start = useCallback(() => {
    const audio = getAudio();
    if (!audio) return;
    void audio.play().then(
      () => setIsPlaying(true),
      () => setIsPlaying(false),
    );
  }, [getAudio]);

  const toggle = useCallback(() => {
    const audio = getAudio();
    if (!audio) return;
    if (audio.paused) {
      void audio.play().then(
        () => setIsPlaying(true),
        () => setIsPlaying(false),
      );
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [getAudio]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  return { hasSource, isPlaying, start, toggle };
}
