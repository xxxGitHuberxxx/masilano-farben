/* Masilano Beta: Sicherungskopie des Spielstands in IndexedDB (L-BETA-02).
   Befund L-BETA-01: Chrome schreibt Local Storage verzoegert auf den Datentraeger. Wird die App
   ca. 1,5 s nach dem letzten Tipp hart beendet, fehlten die letzten Felder.
   Loesung: Jede Aenderung an einem «masilano.*»-Schluessel wird zusaetzlich in IndexedDB mit
   durability 'strict' (sofort auf den Datentraeger) gespiegelt. Ein Zaehler (Local Storage
   'masilano-save.seq', in IndexedDB unter SEQ) wird bei jeder gespiegelten Aenderung erhoeht.
   Beim Start gilt:
   - IndexedDB-Zaehler > Local-Storage-Zaehler: Local Storage hat Schreibvorgaenge verloren ->
     abweichende Staende aus IndexedDB zurueckschreiben, Seite einmal neu laden.
   - sonst ist Local Storage massgeblich (auch nach Zwischenbetrieb einer Version ohne Spiegel,
     z. B. Rueckfall auf v1046): IndexedDB wird vollstaendig an Local Storage angeglichen.
   Laeuft vor app.js. Keine Daten verlassen das Geraet. */
(function () {
  var PFX = 'masilano.', DB = 'masilano-save', ST = 'kv', SEQK = 'masilano-save.seq', SEQ = '\u0000seq';
  var api = window.MASILANO_SAVE = { ready: false, restored: [], synced: 0, pending: 0, writes: 0, err: null };
  if (!window.indexedDB || !window.localStorage) { api.err = 'unsupported'; return; }
  var ls = window.localStorage, proto = Storage.prototype;
  var origSet = proto.setItem, origRemove = proto.removeItem, origClear = proto.clear;
  function mine(k) { return typeof k === 'string' && k.indexOf(PFX) === 0; }
  // Zustand vor dem Start der App (synchron), Grundlage fuer den Vergleich
  var snap = {}, snapSeq = 0;
  try {
    for (var i = 0; i < ls.length; i++) { var k = ls.key(i); if (mine(k)) snap[k] = ls.getItem(k); }
    snapSeq = parseInt(ls.getItem(SEQK), 10) || 0;
  } catch (e) {}
  var seq = snapSeq, db = null, queue = [];
  function bump() { seq++; try { origSet.call(ls, SEQK, String(seq)); } catch (e) {} }
  function run(ops) {
    if (!db) { Array.prototype.push.apply(queue, ops); return; }
    try {
      var tx = db.transaction(ST, 'readwrite', { durability: 'strict' }), s = tx.objectStore(ST);
      api.pending++;
      ops.forEach(function (o) { if (o[0] === 'put') s.put({ v: o[2], t: Date.now() }, o[1]); else if (o[0] === 'del') s.delete(o[1]); else s.clear(); });
      s.put({ v: String(seq), t: Date.now() }, SEQ);
      tx.oncomplete = function () { api.pending--; api.writes += ops.length; };
      tx.onerror = tx.onabort = function () { api.pending--; api.err = String(tx.error && tx.error.name); };
    } catch (e) { api.err = String(e); }
  }
  proto.setItem = function (k, v) {
    origSet.call(this, k, v);
    if (this === ls && mine(k)) { bump(); run([['put', k, String(v)]]); }
  };
  proto.removeItem = function (k) {
    origRemove.call(this, k);
    if (this === ls && mine(k)) { bump(); run([['del', k]]); }
  };
  proto.clear = function () { origClear.call(this); if (this === ls) { bump(); run([['clear']]); } };
  var req = indexedDB.open(DB, 1);
  req.onupgradeneeded = function () { req.result.createObjectStore(ST); };
  req.onerror = function () { api.err = 'open'; };
  req.onsuccess = function () {
    var d = req.result, tx = d.transaction(ST, 'readonly'), s = tx.objectStore(ST), idb = {}, idbSeq = 0;
    // Lese-Transaktion VOR allen gespiegelten Schreibvorgaengen: sieht den Stand vor diesem Start
    s.openCursor().onsuccess = function (ev) {
      var c = ev.target.result; if (!c) return;
      var v = c.value && c.value.v;
      if (c.key === SEQ) idbSeq = parseInt(v, 10) || 0; else if (typeof v === 'string') idb[c.key] = v;
      c.continue();
    };
    tx.oncomplete = function () {
      db = d;
      var fixed = [], sync = [];
      if (idbSeq > snapSeq) {
        // Local Storage hat Schreibvorgaenge verloren
        Object.keys(idb).forEach(function (k) {
          var v = idb[k];
          if (snap[k] === v) return;
          // nur zurueckschreiben, wenn die App den Schluessel seit dem Start nicht selbst geaendert hat
          if (ls.getItem(k) !== (k in snap ? snap[k] : null)) return;
          try { origSet.call(ls, k, v); fixed.push(k); } catch (e) {}
        });
      } else {
        // Local Storage ist massgeblich: Spiegel vollstaendig angleichen (Erststart nach Update, Rueckfall-Zwischenbetrieb)
        Object.keys(snap).forEach(function (k) { if (idb[k] !== snap[k] && !queue.some(function (o) { return o[1] === k; })) sync.push(['put', k, snap[k]]); });
        Object.keys(idb).forEach(function (k) { if (!(k in snap) && !queue.some(function (o) { return o[1] === k; })) sync.push(['del', k]); });
      }
      if (seq < idbSeq) seq = idbSeq;
      bump();
      var q = sync.concat(queue); queue = []; run(q);
      api.restored = fixed; api.synced = sync.length; api.ready = true;
      var flag = 'masilano-save-reloaded';
      if (fixed.length && !sessionStorage.getItem(flag)) { sessionStorage.setItem(flag, '1'); location.reload(); }
    };
  };
})();
