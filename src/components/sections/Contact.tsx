import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Globe } from "lucide-react";
import { DISCORD_ID, DISCORD_USERNAME, links } from "../../data/site";
import { usePresence, STATUS_COLOR, STATUS_LABEL } from "../../lib/presence";
import { copyText, discordAvatarUrl } from "../../lib/utils";
import { Reveal } from "../fx/Reveal";
import "../../styles/contact.css";

function CopyUsername() {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const id = window.setTimeout(() => setState("idle"), 2200);
    return () => window.clearTimeout(id);
  }, [state]);

  const copy = async () => {
    const ok = await copyText(DISCORD_USERNAME);
    setState(ok ? "ok" : "fail");
  };

  return (
    <div className="copy">
      <button type="button" className={`copy__btn ${state === "ok" ? "is-ok" : ""}`} onClick={copy}>
        <span className="copy__label">Discord</span>
        <span className="copy__handle">@{DISCORD_USERNAME}</span>
        {state === "ok" ? <Check size={15} strokeWidth={2.4} /> : <Copy size={15} strokeWidth={1.9} />}
      </button>
      <span className="copy__status" role="status" aria-live="polite">
        {state === "ok" && "Username copied — paste it into Discord."}
        {state === "fail" && "Couldn't copy automatically. It's ub57."}
      </span>
    </div>
  );
}

export function Contact() {
  const presence = usePresence();
  const data = presence.status === "ready" ? presence.data : null;
  const status = data?.discord_status ?? "offline";
  const user = data?.discord_user;

  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <Reveal className="contact__inner">
          <div className="contact__text">
            <span className="eyebrow">
              <span className="eyebrow__num">04</span>
              <span className="eyebrow__dash" />
              Contact
            </span>
            <h2 className="contact__title">
              Say <em>hello</em>
            </h2>
            <p className="contact__lead">
              Discord is the fastest way to reach me — for collabs, questions, or
              just to talk about weird hardware.
            </p>

            <div className="contact__discord">
              <a
                className="contact__profile"
                href={links.discord}
                target="_blank"
                rel="noreferrer noopener"
              >
                <span className="contact__avatar-wrap">
                  {user ? (
                    <img
                      className="contact__avatar"
                      src={discordAvatarUrl(user.id, user.avatar, 96)}
                      alt=""
                      width={44}
                      height={44}
                    />
                  ) : (
                    <span className="contact__avatar contact__avatar--ph" />
                  )}
                  <span
                    className="contact__status"
                    style={{ background: STATUS_COLOR[status] }}
                    title={STATUS_LABEL[status]}
                  />
                </span>
                <span className="contact__ident">
                  <b>{user?.global_name || "Xryn"}</b>
                  <i>@{DISCORD_USERNAME} · {STATUS_LABEL[status]}</i>
                </span>
                <span className="contact__open">
                  Open
                  <ArrowUpRight size={12} strokeWidth={2} />
                </span>
              </a>

              <CopyUsername />
            </div>

            <p className="contact__fine">
              Discord ID {DISCORD_ID} · DMs open · usually a reply within a day.
            </p>
          </div>

          <div className="contact__links">
            <a className="clink clink--primary" href={links.discord} target="_blank" rel="noreferrer noopener">
              <span className="clink__icon">
                <DiscordGlyph />
              </span>
              <span className="clink__main">
                <span className="clink__label">Discord</span>
                <span className="clink__value">@ub57</span>
              </span>
              <span className="clink__hint">fastest</span>
              <ArrowUpRight className="clink__arrow" size={17} strokeWidth={1.8} />
            </a>

            <a className="clink" href={links.github} target="_blank" rel="noreferrer noopener">
              <span className="clink__icon">
                <Github size={17} strokeWidth={1.7} />
              </span>
              <span className="clink__main">
                <span className="clink__label">GitHub</span>
                <span className="clink__value">vladimiryaroslav</span>
              </span>
              <span className="clink__hint">code</span>
              <ArrowUpRight className="clink__arrow" size={17} strokeWidth={1.8} />
            </a>

            <a className="clink" href={links.site} target="_blank" rel="noreferrer noopener">
              <span className="clink__icon">
                <Globe size={17} strokeWidth={1.7} />
              </span>
              <span className="clink__main">
                <span className="clink__label">Website</span>
                <span className="clink__value">xryn.site</span>
              </span>
              <span className="clink__hint">you're here</span>
              <ArrowUpRight className="clink__arrow" size={17} strokeWidth={1.8} />
            </a>

            <div className="contact__card glass">
              <span className="contact__card-label">Response time</span>
              <p>
                Usually within <b>a day</b>. If it's urgent, Discord beats everything else —
                GitHub issues get checked when I'm at the machine.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function DiscordGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.095 2.157 2.418 0 1.334-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.095 2.157 2.418 0 1.334-.946 2.419-2.157 2.419z" />
    </svg>
  );
}
