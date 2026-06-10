import React, { createContext, useContext, useRef } from 'react';

interface AudioContextValue {
  seekFn: React.MutableRefObject<(seconds: number) => void>;
}

const AudioCtx = createContext<AudioContextValue>({
  seekFn: { current: () => {} },
});

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const seekFn = useRef<(seconds: number) => void>(() => {});
  return <AudioCtx.Provider value={{ seekFn }}>{children}</AudioCtx.Provider>;
}

export function useAudioCtx() {
  return useContext(AudioCtx);
}
