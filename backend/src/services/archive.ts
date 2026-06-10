import axios from 'axios';
import NodeCache from 'node-cache';
import https from 'https';

const cache = new NodeCache({ stdTTL: 7200 }); // 2-hour cache
const BASE = 'https://archive.org';

// Allow self-signed certificates (needed in corporate proxy / VPN environments)
const httpsAgent = new https.Agent({ rejectUnauthorized: false });

export interface ArchiveTrack {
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

interface SearchDoc {
  identifier: string;
  title?: string;
  creator?: string | string[];
  year?: string;
  subject?: string | string[];
}

interface MetaFile {
  name: string;
  format?: string;
  length?: string;
  title?: string;
  creator?: string;
  album?: string;
  track?: string;
}

interface ItemMeta {
  metadata: {
    identifier: string;
    title?: string;
    creator?: string | string[];
    album?: string;
    licenseurl?: string;
  };
  files: MetaFile[];
}

async function searchDocs(
  query: string,
  rows = 30,
  page = 1,
  sort = 'downloads desc'
): Promise<SearchDoc[]> {
  const cacheKey = `docs_${query}_${rows}_${page}_${sort}`;
  const cached = cache.get<SearchDoc[]>(cacheKey);
  if (cached) return cached;

  const { data } = await axios.get(`${BASE}/advancedsearch.php`, {
    httpsAgent,
    params: {
      q: query,
      'fl[]': 'identifier,title,creator,year,subject',
      rows,
      page,
      output: 'json',
      'sort[]': sort,
    },
    timeout: 15000,
  });

  const docs: SearchDoc[] = data?.response?.docs ?? [];
  cache.set(cacheKey, docs, 600); // 10 min for search result lists
  return docs;
}

async function getItemMeta(identifier: string): Promise<ItemMeta | null> {
  const cacheKey = `meta_${identifier}`;
  const cached = cache.get<ItemMeta>(cacheKey);
  if (cached) return cached;

  try {
    const { data } = await axios.get(`${BASE}/metadata/${identifier}`, {
      httpsAgent,
      timeout: 10000,
    });
    cache.set(cacheKey, data);
    return data as ItemMeta;
  } catch {
    return null;
  }
}

function pickMp3Files(files: MetaFile[]): MetaFile[] {
  // Accept any .mp3 file; only skip hidden/metadata files starting with '_'
  const mp3s = files.filter(
    (f) => f.name && f.name.toLowerCase().endsWith('.mp3') && !f.name.startsWith('_')
  );
  // Prefer non-VBR and higher-quality copies first
  return mp3s.sort((a, b) => {
    const aVbr = a.name.includes('_vbr') ? 1 : 0;
    const bVbr = b.name.includes('_vbr') ? 1 : 0;
    return aVbr - bVbr;
  });
}

function normalizeArtist(creator?: string | string[]): string {
  if (!creator) return 'Unknown Artist';
  return Array.isArray(creator) ? creator[0] : creator;
}

function docsToTracks(
  docs: SearchDoc[],
  metas: (ItemMeta | null)[],
  maxPerAlbum = 1
): ArchiveTrack[] {
  const tracks: ArchiveTrack[] = [];
  for (let i = 0; i < docs.length; i++) {
    const doc = docs[i];
    const meta = metas[i];
    if (!meta) continue;

    const mp3s = pickMp3Files(meta.files);
    if (mp3s.length === 0) continue;

    const artist = normalizeArtist(meta.metadata.creator ?? doc.creator);
    const album = meta.metadata.album ?? meta.metadata.title ?? doc.title ?? '';
    const cover = `${BASE}/services/img/${doc.identifier}`;
    const shareUrl = `${BASE}/details/${doc.identifier}`;
    const licenseUrl =
      meta.metadata.licenseurl ?? 'https://creativecommons.org/licenses/by/4.0/';

    for (const file of mp3s.slice(0, maxPerAlbum)) {
      tracks.push({
        id: `${doc.identifier}__${file.name}`,
        name: (
          file.title ??
          file.name
            .replace(/\.mp3$/i, '')
            .replace(/[_-]+/g, ' ')
            .trim()
        ),
        artist: file.creator ?? artist,
        artistId: doc.identifier,
        album,
        albumId: doc.identifier,
        cover,
        audioUrl: `${BASE}/download/${doc.identifier}/${encodeURIComponent(file.name)}`,
        duration: parseFloat(file.length ?? '0'),
        shareUrl,
        licenseUrl,
      });
    }
  }
  return tracks;
}

async function fetchTracks(
  query: string,
  rows = 25,
  page = 1,
  sort = 'downloads desc',
  maxPerAlbum = 1
): Promise<ArchiveTrack[]> {
  const cacheKey = `tracks_${query}_${rows}_${page}_${sort}_${maxPerAlbum}`;
  const cached = cache.get<ArchiveTrack[]>(cacheKey);
  if (cached) return cached;

  const docs = await searchDocs(query, rows, page, sort);
  const metas = await Promise.all(docs.map((d) => getItemMeta(d.identifier)));
  const tracks = docsToTracks(docs, metas, maxPerAlbum);

  cache.set(cacheKey, tracks);
  return tracks;
}

// ─── Public API ─────────────────────────────────────────────────────────────

export async function searchTracks(
  q: string,
  limit = 20,
  offset = 0
): Promise<ArchiveTrack[]> {
  const page = Math.floor(offset / limit) + 1;
  const query = `(title:(${q}) OR creator:(${q})) AND mediatype:audio`;
  return fetchTracks(query, limit, page);
}

export async function getTrendingTracks(limit = 25): Promise<ArchiveTrack[]> {
  const query = 'collection:netlabels AND mediatype:audio';
  return fetchTracks(query, limit, 1, 'downloads desc');
}

export async function getNewTracks(limit = 25): Promise<ArchiveTrack[]> {
  const query = 'collection:netlabels AND mediatype:audio';
  return fetchTracks(query, limit, 1, 'publicdate desc');
}

export async function getTracksByGenre(
  genre: string,
  limit = 25
): Promise<ArchiveTrack[]> {
  const query = `subject:(${genre}) AND mediatype:audio AND collection:netlabels`;
  return fetchTracks(query, limit, 1, 'downloads desc');
}

export async function getRadioTracks(limit = 30): Promise<ArchiveTrack[]> {
  return getTrendingTracks(limit);
}

export const GENRES = [
  'pop', 'rock', 'jazz', 'classical', 'electronic', 'hiphop',
  'ambient', 'folk', 'reggae', 'metal', 'blues', 'country',
  'rnb', 'soul', 'lofi', 'acoustic', 'indie', 'dance',
];
