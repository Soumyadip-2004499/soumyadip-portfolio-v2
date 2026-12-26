import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { DEFAULT_TRACK_INDEX, playlist, type MusicTrack } from '../data/music';
import { lofiEngine } from '../utils/lofiEngine';
import { sfx } from '../utils/sfx';

export type AudioMode = 'preview' | 'lofi';

interface MusicContextValue {
  tracks: MusicTrack[];
  currentIndex: number;
  currentTrack: MusicTrack;
  isPlaying: boolean;
  isLoading: boolean;
  mode: AudioMode;
  fallbackNotice: string | null;
  volume: number;
  elapsed: number;
  duration: number;
  drawerOpen: boolean;
  crackleOn: boolean;
  togglePlay: () => void;
  selectTrack: (index: number, autoPlay?: boolean) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setVolume: (v: number) => void;
  seek: (sec: number) => void;
  setMode: (next: AudioMode) => void;
  setDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  toggleCrackle: () => void;
}

const MusicContext = createContext<MusicContextValue | null>(null);

export const MusicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentIndex, setCurrentIndex] = useState(DEFAULT_TRACK_INDEX);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setModeState] = useState<AudioMode>('preview');
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);
  const [volume, setVolumeState] = useState(0.8);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(30);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [crackleOn, setCrackleOn] = useState(true);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const previewCacheRef = useRef<Record<number, string>>({});
  const loadTimerRef = useRef<number | null>(null);
  const currentIndexRef = useRef(currentIndex);
  const modeRef = useRef(mode);
  const isPlayingRef = useRef(isPlaying);
  const volumeRef = useRef(volume);

  currentIndexRef.current = currentIndex;
  modeRef.current = mode;
  isPlayingRef.current = isPlaying;
  volumeRef.current = volume;

  const currentTrack = playlist[currentIndex];

  const clearLoadTimer = useCallback(() => {
    if (loadTimerRef.current !== null) {
      window.clearTimeout(loadTimerRef.current);
      loadTimerRef.current = null;
    }
  }, []);

  const stopAll = useCallback(() => {
    clearLoadTimer();
    if (audioRef.current) {
      audioRef.current.pause();
    }
    lofiEngine.pause();
  }, [clearLoadTimer]);

  const startLofi = useCallback(
    (track: MusicTrack, resetClock: boolean) => {
      clearLoadTimer();
      if (audioRef.current) audioRef.current.pause();
      lofiEngine.setVolume(volumeRef.current);
      lofiEngine.play(track, resetClock);
      setDuration(120);
      setIsLoading(false);
      setIsPlaying(true);
    },
    [clearLoadTimer]
  );

  const playPreviewTrack = useCallback(
    async (track: MusicTrack, restart = false) => {
      if (!audioRef.current) return;
      clearLoadTimer();
      lofiEngine.stop();
      setIsLoading(true);
      setFallbackNotice(null);

      // Guardrail: never leave spinner stuck if network blocks stream
      loadTimerRef.current = window.setTimeout(() => {
        if (modeRef.current === 'preview') {
          setFallbackNotice('Preview timed out — switched to Lo-Fi Vinyl Synth');
          setModeState('lofi');
          startLofi(track, restart);
        }
      }, 4500);

      try {
        const url = previewCacheRef.current[track.trackId] || track.previewUrl;
        const audio = audioRef.current;
        if (restart || audio.src !== url) {
          audio.src = url;
          audio.currentTime = 0;
        }
        audio.volume = volumeRef.current;
        await audio.play();
        clearLoadTimer();
        setIsLoading(false);
        setIsPlaying(true);
      } catch {
        clearLoadTimer();
        setFallbackNotice('Preview unavailable — playing Lo-Fi Vinyl Synth');
        setModeState('lofi');
        startLofi(track, restart);
      }
    },
    [clearLoadTimer, startLofi]
  );

  // Create persistent HTMLAudioElement once (no crossOrigin so Apple CDN streams cleanly)
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'none';
    audio.volume = volumeRef.current;
    audioRef.current = audio;

    const onPlaying = () => {
      clearLoadTimer();
      setIsLoading(false);
      setIsPlaying(true);
    };

    const onTime = () => {
      if (modeRef.current === 'preview') {
        setElapsed(audio.currentTime || 0);
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          setDuration(audio.duration);
        }
      }
    };

    const onEnded = () => {
      if (modeRef.current === 'preview') {
        const nextIdx = (currentIndexRef.current + 1) % playlist.length;
        setCurrentIndex(nextIdx);
        playPreviewTrack(playlist[nextIdx], true);
      }
    };

    const onError = () => {
      if ((isPlayingRef.current || loadTimerRef.current !== null) && modeRef.current === 'preview') {
        clearLoadTimer();
        setFallbackNotice('Stream unavailable — playing Lo-Fi Vinyl Synth');
        setModeState('lofi');
        startLofi(playlist[currentIndexRef.current], true);
      }
    };

    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      clearLoadTimer();
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audio.pause();
      lofiEngine.stop();
    };
  }, [clearLoadTimer, playPreviewTrack, startLofi]);

  // Update elapsed timer smoothly while in Lo-Fi synth mode
  useEffect(() => {
    if (mode !== 'lofi' || !isPlaying) return;
    const id = window.setInterval(() => {
      setElapsed(lofiEngine.getElapsedSec());
    }, 200);
    return () => window.clearInterval(id);
  }, [mode, isPlaying]);

  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(1, v));
    setVolumeState(clamped);
    if (audioRef.current) audioRef.current.volume = clamped;
    lofiEngine.setVolume(clamped);
  }, []);

  const togglePlay = useCallback(() => {
    sfx.needleDrop();
    if (isPlayingRef.current) {
      stopAll();
      setIsPlaying(false);
      setIsLoading(false);
      return;
    }
    const track = playlist[currentIndexRef.current];
    if (modeRef.current === 'lofi') {
      startLofi(track, false);
    } else {
      playPreviewTrack(track, false);
    }
  }, [stopAll, startLofi, playPreviewTrack]);

  const selectTrack = useCallback(
    (index: number, autoPlay = true) => {
      const normalized = ((index % playlist.length) + playlist.length) % playlist.length;
      setCurrentIndex(normalized);
      setElapsed(0);
      sfx.needleDrop();
      const track = playlist[normalized];
      if (!autoPlay) {
        stopAll();
        setIsPlaying(false);
        return;
      }
      if (modeRef.current === 'lofi') {
        startLofi(track, true);
      } else {
        playPreviewTrack(track, true);
      }
    },
    [stopAll, startLofi, playPreviewTrack]
  );

  const nextTrack = useCallback(() => {
    selectTrack(currentIndexRef.current + 1, true);
  }, [selectTrack]);

  const prevTrack = useCallback(() => {
    selectTrack(currentIndexRef.current - 1, true);
  }, [selectTrack]);

  const seek = useCallback((sec: number) => {
    const target = Math.max(0, sec);
    if (modeRef.current === 'lofi') {
      lofiEngine.seek(target);
      setElapsed(target);
    } else if (audioRef.current && Number.isFinite(audioRef.current.duration)) {
      const clamped = Math.min(target, audioRef.current.duration);
      audioRef.current.currentTime = clamped;
      setElapsed(clamped);
    }
  }, []);

  const setMode = useCallback(
    (next: AudioMode) => {
      if (next === modeRef.current) return;
      sfx.tap();
      setModeState(next);
      setFallbackNotice(null);
      setElapsed(0);
      const track = playlist[currentIndexRef.current];
      if (next === 'lofi') {
        setDuration(120);
        if (isPlayingRef.current) startLofi(track, true);
        else lofiEngine.seek(0);
      } else {
        lofiEngine.stop();
        setDuration(30);
        if (isPlayingRef.current) playPreviewTrack(track, true);
      }
    },
    [startLofi, playPreviewTrack]
  );

  const toggleCrackle = useCallback(() => {
    sfx.tap();
    setCrackleOn((prev) => {
      const next = !prev;
      lofiEngine.setCrackle(next);
      return next;
    });
  }, []);

  return (
    <MusicContext.Provider
      value={{
        tracks: playlist,
        currentIndex,
        currentTrack,
        isPlaying,
        isLoading,
        mode,
        fallbackNotice,
        volume,
        elapsed,
        duration,
        drawerOpen,
        crackleOn,
        togglePlay,
        selectTrack,
        nextTrack,
        prevTrack,
        setVolume,
        seek,
        setMode,
        setDrawerOpen,
        toggleCrackle,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
};

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error('useMusic must be used inside MusicProvider');
  return ctx;
}
