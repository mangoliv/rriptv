(function () {
  try {
    if (!document.getElementById('bdtvliveDisplayFont')) {
      const l = document.createElement('link');
      l.id = 'bdtvliveDisplayFont';
      l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Outfit:wght@700;800;900&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap';
      document.head.appendChild(l);
    }
  } catch (e) {}
})();

(function () {
  try {
    if (window.top !== window.self) {
      document.documentElement.innerHTML = '';
      location.replace('about:blank');
      return;
    }
  } catch (e) {
    location.replace('about:blank');
    return;
  }
  document.addEventListener('contextmenu', e => { e.preventDefault(); return false; }, true);
  document.addEventListener('copy', e => e.preventDefault(), true);
  document.addEventListener('keydown', e => {
    const k = e.key.toUpperCase();
    if (
      e.key === 'F12' ||
      e.keyCode === 123 ||
      (e.ctrlKey && ['U', 'S', 'P', 'A', 'C'].includes(k)) ||
      (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(k))
    ) {
      e.preventDefault();
      document.documentElement.innerHTML = '';
      location.replace('about:blank');
    }
  }, true);
})();

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  window._deferredPrompt = e;
});

document.getElementById('app').innerHTML = `
<style>
:root {
  --bg-main: #090C10;
  --bg-elev: #11161F;
  --bg-card: #141A24;
  --bg-card-2: #1A2230;
  --bg-pill: #19212E;
  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-strong: rgba(255, 255, 255, 0.16);
  --text-primary: #F3F6FA;
  --text-secondary: #9AA6B8;
  --text-muted: #6E7A8C;
  --accent: #07FFEE;
  --accent-ink: #061214;
  --accent-soft: rgba(7, 255, 238, 0.14);
  --live: #FF3B30;
  --live-soft: rgba(255, 59, 48, 0.16);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  user-select: none;
  -webkit-user-select: none;
}

html, body {
  height: 100%;
  width: 100%;
  background: var(--bg-main);
  color: var(--text-primary);
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  overflow-x: hidden;
}

body {
  display: flex;
  flex-direction: column;
}

#app {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}

.sticky {
  flex-shrink: 0;
  z-index: 100;
}

/* REDESIGNED HEADER */
header {
  background: linear-gradient(180deg, rgba(16, 22, 32, 0.94), rgba(9, 12, 16, 0.90));
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  padding: 11px 14px;
  border-bottom: 1px solid var(--border-strong);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
}

.header-top {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  min-width: 0;
}

.brand-badge-ico {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: var(--accent-soft);
  border: 1px solid rgba(7, 255, 238, 0.32);
  color: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.brand-badge-ico svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.1;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.logo-text .name {
  font-family: 'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif;
  font-size: 22px;
  font-weight: 900;
  letter-spacing: 0.4px;
  line-height: 1.02;
  white-space: nowrap;
  color: #FFFFFF;
}

.logo-text .name i {
  font-style: normal;
  color: var(--accent);
  font-weight: 800;
}

.logo-text .tag {
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  font-size: 8.5px;
  letter-spacing: 2.2px;
  color: var(--text-secondary);
  font-weight: 700;
  margin-top: 2px;
  white-space: nowrap;
  text-transform: uppercase;
}

.top-actions {
  margin-left: auto;
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}

.icon-btn {
  width: 38px;
  height: 38px;
  border-radius: 11px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-elev);
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
  flex-shrink: 0;
  transition: transform 0.16s ease, background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.icon-btn:hover {
  border-color: rgba(7, 255, 238, 0.35);
  background: var(--bg-card-2);
  color: var(--accent);
}

.icon-btn:active {
  transform: scale(0.94);
}

.icon-btn svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.95;
  stroke-linecap: round;
  stroke-linejoin: round;
}

#notifBadge {
  position: absolute;
  top: -4px;
  right: -4px;
  background: var(--live);
  color: #fff;
  font-size: 9px;
  font-weight: 800;
  min-width: 17px;
  height: 17px;
  border-radius: 999px;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  border: 2px solid var(--bg-main);
}

/* SEARCH BAR */
#searchOverlay {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 6000;
  background: rgba(9, 12, 16, 0.96);
  backdrop-filter: blur(12px);
  height: 64px;
  padding: 10px 12px;
  align-items: center;
  gap: 8px;
  border-bottom: 1px solid var(--border-subtle);
}

#searchOverlay.open {
  display: flex;
}

#searchBack {
  width: 40px;
  height: 40px;
  min-width: 40px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-elev);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}

#searchBack svg {
  width: 19px;
  height: 19px;
  fill: none;
  stroke: #fff;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

#searchPill {
  flex: 1;
  position: relative;
  display: flex;
  align-items: center;
}

#search {
  width: 100%;
  padding: 11px 42px 11px 15px;
  border-radius: 14px;
  border: 1px solid var(--border-strong);
  background: var(--bg-elev);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  outline: none;
  user-select: text;
  -webkit-user-select: text;
}

#search:focus {
  border-color: var(--accent);
}

#search::placeholder {
  color: var(--text-muted);
  font-weight: 500;
}

#searchClear {
  width: 28px;
  height: 28px;
  min-width: 28px;
  border: 0;
  background: #26303E;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
}

#searchClear svg {
  width: 13px;
  height: 13px;
  fill: none;
  stroke: #fff;
  stroke-width: 2.4;
  stroke-linecap: round;
}

body.search-open .sticky { display: none !important; }
body.search-open #scrollArea { padding-top: 64px !important; padding-bottom: 84px; }
body.search-open #grid { padding-top: 4px !important; margin-top: 0 !important; }
body.search-open #featured { display: none !important; }
body.search-open #homeEmpty { display: none !important; }
body.search-open #bottomNav { display: flex !important; }
body.search-open #matchesSection { display: none !important; }
body.search-open #searchCountBar { padding: 6px 12px 2px !important; margin: 0 !important; }

/* MAIN LAYOUT & BANNERS */
.desktop-wrap {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}

#mainCol {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

#scrollArea {
  flex: 1;
  overflow-y: auto;
  padding-bottom: 88px;
  background: var(--bg-main);
}

#noticeBar {
  display: none;
  background: rgba(7, 255, 238, 0.08);
  color: var(--accent);
  border-bottom: 1px solid rgba(7, 255, 238, 0.22);
  font-size: 12px;
  font-weight: 700;
  padding: 8px 12px;
  text-align: center;
}

#heroBanner {
  display: none;
  margin: 10px 12px 2px;
  background: linear-gradient(135deg, #151E2B, #0E131B);
  border: 1px solid var(--border-strong);
  border-radius: 16px;
  padding: 15px;
  color: #fff;
}

#heroBanner.show { display: block; }
#heroBanner b { font-size: 16px; font-weight: 800; line-height: 1.3; display: block; }
#heroBanner span { font-size: 12px; font-weight: 500; display: block; margin-top: 4px; color: var(--text-secondary); }

#featured {
  display: none;
  margin: 10px 12px 4px;
  background: linear-gradient(135deg, rgba(7, 255, 238, 0.1), #11161F);
  border: 1px solid rgba(7, 255, 238, 0.3);
  border-radius: 16px;
  padding: 13px 15px;
  cursor: pointer;
  transition: transform 0.18s ease;
}

#featured:hover { transform: translateY(-1px); }
#featured b { font-size: 14.5px; color: #fff; font-weight: 800; display: block; margin-top: 3px; }

#adsBanner {
  display: none;
  margin: 10px 12px;
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
}

#adsBanner.show { display: block; }
#adsBanner img { width: 100%; display: block; max-height: 120px; object-fit: cover; }
#adsBanner small { display: block; text-align: center; font-size: 9px; letter-spacing: 2px; color: var(--text-muted); padding: 5px; background: #0D1116; }

/* LIVE vs UPCOMING TOGGLE BAR */
#matchesSection {
  display: none;
  padding: 10px 12px 8px;
}

.event-switch-bar {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  background: var(--bg-elev);
  border: 1px solid var(--border-subtle);
  border-radius: 15px;
  padding: 5px;
  margin-bottom: 12px;
}

.ev-tab-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 9px 12px;
  border-radius: 11px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-secondary);
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 800;
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}

.ev-tab-btn .ev-badge-num {
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 900;
  background: rgba(255, 255, 255, 0.08);
  color: var(--text-primary);
}

.ev-tab-btn.live-tab.active {
  background: var(--live-soft);
  border-color: rgba(255, 59, 48, 0.45);
  color: #FF8E88;
}

.ev-tab-btn.live-tab.active .ev-badge-num {
  background: var(--live);
  color: #FFFFFF;
}

.ev-tab-btn.upcoming-tab.active {
  background: var(--accent-soft);
  border-color: rgba(7, 255, 238, 0.45);
  color: var(--accent);
}

.ev-tab-btn.upcoming-tab.active .ev-badge-num {
  background: var(--accent);
  color: var(--accent-ink);
}

.matches-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  padding: 0 2px;
}

.sec-title-wrap {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.live-pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--live);
  box-shadow: 0 0 0 0 rgba(255, 59, 48, 0.7);
  animation: pulseDot 1.6s infinite;
}

@keyframes pulseDot {
  0% { box-shadow: 0 0 0 0 rgba(255, 59, 48, 0.7); }
  70% { box-shadow: 0 0 0 7px rgba(255, 59, 48, 0); }
  100% { box-shadow: 0 0 0 0 rgba(255, 59, 48, 0); }
}

.matches-head strong {
  font-size: 13px;
  letter-spacing: 0.7px;
  color: #E7ECF5;
  font-weight: 800;
  text-transform: uppercase;
}

.matches-count-pill {
  background: var(--bg-pill);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
}

.matches-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

.empty-block-msg {
  padding: 20px 14px;
  text-align: center;
  color: var(--text-secondary);
  font-size: 12.5px;
  font-weight: 600;
  background: var(--bg-card);
  border: 1px dashed var(--border-strong);
  border-radius: 15px;
}

.match-card {
  background: linear-gradient(160deg, var(--bg-card), #10151D);
  border: 1px solid var(--border-subtle);
  border-radius: 16px;
  padding: 12px 14px;
  cursor: pointer;
  overflow: hidden;
  min-width: 0;
  transition: transform 0.18s ease, border-color 0.2s ease, background 0.2s ease;
}

.match-card.is-live {
  border-color: rgba(255, 59, 48, 0.36);
}

.match-card:hover {
  transform: translateY(-2px);
  border-color: var(--border-strong);
  background: linear-gradient(160deg, var(--bg-card-2), #121822);
}

.match-card:active {
  transform: scale(0.99);
}

.match-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  min-width: 0;
}

.sport-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 700;
  max-width: 72%;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #CBD3E1;
}

.sport-badge .sp-sub {
  color: var(--text-muted);
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
}

.match-badge {
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  padding: 3px 9px;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  flex-shrink: 0;
  white-space: nowrap;
}

.match-badge.live { background: var(--live); color: #fff; }
.match-badge.upcoming { background: #1D2534; color: #C5D1E6; }
.match-badge.soon { background: #3A1D28; color: #FF8EA1; }
.match-badge.today { background: #2B2415; color: #FFD07B; }
.match-badge.tomorrow { background: #182336; color: #8AB4FF; }

.match-teams {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 10px;
  padding: 2px;
}

.match-team {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: center;
  text-align: center;
}

.match-team img, .team-fallback {
  width: 46px;
  height: 46px;
  object-fit: contain;
  border-radius: 999px;
  background: #1B2331;
  padding: 4px;
  border: 1px solid var(--border-subtle);
}

.team-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #232D3F;
  color: #fff;
  font-weight: 800;
  font-size: 13px;
}

.match-team b {
  font-size: 13.5px;
  line-height: 1.25;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: #F3F6FA;
  font-weight: 700;
}

.match-vs .vs-txt {
  font-size: 10px;
  font-weight: 900;
  letter-spacing: 0.8px;
  background: var(--bg-pill);
  color: var(--text-secondary);
  border: 1px solid var(--border-subtle);
  padding: 3px 8px;
  border-radius: 999px;
}

.match-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-top: 11px;
  padding-top: 9px;
  border-top: 1px solid var(--border-subtle);
  min-width: 0;
}

.match-time {
  font-size: 11px;
  color: var(--text-secondary);
  font-weight: 600;
  min-width: 0;
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  background: rgba(255, 255, 255, 0.03);
  padding: 5px 9px;
  border-radius: 9px;
}

.match-action {
  border: 0;
  border-radius: 999px;
  padding: 7px 14px;
  font-size: 11px;
  font-weight: 800;
  color: var(--accent-ink);
  background: var(--accent);
  cursor: pointer;
  flex-shrink: 0;
  white-space: nowrap;
  transition: transform 0.15s ease, opacity 0.15s ease;
}

.match-action:hover { transform: scale(1.03); }
.match-action:disabled { opacity: 0.38; cursor: not-allowed; transform: none; }

.match-countdown {
  color: #E7ECF5;
  font-size: 11.5px;
  font-weight: 800;
  text-align: right;
  white-space: nowrap;
  flex-shrink: 0;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
  padding: 4px 10px;
  border-radius: 9px;
  line-height: 1.25;
}

.match-countdown small {
  display: block;
  font-size: 8px;
  color: var(--text-muted);
  letter-spacing: 1px;
}

/* CHANNEL & CATEGORY GRID */
#grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  padding: 8px 12px;
}

.card {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 11px;
  min-height: 66px;
  padding: 8px 11px;
  position: relative;
  transition: transform 0.16s ease, background 0.2s ease, border-color 0.2s ease;
}

.card:hover {
  transform: translateY(-2px);
  background: var(--bg-card-2);
  border-color: var(--border-strong);
}

.card:active { transform: scale(0.97); }

.card img {
  width: 46px;
  height: 46px;
  min-width: 46px;
  object-fit: contain;
  background: #1A2230;
  border-radius: 10px;
  padding: 3px;
}

.card .c-txt { flex: 1; min-width: 0; display: flex; justify-content: flex-start; }

.card p {
  font-size: 13px;
  line-height: 1.25;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
  font-weight: 700;
  color: #EEF2F8;
}

body.view-list #grid { grid-template-columns: 1fr !important; gap: 8px; }
body.view-list .card { min-height: 66px; padding: 8px 13px; }
body.view-list .card img { width: 44px; height: 44px; min-width: 44px; }
body.view-list .card p { font-size: 14px; }

body.view-compact #grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 8px; }
body.view-compact .card { min-height: 78px; padding: 8px 7px; flex-direction: column; gap: 5px; text-align: center; }
body.view-compact .card img { width: 38px; height: 38px; min-width: 38px; }
body.view-compact .card .c-txt { justify-content: center; }
body.view-compact .card p { font-size: 11.5px; text-align: center; -webkit-line-clamp: 1; }

.fav-pop {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30px;
  pointer-events: none;
  z-index: 5;
  background: rgba(0, 0, 0, 0.45);
  border-radius: 14px;
}

.cat-box {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: 14px;
  min-height: 66px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 13px;
  cursor: pointer;
  transition: transform 0.16s ease, background 0.2s ease, border-color 0.2s ease;
}

.cat-box:hover {
  transform: translateY(-2px);
  background: var(--bg-card-2);
  border-color: var(--border-strong);
}

.cat-box:active { transform: scale(0.97); }

.cat-box .cat-name {
  font-size: 13.5px;
  line-height: 1.3;
  font-weight: 700;
  flex: 1;
  min-width: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: #EEF2F8;
}

.cat-box .cat-name.fav { color: #FFD54F; font-weight: 800; }

.cat-box .cat-count {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--text-secondary);
  background: var(--bg-pill);
  padding: 4px 9px;
  border-radius: 999px;
  flex-shrink: 0;
}

.cat-head {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2px 0 4px;
}

.cat-head b { font-size: 15px; font-weight: 800; color: #fff; }

.cat-head .back-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: 0;
  cursor: pointer;
  padding: 6px 12px 6px 8px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 12px;
  color: #fff;
  background: var(--bg-card-2);
  border: 1px solid var(--border-subtle);
}

/* TOAST & MISC */
#toast {
  position: fixed;
  left: 50%;
  bottom: 92px;
  transform: translateX(-50%) translateY(6px);
  background: #161E2B;
  border: 1px solid var(--border-strong);
  color: #fff;
  padding: 9px 16px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  z-index: 99999;
  opacity: 0;
  pointer-events: none;
  white-space: nowrap;
  max-width: 90vw;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

#toast.show {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

#homeEmpty { display: none; text-align: center; padding: 28px 16px; color: var(--text-secondary); }
#homeEmpty b { color: #fff; font-size: 14px; display: block; margin-bottom: 4px; }
#homeEmpty button { margin-top: 12px; padding: 9px 20px; border-radius: 999px; border: 1px solid var(--border-strong); background: var(--bg-elev); color: #fff; font-weight: 800; font-size: 12.5px; cursor: pointer; }

#loadMoreWrap { text-align: center; padding: 8px 12px 18px; display: none; }
#loadMoreBtn { width: 100%; max-width: 320px; padding: 11px 16px; border-radius: 13px; background: var(--bg-elev); color: var(--text-primary); font-size: 12px; font-weight: 700; border: 1px solid var(--border-strong); cursor: pointer; }

/* OVERLAYS */
#settingsOverlay, #aboutOverlay {
  display: none;
  position: fixed;
  inset: 0;
  background: var(--bg-main);
  z-index: 2000;
  flex-direction: column;
  overflow-y: auto;
}

#aboutOverlay { z-index: 3000; }
#settingsOverlay.open, #aboutOverlay.open { display: flex; }

.set-head, .about-head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  position: sticky;
  top: 0;
  background: rgba(9, 12, 16, 0.94);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-subtle);
  z-index: 2;
}

.set-back, .about-head button {
  width: 38px;
  height: 38px;
  min-width: 38px;
  border-radius: 12px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-elev);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.set-back svg, .about-head button svg {
  width: 17px;
  height: 17px;
  fill: none;
  stroke: #fff;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.set-head h2, .about-head h2 { font-size: 19px; font-weight: 800; color: #fff; }
.set-body { padding: 8px 12px 28px; display: flex; flex-direction: column; gap: 8px; }
.set-label { font-size: 10.5px; letter-spacing: 1.6px; color: var(--text-muted); font-weight: 800; padding: 12px 4px 2px; text-transform: uppercase; }

.set-row {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: 14px;
  padding: 13px 14px;
  cursor: pointer;
  transition: background 0.16s ease;
}

.set-row:hover { background: var(--bg-card-2); }

.set-row .ico {
  width: 34px;
  height: 34px;
  min-width: 34px;
  border-radius: 10px;
  background: var(--bg-pill);
  border: 1px solid var(--border-subtle);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
}

.set-row .ico svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
#adminPanelRow { display: flex !important; }
#adminPanelRow .ico { background: var(--accent-soft); border-color: rgba(7, 255, 238, 0.3); }
.set-row span { flex: 1; font-size: 14.5px; font-weight: 600; color: var(--text-primary); }
.set-row .arrow { color: var(--text-muted); font-size: 18px; flex: none; }

.toggle {
  width: 46px;
  height: 26px;
  border-radius: 999px;
  background: #1A212B;
  position: relative;
  flex-shrink: 0;
  cursor: pointer;
  border: 1px solid var(--border-strong);
  transition: background 0.2s ease, border-color 0.2s ease;
}

.toggle:after {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #7D899C;
  transition: transform 0.2s ease, background 0.2s ease;
}

.toggle.on { border-color: var(--accent); background: var(--accent); }
.toggle.on:after { transform: translateX(20px); background: var(--accent-ink); }

.set-expand { display: none; padding: 4px 2px; }
.set-expand.open { display: block; }
.set-input { width: 100%; padding: 11px 13px; border-radius: 12px; border: 1px solid var(--border-strong); background: var(--bg-elev); color: #fff; font-size: 13.5px; outline: none; margin: 4px 0; user-select: text; -webkit-user-select: text; }
.set-btn { width: 100%; padding: 11px; border: 0; border-radius: 12px; background: var(--accent); color: var(--accent-ink); font-weight: 800; font-size: 13.5px; cursor: pointer; margin-top: 4px; }

.pl-item { display: flex; align-items: center; gap: 6px; background: var(--bg-card); border: 1px solid var(--border-subtle); border-radius: 12px; padding: 10px 12px; margin-top: 6px; flex-wrap: wrap; }
.pl-item b { flex: 1; min-width: 0; font-size: 13.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #fff; }
.pl-item button { border: 0; padding: 6px 10px; border-radius: 999px; font-size: 11px; font-weight: 800; cursor: pointer; }
.pl-item .view { background: #F3F6FA; color: #090C10; }
.pl-item .edit { background: var(--bg-pill); color: var(--accent); border: 1px solid var(--border-subtle); }
.pl-item .del { background: #2A1417; color: #FF7370; border: 1px solid #4A2227; }
.edit-box { width: 100%; display: flex; flex-direction: column; gap: 6px; margin-top: 8px; }

.about-body { padding: 18px 18px 28px; text-align: center; display: flex; flex-direction: column; align-items: center; }
.about-logo { width: 92px; height: 92px; border-radius: 22px; background: var(--bg-card); display: flex; align-items: center; justify-content: center; border: 1px solid var(--border-strong); margin: 4px 0 14px; overflow: hidden; padding: 8px; }
.about-logo img { width: 100%; height: 100%; object-fit: contain; display: block; }
.about-body h1 { font-size: 25px; font-weight: 900; color: #fff; }
.about-body h1 span { color: var(--accent); }
.about-body .ver { color: var(--text-secondary); font-size: 13px; margin-top: 4px; font-weight: 600; }
.about-info { margin-top: 18px; width: 100%; max-width: 420px; background: var(--bg-card); border: 1px solid var(--border-subtle); border-radius: 16px; padding: 14px; }
.about-info b { font-size: 14.5px; display: block; line-height: 1.65; color: #fff; }
.about-info span { font-size: 13px; color: var(--text-secondary); display: block; line-height: 1.6; }
.about-thanks { margin-top: 18px; }
.about-thanks b { font-size: 14.5px; color: #fff; }
.about-thanks p { font-size: 13px; color: var(--text-secondary); line-height: 1.6; margin-top: 6px; }
.about-btn { width: 100%; max-width: 360px; padding: 12px 14px; border: 0; border-radius: 13px; background: var(--accent); color: var(--accent-ink); font-weight: 800; font-size: 13.5px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 10px; }
.about-copy { margin-top: 20px; color: var(--text-muted); font-size: 12px; }

/* POPUPS & MODALS */
#telePopup, #installPopup, #notifOverlay, #adminOverlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.78);
  backdrop-filter: blur(4px);
  z-index: 99999;
}

#telePopup.open, #installPopup.open, #notifOverlay.open { display: flex; align-items: center; justify-content: center; }
#installPopup.open, #notifOverlay.open { align-items: flex-end; }
#adminOverlay.open { display: flex; flex-direction: column; }

.tele-card { background: var(--bg-card); border: 1px solid var(--border-strong); border-radius: 20px; padding: 22px 18px; width: 100%; max-width: 340px; text-align: center; position: relative; margin: 20px; }
#telePopupCloseX { position: absolute; top: 12px; right: 12px; width: 30px; height: 30px; border-radius: 999px; border: 1px solid var(--border-subtle); background: var(--bg-elev); color: #fff; font-size: 13px; font-weight: 800; cursor: pointer; }
.tele-card .t-ico { width: 60px; height: 60px; margin: 0 auto 12px; border-radius: 18px; background: #229ED9; display: flex; align-items: center; justify-content: center; }
.tele-card .t-ico svg { width: 30px; height: 30px; fill: #fff; }
.tele-card b { font-size: 17px; display: block; color: #fff; }
.tele-card p { font-size: 12.5px; color: var(--text-secondary); margin: 6px 0 14px; line-height: 1.55; }
.tele-card .t-join { width: 100%; padding: 12px; border: 0; border-radius: 12px; background: var(--accent); color: var(--accent-ink); font-weight: 800; font-size: 13.5px; cursor: pointer; }
.tele-card .t-close { width: 100%; padding: 10px; border: 1px solid var(--border-subtle); border-radius: 12px; background: var(--bg-elev); color: var(--text-secondary); font-weight: 700; font-size: 12.5px; cursor: pointer; margin-top: 8px; }

.install-card { background: var(--bg-elev); border: 1px solid var(--border-strong); border-bottom: 0; border-radius: 24px 24px 0 0; padding: 10px 20px 22px; width: 100%; max-width: 420px; text-align: center; position: relative; }
.inst-handle { width: 40px; height: 4px; border-radius: 999px; background: #2C3645; margin: 0 auto 14px; }
#installPopupCloseX { position: absolute; top: 14px; right: 14px; width: 30px; height: 30px; border-radius: 999px; border: 1px solid var(--border-subtle); background: var(--bg-card); color: #fff; font-size: 13px; font-weight: 800; cursor: pointer; }
.inst-logo { width: 80px; height: 80px; margin: 4px auto 12px; border-radius: 20px; background: var(--bg-card); overflow: hidden; display: flex; align-items: center; justify-content: center; border: 1px solid var(--border-strong); padding: 8px; }
.inst-logo img { width: 100%; height: 100%; object-fit: contain; display: block; }
.inst-badge { display: inline-block; background: var(--accent-soft); color: var(--accent); border: 1px solid rgba(7, 255, 238, 0.3); font-size: 10px; font-weight: 800; letter-spacing: 1.1px; padding: 4px 10px; border-radius: 999px; margin-bottom: 8px; }
.install-card b { font-size: 19px; display: block; color: #fff; line-height: 1.25; }
.install-card p { font-size: 12.5px; color: var(--text-secondary); margin: 6px 0 14px; line-height: 1.55; }
.inst-features { display: flex; justify-content: center; gap: 7px; margin-bottom: 14px; flex-wrap: wrap; }
.inst-features span { background: var(--bg-card); border: 1px solid var(--border-subtle); color: var(--text-primary); font-size: 11px; font-weight: 700; padding: 6px 10px; border-radius: 999px; }
.inst-steps { display: flex; flex-direction: column; text-align: left; background: var(--bg-main); border: 1px solid var(--border-subtle); border-radius: 14px; padding: 4px 12px; margin-bottom: 14px; }
.inst-steps div { font-size: 13px; color: var(--text-primary); display: flex; align-items: center; gap: 10px; padding: 10px 0; border-bottom: 1px solid #161D26; }
.inst-steps div:last-child { border-bottom: 0; }
.inst-steps span { width: 24px; height: 24px; min-width: 24px; border-radius: 999px; background: var(--accent); color: var(--accent-ink); font-size: 11.5px; font-weight: 900; display: flex; align-items: center; justify-content: center; }
.inst-steps small { margin-left: auto; color: var(--text-muted); font-size: 10.5px; font-weight: 700; }
.inst-install { width: 100%; padding: 13px; border: 0; border-radius: 13px; background: var(--accent); color: var(--accent-ink); font-weight: 800; font-size: 14px; cursor: pointer; }
.inst-later { width: 100%; padding: 10px; border: 0; border-radius: 12px; background: transparent; color: var(--text-secondary); font-weight: 700; font-size: 12.5px; cursor: pointer; margin-top: 4px; }

.notif-sheet { background: var(--bg-elev); width: 100%; max-width: 480px; max-height: 86vh; border-radius: 22px 22px 0 0; overflow: hidden; display: flex; flex-direction: column; border-top: 1px solid var(--border-strong); }
.notif-head { display: flex; align-items: center; gap: 10px; padding: 14px 16px; border-bottom: 1px solid var(--border-subtle); background: var(--bg-main); }
.notif-head h3 { font-size: 18px; font-weight: 800; flex: 1; color: #fff; }
.notif-head h3 small { display: block; font-size: 11px; font-weight: 500; color: var(--text-secondary); margin-top: 1px; }
.notif-head button { background: var(--bg-elev); color: #fff; border: 1px solid var(--border-subtle); width: 34px; height: 34px; border-radius: 999px; cursor: pointer; font-size: 14px; }
.notif-list { overflow-y: auto; padding: 12px 14px 20px; display: flex; flex-direction: column; gap: 9px; }
.notif-item { background: var(--bg-card); border: 1px solid var(--border-subtle); border-radius: 15px; padding: 12px 14px; }
.notif-item b { font-size: 14px; line-height: 1.35; display: block; color: #fff; }
.notif-item p { font-size: 12.5px; color: var(--text-secondary); line-height: 1.6; margin-top: 5px; }

#adminTop { display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: var(--bg-elev); border-bottom: 1px solid var(--border-subtle); flex-shrink: 0; }
#adminTop b { flex: 1; font-size: 14.5px; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
#adminCloseBtn { border: 0; background: var(--live); color: #fff; padding: 8px 15px; border-radius: 999px; font-weight: 800; cursor: pointer; font-size: 12px; }
#adminFrame { flex: 1; width: 100%; border: 0; background: #090C10; display: block; }

#searchCountBar { display: none; padding: 8px 12px 2px; font-size: 12px; color: var(--text-secondary); font-weight: 700; }
#searchCountBar b { color: var(--accent); }

/* BOTTOM NAVIGATION */
#bottomNav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 500;
  background: rgba(9, 12, 16, 0.92);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-top: 1px solid var(--border-subtle);
  display: flex;
  gap: 6px;
  padding: 6px 10px calc(6px + env(safe-area-inset-bottom));
}

.bnav {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding: 6px 4px;
  border-radius: 12px;
  cursor: pointer;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-muted);
  min-height: 48px;
  transition: color 0.16s ease, background 0.16s ease, border-color 0.16s ease;
}

.bnav .b-ico svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }
.bnav .b-txt { font-size: 11px; font-weight: 700; }
.bnav.active { color: #FFFFFF; background: var(--bg-elev); border-color: var(--border-subtle); }
.bnav.active .b-ico svg { stroke: var(--accent); }
.tele { display: none !important; }

@media (min-width: 768px) {
  #grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; padding: 12px 16px; }
  .card { min-height: 82px; padding: 12px 14px; gap: 14px; }
  .card img { width: 54px; height: 54px; min-width: 54px; }
  .card p { font-size: 14.5px; }
  .cat-box { min-height: 80px; padding: 14px 16px; }
  .cat-box .cat-name { font-size: 15px; }
  .cat-box .cat-count { font-size: 12.5px; padding: 5px 11px; }
  .matches-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
}

@media (min-width: 1024px) {
  #grid { grid-template-columns: repeat(5, minmax(0, 1fr)) !important; gap: 14px; padding: 14px 18px; }
  .card { min-height: 90px; padding: 14px 16px; gap: 14px; }
  .card img { width: 60px; height: 60px; min-width: 60px; }
  .card p { font-size: 15px; }
  .cat-box { min-height: 86px; padding: 16px 18px; }
  .cat-box .cat-name { font-size: 15.5px; }
  body.view-compact #grid { grid-template-columns: repeat(6, minmax(0, 1fr)) !important; }
}
</style>

<div id="searchOverlay">
  <button id="searchBack" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button>
  <div id="searchPill">
    <input id="search" placeholder="Search Channel..." autocomplete="off">
    <button id="searchClear" aria-label="Clear"><svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
  </div>
</div>

<div id="searchCountBar"><span id="searchCount"></span></div>
<div id="noticeBar"></div>

<div class="sticky">
  <header>
    <div class="header-top">
      <div class="logo" id="logoTap">
        <div class="brand-badge-ico" aria-hidden="true">
          <svg viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4"/></svg>
        </div>
        <div class="logo-text">
          <div class="name">BDTV<i>LIVE</i></div>
          <div class="tag" id="taglineEl">LIVE TV • BANGLADESH</div>
        </div>
      </div>
      <div class="top-actions">
        <button class="icon-btn" id="searchBtn" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg></button>
        <button class="icon-btn" id="viewBtn" aria-label="View Mode"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="8" height="7" rx="1.5"/><rect x="13" y="4" width="8" height="7" rx="1.5"/><rect x="3" y="13" width="8" height="7" rx="1.5"/><rect x="13" y="13" width="8" height="7" rx="1.5"/></svg></button>
        <button class="icon-btn" id="headerBellBtn" aria-label="Notifications"><svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg><span id="notifBadge">0</span></button>
        <button class="icon-btn" id="settingsBtn" aria-label="Settings"><svg viewBox="0 0 24 24"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#090C10"/><circle cx="15" cy="12" r="2" fill="#090C10"/><circle cx="10" cy="18" r="2" fill="#090C10"/></svg></button>
      </div>
    </div>
  </header>
</div>

<div class="desktop-wrap">
  <div id="cats"></div>
  <div id="mainCol">
    <div id="scrollArea">
      <div id="heroBanner"><b id="heroTitleEl"></b><span id="heroSubEl"></span></div>

      <section id="matchesSection">
        <div class="event-switch-bar" role="tablist" aria-label="Event Filter">
          <button type="button" class="ev-tab-btn live-tab active" id="tabBtnLive" onclick="switchEventFilter('live')">
            <span class="live-pulse"></span>
            <span>Live</span>
            <span class="ev-badge-num" id="liveMatchesCount">0</span>
          </button>
          <button type="button" class="ev-tab-btn upcoming-tab" id="tabBtnUpcoming" onclick="switchEventFilter('upcoming')">
            <span>Upcoming</span>
            <span class="ev-badge-num" id="upcomingMatchesCount">0</span>
          </button>
        </div>

        <div class="matches-head">
          <div class="sec-title-wrap" id="matchesSectionHeading">
            <span class="live-pulse" id="matchesSectionDot"></span>
            <strong id="matchesSectionLabel">LIVE MATCHES</strong>
          </div>
          <span class="matches-count-pill" id="matchesActivePill">0 Active</span>
        </div>

        <div class="matches-grid" id="matchesGrid"></div>
      </section>

      <div id="homeEmpty">
        <b>No Live / Upcoming Match Right Now</b>
        <span>Showing all channels below</span><br>
        <button onclick="switchTab('home')">All TV</button>
      </div>

      <div id="featured">
        <div style="font-size:11px;color:var(--accent);font-weight:800;letter-spacing:0.6px">FEATURED LIVE</div>
        <b id="featName"></b>
        <span style="font-size:11.5px;color:var(--text-secondary);display:inline-block;margin-top:4px">Watch Now →</span>
      </div>

      <div id="grid"></div>

      <div id="adsBanner" onclick="if(window._adLink) window.open(window._adLink,'_blank','noopener')">
        <img id="adsImg" src="" alt="Advertisement"><small>ADVERTISEMENT</small>
      </div>

      <div id="loadMoreWrap"><button id="loadMoreBtn" onclick="loadMore()">Load More ↓</button></div>
    </div>
  </div>
</div>

<div id="toast"></div>

<div id="telePopup">
  <div class="tele-card">
    <button id="telePopupCloseX">✕</button>
    <div class="t-ico"><svg viewBox="0 0 24 24"><path d="M9.04 15.31l-.38 5.32c.54 0 .78-.23 1.06-.5l2.55-2.44 5.28 3.87c.97.53 1.66.25 1.92-.9L24 3.6c.1-.9-.32-1.38-1.1-1.12L1.5 10.2c-.9.35-.88 1.45.14 1.72l5.48 1.71 12.66-8.04c.6-.36 1.14-.17.7.23L9.04 15.31z"/></svg></div>
    <b id="telePopupTitle">Telegram এ জয়েন করো</b>
    <p id="telePopupDesc">নতুন ম্যাচ আর আপডেট সবার আগে পেতে Telegram এ জয়েন করো</p>
    <button class="t-join" id="telePopupJoin">Join Now →</button>
    <button class="t-close" id="telePopupLater">পরে দেখবো</button>
  </div>
</div>

<div id="installPopup">
  <div class="install-card">
    <div class="inst-handle"></div>
    <button id="installPopupCloseX">✕</button>
    <div class="inst-logo"><img src="https://i.postimg.cc/VkL1nvbv/testbdtvlive.jpg" alt="BDTVLIVE"></div>
    <div class="inst-badge">✦ FREE • NO ADS • FAST</div>
    <b>Install BDTVLIVE</b>
    <p>Fast & Full-Screen Experience<br>Live TV, Sports & Events in One App</p>
    <div class="inst-features"><span>⚡ Fast</span><span>📺 Full Screen</span><span>🔔 Live Updates</span></div>
    <div class="inst-steps">
      <div><span>1</span> Tap Install <small>STEP 1</small></div>
      <div><span>2</span> Tap ⋮ Menu <small>STEP 2</small></div>
      <div><span>3</span> Tap Add to Home Screen <small>DONE</small></div>
    </div>
    <button class="inst-install" id="installPopupInstallBtn">⬇ Install App</button>
    <button class="inst-later" id="installPopupLaterBtn">Later</button>
  </div>
</div>

<div id="notifOverlay">
  <div class="notif-sheet">
    <div class="notif-head"><h3>Notifications<small>Latest updates & matches</small></h3><button onclick="document.getElementById('notifOverlay').classList.remove('open')">✕</button></div>
    <div class="notif-list" id="notifList"></div>
  </div>
</div>

<div id="adminOverlay">
  <div id="adminTop"><b>🛡️ Admin Panel</b><button id="adminCloseBtn">✕ Close</button></div>
  <iframe id="adminFrame" allow="clipboard-write"></iframe>
</div>

<div id="settingsOverlay">
  <div class="set-head">
    <button class="set-back" id="settingsBackBtn"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button>
    <h2>Settings</h2>
  </div>
  <div class="set-body">
    <div class="set-label">PLAYLIST</div>
    <div class="set-row" id="adminPanelRow"><div class="ico"><svg viewBox="0 0 24 24"><path d="M12 2.5l7.5 3v6.2c0 4.8-3.2 8.3-7.5 9.8-4.3-1.5-7.5-5-7.5-9.8V5.5l7.5-3z"/><path d="M9 11.5l2 2 4-4.5"/></svg></div><span>Admin Panel</span><span class="arrow">›</span></div>
    <div class="set-row" id="addPlRow"><div class="ico"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></div><span>Add New Playlist</span><span class="arrow">›</span></div>
    <div class="set-expand" id="addPlBox"><input class="set-input" id="newPlName" placeholder="Playlist Name"><input class="set-input" id="newPlUrl" placeholder="M3U URL - https://.../playlist.m3u"><button class="set-btn" id="addPlBtn">+ Add Playlist</button></div>
    <div class="set-row" id="myPlRow"><div class="ico"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg></div><span>My Playlists</span><span class="arrow">›</span></div>
    <div class="set-expand" id="myPlBox"><div id="myPlList"></div></div>

    <div class="set-label">PLAYER</div>
    <div class="set-row" id="networkStreamRow"><div class="ico"><svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg></div><span>Network Stream</span><span class="arrow">›</span></div>
    <div class="set-expand" id="networkStreamBox"><input class="set-input" id="directUrl" placeholder="Paste channel link - https://.../channel.m3u8"><button class="set-btn" id="playDirectBtn">▶ Play Now</button></div>
    <div class="set-row"><div class="ico"><svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 18v3"/></svg></div><span>TV Mode</span><button class="toggle" id="tvModeToggle"></button></div>
    <div class="set-row"><div class="ico"><svg viewBox="0 0 24 24"><path d="M6 2h12v4a6 6 0 01-12 0V2z"/><path d="M6 4H3v2a5 5 0 005 5M18 4h3v2a5 5 0 01-5 5"/><path d="M12 12v4"/><path d="M8 20h8"/><path d="M10 16h4v4h-4z"/></svg></div><span>Events Mode</span><button class="toggle" id="eventsModeToggle"></button></div>

    <div class="set-label">APP</div>
    <div class="set-row" id="checkUpdateRow"><div class="ico"><svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 11-2.64-6.36"/><path d="M21 3v6h-6"/></svg></div><span>Check for Update</span></div>
    <div class="set-row" id="settingsInstallBtn"><div class="ico"><svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 21h16"/></svg></div><span>Install App</span><span class="arrow">›</span></div>
    <div class="set-row" id="teleRow"><div class="ico"><svg viewBox="0 0 24 24"><path d="M9.04 15.31l-.38 5.32c.54 0 .78-.23 1.06-.5l2.55-2.44 5.28 3.87c.97.53 1.66.25 1.92-.9L24 3.6c.1-.9-.32-1.38-1.1-1.12L1.5 10.2c-.9.35-.88 1.45.14 1.72l5.48 1.71 12.66-8.04c.6-.36 1.14-.17.7.23L9.04 15.31z"/></svg></div><span>Telegram</span></div>
    <div class="set-row" id="aboutRow"><div class="ico"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.5" r="1" fill="#fff" stroke="none"/></svg></div><span>About</span><span class="arrow">›</span></div>
  </div>
</div>

<div id="aboutOverlay">
  <div class="about-head">
    <button class="set-back" id="aboutBackBtn"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button>
    <h2>About</h2>
  </div>
  <div class="about-body">
    <div class="about-logo"><img id="aboutLogoImg" src="" alt="Logo"></div>
    <h1>BDTV<span>LIVE</span></h1>
    <div class="ver">Version 1.1</div>
    <div class="about-info"><b>Developed By : BDDEVELOPER Team</b><span>App : BDDEVELOPER</span><span>Dhaka, Bangladesh</span></div>
    <div class="about-thanks"><b>Thanks for using BDTVLIVE.</b><p>Join Telegram for updates & support.</p></div>
    <button class="about-btn" id="aboutTeleBtn">Join our Telegram</button>
    <button class="about-btn" id="aboutShareBtn">Share this app</button>
    <div class="about-copy">© 2026 BDTVLIVE. All rights reserved.</div>
  </div>
</div>

<a class="tele" id="teleBtn" href="https://t.me/bdtvlive" target="_blank" rel="noopener"></a>

<nav id="bottomNav">
  <button class="bnav active" id="navEvents" onclick="switchTab('events')"><span class="b-ico"><svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg></span><span class="b-txt">Events</span></button>
  <button class="bnav" id="navHome" onclick="switchTab('home')"><span class="b-ico"><svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg></span><span class="b-txt">Home</span></button>
  <button class="bnav" id="navCategory" onclick="switchTab('category')"><span class="b-ico"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></span><span class="b-txt">Categories</span></button>
</nav>
`;

