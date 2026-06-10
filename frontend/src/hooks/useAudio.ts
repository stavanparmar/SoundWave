import { useEffect, useRef, useCallback } from 'react';
import { Howl } from 'howler';
import { usePlayerStore } from '../store/playerStore';
import { useAudioCtx } from '../context/AudioContext';

export function useAudio() {
  const howlRef = useRef<Howl | null>(null);
  const rafRef = useRef<number>(0);
  const { seekFn } = useAudioCtx();

  const {
    currentTrack,
    isPlaying,
    volume,
    progress,
    setProgress,
    setDuration,
    setLoading,
    setPlaying,
    next,
  } = usePlayerStore();

  const stopRAF = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  const startRAF = useCallback(() => {
    stopRAF();
    const tick = () => {
      const h = howlRef.current;
      if (h && h.playing()) {
        setProgress(h.seek() as number);
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [setProgress, stopRAF]);

  // Load new track when currentTrack changes
  useEffect(() => {
    if (!currentTrack) return;
    if (howlRef.current) {
      howlRef.current.unload();
      stopRAF();
    }
    setLoading(true);
    setProgress(0);

    const howl = new Howl({
      src: [currentTrack.audioUrl],
      html5: true,
      volume,
      onload: () => {
        setDuration(howl.duration());
        setLoading(false);
      },
      onloaderror: () => {
        setLoading(false);
        setPlaying(false);
      },
      onplay: () => startRAF(),
      onpause: () => stopRAF(),
      onstop: () => stopRAF(),
      onend: () => {
        stopRAF();
        next();
      },
    });

    howlRef.current = howl;

    if (isPlaying) howl.play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrack?.id]);

  // Play / pause
  useEffect(() => {
    const h = howlRef.current;
    if (!h) return;
    if (isPlaying && !h.playing()) {
      h.play();
    } else if (!isPlaying && h.playing()) {
      h.pause();
    }
  }, [isPlaying]);

  // Volume
  useEffect(() => {
    howlRef.current?.volume(volume);
  }, [volume]);

  // Seek from outside (e.g. progress bar click)
  const seek = useCallback((seconds: number) => {
    howlRef.current?.seek(seconds);
    setProgress(seconds);
  }, [setProgress]);

  // Register seek in context so ProgressBar can call it
  useEffect(() => { seekFn.current = seek; }, [seek, seekFn]);

  // Cleanup
  useEffect(() => {
    return () => {
      stopRAF();
      howlRef.current?.unload();
    };
  }, [stopRAF]);

  return { seek };
}
