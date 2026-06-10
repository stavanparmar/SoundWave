import { Play, Pause, Heart, PlusCircle, ListPlus } from 'lucide-react';
import { Track } from '../../types';
import { usePlayerStore } from '../../store/playerStore';
import { toast } from 'react-toastify';

interface Props {
  track: Track;
  tracks: Track[];
  index: number;
  showIndex?: boolean;
}

function formatDuration(s: number) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

export default function TrackCard({ track, tracks, index, showIndex = false }: Props) {
  const { currentTrack, isPlaying, setQueue, togglePlay, toggleFavorite, isFavorite, addToQueue, playlists, addToPlaylist } = usePlayerStore();
  const isActive = currentTrack?.id === track.id;
  const fav = isFavorite(track.id);

  const handlePlay = () => {
    if (isActive) {
      togglePlay();
    } else {
      setQueue(tracks, index);
    }
  };

  const handleAddToPlaylist = () => {
    if (playlists.length === 0) {
      toast.info('Create a playlist first from the sidebar');
      return;
    }
    // Simple select - just add to first playlist for now; can be extended
    const pl = playlists[0];
    addToPlaylist(pl.id, track);
    toast.success(`Added to "${pl.name}"`);
  };

  return (
    <div
      className={`group flex items-center gap-3 px-3 py-2 rounded-lg transition-colors cursor-pointer ${
        isActive ? 'bg-violet-600/10 text-violet-300' : 'hover:bg-white/5'
      }`}
    >
      {/* Index / play button */}
      <div className="w-8 flex items-center justify-center flex-shrink-0">
        {isActive && isPlaying ? (
          <div className="flex gap-0.5 items-end h-4">
            <div className="w-1 bg-violet-400 rounded-sm bar1" />
            <div className="w-1 bg-violet-400 rounded-sm bar2" />
            <div className="w-1 bg-violet-400 rounded-sm bar3" />
          </div>
        ) : (
          <>
            {showIndex && (
              <span className="text-sm text-zinc-500 group-hover:hidden">{index + 1}</span>
            )}
            <button
              onClick={handlePlay}
              className={`text-white ${showIndex ? 'hidden group-hover:block' : ''}`}
            >
              {isActive && !isPlaying ? (
                <Play size={16} fill="currentColor" />
              ) : (
                <Play size={16} fill="currentColor" className={isActive ? 'text-violet-400' : ''} />
              )}
            </button>
          </>
        )}
        {!showIndex && (
          <button onClick={handlePlay} className="text-white">
            {isActive && isPlaying ? null : <Play size={16} fill="currentColor" className={isActive ? 'text-violet-400' : 'opacity-0 group-hover:opacity-100'} />}
          </button>
        )}
      </div>

      {/* Cover */}
      <img
        src={track.cover}
        alt={track.album}
        className="w-10 h-10 rounded object-cover flex-shrink-0"
        onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/40x40/27272a/a78bfa?text=♪'; }}
      />

      {/* Info */}
      <div className="flex-1 min-w-0" onClick={handlePlay}>
        <p className={`text-sm font-medium truncate ${isActive ? 'text-violet-300' : 'text-white'}`}>{track.name}</p>
        <p className="text-xs text-zinc-400 truncate">{track.artist} · {track.album}</p>
      </div>

      {/* Duration + actions */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => toggleFavorite(track)}
            className={`p-1 rounded transition-colors ${fav ? 'text-pink-400' : 'text-zinc-500 hover:text-pink-400'}`}
            title="Favorite"
          >
            <Heart size={14} fill={fav ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={() => { addToQueue(track); toast.success('Added to queue'); }}
            className="p-1 rounded text-zinc-500 hover:text-violet-400 transition-colors"
            title="Add to queue"
          >
            <PlusCircle size={14} />
          </button>
          <button
            onClick={handleAddToPlaylist}
            className="p-1 rounded text-zinc-500 hover:text-violet-400 transition-colors"
            title="Add to playlist"
          >
            <ListPlus size={14} />
          </button>
        </div>
        <span className="text-xs text-zinc-500 w-10 text-right tabular-nums">{formatDuration(track.duration)}</span>
      </div>
    </div>
  );
}