const ABOUT_LOGO_URL = 'https://i.postimg.cc/VkL1nvbv/testbdtvlive.jpg';
const ADMIN_PANEL_URL = 'https://rsgoadmin.bestiptv-pro.workers.dev/';
const SITE_URL = 'https://bdtvlive.pages.dev';
const DEFAULT = {
  siteName: 'BDTVLIVE',
  tagline: 'LIVE TV • BANGLADESH',
  telegram: 'https://t.me/bdtvlive',
  searchPh: 'Search Channel...',
  proxyUrl: '',
  notice: '',
  showNotice: false,
  featName: '',
  featUrl: '',
  featDrm: '',
  featLicense: '',
  featKeyId: '',
  featKey: '',
  featToken: '',
  showFeat: false,
  playlists: [],
  quality: 'auto',
  themeColor: '#07FFEE',
  bgColor: '#090C10',
  heroTitle: '',
  heroSub: '',
  showHero: true,
  showLiveSec: true,
  showChanSec: true,
  adsOn: false,
  adImg: '',
  adLink: '',
  telePopup: true,
  popupTitle: 'Telegram এ জয়েন করো',
  popupBtn: 'Join Now →',
  waterMark: true,
  waterText: 'BDTVLIVE'
};
const DEFAULT_CAT_LOGO = 'https://cdn-icons-png.flaticon.com/512/1179/1179069.png';
const PROXY_BASE_FALLBACK = 'https://api.allorigins.win/raw?url=';
const CONFIG_URL = 'https://raw.githubusercontent.com/mangoliv/rriptv/main/data/config.json';
const SPORTS_DATA_URL = 'https://raw.githubusercontent.com/sm-monirulislam/Upcoming-and-Live-Sports-Data/refs/heads/main/Sports_data.json';

