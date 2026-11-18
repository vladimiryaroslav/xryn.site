export const GITHUB_USER = "vladimiryaroslav";
export const DISCORD_ID = "485905924779671573";
export const DISCORD_USERNAME = "ub57";
export const SITE_URL = "https://xryn.site";

export const links = {
  github: `https://github.com/${GITHUB_USER}`,
  githubRepos: `https://github.com/${GITHUB_USER}?tab=repositories`,
  discord: `https://discord.com/users/${DISCORD_ID}`,
  lanyard: `https://api.lanyard.rest/v1/users/${DISCORD_ID}`,
  site: SITE_URL,
  networkMonitor: "https://github.com/vladimiryaroslav/Home-Network-Monitor",
  webshare: "https://webshare-localhost-gui.vercel.app",
  gamehub: "https://game-hub-flax-three.vercel.app",
  vladimirLive: "https://vladweb.xyz",
  christmasProject: "https://project.vladweb.xyz",
} as const;

export const nav = [
  { id: "home", label: "Home", num: "00" },
  { id: "about", label: "About", num: "01" },
  { id: "projects", label: "Projects", num: "02" },
  { id: "discord", label: "Discord", num: "03" },
  { id: "contact", label: "Contact", num: "04" },
] as const;

export const roles = [
  "Developer",
  "Python Enthusiast",
  "Web Developer",
  "Hardware Enthusiast",
  "Digital Creator",
] as const;

export const facts = [
  { label: "Coding since", value: "2021", icon: "terminal" },
  { label: "Based in", value: "Russia", icon: "map" },
  { label: "Studying", value: "Cyber Security", icon: "shield" },
  { label: "Focus", value: "Code & hardware", icon: "cpu" },
] as const;

export const timeline = [
  {
    year: "2021",
    title: "First lines",
    text: "Started coding — small scripts, a lot of breaking things, and the first taste of making a machine do what I wanted.",
  },
  {
    year: "2023",
    title: "Web & experiments",
    text: "Moved into the browser. Built sites, games and tools, and learned that the fastest way to understand something is to rebuild it.",
  },
  {
    year: "2024",
    title: "Hardware revival",
    text: "Started collecting old machines and e-waste, then turning them back into useful computers instead of landfill.",
  },
  {
    year: "2025",
    title: "AI as a workbench",
    text: "Made AI collaboration part of the daily loop — faster iteration, deeper ideas, and projects that used to feel out of reach.",
  },
  {
    year: "Now",
    title: "Cyber Security",
    text: "Studying cyber security in college while shipping personal projects and going deeper into systems, networks and tooling.",
  },
] as const;

export const interests = [
  "Programming",
  "Old computer hardware",
  "E-waste recycling",
  "AI & tooling",
  "Networking",
  "Cyber security",
] as const;
