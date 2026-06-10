import { Home, Search, Heart, ListMusic, Music2, Plus, Trash2, Radio } from 'lucide-react';
import { usePlayerStore } from '../../store/playerStore';
import { toast } from 'react-toastify';

export default function Sidebar() {
  const { activeView, setView, playlists, createPlaylist, deletePlaylist, recentlyPlayed } = usePlayerStore();

  const navItems = [
    { icon: Home, label: 'Home', view: 'home' as const },
    { icon: Search, label: 'Search', view: 'search' as const },
    { icon: Heart, label: 'Favorites', view: 'favorites' as const },
    { icon: Radio, label: 'Radio', view: 'home' as const },
  ];

  const handleNewPlaylist = () => {
    const name = prompt('Playlist name:');
    if (name?.trim()) {
      createPlaylist(name.trim());
      toast.success(`Playlist "${name.trim()}" created`);
    }
  };

  return (
    <aside className="w-60 bg-zinc-900 flex flex-col border-r border-zinc-800 flex-shrink-0">
      {/* Logo */}
      <div className="px-5 py-5 flex items-center gap-2">
        <Music2 className="text-violet-400" size={26} />
        <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
          SoundWave
        </span>
      </div>

      {/* Main Nav */}
      <nav className="px-3 space-y-1">
        {navItems.map(({ icon: Icon, label, view }) => (
          <button
            key={label}
            onClick={() => setView(view)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeView === view && label !== 'Radio'
                ? 'bg-violet-600/20 text-violet-300'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </nav>

      <div className="mx-4 my-3 border-t border-zinc-800" />

      {/* Playlists */}
      <div className="flex-1 overflow-y-auto px-3">
        <div className="flex items-center justify-between px-2 mb-2">
          <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Playlists</span>
          <button
            onClick={handleNewPlaylist}
            className="text-zinc-500 hover:text-violet-400 transition-colors"
            title="New playlist"
          >
            <Plus size={16} />
          </button>
        </div>

        {playlists.length === 0 && (
          <p className="text-xs text-zinc-600 px-2 py-1">No playlists yet</p>
        )}

        {playlists.map((pl) => (
          <div
            key={pl.id}
            className={`group flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors ${
              activeView === 'playlist' ? 'bg-violet-600/20 text-violet-300' : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
            onClick={() => setView('playlist', { playlistId: pl.id })}
          >
            <div className="flex items-center gap-2 min-w-0">
              <ListMusic size={15} className="flex-shrink-0" />
              <span className="text-sm truncate">{pl.name}</span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                deletePlaylist(pl.id);
                toast.info('Playlist deleted');
              }}
              className="opacity-0 group-hover:opacity-100 text-zinc-600 hover:text-red-400 transition-all ml-1"
            >
              <Trash2 size={13} />
            </button>
          </div>
        ))}
      </div>

      {/* Recent track mini */}
      {recentlyPlayed.length > 0 && (
        <div className="px-4 py-3 border-t border-zinc-800">
          <p className="text-xs text-zinc-600 uppercase tracking-wider mb-1">Last played</p>
          <p className="text-xs text-zinc-300 truncate">{recentlyPlayed[0].name}</p>
          <p className="text-xs text-zinc-500 truncate">{recentlyPlayed[0].artist}</p>
        </div>
      )}
    </aside>
  );
}
