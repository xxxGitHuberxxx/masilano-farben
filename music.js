/* Generic path music. Packs load on demand (music-<id>.js).
   Audio never starts with sound before a user gesture. */
(function () {
  const ON_KEY = 'masilano.musicOn.v1';
  const VOL_KEY = 'masilano.musicVol.v1';
  const DEFAULT_VOL = 0.4;
  const FADE_MS = 1000;
  const FADE_FAST = 280;

  const KNOWN = { vangogh: true, monet: true, hokusai: true, klimt: true, anker: true, hodler: true };

  const packs = {};
  const packProm = {};
  let audio = null;
  let usingFallback = false;
  let currentFile = null;
  let currentPath = null;
  let currentStation = null;
  let fadeId = 0;
  let enabled = loadOn();
  let volume = loadVol();
  let gesture = false;
  let hiddenPaused = false;
  let pathActive = false;
  let io = null;
  let ioLockUntil = 0;
  let bound = false;

  // v1061: Musik ist von Anfang an eingeschaltet; nur ein ausdrueckliches 'off' (Schalter in den Einstellungen) schaltet sie aus.
  function loadOn() {
    try { return localStorage.getItem(ON_KEY) !== 'off'; } catch (e) { return true; }
  }
  function loadVol() {
    try {
      const v = parseFloat(localStorage.getItem(VOL_KEY));
      return isFinite(v) ? Math.min(1, Math.max(0, v)) : DEFAULT_VOL;
    } catch (e) { return DEFAULT_VOL; }
  }
  function saveOn() {
    try { localStorage.setItem(ON_KEY, enabled ? 'on' : 'off'); } catch (e) {}
  }
  function saveVol() {
    try { localStorage.setItem(VOL_KEY, String(volume)); } catch (e) {}
  }

  function t(k) {
    return (window.I18N && window.I18N.t) ? window.I18N.t(k) : k;
  }
  function locField(obj, lang) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    lang = lang || (window.I18N && window.I18N.lang) || 'de';
    return obj[lang] || obj.de || obj.en || '';
  }
  function fadeMs() {
    try {
      if (window.__dbg && window.__dbg.reduceMotion && window.__dbg.reduceMotion()) return FADE_FAST;
    } catch (e) {}
    return FADE_MS;
  }
  function targetGain() {
    return Math.max(0, Math.min(1, volume));
  }

  function markGesture() {
    if (gesture) return;
    gesture = true;
    if (enabled && pathActive && currentFile) ensurePlaying();
  }

  function packName(path) {
    if (!path) return null;
    if (path.musicPack) return path.musicPack;
    if (KNOWN[path.id] || packs[path.id]) return path.id;
    return null;
  }

  function register(name, pack) {
    if (name && pack) packs[name] = pack;
  }

  function ensurePack(path) {
    const name = packName(path);
    if (!name) return Promise.resolve(null);
    if (window.MUSIC_PACKS && window.MUSIC_PACKS[name]) packs[name] = window.MUSIC_PACKS[name];
    if (packs[name]) return Promise.resolve(packs[name]);
    if (packProm[name]) return packProm[name];
    const I = window.I18N;
    const load = I && I.loadScriptOnce ? I.loadScriptOnce('music-' + name + '.js')
      : new Promise(function (resolve, reject) {
        const s = document.createElement('script');
        s.src = 'music-' + name + '.js?v=1066';
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
      });
    packProm[name] = load.then(function () {
      const p = window.MUSIC_PACKS && window.MUSIC_PACKS[name];
      if (p) packs[name] = p;
      return p || null;
    }).catch(function () {
      delete packProm[name];
      return null;
    });
    return packProm[name];
  }

  function packOf(path) {
    const name = packName(path);
    return (name && packs[name]) || (name && window.MUSIC_PACKS && window.MUSIC_PACKS[name]) || null;
  }

  function trackFor(path, stationId) {
    const pack = packOf(path);
    if (!pack) return null;
    const tid = stationId && pack.stations && pack.stations[stationId];
    return (tid && pack.tracks && pack.tracks[tid]) || null;
  }

  function canOpus(el) {
    try {
      const a = el || document.createElement('audio');
      return !!(a.canPlayType && (a.canPlayType('audio/ogg; codecs=opus') || a.canPlayType('audio/opus')));
    } catch (e) { return false; }
  }
  function srcFor(file, fallback) {
    return 'music/' + file + (fallback ? '.m4a' : (canOpus(audio) ? '.opus' : '.m4a'));
  }

  // v1056: Waehrend eines Films pausiert die Stationsmusik wirklich (Position bleibt stehen),
  // auch wenn sie erst waehrend des Films geladen wird. Danach laeuft sie nur weiter, wenn sie
  // vorher lief oder waehrend des Films (Ein-Schalter, Stationswechsel) gestartet werden sollte.
  let filmHold = false;
  let filmResume = false;
  function filmActive() {
    return !!(window.MasilanoIntros && window.MasilanoIntros.active);
  }
  function holdForFilm() {
    if (!filmHold) {
      filmHold = true;
      filmResume = !!(audio && !audio.paused);
    }
    if (audio) {
      if (audio.muted) audio.muted = false;
      if (!audio.paused) {
        fadeId++; // laufende Ein-/Ausblendung abbrechen, damit die Position stehen bleibt
        try { audio.pause(); } catch (e) {}
      }
    }
  }
  function syncFilmPause() {
    if (filmActive()) { holdForFilm(); return; }
    if (!filmHold) return;
    filmHold = false;
    const resume = filmResume;
    filmResume = false;
    if (resume && enabled && pathActive && currentFile && !document.hidden) ensurePlaying();
  }
  window.addEventListener('masilano:film', syncFilmPause);
  function getAudio() {
    if (audio) return audio;
    audio = new Audio();
    if (filmActive()) holdForFilm();
    audio.preload = 'none';
    audio.setAttribute('playsinline', '');
    audio.setAttribute('aria-hidden', 'true');
    audio.addEventListener('ended', function () {
      if (!enabled || !pathActive || !currentFile) return;
      if (filmActive()) { filmResume = true; holdForFilm(); return; }
      try {
        audio.currentTime = 0;
        audio.volume = 0;
        const p = audio.play();
        if (p && p.catch) p.catch(function () {});
        fadeTo(targetGain(), fadeMs());
      } catch (e) {}
    });
    audio.addEventListener('play', function () {
      if (filmActive()) holdForFilm();
    });
    ['timeupdate', 'loadedmetadata', 'durationchange', 'seeked', 'play', 'pause'].forEach(function (ev) {
      audio.addEventListener(ev, function () {
        if (ev === 'loadedmetadata' && pendingSeek != null) applyPendingSeek();
        updateSeekUi();
      });
    });
    audio.addEventListener('error', function () {
      if (!usingFallback && currentFile) {
        usingFallback = true;
        audio.src = srcFor(currentFile, true);
        audio.load();
        if (filmActive()) { filmResume = filmResume || (enabled && gesture && pathActive); holdForFilm(); }
        else if (enabled && gesture && pathActive) {
          const p = audio.play();
          if (p && p.catch) p.catch(function () {});
        }
      }
    });
    return audio;
  }

  // v10.42: HTMLMediaElement.volume throws outside 0..1; keep every computed value in range.
  function clampVol(v) { v = +v; return isFinite(v) ? Math.max(0, Math.min(1, v)) : 0; }

  function fadeTo(target, ms, then) {
    const a = audio;
    const id = ++fadeId;
    if (!a) { if (then) then(); return; }
    const start = a.volume;
    const t0 = (typeof performance !== 'undefined') ? performance.now() : Date.now();
    if (!ms || Math.abs(start - target) < 0.01) {
      a.volume = clampVol(target);
      if (then) then();
      return;
    }
    function step(now) {
      if (id !== fadeId) return;
      // rAF timestamps can be slightly earlier than t0, so k is clamped to 0..1.
      const k = Math.max(0, Math.min(1, (now - t0) / ms));
      a.volume = clampVol(start + (target - start) * k);
      if (k < 1) requestAnimationFrame(step);
      else { a.volume = clampVol(target); if (then) then(); }
    }
    requestAnimationFrame(step);
  }

  function stopAudio(ms) {
    if (!audio) return;
    fadeTo(0, ms == null ? fadeMs() : ms, function () {
      try { audio.pause(); } catch (e) {}
    });
  }


  function noteVgDelight() {
    const vg = (currentPath && currentPath.id === 'vangogh')
      || (function () { try { const p = window.__dbg && window.__dbg.pathCtx && window.__dbg.pathCtx.path; return p && p.id === 'vangogh'; } catch (e) { return false; } })();
    if (!vg) return;
    try {
      const o = JSON.parse(localStorage.getItem('masilano.delight.v1') || 'null') || {};
      if (!o.vgMusic) {
        const d = new Date();
        const at = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        o.vgMusic = 1; o.at = at;
        localStorage.setItem('masilano.delight.v1', JSON.stringify(o));
      }
    } catch (e) {}
    if (window.MASILANO_ACHIEVEMENTS && typeof window.MASILANO_ACHIEVEMENTS.onDelight === 'function') {
      window.MASILANO_ACHIEVEMENTS.onDelight('vgMusic');
    }
  }

  function ensurePlaying() {
    if (!enabled || !gesture || !pathActive || !currentFile) return;
    if (filmActive()) { filmResume = true; holdForFilm(); return; }
    const a = getAudio();
    const want = srcFor(currentFile, usingFallback);
    const same = a.src && a.src.indexOf(currentFile + '.') !== -1;
    if (!same) {
      usingFallback = false;
      a.volume = 0;
      a.src = srcFor(currentFile, false);
      a.load();
    }
    const p = a.play();
    if (p && p.catch) p.catch(function () { /* wait for a later gesture */ });
    fadeTo(targetGain(), fadeMs());
    noteVgDelight();
  }

  function switchFile(file) {
    if (file === currentFile && audio && !audio.paused) {
      fadeTo(targetGain(), 200);
      return;
    }
    const change = file !== currentFile;
    if (change) pendingSeek = null;
    currentFile = file;
    usingFallback = false;
    if (!enabled || !gesture || !pathActive || !file) {
      if (audio && !audio.paused) stopAudio();
      return;
    }
    const a = getAudio();
    if (change && a.src && !a.paused) {
      fadeTo(0, fadeMs(), function () {
        try { a.pause(); } catch (e) {}
        a.volume = 0;
        a.src = srcFor(file, false);
        a.load();
        ensurePlaying();
      });
    } else {
      ensurePlaying();
    }
  }

  function setEnabled(on) {
    enabled = !!on;
    saveOn();
    if (enabled) {
      gesture = true;
      if (pathActive && currentFile) ensurePlaying();
    } else {
      stopAudio();
    }
    syncUi();
  }

  function setVolume(v) {
    volume = Math.max(0, Math.min(1, +v));
    saveVol();
    if (audio && !audio.paused) fadeTo(targetGain(), 80);
    syncUi();
  }

  function setStation(path, stationId, opts) {
    if (!(opts && opts.fromObserver)) ioLockUntil = Date.now() + 1600;
    if (path) currentPath = path;
    if (stationId) currentStation = stationId;
    const tr = trackFor(currentPath, currentStation);
    renderBar(tr);
    if (tr && pathActive) switchFile(tr.file);
    else if (!tr && audio) stopAudio();
    if (tr && (!audio || !audio.src || audio.src.indexOf(tr.file + '.') === -1)) preloadMeta(tr.file);
  }

  function firstStationId(path) {
    if (!path || !path.stations || !path.stations.length) return null;
    return path.stations[0].id;
  }

  function attachPath(path, stationId) {
    if (!path) return Promise.resolve(null);
    currentPath = path;
    pathActive = !!packName(path);
    if (!pathActive) {
      hideBar();
      stopAudio();
      return Promise.resolve(null);
    }
    showBarPending();
    setCollapsed(false); // v1053: beim Oeffnen des Lebenswegs ist das Musikfenster aufgeklappt
    return ensurePack(path).then(function (pack) {
      if (currentPath !== path) return pack;
      if (!pack) { pathActive = false; hideBar(); return pack; }
      pathActive = true;
      const sid = stationId || currentStation || firstStationId(path);
      setStation(path, sid);
      observeStations();
      return pack;
    });
  }

  function leavePath() {
    pathActive = false;
    disconnectIo();
    hideBar();
    stopAudio();
  }

  function observeStations() {
    disconnectIo();
    const root = document.querySelector('#path .chscroll');
    const nodes = document.querySelectorAll('#pathList .pstat');
    if (!root || !nodes.length || !window.IntersectionObserver) return;
    // v1053: Massstab ist der sichtbare Anteil des Lesebereichs (nicht der Anteil der Station).
    // Vorher gewann die Station mit dem groessten Anteil an sich selbst und brauchte >= 28 % davon;
    // lange Stationen, die hoeher als etwa das 3,5-Fache des Lesebereichs sind, erreichten das nie,
    // sodass die Musik der vorigen Station stehen blieb (z. B. Station 3, 4, 6, 8, 10-12).
    io = new IntersectionObserver(function () {
      if (Date.now() < ioLockUntil) return;
      const rr = root.getBoundingClientRect();
      if (!rr.height) return;
      let best = null, bv = 0;
      nodes.forEach(function (n) {
        const r = n.getBoundingClientRect();
        const vis = Math.min(r.bottom, rr.bottom) - Math.max(r.top, rr.top);
        if (vis > bv) { bv = vis; best = n; }
      });
      if (!best || bv < rr.height * 0.28) return;
      const id = best.getAttribute('data-station');
      if (id && id !== currentStation) setStation(currentPath, id, { fromObserver: true });
    }, { root: root, threshold: [0, 0.05, 0.1, 0.15, 0.2, 0.28, 0.45, 0.6, 0.8, 1] });
    nodes.forEach(function (n) { io.observe(n); });
  }
  function disconnectIo() {
    if (io) { try { io.disconnect(); } catch (e) {} io = null; }
  }

  function showBarPending() {
    const bar = document.getElementById('xpBar');
    if (!bar) return;
    bar.classList.remove('hidden');
    bar.hidden = false;
  }
  function hideBar() {
    const bar = document.getElementById('xpBar');
    if (!bar) return;
    bar.classList.add('hidden');
    bar.hidden = true;
  }

  function renderBar(tr) {
    const bar = document.getElementById('xpBar');
    if (!bar) return;
    if (!packName(currentPath)) { hideBar(); return; }
    bar.classList.remove('hidden');
    bar.hidden = false;
    const kind = document.getElementById('musicKind');
    const title = document.getElementById('musicTitle');
    const note = document.getElementById('musicNote');
    const credit = document.getElementById('musicCredit');
    updateSeekUi();
    if (!tr) {
      if (kind) kind.textContent = '';
      if (title) title.textContent = '';
      if (note) note.textContent = '';
      if (credit) credit.textContent = '';
      return;
    }
    if (kind) kind.textContent = tr.kind === 'documented' ? t('musicKindDocumented') : t('musicKindPeriod');
    if (title) title.textContent = locField(tr.title);
    if (note) note.textContent = locField(tr.note);
    if (credit) credit.textContent = locField(tr.credit);
    syncUi();
  }

  function setSwitch(el, on, onLabel, offLabel) {
    if (!el) return;
    el.setAttribute('aria-checked', on ? 'true' : 'false');
    const lab = on ? (onLabel || t('musicOn')) : (offLabel || t('musicOff'));
    el.setAttribute('aria-label', t('musicToggleAria'));
    const tx = el.querySelector('.swlabel');
    if (tx) tx.textContent = lab;
  }

  function syncUi() {
    setSwitch(document.getElementById('musicToggle'), enabled);
    setSwitch(document.getElementById('setMusicToggle'), enabled);
    setSwitch(document.getElementById('paintMusicToggle'), enabled);
    const v1 = document.getElementById('musicVol');
    const v2 = document.getElementById('setMusicVol');
    const pct = Math.round(volume * 100);
    const vp = document.getElementById('musicVolPct');
    if (vp) vp.textContent = pct + ' %';
    const pvp = document.getElementById('paintMusicVolPct');
    if (pvp) pvp.textContent = pct + ' %';
    const pvi = document.querySelector('#paintMusic .xpvolicon');
    if (pvi) pvi.classList.toggle('muted', pct === 0);
    const pv = document.getElementById('paintMusicVol');
    if (pv && document.activeElement !== pv) pv.value = String(pct);
    const vi = document.querySelector('#xpBar .xpvolicon');
    if (vi) vi.classList.toggle('muted', pct === 0);
    if (v1 && document.activeElement !== v1) v1.value = String(pct);
    if (v2 && document.activeElement !== v2) v2.value = String(pct);
  }


  // ---- v1053: Wiedergabeleiste (Fortschritt, vor-/zurueckspulen) ----
  let pendingSeek = null; // Sekunden, falls die Dauer noch nicht bekannt ist
  let seekActive = false;
  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    sec = Math.floor(sec);
    const m = Math.floor(sec / 60), s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }
  // Chrome meldet fuer die Opus-Dateien die Dauer Infinity; dann gilt die bekannte Spieldauer der Datei.
  const KNOWN_DUR = {
    'chorale.opus': 120.0, 'chorale.m4a': 120.0,
    'traeumerei.opus': 120.0, 'traeumerei.m4a': 120.0,
    'bach-em.opus': 120.8, 'bach-em.m4a': 120.8,
    'nocturne-op9.opus': 120.0, 'nocturne-op9.m4a': 120.0,
    'gymnopedie.opus': 120.0, 'gymnopedie.m4a': 120.0,
    'tannhauser.opus': 118.0, 'tannhauser.m4a': 118.0,
    'berceuse.opus': 120.0, 'berceuse.m4a': 120.0,
    'nocturne-op15.opus': 120.0, 'nocturne-op15.m4a': 120.0,
    'nocturne-op72.opus': 120.0, 'nocturne-op72.m4a': 120.0
  };
  function seekDuration() {
    const a = audio;
    if (!a || !currentFile) return 0;
    if (isFinite(a.duration) && a.duration > 0) return a.duration;
    if (!a.src || a.readyState < 1) return 0;
    const m = a.src.match(/music\/([^\/?#]+\.(?:opus|m4a))/);
    return (m && KNOWN_DUR[m[1]]) || 0;
  }
  // v1055: dieselbe Wiedergabeleiste gibt es auch im Malbildschirm (paintMusicSeek).
  const SEEK_IDS = [['musicSeek', 'musicPos', 'musicDur'], ['paintMusicSeek', 'paintMusicPos', 'paintMusicDur']];
  function updateSeekUi() {
    SEEK_IDS.forEach(function (ids) { updateSeekUiOne(ids[0], ids[1], ids[2]); });
  }
  function updateSeekUiOne(seekId, posId, durId) {
    const seek = document.getElementById(seekId);
    const pos = document.getElementById(posId);
    const durEl = document.getElementById(durId);
    const dur = seekDuration();
    let cur = 0;
    if (audio && currentFile) cur = pendingSeek != null ? pendingSeek : (audio.currentTime || 0);
    if (dur && cur > dur) cur = dur;
    if (pos) pos.textContent = fmtTime(cur);
    if (durEl) durEl.textContent = fmtTime(dur);
    if (!seek) return;
    seek.disabled = !currentFile;
    if (!seekActive) seek.value = String(dur ? Math.round(cur / dur * 1000) : 0);
    seek.setAttribute('aria-valuetext', fmtTime(cur) + ' / ' + fmtTime(dur));
  }
  function seekTo(sec) {
    if (!currentFile) return;
    const a = getAudio();
    const dur = seekDuration();
    if (!dur) {
      // Noch keine Metadaten: Quelle laden und Position danach setzen.
      pendingSeek = Math.max(0, sec);
      if (!a.src || a.src.indexOf(currentFile + '.') === -1) {
        usingFallback = false;
        a.src = srcFor(currentFile, false);
      }
      try { a.preload = 'metadata'; a.load(); } catch (e) {}
      updateSeekUi();
      return;
    }
    pendingSeek = null;
    sec = Math.max(0, Math.min(dur, sec));
    if (sec >= dur - 0.05) sec = 0; // ganz am Ende: sauber von vorn
    try {
      if (typeof a.fastSeek === 'function' && Math.abs((a.currentTime || 0) - sec) > 5) a.fastSeek(sec);
      else a.currentTime = sec;
    } catch (e) { try { a.currentTime = sec; } catch (e2) {} }
    updateSeekUi();
  }
  // v1053: Dauer fuer die Wiedergabeleiste laden, ohne Ton zu starten (nur Metadaten).
  let metaFile = null;
  function preloadMeta(file) {
    if (!file || metaFile === file) return;
    if (audio && audio.src && audio.src.indexOf(file + '.') !== -1) return;
    metaFile = file;
    try {
      const a = getAudio();
      if (!a.paused) return;
      usingFallback = false;
      a.preload = 'metadata';
      a.src = srcFor(file, false);
      a.load();
    } catch (e) {}
  }
  function applyPendingSeek() {
    if (pendingSeek == null) return;
    const v = pendingSeek;
    pendingSeek = null;
    seekTo(v);
  }
  function seekFromSlider(commit, seek) {
    if (!seek) seek = document.getElementById('musicSeek');
    if (!seek) return;
    const dur = seekDuration();
    const ratio = Math.max(0, Math.min(1, (+seek.value) / 1000));
    if (!dur) { updateSeekUi(); return; }
    const sec = ratio <= 0.015 ? 0 : ratio * dur; // ganz links = sauber von vorn
    if (commit) { seekActive = false; seekTo(sec); }
    else {
      // waehrend des Ziehens nur die Anzeige mitfuehren
      const posIds = ['musicPos', 'paintMusicPos'];
      posIds.forEach(function (pid) { const pos = document.getElementById(pid); if (pos) pos.textContent = fmtTime(sec); });
    }
  }

  // ---- v1053: Musikfenster ein- und ausklappen ----
  let collapsed = false;
  function setCollapsed(on) {
    collapsed = !!on;
    const bar = document.getElementById('xpBar');
    if (!bar) return;
    bar.classList.toggle('xp-collapsed', collapsed);
    const det = document.getElementById('xpDetails');
    if (det) det.setAttribute('aria-hidden', collapsed ? 'true' : 'false');
    ['musicFoldBtn', 'musicGrip'].forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      const key = collapsed ? 'musicExpandAria' : 'musicCollapseAria';
      el.setAttribute('data-i18n-aria', key);
      el.setAttribute('aria-label', t(key));
    });
    const grip = document.getElementById('musicGrip');
    const gt = grip && grip.querySelector('.xpgriptext span');
    if (gt && !collapsed) gt.textContent = t('musicCollapseHint');
  }
  function toggleCollapsed() { setCollapsed(!collapsed); }

  function bindPanel() {
    const bar = document.getElementById('xpBar');
    if (!bar || bar.__xpBound) return;
    bar.__xpBound = true;
    ['musicFoldBtn', 'musicGrip'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', function (e) {
        if (swipeSuppressClick) { swipeSuppressClick = false; e.preventDefault(); return; }
        toggleCollapsed();
      });
    });
    // Tipp auf die kompakte Leiste (ausser auf den Schalter) klappt wieder auf.
    bar.addEventListener('click', function (e) {
      if (!collapsed) return;
      if (swipeSuppressClick) { swipeSuppressClick = false; return; }
      if (e.target.closest && e.target.closest('#musicToggle, #musicFoldBtn, #musicGrip, input')) return;
      setCollapsed(false);
    });
    bindSeek(document.getElementById('musicSeek'));
    // Wischgeste: nach oben = einklappen, nach unten = aufklappen.
    let sw = null;
    bar.addEventListener('pointerdown', function (e) {
      if (e.target.closest && e.target.closest('input')) { sw = null; return; }
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      sw = { id: e.pointerId, x: e.clientX, y: e.clientY, t: Date.now(), done: false };
    });
    bar.addEventListener('pointermove', function (e) {
      if (!sw || sw.id !== e.pointerId || sw.done) return;
      const dy = e.clientY - sw.y, dx = e.clientX - sw.x;
      if (Math.abs(dy) > 28 && Math.abs(dy) > Math.abs(dx) * 1.3) {
        sw.done = true;
        swipeSuppressClick = true;
        if (dy < 0 && !collapsed) setCollapsed(true);
        else if (dy > 0 && collapsed) setCollapsed(false);
        setTimeout(function () { swipeSuppressClick = false; }, 400);
      }
    });
    function endSwipe(e) { if (sw && sw.id === e.pointerId) sw = null; }
    bar.addEventListener('pointerup', endSwipe);
    bar.addEventListener('pointercancel', endSwipe);
    bar.addEventListener('pointerleave', endSwipe);
  }
  let swipeSuppressClick = false;

  function bindSeek(seek) {
    if (!seek || seek.__seekBound) return;
    seek.__seekBound = true;
    seek.addEventListener('pointerdown', function () { seekActive = true; gesture = true; });
    seek.addEventListener('input', function () { seekActive = true; seekFromSlider(false, seek); });
    seek.addEventListener('change', function () { seekFromSlider(true, seek); });
    seek.addEventListener('pointerup', function () { setTimeout(function () { if (seekActive) seekFromSlider(true, seek); }, 0); });
    seek.addEventListener('pointercancel', function () { seekActive = false; updateSeekUi(); });
    seek.addEventListener('blur', function () { if (seekActive) seekFromSlider(true, seek); });
  }

  // ---- v1055: Musiksteuerung im Malbildschirm (alle Bilder aller Lebenswege mit Musik) ----
  let paintSeq = 0;
  let paintShown = false;
  function paintPanel() { return document.getElementById('paintMusic'); }
  function showPaintPanel(on) {
    paintShown = !!on;
    const el = paintPanel();
    const paint = document.getElementById('paint');
    if (el) { el.hidden = !on; el.classList.toggle('hidden', !on); }
    if (paint) paint.classList.toggle('paint-music', !!on);
  }
  function renderPaintPanel(tr) {
    const title = document.getElementById('paintMusicTitle');
    if (title) title.textContent = tr ? locField(tr.title) : '';
    syncUi();
    updateSeekUi();
  }
  function bindPaintPanel() {
    const pt = document.getElementById('paintMusicToggle');
    if (pt && !pt.__bound) { pt.__bound = true; pt.addEventListener('click', function () { setEnabled(!enabled); }); }
    const pv = document.getElementById('paintMusicVol');
    if (pv && !pv.__bound) {
      pv.__bound = true;
      pv.addEventListener('input', function (e) { setVolume((+e.target.value) / 100); });
      pv.addEventListener('change', function (e) { setVolume((+e.target.value) / 100); });
    }
    bindSeek(document.getElementById('paintMusicSeek'));
  }
  // Beim Oeffnen eines Bildes: path = Lebensweg des Bildes (oder null), stationId = Station des Bildes.
  // Ohne Lebensweg-Musik bleibt der Bereich ausgeblendet; eine noch laufende Weg-Musik wird dann beendet.
  function enterPaint(path, stationId) {
    const seq = ++paintSeq;
    bindPaintPanel();
    if (!path || !packName(path)) {
      showPaintPanel(false);
      if (pathActive) leavePath();
      return Promise.resolve(null);
    }
    return ensurePack(path).then(function (pack) {
      if (seq !== paintSeq) return pack;
      const sid = stationId || (currentPath === path && currentStation) || firstStationId(path);
      const tr = pack ? trackFor(path, sid) : null;
      if (!pack || !tr) {
        showPaintPanel(false);
        if (!pack && pathActive && currentPath !== path) leavePath();
        return pack;
      }
      currentPath = path;
      pathActive = true;
      disconnectIo(); // im Malbildschirm gibt es kein Scrollen durch Stationen
      setStation(path, sid);
      showPaintPanel(true);
      renderPaintPanel(tr);
      return pack;
    });
  }
  function leavePaint() {
    paintSeq++;
    showPaintPanel(false);
  }
  function paintPanelVisible() { return paintShown; }

  function bind() {
    if (bound) { syncUi(); return; }
    bound = true;
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
      document.addEventListener(ev, markGesture, { capture: true, passive: true });
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (audio && !audio.paused) {
          hiddenPaused = true;
          stopAudio(400);
        }
      } else if (hiddenPaused) {
        hiddenPaused = false;
        if (enabled && pathActive && currentFile) ensurePlaying();
      }
    });
    function toggleClick() { setEnabled(!enabled); }
    const mt = document.getElementById('musicToggle');
    const st = document.getElementById('setMusicToggle');
    if (mt) mt.addEventListener('click', toggleClick);
    if (st) st.addEventListener('click', toggleClick);
    function volInput(e) { setVolume((+e.target.value) / 100); }
    const v1 = document.getElementById('musicVol');
    const v2 = document.getElementById('setMusicVol');
    if (v1) {
      v1.addEventListener('input', volInput);
      v1.addEventListener('change', volInput);
    }
    if (v2) {
      v2.addEventListener('input', volInput);
      v2.addEventListener('change', volInput);
    }
    bindPanel();
    bindPaintPanel();
    updateSeekUi();
    syncUi();
  }

  function refresh() {
    if (pathActive && currentPath) renderBar(trackFor(currentPath, currentStation));
    if (paintShown && currentPath) renderPaintPanel(trackFor(currentPath, currentStation));
    syncUi();
  }

  window.MASILANO_MUSIC = {
    ensurePack: ensurePack,
    attachPath: attachPath,
    leavePath: leavePath,
    setStation: setStation,
    setEnabled: setEnabled,
    setVolume: setVolume,
    enabled: function () { return enabled; },
    volume: function () { return volume; },
    currentFile: function () { return currentFile; },
    currentStation: function () { return currentStation; },
    currentPathId: function () { return currentPath && currentPath.id; },
    bind: bind,
    refresh: refresh,
    syncUi: syncUi,
    trackFor: trackFor,
    packOf: packOf,
    packName: packName,
    register: register,
    setCollapsed: setCollapsed,
    collapsed: function () { return collapsed; },
    seekTo: seekTo,
    enterPaint: enterPaint,
    leavePaint: leavePaint,
    paintPanelVisible: paintPanelVisible,
    get audio() { return audio; },
    ON_KEY: ON_KEY,
    VOL_KEY: VOL_KEY
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
