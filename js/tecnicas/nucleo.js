/* Campus FOL FP · TÉCNICAS DE ESTUDIO · núcleo
   Sexta pestaña del campus. js/app.js llama a TE.html() para pintar la página y a TE.montar() para activarla.
   Lo que hace el alumnado (planes, tarjetas, progreso) se guarda solo en este navegador (localStorage). */
(function () {
  'use strict';
  var TE = window.TE = { color: '#5E43B5', oscuro: '#47308F', suave: '#EEEAFA', tools: {}, juegos: [], bloques: [] };
  TE.modulo = { id: 'tecnicas', nombre: 'Técnicas de estudio', color: TE.color, suave: TE.suave, texto: TE.color };
  var KEY = 'campusfp.tecnicas.v1';

  /* ---------- estado ---------- */
  var S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  S.logros = S.logros || {}; S.datos = S.datos || {};
  function guarda() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* modo privado: se pierde al cerrar */ } }
  TE.dato = function (k, v) { if (v !== undefined) { S.datos[k] = v; guarda(); } return S.datos[k]; };
  TE.logro = function (id) { if (!S.logros[id]) { S.logros[id] = Date.now(); guarda(); TE.pintaProgreso(); } };
  TE.tiene = function (id) { return !!S.logros[id]; };
  TE.borrarTodo = function () { S = { logros: {}, datos: {} }; try { localStorage.removeItem(KEY); } catch (e) { } };

  /* ---------- utilidades ---------- */
  var esc = TE.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  TE.$ = function (s, el) { return (el || document).querySelector(s); };
  TE.$$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  TE.mezcla = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  TE.norm = function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim(); };
  TE.toast = function (msg) {
    var t = document.getElementById('te-toast');
    if (!t) { t = document.createElement('div'); t.id = 'te-toast'; t.className = 'te-toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('on'); }, 3600);
  };
  var P = {
    calendar: 'M4 6.5h16v13H4z M4 10h16 M8.5 4v4 M15.5 4v4', brain: 'M9 4.5a3 3 0 0 0-3 3v.3A3 3 0 0 0 4.5 13 3 3 0 0 0 7 17.6V18a2.5 2.5 0 0 0 5 0V5.8A2.5 2.5 0 0 0 9 4.5z M15 4.5a3 3 0 0 1 3 3v.3a3 3 0 0 1 1.5 5.2 3 3 0 0 1-2.5 4.6V18a2.5 2.5 0 0 1-5 0',
    map: 'M12 4v4 M12 8H6v4 M12 8h6v4 M6 12v4 M18 12v4 M3.5 16h5v4h-5z M15.5 16h5v4h-5z M9.5 2h5v3h-5z', exam: 'M7 3.5h10v17H7z M10 8h4 M10 12h4 M10 16h2 M9 3.5V2.5h6v1',
    focus: 'M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0 M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M12 12h.01', compass: 'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0 M15.5 8.5l-2 5-5 2 2-5z',
    myth: 'M12 3l9 16H3z M12 9v4 M12 16.5h.01', game: 'M6 9h12a3 3 0 0 1 3 3v2.5a2.5 2.5 0 0 1-4.6 1.3L15 14H9l-1.4 1.8A2.5 2.5 0 0 1 3 14.5V12a3 3 0 0 1 3-3z M8 11v3 M6.5 12.5h3 M15.5 12h.01 M17.5 13.5h.01',
    check: 'M5 12.5l4.5 4.5L19 7.5', x: 'M6 6l12 12 M18 6L6 18', arrow: 'M5 12h14 M13 6l6 6-6 6', arrowl: 'M19 12H5 M11 6l-6 6 6 6', up: 'M12 19V5 M6 11l6-6 6 6', down: 'M12 5v14 M6 13l6 6 6-6',
    download: 'M12 4v11 M7 10.5l5 5 5-5 M5 20h14', plus: 'M12 5v14 M5 12h14', trash: 'M5 7h14 M9 7V4.5h6V7 M7 7l1 13h8l1-13', refresh: 'M20 11a8 8 0 1 0-2.3 5.6 M20 5v6h-6',
    play: 'M8 5l11 7-11 7z', pause: 'M8 5h3v14H8z M13 5h3v14h-3z', eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
    bulb: 'M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z', star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
    clock: 'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0 M12 7v5l3 2', lock: 'M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3', key: 'M8 14m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M11 11l9-9 M17 5l2 2 M14.5 7.5l2 2',
    help: 'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0 M9.5 9.5a2.6 2.6 0 0 1 5 1c0 1.8-2.5 2.2-2.5 4 M12 17.5h.01', info: 'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0 M12 11v6 M12 7.5h.01',
    list: 'M9 6h11 M9 12h11 M9 18h11 M4.5 6h.01 M4.5 12h.01 M4.5 18h.01', cards: 'M4 7h12v12H4z M8 3.5h12v12', pencil: 'M4 20l4-1 11-11-3-3L5 16z M14 6l3 3',
    phone: 'M8 3h8v18H8z M11 18h2', shield: 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z', flag: 'M5 21V4 M5 4h11l-2 4 2 4H5', chat: 'M4 5h16v11H9l-5 4z',
    target: 'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0 M12 12m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0 M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0', home: 'M4 11l8-7 8 7 M6 9.5V20h12V9.5',
    indent: 'M4 6h16 M10 12h10 M10 18h10 M4 10l3 2-3 2', outdent: 'M4 6h16 M10 12h10 M10 18h10 M7 10l-3 2 3 2', sound: 'M4 9h4l5-4v14l-5-4H4z M17 9a4 4 0 0 1 0 6'
  };
  TE.ic = function (n, s) { s = s || 20; return '<svg class="ic" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (P[n] || P.info) + '"/></svg>'; };
  var ic = TE.ic;

  /* ---------- PDF ---------- */
  TE.pdf = function (titulo, construir, archivo) {
    if (!window.CampusPDF) { TE.toast('No se ha podido crear el PDF en este navegador.'); return; }
    try {
      var d = window.CampusPDF.documento({ titulo: titulo, color: TE.color, pie: 'Campus FOL FP · Técnicas de estudio · ' + titulo });
      construir(d);
      var r = d.descargar(archivo || window.CampusPDF.nombreArchivo(titulo));
      TE.toast('PDF descargado (' + r.paginas + (r.paginas === 1 ? ' página' : ' páginas') + '). Búscalo en tu carpeta de descargas.');
    } catch (e) { TE.toast('No se ha podido crear el PDF.'); }
  };

  /* ---------- rutas: #/tecnicas, #/tecnicas/b/<n>[/<técnica>], #/tecnicas/juegos[/<id>], #/tecnicas/fuentes ---------- */
  function bloque(n) { return TE.bloques.filter(function (b) { return b.n === n; })[0]; }
  TE.bloque = bloque;
  function tecnica(b, id) { return (b.tecnicas || []).filter(function (t) { return t.id === id; })[0]; }
  TE.titulo = function (sub) {
    if (sub[0] === 'b') { var b = bloque(+sub[1]); return b ? b.t + ' · Técnicas de estudio' : 'Técnicas de estudio'; }
    if (sub[0] === 'juegos') { var j = TE.juegos.filter(function (x) { return x.id === sub[1]; })[0]; return (j ? j.t + ' · ' : 'Juegos y retos · ') + 'Técnicas de estudio'; }
    if (sub[0] === 'fuentes') return 'Fuentes · Técnicas de estudio';
    return 'Técnicas de estudio';
  };
  TE.indice = function () {
    var L = [{ t: 'TÉCNICAS DE ESTUDIO · Aprende a estudiar mejor', k: 'Sección', h: '#/tecnicas', s: 'tecnicas de estudio estudiar aprender examen repaso memoria concentracion' }];
    TE.bloques.forEach(function (b) {
      L.push({ t: 'Bloque ' + b.n + ' · ' + b.t, k: 'Técnicas de estudio', h: '#/tecnicas/b/' + b.n, s: 'tecnicas de estudio ' + b.t + ' ' + b.lema });
      (b.tecnicas || []).forEach(function (t) { L.push({ t: t.t, k: 'Técnica de estudio', h: '#/tecnicas/b/' + b.n + '/' + t.id, s: 'tecnicas de estudio ' + t.t + ' ' + (t.claves || '') + ' ' + TE.textoPlano(t.consiste) }); });
    });
    TE.juegos.forEach(function (j) { L.push({ t: j.t, k: 'Juego', h: j.h, s: 'tecnicas de estudio juego reto ' + j.t + ' ' + j.d }); });
    return L;
  };
  TE.textoPlano = function (s) { return String(s || '').replace(/<[^>]+>/g, ''); };

  function migas(items) {
    return '<nav class="crumbs wrap te-crumbs" aria-label="Estás en"><a href="#/">' + ic('home', 16) + 'Inicio</a>' + items.map(function (it) {
      return '<span aria-hidden="true">›</span>' + (it.h ? '<a href="' + it.h + '">' + esc(it.t) + '</a>' : '<b aria-current="page">' + esc(it.t) + '</b>');
    }).join('') + '</nav>';
  }
  function hechasBloque(b) { return (b.tecnicas || []).filter(function (t) { return TE.tiene(t.id) || TE.tiene('c-' + t.id); }).length; }
  function barra(v, tot, txt) { var p = tot ? Math.round(v / tot * 100) : 0; return '<div class="te-bar" role="img" aria-label="' + esc(txt || (v + ' de ' + tot)) + '"><span style="width:' + p + '%"></span></div>'; }
  TE.pintaProgreso = function () {
    TE.$$('[data-te-prog]').forEach(function (el) {
      var b = bloque(+el.getAttribute('data-te-prog')); if (!b) return;
      var h = hechasBloque(b), t = b.tecnicas.length;
      el.innerHTML = barra(h, t) + '<span class="te-prog-t">' + h + ' de ' + t + ' técnicas practicadas</span>';
    });
    TE.$$('[data-te-tec]').forEach(function (el) { var id = el.getAttribute('data-te-tec'); el.classList.toggle('ok', TE.tiene(id) || TE.tiene('c-' + id)); });
    var g = TE.$('#te-global');
    if (g) { var tot = 0, h = 0; TE.bloques.forEach(function (b) { tot += b.tecnicas.length; h += hechasBloque(b); }); g.innerHTML = '<b>' + h + '</b><span>de ' + tot + ' técnicas practicadas</span>' + barra(h, tot); }
  };

  /* ---------- portada ---------- */
  function portada() {
    var cards = TE.bloques.map(function (b) {
      return '<a class="te-card lift" href="#/tecnicas/b/' + b.n + '" style="--bc:' + b.color + '"><span class="te-num">' + b.n + '</span><span class="te-ico">' + ic(b.ic, 26) + '</span>' +
        '<h3>' + esc(b.t) + '</h3><p>' + esc(b.lema) + '</p><div class="te-prog" data-te-prog="' + b.n + '"></div>' +
        '<span class="te-tags">' + (b.etiquetas || []).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</span></a>';
    }).join('');
    return '<div class="te" style="--c:' + TE.color + ';--t:' + TE.suave + ';--ink:' + TE.color + ';--mc:' + TE.color + '">' + migas([{ t: 'Técnicas de estudio' }]) +
      '<section class="wrap te-hero"><div class="te-hero-tx"><span class="chip solid">Para todo el alumnado de FP</span><h1 tabindex="-1">TÉCNICAS DE ESTUDIO</h1>' +
      '<p class="te-lema">Aprende a estudiar mejor, no solamente a estudiar más.</p>' +
      '<p>Aquí no vienes a leer teoría: vienes a <b>probar técnicas</b>, organizarte, jugar y descubrir qué te funciona a ti. Cada técnica tiene una explicación corta y, sobre todo, una actividad para practicarla con contenidos de tus módulos.</p>' +
      '<div class="te-row"><a class="btn" href="#/tecnicas/b/6">' + ic('compass', 18) + 'Descubre cómo estudias</a><a class="btn ghost" href="#/tecnicas/juegos">' + ic('game', 18) + 'Juegos y retos</a></div>' +
      '<div class="te-global" id="te-global"></div></div><div class="te-hero-pic" aria-hidden="true">' + TE.iso.habitacion({ hero: true }) + '</div></section>' +
      '<section class="wrap te-regla" aria-label="Cómo funciona esta sección"><div><b>20 %</b><span>explicación corta</span></div><div class="mas"><b>80 %</b><span>práctica: herramientas, retos y juegos</span></div><div><b>5 pasos</b><span>en cada técnica: qué es, para qué sirve, cómo se aplica, pruébala y compruébalo</span></div></section>' +
      '<section class="wrap te-sec"><h2>Elige por dónde empezar</h2><div class="te-grid">' + cards +
      '<a class="te-card lift juegos" href="#/tecnicas/juegos" style="--bc:#1E2330"><span class="te-ico">' + ic('game', 26) + '</span><h3>Juegos y retos</h3><p>Escape room, retos de memoria, caza errores, desafíos de tiempo y situaciones de la vida real.</p><span class="te-tags"><span>Escape room</span><span>Niveles</span></span></a></div></section>' +
      '<section class="wrap te-sec"><h2>Lo que de verdad funciona (y lo que solo lo parece)</h2><div class="te-vs"><div class="si"><h3>' + ic('check', 20) + 'Funciona</h3><ul><li><b>Intentar recordar sin mirar</b> los apuntes.</li><li><b>Repartir los repasos</b> en varios días.</li><li><b>Hacerte preguntas</b> y practicar con exámenes.</li><li><b>Explicarlo con tus palabras</b> y con ejemplos.</li><li><b>Planificar</b> y revisar cómo te va.</li></ul></div>' +
      '<div class="no"><h3>' + ic('x', 20) + 'Parece útil, pero rinde poco solo</h3><ul><li>Releer muchas veces.</li><li>Subrayar casi todo.</li><li>Darte un atracón el día antes.</li><li>Estudiar con el móvil avisándote cada minuto.</li></ul><a class="btn sm ghost" href="#/tecnicas/b/7">' + ic('myth', 16) + 'Juega a los mitos del estudio</a></div></div></section>' +
      pieTE() + '</div>';
  }
  function pieTE() {
    return '<section class="wrap te-pie"><div>' + ic('lock', 18) + '<span>Sin registro ni datos personales: tus planes, tarjetas y progreso se guardan solo en este dispositivo.</span></div>' +
      '<div class="te-row"><a class="btn sm ghost" href="#/tecnicas/fuentes">' + ic('info', 16) + 'Fuentes y fundamento</a><button type="button" class="btn sm ghost" data-te="borrar">' + ic('trash', 16) + 'Borrar mis datos de esta sección</button></div></section>';
  }

  /* ---------- página de bloque y ficha de técnica ---------- */
  function pagBloque(n, tecId) {
    var b = bloque(n); if (!b) return noEncontrado();
    var t = tecnica(b, tecId) || b.tecnicas[0], i = TE.bloques.indexOf(b), ant = TE.bloques[i - 1], sig = TE.bloques[i + 1];
    var nav = b.tecnicas.map(function (x, k) {
      return '<a href="#/tecnicas/b/' + n + '/' + x.id + '" data-te-tec="' + x.id + '"' + (x === t ? ' aria-current="true"' : '') + '><span class="k">' + (k + 1) + '</span><span>' + esc(x.t) + '</span>' + (x.reto ? '<span class="te-mini">reto</span>' : '') + '<span class="ok-ic">' + ic('check', 14) + '</span></a>';
    }).join('');
    return '<div class="te" style="--c:' + TE.color + ';--t:' + TE.suave + ';--ink:' + TE.color + ';--mc:' + TE.color + ';--bc:' + b.color + '">' +
      migas([{ t: 'Técnicas de estudio', h: '#/tecnicas' }, { t: 'Bloque ' + b.n + ' · ' + b.t }]) +
      '<section class="wrap te-bhero"><span class="te-ico">' + ic(b.ic, 30) + '</span><div><span class="te-k">Bloque ' + b.n + ' de ' + TE.bloques.length + '</span><h1 tabindex="-1">' + esc(b.t) + '</h1><p>' + b.intro + '</p><div class="te-prog" data-te-prog="' + b.n + '"></div></div></section>' +
      '<div class="wrap te-body"><nav class="te-side" aria-label="Técnicas de este bloque">' + nav + '</nav><div class="te-main" id="te-main">' + fichaTecnica(b, t) + '</div></div>' +
      '<nav class="wrap te-bnav" aria-label="Otros bloques">' + (ant ? '<a class="btn ghost" href="#/tecnicas/b/' + ant.n + '">' + ic('arrowl', 18) + esc(ant.t) + '</a>' : '<a class="btn ghost" href="#/tecnicas">' + ic('arrowl', 18) + 'Todas las técnicas</a>') +
      (sig ? '<a class="btn" href="#/tecnicas/b/' + sig.n + '">' + esc(sig.t) + ic('arrow', 18) + '</a>' : '<a class="btn" href="#/tecnicas/juegos">Juegos y retos' + ic('arrow', 18) + '</a>') + '</nav>' + pieTE() + '</div>';
  }
  function fichaTecnica(b, t) {
    var pasos = (t.pasos || []).map(function (p) { return '<li>' + p + '</li>'; }).join('');
    return '<article class="te-tec" aria-labelledby="tec-h"><header><span class="te-k">' + (t.reto ? 'Reto práctico' : 'Técnica') + '</span><h2 id="tec-h">' + esc(t.t) + '</h2>' + (t.sub ? '<p class="muted">' + t.sub + '</p>' : '') + '</header>' +
      (t.reto ? '' : '<div class="te-ficha"><div class="f1"><span class="te-paso">1</span><h3>¿En qué consiste?</h3><p>' + t.consiste + '</p></div><div class="f2"><span class="te-paso">2</span><h3>¿Para qué sirve?</h3><p>' + t.sirve + '</p></div>' +
        '<div class="f3"><span class="te-paso">3</span><h3>¿Cómo se aplica?</h3><ol>' + pasos + '</ol></div></div>') +
      (t.cuando ? '<p class="te-cuando">' + ic('bulb', 18) + '<span><b>Cuándo te conviene:</b> ' + t.cuando + '</span></p>' : '') +
      '<section class="te-prueba" aria-labelledby="prueba-h"><h3 id="prueba-h"><span class="te-paso">' + (t.reto ? '★' : '4') + '</span>' + (t.reto ? esc(t.retoT || '¡A por el reto!') : '¡Pruébala!') + '</h3>' +
      (t.prueba ? '<p class="te-consigna">' + t.prueba + '</p>' : '') + '<div class="te-tool" data-tool="' + esc(t.tool || '') + '" data-tec="' + t.id + '"></div></section>' +
      (t.comprueba && t.comprueba.length ? '<section class="te-comprueba" aria-labelledby="comp-h"><h3 id="comp-h"><span class="te-paso">5</span>Comprueba lo que has aprendido</h3><div data-comprueba="' + t.id + '"></div></section>' : '') +
      '</article>';
  }
  function noEncontrado() { return '<div class="wrap" style="padding:40px 24px"><h1 tabindex="-1">No encontramos esa página</h1><p><a href="#/tecnicas">Volver a Técnicas de estudio</a></p></div>'; }

  /* ---------- juegos ---------- */
  function pagJuegos() {
    var cards = TE.juegos.map(function (j) {
      return '<a class="te-card lift" href="' + j.h + '" style="--bc:' + (j.color || TE.color) + '"><span class="te-ico">' + ic(j.ic || 'game', 26) + '</span><h3>' + esc(j.t) + '</h3><p>' + esc(j.d) + '</p>' +
        '<span class="te-tags"><span>' + esc(j.mec) + '</span>' + (j.nivel ? '<span>' + esc(j.nivel) + '</span>' : '') + '</span></a>';
    }).join('');
    return '<div class="te" style="--c:' + TE.color + ';--t:' + TE.suave + ';--ink:' + TE.color + ';--mc:' + TE.color + '">' + migas([{ t: 'Técnicas de estudio', h: '#/tecnicas' }, { t: 'Juegos y retos' }]) +
      '<section class="wrap te-bhero"><span class="te-ico">' + ic('game', 30) + '</span><div><span class="te-k">Juegos y retos</span><h1 tabindex="-1">Aprende jugando</h1><p>Cada juego te obliga a pensar, decidir y aplicar una técnica. Empiezan fáciles y suben de nivel. Si fallas, te explicamos por qué.</p></div></section>' +
      '<section class="wrap te-sec"><div class="te-grid">' + cards + '</div></section>' + pieTE() + '</div>';
  }
  function pagJuego(id) {
    var j = TE.juegos.filter(function (x) { return x.id === id; })[0]; if (!j || !j.tool) return noEncontrado();
    return '<div class="te" style="--c:' + TE.color + ';--t:' + TE.suave + ';--ink:' + TE.color + ';--mc:' + TE.color + '">' + migas([{ t: 'Técnicas de estudio', h: '#/tecnicas' }, { t: 'Juegos y retos', h: '#/tecnicas/juegos' }, { t: j.t }]) +
      '<section class="wrap te-sec"><h1 tabindex="-1" class="te-h1j">' + esc(j.t) + '</h1><p class="muted">' + esc(j.d) + '</p><div class="te-tool' + (j.ancho ? ' ancho' : '') + '" data-tool="' + j.tool + '" data-tec="' + (j.tec || j.id) + '"></div></section>' + pieTE() + '</div>';
  }
  function pagFuentes() {
    return '<div class="te" style="--c:' + TE.color + ';--t:' + TE.suave + ';--ink:' + TE.color + ';--mc:' + TE.color + '">' + migas([{ t: 'Técnicas de estudio', h: '#/tecnicas' }, { t: 'Fuentes y fundamento' }]) +
      '<section class="wrap te-sec te-fuentes"><h1 tabindex="-1">Fuentes y fundamento</h1><p>Las técnicas de esta sección se apoyan en la investigación sobre cómo aprendemos. Ninguna técnica es mágica: funcionan mejor combinadas, con constancia y adaptadas a cada persona.</p>' +
      '<ul>' + TE.fuentes.map(function (f) { return '<li><b>' + esc(f.a) + '</b> ' + esc(f.t) + (f.u ? ' <a href="' + esc(f.u) + '" target="_blank" rel="noopener">Ver la fuente<span class="sr"> (se abre en otra pestaña)</span></a>' : '') + (f.d ? '<br><span class="muted">' + esc(f.d) + '</span>' : '') + '</li>'; }).join('') + '</ul>' +
      '<h2>Autoría</h2><p>Sección elaborada con inteligencia artificial (Claude, de Anthropic) bajo la dirección, selección y revisión de Carmen Gálvez Extremera. Los casos, personajes y ejemplos son ficticios. Las ilustraciones están dibujadas con código. No se usan materiales de terceros. <a href="#/autoria">Condiciones de uso de Campus FOL FP</a>.</p></section>' + pieTE() + '</div>';
  }

  TE.html = function (sub) {
    if (!sub[0]) return portada();
    if (sub[0] === 'b') return pagBloque(+sub[1], sub[2]);
    if (sub[0] === 'juegos') return sub[1] ? pagJuego(sub[1]) : pagJuegos();
    if (sub[0] === 'fuentes') return pagFuentes();
    return noEncontrado();
  };

  /* ---------- activar la página ---------- */
  TE.montar = function (main, sub) {
    TE.pintaProgreso();
    TE.$$('.te-tool[data-tool]', main).forEach(function (el) {
      var id = el.getAttribute('data-tool'), f = TE.tools[id], b = sub[0] === 'b' ? bloque(+sub[1]) : null, t = b ? (tecnica(b, sub[2]) || b.tecnicas[0]) : null;
      if (!f) { el.innerHTML = '<p class="muted">Actividad no disponible.</p>'; return; }
      try { f(el, (t && t.cfg) || {}, el.getAttribute('data-tec')); } catch (e) { el.innerHTML = '<p class="muted">No se ha podido cargar esta actividad.</p>'; if (window.console) console.error(e); }
    });
    TE.$$('[data-comprueba]', main).forEach(function (el) {
      var b = bloque(+sub[1]), t = tecnica(b, el.getAttribute('data-comprueba'));
      TE.comprueba(el, t.comprueba, function () { TE.logro('c-' + t.id); });
    });
    var br = TE.$('[data-te="borrar"]', main);
    if (br) br.addEventListener('click', function () {
      if (window.confirm('Se borrarán tus planes, tarjetas, resultados y progreso de Técnicas de estudio en este navegador. ¿Seguro?')) { TE.borrarTodo(); TE.toast('Datos borrados.'); location.hash = '#/tecnicas'; window.dispatchEvent(new Event('hashchange')); }
    });
  };

  /* =====================================================================
     Motores de actividad reutilizables. Todos funcionan con toque o teclado:
     primero eliges una pieza y después el lugar (sin arrastrar).
     ===================================================================== */

  /* Comprueba lo que has aprendido: preguntas de varios tipos.
     tipos: opcion {q, ops, ok, fb} · vf {q, ok:true|false, fb} · orden {q, items(en orden correcto), fb} · varias {q, ops, ok:[i..], fb} */
  TE.comprueba = function (el, items, alTerminar) {
    var est = items.map(function () { return null; }), ord = items.map(function (it) { return it.tipo === 'orden' ? TE.mezcla(it.items.map(function (x, i) { return i; })) : null; });
    ord.forEach(function (o, i) { if (o && o.every(function (v, k) { return v === k; })) ord[i] = o.reverse(); });
    var marcadas = items.map(function () { return []; });
    function pinta() {
      el.innerHTML = '<div class="te-q-list">' + items.map(function (it, i) {
        var r = est[i], h = '<div class="te-q' + (r === true ? ' bien' : r === false ? ' mal' : '') + '"><p class="te-qq"><span class="n">' + (i + 1) + '</span>' + it.q + '</p>';
        if (it.tipo === 'vf') it = Object.assign({}, it, { ops: ['Verdadero', 'Falso'], ok: it.ok ? 0 : 1 });
        if (it.tipo === 'orden') {
          h += '<ol class="te-ord">' + ord[i].map(function (k, pos) {
            return '<li><span>' + it.items[k] + '</span><span class="te-ord-b"><button type="button" class="te-ib" data-q="' + i + '" data-mv="' + pos + ':-1" aria-label="Subir"' + (pos === 0 || r !== null ? ' disabled' : '') + '>' + ic('up', 16) + '</button><button type="button" class="te-ib" data-q="' + i + '" data-mv="' + pos + ':1" aria-label="Bajar"' + (pos === ord[i].length - 1 || r !== null ? ' disabled' : '') + '>' + ic('down', 16) + '</button></span></li>';
          }).join('') + '</ol>' + (r === null ? '<button type="button" class="btn sm" data-q="' + i + '" data-ok-orden>Comprobar el orden</button>' : '');
        } else if (it.tipo === 'varias') {
          h += '<div class="te-ops">' + it.ops.map(function (o, k) {
            var on = marcadas[i].indexOf(k) >= 0, cls = r === null ? (on ? ' sel' : '') : (it.ok.indexOf(k) >= 0 ? ' ok' : (on ? ' ko' : ''));
            return '<button type="button" class="te-op' + cls + '" data-q="' + i + '" data-mk="' + k + '" aria-pressed="' + on + '"' + (r !== null ? ' disabled' : '') + '>' + o + '</button>';
          }).join('') + '</div>' + (r === null ? '<button type="button" class="btn sm" data-q="' + i + '" data-ok-varias>Comprobar</button>' : '');
        } else {
          h += '<div class="te-ops">' + it.ops.map(function (o, k) {
            var cls = r === null ? '' : (k === it.ok ? ' ok' : (marcadas[i][0] === k ? ' ko' : ''));
            return '<button type="button" class="te-op' + cls + '" data-q="' + i + '" data-op="' + k + '"' + (r !== null ? ' disabled' : '') + '>' + o + '</button>';
          }).join('') + '</div>';
        }
        if (r !== null) h += '<p class="te-fb ' + (r ? 'bien' : 'mal') + '" role="status"><b>' + (r ? '¡Bien!' : 'No exactamente.') + '</b> ' + (it.fb || '') + '</p>';
        return h + '</div>';
      }).join('') + '</div>' + resumen();
    }
    function resumen() {
      var hechas = est.filter(function (x) { return x !== null; }).length, bien = est.filter(function (x) { return x === true; }).length;
      if (hechas < items.length) return '<p class="small muted te-q-res">Respondidas: ' + hechas + ' de ' + items.length + '.</p>';
      return '<div class="te-q-res fin"><b>' + bien + ' de ' + items.length + ' correctas.</b> ' + (bien === items.length ? '¡Dominas esta técnica!' : 'Lee las explicaciones y vuelve a intentarlo: equivocarse y corregir también es aprender.') +
        ' <button type="button" class="btn sm ghost" data-reset>' + ic('refresh', 16) + 'Repetir</button></div>';
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-reset')) { est = items.map(function () { return null; }); marcadas = items.map(function () { return []; }); ord = items.map(function (it) { return it.tipo === 'orden' ? TE.mezcla(it.items.map(function (x, i) { return i; })) : null; }); pinta(); return; }
      var i = +b.getAttribute('data-q'), it = items[i];
      if (b.hasAttribute('data-op')) { var k = +b.getAttribute('data-op'); marcadas[i] = [k]; est[i] = it.tipo === 'vf' ? ((k === 0) === !!it.ok) : k === it.ok; }
      else if (b.hasAttribute('data-mv')) { var m = b.getAttribute('data-mv').split(':'), p = +m[0], d = +m[1], o = ord[i], t = o[p]; o[p] = o[p + d]; o[p + d] = t; pinta(); var nb = el.querySelectorAll('.te-q')[i].querySelectorAll('[data-mv]')[Math.max(0, (p + d) * 2 + (d > 0 ? 1 : 0))]; if (nb && !nb.disabled) nb.focus(); return; }
      else if (b.hasAttribute('data-ok-orden')) { est[i] = ord[i].every(function (v, k) { return v === k; }); }
      else if (b.hasAttribute('data-mk')) { var mk = +b.getAttribute('data-mk'), a = marcadas[i], ix = a.indexOf(mk); if (ix >= 0) a.splice(ix, 1); else a.push(mk); pinta(); return; }
      else if (b.hasAttribute('data-ok-varias')) { var A = marcadas[i].slice().sort(), B = it.ok.slice().sort(); est[i] = A.length === B.length && A.every(function (v, k) { return v === B[k]; }); }
      else return;
      pinta();
      if (est.every(function (x) { return x !== null; }) && alTerminar) alTerminar(est.filter(function (x) { return x; }).length);
      var fb = el.querySelectorAll('.te-q')[i].querySelector('.te-fb'); if (fb) fb.focus && fb.setAttribute('tabindex', '-1');
    });
    pinta();
  };

  /* Clasificar: cfg {cats:[{t, d}], items:[{x, c (índice), fb}], instr} · alAcabar(aciertos, total) */
  TE.clasificar = function (el, cfg, alAcabar) {
    var orden = TE.mezcla(cfg.items.map(function (x, i) { return i; })), pos = {}, sel = null, comprobado = false;
    function pinta() {
      var libres = orden.filter(function (i) { return pos[i] == null; });
      el.innerHTML = (cfg.instr ? '<p class="te-instr">' + cfg.instr + '</p>' : '<p class="te-instr">Toca una tarjeta y después la caja donde va.</p>') +
        '<div class="te-pool" aria-label="Tarjetas por colocar">' + (libres.length ? libres.map(ficha).join('') : '<span class="small muted">Todas colocadas.</span>') + '</div>' +
        '<div class="te-cajas" style="--n:' + cfg.cats.length + '">' + cfg.cats.map(function (c, k) {
          var dentro = orden.filter(function (i) { return pos[i] === k; });
          return '<div class="te-caja"><button type="button" class="te-caja-h" data-caja="' + k + '"' + (sel === null || comprobado ? ' aria-disabled="true"' : '') + '><b>' + c.t + '</b>' + (c.d ? '<span>' + c.d + '</span>' : '') + '<span class="te-poner">' + ic('plus', 14) + 'Poner aquí</span></button><div class="te-caja-in">' + dentro.map(ficha).join('') + '</div></div>';
        }).join('') + '</div>' +
        '<div class="te-row">' + (!comprobado ? '<button type="button" class="btn" data-comprobar' + (libres.length ? ' disabled' : '') + '>' + ic('check', 18) + 'Comprobar</button>' : '<button type="button" class="btn ghost" data-otra>' + ic('refresh', 18) + 'Otra vez</button>') + '</div>' +
        '<div class="te-res" aria-live="polite">' + (comprobado ? resultado() : '') + '</div>';
      el.classList.toggle('te-eligiendo', sel !== null);
    }
    function ficha(i) {
      var it = cfg.items[i], cls = '';
      if (comprobado) cls = pos[i] === it.c ? ' ok' : ' ko';
      return '<button type="button" class="te-ficha-b' + (sel === i ? ' sel' : '') + cls + '" data-ficha="' + i + '"' + (comprobado ? ' disabled' : '') + ' aria-pressed="' + (sel === i) + '">' + it.x + '</button>';
    }
    function resultado() {
      var bien = orden.filter(function (i) { return pos[i] === cfg.items[i].c; }).length, mal = orden.filter(function (i) { return pos[i] !== cfg.items[i].c; });
      return '<div class="te-fbox ' + (mal.length ? 'mal' : 'bien') + '"><b>' + bien + ' de ' + orden.length + ' bien colocadas.</b>' +
        (mal.length ? '<ul>' + mal.map(function (i) { var it = cfg.items[i]; return '<li><b>' + it.x + '</b> → va en «' + TE.textoPlano(cfg.cats[it.c].t) + '». ' + (it.fb || '') + '</li>'; }).join('') + '</ul>' : '<p>¡Todo perfecto!</p>') + '</div>';
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-ficha')) { var i = +b.getAttribute('data-ficha'); sel = sel === i ? null : i; pinta(); var q = el.querySelector('[data-caja]'); if (sel !== null && q) q.focus(); else { var f = el.querySelector('[data-ficha="' + i + '"]'); if (f) f.focus(); } return; }
      if (b.hasAttribute('data-caja')) { if (sel === null) { TE.toast('Primero toca una tarjeta.'); return; } pos[sel] = +b.getAttribute('data-caja'); sel = null; pinta(); var n = el.querySelector('.te-pool [data-ficha]') || el.querySelector('[data-comprobar]'); if (n) n.focus(); return; }
      if (b.hasAttribute('data-comprobar')) { comprobado = true; pinta(); var bien = orden.filter(function (i) { return pos[i] === cfg.items[i].c; }).length; if (alAcabar) alAcabar(bien, orden.length); return; }
      if (b.hasAttribute('data-otra')) { orden = TE.mezcla(orden); pos = {}; sel = null; comprobado = false; pinta(); }
    });
    pinta();
  };

  /* Ordenar: cfg {items (en orden correcto), instr, fb} · alAcabar(correcto) */
  TE.ordenar = function (el, cfg, alAcabar) {
    var o = TE.mezcla(cfg.items.map(function (x, i) { return i; })), comprobado = false, intentos = 0;
    if (o.every(function (v, k) { return v === k; })) o.reverse();
    function pinta(foco) {
      el.innerHTML = '<p class="te-instr">' + (cfg.instr || 'Pon los pasos en orden con las flechas.') + '</p><ol class="te-ord grande">' + o.map(function (k, p) {
        var cls = comprobado ? (k === p ? ' ok' : ' ko') : '';
        return '<li class="' + cls + '"><span class="te-ord-n">' + (p + 1) + '</span><span class="te-ord-x">' + cfg.items[k] + '</span><span class="te-ord-b"><button type="button" class="te-ib" data-mv="' + p + ':-1" aria-label="Subir «' + esc(TE.textoPlano(cfg.items[k])) + '»"' + (p === 0 || comprobado ? ' disabled' : '') + '>' + ic('up', 18) + '</button><button type="button" class="te-ib" data-mv="' + p + ':1" aria-label="Bajar «' + esc(TE.textoPlano(cfg.items[k])) + '»"' + (p === o.length - 1 || comprobado ? ' disabled' : '') + '>' + ic('down', 18) + '</button></span></li>';
      }).join('') + '</ol><div class="te-row">' + (comprobado ? '<button type="button" class="btn ghost" data-otra>' + ic('refresh', 18) + 'Otra vez</button>' : '<button type="button" class="btn" data-comprobar>' + ic('check', 18) + 'Comprobar el orden</button>') + '</div>' +
        '<div class="te-res" aria-live="polite">' + (comprobado ? res() : '') + '</div>';
      if (foco) { var f = el.querySelector(foco); if (f && !f.disabled) f.focus(); }
    }
    function res() {
      var bien = o.filter(function (k, p) { return k === p; }).length;
      return '<div class="te-fbox ' + (bien === o.length ? 'bien' : 'mal') + '"><b>' + (bien === o.length ? '¡Orden perfecto!' : bien + ' de ' + o.length + ' en su sitio.') + '</b> ' + (bien === o.length ? (cfg.fb || '') : 'Los pasos en rojo no están en su lugar. Piensa qué tiene que pasar antes.') + '</div>';
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-mv')) { var m = b.getAttribute('data-mv').split(':'), p = +m[0], d = +m[1], t = o[p]; o[p] = o[p + d]; o[p + d] = t; pinta('[data-mv="' + (p + d) + ':' + d + '"]'); return; }
      if (b.hasAttribute('data-comprobar')) { comprobado = true; intentos++; var ok = o.every(function (k, p) { return k === p; }); pinta(); if (alAcabar) alAcabar(ok, intentos); return; }
      if (b.hasAttribute('data-otra')) { comprobado = false; var ok2 = o.every(function (k, p) { return k === p; }); if (ok2) { o = TE.mezcla(o); } pinta(); }
    });
    pinta();
  };

  /* Relacionar: cfg {pares:[{a, b, fb}], instr} — tocas un elemento de la izquierda y luego su pareja */
  TE.relacionar = function (el, cfg, alAcabar) {
    var der = TE.mezcla(cfg.pares.map(function (p, i) { return i; })), par = {}, sel = null, comprobado = false;
    var COL = ['#5E43B5', '#1F5BC4', '#B8401A', '#1D7A4B', '#8C2A4E', '#875800', '#0E7C86', '#6B6F7A'];
    function pinta() {
      el.innerHTML = '<p class="te-instr">' + (cfg.instr || 'Toca un elemento de la izquierda y después su pareja de la derecha.') + '</p><div class="te-rel"><div class="izq">' + cfg.pares.map(function (p, i) {
        var hay = par[i] != null, cls = comprobado ? (par[i] === i ? ' ok' : ' ko') : '';
        return '<button type="button" class="te-rel-b' + (sel === i ? ' sel' : '') + cls + '" data-izq="' + i + '"' + (hay ? ' style="--pc:' + COL[i % COL.length] + '"' : '') + (comprobado ? ' disabled' : '') + '>' + (hay ? '<span class="te-rel-n">' + (i + 1) + '</span>' : '') + p.a + '</button>';
      }).join('') + '</div><div class="der">' + der.map(function (j) {
        var dueño = Object.keys(par).filter(function (k) { return par[k] === j; })[0];
        return '<button type="button" class="te-rel-b" data-der="' + j + '"' + (dueño != null ? ' style="--pc:' + COL[dueño % COL.length] + '"' : '') + (comprobado ? ' disabled' : '') + '>' + (dueño != null ? '<span class="te-rel-n">' + (+dueño + 1) + '</span>' : '') + cfg.pares[j].b + '</button>';
      }).join('') + '</div></div><div class="te-row">' + (comprobado ? '<button type="button" class="btn ghost" data-otra>' + ic('refresh', 18) + 'Otra vez</button>' : '<button type="button" class="btn" data-comprobar' + (Object.keys(par).length < cfg.pares.length ? ' disabled' : '') + '>' + ic('check', 18) + 'Comprobar</button>') + '</div>' +
        '<div class="te-res" aria-live="polite">' + (comprobado ? res() : '') + '</div>';
    }
    function res() {
      var mal = cfg.pares.map(function (p, i) { return i; }).filter(function (i) { return par[i] !== i; });
      return '<div class="te-fbox ' + (mal.length ? 'mal' : 'bien') + '"><b>' + (cfg.pares.length - mal.length) + ' de ' + cfg.pares.length + ' parejas correctas.</b>' + (mal.length ? '<ul>' + mal.map(function (i) { return '<li><b>' + cfg.pares[i].a + '</b> → ' + cfg.pares[i].b + '. ' + (cfg.pares[i].fb || '') + '</li>'; }).join('') + '</ul>' : ' ' + (cfg.fb || '')) + '</div>';
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-izq')) { var i = +b.getAttribute('data-izq'); sel = sel === i ? null : i; pinta(); var f = el.querySelector('[data-der]'); if (sel !== null && f) f.focus(); return; }
      if (b.hasAttribute('data-der')) {
        if (sel === null) { TE.toast('Primero toca un elemento de la izquierda.'); return; }
        var j = +b.getAttribute('data-der'); Object.keys(par).forEach(function (k) { if (par[k] === j) delete par[k]; }); par[sel] = j; sel = null; pinta();
        var sig = el.querySelector('.izq [data-izq]:not([style])') || el.querySelector('[data-comprobar]'); if (sig) sig.focus(); return;
      }
      if (b.hasAttribute('data-comprobar')) { comprobado = true; pinta(); if (alAcabar) alAcabar(cfg.pares.filter(function (p, i) { return par[i] === i; }).length, cfg.pares.length); return; }
      if (b.hasAttribute('data-otra')) { par = {}; sel = null; comprobado = false; der = TE.mezcla(der); pinta(); }
    });
    pinta();
  };

  /* Selector de niveles para juegos con varios niveles */
  TE.niveles = function (n, actual, desbloq) {
    var h = '<div class="te-niv" role="group" aria-label="Nivel">';
    for (var i = 0; i < n; i++) h += '<button type="button" data-nivel="' + i + '" aria-pressed="' + (i === actual) + '"' + (i > desbloq ? ' disabled title="Supera el nivel anterior"' : '') + '>' + (i > desbloq ? ic('lock', 14) : '') + 'Nivel ' + (i + 1) + '</button>';
    return h + '</div>';
  };
})();