let _cloudLoaded = false, _cloudPromise = null;

async function fetchWithTimeout(url, ms = 9000) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), ms);
  try {
    const r = await fetch(url, { signal: c.signal, cache: 'no-store' });
    clearTimeout(t);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r;
  } catch (e) {
    clearTimeout(t);
    throw e;
  }
}

async function loadCloudConfig(force = false) {
  if (_cloudLoaded && !force) return true;
  if (_cloudPromise && !force) return _cloudPromise;
  _cloudPromise = (async () => {
    try {
      const r = await fetchWithTimeout(CONFIG_URL + '?t=' + Date.now(), 12000);
      const cloud = await r.json();
      if (!cloud || typeof cloud !== 'object' || Array.isArray(cloud)) throw new Error('Invalid');
      if (Array.isArray(cloud.playlists) && cloud.playlists.length) {
        CFG.playlists = cloud.playlists.filter(p => p && typeof p.url === 'string' && p.url.trim());
      }
      if (Array.isArray(cloud.matches)) window._cloudMatches = cloud.matches;
      if (Array.isArray(cloud.notis) && cloud.notis.length) window._cloudNotis = cloud.notis;
      if (Array.isArray(cloud.notifications) && cloud.notifications.length) window._cloudNotis = cloud.notifications;
      [
        'siteName', 'tagline', 'telegram', 'notice', 'showNotice', 'featName', 'featUrl',
        'featDrm', 'featLicense', 'featKeyId', 'featKey', 'featToken', 'showFeat',
        'quality', 'themeColor', 'bgColor', 'heroTitle', 'heroSub', 'showHero',
        'showLiveSec', 'showChanSec', 'adsOn', 'adImg', 'adLink', 'telePopup',
        'popupTitle', 'popupBtn', 'waterMark', 'waterText'
      ].forEach(k => {
        if (cloud[k] !== undefined && cloud[k] !== null && cloud[k] !== '') CFG[k] = cloud[k];
      });
      try { localStorage.setItem('bdtvlive_config', JSON.stringify(CFG)); } catch (e) {}
      _cloudLoaded = true;
      return true;
    } catch (e) {
      return false;
    } finally {
      _cloudPromise = null;
    }
  })();
  return _cloudPromise;
}

