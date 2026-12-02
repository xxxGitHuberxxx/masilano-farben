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
      introCardNote: 'Das Video ist gerade nicht verfügbar (offline oder langsame Verbindung). Du verpasst nichts – du kannst es später in den Einstellungen ansehen.',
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
      introCardNote: 'The video is not available right now (offline or slow connection). You are not missing anything – you can watch it later in Settings.',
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
      introCardNote: 'El vídeo no está disponible ahora (sin conexión o conexión lenta). Puedes verlo más tarde en Ajustes.',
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
      introCardNote: 'La vidéo n’est pas disponible pour le moment (hors ligne ou connexion lente). Tu peux la regarder plus tard dans les réglages.',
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
      introCardNote: 'Il video non è disponibile ora (offline o connessione lenta). Puoi guardarlo più tardi nelle impostazioni.',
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
    var o = document.getElementById('betaIntro');
    if (!o) return;
    var v = o.querySelector('video'); if (v) { try { v.pause(); v.removeAttribute('src'); while (v.firstChild) v.removeChild(v.firstChild); v.load(); } catch (e) {} }
    o.remove(); markIntro(); document.body.classList.remove('beta-intro-on');
    introState.mode = 'closed';
  }
  function showCard(o, reason) {
    introState.mode = 'card'; introState.reason = reason || '';
    var box = o.querySelector('.bi-stage');
    box.innerHTML = '<div class="bi-card"><img src="' + esc(IN.poster || '') + '" alt="" class="bi-poster" decoding="async">' +
      '<h2>' + esc(t('introCardTitle')) + '</h2><p>' + esc(t('introCardBody')) + '</p>' +
      (reason && reason !== 'motion' && reason !== 'ended' ? '<p class="bi-note">' + esc(t('introCardNote')) + '</p>' : '') +
      '<button type="button" class="btn bi-go">' + esc(t('introStart')) + '</button></div>';
    box.querySelector('.bi-go').onclick = closeIntro;
  }
  function openIntro(force) {
    if (document.getElementById('betaIntro')) return;
    var o = el('div', 'beta-intro');
    o.id = 'betaIntro'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', t('introCardTitle'));
    o.innerHTML = '<button type="button" class="bi-skip">' + esc(t('introSkip')) + '</button><div class="bi-stage"></div><div class="bi-bar"><i></i></div>';
    document.body.appendChild(o); document.body.classList.add('beta-intro-on');
    o.querySelector('.bi-skip').onclick = closeIntro;
    var why = slowNet() || (reduceMotion() ? 'motion' : '');
    if (why && !force) { showCard(o, why); return; }
    if (navigator.onLine === false) { showCard(o, 'offline'); return; }
    introState.mode = 'video';
    var v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
    v.preload = 'auto'; v.poster = IN.poster || ''; v.className = 'bi-video';
    var s1 = document.createElement('source'); s1.src = (IN.src || '') + '.webm'; s1.type = 'video/webm; codecs="vp9"';
    var s2 = document.createElement('source'); s2.src = (IN.src || '') + '.mp4'; s2.type = 'video/mp4';
    v.appendChild(s1); v.appendChild(s2);
    o.querySelector('.bi-stage').appendChild(v);
    var bar = o.querySelector('.bi-bar i');
    var started = false;
    var guard = setTimeout(function () { if (!started && document.getElementById('betaIntro')) { try { v.pause(); } catch (e) {} showCard(o, 'slow'); } }, IN.maxWaitMs || 5000);
    v.addEventListener('playing', function () { started = true; clearTimeout(guard); introState.reason = 'playing'; });
    v.addEventListener('timeupdate', function () { if (v.duration) bar.style.width = (100 * v.currentTime / v.duration).toFixed(1) + '%'; });
    v.addEventListener('ended', function () { showCard(o, 'ended'); });
    v.addEventListener('error', function () { clearTimeout(guard); showCard(o, 'error'); }, true);
    s2.addEventListener('error', function () { clearTimeout(guard); if (!started) showCard(o, 'error'); });
    var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
  }
  function maybeIntro() {
    if (!IN.enabled || introSeen()) return;
    if (hasProgress()) { markIntro(); return; }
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
