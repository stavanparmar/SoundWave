import { useCallback } from 'react';
import { usePlayerStore } from '../../store/playerStore';
import { useAudioCtx } from '../../context/AudioContext';

function formatTime(s: number): string {
  if (!s || isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

export default function ProgressBar() {
  const { progress, duration } = usePlayerStore();
  const { seekFn } = useAudioCtx();
  const seek = seekFn.current;

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const ratio = (e.clientX - rect.left) / rect.width;
      seek(ratio * duration);
    },
    [seek, duration]
  );

  const pct = duration > 0 ? (progress / duration) * 100 : 0;

  return (
    <div className="flex items-center gap-2 w-full">
      <span className="text-xs text-zinc-500 w-8 text-right tabular-nums">{formatTime(progress)}</span>
      <div
        className="flex-1 h-1 bg-zinc-700 rounded-full cursor-pointer group"
        onClick={handleClick}
      >
        <div
          className="h-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full relative transition-all"
          style={{ width: `${pct}%` }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
      <span className="text-xs text-zinc-500 w-8 tabular-nums">{formatTime(duration)}</span>
    </div>
  );
}
