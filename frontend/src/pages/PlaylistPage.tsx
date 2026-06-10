import { ListMusic, Music, Play } from 'lucide-react';
import { usePlayerStore } from '../store/playerStore';
import TrackCard from '../components/Track/TrackCard';

export default function PlaylistPage() {
  const { playlists, activePlaylistId, setQueue } = usePlayerStore();
  const playlist = playlists.find((p) => p.id === activePlaylistId);

  if (!playlist) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-zinc-600">
        <ListMusic size={40} className="mb-3" />
        <p>Playlist not found</p>
      </div>
    );
  }

  return (
    <div className="px-6 py-6">
      <div className="flex items-end gap-5 mb-6">
        <div className="w-36 h-36 rounded-2xl bg-gradient-to-br from-violet-700 to-purple-900 flex items-center justify-center shadow-2xl">
          <ListMusic size={52} className="text-white/60" />
        </div>
        <div>
          <p className="text-xs text-zinc-400 uppercase tracking-widest mb-1">Playlist</p>
          <h1 className="text-3xl font-bold text-white">{playlist.name}</h1>
          <p className="text-zinc-400 mt-1 text-sm">{playlist.tracks.length} tracks</p>
          {playlist.tracks.length > 0 && (
            <button
              onClick={() => setQueue(playlist.tracks, 0)}
              className="mt-3 btn-primary flex items-center gap-2"
            >
              <Play size={16} fill="white" /> Play All
            </button>
          )}
        </div>
      </div>

      {playlist.tracks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-zinc-600">
          <Music size={36} className="mb-3" />
          <p>No tracks yet · Add from search results</p>
        </div>
      ) : (
        <div className="space-y-1">
          {playlist.tracks.map((track, i) => (
            <TrackCard key={track.id} track={track} tracks={playlist.tracks} index={i} showIndex />
          ))}
        </div>
      )}
    </div>
  );
}
