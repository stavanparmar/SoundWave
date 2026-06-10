import { Heart, Music } from 'lucide-react';
import { usePlayerStore } from '../../store/playerStore';

export default function NowPlaying() {
  const { currentTrack, toggleFavorite, isFavorite } = usePlayerStore();

  if (!currentTrack) {
    return (
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-lg bg-zinc-800 flex items-center justify-center flex-shrink-0">
          <Music size={20} className="text-zinc-600" />
        </div>
        <div>
          <p className="text-sm text-zinc-500">Nothing playing</p>
        </div>
      </div>
    );
  }

  const fav = isFavorite(currentTrack.id);

  return (
    <div className="flex items-center gap-3">
      <img
        src={currentTrack.cover}
        alt={currentTrack.album}
        className="w-12 h-12 rounded-lg object-cover flex-shrink-0 shadow-lg"
        onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/48x48/27272a/a78bfa?text=♪'; }}
      />
      <div className="min-w-0">
        <p className="text-sm font-medium text-white truncate">{currentTrack.name}</p>
        <p className="text-xs text-zinc-400 truncate">{currentTrack.artist}</p>
      </div>
      <button
        onClick={() => toggleFavorite(currentTrack)}
        className={`flex-shrink-0 transition-colors ${fav ? 'text-pink-400' : 'text-zinc-500 hover:text-pink-400'}`}
      >
        <Heart size={16} fill={fav ? 'currentColor' : 'none'} />
      </button>
    </div>
  );
}
