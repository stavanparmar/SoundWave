import { useEffect, useState } from 'react';
import { getTracksByGenre } from '../services/musicApi';
import { Track } from '../types';
import TrackCard from '../components/Track/TrackCard';
import { usePlayerStore } from '../store/playerStore';
import { Loader2, Play } from 'lucide-react';

export default function GenrePage() {
  const { activeGenre, setQueue } = usePlayerStore();
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!activeGenre) return;
    setLoading(true);
    getTracksByGenre(activeGenre, 40)
      .then(setTracks)
      .finally(() => setLoading(false));
  }, [activeGenre]);

  return (
    <div className="px-6 py-6">
      <div className="flex items-end gap-5 mb-6">
        <div className="w-36 h-36 rounded-2xl bg-gradient-to-br from-violet-600 to-pink-700 flex items-center justify-center shadow-2xl">
          <span className="text-5xl capitalize">{activeGenre?.[0] ?? '♪'}</span>
        </div>
        <div>
          <p className="text-xs text-zinc-400 uppercase tracking-widest mb-1">Genre</p>
          <h1 className="text-3xl font-bold text-white capitalize">{activeGenre}</h1>
          <p className="text-zinc-400 mt-1 text-sm">{tracks.length} tracks</p>
          {tracks.length > 0 && (
            <button
              onClick={() => setQueue(tracks, 0)}
              className="mt-3 btn-primary flex items-center gap-2"
            >
              <Play size={16} fill="white" /> Play All
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 size={28} className="animate-spin text-violet-400" />
        </div>
      ) : (
        <div className="space-y-1">
          {tracks.map((track, i) => (
            <TrackCard key={track.id} track={track} tracks={tracks} index={i} showIndex />
          ))}
        </div>
      )}
    </div>
  );
}
