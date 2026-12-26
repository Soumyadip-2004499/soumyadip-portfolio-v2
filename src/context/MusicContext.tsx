import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { DEFAULT_TRACK_INDEX, playlist, type MusicTrack } from '../data/music';
import { sfx } from '../utils/sfx';

const DEFAULT_VOLUME = 0.35; // Polite background arrival level (0..1)

interface MusicContextValue {
  tracks: MusicTrack[];
  currentIndex: number;
  currentTrack: MusicTrack;
  isPlaying: boolean;
  isLoading: boolean;
  awaitingAutoplay: boolean;
  streamError: string | null;
  volume: number;
  elapsed: number;
  duration: number;
  drawerOpen: boolean;
  togglePlay: () => void;
  play: () => void;
  pause: () => void;
  selectTrack: (index: number, autoPlay?: boolean) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setVolume: (v: number) => void;
  seek: (sec: number) => void;
  setDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const MusicContext = createContext<MusicContextValue | null>(null);

export const MusicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentIndex, setCurrentIndex] = useState(DEFAULT_TRACK_INDEX);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [awaitingAutoplay, setAwaitingAutoplay] = useState(true);
  const [streamError, setStreamError] = useState<string | null>(null);
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(
    () => (typeof window !== 'undefined' ? window.innerWidth >= 1024 : true)
  );

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const userPausedRef = useRef(false);
  const currentIndexRef = useRef(currentIndex);
  const isPlayingRef = useRef(isPlaying);
  const volumeRef = useRef(volume);

  currentIndexRef.current = currentIndex;
  isPlayingRef.current = isPlaying;
  volumeRef.current = volume;

  const currentTrack = playlist[currentIndex];

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const fadeAudioIn = useCallback(
    (audio: HTMLAudioElement, targetVol: number, durationMs = 2400) => {
      cancelFade();
      const startVol = Math.min(0.02, targetVol);
      audio.volume = startVol;
      const startTime = performance.now();

      const step = (now: number) => {
        const t = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        audio.volume = startVol + (targetVol - startVol) * eased;
        if (t < 1 && !audio.paused) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
        }
      };

      fadeRafRef.current = requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const loadAndPlay = useCallback(
    async (
      index: number,
      opts?: { restart?: boolean; fadeIn?: boolean; isAutoplayAttempt?: boolean }
    ) => {
      const audio = audioRef.current;
      if (!audio) return;
      const track = playlist[index];
      setStreamError(null);
      setIsLoading(true);

      try {
        const absTarget = new URL(track.src, window.location.origin).href;
        if (opts?.restart || audio.src !== absTarget) {
          audio.src = track.src;
          audio.currentTime = 0;
          setElapsed(0);
          setDuration(0);
        }
        audio.volume = opts?.fadeIn ? Math.min(0.02, volumeRef.current) : volumeRef.current;
        await audio.play();
        setIsLoading(false);
        setIsPlaying(true);
        setAwaitingAutoplay(false);
        if (opts?.fadeIn) {
          fadeAudioIn(audio, volumeRef.current, 900);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        const isNotAllowed = err instanceof DOMException && err.name === 'NotAllowedError';
        if (opts?.isAutoplayAttempt && isNotAllowed) {
          setIsLoading(false);
          setIsPlaying(false);
          setAwaitingAutoplay(true);
          return;
        }
        setIsLoading(false);
        setIsPlaying(false);
        setStreamError(`Could not play "${track.title}"`);
      }
    },
    [fadeAudioIn]
  );

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    audio.autoplay = true;
    audio.volume = volumeRef.current;
    audioRef.current = audio;

    const tryAutoplay = () => {
      if (userPausedRef.current || !audio.paused) return;
      loadAndPlay(currentIndexRef.current, {
        restart: false,
        fadeIn: true,
        isAutoplayAttempt: true,
      });
    };

    const onLoadedMeta = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };

    const onPlaying = () => {
      setIsLoading(false);
      setIsPlaying(true);
      setAwaitingAutoplay(false);
      setStreamError(null);
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };

    const onPause = () => {
      setIsPlaying(false);
      setIsLoading(false);
    };

    const onTimeUpdate = () => {
      setElapsed(audio.currentTime || 0);
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };

    const onEnded = () => {
      const nextIdx = (currentIndexRef.current + 1) % playlist.length;
      setCurrentIndex(nextIdx);
      loadAndPlay(nextIdx, { restart: true, fadeIn: true });
    };

    const onError = () => {
      if (audio.error) {
        setIsLoading(false);
        setIsPlaying(false);
        setStreamError(`Audio file error for "${playlist[currentIndexRef.current].title}"`);
      }
    };

    audio.addEventListener('loadedmetadata', onLoadedMeta);
    audio.addEventListener('canplay', tryAutoplay, { once: true });
    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    // Preload full Co2 track immediately and attempt instant unmuted autoplay on mount
    audio.src = playlist[DEFAULT_TRACK_INDEX].src;
    tryAutoplay();

    // Browser policy fallback: start Co2 on the very first activation gesture if blocked
    const cleanupGestures = () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('mousedown', onFirstGesture);
      window.removeEventListener('click', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
      window.removeEventListener('touchend', onFirstGesture);
    };

    const onFirstGesture = () => {
      if (userPausedRef.current || isPlayingRef.current) {
        cleanupGestures();
        return;
      }
      loadAndPlay(currentIndexRef.current, { restart: false, fadeIn: true });
      cleanupGestures();
    };

    window.addEventListener('pointerdown', onFirstGesture, { passive: true });
    window.addEventListener('mousedown', onFirstGesture, { passive: true });
    window.addEventListener('click', onFirstGesture, { passive: true });
    window.addEventListener('keydown', onFirstGesture, { passive: true });
    window.addEventListener('touchstart', onFirstGesture, { passive: true });
    window.addEventListener('touchend', onFirstGesture, { passive: true });

    return () => {
      cleanupGestures();
      cancelFade();
      audio.removeEventListener('loadedmetadata', onLoadedMeta);
      audio.removeEventListener('canplay', tryAutoplay);
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audio.pause();
    };
  }, [cancelFade, loadAndPlay]);

  const setVolume = useCallback(
    (v: number) => {
      cancelFade();
      const clamped = Math.max(0, Math.min(1, v));
      setVolumeState(clamped);
      if (audioRef.current) audioRef.current.volume = clamped;
    },
    [cancelFade]
  );

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    userPausedRef.current = false;
    setAwaitingAutoplay(false);
    if (audio.paused) {
      loadAndPlay(currentIndexRef.current, { restart: false, fadeIn: elapsed < 0.25 });
    }
  }, [loadAndPlay, elapsed]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    userPausedRef.current = true;
    setAwaitingAutoplay(false);
    cancelFade();
    audio.pause();
    setIsPlaying(false);
  }, [cancelFade]);

  const togglePlay = useCallback(() => {
    sfx.needleDrop();
    if (isPlayingRef.current) {
      pause();
      return;
    }
    play();
  }, [play, pause]);

  const selectTrack = useCallback(
    (index: number, autoPlay = true) => {
      sfx.needleDrop();
      const normalized = ((index % playlist.length) + playlist.length) % playlist.length;
      setCurrentIndex(normalized);
      userPausedRef.current = !autoPlay;
      setAwaitingAutoplay(false);
      const audio = audioRef.current;
      if (!audio) return;

      if (!autoPlay) {
        cancelFade();
        audio.pause();
        audio.src = playlist[normalized].src;
        audio.currentTime = 0;
        setElapsed(0);
        setIsPlaying(false);
        return;
      }

      loadAndPlay(normalized, { restart: true, fadeIn: true });
    },
    [cancelFade, loadAndPlay]
  );

  const nextTrack = useCallback(() => {
    selectTrack(currentIndexRef.current + 1, true);
  }, [selectTrack]);

  const prevTrack = useCallback(() => {
    selectTrack(currentIndexRef.current - 1, true);
  }, [selectTrack]);

  const seek = useCallback((sec: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;
    const clamped = Math.max(0, Math.min(sec, audio.duration));
    audio.currentTime = clamped;
    setElapsed(clamped);
  }, []);

  return (
    <MusicContext.Provider
      value={{
        tracks: playlist,
        currentIndex,
        currentTrack,
        isPlaying,
        isLoading,
        awaitingAutoplay,
        streamError,
        volume,
        elapsed,
        duration,
        drawerOpen,
        togglePlay,
        play,
        pause,
        selectTrack,
        nextTrack,
        prevTrack,
        setVolume,
        seek,
        setDrawerOpen,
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