function applyTheme() {
  try {
    const c = CFG.themeColor || '#07FFEE';
    let st = document.getElementById('themeStyle');
    if (!st) {
      st = document.createElement('style');
      st.id = 'themeStyle';
      document.head.appendChild(st);
    }
    st.textContent = `:root{--accent:${c}} .logo-text .name i{color:${c}} .about-body h1 span{color:${c}} .toggle.on{border-color:${c};background:${c}}`;
  } catch (e) {}
}

function applyCloudUI() {
  try {
    document.getElementById('taglineEl').textContent = CFG.tagline;
    document.getElementById('teleBtn').href = CFG.telegram;
    if (CFG.showNotice && CFG.notice) {
      const n = document.getElementById('noticeBar');
      n.textContent = CFG.notice;
      n.style.display = 'block';
    }
    if (CFG.showFeat && CFG.featName) {
      document.getElementById('featured').style.display = 'block';
      document.getElementById('featName').textContent = CFG.featName;
    }
    applyTheme();
    const hero = document.getElementById('heroBanner');
    if (hero && CFG.showHero !== false && CFG.heroTitle) {
      hero.classList.add('show');
      document.getElementById('heroTitleEl').textContent = CFG.heroTitle;
      document.getElementById('heroSubEl').textContent = CFG.heroSub || '';
    } else if (hero) {
      hero.classList.remove('show');
    }
    const ads = document.getElementById('adsBanner');
    if (ads && CFG.adsOn && CFG.adImg) {
      ads.classList.add('show');
      document.getElementById('adsImg').src = CFG.adImg;
      window._adLink = CFG.adLink || CFG.telegram;
    } else if (ads) {
      ads.classList.remove('show');
    }
  } catch (e) {}
}

let saved = null;
try { saved = JSON.parse(localStorage.getItem('bdtvlive_config') || 'null'); } catch (e) {}
if (!saved || !Array.isArray(saved.playlists)) saved = null;
const CFG = { ...DEFAULT, ...(saved || {}) };
CFG.searchPh = 'Search Channel...';

try {
  document.getElementById('aboutLogoImg').src = ABOUT_LOGO_URL;
  applyCloudUI();
} catch (e) {}

function getInitialTab() {
  try {
    const h = (location.hash || '').replace('#', '').toLowerCase();
    const p = new URLSearchParams(location.search).get('tab');
    const t = (p || h || '').toLowerCase();
    if (t === 'home' || t === 'tv' || t === 'channels') return 'home';
    if (t === 'category' || t === 'categories') return 'category';
  } catch (e) {}
  return 'events';
}

