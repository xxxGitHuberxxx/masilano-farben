# Musik- und Lizenzkatalog der Stationsmusik

Stand: Release v1066, geprüft am 25. Dezember 2026.

Dieser Katalog dokumentiert alle Tonaufnahmen der Stationsmusik für die sechs Künstlerwege Vincent van Gogh, Claude Monet, Katsushika Hokusai, Gustav Klimt, Albert Anker und Ferdinand Hodler. Die maschinenlesbare Fassung mit SHA256-Prüfsummen liegt in `tools/music-sources.json`.

## Grundsätze

- Verwendet werden nur Aufnahmen, die auf Wikimedia Commons als Public Domain (gemeinfrei) oder CC0 gekennzeichnet sind. Die Lizenzangaben wurden über die Commons-API (`action=query&prop=imageinfo&iiprop=extmetadata|url|size`) gelesen.
- Alle lokalen Dateien liegen als `.opus` und `.m4a` vor, 48 kHz Stereo, auf etwa -22 LUFS normalisiert, mit sanftem Ein- und Ausblenden.
- Die Begleittexte unterscheiden zwischen Musik, deren Umfeld in Briefen belegt ist (`kind: "documented"`, Anzeige «In den Briefen belegt»), und Musik seiner Zeit (`kind: "period"`). Kein Begleittext behauptet, ein Künstler habe ein bestimmtes Stück nachweislich gehört, wenn das nicht belegt ist.

## Übersicht

| Künstler | Paket | Aufnahmen | Stationen |
|---|---|---|---|
| Vincent van Gogh | `music-vangogh.js` | 9 | 29 |
| Claude Monet | `music-monet.js` | 4 | 24 |
| Katsushika Hokusai | `music-hokusai.js` | 4 | 17 |
| Gustav Klimt | `music-klimt.js` | 4 | 19 |
| Albert Anker | `music-anker.js` | 4 | 18 |
| Ferdinand Hodler | `music-hodler.js` | 4 | 19 |

## Vincent van Gogh

### Bach / Busoni: Nun komm, der Heiden Heiland, BWV 659

