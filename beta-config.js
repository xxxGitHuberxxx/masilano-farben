/* Masilano Beta-Konfiguration (L-BETA-01, lokaler Beta-Kandidat v1048).
   Diese Datei steuert NUR den Beta-Build. Sie ist kein Teil der Live-App.
   Jede Abweichung von der Live-App ist ein Vorschlag zur Freigabe durch Andi. */
window.MASILANO_BETA = {
  build: '10.48-beta2',
  /* Kunstdrucke: 'coming-soon' = Hinweis «Kunstdrucke – in Vorbereitung», ohne Preise,
     ohne Bestellknopf, ohne Checkout-Link. 'hidden' = wie v1047 (gar nichts sichtbar). */
  prints: 'coming-soon',
  /* Rangliste: 'paused' = im Beta-Build geschlossen (keine Anmeldung, keine Abschluss-Meldung,
     keine Netzwerkanfrage an den Ranglisten-Dienst). Nur «Mich austragen» bleibt fuer Personen,
     die frueher schon einen Code hatten. 'open' erst nach den Einzelfreigaben C1–C6. */
  ranking: 'paused',
  /* Intro beim ersten Start (Prototyp mit Platzhaltervideo aus echten Bildschirmaufnahmen). */
  intro: { enabled: true, key: 'masilano.intro.v1', src: 'intro/intro-v1', poster: 'data/irises-hero.webp', maxWaitMs: 5000 },
  /* Vorschlag (offene Entscheidung Andi): Werke, die der Motivregel widersprechen, im Beta-Build ausblenden.
     sorrow = Van Gogh «Sorrow» (Akt), fate = Franz Marc «Tierschicksale» (Untergang/Leiden der Tiere).
     Leere Liste = wie v1047. */
  hideWorks: ['sorrow', 'fate',
    /* Gruppe B (L-BETA-01, Titel-Stichwortsuche + Sichtpruefung der Vorschaubilder, 1.12.2026), gleiche Motivregel:
       Tod: skullcig (Van Gogh, Schaedel), deathbed, deathfig, riamunkbed (Klimt, Totenbett/Tod);
       Jagd: hunters (Bruegel, Jaeger im Schnee), cwruine (Caspar Wolf, Jaeger);
       Fischerei/Fische: kinufish, torchfish (Hokusai), harvekinder (Hodler), csangler (Spitzweg), mnfishing (Manet), jsfish (Sargent), owvenedig (Fischmarkt);
       Krieg: hjena (Hodler, Aufbruch zu den Freiheitskriegen). */
    'skullcig', 'deathbed', 'deathfig', 'riamunkbed', 'hunters', 'cwruine',
    'kinufish', 'torchfish', 'harvekinder', 'csangler', 'mnfishing', 'jsfish', 'owvenedig', 'hjena'],
  /* Vorschlag (offene Entscheidung Andi): Wege, die die Regel «mind. 3 Stationen mit je mind. 2 Werken» nicht erfuellen.
     Einstationen-Wege waeren: ['durer','macke','vaneyck','vermeer','waterhouse','leonardo','bruegel','raffael'].
     Standard leer = alle 71 Wege wie v1047 (siehe beta01/offene-fragen.md, Inhalt I3). */
  hidePaths: [],
  /* L-BETA-02: Wege, die die Regel «mind. 3 Stationen mit je mind. 2 Werken» (noch) nicht erfuellen.
     Sie bleiben sichtbar und tragen das Etikett «Kurzer Weg». Liste aus der maschinellen Pruefung
     (logs/wege-pruefung.json); der E2E-Test vergleicht sie mit der live berechneten Struktur. */
  shortPaths: ['durer', 'macke', 'vaneyck', 'vermeer', 'waterhouse', 'leonardo', 'bruegel', 'raffael', 'rousseau',
    'klimt', 'anker', 'friedrich', 'segantini', 'spitzweg', 'wolf', 'diday', 'schindler', 'marc', 'velazquez', 'gauguin'],
  /* Kontakt fuer Rueckmeldungen: masilano@mein.gmx, von Andi am 21.11.2026 festgelegt. */
  feedbackEmail: 'masilano@mein.gmx'
};