let all = [], cat = 'All', currentTab = getInitialTab(), eventFilter = 'live', visibleCount = 60, currentFiltered = [], allMatches = [];
let categoryHomeMode = (currentTab === 'category'), currentGroupFilter = null, selectedPlaylistName = 'All', isPlaylistLoading = true;
let currentView = localStorage.getItem('bdtvlive_view') || 'grid';
let tvMode = localStorage.getItem('bdtvlive_tv_mode') === '1';
let eventsMode = localStorage.getItem('bdtvlive_events_mode') !== '0';

function isSearchOpen() { return document.getElementById('searchOverlay')?.classList.contains('open'); }
function getSearchQ() { return (document.getElementById('search')?.value || '').trim().toLowerCase(); }

let _toastT = null;
function showToast(m) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = m;
  t.classList.add('show');
  clearTimeout(_toastT);
  _toastT = setTimeout(() => t.classList.remove('show'), 2600);
}

function applyView() {
  document.body.classList.remove('view-grid', 'view-list', 'view-compact');
  document.body.classList.add('view-' + currentView);
  localStorage.setItem('bdtvlive_view', currentView);
}

function applyModes() {
  document.getElementById('tvModeToggle')?.classList.toggle('on', tvMode);
  document.getElementById('eventsModeToggle')?.classList.toggle('on', eventsMode);
  const ev = document.getElementById('navEvents');
  if (ev) ev.style.display = eventsMode ? 'flex' : 'none';
  if (tvMode) document.body.classList.add('view-list');
  else applyView();
}

function getFav() { try { return JSON.parse(localStorage.getItem('bdtvlive_fav') || '[]'); } catch (e) { return []; } }
function isFav(u) { return getFav().some(x => x.url === u); }
function toggleFav(ch) {
  try {
    let f = getFav();
    if (f.some(x => x.url === ch.url)) f = f.filter(x => x.url !== ch.url);
    else f.unshift({ url: ch.url, name: ch.name, logo: ch.logo || '', source: ch.source || '', group: ch.group || '' });
    localStorage.setItem('bdtvlive_fav', JSON.stringify(f));
    return true;
  } catch (e) { return false; }
}

function getRecent() { try { return JSON.parse(localStorage.getItem('bdtvlive_recent') || '[]'); } catch (e) { return []; } }
function saveRecent(ch) {
  try {
    let r = getRecent().filter(x => x.url !== ch.url);
    r.unshift({ url: ch.url, name: ch.name, logo: ch.logo || '', source: ch.source || '', group: ch.group || '' });
    localStorage.setItem('bdtvlive_recent', JSON.stringify(r.slice(0, 50)));
  } catch (e) {}
}

function getCustomPl() { try { return JSON.parse(localStorage.getItem('bdtvlive_custom_playlists') || '[]'); } catch (e) { return []; } }
function saveCustomPl(l) { localStorage.setItem('bdtvlive_custom_playlists', JSON.stringify(l)); }
function pushBackState(t) { try { history.pushState({ t }, ''); } catch (e) {} }

function switchEventFilter(mode) {
  eventFilter = mode === 'upcoming' ? 'upcoming' : 'live';
  renderMatches();
}

function switchTab(tab, keepSearch = false) {
  if (isSearchOpen()) {
    document.getElementById('searchOverlay').classList.remove('open');
    document.body.classList.remove('search-open');
    document.getElementById('search').value = '';
    const cb = document.getElementById('searchCountBar');
    if (cb) cb.style.display = 'none';
  }
  if (tab === 'events' && !eventsMode) { showToast('Events Mode OFF'); tab = 'home'; }
  currentTab = tab;
  categoryHomeMode = (tab === 'category');
  if (tab !== 'category') currentGroupFilter = null;
  if (!keepSearch) {
    document.getElementById('search').value = '';
    const cb2 = document.getElementById('searchCountBar');
    if (cb2) cb2.style.display = 'none';
  }
  document.querySelectorAll('.bnav').forEach(b => b.classList.remove('active'));
  const btn = tab === 'events' ? document.getElementById('navEvents') : tab === 'home' ? document.getElementById('navHome') : document.getElementById('navCategory');
  if (btn) btn.classList.add('active');
  if (tab === 'home') cat = 'All';

  const gridEl = document.getElementById('grid');
  if (gridEl) gridEl.style.display = tab === 'events' ? 'none' : 'grid';
  renderGrid(true);
  renderMatches();
  const sa = document.getElementById('scrollArea');
  if (sa) sa.scrollTop = 0;
  window.scrollTo({ top: 0 });
}

function normName(s) { return String(s || '').toLowerCase().trim().replace(/\s+/g, ' '); }
function cleanGroupName(g) { return String(g || 'General').trim() || 'General'; }
function isGenericGroup(g) { const n = normName(g); return !n || ['general', 'all', 'undefined', 'live tv', 'tv'].includes(n); }

function parseSportsTime(s) {
  if (!s) return '';
  s = String(s).trim();
  try {
    const mm = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?$/i);
    if (mm) {
      let d = parseInt(mm[1]), mo = parseInt(mm[2]) - 1, y = parseInt(mm[3]);
      let h = parseInt(mm[4]), mi = parseInt(mm[5]), sec = parseInt(mm[6] || '0');
      const ap = (mm[7] || '').toUpperCase();
      if (ap === 'PM' && h < 12) h += 12;
      if (ap === 'AM' && h === 12) h = 0;
      return new Date(y, mo, d, h, mi, sec).toISOString();
    }
    if (s.includes(' ') && !s.includes('T')) s = s.replace(' ', 'T');
    const dt = new Date(s);
    if (!isNaN(dt.getTime())) return dt.toISOString();
  } catch (e) {}
  return '';
}

function normalizeMatch(r) {
  if (!r || typeof r !== 'object') return null;
  const m = { ...r };
  const info = r.eventInfo || r.eventinfo || r.info || {};
  m.name = String(r.event_name || info.eventName || info.event_name || r.name || r.title || r.match || '').trim();
  if (!m.name) return null;
  m.teamA = String(info.teamA || r.teamA || r.team1 || r.homeTeam || '').trim();
  m.teamB = String(info.teamB || r.teamB || r.team2 || r.awayTeam || '').trim();
  if (!m.teamA || !m.teamB) {
    const p = m.name.split(/\s+(?:vs\.?|v\.?|versus)\s+/i);
    if (p.length >= 2) {
      if (!m.teamA) m.teamA = p[0].trim();
      if (!m.teamB) m.teamB = p.slice(1).join(' vs ').trim();
    }
  }
  if (!m.teamA) m.teamA = m.name;
  if (!m.teamB) m.teamB = '';
  m.teamALogo = info.teamAFlag || info.teamA_logo || r.teamALogo || r.team1_logo || r.logoA || r.homeLogo || '';
  m.teamBLogo = info.teamBFlag || info.teamB_logo || r.teamBLogo || r.team2_logo || r.logoB || r.awayLogo || '';
  m.matchType = r.Category || r.category || r.matchType || info.category || 'Cricket';
  m.category = m.matchType;
  const rawStart = info.startTime || r.startTime || r.start_time || r.start || r.date || r.time || '';
  m.startTime = parseSportsTime(rawStart);
  const rawEnd = r.endTime || r.end_time || r.end || '';
  if (rawEnd) m.endTime = parseSportsTime(rawEnd);
  else if (m.startTime) m.endTime = new Date(new Date(m.startTime).getTime() + 4 * 3600000).toISOString();
  else m.endTime = '';
  const streams = Array.isArray(r.streams) ? r.streams : [];
  const good = streams.find(s => s && (s.stream_url || s.url || s.src) && String(s.stream_url || s.url || s.src).trim().startsWith('http'));
  m.streams = streams.filter(s => s && (s.stream_url || s.url || s.src) && String(s.stream_url || s.url || s.src).trim());
  m.url = String((good && (good.stream_url || good.url || good.src)) || r.url || r.stream_url || '').trim();
  m.status = String(r.status || '').toUpperCase();
  return m;
}

function getMatchState(m) {
  const now = Date.now();
  const s = Date.parse(m.startTime || '');
  const e = Date.parse(m.endTime || '');
  if (m.status === 'LIVE') return 'live';
  if (Number.isFinite(e) && e > 0 && now >= e) return 'expired';
  if (Number.isFinite(s) && s > 0 && now < s) return 'upcoming';
  return 'live';
}

function getBadgeInfo(m, state) {
  if (state === 'live') return { txt: 'LIVE', cls: 'live' };
  const t = Date.parse(m.startTime || '');
  if (!Number.isFinite(t)) return { txt: 'UPCOMING', cls: 'upcoming' };
  const diff = t - Date.now();
  const now = new Date();
  const st = new Date(t);
  if (diff <= 3600000 && diff >= 0) return { txt: 'STARTING SOON', cls: 'soon' };
  if (now.toDateString() === st.toDateString()) return { txt: 'TODAY', cls: 'today' };
  const tm = new Date(now);
  tm.setDate(now.getDate() + 1);
  if (tm.toDateString() === st.toDateString()) return { txt: 'TOMORROW', cls: 'tomorrow' };
  return { txt: 'UPCOMING', cls: 'upcoming' };
}

function fmtMatchTime(v) {
  const d = new Date(v);
  if (!Number.isFinite(d.getTime())) return 'Time Not Set';
  return d.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true });
}

function matchCountdown(m) {
  const t = Date.parse(m.startTime || '');
  if (!Number.isFinite(t)) return '';
  let sec = Math.max(0, Math.floor((t - Date.now()) / 1000));
  const d = Math.floor(sec / 86400); sec %= 86400;
  const h = Math.floor(sec / 3600); sec %= 3600;
  const mi = Math.floor(sec / 60); sec %= 60;
  return (d ? d + 'd ' : '') + String(h).padStart(2, '0') + ':' + String(mi).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
}

function getSportInfo(m) {
  const t = String((m.matchType || '') + ' ' + (m.category || '') + ' ' + (m.name || '')).toLowerCase();
  if (t.includes('football') || t.includes('soccer')) return { ico: '⚽', label: 'Football' };
  if (t.includes('tennis')) return { ico: '🎾', label: 'Tennis' };
  if (t.includes('basketball')) return { ico: '🏀', label: 'Basketball' };
  if (t.includes('hockey')) return { ico: '🏑', label: 'Hockey' };
  if (t.includes('boxing') || t.includes('wwe') || t.includes('smack')) return { ico: '🥊', label: 'Boxing' };
  return { ico: '🏏', label: 'Cricket' };
}

function teamNode(name, logo) {
  const w = document.createElement('div');
  w.className = 'match-team';
  const ln = name || 'Team';
  let el;
  if (logo) {
    const img = document.createElement('img');
    img.src = logo;
    img.alt = ln;
    img.loading = 'lazy';
    img.onerror = function () {
      this.remove();
      const fb = document.createElement('div');
      fb.className = 'team-fallback';
      fb.textContent = ln.trim().slice(0, 2).toUpperCase();
      w.appendChild(fb);
    };
    el = img;
  } else {
    el = document.createElement('div');
    el.className = 'team-fallback';
    el.textContent = ln.trim().slice(0, 2).toUpperCase();
  }
  const lb = document.createElement('b');
  lb.textContent = ln;
  w.append(el, lb);
  return w;
}

function openMatch(m, idx) {
  if (!m.url) {
    document.getElementById('search').value = m.teamA || m.name;
    switchTab('home');
    renderGrid(true);
    showToast('Search: ' + (m.teamA || m.name));
    return;
  }
  try {
    localStorage.setItem('bdtvlive_sports_match', JSON.stringify({ name: m.name, streams: m.streams || [{ stream_url: m.url }], savedAt: Date.now() }));
  } catch (e) {}
  const s0 = (Array.isArray(m.streams) && m.streams[0]) ? m.streams[0] : {};
  const drmObj = {
    drm: s0.drm || m.drm || '',
    license: s0.license || m.license || '',
    keyId: s0.keyId || s0.kid || m.keyId || m.kid || '',
    key: s0.key || s0.k || m.key || m.k || '',
    token: s0.token || m.token || '',
    headers: s0.headers || m.headers || ''
  };
  if (drmObj.keyId && drmObj.keyId.includes(':') && !drmObj.key) {
    const parts = drmObj.keyId.split(':');
    drmObj.keyId = parts[0];
    drmObj.key = parts[1];
  }
  const p = new URLSearchParams({
    url: m.url,
    name: m.name,
    src: 'Live Sports',
    group: m.matchType || m.category || 'Sports',
    serial: String((idx || 0) + 1),
    fs: '1',
    water: CFG.waterMark ? '1' : '0',
    waterText: CFG.waterText || 'BDTVLIVE'
  });
  if (drmObj.drm) p.set('drm', drmObj.drm);
  if (drmObj.license) p.set('license', drmObj.license);
  if (drmObj.keyId) p.set('keyId', drmObj.keyId);
  if (drmObj.key) p.set('key', drmObj.key);
  if (drmObj.token) p.set('token', drmObj.token);
  if (drmObj.headers) p.set('headers', drmObj.headers);
  location.href = 'player.html?' + p.toString();
}

