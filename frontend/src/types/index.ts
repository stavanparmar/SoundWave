export interface Track {
  id: string;
  name: string;
  artist: string;
  artistId: string;
  album: string;
  albumId: string;
  cover: string;
  audioUrl: string;
  duration: number;
  shareUrl: string;
  licenseUrl: string;
}

export interface Playlist {
  id: string;
  name: string;
  tracks: Track[];
  createdAt: number;
  cover?: string;
}

export type RepeatMode = 'none' | 'one' | 'all';

export interface PlayerState {
  currentTrack: Track | null;
  queue: Track[];
  originalQueue: Track[];
  currentIndex: number;
  isPlaying: boolean;
  isLoading: boolean;
  volume: number;
  progress: number;
  duration: number;
  isShuffle: boolean;
  repeatMode: RepeatMode;
  favorites: Track[];
  playlists: Playlist[];
  recentlyPlayed: Track[];
  isQueueOpen: boolean;
  activeView: 'home' | 'search' | 'favorites' | 'playlist' | 'genre';
  activeGenre: string;
  activePlaylistId: string | null;
}
