/* Masilano | Intro-Player 2.3.4 (v1067) | 25.12.2026
 * Klassisches Script, lokal und unter einem beliebigen URL-Unterordner einsetzbar.
 * Keine automatische Navigation, keine Abhängigkeiten, keine Zugriffe auf Spielstände.
 */
(function (win, doc) {
  'use strict';
  if (win.MasilanoIntros) return;
  const script = doc.currentScript;
  const entryHash = location.hash;
  // Der Einstieg gilt genau einmal pro neuem Dokument über die Startadresse.
  // Beim Wechsel aus dem Hintergrund, beim Wiederherstellen und bei Links
  // auf Werke oder Lebenswege bleibt der aktive Kontext erhalten.
  const navigation=win.performance?.getEntriesByType?.('navigation')?.[0]?.type;
  const isLaunch=!doc.wasDiscarded && navigation!=='back_forward' &&
    (!entryHash || entryHash==='#heute' || (navigation==='reload' && entryHash==='#wege'));
  let appStarted=false;
  const dir = new URL('./', script.src);
  // v1060: Die vier grossen MP4-Intros liegen auf Cloudflare R2, die kleinen Ladebilder bleiben lokal in intro/.
  const MEDIA_BASE = 'https://pub-cac38fec912a4f22beffb4506ac4878b.r2.dev/';
  const prefix = script.dataset.speicher || 'masilano.film.v1.';
  const films = Object.freeze({
    app: Object.freeze({title:'Brief 782', file:'intro-brief-782-40s.mp4', seconds:40, first:null, still:'load-brief-782.webp'}),
    vangogh: Object.freeze({title:'Vincent van Gogh', file:'intro-vangogh-v3.mp4', seconds:44, first:'minersnow', still:'load-vangogh.webp'}),
    monet: Object.freeze({title:'Claude Monet', file:'intro-monet-v2.mp4', seconds:46, first:'carimancon', still:'load-monet.webp'}),
    // v1062: Hokusai V5 ersetzt die bisherige Fassung; Klimt V2 kommt als vierter Kuenstler hinzu. Kuenstlernamen ohne Filmtitel.
    hokusai: Object.freeze({title:'Katsushika Hokusai', file:'intro-hokusai-v5.mp4', seconds:60, first:'shopfront', still:'load-hokusai-v5.webp'}),
    klimt: Object.freeze({title:'Gustav Klimt', file:'intro-klimt-v2.mp4', seconds:54, first:'klara', still:'load-klimt-v2.webp'}),
    // v1064: Albert Anker V1 kommt als fuenfter Kuenstler hinzu. Kuenstlername ohne Filmtitel.
    anker: Object.freeze({title:'Albert Anker', file:'intro-anker-v1.mp4', seconds:54, first:'aself52', still:'load-anker-v1.webp'}),
    // v1067: Ferdinand Hodler V3 kommt als sechster Kuenstler hinzu. Kuenstlername ohne Filmtitel.
    hodler: Object.freeze({title:'Ferdinand Hodler', file:'intro-hodler-v3.mp4', seconds:56, first:'hschadau', still:'load-hodler-v3.webp'})
  });
  // v1058: Nur noch ein dezenter «Überspringen»-Knopf; kein Pause- und kein Ton-Knopf mehr.
  const ui = {
    de:'Überspringen', en:'Skip', fr:'Passer', it:'Salta', es:'Saltar'
  };
  // Ladebildschirm des Markenfilms: nur der Willkommensgruss aus der Begruessung, zweizeilig wie dort.
  const loadCopy = {
    de:['Willkommen in der','Welt der Meister.'],
    en:['Welcome to the','world of the masters.'],
    fr:['Bienvenue dans','le monde des maîtres.'],
    it:['Benvenuto nel','mondo dei maestri.'],
    es:['Te damos la bienvenida','al mundo de los maestros.']
  };
  const memory = new Map();
  let current = null;
  function read(k) {
    try { return localStorage.getItem(prefix+k) ?? memory.get(k); }
    catch (_) { return memory.get(k); }
  }
  function save(k,v) {
    memory.set(k,v);
    try { localStorage.setItem(prefix+k,v); } catch (_) {}
  }
  function valid(id) { return Object.prototype.hasOwnProperty.call(films,id); }
  // v1057: Einmal-Merker erst, wenn der Film wirklich begonnen hat, uebersprungen oder zu Ende ist.
  // Bricht er vorher ab (timeout, error, blocked), bekommt er beim naechsten Oeffnen eine neue Chance.
  // Der alte Merker offered.* aus v1056 wurde schon vor dem ersten Bild gesetzt und zaehlt deshalb nicht mehr.
  function offered(id) { return id==='app' ? appStarted : valid(id) && read('played.'+id)==='1'; }
  // v1061: Der alte Ton-Merker aus v1056/v1057 wird nicht mehr ausgewertet; seit v1058 gibt es keinen Ton-Knopf mehr,
  // der ein gespeichertes 'off' wieder aufheben koennte. Der Intro-Ton richtet sich nur nach dem Musik-Schalter (opt.quiet).
  function sound() { return true; }
  function setSound(on) {
    save('sound',on?'on':'off');
    if (current) current.sound(!!on);
  }
  function signalState() {
    win.dispatchEvent(new CustomEvent('masilano:film',{detail:{id:current ? current.id : null}}));
  }
  function automaticBlock() {
    if (win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'motion';
    if (location.protocol !== 'file:') {
      const n = navigator.connection;
      if (n && (n.saveData || /(^|-)2g$/.test(n.effectiveType))) return 'data';
      if (navigator.onLine === false) return 'offline';
    }
    return '';
  }
  function play(id, options) {
    const opt = options || {};
    if (!valid(id)) return Promise.resolve('unknown');
    if (current) return Promise.resolve('busy');
    if (opt.signal && opt.signal.aborted) return Promise.resolve('abort');
    if (!opt.replay) {
      if (opt.resume || offered(id)) return Promise.resolve('seen');
      // Ein alter Erststart-Merker darf den Markenfilm nie blockieren.
      if (id==='app') appStarted=true;
      const block = opt.calm ? 'motion' : automaticBlock();
      if (block) return Promise.resolve(block);
    }
    return new Promise(function (resolve) {
      const meta=films[id], originalFocus=doc.activeElement;
      const lang=String(opt.lang || doc.documentElement.lang || 'de').slice(0,2).toLowerCase();
      const words=ui[lang] || ui.de;
      const layer=doc.createElement('dialog'), video=doc.createElement('video');
      const off=[];
      let done=false, timer=0, paused=false, hidden=false, triedMute=false;
      let started=false, loadT0=0, abortRetries=0, marked=false;
      // v1058: etwas mehr Zeit fuer die groesseren Kuenstlerfilme (Van Gogh 53,8 MB, Monet 63,4 MB, Hokusai 71,2 MB).
      const LOAD_MS=20000, LOAD_MAX_MS=35000, STALL_MS=8000;
      let loader=null, barFill=null, barTimer=0, hideTimer=0, shown=false, progress=0;
      // v1058: Beim allerersten Lauf des Markenfilms kein «Überspringen»-Knopf; ein Tipp auf die Flaeche bricht immer ab.
      const showSkip=!(id==='app' && !opt.replay && read('seenAppOnce')!=='1');
      function markSeen() {
        if (marked || id==='app' || opt.replay) { marked=true; return; }
        marked=true;
        save('played.'+id,'1');
      }
      function listen(obj, type, fn, capture=false) {
        obj.addEventListener(type,fn,capture);
        off.push(function(){ obj.removeEventListener(type,fn,capture); });
      }
      function finish(reason) {
        if (done) return;
        if (['skip','ended'].includes(reason)) markSeen();
        // v1058: Nach dem ersten Lauf des Markenfilms (auch per Tipp abgebrochen) ist der erste Start vorbei.
        if (id==='app' && !showSkip) save('seenAppOnce','1');
        done=true;
        clearTimeout(timer); clearInterval(barTimer); clearTimeout(hideTimer);
        off.forEach(function(f){ f(); });
        try { video.pause(); video.removeAttribute('src'); video.load(); } catch (_) {}
        try { if (layer.open) layer.close(); } catch (_) {}
        layer.remove();
        current=null;
        if (originalFocus && originalFocus.isConnected && !['abort','route'].includes(reason)) {
          try { originalFocus.focus({preventScroll:true}); } catch (_) {}
        }
        signalState();
        resolve(reason);
      }
      // v1057: Anfangsladen grosszuegiger (15 s seit dem letzten Ladefortschritt, hoechstens 25 s),
      // Hänger waehrend der laufenden Wiedergabe nach 8 s ohne Fortschritt.
      function watch() {
        clearTimeout(timer);
        if (done || paused || hidden) return;
        let wait;
        if (!started) {
          const elapsed=Date.now()-loadT0;
          wait=Math.min(LOAD_MS, LOAD_MAX_MS-elapsed);
          if (wait<=0) { finish('timeout'); return; }
        } else wait=STALL_MS;
        timer=setTimeout(function(){ finish('timeout'); }, wait);
      }
      function loadProgress() { if (!started) watch(); }
      // Echter Pufferfortschritt (bis zum Wiedergabestart) plus sanfter Zeitfortschritt; hoechstens 92 %,
      // bis das erste Bild wirklich laeuft.
      function bufferedAhead() {
        try {
          const b=video.buffered;
          for (let i=0;i<b.length;i++) if (b.start(i)<=video.currentTime+0.5 && b.end(i)>=video.currentTime) return b.end(i)-video.currentTime;
        } catch (_) {}
        return 0;
      }
      function setBar(v) {
        progress=Math.max(progress,Math.min(1,v));
        if (barFill) barFill.style.width=(progress*100).toFixed(1)+'%';
      }
      function tickBar() {
        if (done || shown || !loader) return;
        const t=(Date.now()-loadT0)/1000;
        const gentle=0.92*(1-Math.exp(-t/7));
        const real=0.92*Math.min(1,bufferedAhead()/3)*(video.readyState>=3?1:0.85);
        setBar(Math.max(gentle,real));
      }
      function reveal() {
        if (shown || done || !loader) return;
        if (!(video.currentTime>0.05) && video.paused) return;
        shown=true;
        clearInterval(barTimer);
        setBar(1);
        const node=loader;
        hideTimer=setTimeout(function(){
          node.classList.add('mi-load-full');
          hideTimer=setTimeout(function(){
            node.classList.add('mi-load-hide');
            hideTimer=setTimeout(function(){ node.remove(); if (loader===node) loader=null; },480);
          },260);
        },120);
      }
      function control(name,label,fn) {
        const b=doc.createElement('button');
        b.className='mi-'+name; b.type='button'; b.textContent=label;
        listen(b,'click',function(e){ e.stopPropagation(); fn(); });
        layer.appendChild(b);
        return b;
      }
      try {
        loadT0=Date.now();
        if (!doc.body || !layer.showModal || !video.canPlayType('video/mp4')) return finish('unsupported');
        layer.className='masilano-cinema';
        layer.setAttribute('aria-label',meta.title);
        layer.setAttribute('aria-modal','true');
        video.playsInline=true;
        // v1061: CORS-Abruf von R2 (Access-Control-Allow-Origin: *), damit takeStill() das Filmbild
        // fuer den START-Bildschirm auf das Canvas zeichnen kann, ohne es zu sperren.
        video.crossOrigin='anonymous';
        video.preload='auto';
        video.setAttribute('playsinline','');
        video.setAttribute('aria-label',meta.title);
        video.disablePictureInPicture=true;
        video.disableRemotePlayback=true;
        video.muted=!!opt.quiet;
        if (Number.isFinite(opt.volume) && opt.volume > 0) {
          try { video.volume=Math.min(1,opt.volume); } catch (_) {}
        }
        layer.appendChild(video);
        const skip=control('skip',words,function(){ finish('skip'); });
        if (!showSkip) { skip.hidden=true; skip.setAttribute('aria-hidden','true'); }
        function mute(flag) { video.muted=flag; }
        // v1058: Ladebildschirm mit Standbild, beim Markenfilm nur «Willkommen in der Welt der Meister.»,
        // dazu ein dezenter Ladebalken, bis das erste Filmbild laeuft. Kein schwarzer Bildschirm mehr.
        loader=doc.createElement('div');
        loader.className='mi-load'+(id==='app'?' mi-load-app':' mi-load-artist');
        loader.setAttribute('aria-hidden','true');
        if (meta.still) loader.style.backgroundImage='url("'+new URL(meta.still,dir).href+'")';
        const loadBody=doc.createElement('div');
        loadBody.className='mi-load-body';
        if (id==='app') {
          const lt=loadCopy[lang] || loadCopy.de;
          const l1=doc.createElement('span'); l1.textContent=lt[0];
          const l2=doc.createElement('em'); l2.textContent=lt[1];
          loadBody.appendChild(l1); loadBody.appendChild(l2);
        }
        const bar=doc.createElement('div');
        bar.className='mi-bar';
        barFill=doc.createElement('i');
        bar.appendChild(barFill);
        loadBody.appendChild(bar);
        loader.appendChild(loadBody);
        layer.appendChild(loader);
        barTimer=setInterval(tickBar,120);
        tickBar();
        function denied(err) {
          if (done || paused || hidden) return;
          const name=err && err.name;
          if (!video.muted && !triedMute && name==='NotAllowedError') {
            triedMute=true; mute(true); start();
            return;
          }
          // v1057: AbortError entsteht z. B., wenn play() unterbrochen wird, waehrend die Quelle noch laedt.
          if (name==='AbortError' && abortRetries<3) {
            abortRetries++;
            if (video.readyState>=3) setTimeout(start, 150);
            else {
              const again=function(){ video.removeEventListener('canplay', again); start(); };
              listen(video,'canplay',again);
            }
            return;
          }
          finish('blocked');
        }
        function start() {
          if (done || paused || hidden) return;
          watch();
          try {
            const attempt=video.play();
            if (attempt && attempt.catch) attempt.catch(denied);
          } catch (e) { denied(e); }
        }
        current={id:id,finish:finish,sound:function(on){mute(!on);}};
        mute(video.muted);
        listen(layer,'click',function(e){ e.stopPropagation(); finish(greeting?'ended':'skip'); });
        listen(layer,'cancel',function(e){ e.preventDefault(); finish('skip'); });
        listen(layer,'close',function(){ finish('skip'); });
        listen(win,'keydown',function(e){
          if (e.key==='Escape') { e.preventDefault(); e.stopImmediatePropagation(); finish('skip'); }
        },true);
        // Ein bereits dekodiertes Filmbild als Hintergrund der Begrüßung.
        // Keine zweite Videoanforderung, keine Kopie im Gerätespeicher.
        let still=null, greeting=false;
        const launch=id==='app' && !opt.replay && opt.welcome;
        function takeStill() {
          if (!launch || still || video.currentTime<0.85 || video.currentTime>1.95 ||
              video.readyState<2 || !video.videoWidth) return;
          try {
            const frame=doc.createElement('canvas');
            frame.width=Math.min(900,video.videoWidth);
            frame.height=Math.round(frame.width*video.videoHeight/video.videoWidth);
            frame.setAttribute('aria-hidden','true');
            frame.getContext('2d',{alpha:false}).drawImage(video,0,0,frame.width,frame.height);
            still=frame;
          } catch (_) { /* Der Farbverlauf funktioniert auch ohne Standbild. */ }
        }
        function welcome() {
          if (!launch || done) return finish('ended');
          if (greeting) return;
          greeting=true;
          paused=true;
          clearTimeout(timer);
          const copy={
            de:['MEISTERWERKE','Willkommen in der','Welt der Meister.','Entdecke die Kunst. Erlebe ihre Geschichten.','START','Male ein Meisterwerk. Entdecke seine Geschichte.'],
            en:['MASTERPIECES','Welcome to the','world of the masters.','Discover art. Experience its stories.','START','Paint a masterpiece. Discover its story.'],
            fr:['CHEFS-D’ŒUVRE','Bienvenue dans','le monde des maîtres.','Découvre l’art. Vis ses histoires.','COMMENCER','Peins un chef-d’œuvre. Découvre son histoire.'],
            it:['CAPOLAVORI','Benvenuto nel','mondo dei maestri.','Scopri l’arte. Vivi le sue storie.','INIZIA','Dipingi un capolavoro. Scopri la sua storia.'],
            es:['OBRAS MAESTRAS','Te damos la bienvenida','al mundo de los maestros.','Descubre el arte. Vive sus historias.','EMPEZAR','Pinta una obra maestra. Descubre su historia.']
          };
          const t=copy[lang] || copy.de;
          layer.classList.add('mi-welcome');
          layer.setAttribute('aria-label',t[1]+' '+t[2]);
          layer.replaceChildren();
          video.removeAttribute('src'); video.load();
          if (still) layer.appendChild(still);
          else {
            // v1062: Konnte kein Filmbild uebernommen werden, dient das lokale Ladebild des Markenfilms als Hintergrund.
            const fallback=doc.createElement('img');
            fallback.className='mi-welcome-still';
            fallback.src=new URL('load-brief-782.webp',dir).href;
            fallback.alt=''; fallback.setAttribute('aria-hidden','true');
            layer.appendChild(fallback);
          }
          const body=doc.createElement('section');
          layer.appendChild(body);
          function line(tag,value) {
            const node=doc.createElement(tag);
            node.textContent=value;
            body.appendChild(node);
            return node;
          }
          line('strong',t[0]); line('span',t[1]); line('em',t[2]); line('p',t[3]);
          const enter=line('button',t[4]); enter.type='button';
          line('small',t[5]);
          enter.focus({preventScroll:true});
        }
        listen(video,'ended',function(){
          try { welcome(); } catch (_) { finish('ended'); }
        });
        listen(video,'error',function(){ if (!greeting) finish('error'); });
        listen(video,'playing',function(){ started=true; markSeen(); watch(); reveal(); });
        listen(video,'timeupdate',reveal);
        ['loadedmetadata','loadeddata','canplay','progress'].forEach(function(evt){
          listen(video,evt,loadProgress);
        });
        let last=-1;
        listen(video,'timeupdate',function(){
          takeStill();
          if (video.currentTime > last) { last=video.currentTime; watch(); }
        });
        listen(doc,'visibilitychange',function(){
          hidden=doc.hidden;
          if (hidden) { clearTimeout(timer); video.pause(); }
          else if (!paused) start();
        });
        ['popstate','hashchange','pagehide'].forEach(function(evt){
          listen(win,evt,function(){ finish('route'); });
        });
        if (opt.signal) listen(opt.signal,'abort',function(){ finish('abort'); });
        doc.body.appendChild(layer);
        // Bei fehlendem Stylesheet keine unbedienbare Ansicht öffnen.
        if (getComputedStyle(layer).getPropertyValue('--mi-ready').trim()!=='1') return finish('css');
        layer.showModal();
        layer.tabIndex=-1; layer.focus({preventScroll:true});
        signalState();
        video.src=MEDIA_BASE+meta.file;
        hidden=doc.hidden;
        if (!hidden) start();
      } catch (_) { finish('error'); }
    }).catch(function(){return 'error';});
  }
  function playInApp(id,replay=false) {
    const opt={replay:replay,lang:win.I18N && win.I18N.lang,welcome:true};
    try {
      opt.calm=localStorage.getItem('masilano.calm.v1')==='on';
      opt.volume=parseFloat(localStorage.getItem('masilano.musicVol.v1'));
      opt.quiet=localStorage.getItem('masilano.musicOn.v1')==='off' || opt.volume===0;
    } catch (_) {}
    return play(id,opt);
  }
  win.MasilanoIntros=Object.freeze({
    entryHash:entryHash,isLaunch:isLaunch,playInApp:playInApp,
    films:films,play:play,offered:offered,sound:sound,setSound:setSound,
    stop:function(){ if (current) current.finish('abort'); },
    get active(){return current ? current.id : null;}
  });
})(window,document);