function openCh(u, n, s, g, serial) {
  const ch = all.find(x => x.url === u) || {};
  saveRecent({ url: u, name: n, logo: ch.logo || '', source: s, group: g });
  const params = new URLSearchParams({
    url: u,
    name: n,
    src: s,
    group: g,
    serial: String(serial || 1),
    fs: '1',
    quality: CFG.quality || 'auto',
    water: CFG.waterMark ? '1' : '0',
    waterText: CFG.waterText || 'BDTVLIVE'
  });
  if (ch.drm) params.set('drm', ch.drm);
  if (ch.license) params.set('license', ch.license);
  if (ch.keyId) params.set('keyId', ch.keyId);
  if (ch.key) params.set('key', ch.key);
  if (ch.token) params.set('token', ch.token);
  if (ch.headers) params.set('headers', ch.headers);
  location.href = 'player.html?' + params.toString();
}

let _autoMatchesCache = [];
async function fetchAutoMatches() {
  try {
    let d = null;
    try {
      const r = await fetch('/api/sports_data', { cache: 'no-store' });
      if (r.ok) d = await r.json();
    } catch (e) {}
    if (!d || (Array.isArray(d) && !d.length)) {
      const r2 = await fetch(SPORTS_DATA_URL + '?t=' + Date.now(), { cache: 'no-store' });
      d = await r2.json();
    }
    const rawList = Array.isArray(d) ? d : (d.matches || d.data || []);
    _autoMatchesCache = rawList.map(normalizeMatch).filter(Boolean);
    return _autoMatchesCache;
  } catch (e) {
    return _autoMatchesCache;
  }
}

let matchesLoading = false, matchesLoadingPromise = null;
async function loadMatches(force = false) {
  if (matchesLoadingPromise && !force) return matchesLoadingPromise;
  matchesLoadingPromise = (async () => {
    try {
      matchesLoading = true;
      renderMatches();
      await loadCloudConfig();
      applyCloudUI();
      let manual = [];
      if (window._cloudMatches && window._cloudMatches.length) {
        manual = window._cloudMatches.map(normalizeMatch).filter(Boolean);
      }
      const auto = await fetchAutoMatches();
      const merged = [...manual];
      auto.forEach(am => {
        if (!merged.some(x => normName(x.name) === normName(am.name))) merged.push(am);
      });
      allMatches = merged;
    } catch (e) {}
    finally {
      matchesLoading = false;
      renderMatches();
      matchesLoadingPromise = null;
    }
  })();
  return matchesLoadingPromise;
}

function buildMatchCardElement(m, idx) {
  const state = getMatchState(m);
  const card = document.createElement('article');
  card.className = 'match-card' + (state === 'live' ? ' is-live' : '');
  card.tabIndex = 0;
  card.addEventListener('click', () => {
    if (state === 'live' && m.url) openMatch(m, idx);
  });

  const top = document.createElement('div');
  top.className = 'match-top';
  const sp = getSportInfo(m);
  const tt = (m.matchType || m.category || 'LIVE SPORTS').replace(/(cricket|football)\s*\|\s*/i, '');
  const se = document.createElement('span');
  se.className = 'sport-badge';
  se.innerHTML = `<span>${sp.ico}</span><span>${sp.label}</span><span class="sp-sub">• ${tt}</span>`;

  const bi = getBadgeInfo(m, state);
  const badge = document.createElement('span');
  badge.className = 'match-badge ' + bi.cls;
  badge.textContent = bi.txt;
  top.append(se, badge);

  const teams = document.createElement('div');
  teams.className = 'match-teams';
  const vsNode = document.createElement('div');
  vsNode.className = 'match-vs';
  vsNode.innerHTML = '<span class="vs-txt">VS</span>';
  teams.append(teamNode(m.teamA || m.name, m.teamALogo), vsNode, teamNode(m.teamB || '', m.teamBLogo));

  const bot = document.createElement('div');
  bot.className = 'match-bottom';
  const tm = document.createElement('div');
  tm.className = 'match-time';
  tm.textContent = 'Start: ' + fmtMatchTime(m.startTime);

  if (state === 'live') {
    const b = document.createElement('button');
    b.className = 'match-action';
    b.textContent = 'Watch Live';
    b.disabled = !m.url;
    if (!b.disabled) b.addEventListener('click', e => { e.stopPropagation(); openMatch(m, idx); });
    bot.append(tm, b);
  } else {
    const cd = document.createElement('div');
    cd.className = 'match-countdown';
    cd.dataset.startTime = m.startTime || '';
    cd.innerHTML = '<small>STARTS IN</small><span class="cd-val">' + matchCountdown(m) + '</span>';
    bot.append(tm, cd);
  }

  card.append(top, teams, bot);
  return card;
}

function updateCountdownsOnly() {
  let stateChanged = false;
  document.querySelectorAll('.match-countdown[data-start-time]').forEach(el => {
    const startMs = Date.parse(el.dataset.startTime || '');
    if (Number.isFinite(startMs) && Date.now() >= startMs) {
      stateChanged = true;
      return;
    }
    const valEl = el.querySelector('.cd-val');
    if (valEl) {
      valEl.textContent = matchCountdown({ startTime: el.dataset.startTime });
    }
  });
  if (stateChanged) renderMatches();
}

function renderMatches() {
  const sec = document.getElementById('matchesSection');
  const grid = document.getElementById('matchesGrid');
  const liveCnt = document.getElementById('liveMatchesCount');
  const upCnt = document.getElementById('upcomingMatchesCount');
  const activePill = document.getElementById('matchesActivePill');
  const secLabel = document.getElementById('matchesSectionLabel');
  const secDot = document.getElementById('matchesSectionDot');
  const btnLive = document.getElementById('tabBtnLive');
  const btnUp = document.getElementById('tabBtnUpcoming');
  const he = document.getElementById('homeEmpty');
  if (!sec || !grid) return;

  if (isSearchOpen()) {
    sec.style.display = 'none';
    if (he) he.style.display = 'none';
    grid.replaceChildren();
    return;
  }

  const vis = allMatches
    .map(normalizeMatch)
    .filter(Boolean)
    .filter(m => getMatchState(m) !== 'expired');

  const liveList = vis
    .filter(m => getMatchState(m) === 'live')
    .sort((a, b) => (Date.parse(a.startTime || '') || 0) - (Date.parse(b.startTime || '') || 0));

  const upcomingList = vis
    .filter(m => getMatchState(m) === 'upcoming')
    .sort((a, b) => (Date.parse(a.startTime || '') || 0) - (Date.parse(b.startTime || '') || 0));

  const show = (currentTab === 'events') && eventsMode && (CFG.showLiveSec !== false);
  sec.style.display = show ? 'block' : 'none';
  if (he) he.style.display = 'none';

  if (liveCnt) liveCnt.textContent = String(liveList.length);
  if (upCnt) upCnt.textContent = String(upcomingList.length);

  if (btnLive) btnLive.classList.toggle('active', eventFilter === 'live');
  if (btnUp) btnUp.classList.toggle('active', eventFilter === 'upcoming');

  const isLiveMode = eventFilter === 'live';
  const targetList = isLiveMode ? liveList : upcomingList;

  if (secLabel) secLabel.textContent = isLiveMode ? 'LIVE MATCHES' : 'UPCOMING MATCHES';
  if (secDot) secDot.style.display = isLiveMode ? 'inline-block' : 'none';
  if (activePill) activePill.textContent = `${targetList.length} ${isLiveMode ? 'Live' : 'Upcoming'}`;

  if (!show) return;

  if (matchesLoading && !vis.length) {
    grid.innerHTML = `<div class="empty-block-msg">Loading ${isLiveMode ? 'live' : 'upcoming'} matches...</div>`;
    return;
  }

  grid.replaceChildren();
  if (!targetList.length) {
    grid.innerHTML = `<div class="empty-block-msg">${isLiveMode ? 'কোনো লাইভ ম্যাচ এখন চলছে না' : 'কোনো আপকামিং ম্যাচ শিডিউল করা নেই'}</div>`;
    return;
  }

  targetList.forEach((m, idx) => grid.appendChild(buildMatchCardElement(m, idx)));
}

async function getPlaylistsFromSW() {
  await loadCloudConfig();
  const remote = Array.isArray(CFG.playlists) ? CFG.playlists.filter(p => p && typeof p.url === 'string' && p.url.trim()) : [];
  if (remote.length) return remote;
  try {
    const r = await fetchWithTimeout('/api/playlists?t=' + Date.now(), 7000);
    const d = await r.json();
    if (Array.isArray(d) && d.length) return d.filter(p => p && typeof p.url === 'string' && p.url.trim());
  } catch (e) {}
  return remote;
}

async function loadOne(p) {
  if (!p || typeof p.url !== 'string' || !p.url.trim()) return [];
  const playlistUrl = p.url.trim();
  const proxyUrl = (CFG.proxyUrl || PROXY_BASE_FALLBACK) + encodeURIComponent(playlistUrl);
  const tf = async (u) => {
    const r = await fetchWithTimeout(u, 6500);
    const body = await r.text();
    const parsed = parse(body);
    if (!parsed.length) throw new Error('Empty');
    return parsed;
  };
  if (p.useProxy) {
    try { return await tf(proxyUrl); } catch (e) {}
    try { return await tf(playlistUrl); } catch (e) { return []; }
  }
  try { return await tf(playlistUrl); } catch (e) {}
  try { return await tf(proxyUrl); } catch (e) { return []; }
}

function parse(t) {
  const lines = t.split(/\r?\n/);
  const out = [];
  let ch = null;
  for (const line of lines) {
    const x = line.trim();
    if (x.startsWith('#EXTINF')) {
      const name = x.split(',').pop().trim();
      const logo = x.match(/tvg-logo=["']([^"']+)["']/);
      const group = x.match(/group-title=["']([^"']+)["']/);
      const drm = x.match(/drm=["']([^"']+)["']/);
      const license = x.match(/license=["']([^"']+)["']/);
      const keyId = x.match(/keyId=["']([^"']+)["']/);
      const key = x.match(/key=["']([^"']+)["']/);
      const token = x.match(/token=["']([^"']+)["']/);
      const headers = x.match(/headers=["']([^"']+)["']/);
      ch = {
        name,
        logo: logo ? logo[1] : '',
        group: group ? group[1] : 'General',
        drm: drm ? drm[1] : '',
        license: license ? license[1] : '',
        keyId: keyId ? keyId[1] : '',
        key: key ? key[1] : '',
        token: token ? token[1] : '',
        headers: headers ? headers[1] : ''
      };
    } else if (/^https?:\/\//i.test(x) && ch) {
      ch.url = x;
      out.push(ch);
      ch = null;
    }
  }
  return out;
}

