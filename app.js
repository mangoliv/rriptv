
(function(){try{if(!document.getElementById('bdtvliveDisplayFont')){var l=document.createElement('link');l.id='bdtvliveDisplayFont';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Outfit:wght@700;800;900&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap';document.head.appendChild(l);}}catch(e){}})();
/* BDTVLIVE v96 FINAL - Cyber-Broadcast Studio Concept */
(function(){try{if(window.top!==window.self){document.documentElement.innerHTML='';location.replace("about:blank");return;}}catch(e){location.replace("about:blank");return;}
document.addEventListener('contextmenu',e=>{e.preventDefault();return false},true);
document.addEventListener('copy',e=>e.preventDefault(),true);
document.addEventListener('keydown',e=>{const k=e.key.toUpperCase();if(e.key==='F12'||e.keyCode===123||(e.ctrlKey&&['U','S','P','A','C'].includes(k))||(e.ctrlKey&&e.shiftKey&&['I','J','C'].includes(k))){e.preventDefault();document.documentElement.innerHTML='';location.replace("about:blank");}},true);
})();

window.addEventListener('beforeinstallprompt', (e)=>{
  e.preventDefault();
  window._deferredPrompt = e;
});

document.getElementById('app').innerHTML=`
<style>
:root{
  --bg-main:#06090E;
  --bg-elev:#0C121B;
  --bg-card:#101824;
  --bg-card-2:#162131;
  --bg-pill:#141E2E;
  --border-subtle:rgba(148,184,218,0.10);
  --border-strong:rgba(255,138,28,0.34);
  --text-primary:#F5F8FC;
  --text-secondary:#94A6BE;
  --text-muted:#5D6E85;
  --accent:#FF7A00;
  --accent-bright:#FFA43B;
  --accent-soft:rgba(255,122,0,.15);
  --accent-glow:rgba(255,122,0,.40);
  --cyan:#18D2FF;
  --cyan-soft:rgba(24,210,255,.12);
  --live:#FF2A4B;
  --live-glow:rgba(255,42,75,.52);
}
*{margin:0;padding:0;box-sizing:border-box;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
img{content-visibility:auto}
#grid{content-visibility:auto;contain-intrinsic-size:1000px}
html,body{height:100%;width:100%;background:var(--bg-main);color:var(--text-primary);font-family:'Plus Jakarta Sans',system-ui,-apple-system,sans-serif;overflow-x:hidden;-webkit-font-smoothing:antialiased}
body{display:flex;flex-direction:column}
#app{display:flex;flex-direction:column;flex:1;min-height:0}
.sticky{flex-shrink:0;z-index:100}

/* STUDIO HEADER */
header{position:relative;background:linear-gradient(180deg,rgba(12,19,30,.95) 0%,rgba(7,11,18,.94) 100%);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);padding:12px 14px;border-bottom:1px solid var(--border-subtle);box-shadow:0 10px 30px rgba(0,0,0,.45)}
header::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;background:linear-gradient(90deg,transparent,rgba(255,122,0,.55),rgba(24,210,255,.35),transparent);pointer-events:none}
.header-top{display:flex;align-items:center;gap:10px;min-height:42px}
.logo{display:flex;align-items:center;cursor:pointer;min-width:0;padding:2px 6px 2px 0;border-radius:12px}
.logo-text .name{font-family:'Outfit','Space Grotesk',sans-serif;font-size:25px;font-weight:900;letter-spacing:.5px;line-height:1;white-space:nowrap;color:#FFFFFF!important}
.logo-text .name i{font-style:normal;color:var(--accent)!important;font-weight:900;text-shadow:0 0 22px var(--accent-glow)}
.logo-text .tag{font-family:'Space Grotesk',sans-serif;font-size:8.5px;letter-spacing:2.7px;color:var(--cyan)!important;font-weight:700;margin-top:4px;white-space:nowrap;text-transform:uppercase;opacity:.88}
.top-actions{margin-left:auto;display:flex;gap:8px;flex-shrink:0}
.icon-btn{width:40px;height:40px;border-radius:12px;border:1px solid var(--border-subtle);background:linear-gradient(160deg,#151F2E,#0B1018);color:var(--text-primary);display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative;flex-shrink:0;box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 4px 12px rgba(0,0,0,.32);transition:transform .16s cubic-bezier(.22,1,.36,1),border-color .18s ease,box-shadow .18s ease,background .18s ease}
.icon-btn:hover{border-color:rgba(255,122,0,.5);background:linear-gradient(160deg,#1B283C,#0E1520);box-shadow:0 6px 18px rgba(0,0,0,.4),0 0 16px rgba(255,122,0,.16)}
.icon-btn:active{transform:scale(.91)}
.icon-btn svg{width:19px;height:19px;fill:none;stroke:var(--text-primary);stroke-width:1.95;stroke-linecap:round;stroke-linejoin:round}
#notifBadge{position:absolute;top:-4px;right:-4px;background:linear-gradient(135deg,#FF3756,#D91636);color:#fff;font-size:9px;font-weight:800;min-width:17px;height:17px;border-radius:999px;display:none;align-items:center;justify-content:center;padding:0 4px;border:2px solid var(--bg-main);box-shadow:0 0 12px var(--live-glow)}

/* SEARCH BAR */
#searchOverlay{display:none;position:fixed;top:0;left:0;right:0;z-index:6000;background:rgba(7,11,18,.96);backdrop-filter:blur(16px);height:64px;padding:10px 12px;align-items:center;gap:8px;border-bottom:1px solid var(--border-subtle)}
#searchOverlay.open{display:flex}
#searchBack{width:40px;height:40px;min-width:40px;border:1px solid var(--border-subtle);background:var(--bg-elev);border-radius:12px;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0}
#searchBack svg{width:19px;height:19px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
#searchPill{flex:1;position:relative;display:flex;align-items:center}
#search{width:100%;padding:11px 42px 11px 15px;border-radius:14px;border:1px solid rgba(148,184,218,0.22)!important;background:var(--bg-elev)!important;color:#fff;font-size:14px;font-weight:600;outline:none!important;user-select:text;-webkit-user-select:text;transition:border-color .18s ease,box-shadow .18s ease}
#search:focus{border-color:var(--accent)!important;box-shadow:0 0 0 3px var(--accent-soft)!important}
#search::placeholder{color:var(--text-muted);font-weight:500}
#searchClear{width:28px;height:28px;min-width:28px;border:0;background:#223044;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;position:absolute;right:8px;top:50%;transform:translateY(-50%);z-index:2;transition:background .15s ease,transform .15s ease}
#searchClear:hover{background:#2F425D;transform:translateY(-50%) scale(1.06)}
#searchClear svg{width:13px;height:13px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round}
#searchCountBar{display:none;position:fixed;top:64px;left:0;right:0;z-index:5900;background:rgba(10,15,24,.95);backdrop-filter:blur(10px);font-size:12px;font-weight:700;color:var(--cyan);border-bottom:1px solid var(--border-subtle)}
body.search-open .sticky{display:none!important}
body.search-open #scrollArea{padding-top:96px!important;padding-bottom:84px}
body.search-open #grid{padding-top:6px!important;margin-top:0!important}
body.search-open #featured{display:none!important}
body.search-open #homeEmpty{display:none!important}
body.search-open #bottomNav{display:flex!important}
body.search-open #matchesSection{display:none!important}
body.search-open #searchCountBar{padding:7px 14px!important;margin:0!important}

/* STUDIO CANVAS & BANNERS */
.desktop-wrap{display:flex;flex-direction:column;flex:1;min-height:0}
#mainCol{flex:1;min-height:0;display:flex;flex-direction:column}
#scrollArea{
  flex:1;
  overflow-y:auto;
  padding-bottom:96px;
  background-color:var(--bg-main);
  background-image:
    radial-gradient(ellipse 75% 40% at 50% -4%, rgba(255,122,0,.13), transparent 65%),
    radial-gradient(circle at 90% 18%, rgba(24,210,255,.06), transparent 45%),
    linear-gradient(rgba(148,184,218,0.024) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148,184,218,0.024) 1px, transparent 1px);
  background-size:auto, auto, 28px 28px, 28px 28px;
}
#noticeBar{display:none;background:linear-gradient(90deg,rgba(255,122,0,.18),rgba(24,210,255,.10),rgba(255,122,0,.18));color:#FFD5A6;border-bottom:1px solid rgba(255,122,0,.32);font-size:12px;font-weight:700;padding:9px 14px;text-align:center}
#heroBanner{display:none;margin:12px 12px 4px;background:linear-gradient(135deg,#131D2E 0%,#0D1420 60%,#090E17 100%);border:1px solid rgba(24,210,255,.24);border-left:3px solid var(--cyan);border-radius:18px;padding:15px 17px;color:#fff;overflow:hidden;box-shadow:0 12px 30px rgba(0,0,0,.45)}
#heroBanner.show{display:block}
#heroBanner b{font-size:16.5px;font-weight:800;line-height:1.35;display:block;color:#fff}
#heroBanner span{font-size:12.5px;font-weight:500;display:block;margin-top:5px;color:var(--text-secondary)}
#featured{display:none;margin:12px 12px 4px;background:linear-gradient(135deg,rgba(255,122,0,.20) 0%,rgba(17,25,38,.96) 55%,rgba(10,15,24,.98) 100%);border:1px solid rgba(255,122,0,.45);border-left:3px solid var(--accent);border-radius:18px;padding:14px 16px;cursor:pointer;box-shadow:0 12px 28px rgba(255,122,0,.14);transition:transform .16s ease,border-color .18s ease}
#featured:hover{border-color:var(--accent-bright)}
#featured:active{transform:scale(.98)}
#featured b{font-size:15.5px;color:#fff;font-weight:800;display:block;margin-top:4px}
#adsBanner{display:none;margin:12px 12px;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:16px;overflow:hidden;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.35)}
#adsBanner.show{display:block}
#adsBanner img{width:100%;display:block;max-height:120px;object-fit:cover}
#adsBanner small{display:block;text-align:center;font-size:9px;letter-spacing:2px;color:var(--text-muted);padding:5px;background:#080C12}

/* EVENTS BROADCAST CARDS */
#matchesSection{display:none;padding:12px 12px 6px}
.matches-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding:0 2px}
.matches-head strong{font-family:'Space Grotesk',sans-serif;font-size:12.5px;letter-spacing:1.2px;color:#EDF2F9;font-weight:700;display:inline-flex;align-items:center;gap:7px}
.matches-head strong::before{content:"";width:8px;height:8px;border-radius:2px;background:var(--accent);transform:rotate(45deg);box-shadow:0 0 10px var(--accent-glow)}
.matches-head span{background:linear-gradient(135deg,rgba(24,210,255,.15),rgba(255,122,0,.12));color:var(--accent-bright);border:1px solid rgba(255,122,0,.32);padding:4px 11px;border-radius:999px;font-size:11px;font-weight:800}
#matchesGrid{display:grid;grid-template-columns:1fr;gap:12px}
.match-card{position:relative;background:linear-gradient(160deg,#121B29 0%,#0C121C 68%,#080C14 100%);border:1px solid var(--border-subtle);border-radius:18px;padding:14px;cursor:pointer;overflow:hidden;min-width:0;box-shadow:0 10px 26px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.05);transition:transform .16s cubic-bezier(.22,1,.36,1),border-color .18s ease,box-shadow .18s ease}
.match-card::before{content:"";position:absolute;top:0;left:18px;right:18px;height:1px;background:linear-gradient(90deg,transparent,rgba(148,184,218,.22),transparent);pointer-events:none}
.match-card:hover{border-color:rgba(255,122,0,.38);transform:translateY(-1px)}
.match-card.is-live{border-color:rgba(255,42,75,.48);background:linear-gradient(160deg,rgba(255,42,75,.12) 0%,#101826 48%,#090E17 100%);box-shadow:0 12px 30px rgba(255,42,75,.15),inset 0 1px 0 rgba(255,255,255,.06)}
.match-card.is-live::before{background:linear-gradient(90deg,transparent,rgba(255,42,75,.6),transparent)}
.match-card:active{transform:scale(.982)}
.match-top{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px;min-width:0}
.sport-badge{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:700;max-width:70%;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex-shrink:1;color:#E5ECF6}
.sport-badge .sp-sub{color:var(--text-secondary);font-weight:600;overflow:hidden;text-overflow:ellipsis}
.match-badge{display:inline-flex;align-items:center;gap:5px;border-radius:999px;padding:4px 10px;font-size:9.5px;font-weight:800;letter-spacing:.7px;flex-shrink:0;white-space:nowrap}
.match-badge.live{background:linear-gradient(135deg,#FF3355,#D61233);color:#fff;box-shadow:0 0 16px var(--live-glow)}
.match-badge.live::before{content:"";width:6px;height:6px;border-radius:50%;background:#fff;animation:studioPulse 1.15s infinite ease-in-out}
@keyframes studioPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.7)}}
.match-badge.upcoming{background:#152030;color:#C4D1E4;border:1px solid var(--border-subtle)}
.match-badge.soon{background:rgba(255,42,75,.16);color:#FF92A4;border:1px solid rgba(255,42,75,.35)}
.match-badge.today{background:rgba(255,164,59,.15);color:#FFC973;border:1px solid rgba(255,164,59,.3)}
.match-badge.tomorrow{background:rgba(24,210,255,.14);color:#7CE3FF;border:1px solid rgba(24,210,255,.3)}
.match-teams{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:10px;padding:3px 2px}
.match-team{min-width:0;display:flex;flex-direction:column;gap:6px;align-items:center;text-align:center}
.match-team img,.team-fallback{width:50px;height:50px;object-fit:contain;border-radius:15px;background:linear-gradient(145deg,#1A2538,#0E1522);padding:4px;border:1px solid rgba(148,184,218,.18);box-shadow:0 6px 16px rgba(0,0,0,.35)}
.team-fallback{display:flex;align-items:center;justify-content:center;background:linear-gradient(145deg,#1E2B42,#111927);color:#fff;font-weight:800;font-size:14px}
.match-team b{font-size:13.5px;line-height:1.28;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:#F8FAFC;font-weight:700;max-width:100%}
.match-vs{display:flex;align-items:center;justify-content:center;padding-top:2px}
.match-vs .vs-txt{font-family:'Space Grotesk',sans-serif;font-size:10px;font-weight:700;letter-spacing:1px;background:#121B29;color:var(--cyan);border:1px solid rgba(24,210,255,.25);padding:4px 9px;border-radius:8px}
.match-bottom{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:12px;padding-top:10px;border-top:1px solid var(--border-subtle);min-width:0;flex-wrap:nowrap}
.match-time{font-size:11px;color:var(--text-secondary);font-weight:600;min-width:0;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:rgba(9,13,21,.82);border:1px solid rgba(255,255,255,.04);padding:6px 10px;border-radius:10px}
.match-action{border:0;border-radius:11px;padding:8px 15px;font-size:11.5px;font-weight:800;color:#06090E;background:linear-gradient(135deg,#FF9B2E,#FF6A00);cursor:pointer;flex-shrink:0;white-space:nowrap;box-shadow:0 4px 16px var(--accent-glow);transition:transform .14s ease,filter .14s ease}
.match-action:hover{filter:brightness(1.08)}
.match-action:active{transform:scale(.93)}
.match-action:disabled{opacity:.4;cursor:not-allowed;box-shadow:none}
.match-countdown{color:#F5F8FC;font-size:11.5px;font-weight:800;text-align:right;white-space:nowrap;flex-shrink:0;background:rgba(9,13,21,.88);border:1px solid var(--border-subtle);padding:5px 11px;border-radius:10px;line-height:1.25}
.match-countdown small{display:block;font-size:8px;color:var(--cyan);letter-spacing:1.1px;font-weight:700}

/* CHANNEL & CATEGORY TILES */
#grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;padding:9px 12px}
.card{position:relative;background:linear-gradient(155deg,#121B2A 0%,#0D131E 72%,#090E17 100%);border:1px solid var(--border-subtle);border-radius:16px;cursor:pointer;display:flex;align-items:center;gap:11px;min-height:70px;padding:9px 11px;box-shadow:0 6px 18px rgba(0,0,0,.32),inset 0 1px 0 rgba(255,255,255,.04);transition:transform .15s cubic-bezier(.22,1,.36,1),border-color .18s ease,background .18s ease,box-shadow .18s ease}
.card:hover{border-color:rgba(255,122,0,.46);background:linear-gradient(155deg,#172336 0%,#101826 100%);box-shadow:0 10px 24px rgba(0,0,0,.42),0 0 18px rgba(255,122,0,.12)}
.card:active{transform:scale(.965)}
.card img{width:46px;height:46px;min-width:46px;object-fit:contain;background:linear-gradient(145deg,#192436,#0E1521);border:1px solid rgba(148,184,218,.14);border-radius:12px;padding:4px}
.card .c-txt{flex:1;min-width:0;display:flex;justify-content:flex-start}
.card p{font-size:13px;line-height:1.28;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;font-weight:700;color:#F3F6FB}
body.view-list #grid{grid-template-columns:1fr!important;gap:8px}
body.view-list .card{min-height:66px;padding:8px 13px;justify-content:flex-start}
body.view-list .card img{width:44px;height:44px;min-width:44px}
body.view-list .card p{font-size:14px}
body.view-compact #grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px}
body.view-compact .card{min-height:80px;padding:9px 7px;flex-direction:column;gap:6px;text-align:center}
body.view-compact .card img{width:40px;height:40px;min-width:40px}
body.view-compact .card .c-txt{justify-content:center}
body.view-compact .card p{font-size:11.5px;text-align:center;-webkit-line-clamp:1}
.fav-pop{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:32px;pointer-events:none;z-index:5;background:rgba(6,9,14,.72);backdrop-filter:blur(4px);border-radius:16px}

.cat-box{position:relative;background:linear-gradient(155deg,#121B2A 0%,#0D131E 72%,#090E17 100%);border:1px solid var(--border-subtle);border-left:3px solid rgba(24,210,255,.35);border-radius:16px;min-height:70px;width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 14px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.32);transition:transform .15s ease,border-color .18s ease,box-shadow .18s ease}
.cat-box:hover{border-color:rgba(255,122,0,.46);border-left-color:var(--accent);box-shadow:0 10px 24px rgba(0,0,0,.42),0 0 16px rgba(255,122,0,.12)}
.cat-box:active{transform:scale(.965)}
.cat-box .cat-name{font-size:13.5px;line-height:1.3;font-weight:700;flex:1;min-width:0;white-space:normal;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;word-break:break-word;color:#F3F6FB}
.cat-box .cat-name.fav{color:#FFD65A;font-weight:800;text-shadow:0 0 12px rgba(255,214,90,.25)}
.cat-box .cat-count{font-family:'Space Grotesk',sans-serif;font-size:11.5px;font-weight:700;color:var(--cyan);background:#121C2C;border:1px solid rgba(24,210,255,.22);padding:4px 10px;border-radius:999px;flex-shrink:0}
.cat-head{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;padding:4px 2px 6px}
.cat-head b{font-size:16.5px;font-weight:800;color:#fff}
.cat-head .back-btn{display:inline-flex;align-items:center;gap:5px;border:1px solid var(--border-subtle);cursor:pointer;padding:6px 13px 6px 9px;border-radius:999px;font-weight:700;font-size:12px;color:#fff;background:var(--bg-elev);transition:background .15s ease,border-color .15s ease}
.cat-head .back-btn:hover{background:var(--bg-card-2);border-color:rgba(255,122,0,.4)}
.cat-head .back-btn svg{width:15px;height:15px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}

/* TOAST & MISC */
#toast{position:fixed;left:50%;bottom:94px;transform:translateX(-50%) translateY(10px);background:linear-gradient(135deg,#162133,#0E1522);border:1px solid rgba(255,122,0,.42);color:#fff;padding:10px 18px;border-radius:999px;font-size:12px;font-weight:700;z-index:99999;opacity:0;pointer-events:none;white-space:nowrap;max-width:90vw;overflow:hidden;text-overflow:ellipsis;box-shadow:0 12px 28px rgba(0,0,0,.6),0 0 18px rgba(255,122,0,.16);transition:opacity .2s ease,transform .2s ease}
#toast.show{opacity:1;transform:translateX(-50%) translateY(0)}
#homeEmpty{display:none;text-align:center;padding:28px 16px;color:var(--text-secondary)}
#homeEmpty b{color:#fff;font-size:14px;display:block;margin-bottom:4px}
#homeEmpty button{margin-top:12px;padding:9px 20px;border-radius:999px;border:1px solid var(--border-subtle);background:var(--bg-elev);color:#fff;font-weight:800;font-size:12.5px;cursor:pointer}
#loadMoreWrap{text-align:center;padding:8px 12px 22px;display:none}
#loadMoreBtn{width:100%;max-width:320px;padding:12px 16px;border-radius:14px;background:linear-gradient(145deg,#151F2E,#0D131E);color:var(--text-primary);font-size:12.5px;font-weight:800;border:1px solid rgba(148,184,218,.18);cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35);transition:transform .14s ease,border-color .16s ease}
#loadMoreBtn:hover{border-color:rgba(255,122,0,.45)}
#loadMoreBtn:active{transform:scale(.97)}

/* SETTINGS OVERLAY */
#settingsOverlay{display:none;position:fixed;inset:0;background:radial-gradient(ellipse 80% 35% at 50% 0%,rgba(255,122,0,.10),transparent 60%),var(--bg-main);z-index:2000;flex-direction:column;overflow-y:auto}
#settingsOverlay.open{display:flex}
.set-head{display:flex;align-items:center;gap:12px;padding:14px;position:sticky;top:0;background:rgba(7,11,18,.92);backdrop-filter:blur(14px);border-bottom:1px solid var(--border-subtle);z-index:2}
.set-back{width:38px;height:38px;min-width:38px;border-radius:12px;border:1px solid var(--border-subtle);background:var(--bg-elev);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}
.set-back svg{width:17px;height:17px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.set-head h2{font-size:19px;font-weight:800;color:#fff}
.set-body{padding:8px 12px 34px;display:flex;flex-direction:column;gap:8px;max-width:680px;width:100%;margin:0 auto}
.set-label{font-family:'Space Grotesk',sans-serif;font-size:10.5px;letter-spacing:1.8px;color:var(--cyan);font-weight:700;padding:13px 4px 3px;text-transform:uppercase;opacity:.85}
.set-row{display:flex;align-items:center;gap:12px;background:linear-gradient(150deg,#121B2A,#0C121C);border:1px solid var(--border-subtle);border-radius:15px;padding:13px 14px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25);transition:transform .14s ease,background .16s ease,border-color .16s ease}
.set-row:hover{border-color:rgba(255,122,0,.38);background:linear-gradient(150deg,#172336,#101826)}
.set-row:active{transform:scale(.985)}
.set-row .ico{width:36px;height:36px;min-width:36px;border-radius:11px;background:var(--bg-pill);border:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:center;color:var(--accent)!important;flex-shrink:0}
.set-row .ico svg{width:18px;height:18px;fill:none;stroke:var(--accent)!important;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#adminPanelRow{display:flex!important}
#adminPanelRow .ico{background:var(--accent-soft)!important;border-color:rgba(255,122,0,.38)!important}
.set-row span{flex:1;font-size:14.5px;font-weight:600;color:var(--text-primary);line-height:1.3}
.set-row .arrow{color:var(--text-muted);font-size:18px;flex:none}
.toggle{width:48px;height:27px;border-radius:999px;background:#152030;position:relative;flex-shrink:0;cursor:pointer;border:1px solid rgba(148,184,218,.2);transition:background .2s ease,border-color .2s ease}
.toggle:after{content:"";position:absolute;top:3px;left:3px;width:19px;height:19px;border-radius:50%;background:#8795AB;box-shadow:0 2px 6px rgba(0,0,0,.35);transition:left .2s ease,background .2s ease}
.toggle.on{border-color:var(--accent)!important;background:linear-gradient(135deg,#FF9B2E,#FF6A00)!important;box-shadow:0 0 14px var(--accent-glow)}
.toggle.on:after{left:24px;background:#06090E!important}
.set-expand{display:none;padding:4px 2px}.set-expand.open{display:block}
.set-input{width:100%;padding:11px 14px;border-radius:12px;border:1px solid rgba(148,184,218,.22);background:var(--bg-elev);color:#fff;font-size:13.5px;outline:none;margin:4px 0;user-select:text;-webkit-user-select:text;transition:border-color .16s ease}
.set-input:focus{border-color:var(--accent)}
.set-btn{width:100%;padding:12px;border:0;border-radius:12px;background:linear-gradient(135deg,#FF9B2E,#FF6A00)!important;color:#06090E!important;font-weight:800;font-size:13.5px;cursor:pointer;margin-top:4px;box-shadow:0 6px 18px var(--accent-glow)}
.pl-item{display:flex;align-items:center;gap:6px;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:12px;padding:10px 12px;margin-top:6px;flex-wrap:wrap}
.pl-item b{flex:1;min-width:0;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0;color:#fff}
.pl-item button{border:0;padding:6px 10px;border-radius:999px;font-size:11px;font-weight:800;cursor:pointer;flex-shrink:0}
.pl-item .view{background:#F5F8FC!important;color:#06090E!important}
.pl-item .edit{background:var(--bg-pill)!important;color:var(--accent-bright)!important;border:1px solid var(--border-subtle)}
.pl-item .del{background:#2D1418;color:#FF7D85;border:1px solid #4E2229}
.edit-box{width:100%;display:flex;flex-direction:column;gap:6px;margin-top:8px}

/* ABOUT OVERLAY */
#aboutOverlay{display:none;position:fixed;inset:0;background:radial-gradient(ellipse 80% 40% at 50% 10%,rgba(255,122,0,.14),transparent 60%),var(--bg-main);z-index:3000;flex-direction:column;overflow-y:auto}
#aboutOverlay.open{display:flex}
.about-head{display:flex;align-items:center;gap:12px;padding:14px;border-bottom:1px solid var(--border-subtle)}
.about-head button{width:38px;height:38px;min-width:38px;border-radius:12px;border:1px solid var(--border-subtle);background:var(--bg-elev);display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer}
.about-head button svg{width:17px;height:17px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.about-head h2{font-size:19px;font-weight:800;color:#fff}
.about-body{padding:24px 18px 34px;text-align:center;display:flex;flex-direction:column;align-items:center;max-width:460px;width:100%;margin:0 auto}
.about-logo{width:96px;height:96px;border-radius:24px;background:linear-gradient(145deg,#151F2E,#0C121C);display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,122,0,.38);margin:4px 0 14px;overflow:hidden;padding:8px;box-shadow:0 16px 36px rgba(0,0,0,.55),0 0 24px rgba(255,122,0,.15)}
.about-logo img{width:100%;height:100%;object-fit:contain;display:block}
.about-body h1{font-size:27px;font-weight:900;color:#fff}.about-body h1 span{color:var(--accent)!important;text-shadow:0 0 18px var(--accent-glow)}
.about-body .ver{color:var(--text-secondary);font-size:13px;margin-top:4px;font-weight:600}
.about-info{margin-top:18px;width:100%;background:linear-gradient(150deg,#121B2A,#0C121C);border:1px solid var(--border-subtle);border-radius:16px;padding:16px;text-align:center;box-shadow:0 8px 22px rgba(0,0,0,.35)}
.about-info b{font-size:14.5px;display:block;line-height:1.65;color:#fff}
.about-info span{font-size:13px;color:var(--text-secondary);display:block;line-height:1.6}
.about-thanks{margin-top:18px}
.about-thanks b{font-size:14.5px;color:#fff}
.about-thanks p{font-size:13px;color:var(--text-secondary);line-height:1.6;margin-top:6px}
.about-btn{width:100%;max-width:360px;padding:12.5px 14px;border:0;border-radius:13px;background:linear-gradient(135deg,#FF9B2E,#FF6A00)!important;color:#06090E!important;font-weight:800;font-size:13.5px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:10px;box-shadow:0 6px 20px var(--accent-glow);transition:transform .14s ease}
.about-btn:active{transform:scale(.97)}
.about-copy{margin-top:20px;color:var(--text-muted);font-size:12px}

/* POPUPS, NOTIFICATIONS & ADMIN OVERLAY */
#telePopup,#installPopup,#notifOverlay{display:none;position:fixed;inset:0;background:rgba(4,7,12,.85);backdrop-filter:blur(10px);z-index:99999;align-items:center;justify-content:center;padding:20px}
#telePopup.open,#installPopup.open,#notifOverlay.open{display:flex}
.tele-card,.install-card,.notif-sheet{background:linear-gradient(165deg,#151F30 0%,#0D131E 68%,#090E17 100%);border:1px solid rgba(148,184,218,.18);border-radius:22px;padding:22px 18px 18px;width:100%;max-width:365px;position:relative;text-align:center;box-shadow:0 26px 64px rgba(0,0,0,.75),inset 0 1px 0 rgba(255,255,255,.08)}
#telePopupCloseX,#installPopupCloseX{position:absolute;top:12px;right:12px;width:30px;height:30px;border-radius:50%;border:1px solid var(--border-subtle);background:var(--bg-elev);color:var(--text-secondary);font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.t-ico{width:56px;height:56px;border-radius:17px;background:linear-gradient(135deg,rgba(24,210,255,.20),rgba(2,136,209,.12));border:1px solid rgba(24,210,255,.35);display:flex;align-items:center;justify-content:center;margin:0 auto 12px}
.t-ico svg{width:27px;height:27px;fill:#29B6F6}
.tele-card b,.install-card b{display:block;font-size:18.5px;font-weight:800;color:#fff;margin-bottom:6px}
.tele-card p,.install-card p{font-size:13px;color:var(--text-secondary);line-height:1.55;margin-bottom:16px}
.t-join,.inst-install{width:100%;padding:12.5px;border:0;border-radius:13px;background:linear-gradient(135deg,#FF9B2E,#FF6A00);color:#06090E;font-weight:800;font-size:14px;cursor:pointer;box-shadow:0 6px 22px var(--accent-glow);transition:transform .14s ease}
.t-join:active,.inst-install:active{transform:scale(.97)}
.t-close,.inst-later{width:100%;padding:10px;border:0;background:transparent;color:var(--text-muted);font-weight:700;font-size:13px;cursor:pointer;margin-top:6px}
.inst-handle{width:38px;height:4px;border-radius:999px;background:rgba(148,184,218,.25);margin:0 auto 12px}
.inst-logo{width:70px;height:70px;border-radius:18px;overflow:hidden;margin:0 auto 10px;border:1px solid rgba(255,122,0,.38);background:var(--bg-elev);padding:5px}
.inst-logo img{width:100%;height:100%;object-fit:contain}
.inst-badge{display:inline-block;font-size:10px;font-weight:800;letter-spacing:1.2px;color:var(--accent-bright);background:var(--accent-soft);border:1px solid rgba(255,122,0,.35);padding:4px 11px;border-radius:999px;margin-bottom:8px}
.inst-features{display:flex;justify-content:center;gap:6px;flex-wrap:wrap;margin-bottom:14px}
.inst-features span{font-size:11px;font-weight:700;color:#E8EEF8;background:var(--bg-pill);padding:5px 10px;border-radius:999px;border:1px solid var(--border-subtle)}
.inst-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:14px;text-align:center}
.inst-steps div{background:var(--bg-elev);border:1px solid var(--border-subtle);border-radius:12px;padding:9px 6px;font-size:11px;font-weight:700;color:#fff}
.inst-steps div span{display:inline-flex;width:20px;height:20px;border-radius:50%;background:linear-gradient(135deg,#FF9B2E,#FF6A00);color:#06090E;font-weight:900;font-size:11px;align-items:center;justify-content:center;margin-bottom:4px}
.inst-steps div small{display:block;font-size:8.5px;color:var(--text-muted);margin-top:3px;letter-spacing:.6px}

.notif-sheet{text-align:left;max-height:78vh;display:flex;flex-direction:column}
.notif-head{display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;border-bottom:1px solid var(--border-subtle)}
.notif-head h3{font-size:17px;font-weight:800;color:#fff}
.notif-head h3 small{display:block;font-size:11.5px;font-weight:500;color:var(--text-secondary);margin-top:2px}
.notif-head button{width:32px;height:32px;border-radius:10px;border:1px solid var(--border-subtle);background:var(--bg-elev);color:#fff;cursor:pointer}
.notif-list{overflow-y:auto;padding-top:10px;display:flex;flex-direction:column;gap:8px}
.notif-item{background:var(--bg-elev);border:1px solid var(--border-subtle);border-radius:13px;padding:11px 13px}
.notif-item b{display:block;font-size:13.5px;color:#fff;margin-bottom:3px}
.notif-item p{font-size:12.5px;color:var(--text-secondary);line-height:1.45}

#adminOverlay{display:none;position:fixed;inset:0;background:var(--bg-main);z-index:99999;flex-direction:column}
#adminOverlay.open{display:flex}
#adminTop{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:var(--bg-elev);border-bottom:1px solid var(--border-subtle)}
#adminTop b{font-size:15px;color:#fff}
#adminCloseBtn{padding:7px 14px;border-radius:10px;border:1px solid rgba(255,42,75,.42);background:rgba(255,42,75,.16);color:#FF8B9C;font-weight:800;font-size:12px;cursor:pointer}
#adminFrame{flex:1;width:100%;border:0;background:#fff}

/* FLOATING DOCK NAVIGATION */
#bottomNav{position:fixed;bottom:10px;left:12px;right:12px;z-index:500;background:rgba(10,15,24,.90);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(148,184,218,.15);border-radius:20px;box-shadow:0 12px 32px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.07);display:flex;gap:6px;padding:5px calc(5px + env(safe-area-inset-bottom))}
.bnav{position:relative;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:7px 4px;border-radius:15px;cursor:pointer;border:1px solid transparent;background:transparent;color:var(--text-muted);min-height:48px;transition:all .18s cubic-bezier(.22,1,.36,1)}
.bnav:hover{color:#DCE6F4}
.bnav .b-ico svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.95;stroke-linecap:round;stroke-linejoin:round}
.bnav .b-txt{font-size:11px;font-weight:700}
.bnav.active{color:#FFFFFF!important;background:linear-gradient(150deg,rgba(255,122,0,.24),rgba(255,122,0,.07))!important;border-color:rgba(255,122,0,.42);box-shadow:0 4px 16px rgba(255,122,0,.16)}
.bnav.active::after{content:"";width:18px;height:2.5px;border-radius:999px;background:var(--accent-bright);box-shadow:0 0 10px var(--accent-glow);margin-top:1px}
.bnav.active .b-ico svg{stroke:var(--accent-bright)!important;filter:drop-shadow(0 0 8px rgba(255,122,0,.45))}
.tele{display:none!important}

@media(min-width:768px){
  #bottomNav{max-width:460px;margin:0 auto}
  #grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:12px 16px}
  .card{min-height:84px;padding:12px 14px;gap:14px}
  .card img{width:56px;height:56px;min-width:56px}
  .card p{font-size:14.5px}
  .cat-box{min-height:82px;padding:14px 16px}
  .cat-box .cat-name{font-size:15px}
  .cat-box .cat-count{font-size:12.5px;padding:5px 11px}
  #matchesGrid{grid-template-columns:repeat(2,1fr);gap:13px}
}
@media(min-width:1024px){
  #grid{grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:14px;padding:14px 18px}
  .card{min-height:92px;padding:14px 16px;gap:14px}
  .card img{width:62px;height:62px;min-width:62px}
  .card p{font-size:15px}
  .cat-box{min-height:88px;padding:16px 18px}
  .cat-box .cat-name{font-size:15.5px}
  body.view-compact #grid{grid-template-columns:repeat(6,minmax(0,1fr))!important}
}
</style>
<div id="searchOverlay"><button id="searchBack"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button><div id="searchPill"><input id="search" placeholder="Search Channel..." autocomplete="off"><button id="searchClear"><svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg></button></div></div>
<div id="searchCountBar"><span id="searchCount"></span></div>
<div id="noticeBar"></div>
<div class="sticky"><header><div class="header-top"><div class="logo" id="logoTap"><div class="logo-text"><div class="name">BDTV<i>LIVE</i></div><div class="tag" id="taglineEl">LIVE TV • BANGLADESH</div></div></div><div class="top-actions"><button class="icon-btn" id="searchBtn"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg></button><button class="icon-btn" id="viewBtn"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></button><button class="icon-btn" id="headerBellBtn"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg><span id="notifBadge">0</span></button><button class="icon-btn" id="settingsBtn"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33h0a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51h0a1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82v0a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg></button></div></div></header></div>
<div class="desktop-wrap"><div id="cats"></div><div id="mainCol"><div id="scrollArea"><div id="heroBanner"><b id="heroTitleEl"></b><span id="heroSubEl"></span></div><section id="matchesSection"><div class="matches-head"><strong>LIVE & UPCOMING MATCHES</strong><span id="matchesCount"></span></div><div id="matchesGrid"></div></section><div id="homeEmpty"><b>No Live / Upcoming Match Right Now</b><span>Showing all channels below</span><br><button onclick="switchTab('home')">All TV</button></div><div id="featured"><div style="font-size:11px;color:#FFA43B;font-weight:800;letter-spacing:.9px">● FEATURED LIVE</div><b id="featName"></b><span style="font-size:11.5px;color:#CBD5E1;display:inline-block;margin-top:4px">Watch Now →</span></div><div id="grid"></div><div id="adsBanner" onclick="if(window._adLink) window.open(window._adLink,'_blank')"><img id="adsImg" src=""><small>ADVERTISEMENT</small></div><div id="loadMoreWrap"><button id="loadMoreBtn" onclick="loadMore()">Load More ↓</button></div></div></div></div>
<div id="toast"></div>
<div id="telePopup"><div class="tele-card"><button id="telePopupCloseX">✕</button><div class="t-ico"><svg viewBox="0 0 24 24"><path d="M9.04 15.31l-.38 5.32c.54 0 .78-.23 1.06-.5l2.55-2.44 5.28 3.87c.97.53 1.66.25 1.92-.9L24 3.6c.1-.9-.32-1.38-1.1-1.12L1.5 10.2c-.9.35-.88 1.45.14 1.72l5.48 1.71 12.66-8.04c.6-.36 1.14-.17.7.23L9.04 15.31z"/></svg></div><b id="telePopupTitle">Telegram এ জয়েন করো</b><p id="telePopupDesc">নতুন ম্যাচ আর আপডেট সবার আগে পেতে Telegram এ জয়েন করো</p><button class="t-join" id="telePopupJoin">Join Now →</button><button class="t-close" id="telePopupLater">পরে দেখবো</button></div></div>
<div id="installPopup"><div class="install-card"><div class="inst-handle"></div><button id="installPopupCloseX">✕</button><div class="inst-logo"><img src="https://i.postimg.cc/VkL1nvbv/testbdtvlive.jpg" alt="BDTVLIVE"></div><div class="inst-badge">✦ FREE • NO ADS • FAST</div><b>Install BDTVLIVE</b><p>Fast & Full-Screen Experience<br>Live TV, Sports & Events in One App</p><div class="inst-features"><span>⚡ Fast</span><span>📺 Full Screen</span><span>🔔 Live Updates</span></div><div class="inst-steps"><div><span>1</span> Tap Install <small>STEP 1</small></div><div><span>2</span> Tap ⋮ Menu <small>STEP 2</small></div><div><span>3</span> Tap Add to Home Screen <small>DONE</small></div></div><button class="inst-install" id="installPopupInstallBtn">⬇ Install App</button><button class="inst-later" id="installPopupLaterBtn">Later</button></div></div>
<div id="notifOverlay"><div class="notif-sheet"><div class="notif-head"><h3>Notifications<small>Latest updates & matches</small></h3><button onclick="document.getElementById('notifOverlay').classList.remove('open')">✕</button></div><div class="notif-list" id="notifList"></div></div></div>
<div id="adminOverlay"><div id="adminTop"><b>🛡️ Admin Panel</b><button id="adminCloseBtn">✕ Close</button></div><iframe id="adminFrame" allow="clipboard-write"></iframe></div>
<div id="settingsOverlay"><div class="set-head"><button class="set-back" id="settingsBackBtn"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button><h2>Settings</h2></div><div class="set-body">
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
</div></div>
<div id="aboutOverlay"><div class="about-head"><button class="set-back" id="aboutBackBtn"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button><h2>About</h2></div><div class="about-body"><div class="about-logo"><img id="aboutLogoImg" src=""></div><h1>BDTV<span>LIVE</span></h1><div class="ver">Version 1.0</div><div class="about-info"><b>Developed By : BDDEVELOPER Team</b><span>App : BDDEVELOPER</span><span>Dhaka, Bangladesh</span></div><div class="about-thanks"><b>Thanks for using BDTVLIVE.</b><p>Join Telegram for updates & support.</p></div><button class="about-btn" id="aboutTeleBtn">Join our Telegram</button><button class="about-btn" id="aboutShareBtn">Share this app</button><div class="about-copy">© 2026 BDTVLIVE. All rights reserved.</div></div></div>
<a class="tele" id="teleBtn" href="https://t.me/bdtvlive" target="_blank" rel="noopener"></a>
<nav id="bottomNav"><button class="bnav active" id="navEvents" onclick="switchTab('events')"><span class="b-ico"><svg viewBox="0 0 24 24"><path d="M8 4h8v5a4 4 0 01-8 0V4z"/><path d="M8 6H5a3 3 0 003 5M16 6h3a3 3 0 01-3 5"/><path d="M12 13v4M8 20h8M10 17h4"/></svg></span><span class="b-txt">Events</span></button><button class="bnav" id="navHome" onclick="switchTab('home')"><span class="b-ico"><svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg></span><span class="b-txt">Home</span></button><button class="bnav" id="navCategory" onclick="switchTab('category')"><span class="b-ico"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></span><span class="b-txt">Categories</span></button></nav>
`;
const ABOUT_LOGO_URL='https://i.postimg.cc/VkL1nvbv/testbdtvlive.jpg';
const ADMIN_PANEL_URL='https://rsgoadmin.bestiptv-pro.workers.dev/';
const SITE_URL='https://bdtvlive.pages.dev';
const DEFAULT={siteName:'BDTVLIVE',tagline:'LIVE TV • BANGLADESH',telegram:'https://t.me/bdtvlive',searchPh:'Search Channel...',proxyUrl:'',notice:'',showNotice:false,featName:'',featUrl:'',featDrm:'',featLicense:'',featKeyId:'',featKey:'',featToken:'',showFeat:false,playlists:[],quality:'auto',themeColor:'#FF7A00',bgColor:'#0A0F0D',heroTitle:'',heroSub:'',showHero:false,showLiveSec:true,showChanSec:true,adsOn:false,adImg:'',adLink:'',telePopup:true,popupTitle:'Telegram এ জয়েন করো',popupBtn:'Join Now →',waterMark:true,waterText:'BDTVLIVE'};
const DEFAULT_CAT_LOGO='https://cdn-icons-png.flaticon.com/512/1179/1179069.png';
const PROXY_BASE_FALLBACK='https://api.allorigins.win/raw?url=';
const CONFIG_URL='https://raw.githubusercontent.com/mangoliv/rriptv/main/data/config.json';
const SPORTS_DATA_URL='https://raw.githubusercontent.com/sm-monirulislam/Upcoming-and-Live-Sports-Data/refs/heads/main/Sports_data.json';
let _cloudLoaded=false,_cloudPromise=null;
async function fetchWithTimeout(url,ms=9000){const c=new AbortController();const t=setTimeout(()=>c.abort(),ms);try{const r=await fetch(url,{signal:c.signal,cache:'no-store'});clearTimeout(t);if(!r.ok)throw new Error('HTTP '+r.status);return r}catch(e){clearTimeout(t);throw e}}
async function loadCloudConfig(force=false){if(_cloudLoaded&&!force)return true;if(_cloudPromise&&!force)return _cloudPromise;_cloudPromise=(async()=>{try{const r=await fetchWithTimeout(CONFIG_URL+'?t='+Date.now(),12000);const cloud=await r.json();if(!cloud||typeof cloud!=='object'||Array.isArray(cloud))throw new Error('Invalid');if(Array.isArray(cloud.playlists)&&cloud.playlists.length)CFG.playlists=cloud.playlists.filter(p=>p&&typeof p.url==='string'&&p.url.trim());if(Array.isArray(cloud.matches))window._cloudMatches=cloud.matches;if(Array.isArray(cloud.notis)&&cloud.notis.length)window._cloudNotis=cloud.notis;if(Array.isArray(cloud.notifications)&&cloud.notifications.length)window._cloudNotis=cloud.notifications;['siteName','tagline','telegram','notice','showNotice','featName','featUrl','featDrm','featLicense','featKeyId','featKey','featToken','showFeat','quality','themeColor','bgColor','heroTitle','heroSub','showHero','showLiveSec','showChanSec','adsOn','adImg','adLink','telePopup','popupTitle','popupBtn','waterMark','waterText'].forEach(k=>{if(cloud[k]!==undefined&&cloud[k]!==null&&cloud[k]!=='')CFG[k]=cloud[k]});try{localStorage.setItem('bdtvlive_config',JSON.stringify(CFG))}catch(e){}_cloudLoaded=true;return true}catch(e){return false}finally{_cloudPromise=null}})();return _cloudPromise}
function applyTheme(){try{const c=CFG.themeColor||'#FF7A00';let st=document.getElementById('themeStyle');if(!st){st=document.createElement('style');st.id='themeStyle';document.head.appendChild(st)}st.textContent=':root{--accent:'+c+'} .logo-text .name i{color:'+c+'!important} .about-body h1 span{color:'+c+'!important} .toggle.on{border-color:'+c+'!important;background:'+c+'!important}'}catch(e){}}
function applyCloudUI(){try{document.getElementById('taglineEl').textContent=CFG.tagline;document.getElementById('teleBtn').href=CFG.telegram;if(CFG.showNotice&&CFG.notice){const n=document.getElementById('noticeBar');n.textContent=CFG.notice;n.style.display='block'}if(CFG.showFeat&&CFG.featName){document.getElementById('featured').style.display='block';document.getElementById('featName').textContent=CFG.featName}applyTheme();const hero=document.getElementById('heroBanner');if(hero&&CFG.showHero!==false&&CFG.heroTitle){hero.classList.add('show');document.getElementById('heroTitleEl').textContent=CFG.heroTitle;document.getElementById('heroSubEl').textContent=CFG.heroSub||''}else if(hero)hero.classList.remove('show');const ads=document.getElementById('adsBanner');if(ads&&CFG.adsOn&&CFG.adImg){ads.classList.add('show');document.getElementById('adsImg').src=CFG.adImg;window._adLink=CFG.adLink||CFG.telegram}else if(ads)ads.classList.remove('show');const _tc=parseInt(localStorage.getItem('bdtvlive_tele_closed')||'0');if(CFG.telePopup!==false&&CFG.popupTitle&&!sessionStorage.getItem('bdtvlive_tele_shown')&&Date.now()-_tc>86400000){document.getElementById('telePopupTitle').textContent=CFG.popupTitle;document.getElementById('telePopupJoin').textContent=CFG.popupBtn||'Join Now →';void 0}}catch(e){}}
let saved=null;try{saved=JSON.parse(localStorage.getItem('bdtvlive_config')||'null')}catch(e){}
if(!saved||!Array.isArray(saved.playlists))saved=null;
const CFG={...DEFAULT,...(saved||{})};CFG.searchPh='Search Channel...';
try{document.getElementById('taglineEl').textContent=CFG.tagline;document.getElementById('teleBtn').href=CFG.telegram;document.getElementById('aboutLogoImg').src=ABOUT_LOGO_URL;if(CFG.showNotice&&CFG.notice){const n=document.getElementById('noticeBar');n.textContent=CFG.notice;n.style.display='block'}if(CFG.showFeat&&CFG.featName){document.getElementById('featured').style.display='block';document.getElementById('featName').textContent=CFG.featName}applyTheme();applyCloudUI()}catch(e){}
function getInitialTab(){
  try{
    const h=(location.hash||'').replace('#','').toLowerCase();
    const p=new URLSearchParams(location.search).get('tab');
    const t=(p||h||'').toLowerCase();
    if(t==='home'||t==='tv'||t==='channels') return 'home';
    if(t==='category'||t==='categories') return 'category';
  }catch(e){}
  return 'events';
}
let all=[],cat='All',currentTab=getInitialTab(),_catCache=null,visibleCount=60,currentFiltered=[],allMatches=[],categoryHomeMode=(currentTab==='category'),currentGroupFilter=null,selectedPlaylistName='All',isPlaylistLoading=true;
let currentView=localStorage.getItem('bdtvlive_view')||'grid',tvMode=localStorage.getItem('bdtvlive_tv_mode')==='1',eventsMode=localStorage.getItem('bdtvlive_events_mode')!=='0';
function isSearchOpen(){return document.getElementById('searchOverlay')?.classList.contains('open')}
function getSearchQ(){return (document.getElementById('search')?.value||'').trim().toLowerCase()}
let _toastT=null;function showToast(m){const t=document.getElementById('toast');if(!t)return;t.textContent=m;t.classList.add('show');clearTimeout(_toastT);_toastT=setTimeout(()=>t.classList.remove('show'),2800)}
function applyView(){document.body.classList.remove('view-grid','view-list','view-compact');document.body.classList.add('view-'+currentView);localStorage.setItem('bdtvlive_view',currentView)}
function applyModes(){document.getElementById('tvModeToggle')?.classList.toggle('on',tvMode);document.getElementById('eventsModeToggle')?.classList.toggle('on',eventsMode);const ev=document.getElementById('navEvents');if(ev)ev.style.display=eventsMode?'flex':'none';if(tvMode)document.body.classList.add('view-list');else applyView()}
function getFav(){try{return JSON.parse(localStorage.getItem('bdtvlive_fav')||'[]')}catch(e){return[]}}
function isFav(u){return getFav().some(x=>x.url===u)}
function toggleFav(ch){try{let f=getFav();if(f.some(x=>x.url===ch.url))f=f.filter(x=>x.url!==ch.url);else f.unshift({url:ch.url,name:ch.name,logo:ch.logo||'',source:ch.source||'',group:ch.group||''});localStorage.setItem('bdtvlive_fav',JSON.stringify(f));return true}catch(e){return false}}
function getRecent(){try{return JSON.parse(localStorage.getItem('bdtvlive_recent')||'[]')}catch(e){return[]}}
function saveRecent(ch){try{let r=getRecent().filter(x=>x.url!==ch.url);r.unshift({url:ch.url,name:ch.name,logo:ch.logo||'',source:ch.source||'',group:ch.group||''});localStorage.setItem('bdtvlive_recent',JSON.stringify(r.slice(0,50)))}catch(e){}}
function getCustomPl(){try{return JSON.parse(localStorage.getItem('bdtvlive_custom_playlists')||'[]')}catch(e){return[]}}
function saveCustomPl(l){localStorage.setItem('bdtvlive_custom_playlists',JSON.stringify(l))}
function pushBackState(t){try{history.pushState({t},'')}catch(e){}}
function switchTab(tab,keepSearch=false){
if(isSearchOpen()){document.getElementById('searchOverlay').classList.remove('open');document.body.classList.remove('search-open');document.getElementById('search').value='';const cb=document.getElementById('searchCountBar');if(cb)cb.style.display='none'}
if(tab==='events'&&!eventsMode){showToast('Events Mode OFF');tab='home'}currentTab=tab;categoryHomeMode=(tab==='category');if(tab!=='category')currentGroupFilter=null;if(!keepSearch){document.getElementById('search').value='';const cb2=document.getElementById('searchCountBar');if(cb2)cb2.style.display='none'}document.querySelectorAll('.bnav').forEach(b=>b.classList.remove('active'));const btn=tab==='events'?document.getElementById('navEvents'):tab==='home'?document.getElementById('navHome'):document.getElementById('navCategory');if(btn)btn.classList.add('active');if(tab==='home')cat='All';
const gridEl=document.getElementById('grid');if(gridEl)gridEl.style.display=tab==='events'?'none':'grid';
renderGrid(true);renderMatches();const sa=document.getElementById('scrollArea');if(sa)sa.scrollTop=0;window.scrollTo({top:0})}
function normName(s){return String(s||'').toLowerCase().trim().replace(/\s+/g,' ')}
function cleanGroupName(g){return String(g||'General').trim()||'General'}
function isGenericGroup(g){const n=normName(g);return !n||['general','all','undefined','live tv','tv'].includes(n)}
function parseSportsTime(s){
  if(!s) return '';
  s=String(s).trim();
  try{
    const mm=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?$/i);
    if(mm){
      let d=parseInt(mm[1]),mo=parseInt(mm[2])-1,y=parseInt(mm[3]);
      let h=parseInt(mm[4]),mi=parseInt(mm[5]),sec=parseInt(mm[6]||'0');
      const ap=(mm[7]||'').toUpperCase();
      if(ap==='PM'&&h<12) h+=12;
      if(ap==='AM'&&h===12) h=0;
      return new Date(y,mo,d,h,mi,sec).toISOString();
    }
    if(s.includes(' ')&&!s.includes('T')) s=s.replace(' ','T');
    const dt=new Date(s);
    if(!isNaN(dt.getTime())) return dt.toISOString();
  }catch(e){}
  return '';
}
function normalizeMatch(r){
  if(!r||typeof r!=='object') return null;
  const m={...r};
  const info=r.eventInfo||r.eventinfo||r.info||{};
  m.name=String(r.event_name||info.eventName||info.event_name||r.name||r.title||r.match||'').trim();
  if(!m.name) return null;
  m.teamA=String(info.teamA||r.teamA||r.team1||r.homeTeam||'').trim();
  m.teamB=String(info.teamB||r.teamB||r.team2||r.awayTeam||'').trim();
  if(!m.teamA||!m.teamB){
    const p=m.name.split(/\s+(?:vs\.?|v\.?|versus)\s+/i);
    if(p.length>=2){ if(!m.teamA) m.teamA=p[0].trim(); if(!m.teamB) m.teamB=p.slice(1).join(' vs ').trim(); }
  }
  if(!m.teamA) m.teamA=m.name;
  if(!m.teamB) m.teamB='';
  m.teamALogo=info.teamAFlag||info.teamA_logo||r.teamALogo||r.team1_logo||r.logoA||r.homeLogo||'';
  m.teamBLogo=info.teamBFlag||info.teamB_logo||r.teamBLogo||r.team2_logo||r.logoB||r.awayLogo||'';
  m.matchType=r.Category||r.category||r.matchType||info.category||'Cricket';
  m.category=m.matchType;
  let rawStart=info.startTime||r.startTime||r.start_time||r.start||r.date||r.time||'';
  m.startTime=parseSportsTime(rawStart);
  let rawEnd=r.endTime||r.end_time||r.end||'';
  if(rawEnd) m.endTime=parseSportsTime(rawEnd);
  else if(m.startTime) m.endTime=new Date(new Date(m.startTime).getTime()+4*3600000).toISOString();
  else m.endTime='';
  const streams=Array.isArray(r.streams)?r.streams:[];
  const good=streams.find(s=>s&&(s.stream_url||s.url||s.src)&&String(s.stream_url||s.url||s.src).trim().startsWith('http'));
  m.streams=streams.filter(s=>s&&(s.stream_url||s.url||s.src)&&String(s.stream_url||s.url||s.src).trim());
  m.url=String((good&&(good.stream_url||good.url||good.src))||r.url||r.stream_url||'').trim();
  if(good){ m.streamReferer=good.referer||''; m.streamUA=good.user_agent||good.userAgent||''; m.streamName=good.channel_name||''; }
  m.status=String(r.status||'').toUpperCase();
  return m;
}
function getMatchState(m){
  const now=Date.now();
  const s=Date.parse(m.startTime||'');
  const e=Date.parse(m.endTime||'');
  if(m.status==='LIVE') return 'live';
  if(Number.isFinite(e)&&e>0&&now>=e) return 'expired';
  if(Number.isFinite(s)&&s>0&&now<s) return 'upcoming';
  return 'live';
}
function getBadgeInfo(m,state){if(state==='live')return{txt:'LIVE',cls:'live'};const t=Date.parse(m.startTime||'');if(!Number.isFinite(t))return{txt:'UPCOMING',cls:'upcoming'};const diff=t-Date.now();const now=new Date();const st=new Date(t);if(diff<=3600000&&diff>=0)return{txt:'STARTING SOON',cls:'soon'};if(now.toDateString()===st.toDateString())return{txt:'TODAY',cls:'today'};const tm=new Date(now);tm.setDate(now.getDate()+1);if(tm.toDateString()===st.toDateString())return{txt:'TOMORROW',cls:'tomorrow'};return{txt:'UPCOMING',cls:'upcoming'}}
function fmtMatchTime(v){const d=new Date(v);if(!Number.isFinite(d.getTime()))return 'Time Not Set';return d.toLocaleString('en-GB',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:true})}
function matchCountdown(m){const t=Date.parse(m.startTime||'');if(!Number.isFinite(t))return'';let sec=Math.max(0,Math.floor((t-Date.now())/1000));const d=Math.floor(sec/86400);sec%=86400;const h=Math.floor(sec/3600);sec%=3600;const mi=Math.floor(sec/60);sec%=60;return((d?d+'d ':'')+String(h).padStart(2,'0')+':'+String(mi).padStart(2,'0')+':'+String(sec).padStart(2,'0'))}
function getSportInfo(m){const t=String((m.matchType||'')+' '+(m.category||'')+' '+(m.name||'')).toLowerCase();if(t.includes('football')||t.includes('soccer'))return{ico:'⚽',label:'Football'};if(t.includes('tennis'))return{ico:'🎾',label:'Tennis'};if(t.includes('basketball'))return{ico:'🏀',label:'Basketball'};if(t.includes('hockey'))return{ico:'🏑',label:'Hockey'};if(t.includes('boxing')||t.includes('wwe')||t.includes('smack'))return{ico:'🥊',label:'Boxing'};return{ico:'🏏',label:'Cricket'}}
function teamNode(name,logo){const w=document.createElement('div');w.className='match-team';const ln=name||'Team';let el;if(logo){const img=document.createElement('img');img.src=logo;img.alt=ln;img.loading='lazy';img.onerror=function(){this.remove();const fb=document.createElement('div');fb.className='team-fallback';fb.textContent=ln.trim().slice(0,2).toUpperCase();w.appendChild(fb)};el=img}else{el=document.createElement('div');el.className='team-fallback';el.textContent=ln.trim().slice(0,2).toUpperCase()}const lb=document.createElement('b');lb.textContent=ln;w.append(el,lb);return w}
function openMatch(m,idx){
  if(!m.url){document.getElementById('search').value=m.teamA||m.name;switchTab('home');renderGrid(true);showToast('Search: '+(m.teamA||m.name));return;}
  try{localStorage.setItem('bdtvlive_sports_match',JSON.stringify({name:m.name,streams:m.streams||[{stream_url:m.url}],savedAt:Date.now()}))}catch(e){}
  let s0 = (Array.isArray(m.streams) && m.streams[0]) ? m.streams[0] : {};
  let drmObj = { drm: s0.drm || m.drm || '', license: s0.license || m.license || '', keyId: s0.keyId || s0.kid || m.keyId || m.kid || '', key: s0.key || s0.k || m.key || m.k || '', token: s0.token || m.token || '', headers: s0.headers || m.headers || '' };
  if(drmObj.keyId && drmObj.keyId.includes(':') && !drmObj.key){ let parts=drmObj.keyId.split(':'); drmObj.keyId=parts[0]; drmObj.key=parts[1]; }
  const p=new URLSearchParams({url:m.url,name:m.name,src:'Live Sports',group:m.matchType||m.category||'Sports',serial:String((idx||0)+1),fs:'1',water:CFG.waterMark?'1':'0',waterText:CFG.waterText||'BDTVLIVE'});
  if(drmObj.drm) p.set('drm',drmObj.drm);
  if(drmObj.license) p.set('license',drmObj.license);
  if(drmObj.keyId) p.set('keyId',drmObj.keyId);
  if(drmObj.key) p.set('key',drmObj.key);
  if(drmObj.token) p.set('token',drmObj.token);
  if(drmObj.headers) p.set('headers',drmObj.headers);
  location.href='player.html?'+p.toString();
}
function openCh(u,n,s,g,serial){
  const ch=all.find(x=>x.url===u)||{};
  saveRecent({url:u,name:n,logo:ch.logo||'',source:s,group:g});
  const params=new URLSearchParams({url:u,name:n,src:s,group:g,serial:String(serial||1),fs:'1',quality:CFG.quality||'auto',water:CFG.waterMark?'1':'0',waterText:CFG.waterText||'BDTVLIVE'});
  if(ch.drm)params.set('drm',ch.drm);
  if(ch.license)params.set('license',ch.license);
  if(ch.keyId)params.set('keyId',ch.keyId);
  if(ch.key)params.set('key',ch.key);
  if(ch.token)params.set('token',ch.token);
  if(ch.headers)params.set('headers',ch.headers);
  location.href='player.html?'+params.toString();
}
let _autoMatchesCache=[];
async function fetchAutoMatches(){
  try{
    let d=null;
    try{ const r=await fetch('/api/sports_data',{cache:'no-store'}); if(r.ok) d=await r.json(); }catch(e){}
    if(!d||(Array.isArray(d)&&!d.length)){
      const r2=await fetch(SPORTS_DATA_URL+'?t='+Date.now(),{cache:'no-store'});
      d=await r2.json();
    }
    const rawList=Array.isArray(d)?d:(d.matches||d.data||[]);
    _autoMatchesCache=rawList.map(normalizeMatch).filter(Boolean);
    return _autoMatchesCache;
  }catch(e){ return _autoMatchesCache; }
}
let matchesLoading=false,matchesLoadingPromise=null;
async function loadMatches(force=false){
  if(matchesLoadingPromise&&!force)return matchesLoadingPromise;
  matchesLoadingPromise=(async()=>{
    try{
      matchesLoading=true; renderMatches();
      await loadCloudConfig(); applyCloudUI();
      let manual=[];
      if(window._cloudMatches && window._cloudMatches.length){ manual=window._cloudMatches.map(normalizeMatch).filter(Boolean); }
      const auto=await fetchAutoMatches();
      let merged=[...manual];
      auto.forEach(am=>{ if(!merged.some(x=> normName(x.name)===normName(am.name))){ merged.push(am); } });
      allMatches=merged;
    }catch(e){}
    finally{ matchesLoading=false; renderMatches(); matchesLoadingPromise=null; }
  })();
  return matchesLoadingPromise;
}
function renderMatches(){const sec=document.getElementById('matchesSection');const grid=document.getElementById('matchesGrid');const he=document.getElementById('homeEmpty');if(!sec||!grid)return;if(isSearchOpen()){sec.style.display='none';if(he)he.style.display='none';grid.replaceChildren();return}let vis=allMatches.map(normalizeMatch).filter(Boolean).filter(m=>getMatchState(m)!=='expired');vis.sort((a,b)=>{const sa=getMatchState(a),sb=getMatchState(b);if(sa!==sb)return sa==='live'?-1:1;return((Date.parse(a.startTime||'')||0)-(Date.parse(b.startTime||'')||0))});const show=(currentTab==='events')&&eventsMode&&(CFG.showLiveSec!==false);sec.style.display=(show&&vis.length)?'block':'none';if(he)he.style.display='none';const cnt=document.getElementById('matchesCount');if(cnt)cnt.textContent=vis.length?vis.length+' Matches':'';if(matchesLoading&&!vis.length){sec.style.display=show?'block':'none';grid.innerHTML='<div style="padding:20px;text-align:center;color:#94A6BE;background:#0C121B;border:1px solid rgba(148,184,218,.12);border-radius:16px">Loading matches...</div>';return}grid.replaceChildren();vis.forEach((m,idx)=>{const state=getMatchState(m);const card=document.createElement('article');card.className='match-card'+(state==='live'?' is-live':'');card.tabIndex=0;card.addEventListener('click',()=>{if(state==='live'&&m.url)openMatch(m,idx)});const top=document.createElement('div');top.className='match-top';const sp=getSportInfo(m);let tt=m.matchType||m.category||'LIVE SPORTS';tt=tt.replace(/cricket\s*\|\s*/i,'').replace(/football\s*\|\s*/i,'');const se=document.createElement('span');se.className='sport-badge';se.innerHTML='<span>'+sp.ico+'</span><span>'+sp.label+'</span><span class="sp-sub">• '+tt+'</span>';const bi=getBadgeInfo(m,state);const badge=document.createElement('span');badge.className='match-badge '+bi.cls;badge.textContent=bi.txt;top.append(se,badge);const teams=document.createElement('div');teams.className='match-teams';teams.append(teamNode(m.teamA||m.name,m.teamALogo),(()=>{const v=document.createElement('div');v.className='match-vs';v.innerHTML='<span class="vs-txt">VS</span>';return v})(),teamNode(m.teamB||'',m.teamBLogo));const bot=document.createElement('div');bot.className='match-bottom';const tm=document.createElement('div');tm.className='match-time';tm.textContent='Start: '+fmtMatchTime(m.startTime);if(state==='live'){const b=document.createElement('button');b.className='match-action';b.textContent='Watch Live';b.disabled=!m.url;if(!b.disabled)b.addEventListener('click',e=>{e.stopPropagation();openMatch(m,idx)});bot.append(tm,b)}else{const cd=document.createElement('div');cd.className='match-countdown';cd.innerHTML='<small>STARTS IN</small>'+matchCountdown(m);bot.append(tm,cd)}card.append(top,teams,bot);grid.appendChild(card)})}
async function getPlaylistsFromSW(){await loadCloudConfig();const remote=Array.isArray(CFG.playlists)?CFG.playlists.filter(p=>p&&typeof p.url==='string'&&p.url.trim()):[];if(remote.length)return remote;try{const r=await fetchWithTimeout('/api/playlists?t='+Date.now(),7000);const d=await r.json();if(Array.isArray(d)&&d.length)return d.filter(p=>p&&typeof p.url==='string'&&p.url.trim())}catch(e){}return remote}
async function loadOne(p){if(!p||typeof p.url!=='string'||!p.url.trim())return[];const playlistUrl=p.url.trim();const tf=async(u)=>{const r=await fetchWithTimeout(u,6000);const body=await r.text();const parsed=parse(body);if(!parsed.length)throw new Error('Empty');return parsed};try{return await tf(playlistUrl)}catch(e){}try{const proxy=(CFG.proxyUrl||PROXY_BASE_FALLBACK)+encodeURIComponent(playlistUrl);return await tf(proxy)}catch(e){return[]}}
function parse(t){const lines=t.split(/\r?\n/);const out=[];let ch=null;for(const line of lines){const x=line.trim();if(x.startsWith('#EXTINF')){const name=x.split(',').pop().trim();const logo=x.match(/tvg-logo=["']([^"']+)["']/);const group=x.match(/group-title=["']([^"']+)["']/);const drm=x.match(/drm=["']([^"']+)["']/);const license=x.match(/license=["']([^"']+)["']/);const keyId=x.match(/keyId=["']([^"']+)["']/);const key=x.match(/key=["']([^"']+)["']/);const token=x.match(/token=["']([^"']+)["']/);const headers=x.match(/headers=["']([^"']+)["']/);ch={name,logo:logo?logo[1]:'',group:group?group[1]:'General',drm:drm?drm[1]:'',license:license?license[1]:'',keyId:keyId?keyId[1]:'',key:key?key[1]:'',token:token?token[1]:'',headers:headers?headers[1]:''}}else if(/^https?:\/\//i.test(x)&&ch){ch.url=x;out.push(ch);ch=null}}return out}
async function loadAll(){
if(window._bdtvliveLoadAllPromise) return window._bdtvliveLoadAllPromise;
window._bdtvliveLoadAllPromise=(async()=>{
isPlaylistLoading=true; renderGrid();
setTimeout(()=>{ if(isPlaylistLoading){ isPlaylistLoading=false; renderGrid(); } }, 8000);
try{
loadCloudConfig().then(()=>{applyCloudUI()});
loadMatches().catch(()=>{});
const base=await getPlaylistsFromSW();
const custom=getCustomPl();
const combined=[...base,...custom];
const seen=new Set();
CFG.playlists=combined.filter(p=>{const u=String(p?.url||'').trim();if(!u||seen.has(u)) return false; seen.add(u); return true;});
try{localStorage.setItem('bdtvlive_config',JSON.stringify(CFG))}catch(e){}
if(!CFG.playlists.length){ isPlaylistLoading=false; renderGrid(); return; }
CFG.playlists.forEach(p=>{
loadOne(p).then(list=>{
for(const ch of list){
ch.source=p.name||'TV';
const ex=all.find(y=>y.url===ch.url);
if(!ex) all.push(ch);
else{ if(isGenericGroup(ex.group)&&!isGenericGroup(ch.group)) ex.group=ch.group; if(!ex.logo&&ch.logo) ex.logo=ch.logo; }
}
_catCache=null;
isPlaylistLoading=false;
renderGrid(); renderMatches();
}).catch(()=>{ isPlaylistLoading=false; renderGrid(); });
});
}catch(e){ isPlaylistLoading=false; renderGrid(); }
})();
return window._bdtvliveLoadAllPromise;
}
function getGroupCounts(){const map=new Map();all.forEach(c=>{const g=cleanGroupName(c.group);const k=normName(g);if(!map.has(k))map.set(k,{name:g,count:0});map.get(k).count++});return [...map.values()].sort((a,b)=>b.count-a.count)}
function getGroupCountByName(name){return all.filter(c=>normName(cleanGroupName(c.group))===normName(name)).length}
function matchesCat(c,category){return normName(category)==='all'?true:normName(c.source)===normName(category)}
function makeCatCard(name,count,isFavFlag,onClick,hideCount){const box=document.createElement('div');box.className='cat-box';box.tabIndex=0;const n=document.createElement('span');n.className='cat-name'+(isFavFlag?' fav':'');n.textContent=name;const ct=document.createElement('span');ct.className='cat-count';ct.textContent=(hideCount||count==null||count==='')?'':String(count);box.append(n,ct);box.addEventListener('click',()=>{pushBackState('category');onClick()});return box}
function renderCategoryHome(q=''){const grid=document.getElementById('grid');grid.style.display='grid';grid.replaceChildren();const fav=getFav();const allCats=[];allCats.push({name:'All channels',count:all.length,fn:()=>{currentGroupFilter=null;categoryHomeMode=false;cat='All';switchTab('home',true)}});allCats.push({name:'Favorites',count:fav.length||'',fav:true,hide:fav.length===0,fn:()=>{currentGroupFilter='__fav__';categoryHomeMode=false;renderGrid(true)}});const order=['Bangla','English','Hindi','Islamic','Kids','Sports'];const groups=getGroupCounts();const used=new Set(order.map(normName));order.forEach(name=>{const cnt=getGroupCountByName(name);if(cnt>0)allCats.push({name,count:cnt,fn:()=>{currentGroupFilter=name;categoryHomeMode=false;renderGrid(true)}})});groups.forEach(g=>{if(!used.has(normName(g.name)))allCats.push({name:g.name,count:g.count,fn:()=>{currentGroupFilter=g.name;categoryHomeMode=false;renderGrid(true)}})});const filtered=q?allCats.filter(c=>c.name.toLowerCase().trim().startsWith(q)):allCats;if(!filtered.length){grid.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:30px 10px;color:#94A6BE">No category found</div>';allCats.forEach(c=>grid.appendChild(makeCatCard(c.name,c.count,c.fav,c.fn,c.hide)))}else filtered.forEach(c=>grid.appendChild(makeCatCard(c.name,c.count,c.fav,c.fn,c.hide)));document.getElementById('loadMoreWrap').style.display='none'}
function makeChannelCard(c,i){const card=document.createElement('div');card.className='card';card.tabIndex=0;const img=document.createElement('img');img.loading='lazy';img.src=c.logo||DEFAULT_CAT_LOGO;img.onerror=function(){this.onerror=null;this.src=DEFAULT_CAT_LOGO};const txt=document.createElement('div');txt.className='c-txt';const name=document.createElement('p');name.textContent=c.name;txt.append(name);card.append(img,txt);let pressTimer=null,longPressed=false;const startPress=()=>{longPressed=false;pressTimer=setTimeout(()=>{longPressed=true;if(navigator.vibrate)navigator.vibrate([30,40,30]);toggleFav(c);const pop=document.createElement('div');pop.className='fav-pop';pop.textContent=isFav(c.url)?'⭐':'💔';card.appendChild(pop);setTimeout(()=>pop.remove(),650);showToast(isFav(c.url)?'Added to Favorites':'Removed from Favorites')},550)};const endPress=()=>{clearTimeout(pressTimer)};card.addEventListener('touchstart',startPress,{passive:true});card.addEventListener('touchend',endPress,{passive:true});card.addEventListener('touchmove',endPress,{passive:true});card.addEventListener('touchcancel',endPress,{passive:true});card.addEventListener('contextmenu',e=>e.preventDefault());card.addEventListener('click',()=>{if(longPressed)return;openCh(c.url,c.name,c.source||'',c.group||'',i+1)});return card}
function updateSearchCount(){const q=getSearchQ();const bar=document.getElementById('searchCountBar');const el=document.getElementById('searchCount');if(!bar||!el)return;if(!q){bar.style.display='none';return}bar.style.display='block';el.textContent=currentFiltered.length?('🔍 "'+q+'" — '+currentFiltered.length+' found'):'🔍 Searching...'}
function renderGrid(reset=true){
const grid=document.getElementById('grid');const wrap=document.getElementById('loadMoreWrap');const feat=document.getElementById('featured');const q=getSearchQ();
if(isSearchOpen()){
grid.style.display='grid';if(reset)visibleCount=60;
const ms=document.getElementById('matchesSection');if(ms)ms.style.display='none';const he=document.getElementById('homeEmpty');if(he)he.style.display='none';
if(!q){currentFiltered=all;const show=all.slice(0,visibleCount);grid.replaceChildren();show.forEach((c,i)=>grid.appendChild(makeChannelCard(c,i)));if(feat)feat.style.display='none';if(all.length>visibleCount){wrap.style.display='block';document.getElementById('loadMoreBtn').textContent='Load More ('+visibleCount+'/'+all.length+') ↓'}else wrap.style.display='none';updateSearchCount();return}
currentFiltered=all.filter(c=>String(c.name).toLowerCase().trim().startsWith(q));
const show=currentFiltered.slice(0,visibleCount);grid.replaceChildren();
if(!show.length){grid.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:20px 10px;color:#94A6BE">No channel found for "<b style=color:#fff>'+q+'</b>"</div>';all.slice(0,20).forEach((c,i)=>grid.appendChild(makeChannelCard(c,i)))}
else show.forEach((c,i)=>grid.appendChild(makeChannelCard(c,i)));
const btn=document.getElementById('loadMoreBtn');if(currentFiltered.length>visibleCount){wrap.style.display='block';btn.textContent='Load More ('+visibleCount+'/'+currentFiltered.length+') ↓'}else wrap.style.display='none';if(feat)feat.style.display='none';updateSearchCount();return}
const cb=document.getElementById('searchCountBar');if(cb)cb.style.display='none';
if(isPlaylistLoading&&all.length===0&&currentGroupFilter!=='__fav__'){grid.style.display='grid';grid.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:40px 10px;color:#94A6BE;font-size:14px">Loading channels...<br><button onclick="location.reload()" style="margin-top:14px;padding:10px 24px;border-radius:99px;border:0;background:#FF7A00;color:#000;font-weight:800">Retry ↻</button></div>';if(wrap)wrap.style.display='none';return}
if(!isPlaylistLoading&&all.length===0&&currentTab==='home'&&currentGroupFilter!=='__fav__'){grid.style.display='grid';grid.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:40px 10px"><b style="font-size:15px">No channels loaded</b><br><button onclick="location.reload()" style="margin-top:12px;padding:10px 24px;border-radius:30px;border:0;background:#FFFFFF;color:#000;font-weight:800;font-size:14px">Retry ↻</button></div>';if(wrap)wrap.style.display='none';return}
if(currentGroupFilter){grid.style.display='grid';if(reset)visibleCount=60;let list=[];if(currentGroupFilter==='__fav__')list=getFav().map(r=>({...r,logo:r.logo||all.find(x=>x.url===r.url)?.logo||''}));else if(currentGroupFilter==='__recent__')list=getRecent().map(r=>({...r,logo:r.logo||all.find(x=>x.url===r.url)?.logo||''}));else if(currentGroupFilter==='__playlist__')list=all.filter(c=>normName(c.source)===normName(selectedPlaylistName));else list=all.filter(c=>normName(cleanGroupName(c.group))===normName(currentGroupFilter));currentFiltered=list;const show=list.slice(0,visibleCount);grid.replaceChildren();const head=document.createElement('div');head.className='cat-head';const title=document.createElement('b');title.textContent=currentGroupFilter==='__fav__'?'Favorites':currentGroupFilter==='__recent__'?'Recent':currentGroupFilter==='__playlist__'?selectedPlaylistName:currentGroupFilter;const back=document.createElement('button');back.className='back-btn';back.innerHTML='<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg> Categories';back.addEventListener('click',()=>{currentGroupFilter=null;selectedPlaylistName='All';categoryHomeMode=true;switchTab('category')});head.append(title,back);grid.appendChild(head);if(!show.length){const em=document.createElement('div');em.style.cssText='grid-column:1/-1;text-align:center;color:#94A6BE;padding:12px 10px 4px;font-size:13px;line-height:1.5';em.textContent=currentGroupFilter==='__fav__'?'Long press any channel to add to Favorites':'No channels in this category';grid.appendChild(em)}else show.forEach((c,i)=>grid.appendChild(makeChannelCard(c,i)));const btn=document.getElementById('loadMoreBtn');if(list.length>visibleCount){wrap.style.display='block';btn.textContent='Load More ('+visibleCount+'/'+list.length+') ↓'}else wrap.style.display='none';if(feat)feat.style.display='none';return}
if(currentTab==='events'){grid.style.display='none';grid.replaceChildren();if(wrap)wrap.style.display='none';if(feat)feat.style.display='none';return}
if(currentTab==='category'&&categoryHomeMode){renderCategoryHome();return}
grid.style.display='grid';if(reset)visibleCount=60;const effCat=currentTab==='home'?'All':cat;currentFiltered=all.filter(c=>matchesCat(c,effCat));const show=currentFiltered.slice(0,visibleCount);grid.replaceChildren();show.forEach((c,i)=>grid.appendChild(makeChannelCard(c,i)));const btn=document.getElementById('loadMoreBtn');if(currentFiltered.length>visibleCount){wrap.style.display='block';btn.textContent='Load More ('+visibleCount+'/'+currentFiltered.length+') ↓'}else wrap.style.display='none';if(reset){const sa=document.getElementById('scrollArea');if(sa)sa.scrollTop=0;window.scrollTo({top:0})}}
function loadMore(){visibleCount+=60;renderGrid(false)}
document.getElementById('search').addEventListener('input',()=>{renderGrid(true);renderMatches()});
function openSettings(){renderMyPlList();applyModes();document.getElementById('addPlBox')?.classList.remove('open');document.getElementById('networkStreamBox')?.classList.remove('open');document.getElementById('settingsOverlay').classList.add('open');updateInstallBtnVisibility()}
function closeSettings(){document.getElementById('settingsOverlay').classList.remove('open');}
function renderMyPlList(){try{const box=document.getElementById('myPlList');if(!box)return;const custom=getCustomPl();if(!custom.length){box.innerHTML='<div style="padding:12px;color:#94A6BE;font-size:13px;text-align:center;line-height:1.6">No custom playlist<br><span style="font-size:12px">Add New Playlist থেকে Add করো</span></div>';return;}box.innerHTML='';custom.forEach((p)=>{const div=document.createElement('div');div.className='pl-item';const b=document.createElement('b');b.textContent=p.name||p.url;const vb=document.createElement('button');vb.className='view';vb.textContent='View';vb.onclick=()=>{selectedPlaylistName=p.name;currentGroupFilter='__playlist__';closeSettings();switchTab('home');renderGrid(true);};const eb=document.createElement('button');eb.className='edit';eb.textContent='Edit';eb.onclick=()=>{const old=div.querySelector('.edit-box');if(old){old.remove();return;}const eb2=document.createElement('div');eb2.className='edit-box';const nI=document.createElement('input');nI.className='set-input';nI.value=p.name||'';const uI=document.createElement('input');uI.className='set-input';uI.value=p.url||'';const sB=document.createElement('button');sB.className='set-btn';sB.textContent='Save';sB.onclick=()=>{let cp=getCustomPl();cp=cp.filter(x=>x.url!==p.url);cp.push({name:nI.value.trim()||p.name,url:uI.value.trim()||p.url});saveCustomPl(cp);showToast('Saved');renderMyPlList();window._bdtvliveLoadAllPromise=null;loadAll();};eb2.append(nI,uI,sB);div.appendChild(eb2);};const db=document.createElement('button');db.className='del';db.textContent='Del';db.onclick=()=>{let cp=getCustomPl().filter(x=>x.url!==p.url);saveCustomPl(cp);showToast('Deleted');renderMyPlList();};div.append(b,vb,eb,db);box.appendChild(div);});}catch(e){}}
function isAppInstalled(){return window.matchMedia('(display-mode: standalone)').matches||window.matchMedia('(display-mode: fullscreen)').matches||window.navigator.standalone===true;}
function updateInstallBtnVisibility(){const b=document.getElementById('settingsInstallBtn');if(!b)return;if(isAppInstalled()){b.style.display='none';return;}b.style.display='flex';}
function renderNotis(){
const list=document.getElementById('notifList');const badge=document.getElementById('notifBadge');
let notis=Array.isArray(window._cloudNotis)?window._cloudNotis:[];
if(!notis.length){notis=[{title:'Welcome to BDTVLIVE',body:'Live TV, Sports & Events - সব এক জায়গায়।',time:Date.now()}]}
if(list){list.innerHTML='';notis.forEach(n=>{const d=document.createElement('div');d.className='notif-item';d.innerHTML='<b>'+(n.title||'Update')+'</b><p>'+(n.body||n.message||'')+'</p>';list.appendChild(d);});}
if(badge){badge.textContent=notis.length;badge.style.display=notis.length?'flex':'none';}
}
function initApp(){
try{
const searchBtn=document.getElementById('searchBtn');const searchBack=document.getElementById('searchBack');const searchClear=document.getElementById('searchClear');const searchInput=document.getElementById('search');
if(searchBtn)searchBtn.onclick=()=>{document.getElementById('searchOverlay').classList.add('open');document.body.classList.add('search-open');renderGrid(true);renderMatches();setTimeout(()=>searchInput&&searchInput.focus(),100);};
if(searchBack)searchBack.onclick=()=>{document.getElementById('searchOverlay').classList.remove('open');document.body.classList.remove('search-open');if(searchInput)searchInput.value='';document.getElementById('searchCountBar').style.display='none';renderGrid(true);renderMatches();};
if(searchClear)searchClear.onclick=()=>{if(searchInput)searchInput.value='';renderGrid(true);renderMatches();};
const viewBtn=document.getElementById('viewBtn');if(viewBtn)viewBtn.onclick=()=>{currentView=currentView==='grid'?'list':currentView==='list'?'compact':'grid';applyView();renderGrid(false);};
const settingsBtn=document.getElementById('settingsBtn');if(settingsBtn)settingsBtn.onclick=()=>openSettings();
const settingsBack=document.getElementById('settingsBackBtn');if(settingsBack)settingsBack.onclick=()=>closeSettings();
const logoTap=document.getElementById('logoTap');if(logoTap)logoTap.onclick=()=>{location.href='https://bdtvlive.pages.dev';};
const feat=document.getElementById('featured');if(feat)feat.onclick=()=>{if(CFG.featUrl)location.href='player.html?url='+encodeURIComponent(CFG.featUrl)+'&name='+encodeURIComponent(CFG.featName||'Featured')+'&fs=1';};
const tpClose=document.getElementById('telePopupCloseX');if(tpClose)tpClose.onclick=()=>document.getElementById('telePopup').classList.remove('open');
const tpLater=document.getElementById('telePopupLater');if(tpLater)tpLater.onclick=()=>{document.getElementById('telePopup').classList.remove('open');try{localStorage.setItem('bdtvlive_tele_closed',String(Date.now()))}catch(e){}};
const tpJoin=document.getElementById('telePopupJoin');if(tpJoin)tpJoin.onclick=()=>window.open(CFG.telegram||'https://t.me/bdtvlive','_blank');
const tvT=document.getElementById('tvModeToggle');if(tvT)tvT.onclick=()=>{tvMode=!tvMode;localStorage.setItem('bdtvlive_tv_mode',tvMode?'1':'0');applyModes();renderGrid(true);};
const evT=document.getElementById('eventsModeToggle');if(evT)evT.onclick=()=>{eventsMode=!eventsMode;localStorage.setItem('bdtvlive_events_mode',eventsMode?'1':'0');applyModes();if(eventsMode)switchTab('events');else switchTab('home');};
const addPlRow=document.getElementById('addPlRow');if(addPlRow)addPlRow.onclick=()=>document.getElementById('addPlBox').classList.toggle('open');
const myPlRow=document.getElementById('myPlRow');if(myPlRow)myPlRow.onclick=()=>{document.getElementById('myPlBox').classList.toggle('open');renderMyPlList();};
const netRow=document.getElementById('networkStreamRow');if(netRow)netRow.onclick=()=>document.getElementById('networkStreamBox').classList.toggle('open');
const playDirect=document.getElementById('playDirectBtn');if(playDirect)playDirect.onclick=()=>{const u=document.getElementById('directUrl').value.trim();if(!u)return showToast('Paste link first');location.href='player.html?url='+encodeURIComponent(u)+'&name='+encodeURIComponent('Network Stream')+'&fs=1';};
const addPlBtn=document.getElementById('addPlBtn');if(addPlBtn)addPlBtn.onclick=()=>{const n=document.getElementById('newPlName').value.trim();const u=document.getElementById('newPlUrl').value.trim();if(!u)return showToast('Paste M3U URL');let cp=getCustomPl();cp.push({name:n||'My Playlist',url:u});saveCustomPl(cp);document.getElementById('newPlName').value='';document.getElementById('newPlUrl').value='';showToast('Playlist Added');renderMyPlList();window._bdtvliveLoadAllPromise=null;loadAll();};
const checkUpdate=document.getElementById('checkUpdateRow');if(checkUpdate)checkUpdate.onclick=()=>{showToast('Checking for update...');setTimeout(()=>location.reload(),600);};
const teleRow=document.getElementById('teleRow');if(teleRow)teleRow.onclick=()=>window.open(CFG.telegram||'https://t.me/bdtvlive','_blank');
const aboutRow=document.getElementById('aboutRow');if(aboutRow)aboutRow.onclick=()=>{closeSettings();document.getElementById('aboutOverlay').classList.add('open');};
const aboutBack=document.getElementById('aboutBackBtn');if(aboutBack)aboutBack.onclick=()=>document.getElementById('aboutOverlay').classList.remove('open');
const aboutTele=document.getElementById('aboutTeleBtn');if(aboutTele)aboutTele.onclick=()=>window.open(CFG.telegram||'https://t.me/bdtvlive','_blank');
const aboutShare=document.getElementById('aboutShareBtn');if(aboutShare)aboutShare.onclick=()=>{if(navigator.share)navigator.share({title:'BDTVLIVE',url:SITE_URL});else{try{navigator.clipboard.writeText(SITE_URL);showToast('Link Copied')}catch(e){showToast(SITE_URL)}}};
const bell=document.getElementById('headerBellBtn');if(bell)bell.onclick=()=>{document.getElementById('notifOverlay').classList.add('open');renderNotis();};
const adminRow=document.getElementById('adminPanelRow');
if(adminRow) adminRow.onclick=()=>{closeSettings();const overlay=document.getElementById('adminOverlay');const frame=document.getElementById('adminFrame');if(frame) frame.src=ADMIN_PANEL_URL;if(overlay) overlay.classList.add('open');};
const adminClose=document.getElementById('adminCloseBtn');
if(adminClose) adminClose.onclick=()=>{const overlay=document.getElementById('adminOverlay');const frame=document.getElementById('adminFrame');if(overlay) overlay.classList.remove('open');if(frame) frame.src='about:blank';};
const instClose=document.getElementById('installPopupCloseX');
if(instClose) instClose.onclick=()=>document.getElementById('installPopup').classList.remove('open');
const instLater=document.getElementById('installPopupLaterBtn');
if(instLater) instLater.onclick=()=>document.getElementById('installPopup').classList.remove('open');
const instGo=document.getElementById('installPopupInstallBtn');
if(instGo) instGo.onclick=async()=>{
  document.getElementById('installPopup').classList.remove('open');
  if(window._deferredPrompt){
    try{
      window._deferredPrompt.prompt();
      const choice=await window._deferredPrompt.userChoice;
      if(choice&&choice.outcome==='accepted') showToast('Installing BDTVLIVE...');
      else showToast('Install Cancelled');
      window._deferredPrompt=null; return;
    }catch(e){}
  }
  showToast('Tap ⋮ Menu > Add to Home Screen > Install');
};
const settingsInstall=document.getElementById('settingsInstallBtn');
if(settingsInstall) settingsInstall.onclick=()=>{
  closeSettings();
  if(window._deferredPrompt){ instGo?.click(); return; }
  document.getElementById('installPopup').classList.add('open');
};
}catch(e){}
}
// BOOT
try{
applyView();applyModes();initApp();
if(currentTab !== 'events'){
  switchTab(currentTab);
}else{
  const gridEl=document.getElementById('grid');
  if(gridEl) gridEl.style.display='none';
}
let hideT=null;function showLoader(){}
window.addEventListener('load',()=>{applyCloudUI()});
loadAll();
loadMatches();
renderNotis();

window.addEventListener('popstate',()=>{document.getElementById('settingsOverlay').classList.remove('open');document.getElementById('aboutOverlay').classList.remove('open');document.getElementById('adminOverlay')?.classList.remove('open');if(document.getElementById('adminFrame')) document.getElementById('adminFrame').src='about:blank';});
setInterval(loadMatches,60000);
setInterval(renderMatches,1000);
}catch(e){}







