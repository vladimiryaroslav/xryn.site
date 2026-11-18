import { useEffect, useState } from "react";
import { ArrowUpRight, Copy, Check, Gamepad2, Monitor, Smartphone, Globe, Music4, Activity } from "lucide-react";
import { DISCORD_ID, DISCORD_USERNAME, links } from "../../data/site";
import { usePresence, STATUS_COLOR, STATUS_LABEL } from "../../lib/presence";
import { activityAssetUrl, copyText, discordAvatarUrl, formatClock } from "../../lib/utils";
import { cls } from "../../lib/utils";
import { Reveal } from "../fx/Reveal";
import "../../styles/discord.css";

function since(start?: number): string {
  if (!start) return "";
  const diff = Math.max(0, Date.now() - start);
  const mins = Math.floor(diff / 60_000);
  if (mins < 60) return `${Math.max(1, mins)}m`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ${mins % 60}m`;
  return `${Math.floor(hours / 24)}d ${hours % 24}h`;
}

function SpotifyProgress({ start, end }: { start: number; end: number }) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const total = Math.max(1, end - start);
  const elapsed = Math.min(total, Math.max(0, now - start));
  const pct = (elapsed / total) * 100;

  return (
    <div className="spotify__progress">
      <span className="spotify__time">{formatClock(elapsed / 1000)}</span>
      <div className="spotify__bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}>
        <span style={{ width: `${pct}%` }}>
          <i className="spotify__knob" />
        </span>
      </div>
      <span className="spotify__time">{formatClock(total / 1000)}</span>
    </div>
  );
}

function CopyDiscordId() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(id);
  }, [copied]);

  return (
    <button
      type="button"
      className={cls("discord__id", copied && "is-copied")}
      onClick={async () => {
        const ok = await copyText(DISCORD_ID);
        setCopied(ok);
      }}
      aria-label="Copy Discord user ID"
    >
      <span className="discord__id-label">ID</span>
      <span className="discord__id-value">{DISCORD_ID}</span>
      {copied ? <Check size={12} strokeWidth={2.4} /> : <Copy size={12} strokeWidth={1.9} />}
      <span className="discord__id-tip">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

export function DiscordSection() {
  const presence = usePresence();

  const data = presence.status === "ready" ? presence.data : null;
  const user = data?.discord_user;
  const status = data?.discord_status ?? "offline";
  const spotify = data?.listening_to_spotify ? data.spotify : null;
  const activity = data?.activities.find((a) => a.type !== 4 && a.name !== "Spotify") ?? null;

  return (
    <section id="discord" className="section discord">
      <div className="wrap">
        <Reveal className="sec-head">
          <div>
            <span className="eyebrow">
              <span className="eyebrow__num">03</span>
              <span className="eyebrow__dash" />
              Presence
            </span>
            <h2 className="sec-head__title">
              Live from <em>Discord</em>
            </h2>
          </div>
          <p className="sec-head__note">
            Straight from the Lanyard socket — real status, real activity, updated the
            moment it changes. No screenshots, no fake numbers.
          </p>
        </Reveal>

        <div className="discord__grid">
          <Reveal className="discord__col-text">
            <p className="discord__lead">
              The most reliable way to reach me is Discord.
              <span className="discord__lead-dim">
                {" "}
                DMs are open — collabs, questions, or something broken that needs a second pair of
                eyes.
              </span>
            </p>

            <ul className="discord__points">
              <li>
                <span className="discord__point-dot" />
                Usually replies within a day
              </li>
              <li>
                <span className="discord__point-dot" />
                Open to small projects and collabs
              </li>
              <li>
                <span className="discord__point-dot" />
                Best for anything technical or urgent
              </li>
            </ul>

            <div className="discord__links">
              <a className="btn btn--ghost btn--sm" href={links.discord} target="_blank" rel="noreferrer noopener">
                <DiscordGlyph />
                Open profile
                <ArrowUpRight size={13} strokeWidth={2} />
              </a>
              <CopyDiscordId />
            </div>
          </Reveal>

          <Reveal delay={90} className="discord__col-card">
            <article
              className={cls("presence", data && `presence--${status}`, !data && "presence--loading")}
              aria-live="polite"
              aria-label="Discord presence"
            >
              {user?.avatar && (
                <div className="presence__bg" aria-hidden="true">
                  <img src={discordAvatarUrl(user.id, user.avatar, 256)} alt="" />
                </div>
              )}

              <header className="presence__head">
                <div className="presence__avatar-wrap">
                  {user ? (
                    <img
                      className="presence__avatar"
                      src={discordAvatarUrl(user.id, user.avatar, 160)}
                      alt={`${user.username}'s Discord avatar`}
                      width={72}
                      height={72}
                    />
                  ) : (
                    <div className="presence__avatar presence__avatar--ph" />
                  )}
                  <span
                    className={cls("presence__status", `presence__status--${status}`)}
                    style={{ background: STATUS_COLOR[status] }}
                    title={STATUS_LABEL[status]}
                  />
                </div>

                <div className="presence__ident">
                  <span className="presence__name">
                    {user ? user.global_name || user.display_name || user.username : "Xryn"}
                    <span className="presence__tag">@{DISCORD_USERNAME}</span>
                  </span>
                  <span className="presence__state">
                    <span className="presence__state-dot" style={{ background: STATUS_COLOR[status] }} />
                    {STATUS_LABEL[status]}
                    {presence.status === "ready" && presence.live && (
                      <span className="presence__live">
                        <i /> live
                      </span>
                    )}
                  </span>
                </div>

                <DiscordGlyph className="presence__glyph" />
              </header>

              <div className="presence__body">
                {presence.status === "loading" && (
                  <div className="presence__empty">
                    <span className="presence__loader" aria-hidden="true" />
                    Connecting to Lanyard…
                  </div>
                )}

                {presence.status === "error" && (
                  <div className="presence__empty">
                    <Activity size={16} strokeWidth={1.7} />
                    <span>
                      Presence isn't reachable right now.{" "}
                      <a href={links.discord} target="_blank" rel="noreferrer noopener">
                        Open Discord directly
                      </a>
                      .
                    </span>
                  </div>
                )}

                {data && spotify && (
                  <div className="spotify">
                    <img className="spotify__art" src={spotify.album_art_url} alt={`${spotify.album} cover`} width={64} height={64} loading="lazy" />
                    <div className="spotify__meta">
                      <span className="spotify__label">
                        <Music4 size={11} strokeWidth={2} />
                        Listening on Spotify
                        <span className="spotify__eq" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                          <i />
                        </span>
                      </span>
                      <span className="spotify__song">{spotify.song}</span>
                      <span className="spotify__artist">
                        {spotify.artist} · {spotify.album}
                      </span>
                      <SpotifyProgress start={spotify.timestamps.start} end={spotify.timestamps.end} />
                    </div>
                  </div>
                )}

                {data && !spotify && activity && (
                  <div className="activity">
                    {activity.application_id && activity.assets?.large_image ? (
                      <img
                        className="activity__art"
                        src={activityAssetUrl(activity.application_id, activity.assets.large_image)}
                        alt=""
                        width={64}
                        height={64}
                        loading="lazy"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.display = "none";
                        }}
                      />
                    ) : (
                      <span className="activity__art activity__art--ph">
                        <Gamepad2 size={22} strokeWidth={1.6} />
                      </span>
                    )}
                    <div className="activity__meta">
                      <span className="spotify__label">
                        <Gamepad2 size={11} strokeWidth={2} />
                        {activity.type === 0 ? "Playing" : activity.type === 1 ? "Streaming" : "Activity"}
                      </span>
                      <span className="spotify__song">{activity.name}</span>
                      <span className="spotify__artist">
                        {[activity.details, activity.state].filter(Boolean).join(" · ") || "No details shared"}
                      </span>
                      {activity.timestamps?.start && (
                        <span className="activity__time">for {since(activity.timestamps.start)}</span>
                      )}
                    </div>
                  </div>
                )}

                {data && !spotify && !activity && (
                  <div className="presence__empty presence__empty--calm">
                    <span className="presence__snow" aria-hidden="true">
                      ✦
                    </span>
                    <span>No activity right now — probably coding, or asleep.</span>
                  </div>
                )}
              </div>

              <footer className="presence__foot">
                <div className="presence__platforms">
                  <span className={cls("presence__platform", data?.active_on_discord_desktop && "is-on")} title="Desktop">
                    <Monitor size={13} strokeWidth={1.8} />
                  </span>
                  <span className={cls("presence__platform", data?.active_on_discord_web && "is-on")} title="Browser">
                    <Globe size={13} strokeWidth={1.8} />
                  </span>
                  <span className={cls("presence__platform", data?.active_on_discord_mobile && "is-on")} title="Mobile">
                    <Smartphone size={13} strokeWidth={1.8} />
                  </span>
                </div>
                <span className="presence__via">via Lanyard API</span>
              </footer>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function DiscordGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.095 2.157 2.418 0 1.334-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.095 2.157 2.418 0 1.334-.946 2.419-2.157 2.419z" />
    </svg>
  );
}
