import { ArrowUpRight, Github, Globe, Star } from "lucide-react";
import type { Project } from "../../types";
import { cls } from "../../lib/utils";

type Props = {
  project: Project;
  large?: boolean;
  index?: number;
};

export function ProjectCard({ project: p, large = false, index = 0 }: Props) {
  return (
    <article
      className={cls("proj", large && "proj--lg")}
      style={{ "--accent": p.accent, "--i": index } as React.CSSProperties}
    >
      <a
        className="proj__media"
        href={p.live ?? p.repo}
        target="_blank"
        rel="noreferrer noopener"
        tabIndex={-1}
        aria-hidden="true"
      >
        <img src={p.preview} alt="" loading="lazy" decoding="async" width={1200} height={750} />
        <span className="proj__media-glow" />
        <span className="proj__media-sheen" />
        <span className="proj__kind">
          {p.kind} <i>/</i> {p.year}
        </span>
        {typeof p.stars === "number" && p.stars > 0 && (
          <span className="proj__stars">
            <Star size={10} strokeWidth={2} />
            {p.stars}
          </span>
        )}
        <span className="proj__open" aria-hidden="true">
          <ArrowUpRight size={15} strokeWidth={2} />
        </span>
      </a>

      <div className="proj__body">
        <div className="proj__head">
          <h3 className="proj__title">{p.title}</h3>
          {p.tagline && <span className="proj__tagline">{p.tagline}</span>}
        </div>

        <p className="proj__desc">{p.description}</p>

        <ul className="proj__tech" aria-label="Technologies">
          {p.tech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>

        <div className="proj__links">
          <a className="proj__link" href={p.repo} target="_blank" rel="noreferrer noopener">
            <Github size={13} strokeWidth={1.8} />
            Repository
          </a>
          {p.live && (
            <a className="proj__link proj__link--live" href={p.live} target="_blank" rel="noreferrer noopener">
              <Globe size={13} strokeWidth={1.8} />
              Live site
              <ArrowUpRight size={11} strokeWidth={2} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
