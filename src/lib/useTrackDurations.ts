import { useEffect, useState } from "react";
import { playlist } from "../data/playlist";

/**
 * Durations are probed from the media files themselves rather than hardcoded,
 * so swapping a track in data/playlist.ts can never leave stale timings behind.
 * Probes run one at a time (a metadata read per file is cheap, five at once is
 * not) and the results are cached for the lifetime of the page.
 */
const cache = new Map<string, number>();

function seedFromCache(): Record<string, number> {
  const seed: Record<string, number> = {};
  cache.forEach((seconds, src) => {
    seed[src] = seconds;
  });
  return seed;
}

export function useTrackDurations(enabled: boolean) {
  const [durations, setDurations] = useState<Record<string, number>>(seedFromCache);

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;
    const probes: HTMLAudioElement[] = [];

    const remember = (src: string, seconds: number) => {
      cache.set(src, seconds);
      if (!cancelled) setDurations((prev) => ({ ...prev, [src]: seconds }));
    };

    const probe = (index: number) => {
      if (cancelled || index >= playlist.length) return;
      const track = playlist[index];
      const cached = cache.get(track.src);
      if (cached) {
        probe(index + 1);
        return;
      }

      const el = new Audio();
      el.preload = "metadata";
      probes.push(el);

      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        const seconds = el.duration;
        if (Number.isFinite(seconds) && seconds > 0) remember(track.src, seconds);
        el.removeAttribute("src");
        try {
          el.load();
        } catch {
          /* nothing to release */
        }
        probe(index + 1);
      };

      el.addEventListener("loadedmetadata", finish);
      el.addEventListener("error", finish);
      el.src = track.src;
      el.load();
    };

    probe(0);

    return () => {
      cancelled = true;
      probes.forEach((el) => {
        el.removeAttribute("src");
        try {
          el.load();
        } catch {
          /* nothing to release */
        }
      });
    };
  }, [enabled]);

  let total = 0;
  let known = 0;
  playlist.forEach((track) => {
    const seconds = durations[track.src];
    if (seconds) {
      total += seconds;
      known += 1;
    }
  });

  return { durations, total, complete: known === playlist.length };
}
