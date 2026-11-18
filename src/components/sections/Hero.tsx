import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Github, Mail } from "lucide-react";
import { links, roles } from "../../data/site";
import { useTypewriter } from "../../lib/useTypewriter";
import { usePresence, STATUS_COLOR, STATUS_LABEL } from "../../lib/presence";
import { discordAvatarUrl } from "../../lib/utils";
import "../../styles/hero.css";

function MoscowClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      try {
        setTime(
          new Intl.DateTimeFormat("en-GB", {
            timeZone: "Europe/Moscow",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(new Date()),
        );
      } catch {
        setTime(new Date().toTimeString().slice(0, 5));
      }
    };
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="hero__clock" title="Vladimir's local time (Moscow)">
      <span className="hero__clock-dot" />
      {time} MSK
    </span>
  );
}

function HeroPresence() {
  const presence = usePresence();

  if (presence.status === "loading") {
    return (
      <div className="hpres hpres--skeleton" aria-hidden="true">
        <span className="hpres__avatar" />
        <span className="hpres__lines">
          <span />
          <span />
        </span>
      </div>
    );
  }

  if (presence.status === "error") {
    return (
      <a className="hpres hpres--muted" href={links.discord} target="_blank" rel="noreferrer noopener">
        <span className="hpres__dot" style={{ background: STATUS_COLOR.offline }} />
        <span className="hpres__text">
          <b>Discord</b>
          <i>presence unavailable</i>
        </span>
        <ArrowUpRight size={12} />
      </a>
    );
  }

  const { data } = presence;
  const user = data.discord_user;
  const status = data.discord_status;
  const custom =
    data.activities.find((a) => a.type === 4)?.state ??
    data.activities.find((a) => a.type !== 4)?.name;
  const label = data.listening_to_spotify
    ? `Listening · ${data.spotify?.song ?? "Spotify"}`
    : custom ?? STATUS_LABEL[status];

  return (
    <a className="hpres" href="#discord" aria-label="Live Discord presence — see more">
      <span className="hpres__avatar-wrap">
        <img
          className="hpres__avatar"
          src={discordAvatarUrl(user.id, user.avatar, 96)}
          alt=""
          width={40}
          height={40}
          loading="lazy"
        />
        <span
          className={`hpres__dot hpres__dot--${status}`}
          style={{ background: STATUS_COLOR[status] }}
        />
      </span>
      <span className="hpres__text">
        <b>
          {user.global_name || user.display_name || user.username}
          <span className="hpres__handle">@{user.username}</span>
        </b>
        <i>{label}</i>
      </span>
      <span className={`hpres__live ${presence.live ? "is-live" : ""}`}>
        <span />
        {presence.live ? "live" : "synced"}
      </span>
    </a>
  );
}

export function Hero() {
  const { text, reduce } = useTypewriter(roles);

  return (
    <section id="home" className="hero">
      <div className="hero__halo" aria-hidden="true" />
      <div className="hero__flake" aria-hidden="true">
        <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round">
          <path d="M100 10v180M16 46l168 108M184 46L16 154" />
          <path d="M100 10 82 26M100 10l18 16M100 190l-18-16M100 190l18-16" />
          <path d="M16 46l-2-24M16 46l-24-2M184 154l2 24M184 154l24 2" />
          <path d="M184 46l24-2M184 46l2-24M16 154l-24 2M16 154l-2 24" />
          <circle cx="100" cy="100" r="52" strokeDasharray="2 10" />
        </svg>
      </div>

      <div className="hero__inner wrap">
        <div className="hero__meta">
          <span className="eyebrow hero__eyebrow">
            <span className="eyebrow__dash" />
            EST. 2021 · RUSSIA
          </span>
          <HeroPresence />
        </div>

        <h1 className="hero__title" aria-label="Vladimir, also known as Xryn">
          <span className="hero__name">Vladimir</span>
          <span className="hero__alias">
            <span className="hero__alias-line" aria-hidden="true" />
            <span className="serif-it">aka</span>
            <b>Xryn</b>
            <span className="hero__alias-dot" />
          </span>
        </h1>

        <hr className="rule hero__rule" />

        <div className="hero__body">
          <div className="hero__left">
            <p className="hero__role" aria-live="off">
              <span className="hero__role-label">I'm a</span>
              <span className="hero__role-word">
                {text}
                {!reduce && <span className="hero__caret" aria-hidden="true" />}
              </span>
            </p>
            <p className="hero__tag">
              Building things, experimenting with technology,
              <br className="hero__br" /> and turning ideas into reality.
            </p>

            <div className="hero__actions">
              <a className="btn btn--primary" href="#projects">
                View my projects
                <ArrowDown size={15} strokeWidth={2.2} />
              </a>
              <a className="btn btn--ghost" href="#contact">
                <Mail size={15} strokeWidth={1.9} />
                Contact me
              </a>
              <a
                className="btn btn--ghost btn--icon hero__gh"
                href={links.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Vladimir on GitHub"
                title="GitHub — vladimiryaroslav"
              >
                <Github size={17} strokeWidth={1.8} />
              </a>
            </div>
          </div>

          <div className="hero__right">
            <dl className="hero__stats">
              <div>
                <dt>Coding since</dt>
                <dd>2021</dd>
              </div>
              <div>
                <dt>Repositories</dt>
                <dd>10+</dd>
              </div>
              <div>
                <dt>Studying</dt>
                <dd>Cyber&nbsp;Sec</dd>
              </div>
            </dl>
            <p className="hero__side-note">
              17, Russia. Old machines, new ideas, and a lot of things that
              shouldn't still work but do.
            </p>
          </div>
        </div>

        <div className="hero__foot">
          <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
            <span className="scroll-cue__line" aria-hidden="true">
              <span className="scroll-cue__dot" />
            </span>
            <span className="scroll-cue__label">Scroll</span>
          </a>
          <div className="hero__foot-right">
            <MoscowClock />
            <span className="hero__coords">55.75°N · 37.61°E</span>
          </div>
        </div>
      </div>
    </section>
  );
}
