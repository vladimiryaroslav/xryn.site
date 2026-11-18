import type { GitHubRepo, Project } from "../types";
import { byId, languageAccent, projects } from "../data/projects";
import { prettifyRepoName } from "./utils";

const API = "https://api.github.com";
const CACHE_KEY = "xryn:repos:v1";
const CACHE_TTL = 5 * 60 * 1000;

type Cached = { at: number; repos: GitHubRepo[] };

function readCache(): GitHubRepo[] | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Cached;
    if (!parsed?.at || Date.now() - parsed.at > CACHE_TTL) return null;
    return parsed.repos;
  } catch {
    return null;
  }
}

function writeCache(repos: GitHubRepo[]) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), repos } satisfies Cached));
  } catch {
    /* storage can be unavailable in private mode — caching is optional */
  }
}

export const GITHUB_FALLBACK: GitHubRepo[] = projects
  .filter((p) => p.id !== "xryn.site")
  .map((p, i) => ({
    id: 1000 + i,
    name: p.id,
    full_name: `vladimiryaroslav/${p.id}`,
    html_url: p.repo,
    description: p.description,
    homepage: p.live ?? null,
    language: p.tech[0] ?? null,
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    archived: false,
    size: 10,
    topics: [],
    pushed_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    default_branch: "main",
  }));

export async function fetchRepos(signal?: AbortSignal): Promise<GitHubRepo[]> {
  const cached = readCache();
  if (cached) return cached;

  let res: Response;
  try {
    res = await fetch(`${API}/users/vladimiryaroslav/repos?per_page=100&sort=pushed`, {
      signal,
      headers: { Accept: "application/vnd.github+json" },
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
    throw new Error("GitHub couldn't be reached from this network.");
  }

  if (res.status === 403 || res.status === 429) {
    throw new Error("GitHub's rate limit is exhausted right now. The curated list below still works.");
  }
  if (!res.ok) {
    throw new Error(`GitHub returned ${res.status}. The curated list below still works.`);
  }

  const data = (await res.json()) as GitHubRepo[];
  if (!Array.isArray(data)) throw new Error("Unexpected response from GitHub.");
  writeCache(data);
  return data;
}

function previewFor(language: string | null): string {
  switch (language) {
    case "Python":
      return "/previews/pingpong.svg";
    case "HTML":
    case "CSS":
      return "/previews/christmas.svg";
    case "JavaScript":
    case "TypeScript":
      return "/previews/gamehub.svg";
    default:
      return "/previews/xryn-site.svg";
  }
}

function extraFromRepo(repo: GitHubRepo): Project {
  const tech = [repo.language, ...(repo.topics ?? []).slice(0, 3)].filter(Boolean) as string[];
  return {
    id: repo.name,
    title: prettifyRepoName(repo.name),
    tagline: repo.language ? `${repo.language} · from GitHub` : "From GitHub",
    description:
      repo.description ??
      "No description in the repository yet — open it on GitHub to read the code.",
    tech: tech.length ? tech : ["Source"],
    live: repo.homepage || undefined,
    repo: repo.html_url,
    preview: previewFor(repo.language),
    accent: languageAccent[repo.language ?? ""] ?? "#a9e2ff",
    kind: "Repo",
    year: new Date(repo.created_at).getFullYear().toString(),
    span: "narrow",
  };
}

/**
 * Merges the live repo list with the curated copy. Curated entries survive
 * even if GitHub is unreachable; unseen public repos get a generated card.
 */
export function mergeProjects(repos: GitHubRepo[] | null): Project[] {
  if (!repos) return projects;

  const visible = repos.filter((r) => !r.fork && !r.archived && r.size > 0);
  const extras = visible.filter((r) => !byId.has(r.name)).map(extraFromRepo);

  const curated = projects.map((p) => {
    const live = visible.find((r) => r.name === p.id);
    if (!live) return p;
    return {
      ...p,
      stars: live.stargazers_count,
      pushedAt: live.pushed_at,
      repo: live.html_url || p.repo,
      live: p.live ?? live.homepage ?? undefined,
    };
  });

  const order = (p: Project) => {
    if (p.featured) return p.featured - 10;
    const idx = projects.findIndex((c) => c.id === p.id);
    return idx >= 0 ? idx : 100;
  };

  return [...curated, ...extras].sort((a, b) => order(a) - order(b));
}
