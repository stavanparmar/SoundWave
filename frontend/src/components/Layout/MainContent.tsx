import { usePlayerStore } from '../../store/playerStore';
import HomePage from '../../pages/HomePage';
import SearchPage from '../../pages/SearchPage';
import FavoritesPage from '../../pages/FavoritesPage';
import PlaylistPage from '../../pages/PlaylistPage';
import GenrePage from '../../pages/GenrePage';

export default function MainContent() {
  const { activeView } = usePlayerStore();

  return (
    <main className="flex-1 overflow-y-auto bg-gradient-to-b from-zinc-900 to-zinc-950">
      {activeView === 'home' && <HomePage />}
      {activeView === 'search' && <SearchPage />}
      {activeView === 'favorites' && <FavoritesPage />}
      {activeView === 'playlist' && <PlaylistPage />}
      {activeView === 'genre' && <GenrePage />}
    </main>
  );
}
