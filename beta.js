/* Masilano Beta-Oberflaeche (L-BETA-01): Intro beim ersten Start, «Kunstdrucke – in Vorbereitung»,
   Beta-Hinweis in den Einstellungen. Keine Netzwerkanfrage ausser dem Intro-Video (gleiche Herkunft). */
(function () {
  'use strict';
  var B = window.MASILANO_BETA || {};
  var TX = {
    de: {
      introSkip: 'Überspringen', introStart: 'Los geht’s', introReplay: 'Intro noch einmal ansehen',
      introReplayHint: 'Die kurze Einführung vom ersten Start.',
      introCardTitle: 'Meisterwerke – Malen nach Zahlen',
      introCardBody: 'Male über 3000 gemeinfreie Meisterwerke Feld für Feld nach. Folge den Lebenswegen der Künstlerinnen und Künstler und sammle Ehrenzifferblätter, Titel und Auszeichnungen.',
      introCardNote: 'Das Intro ist gerade nicht verfügbar (offline oder langsame Verbindung). Du verpasst nichts – du kannst es später in den Einstellungen ansehen.',
      printsTitle: 'Kunstdrucke – in Vorbereitung',
      printsBody: 'Später möchten wir gedruckte Reproduktionen der Werke anbieten. In dieser Testphase gibt es keine Bestellung, keine Preise und keine Zahlung. Die App fragt keine Liefer- oder Zahlungsdaten ab.',
      close: 'Schliessen',
      betaTitle: 'Über diese Beta',
      betaBody: 'Geschlossener Test. Alles ist kostenlos: alle Werke und Lebenswege, keine Käufe, keine Abos, keine Werbung. Die Rangliste ist in dieser Testphase geschlossen.',
      betaFeedback: 'Rückmeldungen bitte über das Feedback in Google Play oder den Weg aus deiner Testeinladung.',
      betaBadge: 'Beta'
    },
    en: {
      introSkip: 'Skip', introStart: 'Let’s go', introReplay: 'Watch the intro again',
      introReplayHint: 'The short introduction from the first start.',
      introCardTitle: 'Masterpieces – Color by Number',
      introCardBody: 'Paint more than 3,000 public-domain masterpieces, field by field. Follow the artists’ life journeys and collect honorary watch faces, titles and awards.',
      introCardNote: 'The intro is not available right now (offline or slow connection). You are not missing anything – you can watch it later in Settings.',
      printsTitle: 'Art prints – in preparation',
      printsBody: 'Later we would like to offer printed reproductions of the works. During this test there is no ordering, no prices and no payment. The app does not ask for delivery or payment details.',
      close: 'Close',
      betaTitle: 'About this beta',
      betaBody: 'Closed test. Everything is free: all works and life journeys, no purchases, no subscriptions, no ads. The leaderboard is closed during this test.',
      betaFeedback: 'Please send feedback via the Google Play feedback or the channel named in your test invitation.',
      betaBadge: 'Beta'
    },
    /* es/fr/it: KI-Uebersetzung, nicht muttersprachlich geprueft. */
    es: {
      introSkip: 'Omitir', introStart: 'Empezar', introReplay: 'Ver la introducción de nuevo',
      introReplayHint: 'La breve introducción del primer inicio.',
      introCardTitle: 'Obras maestras – Pintar por números',
      introCardBody: 'Pinta más de 3000 obras maestras de dominio público, campo a campo. Sigue la vida de los artistas y colecciona esferas de honor, títulos y distinciones.',
      introCardNote: 'La introducción no está disponible ahora (sin conexión o conexión lenta). Puedes verla más tarde en Ajustes.',
      printsTitle: 'Láminas artísticas – en preparación',
      printsBody: 'Más adelante queremos ofrecer reproducciones impresas. Durante esta prueba no hay pedidos, ni precios, ni pagos. La app no pide datos de entrega ni de pago.',
      close: 'Cerrar', betaTitle: 'Sobre esta beta',
      betaBody: 'Prueba cerrada. Todo es gratis: todas las obras y recorridos, sin compras, sin suscripciones, sin publicidad. La clasificación está cerrada durante esta prueba.',
      betaFeedback: 'Envía tus comentarios mediante Google Play o el canal indicado en tu invitación.', betaBadge: 'Beta'
    },
    fr: {
      introSkip: 'Passer', introStart: 'C’est parti', introReplay: 'Revoir l’introduction',
      introReplayHint: 'La courte introduction du premier lancement.',
      introCardTitle: 'Chefs-d’œuvre – Peinture par numéros',
      introCardBody: 'Peins plus de 3000 chefs-d’œuvre du domaine public, case par case. Suis le parcours de vie des artistes et collectionne cadrans d’honneur, titres et distinctions.',
      introCardNote: 'L’introduction n’est pas disponible pour le moment (hors ligne ou connexion lente). Tu peux la regarder plus tard dans les réglages.',
      printsTitle: 'Reproductions d’art – en préparation',
      printsBody: 'Plus tard, nous aimerions proposer des reproductions imprimées. Pendant ce test, il n’y a ni commande, ni prix, ni paiement. L’app ne demande aucune donnée de livraison ou de paiement.',
      close: 'Fermer', betaTitle: 'À propos de cette bêta',
      betaBody: 'Test fermé. Tout est gratuit : toutes les œuvres et tous les parcours, sans achats, sans abonnement, sans publicité. Le classement est fermé pendant ce test.',
      betaFeedback: 'Merci d’envoyer tes retours via Google Play ou le canal indiqué dans ton invitation.', betaBadge: 'Bêta'
    },
    it: {
      introSkip: 'Salta', introStart: 'Iniziamo', introReplay: 'Rivedi l’introduzione',
      introReplayHint: 'La breve introduzione del primo avvio.',
      introCardTitle: 'Capolavori – Colora con i numeri',
      introCardBody: 'Dipingi oltre 3000 capolavori di pubblico dominio, campo per campo. Segui il percorso di vita degli artisti e colleziona quadranti d’onore, titoli e riconoscimenti.',
      introCardNote: 'L’introduzione non è disponibile ora (offline o connessione lenta). Puoi guardarla più tardi nelle impostazioni.',
      printsTitle: 'Stampe d’arte – in preparazione',
      printsBody: 'In futuro vorremmo offrire riproduzioni stampate. Durante questo test non ci sono ordini, prezzi né pagamenti. L’app non chiede dati di consegna o di pagamento.',
      close: 'Chiudi', betaTitle: 'Informazioni su questa beta',
      betaBody: 'Test chiuso. Tutto è gratuito: tutte le opere e i percorsi, nessun acquisto, nessun abbonamento, nessuna pubblicità. La classifica è chiusa durante questo test.',
      betaFeedback: 'Invia il tuo feedback tramite Google Play o il canale indicato nell’invito.', betaBadge: 'Beta'
    }
  };
  function lang() { return (window.I18N && window.I18N.lang) || 'de'; }
  function t(k) { var p = TX[lang()] || TX.de; return p[k] || TX.de[k] || k; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  function hasProgress() {
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf('masilano.color.v1.') === 0) return true; } } catch (e) {}
    return false;
  }
  document.documentElement.classList.add('beta-build');
  if (B.prints === 'coming-soon') document.documentElement.classList.add('beta-prints');

  /* ---------- Kunstdrucke – in Vorbereitung ---------- */
  function printsSoon() {
    var s = document.getElementById('printsSoon');
    if (!s) {
      s = el('div', 'sheet hidden');
      s.id = 'printsSoon'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true'); s.setAttribute('aria-labelledby', 'psTitle');
      document.body.appendChild(s);
    }
    s.innerHTML = '<div class="card"><h2 id="psTitle">' + esc(t('printsTitle')) + '</h2><p>' + esc(t('printsBody')) + '</p>' +
      '<div class="btns"><button type="button" class="btn" id="psClose">' + esc(t('close')) + '</button></div></div>';
    s.classList.remove('hidden');
    s.querySelector('#psClose').onclick = function () { s.classList.add('hidden'); };
    s.onclick = function (ev) { if (ev.target === s) s.classList.add('hidden'); };
  }
  function relabelPrints() {
    if (B.prints !== 'coming-soon') return;
    ['avShop', 'cShop', 'dShop', 'sShop'].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) { b.textContent = t('printsTitle'); b.setAttribute('data-beta-prints', '1'); b.classList.add('beta-soon'); }
    });
  }

  /* ---------- Intro ---------- */
  var IN = B.intro || {};
  function introSeen() { return ls(IN.key || 'masilano.intro.v1') === 'seen'; }
  function markIntro() { ls(IN.key || 'masilano.intro.v1', 'seen'); }
  function slowNet() {
    if (navigator.onLine === false) return 'offline';
    var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))) return 'slow';
    return '';
  }
  function reduceMotion() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  var introState = { mode: '', reason: '' };
  function closeIntro() {
    if (window.MasilanoIntros && window.MasilanoIntros.active) {
      window.MasilanoIntros.stop();
      return;
    }
    var o = document.getElementById('betaIntro');
    if (!o) return;
    if (introState.stop) { try { introState.stop(); } catch (e) {} }
    o.remove(); markIntro(); document.body.classList.remove('beta-intro-on');
    introState.mode = 'closed';
  }
  function showCard(o, reason) {
    introState.mode = 'card'; introState.reason = reason || '';
    if (introState.stop) { try { introState.stop(); } catch (e) {} introState.stop = null; }
    var box = o.querySelector('.bi-stage');
    box.innerHTML = '<div class="bi-card"><img src="' + esc(IN.poster || '') + '" alt="" class="bi-poster">' +
      '<h2>' + esc(t('introCardTitle')) + '</h2><p>' + esc(t('introCardBody')) + '</p>' +
      (reason && reason !== 'motion' && reason !== 'ended' ? '<p class="bi-note">' + esc(t('introCardNote')) + '</p>' : '') +
      '<button type="button" class="btn bi-go">' + esc(t('introStart')) + '</button></div>';
    box.querySelector('.bi-go').onclick = closeIntro;
    try { box.querySelector('.bi-go').focus({ preventScroll: true }); } catch (e) {}
  }
  /* v1051 (Intro-Runde 8): Intro als gemalte Leinwand statt Video.
     Ursache des Vollbild-Fehlers: Das Platzhaltervideo intro-v1 wurde aus Playwright-Aufnahmen zusammengesetzt, deren
     Seiteninhalt nur die obere linke Haelfte des 720x1560-Bildes fuellt; der Rest ist grau. Das Overlay selbst war immer
     bildschirmfuellend. Die Leinwand wird per Layout (max-width/max-height, object-fit) in jeden Viewport eingepasst.
     Motiv: Van Gogh, Schwertlilien (1889), vorhandener gemeinfreier Bestand (data/irises-*). */
  var ART = { id: 'irises', title: { de: 'Schwertlilien', en: 'Irises', fr: 'Les Iris', it: 'Iris', es: 'Lirios' }, by: 'Vincent van Gogh \u00b7 1889' };
  function loadImgP(src) { return new Promise(function (res, rej) { var i = new Image(); i.onload = function () { res(i); }; i.onerror = rej; i.src = src; }); }
  function startCanvasIntro(o) {
    introState.mode = 'canvas';
    var stage = o.querySelector('.bi-stage');
    stage.innerHTML = '<figure class="bi-art"><div class="bi-frame"><canvas class="bi-canvas" aria-hidden="true"></canvas></div>' +
      '<figcaption class="bi-cap"><span class="bi-cap-t"></span><span class="bi-cap-a"></span></figcaption></figure>';
    var cv = stage.querySelector('.bi-canvas'), cx = cv.getContext('2d');
    var cap = stage.querySelector('.bi-cap');
    cap.querySelector('.bi-cap-t').textContent = ART.title[lang()] || ART.title.de;
    cap.querySelector('.bi-cap-a').textContent = ART.by;
    var bar = o.querySelector('.bi-bar i');
    var alive = true, raf = 0;
    introState.stop = function () { alive = false; if (raf) cancelAnimationFrame(raf); };
    var guard = setTimeout(function () { if (alive && introState.mode === 'canvas' && !introState.painted) showCard(o, 'slow'); }, IN.maxWaitMs || 5000);
    Promise.all([
      fetch('data/' + ART.id + '.json').then(function (r) { if (!r.ok) throw new Error('json'); return r.json(); }),
      loadImgP('data/' + ART.id + '-map.png'),
      loadImgP('data/' + ART.id + '-orig.jpg')
    ]).then(function (a) {
      if (!alive) return;
      clearTimeout(guard);
      var meta = a[0], mapImg = a[1], orig = a[2];
      var w = meta.w, h = meta.h, R = meta.regions.length, N = w * h;
      cv.width = w; cv.height = h;
      var mc = document.createElement('canvas'); mc.width = w; mc.height = h;
      var mx = mc.getContext('2d', { willReadFrequently: true }); mx.imageSmoothingEnabled = false; mx.drawImage(mapImg, 0, 0, w, h);
      var md = mx.getImageData(0, 0, w, h).data;
      var reg = new Uint16Array(N);
      for (var i = 0, j = 0; i < N; i++, j += 4) reg[i] = md[j] | (md[j + 1] << 8);
      var oc = document.createElement('canvas'); oc.width = w; oc.height = h;
      var ox = oc.getContext('2d', { willReadFrequently: true }); ox.drawImage(orig, 0, 0, w, h);
      var od = ox.getImageData(0, 0, w, h).data;
      // Papier: sehr helle, warme Fassung des Originals (Umriss-Zeichnung)
      var paper = new Uint8ClampedArray(N * 4);
      for (var k = 0; k < N; k++) {
        var q = k * 4, l = 0.299 * od[q] + 0.587 * od[q + 1] + 0.114 * od[q + 2];
        var v = 214 + 0.16 * l;
        paper[q] = v + 4; paper[q + 1] = v; paper[q + 2] = v - 10; paper[q + 3] = 255;
      }
      // Umrisse an Feldgrenzen
      for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
        var ii = y * w + x, rr = reg[ii];
        if ((x + 1 < w && reg[ii + 1] !== rr) || (y + 1 < h && reg[ii + w] !== rr)) { var qq = ii * 4; paper[qq] = 150; paper[qq + 1] = 142; paper[qq + 2] = 128; }
      }
      // Reihenfolge: Farbe fuer Farbe (wie beim Malen nach Zahlen), innerhalb einer Farbe raeumlich fortlaufend
      var order = [];
      for (var r = 0; r < R; r++) order.push(r);
      var regs = meta.regions;
      order.sort(function (p1, p2) { var c1 = regs[p1][0], c2 = regs[p2][0]; if (c1 !== c2) return c1 - c2; return (regs[p1][1] + regs[p1][2] * 0.35) - (regs[p2][1] + regs[p2][2] * 0.35); });
      var rank = new Uint16Array(R); order.forEach(function (rid, n) { rank[rid] = n; });
      var startOf = new Float32Array(R), alpha = new Float32Array(R), pix = [];
      for (var rr2 = 0; rr2 < R; rr2++) pix.push([]);
      for (var k2 = 0; k2 < N; k2++) if (reg[k2] < R) pix[reg[k2]].push(k2);
      var T0 = 900, PAINT = 15000, FADE = 900;
      for (var n2 = 0; n2 < R; n2++) startOf[order[n2]] = T0 + PAINT * n2 / R;
      var img = cx.createImageData(w, h); img.data.set(paper);
      cx.putImageData(img, 0, 0);
      introState.painted = true;
      var t0 = performance.now(), done = false;
      var pending = [];
      function frame(now) {
        if (!alive) return;
        var t = now - t0;
        var changed = false;
        for (var n = 0; n < R; n++) {
          if (alpha[n] >= 1 || t < startOf[n]) continue;
          var al = Math.min(1, (t - startOf[n]) / FADE);
          al = al * al * (3 - 2 * al); // weiches Ein- und Ausblenden
          alpha[n] = al; changed = true;
          var list = pix[n], d = img.data;
          for (var m = 0; m < list.length; m++) {
            var p4 = list[m] * 4;
            d[p4] = paper[p4] + (od[p4] - paper[p4]) * al;
            d[p4 + 1] = paper[p4 + 1] + (od[p4 + 1] - paper[p4 + 1]) * al;
            d[p4 + 2] = paper[p4 + 2] + (od[p4 + 2] - paper[p4 + 2]) * al;
          }
        }
        if (changed) cx.putImageData(img, 0, 0);
        var prog = Math.max(0, Math.min(1, (t - T0) / (PAINT + FADE)));
        if (bar) bar.style.width = (100 * prog).toFixed(1) + '%';
        if (t > T0 + PAINT + FADE + 200 && !done) { done = true; cx.drawImage(orig, 0, 0, w, h); o.classList.add('bi-done'); }
        if (t > T0 + PAINT + FADE + 3400) { if (introState.mode === 'canvas') showCard(o, 'ended'); return; }
        raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
    }).catch(function () { clearTimeout(guard); if (alive && document.getElementById('betaIntro')) showCard(o, 'error'); });
  }
  function openIntro(force) {
    var cinema = window.MasilanoIntros;
    if (cinema) {
      if (cinema.active) return;
      introState.mode = 'film';
      return cinema.playInApp('app', !!force).then(function (reason) {
        introState.mode = 'closed'; introState.reason = reason;
      });
    }
    if (document.getElementById('betaIntro')) return;
    var o = el('div', 'beta-intro');
    o.id = 'betaIntro'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', t('introCardTitle'));
    /* Vollbild auch dann, wenn beta.css noch nicht geladen ist (allererster Start, langsames Netz) */
    o.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;width:100%;height:100%;z-index:10000;background:#101c34;display:flex;align-items:center;justify-content:center;overflow:hidden';
    o.innerHTML = '<button type="button" class="bi-skip">' + esc(t('introSkip')) + '</button>' +
      '<div class="bi-stage"></div><div class="bi-bar"><i></i></div>';
  /* Grundlayout des Intros auch dann, wenn beta.css fehlt (Spezifitaet 0 durch :where, beta.css hat immer Vorrang) */
  if (!document.getElementById('betaIntroBase')) {
    var fb = document.createElement('style'); fb.id = 'betaIntroBase';
    fb.textContent = ':where(#betaIntro) .bi-skip{position:absolute;top:12px;right:12px;z-index:2;min-height:40px;padding:6px 12px;font-size:13px;color:rgba(241,230,207,.72);background:transparent;border:0;text-decoration:underline}' +
      ':where(#betaIntro) .bi-stage{width:100%;height:100%;box-sizing:border-box;display:flex;align-items:center;justify-content:center;padding:56px 16px 28px}' +
      ':where(#betaIntro) .bi-art{margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;max-width:100%;max-height:100%}' +
      ':where(#betaIntro) .bi-frame{padding:7px;max-width:100%;line-height:0;background:#b08d4a}' +
      ':where(#betaIntro) .bi-canvas{display:block;width:auto;height:auto;max-width:min(92vw,720px);max-height:66vh;background:#ece6da}' +
      ':where(#betaIntro) .bi-bar{position:absolute;left:0;right:0;bottom:0;height:2px}' +
      ':where(#betaIntro) .bi-cap{margin-top:18px;text-align:center;color:#f1e6cf;opacity:0;line-height:1.3}:where(#betaIntro).bi-done .bi-cap{opacity:1}' +
      ':where(#betaIntro) .bi-cap-t{display:block;font-family:Georgia,serif;font-size:24px}:where(#betaIntro) .bi-cap-a{display:block;margin-top:4px;font-size:14px;color:#c9b58c}';
    document.head.appendChild(fb);
  }
    document.body.appendChild(o); document.body.classList.add('beta-intro-on');
    o.querySelector('.bi-skip').onclick = closeIntro;
    introState.painted = false; introState.stop = null;
    var why = slowNet() || (reduceMotion() ? 'motion' : '');
    if (why && !force) { showCard(o, why); return; }
    if (navigator.onLine === false) { showCard(o, 'offline'); return; }
    /* v1051 Fehlerbehebung: Bild der Startkarte schon waehrend des Intros laden, damit es beim Erscheinen der Karte sofort sichtbar ist (vorher kurz leere Flaeche) */
    try { var pre = new Image(); pre.decoding = 'async'; pre.src = IN.poster || ''; } catch (e) {}
    startCanvasIntro(o);
  }
  function maybeIntro() {
    var cinema = window.MasilanoIntros;
    if (!IN.enabled || !cinema || !cinema.isLaunch) return;
    openIntro(false);
  }

  /* ---------- Einstellungen: Intro und Beta-Hinweis ---------- */
  function addSettings() {
    var card = document.querySelector('#settings .card');
    if (!card || card.querySelector('.beta-set')) return;
    var btns = card.querySelector('.btns');
    var row = el('div', 'setrow setcol beta-set');
    row.innerHTML = '<div class="settx"><div class="sett">' + esc(t('betaTitle')) + '</div><p class="sets">' + esc(t('betaBody')) + '</p><p class="sets">' + esc(t('betaFeedback')) + '</p></div>' +
      (IN.enabled ? '<button type="button" class="btn ghost" id="betaIntroReplay">' + esc(t('introReplay')) + '</button>' : '');
    card.insertBefore(row, btns);
    var b = row.querySelector('#betaIntroReplay');
    var cinema = window.MasilanoIntros;
    if (b && cinema) {
      // Das Einstellungsblatt bleibt unter dem Dialog bestehen.
      b.textContent = t('introReplay') + ' · Brief 782 (DE)';
      b.onclick = function () { openIntro(true); };
      ['vangogh', 'monet', 'hokusai', 'klimt', 'anker', 'hodler'].forEach(function (id) {
        var a = el('button', 'btn ghost');
        a.type = 'button'; a.dataset.film = id;
        a.textContent = cinema.films[id].title + ' (DE)';
        a.onclick = function () { cinema.playInApp(id, true); };
        row.appendChild(a);
      });
      return;
    }
    if (b) b.onclick = function () { var s = document.getElementById('settings'); if (s) s.classList.add('hidden'); openIntro(true); };
  }
  function relabelVersion() {
    document.querySelectorAll('.ver').forEach(function (v) { v.textContent = t('betaBadge') + ' ' + (B.build || ''); });
  }
  function refresh() {
    relabelPrints(); relabelVersion();
    var old = document.querySelector('#settings .beta-set'); if (old) old.remove();
    addSettings();
  }
  window.MASILANO_BETA_UI = { printsSoon: printsSoon, openIntro: openIntro, closeIntro: closeIntro, refresh: refresh, get introState() { return introState; } };
  function boot() {
    refresh();
    maybeIntro();
    var prev = window.__i18nOnChange;
    window.__i18nOnChange = function (l) { if (typeof prev === 'function') prev(l); setTimeout(refresh, 0); };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
