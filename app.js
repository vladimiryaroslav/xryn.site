/* ==========================================================================
   xryn.site — Arch Linux + Hyprland desktop, in a browser tab.
   Zero dependencies. Vanilla JS.
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ helpers */
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const pad2 = (n) => String(n).padStart(2, '0');
  const isEditable = (node) => {
    if (!node || !node.tagName) return false;
    const t = node.tagName.toLowerCase();
    return t === 'input' || t === 'textarea' || t === 'select' || node.isContentEditable;
  };

  /* ------------------------------------------------------------------ constants */
  const DISCORD_ID = '485905924779671573';
  const DISCORD_USERNAME = 'ub57';
  const LANYARD_REST = `https://api.lanyard.rest/v1/users/${DISCORD_ID}`;
  const LANYARD_WS = 'wss://api.lanyard.rest/socket';
  const AVATAR_FALLBACK = `https://cdn.discordapp.com/avatars/${DISCORD_ID}/980f62451854bddfe4f6208fc9a3477d.png?size=256`;

  const ARCH_PATH = 'M11.39.605C10.376 3.092 9.764 4.72 8.635 7.132c.693.734 1.543 1.589 2.923 2.554c-1.484-.61-2.496-1.224-3.252-1.86C6.86 10.842 4.596 15.138 0 23.395c3.612-2.085 6.412-3.37 9.021-3.862a6.6 6.6 0 0 1-.171-1.547l.003-.115c.058-2.315 1.261-4.095 2.687-3.973c1.426.12 2.534 2.096 2.478 4.409a6.5 6.5 0 0 1-.146 1.243c2.58.505 5.352 1.787 8.914 3.844c-.702-1.293-1.33-2.459-1.929-3.57c-.943-.73-1.926-1.682-3.933-2.713c1.38.359 2.367.772 3.137 1.234c-6.09-11.334-6.582-12.84-8.67-17.74z';
  const GITHUB_PATH = 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12';
  const DISCORD_PATH = 'M20.317 4.37a19.79 19.79 0 0 0-4.885-1.516a.074.074 0 0 0-.079.037c-.21.375-.445.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.65 12.65 0 0 0-.618-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.028C.533 9.046-.32 13.58.099 18.058a.082.082 0 0 0 .031.056a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.3 12.3 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.84 19.84 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.029zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z';

  const svg = (inner, viewBox = '0 0 24 24') => `<svg viewBox="${viewBox}" aria-hidden="true">${inner}</svg>`;
  const strokeSvg = (inner) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const fillSvg = (path) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${path}"/></svg>`;

  const ICONS = {
    arch: fillSvg(ARCH_PATH),
    github: fillSvg(GITHUB_PATH),
    discord: fillSvg(DISCORD_PATH),
    terminal: strokeSvg('<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>'),
    home: strokeSvg('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>'),
    folder: strokeSvg('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
    link: strokeSvg('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.5-1.5"/>'),
    image: strokeSvg('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-5-5L5 20"/>'),
    lock: strokeSvg('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
    power: strokeSvg('<path d="M12 3v9"/><path d="M6.3 6.3a8 8 0 1 0 11.4 0"/>'),
    refresh: strokeSvg('<path d="M20 11a8 8 0 0 0-14.9-4M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.9 4M20 20v-4h-4"/>'),
    soax: strokeSvg('<path d="M12 3 3 8v8l9 5 9-5V8z"/><path d="m3 8 9 5 9-5M12 13v8"/>')
  };

  /* ------------------------------------------------------------------ element refs */
  const bodyEl = document.body;
  const lockscreenEl = $('#lockscreen');
  const lockBgEl = $('#lockBg');
  const lockClockEl = $('#lockClock');
  const lockDateEl = $('#lockDate');
  const lockForm = $('#lockForm');
  const lockInput = $('#lockInput');
  const lockAvatarEl = $('#lockAvatar');
  const lockStatusDot = $('#lockStatusDot');
  const lockUserEl = $('#lockUser');

  const desktopEl = $('#desktop');
  const wallA = $('#wallA');
  const wallB = $('#wallB');
  const workspacesEl = $('#workspaces');
  const projList = $('#projList');
  const projDetail = $('#projDetail');
  const shellOut = $('#shellOut');
  const shellForm = $('#shellForm');
  const shellInput = $('#shellInput');
  const rofiLayer = $('#rofiLayer');
  const rofiPrompt = $('#rofiPrompt');
  const rofiInput = $('#rofiInput');
  const rofiList = $('#rofiList');
  const toastEl = $('#toast');
  const screenOff = $('#screenOff');
  const screenOnBtn = $('#screenOnBtn');
  const desktopHint = $('#desktopHint');

  const dcAvatar = $('#dcAvatar');
  const dcRing = $('#dcRing');
  const dcName = $('#dcName');
  const dcHandle = $('#dcUsername');
  const dcBadge = $('#dcBadge');
  const dcBody = $('#dcBody');
  const liveTag = $('#liveTag');
  const liveText = $('#liveText');
  const wbStatusDot = $('#wbStatusDot');
  const wbDiscordText = $('#wbDiscordText');
  const linksAvatar = $('#linksAvatar');
  const linksDot = $('#linksDot');
  const linksStatus = $('#linksStatus');
  const wbClockEl = $('#wbClock');
  const wbCpuEl = $('#wbCpu');
  const wbMemEl = $('#wbMem');
  const wbDownEl = $('#wbDown');
  const wbUpEl = $('#wbUp');
  const wbNetLabel = $('#wbNetLabel');
  const wbBattEl = $('#wbBattery');
  const wbBattText = $('#wbBattText');
  const wbBattFill = $('#wbBattFill');
  const wbVolBtn = $('#wbVol');
  const wbVolText = $('#wbVolText');
  const ffUptimeEl = $('#ffUptime');
  const ffCpuEl = $('#ffCpu');
  const ffMemEl = $('#ffMem');
  const ffDisplayEl = $('#ffDisplay');
  const visitCountEl = $('#visitCount');

  const state = {
    unlocked: false,
    ws: 1,
    presence: null,
    spotify: null,
    muted: false,
    volume: 62,
    rofiOpen: false,
    lanyardLive: false
  };

  /* ================================================================== clock */
  const startTime = Date.now();
  const MON_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MON_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAY_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function fmtUptimeLong(ms) {
    const totalMin = Math.floor(ms / 60000);
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    return `${h} ${h === 1 ? 'hour' : 'hours'}, ${m} ${m === 1 ? 'min' : 'mins'}`;
  }
  function fmtUptimeShort(ms) {
    const totalSec = Math.floor(ms / 1000);
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return h > 0 ? `${h}h ${pad2(m)}m ${pad2(s)}s` : `${m}m ${pad2(s)}s`;
  }

  function tickClock() {
    const d = new Date();
    const hhmm = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
    lockClockEl.textContent = hhmm;
    lockDateEl.textContent = `${DAY_LONG[d.getDay()]}, ${d.getDate()} ${MON_LONG[d.getMonth()]}`;
    wbClockEl.textContent = `${hhmm} / ${MON_SHORT[d.getMonth()]} ${pad2(d.getDate())}`;
    $$('[data-clock-short]').forEach((n) => { n.textContent = hhmm; });
    if (ffUptimeEl) ffUptimeEl.textContent = fmtUptimeLong(Date.now() - startTime);
  }

  /* ================================================================== wallpapers */
  const WALLPAPERS = {
    dusk: {
      label: 'Dusk',
      file: 'assets/wallpapers/dusk.svg',
      swatch: 'linear-gradient(135deg,#34305a 0%,#b39cbc 42%,#e7bcc4 66%,#f7d6c8 100%)'
    },
    night: {
      label: 'Midnight',
      file: 'assets/wallpapers/night.svg',
      swatch: 'radial-gradient(circle at 76% 24%,#f5e0dc 0 11%,transparent 12%),linear-gradient(160deg,#06070f 0%,#241d42 55%,#3d3162 78%,#161428 100%)'
    },
    mocha: {
      label: 'Catppuccin',
      file: 'assets/wallpapers/mocha.svg',
      swatch: 'radial-gradient(circle at 18% 20%,#cba6f7 0 20%,transparent 46%),radial-gradient(circle at 82% 26%,#89b4fa 0 18%,transparent 46%),radial-gradient(circle at 76% 84%,#f5c2e7 0 18%,transparent 46%),radial-gradient(circle at 18% 84%,#94e2d5 0 18%,transparent 46%),#1e1e2e'
    },
    arch: {
      label: 'Arch',
      file: 'assets/wallpapers/arch.svg',
      swatch: 'linear-gradient(135deg,#11111b 0%,#11111b 30%,#89b4fa 48%,#cba6f7 60%,#11111b 80%)'
    }
  };
  let currentWallpaper = 'dusk';
  let wallFront = wallA;

  function applyWallpaperStyles(key) {
    const w = WALLPAPERS[key];
    document.documentElement.style.setProperty('--wallpaper-image', `url("${w.file}")`);
    document.documentElement.dataset.wallpaper = key;
  }

  function initWallpaper() {
    let saved = 'dusk';
    try { saved = localStorage.getItem('xryn.wallpaper') || 'dusk'; } catch (_) {}
    if (!WALLPAPERS[saved]) saved = 'dusk';
    currentWallpaper = saved;
    wallA.style.backgroundImage = `url("${WALLPAPERS[saved].file}")`;
    wallA.classList.add('is-on');
    wallB.classList.remove('is-on');
    wallFront = wallA;
    applyWallpaperStyles(saved);
  }

  function setWallpaper(key, opts = {}) {
    if (!WALLPAPERS[key]) return false;
    if (key === currentWallpaper && !opts.force) return true;
    currentWallpaper = key;
    try { localStorage.setItem('xryn.wallpaper', key); } catch (_) {}
    const front = wallFront;
    const back = front === wallA ? wallB : wallA;
    back.style.backgroundImage = `url("${WALLPAPERS[key].file}")`;
    // the new layer fades in on top
    back.classList.add('is-on');
    front.classList.remove('is-on');
    wallFront = back;
    applyWallpaperStyles(key);
    return true;
  }

  /* ================================================================== toast */
  let toastTimer = 0;
  function toast(text, ms = 2200) {
    toastEl.textContent = text;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), ms);
  }

  /* ================================================================== clipboard */
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      ta.style.left = '-999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (_) { return false; }
  }

  /* ================================================================== visits */
  function initVisits() {
    let visits = 1;
    try {
      visits = Number(localStorage.getItem('xryn.visits') || 0) + 1;
      if (!Number.isFinite(visits) || visits < 1) visits = 1;
      localStorage.setItem('xryn.visits', String(visits));
    } catch (_) {}
    if (visitCountEl) visitCountEl.textContent = `visit #${visits}`;
  }

  /* ================================================================== system stats (decorative + real where available) */
  const totalRam = (navigator.deviceMemory && navigator.deviceMemory > 0) ? navigator.deviceMemory : 8;
  let memPct = 32 + Math.random() * 14;
  let cpuVal = 5 + Math.random() * 5;
  let downKB = 0;
  let upKB = 0;

  function fmtRate(v) {
    return v >= 1024 ? `${(v / 1024).toFixed(1)} MB/s` : `${v.toFixed(1)} KB/s`;
  }

  function tickStats() {
    /* cpu — drifts around a plausible idle load */
    const spike = Math.random() < 0.1 ? 14 + Math.random() * 20 : 0;
    const cpuTarget = document.hidden ? 1.5 : 3 + spike + Math.random() * 7;
    cpuVal += (cpuTarget - cpuVal) * 0.4;
    const cpu = clamp(Math.round(cpuVal), 1, 100);
    wbCpuEl.textContent = `${cpu}%`;

    /* memory — slow drift */
    const memTarget = document.hidden ? memPct - 0.2 : memPct + (Math.random() - 0.5) * 2.4;
    memPct = clamp(memPct + (memTarget - memPct) * 0.5, 26, 74);
    const memRounded = Math.round(memPct);
    wbMemEl.textContent = `${memRounded}%`;
    const usedGiB = (totalRam * memPct) / 100;
    ffMemEl.textContent = `${usedGiB.toFixed(2)} GiB / ${totalRam} GiB (${memRounded}%)`;

    /* network — decorative traffic readout, real online state */
    if (navigator.onLine !== false) {
      const dTarget = Math.random() * 60 + (Math.random() < 0.15 ? 120 : 0);
      const uTarget = Math.random() * 14 + (Math.random() < 0.1 ? 40 : 0);
      downKB += (dTarget - downKB) * 0.6;
      upKB += (uTarget - upKB) * 0.6;
      wbDownEl.textContent = fmtRate(Math.max(0, downKB));
      wbUpEl.textContent = fmtRate(Math.max(0, upKB));
    } else {
      wbDownEl.textContent = 'offline';
      wbUpEl.textContent = 'offline';
    }
  }

  function updateNetLabel() {
    wbNetLabel.textContent = navigator.onLine === false ? 'offline' : 'wlan0';
  }

  function updateDisplayField() {
    const dpr = window.devicePixelRatio || 1;
    ffDisplayEl.textContent = `${screen.width}x${screen.height}${dpr !== 1 ? ` @ ${Number(dpr.toFixed(2))}x` : ''}`;
  }

  function initSystemStats() {
    ffCpuEl.textContent = navigator.hardwareConcurrency
      ? `${navigator.hardwareConcurrency} logical cores`
      : 'unknown';
    updateDisplayField();
    updateNetLabel();
    tickStats();

    /* battery (Battery Status API — Chromium) */
    if (navigator.getBattery) {
      navigator.getBattery().then((batt) => {
        const render = () => {
          const pct = Math.round(batt.level * 100);
          wbBattText.textContent = `${batt.charging ? '↯ ' : ''}${pct}%`;
          const w = Math.max(1.5, 12 * batt.level);
          wbBattFill.setAttribute('width', w.toFixed(1));
          wbBattEl.classList.toggle('is-low', !batt.charging && batt.level <= 0.2);
          wbBattEl.title = `Battery ${pct}%${batt.charging ? ' · charging' : ''}`;
        };
        render();
        batt.addEventListener('levelchange', render);
        batt.addEventListener('chargingchange', render);
      }).catch(() => {});
    }

    window.addEventListener('online', () => { updateNetLabel(); toast('network online', 1400); });
    window.addEventListener('offline', () => { updateNetLabel(); toast('network offline', 1600); });

    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(updateDisplayField, 200);
    });
  }

  /* ================================================================== lanyard (Discord presence) */
  const STATUS_LABEL = { online: 'Online', idle: 'Idle', dnd: 'Do Not Disturb', offline: 'Offline' };

  function avatarUrl(user, size = 128) {
    if (!user) return AVATAR_FALLBACK;
    if (user.avatar) {
      const ext = String(user.avatar).startsWith('a_') ? 'gif' : 'png';
      return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=${size}`;
    }
    let idx = 0;
    try { idx = Number((BigInt(user.id) >> 22n) % 6n); } catch (_) {}
    return `https://cdn.discordapp.com/embed/avatars/${idx}.png`;
  }

  function setLiveTag(text, bad = false) {
    if (liveText) liveText.textContent = text;
    if (liveTag) liveTag.classList.toggle('is-bad', bad);
  }

  function activityImage(a) {
    const assets = a.assets || {};
    const img = assets.large_image || assets.small_image;
    if (!img) return '';
    if (img.startsWith('mp:external/')) {
      const m = img.match(/\/(https?)\/(.+)$/);
      return m ? `${m[1]}://${m[2]}` : '';
    }
    if (img.startsWith('spotify:')) return `https://i.scdn.co/image/${img.slice(8)}`;
    if (img.startsWith('https://') || img.startsWith('http://')) return img;
    if (a.application_id) return `https://cdn.discordapp.com/app-assets/${a.application_id}/${img}.png`;
    return '';
  }

  function activityKind(type) {
    switch (type) {
      case 0: return 'playing';
      case 1: return 'streaming';
      case 2: return 'listening';
      case 3: return 'watching';
      case 5: return 'competing';
      default: return 'activity';
    }
  }

  function fmtMs(ms) {
    const total = Math.max(0, Math.floor(ms / 1000));
    return `${Math.floor(total / 60)}:${pad2(total % 60)}`;
  }

  function updateSpotifyProgress() {
    const sp = state.spotify;
    if (!sp) return;
    const total = sp.end - sp.start;
    if (!total || total <= 0) {
      if (sp.fill) sp.fill.style.width = '0%';
      return;
    }
    const elapsed = clamp(Date.now() - sp.start, 0, total);
    if (sp.fill) sp.fill.style.width = `${((elapsed / total) * 100).toFixed(1)}%`;
    if (sp.cur) sp.cur.textContent = fmtMs(elapsed);
    if (sp.tot) sp.tot.textContent = fmtMs(total);
  }

  function buildActivityArt(url, fallbackChar) {
    const art = el('div', 'dc-act-art');
    if (url) {
      const img = el('img');
      img.alt = '';
      img.loading = 'lazy';
      img.src = url;
      img.addEventListener('error', () => {
        img.remove();
        art.textContent = fallbackChar;
      });
      art.appendChild(img);
    } else {
      art.textContent = fallbackChar;
    }
    return art;
  }

  function buildSpotifyCard(sp) {
    const card = el('div', 'dc-activity');
    const art = buildActivityArt(sp.album_art_url || '', '♪');
    const info = el('div', 'dc-act-info');
    info.appendChild(el('div', 'dc-act-label is-spotify', 'listening to spotify'));
    info.appendChild(el('div', 'dc-act-name', sp.song || 'Unknown track'));
    if (sp.artist) info.appendChild(el('div', 'dc-act-line', sp.artist));
    if (sp.album) info.appendChild(el('div', 'dc-act-line dim', sp.album));

    const prog = el('div', 'dc-progress');
    const fill = el('div', 'dc-progress-fill');
    prog.appendChild(fill);
    const times = el('div', 'dc-times');
    const cur = el('span', null, '0:00');
    const tot = el('span', null, '');
    times.append(cur, tot);
    info.append(prog, times);
    card.append(art, info);

    state.spotify = {
      fill, cur, tot,
      start: Number(sp.timestamps && sp.timestamps.start) || 0,
      end: Number(sp.timestamps && sp.timestamps.end) || 0
    };
    updateSpotifyProgress();
    return card;
  }

  function buildActivityCard(a) {
    const card = el('div', 'dc-activity');
    const art = buildActivityArt(activityImage(a), (a.name || '?').slice(0, 1).toUpperCase());
    const info = el('div', 'dc-act-info');
    info.appendChild(el('div', 'dc-act-label', activityKind(a.type)));
    info.appendChild(el('div', 'dc-act-name', a.name || 'Activity'));
    if (a.details) info.appendChild(el('div', 'dc-act-line', a.details));
    if (a.state) info.appendChild(el('div', 'dc-act-line dim', a.state));

    if (a.timestamps && a.timestamps.start && a.type !== 2) {
      const started = Number(a.timestamps.start);
      if (Number.isFinite(started) && started > 0) {
        const elapsed = Math.max(0, Date.now() - started);
        const h = Math.floor(elapsed / 3600000);
        const m = Math.floor((elapsed % 3600000) / 60000);
        const s = Math.floor((elapsed % 60000) / 1000);
        info.appendChild(el('div', 'dc-act-line dim', `${pad2(h)}:${pad2(m)}:${pad2(s)} elapsed`));
      }
    }
    card.append(art, info);
    return card;
  }

  function discordCreatedAt(id) {
    try {
      const ms = Number((BigInt(id) >> 22n) + 1420070400000n);
      const d = new Date(ms);
      if (Number.isNaN(d.getTime())) return '';
      return `${MON_LONG[d.getMonth()]} ${d.getFullYear()}`;
    } catch (_) { return ''; }
  }

  function renderDiscordBody(d) {
    const u = d.discord_user || {};
    dcBody.textContent = '';
    state.spotify = null;

    const spotify = d.listening_to_spotify && d.spotify ? d.spotify : null;
    const acts = Array.isArray(d.activities)
      ? d.activities.filter((a) => a && a.type !== 4 && !(spotify && a.name === 'Spotify'))
      : [];

    if (spotify) dcBody.appendChild(buildSpotifyCard(spotify));
    acts.forEach((a) => dcBody.appendChild(buildActivityCard(a)));

    if (!dcBody.children.length) {
      const empty = el('div', 'dc-empty');
      empty.appendChild(el('div', 'dc-empty-title', 'no activity — just lurking'));
      const where = d.active_on_discord_desktop ? 'desktop'
        : d.active_on_discord_mobile ? 'mobile'
        : d.active_on_discord_web ? 'web'
        : 'somewhere quiet';
      empty.appendChild(el('div', 'dc-empty-sub', `online on ${where} · pull up a terminal in workspace 4`));
      const since = discordCreatedAt(u.id);
      if (since) empty.appendChild(el('div', 'dc-empty-sub', `on discord since ${since}`));
      dcBody.appendChild(empty);
    }

    const foot = el('div', 'dc-footnote');
    const left = el('span', null, `@${u.username || DISCORD_USERNAME} · ${(d.discord_status || 'offline')}`);
    let rightTxt = 'lurking';
    if (d.active_on_discord_desktop) rightTxt = 'on desktop';
    else if (d.active_on_discord_mobile) rightTxt = 'on mobile';
    else if (d.active_on_discord_web) rightTxt = 'on web';
    const right = el('span', null, rightTxt);
    foot.append(left, right);
    dcBody.appendChild(foot);
  }

  function applyPresence(d) {
    if (!d || !d.discord_user) return;
    state.presence = d;
    const u = d.discord_user;
    const status = STATUS_LABEL[d.discord_status] ? d.discord_status : 'offline';
    const statusLabel = STATUS_LABEL[status];

    const av128 = avatarUrl(u, 128);
    const av256 = avatarUrl(u, 256);
    [dcAvatar, linksAvatar].forEach((img) => {
      if (img && img.getAttribute('src') !== av128) img.src = av128;
    });
    if (lockAvatarEl) lockAvatarEl.src = av256;

    const display = u.display_name || u.global_name || u.username || 'Xryn';
    dcName.textContent = display;
    dcHandle.textContent = u.username || DISCORD_USERNAME;
    dcBadge.textContent = statusLabel;
    dcBadge.dataset.status = status;

    [dcRing, linksDot, lockStatusDot, wbStatusDot].forEach((n) => {
      if (n) n.dataset.status = status;
    });

    wbDiscordText.textContent = display;
    wbDiscordText.parentElement.title = `Discord — ${statusLabel} (@${u.username || DISCORD_USERNAME}) · click for links`;

    let sub = statusLabel;
    if (d.active_on_discord_desktop) sub += ' · desktop';
    else if (d.active_on_discord_mobile) sub += ' · mobile';
    else if (d.active_on_discord_web) sub += ' · web';
    if (d.listening_to_spotify && d.spotify && d.spotify.song) sub += ` · ♪ ${d.spotify.song}`;
    linksStatus.textContent = sub;

    renderDiscordBody(d);
  }

  const Lanyard = {
    ws: null,
    wsConnected: false,
    hbTimer: 0,
    restTimer: 0,
    reconnectTimer: 0,

    async fetchRest() {
      try {
        const res = await fetch(LANYARD_REST, { cache: 'no-store' });
        if (!res.ok) throw new Error(`http ${res.status}`);
        const json = await res.json();
        if (json && json.success && json.data) {
          applyPresence(json.data);
          if (!this.wsConnected) setLiveTag('lanyard · polling');
        }
      } catch (_) {
        if (!state.presence) {
          setLiveTag('lanyard unreachable', true);
          linksStatus.textContent = 'lanyard unreachable — try again shortly';
        }
      }
    },

    startPolling() {
      if (this.restTimer) return;
      this.fetchRest();
      this.restTimer = setInterval(() => this.fetchRest(), 15000);
    },

    stopPolling() {
      if (this.restTimer) {
        clearInterval(this.restTimer);
        this.restTimer = 0;
      }
    },

    connect() {
      clearTimeout(this.reconnectTimer);
      let ws;
      try {
        ws = new WebSocket(LANYARD_WS);
      } catch (_) {
        this.startPolling();
        return;
      }
      this.ws = ws;

      ws.onmessage = (ev) => {
        let msg;
        try { msg = JSON.parse(ev.data); } catch (_) { return; }
        if (!msg || typeof msg !== 'object') return;

        if (msg.op === 1) {
          // Hello — subscribe + heartbeat
          const interval = (msg.d && msg.d.heartbeat_interval) || 30000;
          try {
            ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: DISCORD_ID } }));
          } catch (_) {}
          clearInterval(this.hbTimer);
          this.hbTimer = setInterval(() => {
            if (ws.readyState === 1) {
              try { ws.send(JSON.stringify({ op: 3 })); } catch (_) {}
            }
          }, interval);
        } else if (msg.op === 0) {
          // Event: INIT_STATE / PRESENCE_UPDATE — d is the presence object
          const d = msg.d;
          if (d && d.discord_user) {
            this.wsConnected = true;
            this.stopPolling();
            applyPresence(d);
            setLiveTag('lanyard · live');
          }
        }
      };

      ws.onclose = () => {
        clearInterval(this.hbTimer);
        this.wsConnected = false;
        if (this.ws === ws) this.ws = null;
        if (!state.presence) setLiveTag('lanyard · offline', true);
        else setLiveTag('lanyard · polling');
        this.startPolling();
        this.reconnectTimer = setTimeout(() => this.connect(), 8000);
      };

      ws.onerror = () => { /* onclose follows */ };
    }
  };

  function initLanyard() {
    // paint the known identity right away, then pull live presence
    lockUserEl.textContent = DISCORD_USERNAME;
    Lanyard.fetchRest();
    Lanyard.connect();
  }

  /* ================================================================== projects */
  const PROJECTS = [
    {
      name: 'Vortex',
      kind: 'native Windows game launcher',
      color: '#cba6f7',
      stack: ['C++17', 'Win32', 'Direct2D', 'DirectWrite', 'MIT'],
      desc: 'Scans every drive for the games you already own and brings them into one library, regardless of which storefront installed them.',
      bullets: [
        'Discovery — Steam libraries on any drive, Epic manifests, GOG / EA / Ubisoft registry entries, Riot / Battle.net / Amazon folders, and plain Games folders',
        'Executable heuristics for loose folders — picks cs2.exe over vconsole2.exe, HITMAN3.exe over a mod tool',
        'Correct launches — steam://rungameid/… and Epic URIs when the store owns the game, CreateProcess otherwise',
        'A real library — cover-art grid, search, store filters, favourites, hidden games, manual entries, custom covers',
        'Honest Xbox detection — detected and flagged, never added to the library as a broken entry',
        'One executable — no Electron, no web runtime, no third-party libraries, no installer, no telemetry'
      ],
      url: 'https://github.com/vladimiryaroslav/Vortex'
    },
    {
      name: 'xryn.site',
      kind: 'personal site · this page',
      color: '#89b4fa',
      stack: ['TypeScript', 'React 18', 'Vite', 'Framer Motion', 'Hyprland'],
      desc: 'My home on the internet. A dark, quiet corner of the web with snow on it — projects, experiments with old hardware, and whatever I am building next.',
      bullets: [
        'This is the hyprland-edition rebuild: Arch Linux, Hyprland, Catppuccin Mocha, waybar, rofi',
        'Live Discord presence via Lanyard — WebSocket with REST fallback, Discord ID 485905924779671573',
        'Workspace switching, rofi launcher, wallpaper picker, interactive shell — zero build step, zero dependencies'
      ],
      url: 'https://github.com/vladimiryaroslav/xryn.site'
    },
    {
      name: 'Home Network Monitor',
      kind: 'LAN scanner + live dashboard',
      color: '#a6e3a1',
      stack: ['Python', 'React (prebundled)', 'zero dependencies'],
      desc: 'A lightweight tool that discovers every device on your local network and serves a live dashboard. A Python-only backend runs a best-effort /24 ping sweep, resolves hostnames and reads the ARP table every 30 seconds; the React SPA is prebundled and served straight from the same process.',
      bullets: [
        'Best-effort /24 ping sweep, hostname resolution, and ARP table reads every 30 seconds',
        'React SPA prebundled and served straight from the same process',
        'python server.py → localhost:8000'
      ],
      url: 'https://github.com/vladimiryaroslav/Home-Network-Monitor'
    },
    {
      name: 'WebShare',
      kind: 'local web host GUI',
      color: '#fab387',
      stack: ['Python', 'PyQt5'],
      desc: 'One-click local or LAN web server with a dark UI. Pick a file or folder, choose Localhost or Global Network, and it serves it and opens your browser — for previewing projects, testing on your phone, or quick LAN sharing.',
      bullets: [
        'Pick a file or folder, choose Localhost or Global Network',
        'Serves it and opens your browser instantly',
        'For previewing projects, testing on your phone, or quick LAN sharing'
      ],
      url: 'https://github.com/vladimiryaroslav/webshare-localhost-gui'
    }
  ];

  const EXTRAS = [
    { name: 'Vladimir', title: 'The original portfolio site — glassmorphism, particle hero, dark/light toggle', stack: 'React · Vite · Framer Motion', url: 'https://github.com/vladimiryaroslav/Vladimir' },
    { name: 'Kali Linux Cheat Sheet', title: 'Practical penetration-testing reference — recon, enumeration, packet inspection', stack: 'Docs', url: 'https://github.com/vladimiryaroslav/Kali-Linux-Cheat-Sheet' },
    { name: 'Home Network Guide', title: 'How to monitor, troubleshoot and secure a home network — beginner to home lab', stack: 'Docs', url: 'https://github.com/vladimiryaroslav/Home-Network-Guide' },
    { name: 'Python Ping Pong', title: 'Smooth 60 FPS pong in a single file', stack: 'Python · pygame', url: 'https://github.com/vladimiryaroslav/Python-Pingpong-Game' },
    { name: 'GameHub', title: 'Ad-free browser game hub in one HTML file', stack: 'HTML', url: 'https://github.com/vladimiryaroslav/GameHub' },
    { name: 'Christmas College Project', title: 'Festive product landing page for a Santa table-tennis set', stack: 'HTML · CSS · JS', url: 'https://github.com/vladimiryaroslav/Christmas-College-Project' },
    { name: 'Vencord Background', title: 'Custom background artwork for Vencord', stack: 'Image', url: 'https://github.com/vladimiryaroslav/Vencord-Background' }
  ];

  let selProject = 0;

  function renderProjectDetail() {
    const p = PROJECTS[selProject];
    projDetail.textContent = '';

    const top = el('div', 'pd-top');
    top.append(el('h2', null, p.name), el('span', 'pd-kind', p.kind));

    const stack = el('div', 'pd-stack');
    p.stack.forEach((s) => stack.appendChild(el('span', null, s)));

    const desc = el('p', 'pd-desc', p.desc);

    const list = el('ul', 'pd-list');
    p.bullets.forEach((b) => list.appendChild(el('li', null, b)));

    const actions = el('div', 'pd-actions');
    const link = el('a', 'pd-link', 'open on github ↗');
    link.href = p.url;
    link.target = '_blank';
    link.rel = 'noopener';
    actions.appendChild(link);

    const more = el('div', 'pd-more');
    more.appendChild(el('div', 'pd-more-title', 'more in the lab'));
    const moreList = el('div', 'pd-more-list');
    EXTRAS.forEach((x) => {
      const a = el('a', 'pd-more-item', x.name);
      a.href = x.url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.title = `${x.title} — ${x.stack}`;
      moreList.appendChild(a);
    });
    more.appendChild(moreList);

    projDetail.append(top, stack, desc, list, actions, more);
    projDetail.scrollTop = 0;
  }

  function renderProjects() {
    projList.textContent = '';
    PROJECTS.forEach((p, i) => {
      const btn = el('button', 'proj-item' + (i === selProject ? ' is-sel' : ''));
      btn.type = 'button';
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', i === selProject ? 'true' : 'false');
      btn.style.setProperty('--c', p.color);

      const top = el('span', 'proj-item-top');
      const dot = el('span', 'proj-dot');
      dot.style.setProperty('--c', p.color);
      top.append(dot, el('span', null, p.name));
      btn.append(top, el('span', 'proj-item-sub', p.kind));

      btn.addEventListener('click', () => {
        selProject = i;
        renderProjects();
      });
      projList.appendChild(btn);
    });
    renderProjectDetail();
  }

  /* ================================================================== terminal shell */
  const shellHistory = [];
  let historyIdx = 0;

  function shLine(parts, cls) {
    const line = el('div', 'sh-line' + (cls ? ' ' + cls : ''));
    if (Array.isArray(parts)) {
      parts.forEach((part) => {
        if (Array.isArray(part)) {
          const [text, c] = part;
          line.appendChild(c ? el('span', c, text) : document.createTextNode(text));
        } else {
          line.appendChild(document.createTextNode(String(part)));
        }
      });
    } else {
      line.textContent = String(parts);
    }
    shellOut.appendChild(line);
    shellOut.scrollTop = shellOut.scrollHeight;
    return line;
  }

  function shBlank() {
    const line = el('div', 'sh-line', '\u00a0');
    shellOut.appendChild(line);
    shellOut.scrollTop = shellOut.scrollHeight;
  }

  function echoShellPrompt(cmd) {
    shLine([
      ['ub57', 'sh-ok'], ['@', 'sh-mut'], ['arch', 'sh-ok'], [' ~ ', 'sh-mut'],
      ['❯ ', 'sh-blue'], [cmd, 'sh-accent']
    ]);
  }

  function shInfoRow(key, value, keyCls) {
    shLine([['  ' + key.padEnd(10), keyCls || 'sh-key'], [value, 'sh-mut']]);
  }

  function currentStatusForShell() {
    if (!state.presence) return null;
    const d = state.presence;
    const u = d.discord_user || {};
    const label = STATUS_LABEL[d.discord_status] || 'Offline';
    let out = `${u.display_name || u.global_name || 'Xryn'} (@${u.username || DISCORD_USERNAME}) — ${label}`;
    if (d.listening_to_spotify && d.spotify && d.spotify.song) {
      out += ` · listening to ${d.spotify.song}${d.spotify.artist ? ' — ' + d.spotify.artist : ''}`;
    }
    if (Array.isArray(d.activities)) {
      const acts = d.activities.filter((a) => a && a.type !== 4 && a.name !== 'Spotify');
      if (acts.length) out += ` · ${acts.map((a) => `${activityKind(a.type)} ${a.name}`).join(', ')}`;
    }
    if (!d.listening_to_spotify && (!d.activities || !d.activities.length)) out += ' · no activity';
    return out;
  }

  const COMMANDS = {
    help() {
      shLine([['available commands', 'sh-accent']]);
      const rows = [
        ['neofetch', 'system info'],
        ['whoami', 'who is behind the handle'],
        ['ls / cat <file>', 'poke around ~'],
        ['projects', "what I've shipped"],
        ['socials', 'everywhere else I exist'],
        ['discord', 'live presence (via lanyard)'],
        ['open <1-4>', 'jump to a workspace'],
        ['wallpaper <name>', 'dusk | night | mocha | arch'],
        ['rofi', 'app launcher'],
        ['lock / exit', 'lock the screen'],
        ['uptime, date, echo, pwd, uname, clear', 'the usual']
      ];
      rows.forEach(([cmd, desc]) => shLine([['  ' + cmd.padEnd(42), 'sh-blue'], [desc, 'sh-mut']]));
      shLine([['  sudo <anything>', 'sh-dim'], ['', 'sh-mut'], ['  nice try', 'sh-dim']]);
    },

    neofetch() {
      const art = [
        "       /\\       ",
        "      /  \\      ",
        "     /\\   \\     ",
        "    /      \\    ",
        "   /   ,,   \\   ",
        "  /   |  |   \\  ",
        " /___/    \\___\\ ",
        "                 "
      ];
      const rows = [
        ['OS', 'Arch Linux x86_64'],
        ['WM', 'Hyprland (Wayland)'],
        ['Shell', 'zsh 5.9'],
        ['Theme', 'Catppuccin Mocha'],
        ['Terminal', 'kitty 0.42'],
        ['Uptime', fmtUptimeLong(Date.now() - startTime)],
        ['CPU', ffCpuEl.textContent],
        ['Memory', ffMemEl.textContent],
        ['Display', ffDisplayEl.textContent],
        ['Discord', currentStatusForShell() || 'lanyard is still connecting…']
      ];
      art.forEach((line, i) => {
        const parts = [[line, 'sh-blue']];
        if (i === 0) {
          parts.push(['  ub57', 'sh-ok'], ['@', 'sh-mut'], ['arch', 'sh-ok']);
        } else if (i >= 1 && rows[i - 1]) {
          parts.push([`  ${rows[i - 1][0].padEnd(9)}`, 'sh-key'], [rows[i - 1][1], 'sh-mut']);
        }
        shLine(parts);
      });
    },

    whoami() {
      const u = state.presence && state.presence.discord_user;
      const display = (u && (u.display_name || u.global_name)) || 'Xryn';
      shLine([[`${display} (@${DISCORD_USERNAME})`, 'sh-ok']]);
      shLine('Vladimir Yaroslav — developer & digital creator.');
      shLine('Co-Owner · Head of Development · Head of AI Technologies and Systems @ SOAX Labs.');
      shLine([['https://github.com/soax-labs', 'sh-link']]);
    },

    ls(args) {
      if (args[0] === 'projects') {
        PROJECTS.forEach((p) => shLine([['  ' + p.name.padEnd(24), 'sh-blue'], [p.kind, 'sh-mut']]));
        return;
      }
      if (args[0] === 'links') {
        shLine([['  Discord   ', 'sh-mut'], ['ub57', 'sh-ok']]);
        shLine([['  GitHub    ', 'sh-mut'], ['github.com/vladimiryaroslav', 'sh-blue']]);
        shLine([['  SOAX Labs ', 'sh-mut'], ['github.com/soax-labs', 'sh-blue']]);
        return;
      }
      shLine([['about.md', 'sh-blue'], ['   ', ''], ['projects/', 'sh-mauve'], ['   ', ''], ['links/', 'sh-mauve'], ['   ', ''], ['dotfiles/', 'sh-mauve'], ['   ', ''], ['wallpaper.svg', 'sh-teal'], ['   ', ''], ['.zshrc', 'sh-dim']]);
    },

    cat(args) {
      const f = (args[0] || '').toLowerCase();
      if (f === 'about.md' || f === 'about' || f === 'readme.md' || f === 'readme') {
        shLine([['# Vladimir Yaroslav ', 'sh-key'], ['— developer & digital creator', 'sh-dim']]);
        shBlank();
        shLine('Co-Owner · Head of Development · Head of AI Technologies and Systems @ SOAX Labs');
        shBlank();
        shLine("I build tools that sit close to the metal — native C++17, Python, and web front ends in");
        shLine('TypeScript & React. No Electron shells, no telemetry, and no dependencies that do not earn their place.');
        return;
      }
      if (f === 'projects') { COMMANDS.ls(['projects']); return; }
      if (f === '.zshrc') {
        shLine([["export EDITOR=nvim", 'sh-teal']]);
        shLine([["alias ll='eza -la --icons'", 'sh-teal']]);
        shLine([["fastfetch", 'sh-teal']]);
        return;
      }
      if (!f) { shLine([['usage: cat <file>', 'sh-err']]); return; }
      shLine([[`cat: ${args[0]}: No such file or directory`, 'sh-err']]);
    },

    projects() {
      PROJECTS.forEach((p, i) => {
        shLine([[`  ${i + 1}. `, 'sh-dim'], [p.name, 'sh-blue'], [` — ${p.kind}`, 'sh-mut']]);
        shLine([['     ', ''], [p.url, 'sh-link']]);
      });
      shLine([['  more in the lab: ', 'sh-dim'], [EXTRAS.map((x) => x.name).join(' · '), 'sh-mut']]);
    },

    socials() {
      const rows = [
        ['discord', `ub57 (${DISCORD_ID})`],
        ['github', 'https://github.com/vladimiryaroslav'],
        ['soax labs', 'https://github.com/soax-labs'],
        ['website', 'https://xryn.site']
      ];
      rows.forEach(([k, v]) => shLine([['  ' + k.padEnd(11), 'sh-mut'], [v, 'sh-blue']]));
    },
    links() { COMMANDS.socials(); },

    discord() {
      if (!state.presence) {
        shLine([['lanyard has not answered yet — try again in a sec.', 'sh-warn']]);
        return;
      }
      shLine([['  ' + currentStatusForShell(), 'sh-mut']]);
      shLine([['  https://discord.com/users/' + DISCORD_ID, 'sh-blue']]);
    },

    uptime() {
      shLine([`${fmtUptimeLong(Date.now() - startTime)} · 1 user · load average: 0.14, 0.09, 0.07`]);
    },

    date() { shLine(new Date().toString()); },

    echo(args) { shLine(args.join(' ')); },

    pwd() { shLine('/home/ub57'); },

    uname(args) {
      if (args[0] === '-a') shLine('Linux arch 6.16.8-arch3-1 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux');
      else shLine('Linux');
    },

    clear() { shellOut.textContent = ''; },

    sudo(args) {
      const who = args[0] || 'ub57';
      shLine([[`${who} is not in the sudoers file. This incident will be reported.`, 'sh-err']]);
    },

    rm() {
      shLine([['rm: what are we deleting, exactly? this desktop is load-bearing.', 'sh-warn']]);
    },

    open(args) {
      const map = { '1': 1, '2': 2, '3': 3, '4': 4, profile: 1, projects: 2, links: 3, terminal: 4, term: 4, shell: 4 };
      const n = map[(args[0] || '').toLowerCase()];
      if (!n) { shLine([['usage: open <1-4 | profile | projects | links | terminal>', 'sh-err']]); return; }
      shLine([[`opening workspace ${n}…`, 'sh-dim']]);
      setWorkspace(n);
    },

    wallpaper(args) {
      const name = (args[0] || '').toLowerCase();
      if (!name) {
        shLine([['wallpapers: ', 'sh-mut'], [Object.keys(WALLPAPERS).join(' · '), 'sh-blue'], [`   (current: ${currentWallpaper})`, 'sh-dim']]);
        return;
      }
      if (!WALLPAPERS[name]) {
        shLine([[`wallpaper: unknown '${args[0]}' — try dusk, night, mocha, arch`, 'sh-err']]);
        return;
      }
      setWallpaper(name);
      shLine([[`wallpaper → ${WALLPAPERS[name].label.toLowerCase()}`, 'sh-ok']]);
    },

    hyprctl(args) {
      if ((args[0] || '') === 'version') {
        shLine('Hyprland 0.51.1 — built from source, running on Wayland (well, a browser tab)');
        shLine('config: catppuccin-mocha, rounding 10, gaps_out 20, blur enabled');
        return;
      }
      shLine([['usage: hyprctl version', 'sh-mut']]);
      shLine([['try: open 1-4  ·  rofi  ·  wallpaper night  ·  lock', 'sh-dim']]);
    },

    rofi() { closeRofi(); openRofi('apps'); },

    lock() { lockScreen(() => { shLine([['screen locked.', 'sh-dim']]); }); },
    exit() { COMMANDS.lock(); },
    logout() { COMMANDS.lock(); }
  };

  function runShellCommand(raw) {
    const line = raw.trim();
    if (!line) return;
    const parts = line.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);
    const fn = COMMANDS[cmd];
    if (fn) {
      try { fn(args); } catch (err) {
        shLine([[`zsh: error: ${err && err.message ? err.message : 'something broke'}`, 'sh-err']]);
      }
    } else {
      shLine([[`zsh: command not found: ${parts[0]}`, 'sh-err']]);
      shLine([["type 'help' to see what lives here.", 'sh-dim']]);
    }
  }

  function initShell() {
    const d = new Date();
    const login = `${DAY_LONG[d.getDay()].slice(0, 3)} ${MON_SHORT[d.getMonth()]} ${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
    shLine([['Arch Linux x86_64 · kernel 6.16.8-arch3-1 · Hyprland (Wayland)', 'sh-blue']]);
    shLine([['Last login: ', 'sh-dim'], [login, 'sh-mut'], [' on tty1', 'sh-dim']]);
    shLine([["type 'help' to see what this shell can do.", 'sh-mut']]);
    shBlank();

    shellForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = shellInput.value;
      echoShellPrompt(raw);
      if (raw.trim()) {
        if (shellHistory[shellHistory.length - 1] !== raw.trim()) shellHistory.push(raw.trim());
        historyIdx = shellHistory.length;
        runShellCommand(raw);
      }
      shellInput.value = '';
      shellOut.scrollTop = shellOut.scrollHeight;
    });

    shellInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') {
        if (!shellHistory.length) return;
        e.preventDefault();
        historyIdx = Math.max(0, historyIdx - 1);
        shellInput.value = shellHistory[historyIdx] || '';
        requestAnimationFrame(() => shellInput.setSelectionRange(shellInput.value.length, shellInput.value.length));
      } else if (e.key === 'ArrowDown') {
        if (!shellHistory.length) return;
        e.preventDefault();
        historyIdx = Math.min(shellHistory.length, historyIdx + 1);
        shellInput.value = shellHistory[historyIdx] || '';
        requestAnimationFrame(() => shellInput.setSelectionRange(shellInput.value.length, shellInput.value.length));
      } else if (e.key === 'Tab') {
        e.preventDefault();
        const val = shellInput.value.trim().toLowerCase();
        if (!val || val.includes(' ')) return;
        const matches = Object.keys(COMMANDS).filter((c) => c.startsWith(val));
        if (matches.length === 1) shellInput.value = matches[0] + ' ';
        else if (matches.length > 1) shLine([[matches.join('   '), 'sh-mut']]);
      } else if (e.key === 'l' && e.ctrlKey) {
        e.preventDefault();
        shellOut.textContent = '';
      }
    });
  }

  /* ================================================================== workspaces + windows */
  const focusedByWs = new Map();
  let hintHidden = false;

  function wsSection(n) { return $(`.workspace[data-ws="${n}"]`); }

  function hideHint() {
    if (hintHidden) return;
    hintHidden = true;
    if (desktopHint) desktopHint.classList.add('is-hidden');
  }

  function focusWindow(win) {
    if (!win) return;
    const wsNum = Number((win.closest('.workspace') || {}).dataset && win.closest('.workspace').dataset.ws) || state.ws;
    focusedByWs.set(wsNum, win);
    $$('.win.is-focused').forEach((w) => w.classList.remove('is-focused'));
    win.classList.add('is-focused');
  }

  function setWorkspace(n) {
    n = Number(n);
    if (!Number.isFinite(n)) return;
    n = clamp(Math.round(n), 1, 4);
    if (n === state.ws) { syncRofiIfNeeded(); return; }
    workspacesEl.dataset.dir = n > state.ws ? '1' : '-1';
    state.ws = n;
    $$('.workspace').forEach((s) => s.classList.toggle('is-active', Number(s.dataset.ws) === n));
    $$('.wb-ws-btn').forEach((b) => {
      const on = Number(b.dataset.ws) === n;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    const sec = wsSection(n);
    if (sec) {
      const target = focusedByWs.get(n) || sec.querySelector('.win');
      focusWindow(target);
    }
    hideHint();
    if (n === 4 && state.unlocked) {
      setTimeout(() => {
        if (state.unlocked && state.ws === 4 && rofiLayer.hidden) {
          try { shellInput.focus({ preventScroll: true }); } catch (_) { shellInput.focus(); }
        }
      }, 360);
    }
    syncRofiIfNeeded();
  }
  function syncRofiIfNeeded() {}

  function initWorkspaces() {
    $$('.wb-ws-btn').forEach((b) => {
      b.addEventListener('click', () => setWorkspace(Number(b.dataset.ws)));
    });
    // window focus clicks
    document.addEventListener('pointerdown', (e) => {
      const win = e.target.closest ? e.target.closest('.win') : null;
      if (!win) return;
      focusWindow(win);
      if (win.classList.contains('win-shell') && state.unlocked && rofiLayer.hidden) {
        try { shellInput.focus({ preventScroll: true }); } catch (_) {}
      }
    });
  }

  /* ================================================================== rofi */
  const ROFI = { mode: 'apps', all: [], filtered: [], sel: 0 };

  function rofiApps() {
    return [
      { label: 'Terminal', sub: 'workspace 4 · zsh', icon: 'terminal', bg: 'rgba(166,227,161,0.16)', fg: '#a6e3a1', run: () => setWorkspace(4) },
      { label: 'Profile', sub: 'workspace 1 · fastfetch', icon: 'home', bg: 'rgba(180,190,254,0.16)', fg: '#b4befe', run: () => setWorkspace(1) },
      { label: 'Projects', sub: 'workspace 2 · yazi', icon: 'folder', bg: 'rgba(203,166,247,0.16)', fg: '#cba6f7', run: () => setWorkspace(2) },
      { label: 'Links', sub: 'workspace 3 · ub57', icon: 'link', bg: 'rgba(250,179,135,0.16)', fg: '#fab387', run: () => setWorkspace(3) },
      { label: 'Wallpapers', sub: 'hyprpaper', icon: 'image', bg: 'rgba(137,220,235,0.16)', fg: '#89dceb', mode: 'wallpapers' },
      { label: 'Discord', sub: 'discord.com/users/4859…', icon: 'discord', bg: 'rgba(137,180,250,0.18)', fg: '#89b4fa', run: () => window.open(`https://discord.com/users/${DISCORD_ID}`, '_blank', 'noopener') },
      { label: 'GitHub', sub: 'vladimiryaroslav', icon: 'github', bg: 'rgba(203,166,247,0.16)', fg: '#cba6f7', run: () => window.open('https://github.com/vladimiryaroslav', '_blank', 'noopener') },
      { label: 'SOAX Labs', sub: 'github.com/soax-labs', icon: 'soax', bg: 'rgba(166,227,161,0.16)', fg: '#a6e3a1', run: () => window.open('https://github.com/soax-labs', '_blank', 'noopener') },
      { label: 'Reload desktop', sub: 'hyprctl reload', icon: 'refresh', bg: 'rgba(249,226,175,0.16)', fg: '#f9e2af', run: () => location.reload() },
      { label: 'Lock', sub: 'hyprlock', icon: 'lock', bg: 'rgba(245,194,231,0.16)', fg: '#f5c2e7', run: () => lockScreen() },
      { label: 'Power', sub: 'logout menu', icon: 'power', bg: 'rgba(243,139,168,0.16)', fg: '#f38ba8', mode: 'power' }
    ];
  }

  function rofiWalls() {
    return Object.keys(WALLPAPERS).map((key) => {
      const w = WALLPAPERS[key];
      return {
        label: w.label,
        sub: key === currentWallpaper ? 'active' : 'set wallpaper',
        swatch: w.swatch,
        keepOpen: true,
        run: () => {
          setWallpaper(key);
          toast(`wallpaper → ${w.label.toLowerCase()}`);
          ROFI.all = rofiWalls();
          renderRofiList();
        }
      };
    });
  }

  function rofiPower() {
    return [
      { label: 'Lock', sub: 'hyprlock', icon: 'lock', bg: 'rgba(245,194,231,0.16)', fg: '#f5c2e7', run: () => lockScreen() },
      { label: 'Reboot', sub: 'systemctl reboot', icon: 'refresh', bg: 'rgba(249,226,175,0.16)', fg: '#f9e2af', run: () => location.reload() },
      { label: 'Shutdown', sub: 'poweroff', icon: 'power', bg: 'rgba(243,139,168,0.16)', fg: '#f38ba8', run: () => powerOff() }
    ];
  }

  function rofiModeItems(mode) {
    if (mode === 'wallpapers') return rofiWalls();
    if (mode === 'power') return rofiPower();
    return rofiApps();
  }

  function filterRofi() {
    const q = rofiInput.value.trim().toLowerCase();
    ROFI.filtered = q
      ? ROFI.all.filter((it) => `${it.label} ${it.sub || ''} ${it.key || ''}`.toLowerCase().includes(q))
      : ROFI.all.slice();
    ROFI.sel = clamp(ROFI.sel, 0, Math.max(0, ROFI.filtered.length - 1));
  }

  function renderRofiList() {
    filterRofi();
    rofiList.textContent = '';
    if (!ROFI.filtered.length) {
      rofiList.appendChild(el('div', 'rofi-empty', 'nothing matches — try "term", "wall", "lock"…'));
      return;
    }
    ROFI.filtered.forEach((it, i) => {
      const row = el('button', 'rofi-row' + (i === ROFI.sel ? ' is-sel' : ''));
      row.type = 'button';
      row.setAttribute('role', 'option');
      row.setAttribute('aria-selected', i === ROFI.sel ? 'true' : 'false');

      if (it.swatch) {
        const sw = el('span', 'rofi-swatch');
        sw.style.setProperty('--sw', it.swatch);
        row.appendChild(sw);
      } else {
        const ico = el('span', 'rofi-ico');
        ico.style.setProperty('--bg', it.bg || 'rgba(205,214,244,0.1)');
        ico.style.setProperty('--fg', it.fg || '#cdd6f4');
        ico.innerHTML = ICONS[it.icon] || ICONS.terminal; // trusted static icon strings
        row.appendChild(ico);
      }

      row.appendChild(el('span', 'rofi-label', it.label));
      if (it.sub) row.appendChild(el('span', 'rofi-sub', it.sub));

      row.addEventListener('click', () => chooseRofi(i));
      row.addEventListener('mouseenter', () => {
        ROFI.sel = i;
        syncRofiSel();
      });
      rofiList.appendChild(row);
    });
    syncRofiSel();
  }

  function syncRofiSel() {
    const rows = $$('.rofi-row', rofiList);
    rows.forEach((r, i) => {
      const on = i === ROFI.sel;
      r.classList.toggle('is-sel', on);
      r.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    const cur = rows[ROFI.sel];
    if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest' });
  }

  function moveRofiSel(delta) {
    if (!ROFI.filtered.length) return;
    ROFI.sel = (ROFI.sel + delta + ROFI.filtered.length) % ROFI.filtered.length;
    syncRofiSel();
  }

  function chooseRofi(i) {
    const it = ROFI.filtered[i];
    if (!it) return;
    if (it.mode) { openRofi(it.mode); return; }
    if (it.keepOpen) {
      it.run();
      return;
    }
    closeRofi();
    if (typeof it.run === 'function') it.run();
  }

  function openRofi(mode = 'apps') {
    if (!state.unlocked) return;
    ROFI.mode = mode;
    ROFI.all = rofiModeItems(mode);
    ROFI.sel = 0;
    rofiInput.value = '';
    rofiPrompt.textContent = { apps: 'Apps', wallpapers: 'Walls', power: 'Power' }[mode] || 'Apps';
    rofiLayer.hidden = false;
    state.rofiOpen = true;
    renderRofiList();
    requestAnimationFrame(() => {
      try { rofiInput.focus({ preventScroll: true }); } catch (_) { rofiInput.focus(); }
    });
  }

  function closeRofi() {
    if (rofiLayer.hidden) return;
    rofiLayer.hidden = true;
    state.rofiOpen = false;
    rofiInput.blur();
  }

  function initRofi() {
    $('#archBtn').addEventListener('click', () => openRofi('apps'));
    $('#powerBtn').addEventListener('click', () => openRofi('power'));
    rofiInput.addEventListener('input', () => {
      ROFI.sel = 0;
      renderRofiList();
    });
    rofiInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); moveRofiSel(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); moveRofiSel(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); chooseRofi(ROFI.sel); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeRofi(); }
    });
    rofiLayer.addEventListener('pointerdown', (e) => {
      if (e.target === rofiLayer) closeRofi();
    });
  }

  /* ================================================================== power */
  function powerOff() {
    closeRofi();
    screenOff.hidden = false;
    desktopEl.inert = true;
    try { screenOnBtn.focus({ preventScroll: true }); } catch (_) { screenOnBtn.focus(); }
  }

  /* ================================================================== lock / unlock */
  let hintTimer = 0;

  function unlockScreen() {
    if (state.unlocked) return;
    state.unlocked = true;
    bodyEl.classList.remove('is-locked');
    bodyEl.classList.add('is-unlocked');
    lockscreenEl.inert = true;
    lockscreenEl.setAttribute('aria-hidden', 'true');
    desktopEl.inert = false;
    desktopEl.removeAttribute('inert');
    desktopEl.removeAttribute('aria-hidden');
    lockInput.blur();
    hintHidden = false;
    desktopHint.classList.remove('is-hidden');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(hideHint, 8000);
    // refresh live-ish fields
    tickStats();
    if (state.ws === 4) {
      setTimeout(() => { if (state.unlocked && state.ws === 4) shellInput.focus({ preventScroll: true }); }, 300);
    }
  }

  function lockScreen(after) {
    closeRofi();
    state.unlocked = false;
    desktopEl.inert = true;
    desktopEl.setAttribute('aria-hidden', 'true');
    lockscreenEl.inert = false;
    lockscreenEl.removeAttribute('aria-hidden');
    bodyEl.classList.remove('is-unlocked');
    bodyEl.classList.add('is-locked');
    lockInput.value = '';
    if (typeof after === 'function') after();
    setTimeout(() => {
      try { lockInput.focus({ preventScroll: true }); } catch (_) { lockInput.focus(); }
    }, 80);
  }

  function initLock() {
    lockForm.addEventListener('submit', (e) => {
      e.preventDefault();
      unlockScreen();
    });
    // on first load, focus the password box (any password works)
    setTimeout(() => {
      if (!state.unlocked) {
        try { lockInput.focus({ preventScroll: true }); } catch (_) { lockInput.focus(); }
      }
    }, 120);

    screenOnBtn.addEventListener('click', () => {
      screenOff.hidden = true;
      location.reload();
    });
  }

  /* ================================================================== global events */
  function initEvents() {
    initWorkspaces();
    initRofi();
    initLock();
    initShell();
    renderProjects();

    /* links workspace */
    const copyBtn = $('#copyDiscord');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const ok = await copyText(DISCORD_USERNAME);
        toast(ok ? `copied "${DISCORD_USERNAME}" to clipboard` : `discord username: ${DISCORD_USERNAME}`, 1800);
      });
    }
    $$('.link-action[data-goto]').forEach((btn) => {
      btn.addEventListener('click', () => setWorkspace(Number(btn.dataset.goto)));
    });
    const wbDiscordBtn = $('#wbDiscord');
    if (wbDiscordBtn) wbDiscordBtn.addEventListener('click', () => setWorkspace(3));

    /* volume — decorative toggle */
    if (wbVolBtn) {
      wbVolBtn.addEventListener('click', () => {
        state.muted = !state.muted;
        wbVolBtn.classList.toggle('is-muted', state.muted);
        wbVolText.textContent = state.muted ? '0%' : `${state.volume}%`;
        toast(state.muted ? 'audio muted' : `audio ${state.volume}%`, 1200);
      });
    }
    // title reflects mute state for clarity
    if (wbVolBtn) wbVolBtn.title = 'Audio — decorative';

    /* keyboard shortcuts */
    document.addEventListener('keydown', (e) => {
      if (!state.unlocked) return;
      if (!rofiLayer.hidden) {
        if (e.key === 'Escape') { e.preventDefault(); closeRofi(); }
        return;
      }
      const inField = isEditable(e.target);
      const mod = e.metaKey || e.altKey;

      if ((mod && e.code === 'Space') || (!inField && e.key === '/')) {
        if (mod) e.preventDefault();
        openRofi('apps');
        return;
      }
      if (mod && /^Digit[1-4]$/.test(e.code)) {
        e.preventDefault();
        setWorkspace(Number(e.code.slice(-1)));
        return;
      }
      if (!inField && /^[1-4]$/.test(e.key)) {
        setWorkspace(Number(e.key));
        return;
      }
      if ((mod && e.code === 'KeyR') || (!inField && (e.key === 'w' || e.key === 'W'))) {
        e.preventDefault();
        openRofi('wallpapers');
        return;
      }
      if (mod && e.code === 'KeyL') {
        e.preventDefault();
        lockScreen();
        return;
      }
      if (mod && e.code === 'KeyP') {
        e.preventDefault();
        openRofi('power');
        return;
      }
      if (!inField && state.ws === 2 && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
        e.preventDefault();
        const delta = e.key === 'ArrowDown' ? 1 : -1;
        selProject = (selProject + delta + PROJECTS.length) % PROJECTS.length;
        renderProjects();
        const rows = $$('.proj-item', projList);
        if (rows[selProject]) rows[selProject].scrollIntoView({ block: 'nearest' });
        return;
      }
    });

    /* keep spotify progress ticking */
    setInterval(updateSpotifyProgress, 1000);
  }

  /* ================================================================== boot */
  initWallpaper();
  tickClock();
  setInterval(tickClock, 1000);
  initSystemStats();
  setInterval(tickStats, 1000);
  initVisits();
  initEvents();
  initLanyard();

  /* expose a tiny debug surface for verification */
  window.__xryn = {
    setWorkspace,
    setWallpaper,
    openRofi,
    closeRofi,
    lockScreen,
    unlockScreen,
    applyPresence,
    get state() { return state; },
    get presence() { return state.presence; }
  };

})();
