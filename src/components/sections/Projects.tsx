import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Github, RefreshCw, TriangleAlert } from "lucide-react";
import type { GitHubRepo, Project } from "../../types";
import { links } from "../../data/site";
import { GITHUB_FALLBACK, fetchRepos, mergeProjects } from "../../lib/github";
import { Reveal } from "../fx/Reveal";
import { ProjectCard } from "../ui/ProjectCard";
import "../../styles/projects.css";

function SkeletonCard({ large }: { large?: boolean }) {
  return (
    <div className={`proj proj--skeleton ${large ? "proj--lg" : ""}`} aria-hidden="true">
      <div className="sk sk--media" />
      <div className="proj__body">
        <div className="sk sk--line sk--w40" />
        <div className="sk sk--line sk--w80" />
        <div className="sk sk--line sk--w60" />
        <div className="sk__chips">
          <span className="sk sk--chip" />
          <span className="sk sk--chip" />
          <span className="sk sk--chip" />
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [repos, setRepos] = useState<GitHubRepo[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const ctrl = new AbortController();
    let cancelled = false;

    setLoading(true);
    setError(null);

    fetchRepos(ctrl.signal)
      .then((data) => {
        if (cancelled) return;
        setRepos(data);
      })
      .catch((err: unknown) => {
        if (cancelled || ctrl.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Couldn't reach GitHub.");
        setRepos(GITHUB_FALLBACK);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      ctrl.abort();
    };
  }, [attempt]);

  const merged: Project[] = useMemo(() => mergeProjects(repos), [repos]);
  const featuredCards = merged.slice(0, 4);
  const rest = merged.slice(4);

  const liveCount = merged.filter((p) => p.live).length;

  const retry = useCallback(() => {
    setAttempt((a) => a + 1);
  }, []);

  return (
    <section id="projects" className="section projects">
      <div className="wrap">
        <Reveal className="sec-head">
          <div>
            <span className="eyebrow">
              <span className="eyebrow__num">02</span>
              <span className="eyebrow__dash" />
              Work
            </span>
            <h2 className="sec-head__title">
              Things I've <em>actually shipped</em>
            </h2>
          </div>
          <div className="projects__head-side">
            <p className="sec-head__note">
              Pulled live from my GitHub. {merged.length} repositories
              {liveCount > 0 && <> · {liveCount} with live demos</>}.
            </p>
            <a className="btn btn--ghost btn--sm" href={links.githubRepos} target="_blank" rel="noreferrer noopener">
              <Github size={14} strokeWidth={1.8} />
              All repositories
              <ArrowUpRight size={13} strokeWidth={2} />
            </a>
          </div>
        </Reveal>

        {error && (
          <div className="projects__banner" role="status">
            <TriangleAlert size={15} strokeWidth={1.8} />
            <span>
              <b>Live GitHub data unavailable.</b> {error}
            </span>
            <button type="button" className="projects__retry" onClick={retry}>
              <RefreshCw size={12} strokeWidth={2} />
              Retry
            </button>
          </div>
        )}

        <div className="projects__featured">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className={`projects__cell ${i === 0 || i === 3 ? "projects__cell--wide" : ""}`}
                >
                  <SkeletonCard large={i === 0} />
                </div>
              ))
            : featuredCards.map((p, i) => (
                <Reveal
                  key={p.id}
                  delay={i * 70}
                  className={`projects__cell ${
                    p.span === "wide" ? "projects__cell--wide" : "projects__cell--narrow"
                  }`}
                >
                  <ProjectCard project={p} large={i === 0} index={i} />
                </Reveal>
              ))}
        </div>

        <div className="projects__divider" aria-hidden="true">
          <span className="projects__divider-line" />
          <span className="projects__divider-label">More experiments</span>
          <span className="projects__divider-line" />
        </div>

        <div className="projects__grid">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : rest.map((p, i) => (
                <Reveal key={p.id} delay={(i % 3) * 80} className="projects__grid-cell">
                  <ProjectCard project={p} index={i} />
                </Reveal>
              ))}
        </div>

        <Reveal className="projects__cta">
          <p>
            <span className="projects__cta-mono">$</span> git clone — everything's public, including
            the half-finished stuff.
          </p>
          <a className="btn btn--primary" href={links.githubRepos} target="_blank" rel="noreferrer noopener">
            <Github size={15} strokeWidth={1.9} />
            Browse all on GitHub
            <ArrowUpRight size={14} strokeWidth={2} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
