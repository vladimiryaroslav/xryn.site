# xryn.site — Arch Linux + Hyprland desktop, in a browser tab

Personal site for **Xryn / ub57** (Vladimir Yaroslav), built as a full-screen
desktop rice instead of a page — Arch Linux + Hyprland, Catppuccin Mocha
palette, waybar, rofi, kitty and hyprlock, all in vanilla HTML/CSS/JS.

The Hyprland theming is inspired by [ad1822/hyprdots](https://github.com/ad1822/hyprdots)
(rounded windows, gaps, blur, waybar layout, rofi styling, Catppuccin palette).

## What's inside

- **Lock screen (hyprlock)** — big clock, date, avatar, password box (anything works, Enter to unlock).
- **Waybar** — Arch launcher button, workspaces 1–4, CPU / RAM / network modules (decorative), live clock, Discord presence, battery, audio, power menu.
- **Workspace 1 · profile** — kitty terminal running `fastfetch` with the Arch braille logo and live system facts, a **Discord presence card**, and an `about.md` buffer.
- **Workspace 2 · projects** — a yazi-style two-pane view of Vortex, xryn.site, Home Network Monitor and WebShare, plus "more in the lab" links.
- **Workspace 3 · links** — guns.lol-style link buttons (Discord, GitHub, SOAX Labs, Projects) with a copy-username chip.
- **Workspace 4 · terminal** — a small working zsh-lite. Try `help`, `neofetch`, `whoami`, `projects`, `socials`, `discord`, `cat about.md`, `ls`, `open 2`, `wallpaper night`, `rofi`, `lock`, `sudo`.
- **Rofi launcher** — apps, wallpapers, power; fuzzy filter, arrow keys + Enter, Esc to close.
- **Wallpapers** — Dusk (default), Midnight, Catppuccin, Arch. Crossfades when switched, remembered in `localStorage`.
- **Power menu** — Lock, Reboot, Shutdown (screen off gag, click power to boot again).

## Live Discord presence

Uses **Lanyard** with the Discord ID `485905924779671573`:

- REST: `https://api.lanyard.rest/v1/users/485905924779671573`
- WebSocket: `wss://api.lanyard.rest/socket` (`subscribe_to_id`), REST polling as fallback

Shows status (online / idle / dnd / offline), avatar, current activities and
Spotify (track, artist, album, live progress bar) on every screen — lock
screen dot, waybar dot, presence card, links header.

To point it at another account, change `DISCORD_ID` / `DISCORD_USERNAME` at the
top of `app.js` and the fallback avatar in `index.html`.

## Shortcuts

| Keys | Action |
| --- | --- |
| `Super/Alt + 1–4` (or plain `1–4` outside inputs) | Switch workspace |
| `Super/Alt + Space` or `/` | Open rofi |
| `Super/Alt + R` or `W` | Wallpaper picker |
| `Super/Alt + P` | Power menu |
| `Super/Alt + L` | Lock |
| `Esc` | Close rofi |

(On Windows, `Super+Space` is often swallowed by the OS language switcher —
click the Arch button in the top-left or press `/` instead.)

## Files

```
index.html                 markup: lockscreen, waybar, workspaces, rofi
style.css                  Catppuccin Mocha rice, responsive layout
app.js                     clock, Lanyard, projects, shell, rofi, wallpapers
assets/favicon.svg         Arch mark favicon
assets/wallpapers/*.svg    dusk · night · mocha · arch
```

## Run / deploy

No build step, no dependencies.

```
python -m http.server 8123
# http://127.0.0.1:8123/
```

Or drop the folder on Cloudflare Pages / GitHub Pages / any static host.
Fonts are loaded from Google Fonts (Inter + JetBrains Mono) with system
fallbacks, so it still works offline.
