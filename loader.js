/* Tela de loading em ASCII art: smiley + BEM-VIND✱, exibida antes da página.
   Para remover: apague este arquivo e a linha <script src="loader.js"></script> do index.html. */
(function () {
  var ANIM_MS = 1300, MIN_MS = 1300, MAX_MS = 4500, FRAME_MS = 40; /* MAX_MS: fecha sozinho se a página demorar demais */
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var html = document.documentElement;
  var Y = '#d8a92b', K = '#101010', ACC = ['#e58ea9', '#93b0c9', '#d8c468'];

  var css =
    '#tl-loader{position:fixed;inset:0;z-index:2147483000;background:#f5f5f5;color:#101010;font-family:Inter,system-ui,sans-serif;display:flex;flex-direction:column;transition:opacity .4s ease,visibility .4s;--tlu:calc(min(100vw,1400px)/1400)}' +
    '#tl-loader.tl-out{opacity:0;visibility:hidden}' +
    '#tl-loader .tl-top{width:min(100vw,1400px);margin:0 auto;box-sizing:border-box;display:flex;justify-content:space-between;padding:calc(42.7*var(--tlu)) calc(50*var(--tlu)) 0 calc(45*var(--tlu));font-weight:600;letter-spacing:.01em;font-size:max(calc(24*var(--tlu)),10px);line-height:1;white-space:nowrap;text-transform:uppercase}' +
    '#tl-loader .tl-mid{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px}' +
    '#tl-face{margin:0;font-family:ui-monospace,Menlo,Consolas,"Courier New",monospace;font-size:12px;line-height:12px;white-space:pre}' +
    '#tl-title{font-family:VT323,monospace;font-size:clamp(44px,6vw,72px);line-height:1;letter-spacing:.06em;white-space:nowrap}' +
    '#tl-title .tl-st{font-family:Inter,sans-serif;font-weight:500}' +
    '#tl-lab{font-family:"Inter Tight",Inter,sans-serif;font-weight:700;font-size:15px;letter-spacing:.02em;min-height:20px}' +
    '#tl-bar{font-family:VT323,monospace;font-size:min(24px,5.6vw);white-space:pre}' +
    /* textos em VT323 aparecem só quando a fonte chega, para não pular de fonte no meio */
    '#tl-title,#tl-lab,#tl-bar{transition:opacity .2s}#tl-loader.tl-fw #tl-title,#tl-loader.tl-fw #tl-lab,#tl-loader.tl-fw #tl-bar{opacity:0}' +
    'html.tl-lock,html.tl-lock body{overflow:hidden!important}' +
    'html.tl-reset #inicio,html.tl-reset #inicio *{transition:none!important;animation:none!important}';
  var st = document.createElement('style');
  st.textContent = css;
  (document.head || html).appendChild(st);

  /* ---------- smiley em ASCII ---------- */
  var C = 42, R = 25, SS = 4, RAMP = '.:;odbP88';
  function black(u, v, wink) {
    var r = Math.hypot(u, v);
    if (r > 0.86 && r < 0.98) return 1;
    for (var s = -1; s <= 1; s += 2) {
      var ex = u - s * 0.3, ey = v + 0.3;
      /* wink: 0 = aberto, 0.5 = meio fechado, 1 = fechado (piscando) */
      if (wink === 1 && s === -1) { if (Math.abs(ex) < 0.14 && Math.abs(ey - 0.04 - ex * ex * 2) < 0.045) return 1; }
      else { var ry = (wink === 0.5 && s === -1) ? 0.085 : 0.2; if ((ex * ex) / (0.095 * 0.095) + (ey * ey) / (ry * ry) < 1) return 1; }
    }
    var sr = Math.hypot(u, v + 0.12);
    if (sr > 0.5 && sr < 0.6 && v > 0.08 && Math.abs(u) < 0.56) return 1;
    for (var t = -1; t <= 1; t += 2) if (Math.hypot(u - t * 0.57, v - 0.07) < 0.07) return 1;
    return 0;
  }
  function frame(wink) {
    var g = [];
    for (var y = 0; y < R; y++) for (var x = 0; x < C; x++) {
      var b = 0, i = 0;
      for (var a = 0; a < SS; a++) for (var c = 0; c < SS; c++) {
        var u = (x + (a + .5) / SS) / C * 2 - 1, v = (y + (c + .5) / SS) / R * 2 - 1;
        b += black(u, v, wink); if (Math.hypot(u, v) < 0.98) i++;
      }
      b /= SS * SS; i /= SS * SS;
      if (b > 0.12) g.push([RAMP[Math.min(RAMP.length - 1, Math.round(b * (RAMP.length - 1)))], K]);
      else if (i > 0.4) g.push([(x + y) % 2 ? ':' : '.', Y]);
      else g.push([' ', null]);
    }
    return g;
  }

  /* ---------- montar a tela ---------- */
  var el = document.createElement('div');
  el.id = 'tl-loader';
  el.className = 'tl-fw';
  el.setAttribute('role', 'status');
  el.setAttribute('aria-label', 'Carregando o portfólio');
  el.innerHTML =
    '<div class="tl-top" aria-hidden="true"><span>Tiffany Oliveira</span><span>Portfolio de design</span></div>' +
    '<div class="tl-mid" aria-hidden="true"><pre id="tl-face"></pre><div id="tl-title"></div><div id="tl-lab">[.CARREGANDO]</div><div id="tl-bar"></div></div>';
  (document.body || html).appendChild(el);
  html.classList.add('tl-lock');

  var face = el.querySelector('#tl-face'), title = el.querySelector('#tl-title'),
      lab = el.querySelector('#tl-lab'), bar = el.querySelector('#tl-bar');
  var N = frame(0), W = null, HF = null, spans = [], ts = [], curT = [], curC = [];
  var frag = document.createDocumentFragment();
  for (var k = 0; k < N.length; k++) {
    var s = document.createElement('span'); frag.appendChild(s); spans.push(s);
    ts.push((k % C) / C * 70 + Math.random() * 24 + 3);
    curT.push(''); curC.push('');
    if (k % C === C - 1) frag.appendChild(document.createTextNode('\n'));
  }
  face.appendChild(frag);

  /* fonte VT323: mostra os textos quando ela carregar (ou depois de 600 ms, no máximo) */
  function fontReady() { el.classList.remove('tl-fw'); }
  if (document.fonts && document.fonts.load) {
    document.fonts.load('24px VT323').then(fontReady, fontReady);
    setTimeout(fontReady, 600);
  } else fontReady();

  var T = 'BEM-VIND*';
  var SEC = ['[.SOBRE MIM]', '[.SOCIAL MEDIA]', '[.E-MAIL MARKETING]', '[.SITE E APP]', '[.UX/UI]', '[.DIAGRAMAÇÃO]', '[.COLAGEM]'];
  var SCR = ".:;'`*";
  function star(c) { return '<span class="tl-st"' + (c ? ' style="color:' + c + '"' : '') + '>✱</span>'; }
  /* só mexe no caractere que mudou: menos trabalho por quadro, animação mais lisa */
  function put(i, t, c) {
    if (curT[i] !== t) { spans[i].textContent = t; curT[i] = t; }
    c = c || '';
    if (curC[i] !== c) { spans[i].style.color = c; curC[i] = c; }
  }
  function show(g) { for (var i = 0; i < g.length; i++) put(i, g[i][0], g[i][1]); }

  var p = 0, lastN = -1, lastPct = -1, lastLab = '';
  function render() {
    for (var i = 0; i < N.length; i++) {
      var c = N[i];
      if (!c[1]) { put(i, ' ', null); continue; }
      if (p >= ts[i]) put(i, c[0], c[1]);
      else if (p > ts[i] - 20) put(i, SCR[Math.random() * SCR.length | 0], '#bab3b6');
      else put(i, ' ', null);
    }
    var n = Math.floor(p / 100 * T.length);
    if (n !== lastN) {
      lastN = n;
      var h = '';
      for (var j = 0; j < T.length; j++) {
        var ch = T[j];
        h += j < n ? (ch === '*' ? star() : ch) : '<span style="color:#d6d6d6">' + (ch === '*' ? '·' : '_') + '</span>';
      }
      title.innerHTML = h;
    }
    var pct = Math.round(p);
    if (pct !== lastPct) {
      lastPct = pct;
      var m = Math.round(p / 100 * 20), b = '[';
      for (var q = 0; q < 20; q++) b += q < m ? '<span style="color:' + ACC[q % 3] + '">✱</span>' : '<span style="color:#cfcfcf">·</span>';
      bar.innerHTML = b + '] ' + ('00' + pct).slice(-3) + '%';
    }
    var l = p >= 100 ? '[.PRONTO]' : SEC[Math.min(SEC.length - 1, Math.floor(p / 100 * SEC.length))];
    if (l !== lastLab) { lastLab = l; lab.textContent = l; }
  }
  function finalState() {
    p = 100;
    show(N);
    title.innerHTML = T.split('').map(function (ch) { return ch === '*' ? star(ACC[0]) : ch; }).join('');
    bar.innerHTML = '[' + Array.apply(null, Array(20)).map(function (_, q) { return '<span style="color:' + ACC[q % 3] + '">✱</span>'; }).join('') + '] 100%';
    lab.textContent = '[.PRONTO]';
  }

  /* ---------- replay da animação de entrada da capa quando o loading sai ----------
     A capa pode começar a animar escondida atrás do loading (depende de quão rápido a página
     carrega). Ao fechar o loading, a animação é reiniciada para ser sempre vista. */
  function replayHero() {
    var hero = document.getElementById('inicio');
    if (!hero) return;
    var els = [].slice.call(hero.querySelectorAll('.in'));
    if (!els.length) return;
    html.classList.add('tl-reset');
    els.forEach(function (t) { t.classList.remove('in'); });
    void hero.offsetWidth;
    html.classList.remove('tl-reset');
    void hero.offsetWidth;
    els.forEach(function (t) { t.classList.add('in'); });
  }

  /* ---------- tempo ---------- */
  var t0 = Date.now(), loaded = document.readyState === 'complete', animDone = false, closed = false, poll;
  window.addEventListener('load', function () { loaded = true; tryClose(); });
  function tryClose() {
    if (closed || !animDone || !loaded || Date.now() - t0 < MIN_MS) return;
    close();
  }
  function close() {
    if (closed) return; closed = true;
    clearInterval(poll);
    finalState();
    /* piscada: fecha devagar (meio fechado -> fechado), segura 2 s e abre devagar antes de sair */
    var BLINK_STEP = 160, BLINK_HOLD = 2000;
    var delay = reduce ? 0 : BLINK_STEP * 4 + BLINK_HOLD + 200;
    if (!reduce) {
      HF = HF || frame(0.5); W = W || frame(1);
      setTimeout(function () { show(HF); }, BLINK_STEP);
      setTimeout(function () { show(W); }, BLINK_STEP * 2);
      setTimeout(function () { show(HF); }, BLINK_STEP * 2 + BLINK_HOLD);
      setTimeout(function () { show(N); }, BLINK_STEP * 3 + BLINK_HOLD);
    }
    setTimeout(function () {
      el.classList.add('tl-out');
      html.classList.remove('tl-lock');
      replayHero();
      setTimeout(function () { el.remove(); st.remove(); }, 450);
    }, delay);
  }
  function done() { animDone = true; finalState(); poll = setInterval(tryClose, 100); tryClose(); }

  /* progresso contínuo pelo relógio (não depende de requestAnimationFrame, que pausa em abas ocultas) */
  var start = 0;
  function step() {
    if (closed) return;
    var now = Date.now();
    if (!start) start = now;
    var k = Math.min(1, (now - start) / ANIM_MS);
    if (k >= 1) { done(); return; }
    p = (1 - Math.pow(1 - k, 1.6)) * 100;
    render();
    setTimeout(step, FRAME_MS);
  }
  if (reduce) { finalState(); setTimeout(done, 500); }
  else { render(); setTimeout(step, FRAME_MS); }
  setTimeout(close, MAX_MS);
  el.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
