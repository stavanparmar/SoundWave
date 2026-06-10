import { Heart, Music } from 'lucide-react';
import { usePlayerStore } from '../store/playerStore';
import TrackCard from '../components/Track/TrackCard';

export default function FavoritesPage() {
  const { favorites } = usePlayerStore();

  return (
    <div className="px-6 py-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-600 to-rose-700 flex items-center justify-center">
          <Heart size={22} className="text-white" fill="white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Liked Songs</h1>
          <p className="text-sm text-zinc-400">{favorites.length} tracks</p>
        </div>
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-zinc-600">
          <Music size={48} className="mb-4" />
          <p className="text-lg">No favorites yet</p>
          <p className="text-sm mt-1">Hit the ♥ on any track to save it here</p>
        </div>
      ) : (
        <div className="space-y-1">
          {favorites.map((track, i) => (
            <TrackCard key={track.id} track={track} tracks={favorites} index={i} showIndex />
          ))}
        </div>
      )}
    </div>
  );
}
