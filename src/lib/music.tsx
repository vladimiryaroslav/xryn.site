import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { playlist } from "../data/playlist";
import type { Track } from "../data/playlist";

const SESSION_KEY = "xryn:audio";

type Stored = { withMusic: boolean; volume: number; muted: boolean; index: number };

function readStored(): Stored | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Stored;
    if (typeof parsed?.withMusic !== "boolean") return null;
    return parsed;
  } catch {
    return null;
  }
}

type MusicContextValue = {
  entered: boolean;
  withMusic: boolean;
  index: number;
  track: Track;
  playing: boolean;
  muted: boolean;
  volume: number;
  current: number;
  duration: number;
  loading: boolean;
  error: string | null;
  enter: (withMusic: boolean) => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  select: (index: number) => void;
  playTrack: (index: number) => void;
  seek: (seconds: number) => void;
  changeVolume: (v: number) => void;
  toggleMute: () => void;
};

const MusicContext = createContext<MusicContextValue | null>(null);

/** One shared element for the page, created lazily (never during render). */
let sharedAudio: HTMLAudioElement | null = null;
function ensureAudio(): HTMLAudioElement {
  if (!sharedAudio) {
    sharedAudio = new Audio();
    sharedAudio.preload = "metadata";
  }
  return sharedAudio;
}