async function loadAll() {
  if (window._bdtvliveLoadAllPromise) return window._bdtvliveLoadAllPromise;
  window._bdtvliveLoadAllPromise = (async () => {
    isPlaylistLoading = true;
    renderGrid();
    setTimeout(() => { if (isPlaylistLoading) { isPlaylistLoading = false; renderGrid(); } }, 8000);
    try {
      loadCloudConfig().then(() => applyCloudUI());
      loadMatches().catch(() => {});
      const base = await getPlaylistsFromSW();
      const custom = getCustomPl();
      const combined = [...base, ...custom];
      const seen = new Set();
      CFG.playlists = combined.filter(p => {
        const u = String(p?.url || '').trim();
        if (!u || seen.has(u)) return false;
        seen.add(u);
        return true;
      });
      try { localStorage.setItem('bdtvlive_config', JSON.stringify(CFG)); } catch (e) {}
      if (!CFG.playlists.length) {
        isPlaylistLoading = false;
        renderGrid();
        return;
      }
      CFG.playlists.forEach(p => {
        loadOne(p).then(list => {
          for (const ch of list) {
            ch.source = p.name || 'TV';
            if (p.cat && isGenericGroup(ch.group)) ch.group = p.cat;
            const ex = all.find(y => y.url === ch.url);
            if (!ex) all.push(ch);
            else {
              if (isGenericGroup(ex.group) && !isGenericGroup(ch.group)) ex.group = ch.group;
              if (!ex.logo && ch.logo) ex.logo = ch.logo;
            }
          }
          isPlaylistLoading = false;
          renderGrid();
          renderMatches();
        }).catch(() => {
          isPlaylistLoading = false;
          renderGrid();
        });
      });
    } catch (e) {
      isPlaylistLoading = false;
      renderGrid();
    }
  })();
  return window._bdtvliveLoadAllPromise;
}

function getGroupCounts() {
  const map = new Map();
  all.forEach(c => {
    const g = cleanGroupName(c.group);
    const k = normName(g);
    if (!map.has(k)) map.set(k, { name: g, count: 0 });
    map.get(k).count++;
  });
  return [...map.values()].sort((a, b) => b.count - a.count);
}

function getGroupCountByName(name) {
  return all.filter(c => normName(cleanGroupName(c.group)) === normName(name)).length;
}

function matchesCat(c, category) {
  return normName(category) === 'all' ? true : normName(c.source) === normName(category);
}

function makeCatCard(name, count, isFavFlag, onClick, hideCount) {
  const box = document.createElement('div');
  box.className = 'cat-box';
  box.tabIndex = 0;
  const n = document.createElement('span');
  n.className = 'cat-name' + (isFavFlag ? ' fav' : '');
  n.textContent = name;
  const ct = document.createElement('span');
  ct.className = 'cat-count';
  ct.textContent = (hideCount || count == null || count === '') ? '' : String(count);
  box.append(n, ct);
  box.addEventListener('click', () => { pushBackState('category'); onClick(); });
  return box;
}

function renderCategoryHome(q = '') {
  const grid = document.getElementById('grid');
  grid.style.display = 'grid';
  grid.replaceChildren();
  const fav = getFav();
  const allCats = [
    { name: 'All channels', count: all.length, fn: () => { currentGroupFilter = null; categoryHomeMode = false; cat = 'All'; switchTab('home', true); } },
    { name: 'Favorites', count: fav.length || '', fav: true, hide: fav.length === 0, fn: () => { currentGroupFilter = '__fav__'; categoryHomeMode = false; renderGrid(true); } }
  ];
  const order = ['Bangla', 'English', 'Hindi', 'Islamic', 'Kids', 'Sports', 'News', 'Entertainment', 'Movies'];
  const groups = getGroupCounts();
  const used = new Set(order.map(normName));
  order.forEach(name => {
    const cnt = getGroupCountByName(name);
    if (cnt > 0) allCats.push({ name, count: cnt, fn: () => { currentGroupFilter = name; categoryHomeMode = false; renderGrid(true); } });
  });
  groups.forEach(g => {
    if (!used.has(normName(g.name))) allCats.push({ name: g.name, count: g.count, fn: () => { currentGroupFilter = g.name; categoryHomeMode = false; renderGrid(true); } });
  });
  const filtered = q ? allCats.filter(c => c.name.toLowerCase().includes(q)) : allCats;
  const listToShow = filtered.length ? filtered : allCats;
  if (!filtered.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:24px 10px;color:#9aa6b8">No category found</div>';
  }
  listToShow.forEach(c => grid.appendChild(makeCatCard(c.name, c.count, c.fav, c.fn, c.hide)));
  document.getElementById('loadMoreWrap').style.display = 'none';
}

function makeChannelCard(c, i) {
  const card = document.createElement('div');
  card.className = 'card';
  card.tabIndex = 0;
  const img = document.createElement('img');
  img.loading = 'lazy';
  img.src = c.logo || DEFAULT_CAT_LOGO;
  img.onerror = function () { this.onerror = null; this.src = DEFAULT_CAT_LOGO; };
  const txt = document.createElement('div');
  txt.className = 'c-txt';
  const name = document.createElement('p');
  name.textContent = c.name;
  txt.append(name);
  card.append(img, txt);

  let pressTimer = null, longPressed = false;
  const startPress = () => {
    longPressed = false;
    pressTimer = setTimeout(() => {
      longPressed = true;
      if (navigator.vibrate) navigator.vibrate([30, 40, 30]);
      toggleFav(c);
      const pop = document.createElement('div');
      pop.className = 'fav-pop';
      pop.textContent = isFav(c.url) ? '⭐' : '💔';
      card.appendChild(pop);
      setTimeout(() => pop.remove(), 650);
      showToast(isFav(c.url) ? 'Added to Favorites' : 'Removed from Favorites');
    }, 550);
  };
  const endPress = () => clearTimeout(pressTimer);
  card.addEventListener('touchstart', startPress, { passive: true });
  card.addEventListener('touchend', endPress, { passive: true });
  card.addEventListener('touchmove', endPress, { passive: true });
  card.addEventListener('touchcancel', endPress, { passive: true });
  card.addEventListener('contextmenu', e => e.preventDefault());
  card.addEventListener('click', () => {
    if (longPressed) return;
    openCh(c.url, c.name, c.source || '', c.group || '', i + 1);
  });
  return card;
}

function updateSearchCount() {
  const q = getSearchQ();
  const bar = document.getElementById('searchCountBar');
  const el = document.getElementById('searchCount');
  if (!bar || !el) return;
  if (!q) { bar.style.display = 'none'; return; }
  bar.style.display = 'block';
  el.textContent = currentFiltered.length ? ('🔍 "' + q + '" — ' + currentFiltered.length + ' found') : '🔍 Searching...';
}

function renderGrid(reset = true) {
  const grid = document.getElementById('grid');
  const wrap = document.getElementById('loadMoreWrap');
  const feat = document.getElementById('featured');
  const q = getSearchQ();

  if (isSearchOpen()) {
    grid.style.display = 'grid';
    if (reset) visibleCount = 60;
    const ms = document.getElementById('matchesSection');
    if (ms) ms.style.display = 'none';
    const he = document.getElementById('homeEmpty');
    if (he) he.style.display = 'none';
    if (!q) {
      currentFiltered = all;
      const show = all.slice(0, visibleCount);
      grid.replaceChildren();
      show.forEach((c, i) => grid.appendChild(makeChannelCard(c, i)));
      if (feat) feat.style.display = 'none';
      if (all.length > visibleCount) {
        wrap.style.display = 'block';
        document.getElementById('loadMoreBtn').textContent = 'Load More (' + visibleCount + '/' + all.length + ') ↓';
      } else {
        wrap.style.display = 'none';
      }
      updateSearchCount();
      return;
    }
    currentFiltered = all.filter(c => String(c.name).toLowerCase().includes(q));
    const show = currentFiltered.slice(0, visibleCount);
    grid.replaceChildren();
    if (!show.length) {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:20px 10px;color:#9aa6b8">No channel found for "<b style=color:#fff>' + q + '</b>"</div>';
      all.slice(0, 20).forEach((c, i) => grid.appendChild(makeChannelCard(c, i)));
    } else {
      show.forEach((c, i) => grid.appendChild(makeChannelCard(c, i)));
    }
    const btn = document.getElementById('loadMoreBtn');
    if (currentFiltered.length > visibleCount) {
      wrap.style.display = 'block';
      btn.textContent = 'Load More (' + visibleCount + '/' + currentFiltered.length + ') ↓';
    } else {
      wrap.style.display = 'none';
    }
    if (feat) feat.style.display = 'none';
    updateSearchCount();
    return;
  }

  const cb = document.getElementById('searchCountBar');
  if (cb) cb.style.display = 'none';

  if (isPlaylistLoading && all.length === 0 && currentGroupFilter !== '__fav__') {
    grid.style.display = 'grid';
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px 10px;color:#9aa6b8;font-size:14px">Loading channels...<br><button onclick="location.reload()" style="margin-top:14px;padding:10px 24px;border-radius:99px;border:0;background:var(--accent);color:#000;font-weight:800">Retry ↻</button></div>';
    if (wrap) wrap.style.display = 'none';
    return;
  }

  if (!isPlaylistLoading && all.length === 0 && currentTab === 'home' && currentGroupFilter !== '__fav__') {
    grid.style.display = 'grid';
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px 10px"><b style="font-size:15px">No channels loaded</b><br><button onclick="location.reload()" style="margin-top:12px;padding:10px 24px;border-radius:30px;border:0;background:#FFFFFF;color:#000;font-weight:800;font-size:14px">Retry ↻</button></div>';
    if (wrap) wrap.style.display = 'none';
    return;
  }

  if (currentGroupFilter) {
    grid.style.display = 'grid';
    if (reset) visibleCount = 60;
    let list = [];
    if (currentGroupFilter === '__fav__') list = getFav().map(r => ({ ...r, logo: r.logo || all.find(x => x.url === r.url)?.logo || '' }));
    else if (currentGroupFilter === '__recent__') list = getRecent().map(r => ({ ...r, logo: r.logo || all.find(x => x.url === r.url)?.logo || '' }));
    else if (currentGroupFilter === '__playlist__') list = all.filter(c => normName(c.source) === normName(selectedPlaylistName));
    else list = all.filter(c => normName(cleanGroupName(c.group)) === normName(currentGroupFilter));

    currentFiltered = list;
    const show = list.slice(0, visibleCount);
    grid.replaceChildren();
    const head = document.createElement('div');
    head.className = 'cat-head';
    const title = document.createElement('b');
    title.textContent = currentGroupFilter === '__fav__' ? 'Favorites' : currentGroupFilter === '__recent__' ? 'Recent' : currentGroupFilter === '__playlist__' ? selectedPlaylistName : currentGroupFilter;
    const back = document.createElement('button');
    back.className = 'back-btn';
    back.innerHTML = '<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg> Categories';
    back.addEventListener('click', () => { currentGroupFilter = null; selectedPlaylistName = 'All'; categoryHomeMode = true; switchTab('category'); });
    head.append(title, back);
    grid.appendChild(head);

    if (!show.length) {
      const em = document.createElement('div');
      em.style.cssText = 'grid-column:1/-1;text-align:center;color:#9aa6b8;padding:12px 10px 4px;font-size:13px;line-height:1.5';
      em.textContent = currentGroupFilter === '__fav__' ? 'Long press any channel to add to Favorites' : 'No channels in this category';
      grid.appendChild(em);
    } else {
      show.forEach((c, i) => grid.appendChild(makeChannelCard(c, i)));
    }
    const btn = document.getElementById('loadMoreBtn');
    if (list.length > visibleCount) {
      wrap.style.display = 'block';
      btn.textContent = 'Load More (' + visibleCount + '/' + list.length + ') ↓';
    } else {
      wrap.style.display = 'none';
    }
    if (feat) feat.style.display = 'none';
    return;
  }

  if (currentTab === 'events') {
    grid.style.display = 'none';
    grid.replaceChildren();
    if (wrap) wrap.style.display = 'none';
    if (feat) feat.style.display = 'none';
    return;
  }

  if (currentTab === 'category' && categoryHomeMode) {
    renderCategoryHome();
    return;
  }

  grid.style.display = 'grid';
  if (reset) visibleCount = 60;
  const effCat = currentTab === 'home' ? 'All' : cat;
  currentFiltered = all.filter(c => matchesCat(c, effCat));
  const show = currentFiltered.slice(0, visibleCount);
  grid.replaceChildren();
  show.forEach((c, i) => grid.appendChild(makeChannelCard(c, i)));
  const btn = document.getElementById('loadMoreBtn');
  if (currentFiltered.length > visibleCount) {
    wrap.style.display = 'block';
    btn.textContent = 'Load More (' + visibleCount + '/' + currentFiltered.length + ') ↓';
  } else {
    wrap.style.display = 'none';
  }
  if (reset) {
    const sa = document.getElementById('scrollArea');
    if (sa) sa.scrollTop = 0;
    window.scrollTo({ top: 0 });
  }
}

function loadMore() { visibleCount += 60; renderGrid(false); }
document.getElementById('search').addEventListener('input', () => { renderGrid(true); renderMatches(); });

