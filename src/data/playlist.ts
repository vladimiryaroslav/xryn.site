export type Track = {
  id: string;
  title: string;
  artist: string;
  src: string;
  art: string;
  /** Base hue for the generated artwork gradient. */
  hue: string;
  accent: string;
};

/** Shown in the player's playlist header. */
export const playlistName = "Christmas";
export const playlistDescription = "Five songs, all December.";

/**
 * Music lives in /public/music. Swap these entries for royalty-free tracks at
 * any time — nothing else in the player is hardcoded to the file names.
 */
export const playlist: Track[] = [
  {
    id: "underneath-the-tree",
    title: "Underneath the Tree",
    artist: "Kelly Clarkson",
    src: "/music/underneath-the-tree.mp3",
    art: "/music/art/underneath-the-tree.svg",
    hue: "#0d2b1f",
    accent: "#f0b95c",
  },
  {
    id: "last-christmas",
    title: "Last Christmas",
    artist: "Wham!",
    src: "/music/last-christmas.mp3",
    art: "/music/art/last-christmas.svg",
    hue: "#123a55",
    accent: "#e04a5f",
  },
  {
    id: "jingle-bell-rock",
    title: "Jingle Bell Rock",
    artist: "Bobby Helms",
    src: "/music/jingle-bell-rock.webm",
    art: "/music/art/jingle-bell-rock.svg",
    hue: "#0f2e4d",
    accent: "#f2c879",
  },
  {
    id: "fairytale-of-new-york",
    title: "Fairytale of New York",
    artist: "The Pogues feat. Kirsty MacColl",
    src: "/music/fairytale-of-new-york.webm",
    art: "/music/art/fairytale-of-new-york.svg",
    hue: "#1a2740",
    accent: "#a9e2ff",
  },
  {
    id: "all-i-want-for-christmas",
    title: "All I Want for Christmas Is You",
    artist: "Mariah Carey",
    src: "/music/all-i-want-for-christmas.webm",
    art: "/music/art/all-i-want-for-christmas.svg",
    hue: "#3a1630",
    accent: "#e06a86",
  },
];
