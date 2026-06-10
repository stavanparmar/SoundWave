import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Repeat1, Loader2 } from 'lucide-react';
import { usePlayerStore } from '../../store/playerStore';

export default function Controls() {
  const {
    isPlaying, isLoading, togglePlay, previous, next,
    isShuffle, toggleShuffle, repeatMode, cycleRepeat, currentTrack,
  } = usePlayerStore();

  return (
    <div className="flex items-center gap-4">
      {/* Shuffle */}
      <button
        onClick={toggleShuffle}
        title="Shuffle"
        className={`transition-colors ${isShuffle ? 'text-violet-400' : 'text-zinc-500 hover:text-white'}`}
      >
        <Shuffle size={16} />
      </button>

      {/* Previous */}
      <button
        onClick={previous}
        disabled={!currentTrack}
        className="text-zinc-400 hover:text-white disabled:opacity-30 transition-colors"
      >
        <SkipBack size={20} />
      </button>

      {/* Play / Pause */}
      <button
        onClick={togglePlay}
        disabled={!currentTrack}
        className="w-10 h-10 rounded-full bg-white hover:bg-zinc-200 flex items-center justify-center disabled:opacity-30 transition-all shadow-lg"
      >
        {isLoading ? (
          <Loader2 size={18} className="text-zinc-900 animate-spin" />
        ) : isPlaying ? (
          <Pause size={18} className="text-zinc-900" fill="currentColor" />
        ) : (
          <Play size={18} className="text-zinc-900 ml-0.5" fill="currentColor" />
        )}
      </button>

      {/* Next */}
      <button
        onClick={next}
        disabled={!currentTrack}
        className="text-zinc-400 hover:text-white disabled:opacity-30 transition-colors"
      >
        <SkipForward size={20} />
      </button>

      {/* Repeat */}
      <button
        onClick={cycleRepeat}
        title={`Repeat: ${repeatMode}`}
        className={`transition-colors ${repeatMode !== 'none' ? 'text-violet-400' : 'text-zinc-500 hover:text-white'}`}
      >
        {repeatMode === 'one' ? <Repeat1 size={16} /> : <Repeat size={16} />}
      </button>
    </div>
  );
}
