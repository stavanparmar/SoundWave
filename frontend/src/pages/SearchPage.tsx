import { useState, useCallback, useEffect, useRef } from 'react';
import { searchTracks } from '../services/musicApi';
import { Track } from '../types';
import TrackCard from '../components/Track/TrackCard';
import { Search, Loader2, Music } from 'lucide-react';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Track[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const doSearch = useCallback(async (q: string, offset = 0) => {
    if (!q.trim()) { setResults([]); setHasMore(false); return; }
    setLoading(true);
    try {
      const tracks = await searchTracks(q, 20, offset);
      if (offset === 0) {
        setResults(tracks);
      } else {
        setResults((prev) => [...prev, ...tracks]);
      }
      setHasMore(tracks.length === 20);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setPage(0);
      doSearch(query, 0);
    }, 400);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [query, doSearch]);

  const loadMore = () => {
    const next = page + 1;
    setPage(next);
    doSearch(query, next * 20);
  };

  return (
    <div className="px-6 py-6">
      {/* Search input */}
      <div className="relative mb-6">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search songs, artists, albums..."
          autoFocus
          className="w-full pl-11 pr-4 py-3 bg-zinc-800 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-sm transition"
        />
      </div>

      {/* Empty state */}
      {!query && !loading && (
        <div className="flex flex-col items-center justify-center py-24 text-zinc-600">
          <Music size={48} className="mb-4" />
          <p className="text-lg font-medium">Search free music</p>
          <p className="text-sm mt-1">Powered by Jamendo · CC licensed tracks</p>
        </div>
      )}

      {/* Loading */}
      {loading && results.length === 0 && (
        <div className="flex justify-center py-16">
          <Loader2 size={28} className="animate-spin text-violet-400" />
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div>
          <p className="text-sm text-zinc-500 mb-3">{results.length} results</p>
          <div className="space-y-1">
            {results.map((track, i) => (
              <TrackCard key={`${track.id}_${i}`} track={track} tracks={results} index={i} showIndex />
            ))}
          </div>

          {hasMore && (
            <div className="flex justify-center mt-6">
              <button
                onClick={loadMore}
                disabled={loading}
                className="btn-primary flex items-center gap-2"
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : null}
                Load more
              </button>
            </div>
          )}
        </div>
      )}

      {/* No results */}
      {!loading && query && results.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-zinc-600">
          <Search size={36} className="mb-3" />
          <p>No results for "{query}"</p>
        </div>
      )}
    </div>
  );
}
