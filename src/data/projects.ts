import type { Project } from "../types";
import { links } from "./site";

/**
 * Hand-written copy for the repos that matter, merged at runtime with live
 * GitHub data (stars, pushed date, homepage). Nothing here is invented:
 * descriptions come from the repositories' READMEs and source.
 */
export const projects: Project[] = [
  {
    id: "Vladimir",
    title: "Vladimir",
    tagline: "Personal portfolio · v1",
    description:
      "My first real portfolio: React with an interactive particle hero, frosted glass panels, a persisted light/dark theme and an EmailJS contact form with full validation.",
    tech: ["React", "Vite", "Framer Motion", "CSS3"],
    live: links.vladimirLive,
    repo: `${links.github}/Vladimir`,
    preview: "/previews/vladimir.svg",
    accent: "#a9e2ff",
    kind: "Frontend",
    year: "2026",
    featured: 1,
    span: "wide",
  },
  {
    id: "Home-Network-Monitor",
    title: "Home Network Monitor",
    tagline: "LAN visibility, zero dependencies",
    description:
      "A Python tool that sweeps the local /24 every 30 seconds, resolves hostnames, reads the ARP table for MACs and serves a self-contained dashboard over plain HTTP. No packages, no build step.",
    tech: ["Python", "Networking", "HTTP", "React"],
    repo: `${links.github}/Home-Network-Monitor`,
    preview: "/previews/network.svg",
    accent: "#7fe3c8",
    kind: "Tooling",
    year: "2025",
    featured: 2,
    span: "narrow",
  },
  {
    id: "webshare-localhost-gui",
    title: "Webshare",
    tagline: "One-click local web host",
    description:
      "A PyQt5 desktop app that serves any folder or HTML file on localhost or across the LAN in one click — bind the port, open the browser, share the link. Built for previewing projects on a phone without deploying anything.",
    tech: ["Python", "PyQt5", "HTTP"],
    live: links.webshare,
    repo: `${links.github}/webshare-localhost-gui`,
    preview: "/previews/webshare.svg",
    accent: "#a9e2ff",
    kind: "Desktop",
    year: "2026",
    featured: 3,
    span: "narrow",
  },
  {
    id: "xryn.site",
    title: "xryn.site",
    tagline: "This site",
    description:
      "The page you're reading. A React + TypeScript rebuild with a hand-written canvas snowfall engine, live Discord presence over Lanyard, and an audio player built from scratch.",
    tech: ["React", "TypeScript", "Vite", "Canvas"],
    live: links.site,
    repo: `${links.github}/xryn.site`,
    preview: "/previews/xryn-site.svg",
    accent: "#d7c4ff",
    kind: "Frontend",
    year: "2026",
    span: "wide",
  },
  {
    id: "GameHub",
    title: "GameHub",
    tagline: "Ad-free browser games",
    description:
      "A single HTML page that swaps an iframe between browser classics — 2048, Minesweeper, Snake, Chess, Tetris and more. No accounts, no popups, no trackers.",
    tech: ["HTML", "JavaScript", "iframe"],
    live: links.gamehub,
    repo: `${links.github}/GameHub`,
    preview: "/previews/gamehub.svg",
    accent: "#f2c879",
    kind: "Web",
    year: "2025",
    span: "narrow",
  },
  {
    id: "Christmas-College-Project",
    title: "Christmas Project",
    tagline: "Seasonal coursework",
    description:
      "A Christmas-themed site built for college with hand-written CSS and vanilla JS — the seasonal ancestor of the page you're on.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: links.christmasProject,
    repo: `${links.github}/Christmas-College-Project`,
    preview: "/previews/christmas.svg",
    accent: "#e04a5f",
    kind: "Web",
    year: "2025",
    span: "narrow",
  },
  {
    id: "Kali-Linux-Cheat-Sheet",
    title: "Pentest Cheat Sheet",
    tagline: "Field notes for Kali",
    description:
      "A working reference for pentesting: nmap sweeps, SMB enumeration, DNS zone transfers, SNMP, file-share mounting and more — written while studying cyber security.",
    tech: ["Markdown", "Kali Linux", "Security"],
    repo: `${links.github}/Kali-Linux-Cheat-Sheet`,
    preview: "/previews/kali.svg",
    accent: "#e04a5f",
    kind: "Docs",
    year: "2026",
    span: "narrow",
  },
  {
    id: "Home-Network-Guide",
    title: "Network Monitoring Guide",
    tagline: "Long-form reference",
    description:
      "A practical guide to monitoring, troubleshooting and securing a home network — device discovery, bandwidth, Wi-Fi, DNS, alerting, and a recommended home-lab stack.",
    tech: ["Docs", "Networking", "Security"],
    repo: `${links.github}/Home-Network-Guide`,
    preview: "/previews/guide.svg",
    accent: "#7fe3c8",
    kind: "Docs",
    year: "2026",
    span: "narrow",
  },
  {
    id: "Vencord-Background",
    title: "Vencord Background",
    tagline: "Client theming",
    description:
      "Background art and styling for Vencord, the Discord client mod — because a client you stare at all day should look like yours.",
    tech: ["CSS", "Vencord", "Discord"],
    repo: `${links.github}/Vencord-Background`,
    preview: "/previews/vendord.svg",
    accent: "#b39dff",
    kind: "Theme",
    year: "2026",
    span: "narrow",
  },
  {
    id: "Python-Pingpong-Game",
    title: "Ping Pong",
    tagline: "Small game loop",
    description:
      "A compact Pong clone in Python — paddle collision, ball physics and a running scoreboard, written as an exercise in keeping a game loop clean.",
    tech: ["Python"],
    repo: `${links.github}/Python-Pingpong-Game`,
    preview: "/previews/pingpong.svg",
    accent: "#f2c879",
    kind: "Python",
    year: "2026",
    span: "narrow",
  },
  {
    id: "vladimiryaroslav",
    title: "GitHub Profile",
    tagline: "Profile README",
    description:
      "The README that greets visitors on my GitHub profile — a short introduction, what I'm working on, and where to find the rest of it.",
    tech: ["Markdown"],
    repo: links.github,
    preview: "/previews/guide.svg",
    accent: "#a9e2ff",
    kind: "Profile",
    year: "2026",
    span: "narrow",
  },
];

export const featured = projects.filter((p) => p.featured).sort((a, b) => (a.featured ?? 9) - (b.featured ?? 9));

export const byId = new Map(projects.map((p) => [p.id, p]));

/** Generic fallback copy for repos that appear on GitHub but aren't curated. */
export const languageAccent: Record<string, string> = {
  JavaScript: "#f2c879",
  TypeScript: "#a9e2ff",
  Python: "#7fe3c8",
  HTML: "#e04a5f",
  CSS: "#b39dff",
  Rust: "#e8a87c",
  Go: "#8fd6ff",
};