function openSettings() {
  renderMyPlList();
  applyModes();
  document.getElementById('addPlBox')?.classList.remove('open');
  document.getElementById('networkStreamBox')?.classList.remove('open');
  document.getElementById('settingsOverlay').classList.add('open');
  updateInstallBtnVisibility();
}

function closeSettings() { document.getElementById('settingsOverlay').classList.remove('open'); }

function renderMyPlList() {
  try {
    const box = document.getElementById('myPlList');
    if (!box) return;
    const custom = getCustomPl();
    if (!custom.length) {
      box.innerHTML = '<div style="padding:12px;color:#9aa6b8;font-size:13px;text-align:center;line-height:1.6">No custom playlist<br><span style="font-size:12px">Add New Playlist থেকে Add করো</span></div>';
      return;
    }
    box.innerHTML = '';
    custom.forEach((p) => {
      const div = document.createElement('div');
      div.className = 'pl-item';
      const b = document.createElement('b');
      b.textContent = p.name || p.url;
      const vb = document.createElement('button');
      vb.className = 'view';
      vb.textContent = 'View';
      vb.onclick = () => { selectedPlaylistName = p.name; currentGroupFilter = '__playlist__'; closeSettings(); switchTab('home'); renderGrid(true); };
      const eb = document.createElement('button');
      eb.className = 'edit';
      eb.textContent = 'Edit';
      eb.onclick = () => {
        const old = div.querySelector('.edit-box');
        if (old) { old.remove(); return; }
        const eb2 = document.createElement('div');
        eb2.className = 'edit-box';
        const nI = document.createElement('input');
        nI.className = 'set-input';
        nI.value = p.name || '';
        const uI = document.createElement('input');
        uI.className = 'set-input';
        uI.value = p.url || '';
        const sB = document.createElement('button');
        sB.className = 'set-btn';
        sB.textContent = 'Save';
        sB.onclick = () => {
          let cp = getCustomPl();
          cp = cp.filter(x => x.url !== p.url);
          cp.push({ name: nI.value.trim() || p.name, url: uI.value.trim() || p.url });
          saveCustomPl(cp);
          showToast('Saved');
          renderMyPlList();
          window._bdtvliveLoadAllPromise = null;
          loadAll();
        };
        eb2.append(nI, uI, sB);
        div.appendChild(eb2);
      };
      const db = document.createElement('button');
      db.className = 'del';
      db.textContent = 'Del';
      db.onclick = () => {
        const cp = getCustomPl().filter(x => x.url !== p.url);
        saveCustomPl(cp);
        showToast('Deleted');
        renderMyPlList();
      };
      div.append(b, vb, eb, db);
      box.appendChild(div);
    });
  } catch (e) {}
}

function isAppInstalled() {
  return window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: fullscreen)').matches || window.navigator.standalone === true;
}

function updateInstallBtnVisibility() {
  const b = document.getElementById('settingsInstallBtn');
  if (!b) return;
  b.style.display = isAppInstalled() ? 'none' : 'flex';
}

function renderNotis() {
  const list = document.getElementById('notifList');
  const badge = document.getElementById('notifBadge');
  let notis = Array.isArray(window._cloudNotis) ? window._cloudNotis : [];
  if (!notis.length) notis = [{ title: 'Welcome to BDTVLIVE', body: 'Live TV, Sports & Events - সব এক জায়গায়।', time: Date.now() }];
  if (list) {
    list.innerHTML = '';
    notis.forEach(n => {
      const d = document.createElement('div');
      d.className = 'notif-item';
      d.innerHTML = '<b>' + (n.title || 'Update') + '</b><p>' + (n.body || n.message || '') + '</p>';
      list.appendChild(d);
    });
  }
  if (badge) {
    badge.textContent = String(notis.length);
    badge.style.display = notis.length ? 'flex' : 'none';
  }
}

function initApp() {
  try {
    const searchBtn = document.getElementById('searchBtn');
    const searchBack = document.getElementById('searchBack');
    const searchClear = document.getElementById('searchClear');
    const searchInput = document.getElementById('search');
    if (searchBtn) searchBtn.onclick = () => { document.getElementById('searchOverlay').classList.add('open'); document.body.classList.add('search-open'); renderGrid(true); renderMatches(); setTimeout(() => searchInput && searchInput.focus(), 100); };
    if (searchBack) searchBack.onclick = () => { document.getElementById('searchOverlay').classList.remove('open'); document.body.classList.remove('search-open'); if (searchInput) searchInput.value = ''; document.getElementById('searchCountBar').style.display = 'none'; renderGrid(true); renderMatches(); };
    if (searchClear) searchClear.onclick = () => { if (searchInput) searchInput.value = ''; renderGrid(true); renderMatches(); };

    const viewBtn = document.getElementById('viewBtn');
    if (viewBtn) viewBtn.onclick = () => { currentView = currentView === 'grid' ? 'list' : currentView === 'list' ? 'compact' : 'grid'; applyView(); renderGrid(false); };

    const settingsBtn = document.getElementById('settingsBtn');
    if (settingsBtn) settingsBtn.onclick = () => openSettings();

    const settingsBack = document.getElementById('settingsBackBtn');
    if (settingsBack) settingsBack.onclick = () => closeSettings();

    const logoTap = document.getElementById('logoTap');
    if (logoTap) logoTap.onclick = () => { location.href = SITE_URL; };

    const feat = document.getElementById('featured');
    if (feat) feat.onclick = () => { if (window.openFeaturedWithDRM && CFG.featUrl) window.openFeaturedWithDRM(CFG); };

    const tpClose = document.getElementById('telePopupCloseX');
    if (tpClose) tpClose.onclick = () => document.getElementById('telePopup').classList.remove('open');
    const tpLater = document.getElementById('telePopupLater');
    if (tpLater) tpLater.onclick = () => { document.getElementById('telePopup').classList.remove('open'); try { localStorage.setItem('bdtvlive_tele_closed', String(Date.now())); } catch (e) {} };
    const tpJoin = document.getElementById('telePopupJoin');
    if (tpJoin) tpJoin.onclick = () => window.open(CFG.telegram || 'https://t.me/bdtvlive', '_blank', 'noopener');

    const tvT = document.getElementById('tvModeToggle');
    if (tvT) tvT.onclick = () => { tvMode = !tvMode; localStorage.setItem('bdtvlive_tv_mode', tvMode ? '1' : '0'); applyModes(); renderGrid(true); };
    const evT = document.getElementById('eventsModeToggle');
    if (evT) evT.onclick = () => { eventsMode = !eventsMode; localStorage.setItem('bdtvlive_events_mode', eventsMode ? '1' : '0'); applyModes(); if (eventsMode) switchTab('events'); else switchTab('home'); };

    const addPlRow = document.getElementById('addPlRow');
    if (addPlRow) addPlRow.onclick = () => document.getElementById('addPlBox').classList.toggle('open');
    const myPlRow = document.getElementById('myPlRow');
    if (myPlRow) myPlRow.onclick = () => { document.getElementById('myPlBox').classList.toggle('open'); renderMyPlList(); };
    const netRow = document.getElementById('networkStreamRow');
    if (netRow) netRow.onclick = () => document.getElementById('networkStreamBox').classList.toggle('open');

    const playDirect = document.getElementById('playDirectBtn');
    if (playDirect) playDirect.onclick = () => {
      const u = document.getElementById('directUrl').value.trim();
      if (!u) return showToast('Paste link first');
      location.href = 'player.html?url=' + encodeURIComponent(u) + '&name=' + encodeURIComponent('Network Stream') + '&fs=1';
    };

    const addPlBtn = document.getElementById('addPlBtn');
    if (addPlBtn) addPlBtn.onclick = () => {
      const n = document.getElementById('newPlName').value.trim();
      const u = document.getElementById('newPlUrl').value.trim();
      if (!u) return showToast('Paste M3U URL');
      const cp = getCustomPl();
      cp.push({ name: n || 'My Playlist', url: u });
      saveCustomPl(cp);
      document.getElementById('newPlName').value = '';
      document.getElementById('newPlUrl').value = '';
      showToast('Playlist Added');
      renderMyPlList();
      window._bdtvliveLoadAllPromise = null;
      loadAll();
    };

    const checkUpdate = document.getElementById('checkUpdateRow');
    if (checkUpdate) checkUpdate.onclick = () => { showToast('Checking for update...'); setTimeout(() => location.reload(), 600); };
    const teleRow = document.getElementById('teleRow');
    if (teleRow) teleRow.onclick = () => window.open(CFG.telegram || 'https://t.me/bdtvlive', '_blank', 'noopener');
    const aboutRow = document.getElementById('aboutRow');
    if (aboutRow) aboutRow.onclick = () => { closeSettings(); document.getElementById('aboutOverlay').classList.add('open'); };
    const aboutBack = document.getElementById('aboutBackBtn');
    if (aboutBack) aboutBack.onclick = () => document.getElementById('aboutOverlay').classList.remove('open');
    const aboutTele = document.getElementById('aboutTeleBtn');
    if (aboutTele) aboutTele.onclick = () => window.open(CFG.telegram || 'https://t.me/bdtvlive', '_blank', 'noopener');
    const aboutShare = document.getElementById('aboutShareBtn');
    if (aboutShare) aboutShare.onclick = () => {
      if (navigator.share) navigator.share({ title: 'BDTVLIVE', url: SITE_URL });
      else { try { navigator.clipboard.writeText(SITE_URL); showToast('Link Copied'); } catch (e) { showToast(SITE_URL); } }
    };

    const bell = document.getElementById('headerBellBtn');
    if (bell) bell.onclick = () => { document.getElementById('notifOverlay').classList.add('open'); renderNotis(); };

    const adminRow = document.getElementById('adminPanelRow');
    if (adminRow) adminRow.onclick = () => {
      closeSettings();
      const overlay = document.getElementById('adminOverlay');
      const frame = document.getElementById('adminFrame');
      if (frame) frame.src = ADMIN_PANEL_URL;
      if (overlay) overlay.classList.add('open');
    };
    const adminClose = document.getElementById('adminCloseBtn');
    if (adminClose) adminClose.onclick = () => {
      const overlay = document.getElementById('adminOverlay');
      const frame = document.getElementById('adminFrame');
      if (overlay) overlay.classList.remove('open');
      if (frame) frame.src = 'about:blank';
    };

    const instClose = document.getElementById('installPopupCloseX');
    if (instClose) instClose.onclick = () => document.getElementById('installPopup').classList.remove('open');
    const instLater = document.getElementById('installPopupLaterBtn');
    if (instLater) instLater.onclick = () => document.getElementById('installPopup').classList.remove('open');
    const instGo = document.getElementById('installPopupInstallBtn');
    if (instGo) instGo.onclick = async () => {
      document.getElementById('installPopup').classList.remove('open');
      if (window._deferredPrompt) {
        try {
          window._deferredPrompt.prompt();
          const choice = await window._deferredPrompt.userChoice;
          if (choice && choice.outcome === 'accepted') showToast('Installing BDTVLIVE...');
          else showToast('Install Cancelled');
          window._deferredPrompt = null;
          return;
        } catch (e) {}
      }
      showToast('Tap ⋮ Menu > Add to Home Screen > Install');
    };
    const settingsInstall = document.getElementById('settingsInstallBtn');
    if (settingsInstall) settingsInstall.onclick = () => {
      closeSettings();
      if (window._deferredPrompt) { instGo?.click(); return; }
      document.getElementById('installPopup').classList.add('open');
    };
  } catch (e) {}
}

try {
  applyView();
  applyModes();
  initApp();
  if (currentTab !== 'events') {
    switchTab(currentTab);
  } else {
    const gridEl = document.getElementById('grid');
    if (gridEl) gridEl.style.display = 'none';
  }
  window.addEventListener('load', () => applyCloudUI());
  loadAll();
  loadMatches();
  renderNotis();

  window.addEventListener('popstate', () => {
    document.getElementById('settingsOverlay').classList.remove('open');
    document.getElementById('aboutOverlay').classList.remove('open');
    document.getElementById('adminOverlay')?.classList.remove('open');
    if (document.getElementById('adminFrame')) document.getElementById('adminFrame').src = 'about:blank';
  });

  setInterval(loadMatches, 60000);
  setInterval(updateCountdownsOnly, 1000);
} catch (e) {}
