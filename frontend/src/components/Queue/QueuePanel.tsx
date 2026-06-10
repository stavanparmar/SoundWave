import { X, Play, Trash2, Music } from 'lucide-react';
import { usePlayerStore } from '../../store/playerStore';

function formatDuration(s: number) {
  return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`;
}

export default function QueuePanel() {
  const { queue, currentIndex, setQueueOpen, currentTrack, isPlaying, removeFromQueue, clearQueue, setQueue } = usePlayerStore();

  return (
    <div className="fixed right-0 bottom-20 w-80 h-[65vh] bg-zinc-900 border border-zinc-800 rounded-tl-xl flex flex-col shadow-2xl z-40">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
        <h3 className="text-sm font-semibold text-white">Queue · {queue.length} tracks</h3>
        <div className="flex items-center gap-2">
          <button onClick={clearQueue} className="text-xs text-zinc-500 hover:text-red-400 transition-colors">Clear</button>
          <button onClick={() => setQueueOpen(false)} className="text-zinc-500 hover:text-white transition-colors">
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Queue list */}
      <div className="flex-1 overflow-y-auto p-2">
        {queue.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-zinc-600">
            <Music size={32} className="mb-2" />
            <p className="text-sm">Queue is empty</p>
          </div>
        )}
        {queue.map((track, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={`${track.id}_${idx}`}
              className={`group flex items-center gap-2 px-2 py-2 rounded-lg transition-colors cursor-pointer ${
                isActive ? 'bg-violet-600/20' : 'hover:bg-white/5'
              }`}
              onClick={() => setQueue(queue, idx)}
            >
              <img
                src={track.cover}
                alt=""
                className="w-8 h-8 rounded object-cover flex-shrink-0"
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/32x32/27272a/a78bfa?text=♪'; }}
              />
              <div className="flex-1 min-w-0">
                <p className={`text-xs font-medium truncate ${isActive ? 'text-violet-300' : 'text-white'}`}>{track.name}</p>
                <p className="text-xs text-zinc-500 truncate">{track.artist}</p>
              </div>
              <span className="text-xs text-zinc-600 tabular-nums">{formatDuration(track.duration)}</span>
              <button
                onClick={(e) => { e.stopPropagation(); removeFromQueue(idx); }}
                className="opacity-0 group-hover:opacity-100 text-zinc-600 hover:text-red-400 transition-all"
              >
                <Trash2 size={12} />
              </button>
            </div>
          );
        })}
      </div>

      {/* Now playing reminder */}
      {currentTrack && (
        <div className="px-4 py-2 border-t border-zinc-800 flex items-center gap-2">
          <div className="flex gap-0.5 items-end h-3">
            {isPlaying && (
              <>
                <div className="w-1 bg-violet-400 rounded-sm bar1" />
                <div className="w-1 bg-violet-400 rounded-sm bar2" />
                <div className="w-1 bg-violet-400 rounded-sm bar3" />
              </>
            )}
            {!isPlaying && <Play size={12} className="text-zinc-500" />}
          </div>
          <span className="text-xs text-zinc-400 truncate">{currentTrack.name}</span>
        </div>
      )}
    </div>
  );
}
