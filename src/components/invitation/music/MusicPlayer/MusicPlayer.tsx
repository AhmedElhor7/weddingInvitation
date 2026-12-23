'use client';

import { MusicControlButton } from '@/components/invitation/music/MusicControlButton/MusicControlButton';
import type { MusicPlayerProps } from './MusicPlayer.types';

export function MusicPlayer({ isPlaying, hasSource, onToggle }: MusicPlayerProps) {
  return (
    <div className="fixed bottom-5 left-5 z-50">
      <MusicControlButton
        isPlaying={isPlaying}
        disabled={!hasSource}
        onToggle={onToggle}
      />
    </div>
  );
}
