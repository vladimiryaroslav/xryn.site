import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ListMusic,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useMusic } from "../lib/music";
import { PlaylistPanel } from "./PlaylistPanel";
import { formatClock } from "../lib/utils";
import "../styles/music.css";

export function MusicPlayer() {
  const {
    entered,
    track,
    playing,
    muted,
    volume,
    current,
    duration,
    loading,
    error,
    toggle,
    next,
    prev,
    seek,
    changeVolume,
    toggleMute,
  } = useMusic();

  const [open, setOpen] = useState(false);
  const [listOpen, setListOpen] = useState(false);

  if (!entered) return null;

  const progress = duration > 0 ? (current / duration) * 100 : 0;
  const volPct = muted ? 0 : Math.round(volume * 100);
  const VolumeIcon = muted || volume === 0 ? VolumeX : volume < 0.45 ? Volume1 : Volume2;

  const handleSeek = (value: number) => {
    if (!duration) return;
    seek((value / 100) * duration);
  };

  return (
    <div className={`player ${open ? "is-open" : ""}`}>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="player__panel"
            initial={{ opacity: 0, height: 0, y: 10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: 8 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="player__art-wrap">
              <img className="player__art" src={track.art} alt="" width={64} height={64} />
              {playing && (
                <span className="player__eq" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              )}
            </div>

            <div className="player__meta">
              <span className="player__title" title={track.title}>
                {track.title}
              </span>
              <span className="player__artist" title={track.artist}>
                {track.artist}
              </span>
            </div>

            <div className="player__progress">
              <span className="player__time">{formatClock(current)}</span>
              <input
                className="player__range player__range--progress"
                type="range"
                min={0}
                max={100}
                step={0.1}
                value={Number.isFinite(progress) ? progress : 0}
                onChange={(e) => handleSeek(Number(e.target.value))}
                aria-label="Track progress"
                style={{ "--fill": `${progress}%` } as React.CSSProperties}
                disabled={!duration}
              />
              <span className="player__time">{formatClock(duration)}</span>
            </div>

            <div className="player__controls">
              <button className="player__btn" onClick={prev} aria-label="Previous track" title="Previous">
                <SkipBack size={15} strokeWidth={1.9} />
              </button>
              <button
                className="player__btn player__btn--main"
                onClick={toggle}
                aria-label={playing ? "Pause music" : "Play music"}
              >
                {loading && !playing ? (
                  <span className="player__spinner" aria-hidden="true" />
                ) : playing ? (
                  <Pause size={16} strokeWidth={2.2} fill="currentColor" />
                ) : (
                  <Play size={16} strokeWidth={2.2} fill="currentColor" />
                )}
              </button>
              <button className="player__btn" onClick={next} aria-label="Next track" title="Next">
                <SkipForward size={15} strokeWidth={1.9} />
              </button>

              <span className="player__spacer" />

              <button
                className="player__btn player__btn--small"
                onClick={toggleMute}
                aria-label={muted ? "Unmute" : "Mute"}
                aria-pressed={muted}
              >
                <VolumeIcon size={14} strokeWidth={1.9} />
              </button>

              <div className="player__vol">
                <input
                  className="player__range player__range--vol"
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={volPct}
                  onChange={(e) => changeVolume(Number(e.target.value) / 100)}
                  aria-label="Volume"
                  style={{ "--fill": `${volPct}%` } as React.CSSProperties}
                />
              </div>

              <button
                className={`player__btn player__btn--small ${listOpen ? "is-active" : ""}`}
                onClick={() => setListOpen((v) => !v)}
                aria-label="Playlist"
                aria-expanded={listOpen}
              >
                <ListMusic size={14} strokeWidth={1.9} />
              </button>
            </div>

            <AnimatePresence initial={false}>
              {listOpen && (
                <motion.div
                  key="playlist"
                  className="player__list"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <PlaylistPanel />
                </motion.div>
              )}
            </AnimatePresence>

            <p className={`player__note${error ? " player__note--error" : ""}`} role={error ? "status" : undefined}>
              {error ??
                "Playlist is visitor-controlled — it never starts on its own."}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        className="player__bar"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Collapse music player" : "Open music player"}
      >
        <span className="player__bar-art">
          <img src={track.art} alt="" width={30} height={30} />
          {playing && <span className="player__bar-ring" aria-hidden="true" />}
        </span>
        <span className="player__bar-text">
          <b>{playing ? track.title : "Music"}</b>
          <i>{playing ? track.artist : "tap to play"}</i>
        </span>
        <span className="player__bar-state">
          {playing ? (
            <span className="player__eq player__eq--mini" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          ) : (
            <Play size={13} strokeWidth={2} />
          )}
        </span>
        <ChevronDown size={14} className="player__chevron" strokeWidth={2} />
      </button>
    </div>
  );
}
