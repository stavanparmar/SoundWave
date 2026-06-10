import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Track, Playlist, RepeatMode, PlayerState } from '../types';

interface PlayerActions {
  setCurrentTrack: (track: Track) => void;
  setQueue: (tracks: Track[], startIndex?: number) => void;
  addToQueue: (track: Track) => void;
  removeFromQueue: (index: number) => void;
  clearQueue: () => void;
  next: () => void;
  previous: () => void;
  togglePlay: () => void;
  setPlaying: (v: boolean) => void;
  setLoading: (v: boolean) => void;
  setVolume: (v: number) => void;
  setProgress: (v: number) => void;
  setDuration: (v: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  toggleFavorite: (track: Track) => void;
  isFavorite: (id: string) => boolean;
  createPlaylist: (name: string) => void;
  deletePlaylist: (id: string) => void;
  addToPlaylist: (playlistId: string, track: Track) => void;
  removeFromPlaylist: (playlistId: string, trackId: string) => void;
  addToRecent: (track: Track) => void;
  setQueueOpen: (v: boolean) => void;
  setView: (view: PlayerState['activeView'], extra?: { genre?: string; playlistId?: string }) => void;
}

type Store = PlayerState & PlayerActions;

export const usePlayerStore = create<Store>()(
  persist(
    (set, get) => ({
      currentTrack: null,
      queue: [],
      originalQueue: [],
      currentIndex: 0,
      isPlaying: false,
      isLoading: false,
      volume: 0.8,
      progress: 0,
      duration: 0,
      isShuffle: false,
      repeatMode: 'none',
      favorites: [],
      playlists: [],
      recentlyPlayed: [],
      isQueueOpen: false,
      activeView: 'home',
      activeGenre: '',
      activePlaylistId: null,

      setCurrentTrack: (track) => {
        set({ currentTrack: track, isPlaying: true, progress: 0 });
        get().addToRecent(track);
      },

      setQueue: (tracks, startIndex = 0) => {
        const state = get();
        let queue = [...tracks];
        if (state.isShuffle) {
          const rest = [...tracks];
          const current = rest.splice(startIndex, 1)[0];
          for (let i = rest.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [rest[i], rest[j]] = [rest[j], rest[i]];
          }
          queue = [current, ...rest];
          set({ queue, originalQueue: tracks, currentIndex: 0, currentTrack: current, isPlaying: true, progress: 0 });
          get().addToRecent(current);
        } else {
          set({ queue, originalQueue: tracks, currentIndex: startIndex, currentTrack: tracks[startIndex], isPlaying: true, progress: 0 });
          get().addToRecent(tracks[startIndex]);
        }
      },

      addToQueue: (track) => set((s) => ({ queue: [...s.queue, track] })),

      removeFromQueue: (index) =>
        set((s) => {
          const queue = [...s.queue];
          queue.splice(index, 1);
          return { queue };
        }),

      clearQueue: () => set({ queue: [], currentIndex: 0 }),

      next: () => {
        const { queue, currentIndex, repeatMode } = get();
        if (!queue.length) return;
        if (repeatMode === 'one') {
          set({ progress: 0, isPlaying: true });
          return;
        }
        const nextIndex = currentIndex + 1;
        if (nextIndex >= queue.length) {
          if (repeatMode === 'all') {
            const track = queue[0];
            set({ currentIndex: 0, currentTrack: track, isPlaying: true, progress: 0 });
            get().addToRecent(track);
          } else {
            set({ isPlaying: false, progress: 0 });
          }
        } else {
          const track = queue[nextIndex];
          set({ currentIndex: nextIndex, currentTrack: track, isPlaying: true, progress: 0 });
          get().addToRecent(track);
        }
      },

      previous: () => {
        const { queue, currentIndex, progress } = get();
        if (!queue.length) return;
        if (progress > 3) {
          set({ progress: 0 });
          return;
        }
        const prevIndex = Math.max(0, currentIndex - 1);
        const track = queue[prevIndex];
        set({ currentIndex: prevIndex, currentTrack: track, isPlaying: true, progress: 0 });
        get().addToRecent(track);
      },

      togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
      setPlaying: (v) => set({ isPlaying: v }),
      setLoading: (v) => set({ isLoading: v }),
      setVolume: (v) => set({ volume: Math.min(1, Math.max(0, v)) }),
      setProgress: (v) => set({ progress: v }),
      setDuration: (v) => set({ duration: v }),

      toggleShuffle: () => {
        const { isShuffle, queue, originalQueue, currentIndex, currentTrack } = get();
        if (!isShuffle) {
          const rest = queue.filter((_, i) => i !== currentIndex);
          for (let i = rest.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [rest[i], rest[j]] = [rest[j], rest[i]];
          }
          const shuffled = currentTrack ? [currentTrack, ...rest] : rest;
          set({ isShuffle: true, queue: shuffled, originalQueue: queue, currentIndex: 0 });
        } else {
          const origIndex = originalQueue.findIndex((t) => t.id === currentTrack?.id);
          set({ isShuffle: false, queue: originalQueue, currentIndex: Math.max(0, origIndex) });
        }
      },

      cycleRepeat: () =>
        set((s) => {
          const modes: RepeatMode[] = ['none', 'all', 'one'];
          const next = modes[(modes.indexOf(s.repeatMode) + 1) % modes.length];
          return { repeatMode: next };
        }),

      toggleFavorite: (track) =>
        set((s) => {
          const exists = s.favorites.some((f) => f.id === track.id);
          return { favorites: exists ? s.favorites.filter((f) => f.id !== track.id) : [track, ...s.favorites] };
        }),

      isFavorite: (id) => get().favorites.some((f) => f.id === id),

      createPlaylist: (name) =>
        set((s) => ({
          playlists: [
            ...s.playlists,
            { id: `pl_${Date.now()}`, name, tracks: [], createdAt: Date.now() },
          ],
        })),

      deletePlaylist: (id) =>
        set((s) => ({ playlists: s.playlists.filter((p) => p.id !== id) })),

      addToPlaylist: (playlistId, track) =>
        set((s) => ({
          playlists: s.playlists.map((p) =>
            p.id === playlistId && !p.tracks.some((t) => t.id === track.id)
              ? { ...p, tracks: [...p.tracks, track] }
              : p
          ),
        })),

      removeFromPlaylist: (playlistId, trackId) =>
        set((s) => ({
          playlists: s.playlists.map((p) =>
            p.id === playlistId ? { ...p, tracks: p.tracks.filter((t) => t.id !== trackId) } : p
          ),
        })),

      addToRecent: (track) =>
        set((s) => {
          const filtered = s.recentlyPlayed.filter((t) => t.id !== track.id);
          return { recentlyPlayed: [track, ...filtered].slice(0, 50) };
        }),

      setQueueOpen: (v) => set({ isQueueOpen: v }),

      setView: (view, extra) =>
        set({
          activeView: view,
          activeGenre: extra?.genre ?? '',
          activePlaylistId: extra?.playlistId ?? null,
        }),
    }),
    {
      name: 'music-player-storage',
      partialize: (s) => ({
        favorites: s.favorites,
        playlists: s.playlists,
        recentlyPlayed: s.recentlyPlayed,
        volume: s.volume,
        isShuffle: s.isShuffle,
        repeatMode: s.repeatMode,
      }),
    }
  )
);
