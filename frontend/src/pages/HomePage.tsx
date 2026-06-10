import { useEffect, useState } from 'react';
import { getTrendingTracks, getNewTracks, getGenres } from '../services/musicApi';
import { Track } from '../types';
import TrackCard from '../components/Track/TrackCard';
import { usePlayerStore } from '../store/playerStore';
import { Loader2, TrendingUp, Sparkles, Music2, WifiOff } from 'lucide-react';

const GENRE_COLORS: Record<string, string> = {
  pop: 'from-pink-600 to-rose-700',
  rock: 'from-orange-600 to-red-700',
  jazz: 'from-amber-600 to-yellow-700',
  classical: 'from-sky-600 to-blue-700',
  electronic: 'from-cyan-500 to-teal-700',
  hiphop: 'from-purple-600 to-indigo-700',
  ambient: 'from-emerald-600 to-green-700',
  folk: 'from-lime-600 to-green-700',
  reggae: 'from-yellow-500 to-green-600',
  metal: 'from-zinc-500 to-zinc-700',
  blues: 'from-blue-600 to-indigo-700',
  country: 'from-amber-500 to-orange-600',
  rnb: 'from-violet-600 to-purple-700',
  soul: 'from-rose-500 to-pink-700',
  lofi: 'from-slate-500 to-zinc-700',
  acoustic: 'from-amber-400 to-orange-600',
  indie: 'from-fuchsia-500 to-violet-700',
  dance: 'from-pink-500 to-orange-500',
};

export default function HomePage() {
  const [trending, setTrending] = useState<Track[]>([]);
  const [newTracks, setNewTracks] = useState<Track[]>([]);
  const [genres, setGenres] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);
  const { recentlyPlayed, setView } = usePlayerStore();

  useEffect(() => {
    Promise.all([getTrendingTracks(), getNewTracks(), getGenres()])
      .then(([t, n, g]) => {
        setTrending(t);
        setNewTracks(n);
        setGenres(g);
        if (t.length === 0 && n.length === 0) setApiError(true);
      })
      .catch(() => setApiError(true))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 size={32} className="animate-spin text-violet-400" />
      </div>
    );
  }

  return (
    <div className="px-6 py-6 space-y-8">
      {/* Hero */}
      <div className="rounded-2xl bg-gradient-to-br from-violet-700 via-purple-700 to-pink-700 p-6 flex items-center gap-5 shadow-xl">
        <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
          <Music2 size={32} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">SoundWave</h1>
          <p className="text-violet-200 text-sm mt-0.5">Free music · CC licensed · No limits</p>
        </div>
      </div>

      {/* Network error banner */}
      {apiError && (
        <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-4 flex gap-3 items-start">
          <WifiOff size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-red-300 font-semibold text-sm">Could not load music</p>
            <p className="text-red-400/80 text-xs mt-1">
              Internet Archive may be temporarily unreachable. Check your internet connection and refresh the page.
            </p>
          </div>
        </div>
      )}

      {/* Recently Played */}
      {recentlyPlayed.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-white mb-3">Recently Played</h2>
          <div className="space-y-1">
            {recentlyPlayed.slice(0, 6).map((track, i) => (
              <TrackCard key={track.id} track={track} tracks={recentlyPlayed} index={i} showIndex />
            ))}
          </div>
        </section>
      )}

      {/* Genres */}
      <section>
        <h2 className="text-lg font-bold text-white mb-3">Browse by Genre</h2>
        <div className="grid grid-cols-3 gap-3">
          {genres.map((g) => (
            <button
              key={g}
              onClick={() => setView('genre', { genre: g })}
              className={`rounded-xl bg-gradient-to-br ${GENRE_COLORS[g] ?? 'from-zinc-600 to-zinc-800'} p-4 text-left text-white font-semibold capitalize text-sm hover:scale-105 transition-transform shadow`}
            >
              {g}
            </button>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp size={18} className="text-violet-400" />
          <h2 className="text-lg font-bold text-white">Trending Now</h2>
        </div>
        <div className="space-y-1">
          {trending.map((track, i) => (
            <TrackCard key={track.id} track={track} tracks={trending} index={i} showIndex />
          ))}
        </div>
      </section>

      {/* New Releases */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={18} className="text-pink-400" />
          <h2 className="text-lg font-bold text-white">New Releases</h2>
        </div>
        <div className="space-y-1">
          {newTracks.map((track, i) => (
            <TrackCard key={track.id} track={track} tracks={newTracks} index={i} showIndex />
          ))}
        </div>
      </section>
    </div>
  );
}
