import axios from 'axios';
import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 300 }); // Cache for 5 minutes
const JAMENDO_BASE = 'https://api.jamendo.com/v3.0';
const CLIENT_ID = process.env.JAMENDO_CLIENT_ID || 'b6747d04';

export interface JamendoTrack {
  id: string;
  name: string;
  duration: number;
  artist_id: string;
  artist_name: string;
  album_id: string;
  album_name: string;
  album_image: string;
  image: string;
  audio: string;
  audiodownload: string;
  shareurl: string;
  shorturl: string;
  license_ccurl: string;
}

interface JamendoResponse<T> {
  headers: { status: string; code: number; error_message: string; warnings: string; results_count: number };
  results: T[];
}

async function get<T>(endpoint: string, params: Record<string, string | number>): Promise<T[]> {
  const cacheKey = `${endpoint}_${JSON.stringify(params)}`;
  const cached = cache.get<T[]>(cacheKey);
  if (cached) return cached;

  const { data } = await axios.get<JamendoResponse<T>>(`${JAMENDO_BASE}${endpoint}`, {
    params: {
      client_id: CLIENT_ID,
      format: 'json',
      ...params,
    },
    timeout: 10000,
  });

  cache.set(cacheKey, data.results);

  if (data.headers.warnings) {
    console.warn(`⚠️  Jamendo warning: ${data.headers.warnings}`);
  }

  return data.results;
}

export async function searchTracks(query: string, limit = 20, offset = 0): Promise<JamendoTrack[]> {
  return get<JamendoTrack>('/tracks/', {
    search: query,
    limit,
    offset,
    include: 'musicinfo',
    imagesize: 300,
    audioformat: 'mp31',
  });
}

export async function getTrendingTracks(limit = 20): Promise<JamendoTrack[]> {
  return get<JamendoTrack>('/tracks/', {
    limit,
    orderby: 'popularity_total',
    include: 'musicinfo',
    imagesize: 300,
    audioformat: 'mp31',
  });
}

export async function getNewTracks(limit = 20): Promise<JamendoTrack[]> {
  return get<JamendoTrack>('/tracks/', {
    limit,
    orderby: 'releasedate_desc',
    include: 'musicinfo',
    imagesize: 300,
    audioformat: 'mp31',
  });
}

export async function getTracksByGenre(genre: string, limit = 20): Promise<JamendoTrack[]> {
  return get<JamendoTrack>('/tracks/', {
    tags: genre,
    limit,
    orderby: 'popularity_total',
    include: 'musicinfo',
    imagesize: 300,
    audioformat: 'mp31',
  });
}

export async function getTracksByArtist(artistName: string, limit = 20): Promise<JamendoTrack[]> {
  return get<JamendoTrack>('/tracks/', {
    artist_name: artistName,
    limit,
    include: 'musicinfo',
    imagesize: 300,
    audioformat: 'mp31',
  });
}

export async function getTrackById(id: string): Promise<JamendoTrack | null> {
  const results = await get<JamendoTrack>('/tracks/', {
    id,
    include: 'musicinfo',
    imagesize: 300,
    audioformat: 'mp31',
  });
  return results[0] ?? null;
}

export async function getRadioTracks(limit = 30): Promise<JamendoTrack[]> {
  return get<JamendoTrack>('/tracks/', {
    limit,
    orderby: 'popularity_week',
    include: 'musicinfo',
    imagesize: 300,
    audioformat: 'mp31',
    boost: 'popularity_total',
  });
}

export const GENRES = [
  'pop', 'rock', 'jazz', 'classical', 'electronic', 'hiphop',
  'ambient', 'folk', 'reggae', 'metal', 'blues', 'country',
  'rnb', 'soul', 'lofi', 'acoustic', 'indie', 'dance',
];