export function MusicProvider({ children }: { children: ReactNode }) {
  const stored = useRef<Stored | null>(readStored());
  const [entered, setEntered] = useState<boolean>(Boolean(stored.current));
  const [withMusic, setWithMusic] = useState<boolean>(stored.current?.withMusic ?? false);
  const [index, setIndex] = useState<number>(Math.min(stored.current?.index ?? 0, playlist.length - 1));
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState<boolean>(stored.current?.muted ?? false);
  const [volume, setVolume] = useState<number>(stored.current?.volume ?? 0.55);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const track = playlist[index] ?? playlist[0];

  /* Persist the visitor's choice for this session only. */
  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({ withMusic, volume, muted, index }));
    } catch {
      /* optional */
    }
  }, [withMusic, volume, muted, index]);

  /* Wire element events once. */
  useEffect(() => {
    const el = ensureAudio();
    if (!el) return;

    const onTime = () => setCurrent(el.currentTime || 0);
    const onMeta = () => setDuration(Number.isFinite(el.duration) ? el.duration : 0);
    const onPlay = () => {
      setPlaying(true);
      setError(null);
    };
    const onPause = () => setPlaying(false);
    const onWaiting = () => setLoading(true);
    const onPlaying = () => {
      setLoading(false);
      setPlaying(true);
    };
    const onEnded = () => {
      setPlaying(false);
      setIndex((i) => (i + 1) % playlist.length);
    };
    const onError = () => {
      setLoading(false);
      setPlaying(false);
      setError("That track wouldn't load. Try the next one.");
    };

    el.addEventListener("timeupdate", onTime);
    el.addEventListener("loadedmetadata", onMeta);
    el.addEventListener("durationchange", onMeta);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    el.addEventListener("waiting", onWaiting);
    el.addEventListener("playing", onPlaying);
    el.addEventListener("ended", onEnded);
    el.addEventListener("error", onError);

    return () => {
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("loadedmetadata", onMeta);
      el.removeEventListener("durationchange", onMeta);
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("waiting", onWaiting);
      el.removeEventListener("playing", onPlaying);
      el.removeEventListener("ended", onEnded);
      el.removeEventListener("error", onError);
    };
  }, []);

  /* Volume / mute are mirrored onto the element. */
  useEffect(() => {
    const el = ensureAudio();
    if (!el) return;
    el.volume = Math.min(1, Math.max(0, volume));
    el.muted = muted;
  }, [volume, muted]);

  /* Track changes swap the source and keep playback state intentional. */
  useEffect(() => {
    const el = ensureAudio();
    if (!el) return;
    if (!el.src.endsWith(track.src)) {
      el.src = track.src;
      el.load();
      setCurrent(0);
      setDuration(0);
    }
    setError(null);
    if (playing && withMusic) {
      void el.play().catch(() => setPlaying(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track.src]);

  const play = useCallback(async () => {
    const el = ensureAudio();
    if (!el) return;
    try {
      setLoading(true);
      await el.play();
      setError(null);
    } catch {
      setPlaying(false);
      setLoading(false);
      setError("Your browser blocked playback. Hit play once more.");
    }
  }, []);

  const enter = useCallback(
    (music: boolean) => {
      setEntered(true);
      setWithMusic(music);
      document.body.classList.remove("is-locked");
      if (music) {
        const el = ensureAudio();
        if (el && !el.src) {
          el.src = track.src;
          el.load();
        }
        void play();
      }
    },
    [play, track.src],
  );

  const toggle = useCallback(() => {
    if (!entered) {
      setEntered(true);
      setWithMusic(true);
    }
    const el = ensureAudio();
    if (!el) return;
    if (el.paused) {
      if (!withMusic) setWithMusic(true);
      if (!el.src) {
        el.src = track.src;
        el.load();
      }
      void play();
    } else {
      el.pause();
    }
  }, [entered, play, track.src, withMusic]);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % playlist.length);
  }, []);

  const prev = useCallback(() => {
    const el = ensureAudio();
    if (el && el.currentTime > 4) {
      el.currentTime = 0;
      setCurrent(0);
      return;
    }
    setIndex((i) => (i - 1 + playlist.length) % playlist.length);
  }, []);

  const select = useCallback((i: number) => {
    setIndex(((i % playlist.length) + playlist.length) % playlist.length);
  }, []);

  /**
   * Pick a track and start it. The source is swapped synchronously here (rather
   * than waiting for the track.src effect) so the play() call below always
   * targets the track the visitor actually clicked.
   */
  const playTrack = useCallback(
    (i: number) => {
      const target = playlist[((i % playlist.length) + playlist.length) % playlist.length];
      if (!target) return;
      setEntered(true);
      setWithMusic(true);
      setIndex(((i % playlist.length) + playlist.length) % playlist.length);

      const el = ensureAudio();
      if (!el) return;
      if (!el.src.endsWith(target.src)) {
        el.src = target.src;
        el.load();
        setCurrent(0);
        setDuration(0);
      } else if (el.ended) {
        el.currentTime = 0;
        setCurrent(0);
      }
      void play();
    },
    [play],
  );

  const seek = useCallback((seconds: number) => {
    const el = ensureAudio();
    if (!el) return;
    el.currentTime = seconds;
    setCurrent(seconds);
  }, []);

  const changeVolume = useCallback((v: number) => {
    const clamped = Math.min(1, Math.max(0, v));
    setVolume(clamped);
    if (clamped > 0 && muted) setMuted(false);
  }, [muted]);

  const toggleMute = useCallback(() => setMuted((m) => !m), []);

  /* OS media keys / lock-screen controls. */
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: track.artist,
        album: "xryn.site",
        artwork: [{ src: track.art, sizes: "400x400", type: "image/svg+xml" }],
      });
      navigator.mediaSession.setActionHandler("play", () => void play());
      navigator.mediaSession.setActionHandler("pause", () => ensureAudio().pause());
      navigator.mediaSession.setActionHandler("nexttrack", next);
      navigator.mediaSession.setActionHandler("previoustrack", prev);
    } catch {
      /* not fatal */
    }
  }, [track, play, next, prev]);

  const value = useMemo<MusicContextValue>(
    () => ({
      entered,
      withMusic,
      index,
      track,
      playing,
      muted,
      volume,
      current,
      duration,
      loading,
      error,
      enter,
      toggle,
      next,
      prev,
      select,
      playTrack,
      seek,
      changeVolume,
      toggleMute,
    }),
    [
      entered,
      withMusic,
      index,
      track,
      playing,
      muted,
      volume,
      current,
      duration,
      loading,
      error,
      enter,
      toggle,
      next,
      prev,
      select,
      playTrack,
      seek,
      changeVolume,
      toggleMute,
    ],
  );

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}

export function useMusic(): MusicContextValue {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used inside <MusicProvider>");
  return ctx;
}
