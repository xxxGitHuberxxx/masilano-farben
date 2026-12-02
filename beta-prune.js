/* Masilano Beta: blendet die in MASILANO_BETA.hideWorks genannten Werke aus
   (Galerie, Wege, Tagesbild). Leere Stationen fallen weg. Fortschritt bleibt gespeichert. */
(function () {
  var B = window.MASILANO_BETA || {};
  var H = {};
  (B.hideWorks || []).forEach(function (id) { H[id] = true; });
  function has(id) { return !!(id && H[id]); }
  function pruneArr(a) {
    if (!Array.isArray(a)) return;
    for (var i = a.length - 1; i >= 0; i--) if (a[i] && has(a[i].id)) a.splice(i, 1);
  }
  function prunePaths() {
    (window.PATHS || []).forEach(function (p) {
      if (!p || !Array.isArray(p.stations)) return;
      p.stations.forEach(function (st) {
        if (st && Array.isArray(st.works)) st.works = st.works.filter(function (w) { return !(w && has(w.pid)); });
      });
      p.stations = p.stations.filter(function (st) { return !st || !Array.isArray(st.works) || st.works.length > 0; });
    });
  }
  /* Optional: ganze Wege ausblenden (Werke bleiben in der Galerie). Standard leer = wie v1047. */
  var HP = {}; (B.hidePaths || []).forEach(function (id) { HP[id] = true; });
  function prunePathList() {
    var a = window.PATHS; if (!Array.isArray(a)) return;
    for (var i = a.length - 1; i >= 0; i--) if (a[i] && HP[a[i].id]) a.splice(i, 1);
  }
  function pruneStories() {
    (window.STORIES || []).forEach(function (s) {
      if (s && Array.isArray(s.chapters)) s.chapters = s.chapters.filter(function (c) { return !(c && has(c.pid)); });
    });
  }
  window.MASILANO_BETA_HIDDEN = has;
  window.MASILANO_BETA_PRUNE = function () {
    if (!Object.keys(H).length && !Object.keys(HP).length) return;
    pruneArr(window.PAINTINGS); pruneArr(window.STORY_WORKS); pruneArr(window.PATH_WORKS);
    prunePaths(); prunePathList(); pruneStories();
  };
  window.MASILANO_BETA_PRUNE();
  /* L-BETA-02: Etikett «Kurzer Weg» (DE Original; EN/ES/FR/IT KI-Uebersetzung, nicht muttersprachlich geprueft) */
  var SP = {}; (B.shortPaths || []).forEach(function (id) { SP[id] = true; });
  var SHORT_TX = {
    de: ['Kurzer Weg', 'Kurzer Weg: Dieser Weg hat weniger als drei Stationen oder Stationen mit nur einem Bild. Er ist kürzer als die übrigen Malerwege.'],
    en: ['Short path', 'Short path: this path has fewer than three stations or stations with only one picture. It is shorter than the other artist paths.'],
    es: ['Camino corto', 'Camino corto: este camino tiene menos de tres estaciones o estaciones con un solo cuadro. Es más corto que los demás caminos.'],
    fr: ['Parcours court', 'Parcours court : ce parcours compte moins de trois étapes ou des étapes avec un seul tableau. Il est plus court que les autres.'],
    it: ['Percorso breve', 'Percorso breve: questo percorso ha meno di tre tappe o tappe con un solo quadro. È più breve degli altri percorsi.']
  };
  function stx() { var l = (window.I18N && window.I18N.lang) || 'de'; return SHORT_TX[l] || SHORT_TX.de; }
  window.MASILANO_BETA_IS_SHORT = function (p) { return !!(p && SP[p.id]); };
  window.MASILANO_BETA_SHORT = function (p) { return p && SP[p.id] ? ' <span class="beta-short">' + stx()[0] + '</span>' : ''; };
  window.MASILANO_BETA_SHORT_NOTE = function (p) { return p && SP[p.id] ? '<p class="beta-short-note">' + stx()[1] + '</p>' : ''; };
})();