- Kennung: `chorale`, Einordnung: `documented`
- Komposition: Choralvorspiel Nun komm, der Heiden Heiland, BWV 659 (ca. 1708-1717), für Klavier übertragen von Ferruccio Busoni
- Komponist: Johann Sebastian Bach (1685-1750), Klavierübertragung von Ferruccio Busoni (1907-1909)
- Werkjahr: ca. 1708-1717 (Original für Orgel); Übertragung 1907-1909
- Tonaufnahme, Interpreten: Membeth (eigene Aufnahme)
- Aufnahmejahr oder Herkunft: 2012 (Commons-Datum 7. Dezember 2012)
- Quelle: [File:Bach.Busoni.Nun.komm.der.Heiden.Heiland.BWV.659.mitteltoenig.ogg](https://commons.wikimedia.org/wiki/File:Bach.Busoni.Nun.komm.der.Heiden.Heiland.BWV.659.mitteltoenig.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/9/97/Bach.Busoni.Nun.komm.der.Heiden.Heiland.BWV.659.mitteltoenig.ogg
- Lizenz: Public domain. Commons: Public domain (PD-self, Kategorie CC-Zero). Der Aufnahmeurheber hat die eigene Aufnahme freigegeben; die Komposition ist seit langem gemeinfrei.
- Lokale Dateien: `music/chorale.opus` (864378 Bytes), `music/chorale.m4a` (987115 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -22.1 LUFS (Opus) und -22.2 LUFS (M4A), Spitzenpegel -4.0 dBFS
- Stationen (2): `borinage`, `etten`
- Quellenangabe in der App: Aufnahme: Membeth, Wikimedia Commons, gemeinfrei.
- Briefquellen: https://vangoghletters.org/vg/letters/let096/letter.html, https://vangoghletters.org/vg/letters/let092/letter.html

### Schumann: Träumerei, Kinderszenen op. 15

- Kennung: `traeumerei`, Einordnung: `period`
- Komposition: Kinderszenen op. 15 Nr. 7, Träumerei
- Komponist: Robert Schumann (1810-1856)
- Werkjahr: 1838
- Tonaufnahme, Interpreten: Musopen (Interpret auf der Commons-Seite nicht namentlich genannt: "see Musopen for performance author information")
- Aufnahmejahr oder Herkunft: nicht angegeben (Commons-Upload aus Musopen)
- Quelle: [File:Robert Schumann - scenes from childhood, op. 15 - vii. dreaming.ogg](https://commons.wikimedia.org/wiki/File:Robert_Schumann_-_scenes_from_childhood,_op._15_-_vii._dreaming.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/0/06/Robert_Schumann_-_scenes_from_childhood%2C_op._15_-_vii._dreaming.ogg
- Lizenz: Public domain. Commons: Public domain (PD-author, CC-PD-Mark, VRTS-Freigabe bestätigt); Musopen stellt die Aufnahme als gemeinfrei bereit.
- Lokale Dateien: `music/traeumerei.opus` (945899 Bytes), `music/traeumerei.m4a` (989942 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -21.9 LUFS (Opus) und -22.0 LUFS (M4A), Spitzenpegel -5.7 dBFS
- Stationen (3): `haag-meer`, `haag-sien`, `drenthe`
- Quellenangabe in der App: Aufnahme: Musopen / Wikimedia Commons, gemeinfrei.

### Bach: Präludium e-Moll, BWV 855

- Kennung: `bach-em`, Einordnung: `documented`
- Komposition: Das Wohltemperierte Klavier, Teil 1, Präludium Nr. 10 e-Moll, BWV 855
- Komponist: Johann Sebastian Bach (1685-1750)
- Werkjahr: 1722
- Tonaufnahme, Interpreten: Kimiko Ishizaka (Open Well-Tempered Clavier)
- Aufnahmejahr oder Herkunft: 2015 (Commons-Datum 19. März 2015)
- Quelle: [File:Kimiko Ishizaka - Bach - Well-Tempered Clavier, Book 1 - 19 Prelude No. 10 in E minor, BWV 855.ogg](https://commons.wikimedia.org/wiki/File:Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier,_Book_1_-_19_Prelude_No._10_in_E_minor,_BWV_855.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/c/cb/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_19_Prelude_No._10_in_E_minor%2C_BWV_855.ogg
- Lizenz: CC0. Commons: CC0 (die Interpretin hat die Aufnahme unter CC0 freigegeben).
- Lokale Dateien: `music/bach-em.opus` (840025 Bytes), `music/bach-em.m4a` (996658 Bytes)
- Technik: 120.81 s, 48000 Hz, 2 Kanäle, Lautheit -21.9 LUFS (Opus) und -22.0 LUFS (M4A), Spitzenpegel -5.9 dBFS
- Stationen (1): `nuenen`
- Quellenangabe in der App: Aufnahme: Kimiko Ishizaka, Open Well-Tempered Clavier, CC0.
- Briefquellen: https://vangoghletters.org/vg/letters/let683/letter.html

### Chopin: Nocturne Es-Dur op. 9 Nr. 2

- Kennung: `nocturne-op9`, Einordnung: `period`
- Komposition: Nocturne Es-Dur op. 9 Nr. 2
- Komponist: Frédéric Chopin (1810-1849)
- Werkjahr: 1830-1832
- Tonaufnahme, Interpreten: Peter Johnston
- Aufnahmejahr oder Herkunft: nicht angegeben
- Quelle: [File:Chopin Nocturne No. 2 in E Flat Major, Op. 9.ogg](https://commons.wikimedia.org/wiki/File:Chopin_Nocturne_No._2_in_E_Flat_Major,_Op._9.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/0/04/Chopin_Nocturne_No._2_in_E_Flat_Major%2C_Op._9.ogg
- Lizenz: CC0. Commons: CC0 (Musopen).
- Lokale Dateien: `music/nocturne-op9.opus` (925743 Bytes), `music/nocturne-op9.m4a` (990392 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -21.9 LUFS (Opus) und -22.0 LUFS (M4A), Spitzenpegel -9.3 dBFS
- Stationen (1): `antwerp`
- Quellenangabe in der App: Aufnahme: Peter Johnston, Musopen, CC0.

### Satie: Gymnopédie Nr. 1

- Kennung: `gymnopedie`, Einordnung: `period`
- Komposition: Gymnopedie Nr. 1
- Komponist: Erik Satie (1866-1925)
- Werkjahr: 1888 (in Paris veröffentlicht)
- Tonaufnahme, Interpreten: Teknopazzo (eigene Aufnahme)
- Aufnahmejahr oder Herkunft: nicht angegeben
- Quelle: [File:Gymnopedie No. 1..ogg](https://commons.wikimedia.org/wiki/File:Gymnopedie_No._1..ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/b/b7/Gymnopedie_No._1..ogg
- Lizenz: CC0. Commons: CC0 (eigene Aufnahme des Hochladenden).
- Lokale Dateien: `music/gymnopedie.opus` (829235 Bytes), `music/gymnopedie.m4a` (988427 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -22.1 LUFS (Opus) und -22.1 LUFS (M4A), Spitzenpegel -4.1 dBFS
- Stationen (4): `paris-city`, `paris-friends`, `paris-asnieres`, `paris-self`
- Quellenangabe in der App: Aufnahme: Teknopazzo, Wikimedia Commons, CC0.

### Wagner: Tannhäuser-Ouvertüre (Anfang, Pilgerchor)

- Kennung: `tannhauser`, Einordnung: `documented`
- Komposition: Ouvertüre zu Tannhäuser, Anfang (Pilgerchor), erste 118 Sekunden
- Komponist: Richard Wagner (1813-1883)
- Werkjahr: 1845 (Uraufführung der Oper)
- Tonaufnahme, Interpreten: United States Marine Band (Album Director's Choice)
- Aufnahmejahr oder Herkunft: 1995 (22. bis 25. Mai 1995)
- Quelle: [File:Overture to Tannhauser - U.S. Marine Band.ogg](https://commons.wikimedia.org/wiki/File:Overture_to_Tannhauser_-_U.S._Marine_Band.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/d/d5/Overture_to_Tannhauser_-_U.S._Marine_Band.ogg
- Lizenz: Public domain. Commons: Public domain als Werk der US-Bundesregierung (PD US Marines), entstanden im Rahmen des Dienstes.
- Lokale Dateien: `music/tannhauser.opus` (770016 Bytes), `music/tannhauser.m4a` (974176 Bytes)
- Technik: 118.01 s, 48000 Hz, 2 Kanäle, Lautheit -22.6 LUFS (Opus) und -22.7 LUFS (M4A), Spitzenpegel -6.6 dBFS
- Stationen (6): `arles-arrive`, `arles-sea`, `arles-harvest`, `arles-house`, `arles-portraits`, `arles-night`
- Quellenangabe in der App: Aufnahme: United States Marine Band, gemeinfrei (Arbeit der US-Regierung).
- Briefquellen: https://vangoghletters.org/vg/letters/let621/letter.html, https://vangoghletters.org/vg/letters/let683/letter.html, https://vangoghletters.org/vg/letters/let686/letter.html

### Chopin: Berceuse op. 57

- Kennung: `berceuse`, Einordnung: `period`
- Komposition: Berceuse Des-Dur op. 57
- Komponist: Frédéric Chopin (1810-1849)
- Werkjahr: 1843-1844
- Tonaufnahme, Interpreten: Veronica van der Knaap, öffentliches Konzert in Christchurch, Neuseeland
- Aufnahmejahr oder Herkunft: 2002 (4. Mai 2002)
- Quelle: [File:Chopin-Berceuse.ogg](https://commons.wikimedia.org/wiki/File:Chopin-Berceuse.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/d/d5/Chopin-Berceuse.ogg
- Lizenz: Public domain. Commons: Public domain (PD-self, vom Rechteinhaber freigegeben).
- Lokale Dateien: `music/berceuse.opus` (831822 Bytes), `music/berceuse.m4a` (989433 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -22.0 LUFS (Opus) und -22.0 LUFS (M4A), Spitzenpegel -3.3 dBFS
- Stationen (2): `arles-gauguin`, `arles-recovery`
- Quellenangabe in der App: Aufnahme: Veronica van der Knaap, öffentliches Konzert, Wikimedia Commons, gemeinfrei.

### Chopin: Nocturne g-Moll op. 15 Nr. 3

- Kennung: `nocturne-op15`, Einordnung: `period`
- Komposition: Nocturne g-Moll op. 15 Nr. 3
- Komponist: Frédéric Chopin (1810-1849)
- Werkjahr: 1830-1833
- Tonaufnahme, Interpreten: Olga Gurevich
- Aufnahmejahr oder Herkunft: unbekannt (Commons-Kategorie Unknown date)
- Quelle: [File:Chopin Nocturne in G minor, Op 15 no 3 Olga Gurevich.ogg](https://commons.wikimedia.org/wiki/File:Chopin_Nocturne_in_G_minor,_Op_15_no_3_Olga_Gurevich.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/e/ed/Chopin_Nocturne_in_G_minor%2C_Op_15_no_3_Olga_Gurevich.ogg
- Lizenz: CC0. Commons: CC0 (Musopen).
- Lokale Dateien: `music/nocturne-op15.opus` (858009 Bytes), `music/nocturne-op15.m4a` (991325 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -22.0 LUFS (Opus) und -22.1 LUFS (M4A), Spitzenpegel -4.7 dBFS
- Stationen (7): `stremy-garden`, `stremy-cypress`, `stremy-olives`, `stremy-fields`, `stremy-copies`, `stremy-people`, `stremy-spring`
- Quellenangabe in der App: Aufnahme: Olga Gurevich, Musopen, CC0.

### Chopin: Nocturne e-Moll op. 72 Nr. 1

- Kennung: `nocturne-op72`, Einordnung: `period`
- Komposition: Nocturne e-Moll op. 72 Nr. 1 (nachgelassen)
- Komponist: Frédéric Chopin (1810-1849)
- Werkjahr: 1827 (komponiert), 1855 (veröffentlicht)
- Tonaufnahme, Interpreten: Musopen (Interpret auf der Commons-Seite nicht namentlich genannt)
- Aufnahmejahr oder Herkunft: nicht angegeben
- Quelle: [File:Chopin Nocturne in Em, Op. posth. 72.ogg](https://commons.wikimedia.org/wiki/File:Chopin_Nocturne_in_Em,_Op._posth._72.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/c/cd/Chopin_Nocturne_in_Em%2C_Op._posth._72.ogg
- Lizenz: CC0. Commons: CC0 (Musopen).
- Lokale Dateien: `music/nocturne-op72.opus` (919644 Bytes), `music/nocturne-op72.m4a` (991012 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -22.1 LUFS (Opus) und -22.2 LUFS (M4A), Spitzenpegel -9.5 dBFS
- Stationen (3): `auvers-gachet`, `auvers-fields`, `auvers-end`
- Quellenangabe in der App: Aufnahme: Musopen, CC0.

## Claude Monet

### Fauré: Berceuse op. 56 Nr. 1 (aus «Dolly»)

- Kennung: `dolly-berceuse`, Einordnung: `period`
- Komposition: Berceuse op. 56 Nr. 1 aus der Suite Dolly (hier in einer Bearbeitung für Klavier solo)
- Komponist: Gabriel Fauré (1845-1924)
- Werkjahr: 1890er Jahre
- Tonaufnahme, Interpreten: Brian M. Jones
- Aufnahmejahr oder Herkunft: 2010 (September 2010)
- Quelle: [File:Berceuse by Gabriel Fauré op56 no1.ogg](https://commons.wikimedia.org/wiki/File:Berceuse_by_Gabriel_Faur%C3%A9_op56_no1.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/5/5c/Berceuse_by_Gabriel_Faur%C3%A9_op56_no1.ogg
- Lizenz: Public domain. Commons: Public domain (PD-self/PD-old-Markierung, CC-PD-Mark).
- Lokale Dateien: `music/monet/dolly-berceuse.opus` (964275 Bytes), `music/monet/dolly-berceuse.m4a` (990438 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -21.9 LUFS (Opus) und -22.0 LUFS (M4A), Spitzenpegel -4.6 dBFS
- Stationen (6): `lehavre`, `fontainebleau`, `camille`, `grenouillere`, `london`, `zaandam`
- Quellenangabe in der App: Aufnahme: Brian M. Jones, Wikimedia Commons, gemeinfrei.

### Saint-Saëns: Le Cygne (Der Schwan)

- Kennung: `le-cygne`, Einordnung: `period`
- Komposition: Le Cygne (Der Schwan) aus Le Carnaval des animaux
- Komponist: Camille Saint-Saëns (1835-1921)
- Werkjahr: 1886
- Tonaufnahme, Interpreten: Alisa Weilerstein (Violoncello) und Jason Yoder (Klavier), White House Evening of Classical Music
- Aufnahmejahr oder Herkunft: 2009 (4. November 2009)
- Quelle: [File:20091104 Alisa Weilerstein and Jason Yoder - Saint Saëns' The Swan.ogg](https://commons.wikimedia.org/wiki/File:20091104_Alisa_Weilerstein_and_Jason_Yoder_-_Saint_Sa%C3%ABns'_The_Swan.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/2/2a/20091104_Alisa_Weilerstein_and_Jason_Yoder_-_Saint_Sa%C3%ABns%27_The_Swan.ogg
- Lizenz: Public domain. Commons: Public domain (Aufnahme einer Veranstaltung im Weissen Haus, PD US Government).
- Lokale Dateien: `music/monet/le-cygne.opus` (875151 Bytes), `music/monet/le-cygne.m4a` (988849 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -21.2 LUFS (Opus) und -21.2 LUFS (M4A), Spitzenpegel -1.0 dBFS
- Stationen (6): `argenteuil`, `impression`, `argenteuil2`, `saintlazare`, `vetheuil`, `normandie`
- Quellenangabe in der App: Aufnahme: Alisa Weilerstein (Cello) und Jason Yoder (Klavier), WhiteHouse.gov, gemeinfrei.

### Satie: Gnossienne Nr. 1

- Kennung: `gnossienne-1`, Einordnung: `period`
- Komposition: Gnossienne Nr. 1
- Komponist: Erik Satie (1866-1925)
- Werkjahr: 1893 (veröffentlicht)
- Tonaufnahme, Interpreten: La Pianista (eigene Aufnahme)
- Aufnahmejahr oder Herkunft: 2010 (16. November 2010)
- Quelle: [File:Satie - Gnossienne 1.ogg](https://commons.wikimedia.org/wiki/File:Satie_-_Gnossienne_1.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/9/91/Satie_-_Gnossienne_1.ogg
- Lizenz: Public domain. Commons: Public domain (eigene Aufnahme, PD-Markierung).
- Lokale Dateien: `music/monet/gnossienne-1.opus` (907209 Bytes), `music/monet/gnossienne-1.m4a` (988790 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -21.7 LUFS (Opus) und -21.8 LUFS (M4A), Spitzenpegel -2.3 dBFS
- Stationen (6): `riviera`, `belleile`, `creuse`, `giverny1`, `rouen`, `norway`
- Quellenangabe in der App: Aufnahme: La Pianista, Wikimedia Commons, gemeinfrei.

### Debussy: Clair de lune (Suite bergamasque)

- Kennung: `clair-de-lune`, Einordnung: `period`
- Komposition: Clair de lune aus der Suite bergamasque
- Komponist: Claude Debussy (1862-1918)
- Werkjahr: begonnen um 1890, veröffentlicht 1905
- Tonaufnahme, Interpreten: Laurens Goedhart (Klavier)
- Aufnahmejahr oder Herkunft: 2011 (20. August 2011)
- Quelle: [File:Clair de lune (Claude Debussy) Suite bergamasque.ogg](https://commons.wikimedia.org/wiki/File:Clair_de_lune_(Claude_Debussy)_Suite_bergamasque.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/b/be/Clair_de_lune_%28Claude_Debussy%29_Suite_bergamasque.ogg
- Lizenz: Public domain. Commons: Public domain (als gemeinfrei gekennzeichnet). Hinweis: Die Beschreibung verweist auf eine Creative-Commons-Lizenz der SoundCloud-Quelle; massgeblich für die Katalogisierung ist die Lizenzangabe der Commons-Dateiseite (Public domain).
- Lokale Dateien: `music/monet/clair-de-lune.opus` (993922 Bytes), `music/monet/clair-de-lune.m4a` (989090 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -19.8 LUFS (Opus) und -19.8 LUFS (M4A), Spitzenpegel -1.9 dBFS
- Stationen (6): `mattinseine`, `japangarden`, `thames`, `venice`, `lategarden`, `grandes`
- Quellenangabe in der App: Aufnahme: Laurens Goedhart (Klavier, 2011), Wikimedia Commons, gemeinfrei.

## Katsushika Hokusai

### Hauta: Ume ni mo haru (Traditionelle Musik der Edo-Zeit)

- Kennung: `ume-ni-mo-haru`, Einordnung: `period`
- Komposition: Hauta Ume ni mo haru
- Komponist: Traditionell (Hauta, Edo-Zeit)
- Werkjahr: traditionell, Edo-Zeit
- Tonaufnahme, Interpreten: nicht genannt (historische Schellackaufnahme)
- Aufnahmejahr oder Herkunft: 1931, veröffentlicht in Musik des Orients, hrsg. von E. M. von Hornbostel, Berlin, Lindström A.G.
- Quelle: [File:Ha-uta Umenimo haru (1931).ogg](https://commons.wikimedia.org/wiki/File:Ha-uta_Umenimo_haru_(1931).ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/1/12/Ha-uta_Umenimo_haru_%281931%29.ogg
- Lizenz: Public domain. Commons: Public domain (historische Aufnahme von 1931).
- Lokale Dateien: `music/hokusai/ume-ni-mo-haru.opus` (793690 Bytes), `music/hokusai/ume-ni-mo-haru.m4a` (988589 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -21.6 LUFS (Opus) und -21.6 LUFS (M4A), Spitzenpegel -2.5 dBFS
- Stationen (5): `edo`, `sori`, `azuma`, `earlyland`, `surimono`
- Quellenangabe in der App: Historische Aufnahme: Musik des Orients (1931), Wikimedia Commons, gemeinfrei.

### Shika no Tōne (Shakuhachi-Honkyoku, Edo-Tradition)

- Kennung: `shika-no-tone`, Einordnung: `period`
- Komposition: Shika no Tōne
- Komponist: Traditionell (Shakuhachi-Honkyoku)
- Werkjahr: traditionell, Edo-Zeit
- Tonaufnahme, Interpreten: Araki Kodō III (1879-1935); bearbeitete Fassung von Torsodog (2008)
- Aufnahmejahr oder Herkunft: zwischen 1925 und 1937 (Victor 13029)
- Quelle: [File:Shikanotoone new.ogg](https://commons.wikimedia.org/wiki/File:Shikanotoone_new.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/2/2f/Shikanotoone_new.ogg
- Lizenz: Public domain. Commons: Public domain (PD-Japan-audio; Interpret 1935 gestorben).
- Lokale Dateien: `music/hokusai/shika-no-tone.opus` (1241840 Bytes), `music/hokusai/shika-no-tone.m4a` (991639 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -21.6 LUFS (Opus) und -21.6 LUFS (M4A), Spitzenpegel -10.6 dBFS
- Stationen (5): `fujiedo`, `tokkaido`, `provinces`, `fujiicon`, `morefuji`
- Quellenangabe in der App: Historische Aufnahme: Araki Kodō III (ca. 1925 bis 1935, Victor 13029), Wikimedia Commons, gemeinfrei.

### Nagauta: Urashima (Traditionelle Musik der Edo-Zeit)

- Kennung: `urashima`, Einordnung: `period`
- Komposition: Nagauta Urashima
- Komponist: Traditionell (Nagauta)
- Werkjahr: traditionell, Edo-Zeit
- Tonaufnahme, Interpreten: nicht genannt (historische Schellackaufnahme)
- Aufnahmejahr oder Herkunft: 1931, veröffentlicht in Musik des Orients, hrsg. von E. M. von Hornbostel, Berlin, Lindström A.G.
- Quelle: [File:Naga-uta Urashima (1931).oga](https://commons.wikimedia.org/wiki/File:Naga-uta_Urashima_(1931).oga)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/4/44/Naga-uta_Urashima_%281931%29.oga
- Lizenz: Public domain. Commons: Public domain (historische Aufnahme von 1931).
- Lokale Dateien: `music/hokusai/urashima.opus` (736477 Bytes), `music/hokusai/urashima.m4a` (987845 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -20.9 LUFS (Opus) und -21.0 LUFS (M4A), Spitzenpegel -3.5 dBFS
- Stationen (4): `waterfalls`, `bridges`, `kacho`, `chieumi`
- Quellenangabe in der App: Historische Aufnahme: Musik des Orients (1931), Wikimedia Commons, gemeinfrei.

### Koromogae (Traditionelle japanische Hofmusik, Gagaku)

- Kennung: `koromogae`, Einordnung: `period`
- Komposition: Koromogae
- Komponist: Traditionell (Gagaku/Saibara)
- Werkjahr: traditionell
- Tonaufnahme, Interpreten: Kunaishō Gakubu
- Aufnahmejahr oder Herkunft: um 1930 (Victor 13024)
- Quelle: [File:Koromogo-e (c. 1930).ogg](https://commons.wikimedia.org/wiki/File:Koromogo-e_(c._1930).ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/6/6a/Koromogo-e_%28c._1930%29.ogg
- Lizenz: Public domain. Commons: Public domain (historische Aufnahme um 1930).
- Lokale Dateien: `music/hokusai/koromogae.opus` (867478 Bytes), `music/hokusai/koromogae.m4a` (989910 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -21.2 LUFS (Opus) und -21.2 LUFS (M4A), Spitzenpegel -7.1 dBFS
- Stationen (3): `hyakkei`, `poets`, `obuse`
- Quellenangabe in der App: Historische Aufnahme: Kunaishō Gakubu (um 1930, Victor 13024), Wikimedia Commons, gemeinfrei.

## Gustav Klimt

### Johann Strauss II: Geschichten aus dem Wienerwald, op. 325

- Kennung: `wienerwald`, Einordnung: `period`
- Komposition: Geschichten aus dem Wienerwald, Walzer op. 325
- Komponist: Johann Strauss Sohn (1825-1899)
- Werkjahr: 1868
- Tonaufnahme, Interpreten: Musopen (Interpret auf der Commons-Seite nicht genannt)
- Aufnahmejahr oder Herkunft: nicht angegeben
- Quelle: [File:Johann Strauss - G'schichten aus dem Wienerwald, Op.325.ogg](https://commons.wikimedia.org/wiki/File:Johann_Strauss_-_G'schichten_aus_dem_Wienerwald,_Op.325.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/1/19/Johann_Strauss_-_G%27schichten_aus_dem_Wienerwald%2C_Op.325.ogg
- Lizenz: CC0. Commons: CC0 (Musopen).
- Lokale Dateien: `music/klimt/wienerwald.opus` (788671 Bytes), `music/klimt/wienerwald.m4a` (989005 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -21.4 LUFS (Opus) und -21.4 LUFS (M4A), Spitzenpegel -5.0 dBFS
- Stationen (5): `klimtbaum`, `klimtcompagnie`, `klimtburg`, `klimtkhm`, `klimt1892`
- Quellenangabe in der App: Aufnahme: Wikimedia Commons, CC0.

### Beethoven: 32 Variationen in c-Moll, WoO 80

- Kennung: `beethoven-woo80`, Einordnung: `period`
- Komposition: 32 Variationen c-Moll, WoO 80
- Komponist: Ludwig van Beethoven (1770-1827)
- Werkjahr: 1806
- Tonaufnahme, Interpreten: nicht namentlich genannt (Commons: Own work)
- Aufnahmejahr oder Herkunft: nicht angegeben
- Quelle: [File:Beethoven - 32 Variations in C Minor, WoO 80.ogg](https://commons.wikimedia.org/wiki/File:Beethoven_-_32_Variations_in_C_Minor,_WoO_80.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/b/b2/Beethoven_-_32_Variations_in_C_Minor%2C_WoO_80.ogg
- Lizenz: Public domain. Commons: Public domain (CC-PD-Mark, CC-Zero).
- Lokale Dateien: `music/klimt/beethoven-woo80.opus` (891593 Bytes), `music/klimt/beethoven-woo80.m4a` (989101 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -21.8 LUFS (Opus) und -21.9 LUFS (M4A), Spitzenpegel -2.6 dBFS
- Stationen (3): `klimtsecession`, `klimtfakult`, `klimtbeeth`
- Quellenangabe in der App: Aufnahme: Wikimedia Commons, gemeinfrei.

### Brahms: Symphonie Nr. 3 F-Dur op. 90, II. Andante

- Kennung: `brahms-sym3-andante`, Einordnung: `period`
- Komposition: Symphonie Nr. 3 F-Dur op. 90, II. Andante
- Komponist: Johannes Brahms (1833-1897)
- Werkjahr: 1883
- Tonaufnahme, Interpreten: Musopen Symphony Orchestra
- Aufnahmejahr oder Herkunft: nicht angegeben
- Quelle: [File:Brahms, Symphony No. 3 in F Major, Op. 90 - II. Andante.ogg](https://commons.wikimedia.org/wiki/File:Brahms,_Symphony_No._3_in_F_Major,_Op._90_-_II._Andante.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/2/2a/Brahms%2C_Symphony_No._3_in_F_Major%2C_Op._90_-_II._Andante.ogg
- Lizenz: CC0. Commons: CC0 (Musopen).
- Lokale Dateien: `music/klimt/brahms-sym3-andante.opus` (941060 Bytes), `music/klimt/brahms-sym3-andante.m4a` (989276 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -20.0 LUFS (Opus) und -20.1 LUFS (M4A), Spitzenpegel -4.2 dBFS
- Stationen (5): `klimtgold`, `klimtkunstschau`, `klimtstoclet`, `klimtfloege`, `klimtportraits`
- Quellenangabe in der App: Aufnahme: Musopen Symphony Orchestra, Wikimedia Commons, CC0.

### Schubert: Klaviersonate B-Dur D 960, II. Andante sostenuto

- Kennung: `schubert-d960-andante`, Einordnung: `period`
- Komposition: Klaviersonate B-Dur D 960, II. Andante sostenuto
- Komponist: Franz Schubert (1797-1828)
- Werkjahr: 1828
- Tonaufnahme, Interpreten: David H. Porter (Klavier)
- Aufnahmejahr oder Herkunft: 2009 (30. April 2009)
- Quelle: [File:David H Porter - Schuberts Sonata in B Flat D 960 - II Andante sostenuto.ogg](https://commons.wikimedia.org/wiki/File:David_H_Porter_-_Schuberts_Sonata_in_B_Flat_D_960_-_II_Andante_sostenuto.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/a/ac/David_H_Porter_-_Schuberts_Sonata_in_B_Flat_D_960_-_II_Andante_sostenuto.ogg
- Lizenz: CC0. Commons: CC0.
- Lokale Dateien: `music/klimt/schubert-d960-andante.opus` (814847 Bytes), `music/klimt/schubert-d960-andante.m4a` (989087 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -21.4 LUFS (Opus) und -21.5 LUFS (M4A), Spitzenpegel -2.3 dBFS
- Stationen (6): `klimtattersee`, `klimtkammer`, `klimtgarda`, `klimtunterach`, `klimttod`, `klimt1918`
- Quellenangabe in der App: Aufnahme: David H. Porter (Klavier), Wikimedia Commons, CC0.

## Albert Anker

### Schumann: Kinderszenen op. 15, Nr. 1 (Von fremden Ländern und Menschen)

- Kennung: `fremde-laender`, Einordnung: `period`
- Komposition: Kinderszenen op. 15 Nr. 1, Von fremden Ländern und Menschen
- Komponist: Robert Schumann (1810-1856)
- Werkjahr: 1838
- Tonaufnahme, Interpreten: Musopen (Interpret auf der Commons-Seite nicht namentlich genannt)
- Aufnahmejahr oder Herkunft: nicht angegeben
- Quelle: [File:Robert Schumann - scenes from childhood, op. 15 - i. of foreign lands and peoples.ogg](https://commons.wikimedia.org/wiki/File:Robert_Schumann_-_scenes_from_childhood,_op._15_-_i._of_foreign_lands_and_peoples.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/c/ce/Robert_Schumann_-_scenes_from_childhood%2C_op._15_-_i._of_foreign_lands_and_peoples.ogg
- Lizenz: Public domain. Commons: Public domain (PD-author, VRTS-Freigabe bestätigt); Musopen.
- Lokale Dateien: `music/anker/fremde-laender.opus` (913907 Bytes), `music/anker/fremde-laender.m4a` (922910 Bytes)
- Technik: 111.87 s, 48000 Hz, 2 Kanäle, Lautheit -22.4 LUFS (Opus) und -22.4 LUFS (M4A), Spitzenpegel -5.9 dBFS
- Stationen (4): `ankerins`, `ankerdorf`, `ankerkinder`, `ankerschule2`
- Quellenangabe in der App: Aufnahme: Musopen, Wikimedia Commons, gemeinfrei.

### Chopin: Klavierkonzert Nr. 1 e-Moll op. 11, II. Romanze (Klavier und Streichquartett)

- Kennung: `chopin-romanze`, Einordnung: `period`
- Komposition: Klavierkonzert Nr. 1 e-Moll op. 11, II. Romanze, Fassung für Klavier und Streichquartett
- Komponist: Frédéric Chopin (1810-1849)
- Werkjahr: 1830
- Tonaufnahme, Interpreten: Musopen (Interpret auf der Commons-Seite nicht genannt)
- Aufnahmejahr oder Herkunft: nicht angegeben
- Quelle: [File:Chopin - Piano Concerto no. 1, Op. 11 (string quartet)-2.ogg](https://commons.wikimedia.org/wiki/File:Chopin_-_Piano_Concerto_no._1,_Op._11_(string_quartet)-2.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/a/a4/Chopin_-_Piano_Concerto_no._1%2C_Op._11_%28string_quartet%29-2.ogg
- Lizenz: CC0. Commons: CC0 (Musopen).
- Lokale Dateien: `music/anker/chopin-romanze.opus` (896164 Bytes), `music/anker/chopin-romanze.m4a` (991034 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -21.4 LUFS (Opus) und -21.5 LUFS (M4A), Spitzenpegel -5.6 dBFS
- Stationen (4): `ankerparis`, `ankerfamilie`, `ankerfayence`, `anker1880s`
- Quellenangabe in der App: Aufnahme: Wikimedia Commons, CC0.

### Mendelssohn: Ein Sommernachtstraum op. 61, Nocturne

- Kennung: `mendelssohn-nocturne`, Einordnung: `period`
- Komposition: Ein Sommernachtstraum op. 61, Nocturne
- Komponist: Felix Mendelssohn Bartholdy (1809-1847)
- Werkjahr: 1842
- Tonaufnahme, Interpreten: European Archive / Musopen (Einzelinterpret nicht genannt)
- Aufnahmejahr oder Herkunft: nicht angegeben
- Quelle: [File:A Midsummer Night's Dream, Op. 61 - Nocturne.ogg](https://commons.wikimedia.org/wiki/File:A_Midsummer_Night's_Dream,_Op._61_-_Nocturne.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/d/de/A_Midsummer_Night%27s_Dream%2C_Op._61_-_Nocturne.ogg
- Lizenz: Public domain. Commons: Public domain (Musopen).
- Lokale Dateien: `music/anker/mendelssohn-nocturne.opus` (798249 Bytes), `music/anker/mendelssohn-nocturne.m4a` (988073 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -21.3 LUFS (Opus) und -21.3 LUFS (M4A), Spitzenpegel -5.9 dBFS
- Stationen (5): `ankerstill`, `ankercivic`, `ankergotthelf`, `ankerstill2`, `ankerbern1900`
- Quellenangabe in der App: Aufnahme: European Archive, Wikimedia Commons, gemeinfrei.

### Schumann: Kinderszenen op. 15, Nr. 13 (Der Dichter spricht)

- Kennung: `dichter-spricht`, Einordnung: `period`
- Komposition: Kinderszenen op. 15 Nr. 13, Der Dichter spricht
- Komponist: Robert Schumann (1810-1856)
- Werkjahr: 1838
- Tonaufnahme, Interpreten: Musopen (Interpret auf der Commons-Seite nicht namentlich genannt)
- Aufnahmejahr oder Herkunft: nicht angegeben
- Quelle: [File:Robert Schumann - scenes from childhood, op. 15 - xiii. the poet speaks.ogg](https://commons.wikimedia.org/wiki/File:Robert_Schumann_-_scenes_from_childhood,_op._15_-_xiii._the_poet_speaks.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/4/42/Robert_Schumann_-_scenes_from_childhood%2C_op._15_-_xiii._the_poet_speaks.ogg
- Lizenz: Public domain. Commons: Public domain (PD-author, VRTS-Freigabe bestätigt); Musopen.
- Lokale Dateien: `music/anker/dichter-spricht.opus` (958805 Bytes), `music/anker/dichter-spricht.m4a` (990133 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -21.7 LUFS (Opus) und -21.7 LUFS (M4A), Spitzenpegel -3.5 dBFS
- Stationen (5): `ankerins90`, `ankeraquarell`, `anker1905`, `ankerspaet`, `anker1910`
- Quellenangabe in der App: Aufnahme: Musopen, Wikimedia Commons, gemeinfrei.

## Ferdinand Hodler

### Liszt: Transzendentale Etüde Nr. 9 As-Dur «Ricordanza»

- Kennung: `liszt-ricordanza`, Einordnung: `period`
- Komposition: Transzendentale Etüde Nr. 9 As-Dur, Ricordanza, S. 139
- Komponist: Franz Liszt (1811-1886)
- Werkjahr: 1852 (veröffentlicht)
- Tonaufnahme, Interpreten: Giorgi Latso (Giorgi Latsabidze), Klavier
- Aufnahmejahr oder Herkunft: 2009 (20. November 2009)
- Quelle: [File:Liszt ricordanza.ogg](https://commons.wikimedia.org/wiki/File:Liszt_ricordanza.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/c/c5/Liszt_ricordanza.ogg
- Lizenz: Public domain. Commons: Public domain. Der Aufnahmeurheber hat die eigene Aufnahme weltweit in die Gemeinfreiheit entlassen (PD-self).
- Lokale Dateien: `music/hodler/liszt-ricordanza.opus` (878732 Bytes), `music/hodler/liszt-ricordanza.m4a` (988039 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -20.6 LUFS (Opus) und -20.6 LUFS (M4A), Spitzenpegel -3.3 dBFS
- Stationen (5): `hodlerbern`, `hodlergenf`, `hodlermadrid`, `hodlerreal`, `hodlerhandwerk`
- Quellenangabe in der App: Aufnahme: Giorgi Latso (Klavier, 2009), Wikimedia Commons, gemeinfrei.

### Mahler: Symphonie Nr. 5, IV. Adagietto

- Kennung: `mahler-adagietto`, Einordnung: `period`
- Komposition: Symphonie Nr. 5, IV. Adagietto
- Komponist: Gustav Mahler (1860-1911)
- Werkjahr: 1901-1902, uraufgeführt 1904
- Tonaufnahme, Interpreten: Peabody Symphony Orchestra
- Aufnahmejahr oder Herkunft: 2006 (19. November 2006)
- Quelle: [File:Mahler Symphony No. 5, IV. Adagietto.ogg](https://commons.wikimedia.org/wiki/File:Mahler_Symphony_No._5,_IV._Adagietto.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/b/b2/Mahler_Symphony_No._5%2C_IV._Adagietto.ogg
- Lizenz: CC0. Commons: CC0.
- Lokale Dateien: `music/hodler/mahler-adagietto.opus` (851198 Bytes), `music/hodler/mahler-adagietto.m4a` (988638 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -20.7 LUFS (Opus) und -20.7 LUFS (M4A), Spitzenpegel -4.8 dBFS
- Stationen (5): `hodlerfamilie`, `hodler1890`, `hodlerdurchbruch`, `hodler1900`, `hodlerwien`
- Quellenangabe in der App: Aufnahme: Peabody Symphony Orchestra (2006), Wikimedia Commons, CC0.
- Bearbeitung: Die ersten 6,4 Sekunden der Quelle sind Stille und wurden vor der Normalisierung entfernt.

### Grieg: Morgenstimmung (Peer-Gynt-Suite Nr. 1, op. 46)

- Kennung: `grieg-morgenstimmung`, Einordnung: `period`
- Komposition: Morgenstimmung aus der Peer-Gynt-Suite Nr. 1 op. 46 (Schauspielmusik op. 23)
- Komponist: Edvard Grieg (1843-1907)
- Werkjahr: 1875
- Tonaufnahme, Interpreten: Musopen Symphony Orchestra (Tschechisches Nationales Symphonieorchester)
- Aufnahmejahr oder Herkunft: 2012 (7. April 2012)
- Quelle: [File:Musopen - Morning.ogg](https://commons.wikimedia.org/wiki/File:Musopen_-_Morning.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/1/1a/Musopen_-_Morning.ogg
- Lizenz: Public domain. Commons: Public domain (Musopen, PD-author).
- Lokale Dateien: `music/hodler/grieg-morgenstimmung.opus` (942823 Bytes), `music/hodler/grieg-morgenstimmung.m4a` (989198 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -19.9 LUFS (Opus) und -19.9 LUFS (M4A), Spitzenpegel -4.1 dBFS
- Stationen (6): `hodlerleissigen`, `hodlerchexbres`, `hodlerbaeume`, `hodleroberland`, `hodlerthun`, `hodlerchampery`
- Quellenangabe in der App: Aufnahme: Musopen Symphony Orchestra (Tschechisches Nationales Symphonieorchester, 2012), Wikimedia Commons, gemeinfrei.

### Brahms: Intermezzo A-Dur op. 118 Nr. 2

- Kennung: `brahms-intermezzo-118-2`, Einordnung: `period`
- Komposition: 6 Klavierstücke op. 118, Nr. 2, Intermezzo A-Dur
- Komponist: Johannes Brahms (1833-1897)
- Werkjahr: 1893
- Tonaufnahme, Interpreten: Musopen (Interpret auf der Commons-Seite nicht namentlich genannt)
- Aufnahmejahr oder Herkunft: nicht angegeben
- Quelle: [File:Johannes Brahms - klavierstucke, op. 118 - ii. intermezzo.ogg](https://commons.wikimedia.org/wiki/File:Johannes_Brahms_-_klavierstucke,_op._118_-_ii._intermezzo.ogg)
- Originaldatei: https://upload.wikimedia.org/wikipedia/commons/7/7e/Johannes_Brahms_-_klavierstucke%2C_op._118_-_ii._intermezzo.ogg
- Lizenz: Public domain. Commons: Public domain (PD-author, CC-PD-Mark, VRTS-Freigabe bestätigt); Musopen.
- Lokale Dateien: `music/hodler/brahms-intermezzo-118-2.opus` (994439 Bytes), `music/hodler/brahms-intermezzo-118-2.m4a` (990550 Bytes)
- Technik: 120.01 s, 48000 Hz, 2 Kanäle, Lautheit -21.4 LUFS (Opus) und -21.5 LUFS (M4A), Spitzenpegel -3.5 dBFS
- Stationen (3): `hodlermurale`, `hodlerbildnisse`, `hodlermontblanc`
- Quellenangabe in der App: Aufnahme: Musopen, Wikimedia Commons, gemeinfrei.

## Ergebnis der historischen Prüfung der Begleittexte

Geprüft wurden alle Begleittexte, Titel und Quellenangaben der sechs Pakete in Deutsch, Englisch, Französisch, Spanisch und Italienisch. Geprüft wurden Werkjahre, Lebensdaten, Orte, die Zuordnung zu `documented` oder `period` und die inhaltliche Übereinstimmung der fünf Sprachfassungen. Quellen waren die Van-Gogh-Briefedition (vangoghletters.org, Briefe 92, 96, 621, 683 und 686), das Historische Lexikon der Schweiz zu Albert Anker, Wikipedia-Artikel zu Hodler, zur Beethovenausstellung 1902 und zu «Schubert am Klavier» sowie die Stationstexte der Wege selbst.

### Korrigiert

1. Van Gogh, «chorale»: Brief 96 war mit «September 1876» datiert. Die Briefedition datiert ihn auf den 3. November 1876 (Isleworth). In allen fünf Sprachen korrigiert.
2. Van Gogh, «bach-em»: Die Klavierstunden bei Hein van der Zande in Eindhoven waren auf «1885» datiert. Die Erinnerung von Anton Kerssemakers (1912) und die Anmerkung der Briefedition zu Brief 683 nennen kein Jahr. Die Jahresangabe wurde in allen fünf Sprachen entfernt.
3. Klimt, «beethoven-woo80»: Die französische und die italienische Fassung liessen den Satz weg, dass keine bestimmte Aufführung für diese Räume überliefert ist. Der Satz wurde ergänzt, damit alle Sprachen gleich vorsichtig formuliert sind.
4. Albert Anker, «dichter-spricht»: Deutsch und Englisch nennen die späten Jahre in Ins nach dem Schlaganfall (1901, belegt im Historischen Lexikon der Schweiz). Französisch, Spanisch und Italienisch liessen den Schlaganfall weg. Er wurde dort ergänzt.
5. Albert Anker, «mendelssohn-nocturne»: Deutsch nennt «sein Wirken im Berner Seeland». Englisch, Französisch, Spanisch und Italienisch nannten nur Bern. Das Seeland wurde ergänzt.
6. Hokusai, «urashima»: Deutsch nennt «Hokusais Reisen und Landschaftsserien». Die anderen vier Sprachen nannten nur die Landschaftsserien. Die Reisen wurden ergänzt.
7. Monet, «clair-de-lune»: Deutsch und Englisch nennen «die Themse in London». Französisch, Spanisch und Italienisch nannten nur die Themse. «in London» wurde ergänzt.

### Geprüft und unverändert

- Van Gogh: Brief 92 (3. Oktober 1876) und Brief 96 enthalten Kirchenlieder und Psalmen. Brief 621 (5. oder 6. Juni 1888) erwähnt ein Buch über Wagner, Brief 683 (18. September 1888) den vergeblichen Versuch, Musik zu lernen, und die Verbindung von Farbe und Wagners Musik, Brief 686 (23. oder 24. September 1888) einen weiteren Aufsatz über Wagner. Die drei Stücke mit `kind: "documented"` sagen selbst, dass das gespielte Stück in den Briefen nicht namentlich genannt wird. Das bleibt ehrlich, weil die Anzeige «In den Briefen belegt» sich auf den belegten Bezug zu Kirchenliedern, Musikunterricht und Wagner bezieht. Die übrigen Van-Gogh-Stücke sind als Musik seiner Zeit gekennzeichnet.
- Van Gogh, «berceuse»: Der Bezug ist der Bildtitel «La Berceuse». Der Text sagt ausdrücklich, dass nicht belegt ist, ob Van Gogh Chopins Berceuse gehört hat.
- Monet: Fauré, Berceuse aus «Dolly» (1890er Jahre), Saint-Saëns, «Le Cygne» (1886), Satie, Gnossienne Nr. 1 (veröffentlicht 1893) und Debussy, «Clair de lune» (begonnen um 1890, veröffentlicht 1905) stimmen. Alle vier sind als Musik seiner Zeit gekennzeichnet.
- Hokusai: Die historischen Aufnahmen von 1931 und um 1930 sowie Araki Kodō III (1879 bis 1935) stimmen mit den Commons-Angaben überein. Alle Texte sagen, dass eine persönliche Verbindung zu Hokusai nicht belegt ist.
- Klimt: Strauss, «Geschichten aus dem Wienerwald» (1868), die 14. Ausstellung der Wiener Secession 1902 mit dem Beethovenfries, die Uraufführung von Brahms’ dritter Symphonie 1883 in Wien und «Schubert am Klavier» (1899) stimmen.
- Albert Anker: Schumann, Kinderszenen (1838), Mendelssohn, Nocturne (1842), Ankers Geburt 1831 in Ins, das Studium bei Charles Gleyre und die Arbeit für Deck stimmen.
- Ferdinand Hodler (neu): Liszt, Transzendentale Etüden (veröffentlicht 1852), Mahler, fünfte Symphonie (1901 bis 1902, Uraufführung 1904 in Köln), Hodler als Ehrengast der 19. Wiener Secession 1904, Grieg, «Morgenstimmung» (1875) und Brahms, op. 118 (vollendet 1893, Clara Schumann gewidmet) stimmen. Alle vier Stücke sind `period`, und jeder Text sagt, dass nicht belegt ist, welche Musik Hodler hörte.

### Hinweise ohne Textänderung

- Monet, «Clair de lune»: Die Commons-Dateiseite weist die Aufnahme als Public Domain aus. Die Beschreibung erwähnt zugleich eine Creative-Commons-Lizenz der SoundCloud-Quelle. Massgeblich ist die Lizenzangabe der Dateiseite.
- Bei mehreren Musopen-Aufnahmen nennt die Commons-Seite den einzelnen Interpreten nicht. Im Katalog steht dann «nicht namentlich genannt».
