import { Router, Request, Response } from 'express';
import {
  searchTracks,
  getTrendingTracks,
  getNewTracks,
  getTracksByGenre,
  getRadioTracks,
  GENRES,
} from '../services/archive';

const router = Router();

function handleError(res: Response, err: unknown) {
  console.error(err);
  res.status(500).json({ error: 'Failed to fetch music data' });
}

router.get('/search', async (req: Request, res: Response) => {
  const { q, limit = '20', offset = '0' } = req.query as Record<string, string>;
  if (!q) return res.status(400).json({ error: 'Query parameter "q" is required' });
  try {
    const tracks = await searchTracks(q, parseInt(limit), parseInt(offset));
    res.json({ tracks });
  } catch (err) {
    handleError(res, err);
  }
});

router.get('/trending', async (_req: Request, res: Response) => {
  try {
    const tracks = await getTrendingTracks(25);
    res.json({ tracks });
  } catch (err) {
    handleError(res, err);
  }
});

router.get('/new', async (_req: Request, res: Response) => {
  try {
    const tracks = await getNewTracks(25);
    res.json({ tracks });
  } catch (err) {
    handleError(res, err);
  }
});

router.get('/radio', async (_req: Request, res: Response) => {
  try {
    const tracks = await getRadioTracks(30);
    res.json({ tracks });
  } catch (err) {
    handleError(res, err);
  }
});

router.get('/genre/:genre', async (req: Request, res: Response) => {
  const { genre } = req.params;
  const { limit = '25' } = req.query as Record<string, string>;
  try {
    const tracks = await getTracksByGenre(genre, parseInt(limit));
    res.json({ tracks });
  } catch (err) {
    handleError(res, err);
  }
});

router.get('/genres', (_req: Request, res: Response) => {
  res.json({ genres: GENRES });
});

export default router;
