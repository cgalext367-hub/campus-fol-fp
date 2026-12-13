/* Búsqueda activa de empleo · núcleo: estado, guardado en el navegador, rutas y piezas comunes.
   Todo lo que escribe el alumnado se guarda solo en este navegador (localStorage), nunca en un servidor. */
(function () {
  'use strict';
  var B = window.BAE = { mods: {}, act: {}, vistas: {}, datos: {}, ilus: {} };
  var KEY = 'campusfp.busqueda.v1';
  B.CAMPUS = '../../../index.html';
  B.UD = '../../../index.html#/m/ipe2/1/aprende';

  /* ---------- utilidades ---------- */
  B.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  };
  B.$ = function (sel, el) { return (el || document).querySelector(sel); };
  B.$$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
  B.mezcla = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  B.orden = function (n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return B.mezcla(a); };
  B.letra = function (i) { return 'ABCDEFGHIJ'.charAt(i); };
  B.palabras = function (s) { s = String(s || '').trim(); return s ? s.split(/\s+/).length : 0; };
  B.uid = function () { return Math.random().toString(36).slice(2, 9); };
  B.copia = function (o) { return JSON.parse(JSON.stringify(o)); };
  B.norm = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  B.p = function (txt) { return String(txt || '').split(/\n\s*\n/).map(function (x) { return '<p>' + B.esc(x).replace(/\n/g, '<br>') + '</p>'; }).join(''); };

  /* ---------- iconos (mismo trazo que el campus) ---------- */
  var ICONS = {
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M20 20l-4-4', arrow: 'M5 12h14 M13 6l6 6-6 6', arrowl: 'M19 12H5 M11 6l-6 6 6 6',
    chev: 'M9 6l6 6-6 6', lock: 'M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3', home: 'M4 11l8-7 8 7 M6 9.5V20h12V9.5',
    spark: 'M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z', flag: 'M5 21V4 M5 4h12l-2.5 4L17 12H5',
    book: 'M3 5.5c2.5-1 5.5-1 9 1 3.5-2 6.5-2 9-1V19c-2.5-1-5.5-1-9 1-3.5-2-6.5-2-9-1z M12 6.5V20', pencil: 'M4 20l1-4L16 5l3 3L8 19z M14 7l3 3',
    game: 'M7 8h10a4 4 0 0 1 4 4v2a2.5 2.5 0 0 1-4.5 1.5L15 14H9l-1.5 1.5A2.5 2.5 0 0 1 3 14v-2a4 4 0 0 1 4-4z M8 10.5v3 M6.5 12h3 M15.5 11.5h.01 M17.5 13h.01',
    check: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M8 12.5l2.7 2.7L16 10', tick: 'M5 12.5l4.5 4.5L19 7.5', x: 'M6 6l12 12 M18 6L6 18',
    info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 11v5 M12 8h.01', download: 'M12 4v11 M7 10l5 5 5-5 M5 20h14', print: 'M7 9V3h10v6 M5 9h14v8H5z M7 14h10v7H7z',
    doc: 'M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 15h6 M9 18h4', shield: 'M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z M9 12l2 2 4-4',
    warn: 'M12 3.5L21.5 20h-19z M12 10v4 M12 17h.01', brief: 'M3 8h18v11H3z M8 8V5h8v3 M3 13h18', compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M15.5 8.5l-2 5-5 2 2-5z',
    bulb: 'M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z',
    users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c.8-3.5 3.3-5.5 6.5-5.5s5.7 2 6.5 5.5 M16 4.5a3.5 3.5 0 0 1 0 6.5 M18 14.8c1.8.7 3 2.5 3.5 5.2',
    target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
    chart: 'M4 20V4 M4 20h16 M8 16v-4 M12 16V8 M16 16v-6', globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z',
    building: 'M4 21V8l8-5 8 5v13 M9 21v-6h6v6 M4 21h16', trash: 'M4 7h16 M9 7V4h6v3 M6 7l1 13h10l1-13',
    mail: 'M3 6h18v12H3z M3 7l9 6 9-6', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c1-4 4-6 8-6s7 2 8 6',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2', cal: 'M4 6h16v15H4z M4 10h16 M8 3v4 M16 3v4',
    eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', mic: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z M5 11a7 7 0 0 0 14 0 M12 18v3',
    vol: 'M4 9v6h4l5 4V5L8 9z M16 9a4 4 0 0 1 0 6 M18.5 6.5a7.5 7.5 0 0 1 0 11', refresh: 'M20 11a8 8 0 1 0-2.3 5.7 M20 4v7h-7',
    plus: 'M12 5v14 M5 12h14', minus: 'M5 12h14', up: 'M12 19V5 M6 11l6-6 6 6', down: 'M12 5v14 M6 13l6 6 6-6',
    key: 'M8 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M11.5 11H21 M18 11v3 M15 11v2', door: 'M6 21V3h12v18 M4 21h16 M14 12h.01',
    chat: 'M4 5h16v11H10l-4 4v-4H4z', link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
    pin: 'M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', list: 'M9 6h11 M9 12h11 M9 18h11 M4.5 6h.01 M4.5 12h.01 M4.5 18h.01',
    star: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z', play: 'M7 4.5v15l12-7.5z', pause: 'M7 5h3.5v14H7z M13.5 5H17v14h-3.5z',
    text: 'M5 6V4h14v2 M12 4v16 M9 20h6', motion: 'M3 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0 M4 4l16 16', id: 'M3 5h18v14H3z M8 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M5 16c.5-1.8 1.6-2.7 3-2.7s2.5.9 3 2.7 M14 9h4 M14 13h4',
    trend: 'M3 17l6-6 4 4 8-8 M15 7h6v6', hand: 'M7 11V6.5a1.5 1.5 0 0 1 3 0V11 M10 10V5a1.5 1.5 0 0 1 3 0v5 M13 10V6a1.5 1.5 0 0 1 3 0v6 M16 11.5V9a1.5 1.5 0 0 1 3 0v4.5c0 4-2.5 7-6.5 7S7 18 5.5 15.5L4 13a1.5 1.5 0 0 1 2.5-1.5L7 12',
    phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z', puzzle: 'M5 8h3a2 2 0 1 1 4 0h3v3a2 2 0 1 1 0 4v3h-3a2 2 0 1 0-4 0H5v-3a2 2 0 1 0 0-4z',
    filter: 'M4 5h16l-6 7v6l-4 2v-8z', heart: 'M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.7-7 10-7 10z'
  };
  B.ic = function (n, size, sw) {
    return '<svg width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.9) +
      '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="' + (ICONS[n] || ICONS.info) + '"/></svg>';
  };

  /* ---------- estado guardado en el navegador ---------- */
  function vacio() { return { v: 1, vis: {}, actDone: {}, cmp: {}, auto: {}, act: {}, doss: {}, rub: {}, pref: {}, inicio: null, final: null, esc: null, ent: { seen: [], ses: [] }, last: '' }; }
  var st;
  try { st = JSON.parse(localStorage.getItem(KEY)) || vacio(); } catch (e) { st = vacio(); }
  var base = vacio();
  Object.keys(base).forEach(function (k) { if (st[k] === undefined) st[k] = base[k]; });
  B.st = st;
  var tSave = null, okStorage = true;
  B.guarda = function () {
    clearTimeout(tSave);
    tSave = setTimeout(function () {
      try { localStorage.setItem(KEY, JSON.stringify(st)); okStorage = true; } catch (e) {
        if (okStorage) B.toast('No se ha podido guardar en este navegador (¿modo privado?). Descarga tus documentos en PDF.');
        okStorage = false;
      }
    }, 250);
  };
  B.borraTodo = function () {
    try { localStorage.removeItem(KEY); } catch (e) { /* nada */ }
    var n = vacio(); Object.keys(st).forEach(function (k) { delete st[k]; }); Object.keys(n).forEach(function (k) { st[k] = n[k]; });
    aplicaPref();
  };
  B.estado = function (k, def) { if (st.act[k] === undefined) st.act[k] = def === undefined ? {} : def; return st.act[k]; };
  B.pieza = function (n, val) { if (val !== undefined) { st.doss['p' + n] = val; B.guarda(); } return st.doss['p' + n]; };

  /* ---------- progreso ---------- */
  B.PASOS = [
    { k: 'arranque', t: 'Arranque' }, { k: 'objetivos', t: 'Objetivos' }, { k: 'aprende', t: 'Aprende' }, { k: 'esquema', t: 'Mira el esquema' },
    { k: 'ejemplos', t: 'Ejemplos' }, { k: 'practica', t: 'Practica' }, { k: 'actividad', t: 'Actividad' }, { k: 'sintesis', t: 'Síntesis' }, { k: 'comprueba', t: 'Comprueba' }];
  B.visita = function (n, i) { var k = 'm' + n; st.vis[k] = st.vis[k] || {}; if (!st.vis[k][i]) { st.vis[k][i] = 1; B.guarda(); } };
  B.marcaAct = function (n) { if (!st.actDone['m' + n]) { st.actDone['m' + n] = 1; B.guarda(); B.toast('Actividad completada'); B.pintaBarra(); } };
  B.avance = function (n) {
    var k = 'm' + n, v = st.vis[k] || {}, c = 0;
    [0, 1, 2, 3, 4, 5, 7].forEach(function (i) { if (v[i]) c++; });
    if (st.actDone[k]) c++;
    if (st.cmp[k]) c++;
    return c / 9;
  };
  B.estadoMod = function (n) { var a = B.avance(n); return a >= 1 ? 'hecho' : (a > 0 ? 'curso' : 'no'); };
  B.avanceTotal = function () { var s = 0; for (var n = 1; n <= 10; n++) s += B.avance(n); return s; };
  B.piezaEstado = function (n) {
    var p = st.doss['p' + n];
    if (!p) return 'no';
    return p.final ? 'hecho' : 'borrador';
  };
  B.piezasHechas = function () { var c = 0; for (var i = 1; i <= 8; i++) if (B.piezaEstado(i) === 'hecho') c++; return c; };

  /* ---------- preferencias: texto grande, sin movimiento, voz ---------- */
  function aplicaPref() {
    document.documentElement.classList.toggle('grande', !!st.pref.grande);
    document.documentElement.classList.toggle('quieto', !!st.pref.quieto);
  }
  aplicaPref();
  B.hayVoz = 'speechSynthesis' in window;
  B.voz = function (texto, forzar) {
    if (!B.hayVoz || (!st.pref.voz && !forzar)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(texto).replace(/[«»]/g, ''));
      u.lang = 'es-ES'; u.rate = 1;
      var vs = window.speechSynthesis.getVoices().filter(function (v) { return /^es(-|_)ES/i.test(v.lang); });
      if (vs.length) u.voice = vs[0];
      window.speechSynthesis.speak(u);
    } catch (e) { /* sin voz */ }
  };
  B.callaVoz = function () { if (B.hayVoz) try { window.speechSynthesis.cancel(); } catch (e) { /* nada */ } };

  /* ---------- avisos ---------- */
  var tToast;
  B.toast = function (msg) {
    var t = document.getElementById('toast'); if (!t) return;
    t.textContent = msg; t.classList.add('on'); clearTimeout(tToast);
    tToast = setTimeout(function () { t.classList.remove('on'); }, 2600);
  };

  /* ---------- piezas de interfaz ---------- */
  B.rigor = function (r) {
    if (!r) return '';
    var T = { norma: 'Norma vigente', recom: 'Recomendación', buena: 'Buena práctica' };
    var f = (r.f || []).map(function (x) { return '<a href="' + B.esc(x.u) + '" target="_blank" rel="noopener">' + B.esc(x.t) + '<span class="sr"> (se abre en otra pestaña)</span></a>'; }).join(' · ');
    return '<div class="rig"><span class="tag ' + r.tipo + '">' + T[r.tipo] + '</span>' + (r.x ? '<span>' + B.esc(r.x) + '</span>' : '') + (f ? '<span>' + f + '</span>' : '') +
      (r.tipo !== 'buena' ? '<span>Revisado en ' + B.esc(B.REVISION) + '</span>' : '') + '</div>';
  };
  B.REVISION = 'diciembre de 2026';
  B.medidor = function (v, cls) { return '<span class="meter ' + (cls || '') + '" aria-hidden="true"><span style="width:' + Math.round(v * 100) + '%"></span></span>'; };
  B.fb = function (tipo, titulo, texto) {
    return '<div class="fb ' + tipo + ' fade-in" role="status"><b>' + B.esc(titulo) + '</b>' + (texto ? '<span>' + texto + '</span>' : '') + '</div>';
  };
  B.hecho = function (texto) { return '<div class="done-banner pop"><span class="ico">' + B.ic('tick', 24, 2.4) + '</span><div><b>¡Hecho!</b><br><span>' + texto + '</span></div></div>'; };
  B.campo = function (id, label, valor, opt) {
    opt = opt || {};
    var ctl = opt.area ? '<textarea id="' + id + '" rows="' + (opt.rows || 4) + '"' + (opt.max ? ' maxlength="' + opt.max + '"' : '') + ' placeholder="' + B.esc(opt.ph || '') + '">' + B.esc(valor || '') + '</textarea>'
      : '<input type="' + (opt.type || 'text') + '" id="' + id + '" value="' + B.esc(valor || '') + '"' + (opt.max ? ' maxlength="' + opt.max + '"' : '') + ' placeholder="' + B.esc(opt.ph || '') + '" autocomplete="off">';
    return '<div class="field"><label for="' + id + '">' + B.esc(label) + '</label>' + (opt.help ? '<span class="help" id="' + id + '-h">' + B.esc(opt.help) + '</span>' : '') + ctl + '</div>';
  };
  B.checks = function (lista) {
    return '<div class="checks">' + lista.map(function (c) {
      var cls = c.ok === true ? 'ok' : (c.ok === 'mal' ? 'bad' : 'ko');
      return '<div class="ck ' + cls + '"><span class="m" aria-hidden="true">' + (c.ok === true ? '✓' : '!') + '</span><span><span class="sr">' + (c.ok === true ? 'Bien: ' : 'Revisa: ') + '</span>' + c.t + '</span></div>';
    }).join('') + '</div>';
  };
  /* Frases vacías y expresiones que conviene evitar en CV, carta y entrevista */
  B.VACIAS = [
    [/\bmuy trabajador(a)?\b/i, '«muy trabajador/a»'], [/\bproactiv[oa]s?\b/i, '«proactivo/a» sin un ejemplo'], [/\bdinamic[oa]\b/i, '«dinámico/a» sin un ejemplo'],
    [/\bdon de gentes\b/i, '«don de gentes»'], [/\bperfeccionista\b/i, '«perfeccionista»'], [/\bresponsable\b/i, '«responsable» sin una prueba'],
    [/\bganas de aprender\b/i, '«ganas de aprender» sin decir qué'], [/\btrabajo en equipo\b/i, '«trabajo en equipo» sin un ejemplo'],
    [/\bmotivad[oa]\b/i, '«motivado/a» sin explicar por qué'], [/\bpolivalente\b/i, '«polivalente»'], [/\bresolutiv[oa]\b/i, '«resolutivo/a» sin un ejemplo'],
    [/\bme adapto a todo\b/i, '«me adapto a todo»'], [/\bsoy una persona\b/i, '«soy una persona…»']];
  /* Las expresiones «sin un ejemplo» no se marcan si el texto ya aporta una prueba concreta. */
  B.EVIDENCIA = /por ejemplo|cuando |en (mis|las|la|el) (practicas|formacion|proyecto|empresa|verano)|proyecto|voluntari|\d|coordine|organice|atendi|resolvi|logre|consegui|gestione|ayude|prepare|realice|disene|programe|repare|cuide|apoye|lidere|ensene/;
  B.vacias = function (txt) {
    var out = [], n = B.norm(txt), ev = B.EVIDENCIA.test(n);
    B.VACIAS.forEach(function (v) { if ((v[0].test(txt) || v[0].test(n)) && !(ev && / sin /.test(v[1]))) out.push(v[1]); });
    return out;
  };

  /* ---------- rutas ---------- */
  var RUTAS = [];
  B.ruta = function (re, fn) { RUTAS.push([re, fn]); };
  B.ir = function (h) { if (location.hash === h) B.render(); else location.hash = h; };
  B.render = function () {
    B.callaVoz();
    var h = location.hash || '#/';
    var main = document.getElementById('main');
    for (var i = 0; i < RUTAS.length; i++) {
      var m = h.match(RUTAS[i][0]);
      if (m) {
        var out = RUTAS[i][1](m, main);
        if (typeof out === 'string') main.innerHTML = out;
        if (h !== '#/' && !/^#\/(imprimir|informe)/.test(h)) { st.last = h; B.guarda(); }
        B.pintaCabecera(); B.pintaBarra();
        if (!B._noScroll) window.scrollTo(0, 0);
        B._noScroll = false;
        var t = main.querySelector('h1'); if (t) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
        if (B.trasRender) { var f = B.trasRender; B.trasRender = null; f(main); }
        return;
      }
    }
    main.innerHTML = '<div class="wrap page"><h1>No encontramos esta página</h1><p><a href="#/">Vuelve al inicio del recurso</a>.</p></div>';
  };
  /* Volver a pintar una zona sin mover el scroll ni el foco */
  /* Desplaza la vista hasta un elemento, sin animación, dejando sitio a la barra fija */
  B.irA = function (el, off) { if (!el) return; var y = el.getBoundingClientRect().top + window.scrollY - (off === undefined ? 96 : off); window.scrollTo({ top: Math.max(0, y), behavior: 'auto' }); };
  B.repinta = function (el, html) { var y = window.scrollY; el.innerHTML = html; window.scrollTo(0, y); };

  /* ---------- cabecera, barra y pie ---------- */
  B.migas = [];
  B.pintaCabecera = function () {
    var top = document.getElementById('top');
    top.innerHTML = '<div class="wrap"><a class="brand" href="' + B.CAMPUS + '"><img src="../../../img/logo.svg" alt="" width="30" height="30"><b>Campus FOL FP</b><span class="sr"> (volver al campus)</span></a>' +
      '<span class="where"><a href="' + B.CAMPUS + '#/m/ipe2">IPE II</a> › <a href="' + B.UD + '">UD 1 · La búsqueda de empleo</a></span>' +
      '<span class="tools">' +
      '<button class="iconbtn" type="button" data-pref="grande" aria-pressed="' + (!!st.pref.grande) + '" title="Texto más grande">' + B.ic('text', 18) + '<span class="sr">Texto más grande</span></button>' +
      '<button class="iconbtn" type="button" data-pref="quieto" aria-pressed="' + (!!st.pref.quieto) + '" title="Quitar animaciones">' + B.ic('motion', 18) + '<span class="sr">Quitar animaciones</span></button>' +
      (B.hayVoz ? '<button class="iconbtn" type="button" data-pref="voz" aria-pressed="' + (!!st.pref.voz) + '" title="Lectura en voz alta en el simulador y las cápsulas">' + B.ic('vol', 18) + '<span class="sr">Lectura en voz alta</span></button>' : '') +
      '</span></div>';
  };
  B.pintaBarra = function () {
    var bar = document.getElementById('bar');
    var tot = B.avanceTotal(), pz = B.piezasHechas();
    var mig = '<a href="#/">Búsqueda activa de empleo</a>' + B.migas.map(function (m) { return ' › ' + (m.h ? '<a href="' + m.h + '">' + B.esc(m.t) + '</a>' : '<b>' + B.esc(m.t) + '</b>'); }).join('');
    bar.innerHTML = '<div class="wrap"><nav class="crumbs" aria-label="Estás en">' + mig + '</nav>' +
      '<span class="prog">' + B.medidor(tot / 10) + '<span>' + (Math.round(tot * 10) / 10).toString().replace('.', ',') + ' de 10 módulos</span></span>' +
      '<a class="btn ghost sm" href="#/modulos">Módulos</a><a class="btn dark sm" href="#/dossier">Mi dossier · ' + pz + ' de 8</a></div>';
  };
  B.pintaPie = function () {
    document.getElementById('foot').innerHTML = '<div class="wrap"><div><b>Campus FOL FP</b><br>Autora y responsable del diseño pedagógico: Carmen Gálvez Extremera.<br>Desarrollo técnico y elaboración de contenidos con asistencia de inteligencia artificial.</div>' +
      '<nav aria-label="Información del recurso"><a href="#/fuentes">Fuentes y créditos</a><a href="#/privacidad">Tus datos</a><a href="#/docente">Guía para el profesorado</a><a href="' + B.UD + '">Volver a la UD 1</a></nav>' + B.avisoAutoria() + '</div>';
  };
  /* Aviso de autoría de Campus FOL FP: el texto está en contenido/autoria.js del campus (lo escribe herramientas/copiar_recursos.py). */
  B.avisoAutoria = function () {
    var A = (window.CAMPUS && window.CAMPUS.autoria) || {}, av = A.aviso || [];
    if (!av.length) return '';
    return '<div class="legal">' + av.map(function (l, i) { return '<p' + (i === 0 ? ' class="b"' : '') + '>' + B.esc(l) + '</p>'; }).join('') +
      '<a href="../../../index.html#/autoria">Autoría, propiedad intelectual y condiciones de uso →</a></div>';
  };

  document.addEventListener('click', function (e) {
    var p = e.target.closest('[data-pref]');
    if (p) {
      var k = p.getAttribute('data-pref');
      st.pref[k] = !st.pref[k]; B.guarda(); aplicaPref();
      p.setAttribute('aria-pressed', String(!!st.pref[k]));
      B.toast({ grande: st.pref.grande ? 'Texto grande activado' : 'Texto normal', quieto: st.pref.quieto ? 'Animaciones desactivadas' : 'Animaciones activadas', voz: st.pref.voz ? 'Lectura en voz alta activada' : 'Lectura en voz alta desactivada' }[k]);
      if (k === 'voz' && !st.pref.voz) B.callaVoz();
    }
  });
  window.addEventListener('hashchange', B.render);
  document.addEventListener('DOMContentLoaded', function () { B.pintaPie(); B.render(); });
})();
