import axios from 'axios';
import { Track } from '../types';

const api = axios.create({ baseURL: '/api/music' });

function mapTrack(t: Track): Track {
  return {
    ...t,
    cover: t.cover || 'https://placehold.co/300x300/27272a/a78bfa?text=♪',
  };
}

export async function searchTracks(query: string, limit = 20, offset = 0): Promise<Track[]> {
  const { data } = await api.get<{ tracks: Track[] }>('/search', { params: { q: query, limit, offset } });
  return data.tracks.map(mapTrack);
}

export async function getTrendingTracks(): Promise<Track[]> {
  const { data } = await api.get<{ tracks: Track[] }>('/trending');
  return data.tracks.map(mapTrack);
}

export async function getNewTracks(): Promise<Track[]> {
  const { data } = await api.get<{ tracks: Track[] }>('/new');
  return data.tracks.map(mapTrack);
}

export async function getTracksByGenre(genre: string, limit = 25): Promise<Track[]> {
  const { data } = await api.get<{ tracks: Track[] }>(`/genre/${genre}`, { params: { limit } });
  return data.tracks.map(mapTrack);
}

export async function getRadioTracks(): Promise<Track[]> {
  const { data } = await api.get<{ tracks: Track[] }>('/radio');
  return data.tracks.map(mapTrack);
}

export async function getGenres(): Promise<string[]> {
  const { data } = await api.get<{ genres: string[] }>('/genres');
  return data.genres;
}
