import { Play } from "lucide-react";
import { useMusic } from "../lib/music";
import { useTrackDurations } from "../lib/useTrackDurations";
import { formatClock } from "../lib/utils";
import { playlist, playlistName } from "../data/playlist";

type PlaylistPanelProps = {
  /** Called after a row is chosen — the player uses it to close the browser. */
  onPick?: () => void;
};

/**
 * The playlist browser — rows carry their own cover, duration and play state,
 * the way a proper player does it. Rows are buttons, so keyboard and screen
 * readers get the same list a mouse does.
 */
export function PlaylistPanel({ onPick }: PlaylistPanelProps) {
  const { index, playing, toggle, playTrack } = useMusic();
  const { durations, total, complete } = useTrackDurations(true);

  const handle = (i: number) => {
    if (i === index) {
      toggle();
    } else {
      playTrack(i);
    }
    onPick?.();
  };

  return (
    <div className="pl">
      <div className="pl__head">
        <span className="pl__kicker">Playlist</span>
        <h4 className="pl__name">{playlistName}</h4>
        <span className="pl__stat">
          {playlist.length} tracks
          {complete ? ` · ${formatClock(total)}` : ""}
        </span>
      </div>

      <ul className="pl__scroll" role="list">
        {playlist.map((track, i) => {
          const active = i === index;
          const seconds = durations[track.src];
          return (
            <li key={track.id}>
              <button
                type="button"
                className={`pl__row${active ? " is-current" : ""}`}
                onClick={() => handle(i)}
                aria-current={active ? "true" : undefined}
                title={active && playing ? `Pause ${track.title}` : `Play ${track.title}`}
              >
                <span className="pl__idx" aria-hidden="true">
                  {active && playing ? (
                    <span className="pl__bars">
                      <i />
                      <i />
                      <i />
                    </span>
                  ) : (
                    <>
                      <span className="pl__num">{String(i + 1).padStart(2, "0")}</span>
                      <Play className="pl__hover-play" size={11} strokeWidth={0} fill="currentColor" />
                    </>
                  )}
                </span>

                <span className="pl__art">
                  <img src={track.art} alt="" width={38} height={38} loading="lazy" />
                </span>

                <span className="pl__text">
                  <b>{track.title}</b>
                  <i>{track.artist}</i>
                </span>

                <span className="pl__dur">{seconds ? formatClock(seconds) : "--:--"}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
