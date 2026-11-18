export type GitHubRepo = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  size: number;
  topics?: string[];
  pushed_at: string;
  created_at: string;
  default_branch: string;
};

export type Project = {
  /** GitHub repository name, or a synthetic id for non-repo entries. */
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  live?: string;
  repo: string;
  preview: string;
  accent: string;
  kind: string;
  year: string;
  featured?: 1 | 2 | 3;
  /** Layout hint for the featured grid. */
  span?: "wide" | "narrow";
  /** Filled in from the live GitHub API when available. */
  stars?: number;
  pushedAt?: string;
};

export type LanyardActivity = {
  id: string;
  name: string;
  type: number;
  state?: string;
  details?: string;
  emoji?: { name: string; id?: string; animated?: boolean } | null;
  assets?: {
    large_image?: string;
    large_text?: string;
    small_image?: string;
    small_text?: string;
  } | null;
  timestamps?: { start?: number; end?: number } | null;
  application_id?: string;
  sync_id?: string;
  session_id?: string;
  created_at?: number;
  buttons?: string[];
};

export type LanyardSpotify = {
  track_id: string;
  timestamps: { start: number; end: number };
  album: string;
  album_art_url: string;
  artist: string;
  song: string;
};

export type LanyardData = {
  discord_user: {
    id: string;
    username: string;
    global_name?: string | null;
    display_name?: string | null;
    discriminator: string;
    avatar: string | null;
    bot?: boolean;
    public_flags?: number;
  };
  discord_status: "online" | "idle" | "dnd" | "offline";
  activities: LanyardActivity[];
  listening_to_spotify: boolean;
  spotify: LanyardSpotify | null;
  active_on_discord_web?: boolean;
  active_on_discord_desktop?: boolean;
  active_on_discord_mobile?: boolean;
  kv?: Record<string, string>;
};

export type LanyardState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; data: LanyardData; live: boolean };
