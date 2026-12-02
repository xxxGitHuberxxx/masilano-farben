// Work metadata of path galerie1-8 (v10.43b), part of path-works-late.js, for single works at start.
(function () {
  var M = ["Art Institute of Chicago","Metropolitan Museum of Art, New York"];
  var G = [["John Frederick Kensett",[["gqksrockycoas","Felsige Küste","um 1860",0,"Art Institute of Chicago, 1996.444: https://www.artic.edu/artworks/145805, CC0 (gemeinfrei)"]]],["Johan Barthold Jongkind",[["gqjkhonfleur","Honfleur","1865",1,"Metropolitan Museum of Art, New York, 16.39: https://www.metmuseum.org/art/collection/search/436785, CC0 (gemeinfrei)"]]],["Totoya Hokkei",[["gqhkinlandsea","Die Inlandsee bei Tosa","um 1820",1,"Metropolitan Museum of Art, New York, JP1146: https://www.metmuseum.org/art/collection/search/44978, CC0 (gemeinfrei)"]]]];
  var have = {}; (window.PATH_WORKS || []).forEach(function (w) { have[w.id] = 1; });
  var W = [];
  for (var i = 0; i < G.length; i++) for (var j = 0; j < G[i][1].length; j++) {
    var r = G[i][1][j]; if (have[r[0]]) continue;
    var o = { id: r[0], title: r[1], artist: G[i][0], year: r[2] }; if (r.length > 3 && r[3] != null) o.museum = M[r[3]]; if (r.length > 4) o.source = r[4]; W.push(o);
  }
  window.PATH_WORKS = (window.PATH_WORKS || []).concat(W);
  (window.__pwChunks = window.__pwChunks || {})["galerie1-8"] = true;
})();
