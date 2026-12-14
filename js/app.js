/* Campus FOL FP · código de la web (no hace falta tocarlo para añadir recursos: ver GUIA_ACTUALIZACION.md)
   Lee los datos de window.CAMPUS (carpeta contenido/) y pinta la portada, los módulos, las unidades,
   el buscador, el progreso (solo en este navegador), las autoevaluaciones y los juegos «Decide». */
(function () {
  'use strict';
  var C = window.CAMPUS || { modulos: [], prog: {}, recursos: {}, claude: {} };
  var main = document.getElementById('main');

  /* ---------- utilidades ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  var ICONS = {
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M20 20l-4-4', arrow: 'M5 12h14 M13 6l6 6-6 6', arrowl: 'M19 12H5 M11 6l-6 6 6 6',
    chev: 'M9 6l6 6-6 6', lock: 'M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3', home: 'M4 11l8-7 8 7 M6 9.5V20h12V9.5',
    spark: 'M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z',
    flag: 'M5 21V4 M5 4h12l-2.5 4L17 12H5', book: 'M3 5.5c2.5-1 5.5-1 9 1 3.5-2 6.5-2 9-1V19c-2.5-1-5.5-1-9 1-3.5-2-6.5-2-9-1z M12 6.5V20',
    pencil: 'M4 20l1-4L16 5l3 3L8 19z M14 7l3 3',
    game: 'M7 8h10a4 4 0 0 1 4 4v2a2.5 2.5 0 0 1-4.5 1.5L15 14H9l-1.5 1.5A2.5 2.5 0 0 1 3 14v-2a4 4 0 0 1 4-4z M8 10.5v3 M6.5 12h3 M15.5 11.5h.01 M17.5 13h.01',
    check: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M8 12.5l2.7 2.7L16 10', screen: 'M3 4h18v12H3z M12 16v4 M8 20h8',
    video: 'M3 5h18v14H3z M10 9l5 3-5 3z', audio: 'M4 15v-3a8 8 0 0 1 16 0v3 M4 15h3v5H4z M17 15h3v5h-3z',
    comic: 'M4 5h16v11H10l-4 4v-4H4z M8 9.5h8 M8 12.5h5', ext: 'M14 4h6v6 M20 4l-9 9 M18 14v6H4V6h6',
    task: 'M8 4h8v3H8z M6 5.5H5v15h14v-15h-1 M8.5 13l2 2 4-4', print: 'M7 9V3h10v6 M5 9h14v8H5z M7 14h10v7H7z',
    doc: 'M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 15h6 M9 18h4', image: 'M3 5h18v14H3z M3 16l5-5 4 4 3-3 6 6 M15.5 9.5h.01',
    info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 11v5 M12 8h.01', download: 'M12 4v11 M7 10l5 5 5-5 M5 20h14',
    shield: 'M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z M9 12l2 2 4-4', warn: 'M12 3.5L21.5 20h-19z M12 10v4 M12 17h.01',
    aid: 'M4 7h16v13H4z M9 7V4.5h6V7 M12 10.5v6 M9 13.5h6', scales: 'M12 4v16 M8 20h8 M5 7h14 M5 7l-3 6a3 3 0 0 0 6 0z M19 7l-3 6a3 3 0 0 0 6 0z',
    contract: 'M6 3h8l4 4v14H6z M14 3v4h4 M9 11h6 M9 14h6 M9 18c1-1.5 2-1.5 2.5 0s1.5 1.5 3-.5',
    euro: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M15.5 8.6a4.3 4.3 0 1 0 0 6.8 M7.5 10.8h6 M7.5 13.2h6',
    brief: 'M3 8h18v11H3z M8 8V5h8v3 M3 13h18', compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M15.5 8.5l-2 5-5 2 2-5z',
    bulb: 'M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z',
    users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c.8-3.5 3.3-5.5 6.5-5.5s5.7 2 6.5 5.5 M16 4.5a3.5 3.5 0 0 1 0 6.5 M18 14.8c1.8.7 3 2.5 3.5 5.2',
    target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
    rocket: 'M12 15l-3-3c1.5-4.5 4.5-8 10-9-1 5.5-4.5 8.5-9 10z M9 12l-3.5.5L4 15l3.5.5 M12 15l-.5 3.5L9 20l-.5-3.5 M14.5 8.5h.01',
    megaphone: 'M3 10v4h3l7 4V6L6 10H3z M16 9a4 4 0 0 1 0 6 M18.5 6.5a7.5 7.5 0 0 1 0 11',
    chart: 'M4 20V4 M4 20h16 M8 16v-4 M12 16V8 M16 16v-6', leaf: 'M5 19c0-8 5-14 15-15-1 10-7 15-15 15z M5 19l7-7',
    recycle: 'M7 7l2.5-4h5L17 7 M17 7l-3 .5 M17 7l.5-3 M20 14l-2.5 4.5H13 M13 18.5l2-2.3 M13 18.5l2 2.2 M4 14l2.5 4.5 M4 14l1.5-3.5L9 10',
    globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z',
    factory: 'M3 20V10l5 3V10l5 3V6h4l1 14z M3 20h18 M7 17h2 M12 17h2',
    car: 'M5 16h14 M4 16v-3l2-5h12l2 5v3 M6 16v2 M18 16v2 M7.5 13h.01 M16.5 13h.01',
    truck: 'M2 7h11v9H2z M13 10h4l3 3v3h-7z M6 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z M17 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
    gauge: 'M4 16a8 8 0 1 1 16 0 M12 16l4-5 M6.5 16h11', road: 'M8 3L5 21 M16 3l3 18 M12 4v3 M12 10v3 M12 16v3',
    clip: 'M8 4h8v3H8z M6 5.5H5v15h14v-15h-1 M8.5 11h7 M8.5 14.5h7 M8.5 18h4', building: 'M4 21V8l8-5 8 5v13 M9 21v-6h6v6 M4 21h16',
    heart: 'M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.7-7 10-7 10z', coin: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v10 M9.5 9.5h4a1.8 1.8 0 0 1 0 3.5h-3a1.8 1.8 0 0 0 0 3.5h4',
    trash: 'M4 7h16 M9 7V4h6v3 M6 7l1 13h10l1-13',
    copy: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M14.7 9.5a3.6 3.6 0 1 0 0 5'
  };
  function ic(n, size, sw) {
    return '<svg width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.8) +
      '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="' + (ICONS[n] || ICONS.info) + '"/></svg>';
  }
  var CLAUDE = '<span class="claude">' + ic('spark', 14, 2) + 'Creado por Claude</span>';
  var AP = [
    { id: 'presentacion', t: 'Presentación', ic: 'flag', d: 'De qué trata la unidad y qué vas a aprender.', col: '#FFD66B' },
    { id: 'aprende', t: 'Aprende', ic: 'book', d: 'Contenidos, esquemas, vídeos y presentaciones.', col: '#A9C5F5' },
    { id: 'practica', t: 'Practica', ic: 'pencil', d: 'Actividades y casos para aplicar lo aprendido.', col: '#F5B39A' },
    { id: 'juega', t: 'Juega', ic: 'game', d: 'Juegos de decisiones en escenarios reales.', col: '#9AD9B4' },
    { id: 'comprueba', t: 'Comprueba', ic: 'check', d: 'Una autoevaluación para ver qué dominas.', col: '#E7B0C6' }
  ];
  var TIPOS = {
    presentacion: { ic: 'screen', nom: 'Presentación', acc: 'Ver' }, canva: { ic: 'screen', nom: 'Presentación', acc: 'Ver' },
    comic: { ic: 'comic', nom: 'Cómic', acc: 'Ver' }, apuntes: { ic: 'doc', nom: 'Apuntes', acc: 'Abrir' },
    video: { ic: 'video', nom: 'Vídeo', acc: 'Ver', media: 'video' }, audio: { ic: 'audio', nom: 'Audio', acc: 'Escuchar', media: 'audio' },
    infografia: { ic: 'image', nom: 'Infografía', acc: 'Ver' }, actividad: { ic: 'task', nom: 'Actividad', acc: 'Abrir' },
    casos: { ic: 'clip', nom: 'Casos prácticos', acc: 'Abrir' }, enlace: { ic: 'ext', nom: 'Actividad interactiva', acc: 'Abrir' },
    juego: { ic: 'game', nom: 'Juego', acc: 'Jugar' }, imprimible: { ic: 'print', nom: 'Para imprimir', acc: 'Descargar' }
  };

  /* ---------- datos ---------- */
  function mod(id) { for (var i = 0; i < C.modulos.length; i++) if (C.modulos[i].id === id) return C.modulos[i]; return null; }
  function prog(id) { return (C.prog && C.prog[id]) || { ra: [], unidades: [] }; }
  function uds(id) { return prog(id).unidades || []; }
  function ud(id, n) { var L = uds(id); for (var i = 0; i < L.length; i++) if (L[i].n === n) return L[i]; return null; }
  function cl(id, n) { return ((C.claude && C.claude[id]) || {})[n] || {}; }
  function inUd(r, n) { return Array.isArray(r.ud) ? r.ud.indexOf(n) >= 0 : r.ud === n; }
  function recs(id, n, ap) {
    return ((C.recursos && C.recursos[id]) || []).filter(function (r) { return !r.oculto && inUd(r, n) && (!ap || r.apartado === ap); });
  }
  function modVars(m) { return '--c:' + m.color + ';--t:' + m.suave + ';--ink:' + m.texto + ';--mc:' + m.color; }
  function udLabel(u) { return 'UD ' + u.n + ' · ' + u.titulo; }
  function raList(u) { return Array.isArray(u.ra) ? u.ra : [u.ra]; }
  function link(r) { return r.enlace || r.archivo || '#'; }

  /* ---------- autoría y licencia ----------
     Textos en contenido/autoria.js; tipo de autoría y licencia de cada recurso en su campo «autoria»
     (los escribe herramientas/copiar_recursos.py a partir de recursos_def.py). */
  var AU = C.autoria || { autora: 'Carmen Gálvez Extremera', aviso: [], tipos: {}, licencias: {} };
  var WEB_URL = 'https://cgalext367-hub.github.io/campus-fol-fp/';
  function ficha(a) {
    a = a || {};
    var aut = AU.tipos[a.aut] ? a.aut : 'P', t = AU.tipos[aut] || {}, lic = AU.licencias[a.lic] ? a.lic : (t.lic || 'consultar');
    return { aut: aut, tipo: t.nombre || 'Pendiente de clasificar', corto: t.corto || 'Pendiente de clasificar', resp: a.resp || t.resp || '',
      herr: a.herr || '', ia: a.ia || t.ia || '', lic: lic, L: AU.licencias[lic] || { nombre: 'Consultar condiciones', largo: 'Consulta las condiciones de uso' },
      motivo: lic !== 'consultar' ? '' : (a.motivo || t.motivo || ''), terceros: a.terceros || '' };
  }
  function ccIcons() { return '<span class="ccic"><img src="img/licencias/cc.svg" alt="" width="16" height="16"><img src="img/licencias/by.svg" alt="" width="16" height="16"></span>'; }
  function licTag(f) { return '<span class="lic' + (f.lic === 'cc-by' ? ' cc' : '') + '">' + (f.lic === 'cc-by' ? ccIcons() : '') + esc(f.L.nombre) + '</span>'; }
  function licLink(f) {
    return f.L.url ? '<a href="' + esc(f.L.url) + '" target="_blank" rel="noopener license">' + esc(f.L.largo) + '<span class="sr"> (se abre en otra pestaña)</span></a>' : esc(f.L.largo);
  }
  function cita(titulo, url) {
    return '«' + esc(titulo) + '», de ' + esc(AU.autora) + '. Campus FOL FP, ' + esc(url) + '. Licencia CC BY 4.0: ' + esc((AU.licencias['cc-by'] || {}).url || '') + '.';
  }
  function pagina(m, r) {
    var n = Array.isArray(r.ud) ? r.ud[0] : r.ud;
    return WEB_URL + (n ? '#/m/' + m.id + '/' + n + '/' + (r.apartado || 'aprende') : '#/m/' + m.id);
  }
  function credHTML(titulo, a, url, solo) {
    var f = ficha(a);
    var lic = licLink(f) + (f.lic === 'cc-by' && f.L.alcance ? '<small>' + esc(f.L.alcance) + '</small>' : '') + (f.motivo ? '<small>' + esc(f.motivo) + '</small>' : '');
    var rows = [['Recurso', esc(titulo)], ['Tipo de autoría', esc(f.tipo)], ['Autora o responsable', esc(f.resp)]]
      .concat(f.herr ? [['Herramientas', esc(f.herr)]] : []).concat([['Asistencia de IA', esc(f.ia)], ['Licencia', lic]])
      .concat(f.terceros ? [['Observaciones', esc(f.terceros)]] : []);
    return '<details class="cred' + (solo ? ' solo' : '') + '"><summary>' + ic('copy', 16) + '<span class="who">Autoría: <b>' + esc(f.corto) + '</b></span>' + licTag(f) +
      '<span class="chev">' + ic('chev', 16) + '</span></summary><div class="in"><dl>' + rows.map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>'; }).join('') + '</dl>' +
      (f.lic === 'cc-by' && url ? '<p class="cite"><b>Cómo citarlo:</b> ' + cita(titulo, url) + '</p>' : '') +
      '<a class="more" href="#/autoria">Condiciones de uso de Campus FOL FP' + ic('arrow', 14) + '</a></div></details>';
  }
  function credRec(r, m) { return credHTML(r.titulo, r.autoria, pagina(m, r)); }
  var CL_AUT = { aut: 'C', herr: 'Claude (Anthropic)', resp: 'Carmen Gálvez Extremera: encargo, criterios y revisión', ia: 'Sí: generado con Claude a partir de la programación del módulo' };
  function credClaude(t) { return credHTML(t, CL_AUT, null, true); }
  function isExt(href) { return /^https?:/.test(href); }

  /* ---------- progreso (solo en este navegador) ---------- */
  var KEY = 'campusfp.progreso.v1';
  var P = (function () { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  P.u = P.u || {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { } }
  function pk(m, n) { return m + '-' + n; }
  function pget(m, n) { return P.u[pk(m, n)] || {}; }
  function mark(m, n, ap) { var k = pk(m, n); P.u[k] = P.u[k] || {}; if (!P.u[k][ap]) { P.u[k][ap] = 1; } P.last = { m: m, n: n, ap: ap }; save(); }
  function doneCount(m, n) { var g = pget(m, n); return AP.filter(function (a) { return g[a.id]; }).length; }
  function setQuiz(m, n, s, t) { var k = pk(m, n); P.u[k] = P.u[k] || {}; var b = P.u[k].mejor || 0; P.u[k].mejor = Math.max(b, s); P.u[k].total = t; P.u[k].comprueba = 1; save(); }
  function resetProgress() { P = { u: {} }; try { localStorage.removeItem(KEY); } catch (e) { } }

  /* ---------- piezas ---------- */
  function header(active) {
    var nav = C.modulos.map(function (m) {
      return '<a href="#/m/' + m.id + '" style="--mc:' + m.color + '"' + (m.id === active ? ' aria-current="page"' : '') + '><span class="dot"></span>' + esc(m.nombre) + '</a>';
    }).join('');
    /* Sexta pestaña: Técnicas de estudio (js/tecnicas/) */
    if (window.TE) nav += '<a href="#/tecnicas" style="--mc:' + TE.color + '"' + (active === 'tecnicas' ? ' aria-current="page"' : '') + '><span class="dot"></span>TÉCNICAS DE ESTUDIO</a>';
    return '<div class="wrap"><a class="brand" href="#/" aria-label="Campus FOL FP, ir al inicio"><img src="img/logo.svg" alt=""><b>Campus FOL FP</b></a>' +
      '<nav class="nav" aria-label="Módulos">' + nav + '</nav>' +
      '<a class="btn-search" href="#/buscar">' + ic('search', 18) + 'Buscar</a></div>';
  }
  function footer() {
    return '<div class="wrap"><div class="col"><span class="brand inv"><img src="img/logo.svg" alt="" width="30" height="30"><b>Campus FOL FP</b></span>' +
      '<p>Materiales de clase de Formación Profesional, organizados por módulo y unidad.</p></div>' +
      '<div class="col">' + CLAUDE + '<p>Esta marca señala las actividades nuevas preparadas con Claude, una inteligencia artificial, a partir de la programación de cada módulo.</p>' +
      '<p class="row">' + ic('lock', 18) + '<span>Sin cuentas ni datos personales: tu progreso se guarda solo en este dispositivo.</span></p></div>' +
      '<nav aria-label="Información del campus"><a href="#/ayuda">Cómo usar el campus</a><a href="#/accesibilidad">Accesibilidad</a><a href="#/autoria">Autoría y condiciones de uso</a>' +
      '<button type="button" data-act="reset">Borrar mi progreso</button></nav></div>' + avisoAutoria();
  }
  function avisoAutoria() {
    var av = AU.aviso || [];
    if (!av.length) return '';
    return '<div class="wrap legal"><span class="mk">' + ic('copy', 22) + '</span><div class="tx">' +
      av.map(function (l, i) { return '<p class="l' + (i === 0 ? ' b' : (i > 3 ? ' s' : '')) + '">' + esc(l) + '</p>'; }).join('') +
      '<a class="go" href="#/autoria">Autoría, propiedad intelectual y condiciones de uso' + ic('arrow', 16) + '</a></div></div>';
  }
  function crumbs(items) {
    var h = '<nav class="crumbs" aria-label="Estás en"><a href="#/">' + ic('home', 16) + 'Inicio</a>';
    items.forEach(function (it, i) {
      h += '<span aria-hidden="true" style="display:inline-flex">' + ic('chev', 16) + '</span>';
      h += (i === items.length - 1 || !it.href) ? '<span aria-current="page"><b>' + esc(it.t) + '</b></span>' : '<a href="' + it.href + '">' + esc(it.t) + '</a>';
    });
    return h + '</nav>';
  }
  function segs(m, n) {
    var g = pget(m, n);
    return '<div class="segs" aria-hidden="true">' + AP.map(function (a) { return '<span' + (g[a.id] ? ' class="on"' : '') + '></span>'; }).join('') + '</div>';
  }
  function resCard(r, m) {
    var T = TIPOS[r.tipo] || TIPOS.actividad, href = link(r), id = 'r' + Math.random().toString(36).slice(2, 8);
    var meta = [r.detalle].concat(r.ce ? ['CE ' + r.ce] : []).filter(Boolean).join(' · ');
    var badge = r.claude ? CLAUDE : '';
    var inner = '<span class="ico">' + ic(T.ic, 24) + '</span><span class="tx"><b>' + esc(r.titulo) + '</b><span>' + esc(meta || T.nom) + '</span>' + badge + '</span>';
    if (r.archivos) {
      var L = r.archivos.map(function (a) { return '<a class="btn ghost sm" href="' + esc(a.archivo) + '" download>' + ic('download', 16) + esc(a.t) + '</a>'; }).join('');
      return '<div class="card res-wrap"><div class="res">' + inner + '</div><div class="player" style="display:flex;flex-wrap:wrap;gap:8px">' + L + '</div>' + credRec(r, m) + '</div>';
    }
    if (T.media) {
      return '<div class="card res-wrap"><button type="button" class="res" data-act="media" data-target="' + id + '" aria-expanded="false">' + inner +
        '<span class="act">' + esc(r.accion || T.acc) + ic('arrow', 16) + '</span></button><div class="player" id="' + id + '" hidden data-kind="' + T.media + '" data-src="' + esc(href) + '"></div>' + credRec(r, m) + '</div>';
    }
    var ext = isExt(href) || /\.(pdf|html?|png|jpe?g|docx?|zip)$/i.test(href);
    return '<div class="card res-wrap lift"><a class="res" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + inner +
      '<span class="act">' + esc(r.accion || T.acc) + ic(ext ? 'ext' : 'arrow', 16) + (ext ? '<span class="sr"> (se abre en otra pestaña)</span>' : '') + '</span></a>' + credRec(r, m) + '</div>';
  }

  /* ---------- portada ---------- */
  function home() {
    var steps = AP.map(function (a, i) {
      return '<div class="step"><b><i style="background:' + a.col + '">' + ic(a.ic, 20) + '</i>' + (i + 1) + ' · ' + a.t + '</b>' + a.d + '</div>';
    }).join('');
    var cards = C.modulos.map(function (m) {
      return '<a class="card mcard lift" href="#/m/' + m.id + '" style="' + modVars(m) + '"><div class="pic"><img src="img/edificios/' + m.id + '.svg" alt="" width="380" height="345"></div><div class="band"></div>' +
        '<div class="body"><span class="name">' + esc(m.nombre) + '</span><span class="full">' + esc(m.completo) + '</span><span class="th">' + esc(m.temas) + '</span>' +
        '<span class="foot"><span class="muted">' + uds(m.id).length + ' unidades</span><span>Entrar' + ic('arrow', 16) + '</span></span></div></a>';
    }).join('');
    var quick = [['game', 'Juegos', 'Los juegos de todos los módulos, cada uno con su unidad.', '#/juegos'],
      ['screen', 'Presentaciones', 'Las presentaciones y cómics de cada unidad, para repasar.', '#/presentaciones'],
      ['check', 'Autoevaluaciones', 'Comprueba lo que sabes al terminar cada unidad.', '#/autoevaluaciones'],
      ['video', 'Vídeos y audios', 'Explicaciones para ver o escuchar cuando quieras.', '#/videos']].map(function (q) {
        return '<a class="card qa lift" href="' + q[3] + '"><span class="ico dark">' + ic(q[0], 24) + '</span><span><b>' + q[1] + '</b><span>' + q[2] + '</span></span></a>';
      }).join('');
    var tries = ['contrato', 'tacógrafo', 'economía circular', 'marketing', 'prevención'].map(function (t) { return '<button type="button" data-act="try" data-q="' + t + '">' + t + '</button>'; }).join('');
    return '<div class="wrap hero"><div class="hero-txt"><span class="pill">Formación Profesional · ' + C.modulos.length + ' módulos</span>' +
      '<h1 tabindex="-1">Aprende, practica y juega en cada unidad</h1>' +
      '<p class="lead">Cada módulo es un edificio del campus. Entra en el tuyo, elige la unidad y encontrarás la presentación, los contenidos, actividades, juegos y una autoevaluación.</p>' +
      '<div class="search" role="search"><label for="q-home">Busca un tema, una unidad o un juego</label><div class="search-box">' + ic('search', 20) +
      '<input id="q-home" type="search" autocomplete="off" placeholder="Por ejemplo: contrato, tacógrafo, marketing…" aria-describedby="q-home-res" aria-controls="q-home-res"></div>' +
      '<div id="q-home-res" aria-live="polite"></div><div class="tries"><span>Prueba con:</span>' + tries + '</div></div></div>' +
      '<div class="hero-img"><img src="img/campus.svg" alt="Campus FOL FP: cinco edificios, uno por módulo, con estudiantes que caminan entre ellos" width="960" height="700"></div></div>' +
      '<section class="wrap sec" aria-labelledby="h-pasos" style="padding-top:12px"><div class="steps"><div class="steps-h"><h2 id="h-pasos">Así es cada unidad</h2><p>Cinco apartados, siempre en el mismo orden.</p></div>' + steps + '</div></section>' +
      '<section class="wrap sec" id="modulos" aria-labelledby="h-mod"><div class="sec-h"><div><h2 id="h-mod" style="font-size:32px">Elige tu módulo</h2><p>Cada edificio tiene su color, y lo verás en todas sus unidades.</p></div></div><div class="mods">' + cards + '</div></section>' +
      '<section class="wrap sec" aria-labelledby="h-acc"><h2 id="h-acc">Accesos rápidos</h2><div class="grid" style="--min:240px">' + quick + '</div></section>' +
      continueCard();
  }
  function continueCard() {
    var L = P.last; if (!L || !mod(L.m) || !ud(L.m, L.n)) return '';
    var m = mod(L.m), u = ud(L.m, L.n), d = doneCount(L.m, L.n);
    var lbl = AP.map(function (a) { return '<span>' + a.t + '</span>'; }).join('');
    return '<section class="wrap sec" aria-labelledby="h-sigue" style="' + modVars(m) + '"><div class="card cont"><div class="pic"><img src="img/unidades/' + m.id + '-' + u.n + '.svg" alt="" width="470" height="365"></div>' +
      '<div class="mid"><h2 id="h-sigue" class="eyebrow">Continúa donde lo dejaste</h2><span class="chip" style="align-self:flex-start">' + esc(m.nombre) + ' · UD ' + u.n + '</span>' +
      '<p class="ttl">' + esc(u.titulo) + '</p>' + segs(m.id, u.n) + '<div class="seg-lbl" aria-hidden="true">' + lbl + '</div><span class="muted" style="font-size:14px">' + d + ' de 5 apartados completados</span></div>' +
      '<a class="btn" href="#/m/' + m.id + '/' + u.n + '/' + (L.ap || 'presentacion') + '">Seguir con la unidad' + ic('arrow', 18) + '</a>' +
      '<p class="note">' + ic('lock', 18) + 'Tu progreso se guarda solo en este navegador: sin cuentas y sin datos personales. Puedes borrarlo desde el pie de página.</p></div></section>';
  }

  /* ---------- buscador ---------- */
  var INDEX = null;
  function buildIndex() {
    INDEX = [];
    C.modulos.forEach(function (m) {
      INDEX.push({ m: m, t: m.nombre + ' · ' + m.completo, k: 'Módulo', h: '#/m/' + m.id, s: norm(m.nombre + ' ' + m.completo + ' ' + m.temas) });
      uds(m.id).forEach(function (u) {
        var c = cl(m.id, u.n);
        INDEX.push({ m: m, t: udLabel(u), k: 'Unidad', h: '#/m/' + m.id + '/' + u.n, s: norm(m.nombre + ' ' + udLabel(u) + ' ' + (u.contenidos || []).join(' ') + ' ' + (c.ideas || []).map(function (i) { return i.t; }).join(' ')) });
        if (c.juego) INDEX.push({ m: m, t: 'Decide: ' + c.juego.titulo + ' · UD ' + u.n, k: 'Juego', h: '#/m/' + m.id + '/' + u.n + '/juega', s: norm(m.nombre + ' juego decide ' + c.juego.titulo + ' ' + u.titulo) });
      });
      ((C.recursos && C.recursos[m.id]) || []).forEach(function (r) {
        if (r.oculto) return;
        var n = Array.isArray(r.ud) ? r.ud[0] : r.ud, T = TIPOS[r.tipo] || TIPOS.actividad;
        var h = n ? '#/m/' + m.id + '/' + n + '/' + (r.apartado || 'aprende') : '#/m/' + m.id;
        INDEX.push({ m: m, t: r.titulo + (n ? ' · UD ' + (Array.isArray(r.ud) ? r.ud.join(' y ') : n) : ''), k: T.nom, h: h, s: norm(m.nombre + ' ' + r.titulo + ' ' + (r.detalle || '') + ' ' + T.nom) });
      });
    });
    if (window.TE) TE.indice().forEach(function (e) { INDEX.push({ m: TE.modulo, t: e.t, k: e.k, h: e.h, s: norm(e.s) }); });
  }
  function search(q, max) {
    if (!INDEX) buildIndex();
    var w = norm(q).split(/\s+/).filter(Boolean); if (!w.length) return [];
    var R = INDEX.filter(function (e) { return w.every(function (x) { return e.s.indexOf(x) >= 0; }); });
    var rank = { 'Unidad': 0, 'Juego': 1, 'Módulo': 2 };
    R.sort(function (a, b) { return (rank[a.k] == null ? 3 : rank[a.k]) - (rank[b.k] == null ? 3 : rank[b.k]); });
    return max ? R.slice(0, max) : R;
  }
  function resultsHTML(q, max) {
    var all = search(q), R = max ? all.slice(0, max) : all;
    if (!norm(q).trim()) return '';
    if (!R.length) return '<div class="results"><p class="empty">No hay resultados para «' + esc(q) + '». Prueba con otra palabra.</p></div>';
    var h = R.map(function (e) {
      return '<a href="' + e.h + '" style="' + modVars(e.m) + '"><span class="chip">' + esc(e.m.nombre) + '</span><span class="lbl">' + esc(e.t) + '</span><span class="kind">' + esc(e.k) + '</span></a>';
    }).join('');
    if (max && all.length > max) h += '<a href="#/buscar/' + encodeURIComponent(q) + '"><span class="lbl"><b>Ver los ' + all.length + ' resultados</b></span>' + ic('arrow', 16) + '</a>';
    return '<div class="results">' + h + '</div>';
  }
  function searchPage(q) {
    q = q || '';
    return '<div class="wrap page-h"><h1 tabindex="-1">Buscar en el campus</h1><p>Unidades, presentaciones, actividades y juegos de los cinco módulos.</p></div>' +
      '<div class="wrap sec" style="padding-top:12px"><div class="search" role="search" style="max-width:720px"><label for="q-page">¿Qué buscas?</label><div class="search-box">' + ic('search', 20) +
      '<input id="q-page" type="search" autocomplete="off" value="' + esc(q) + '" placeholder="Escribe una palabra" aria-controls="q-page-res"></div></div>' +
      '<div id="q-page-res" aria-live="polite">' + resultsHTML(q) + '</div></div>';
  }

  /* ---------- módulo ---------- */
  function moduleRA(m) {
    var P0 = prog(m.id), order = [];
    uds(m.id).forEach(function (u) { raList(u).forEach(function (r) { if (order.indexOf(r) < 0) order.push(r); }); });
    return order.map(function (rid) {
      var ra = (P0.ra || []).filter(function (x) { return x.id === rid; })[0] || { id: rid, corto: rid };
      return { id: rid, corto: ra.corto || rid, uds: uds(m.id).filter(function (u) { return raList(u).indexOf(rid) >= 0; }).map(function (u) { return u.n; }) };
    });
  }
  function udTags(m, u) {
    var R = recs(m.id, u.n), c = cl(m.id, u.n), t = {};
    R.forEach(function (r) { var T = TIPOS[r.tipo] || TIPOS.actividad; t[T.nom] = (t[T.nom] || 0) + 1; });
    var h = Object.keys(t).slice(0, 5).map(function (k) {
      var T = Object.keys(TIPOS).map(function (x) { return TIPOS[x]; }).filter(function (x) { return x.nom === k; })[0];
      return '<span class="rtag">' + ic(T.ic, 14) + (t[k] > 1 ? t[k] + ' · ' : '') + esc(k) + '</span>';
    }).join('');
    var extra = [];
    if (c.juego) extra.push('<span class="rtag">' + ic('game', 14) + 'Decide</span>');
    if (c.autoeval) extra.push('<span class="rtag">' + ic('check', 14) + 'Autoevaluación</span>');
    return h + extra.join('');
  }
  function modulePage(id) {
    var m = mod(id); if (!m) return notFound();
    var L = uds(id), RA = moduleRA(m), ev = m.evaluacion === 'CT' ? 'capacidades terminales' : 'resultados de aprendizaje';
    var games = ((C.recursos && C.recursos[id]) || []).filter(function (r) { return r.tipo === 'juego' && !r.oculto; });
    var start = recs(id, 0).filter(function (r) { return r.tipo !== 'juego'; });
    var route = RA.map(function (r, i) {
      return '<button type="button" data-act="ra" data-ra="' + esc(r.id) + '" aria-pressed="false"><span style="display:flex;align-items:center;gap:10px"><span class="num">' + (i + 1) + '</span><span class="ra">' + esc(r.id) + '</span></span>' +
        '<span class="nm">' + esc(r.corto) + '</span><span class="uds">UD ' + r.uds.join(', ') + '</span></button>';
    }).join('');
    var cards = L.map(function (u) {
      var c = cl(id, u.n), d = doneCount(id, u.n);
      var dots = AP.map(function (a, i) { return '<span' + (i < d ? ' class="on"' : '') + '></span>'; }).join('');
      return '<a class="card udcard lift" href="#/m/' + id + '/' + u.n + '" data-ras="' + esc(raList(u).join('|')) + '"><span class="h"><span class="ico">' + ic(c.icono || 'book', 26) + '</span><span class="n">UD ' + u.n + '</span>' +
        '<span class="chip">' + esc(raList(u).join(' · ')) + '</span></span><span class="tt">' + esc(u.titulo) + '</span><span class="rs">' + udTags(m, u) + '</span>' +
        '<span class="f"><span class="dots" aria-hidden="true">' + dots + '</span>' + d + ' de 5 apartados' + ic('arrow', 18) + '</span></a>';
    }).join('');
    var gh = games.map(function (r) { return gameCard(m, r); }).join('');
    var light = m.heroClaro ? ' light' : '';
    return '<div style="' + modVars(m) + '"><section class="mhero' + light + '"><div class="wrap">' + crumbs([{ t: m.nombre }]) +
      '<div class="row"><div class="txt"><span class="eyebrow">' + esc(m.nombre + ' · ' + m.completo) + '</span><h1 tabindex="-1">' + esc(m.lema || m.completo) + '</h1>' +
      '<span class="tags"><span class="chip light">' + L.length + ' unidades</span><span class="chip light">' + (prog(id).ra || []).length + ' ' + ev + '</span>' + (games.length ? '<span class="chip light">' + games.length + ' juegos</span>' : '') + '</span>' +
      '<span class="tags" style="gap:10px;padding-top:4px">' + (start.length ? '<a class="btn ' + (m.heroClaro ? 'dark' : 'white') + '" href="#empezar">Empieza por aquí' + ic('arrow', 18) + '</a>' : '') +
      (games.length ? '<a class="btn ' + (m.heroClaro ? 'ghost' : 'outline-white') + '" href="#juegos">' + ic('game', 18) + 'Ver los juegos</a>' : '') + '</span></div>' +
      '<div class="pic"><img src="img/edificios/' + id + '.svg" alt="" width="380" height="345"></div></div></div></section>' +
      (start.length ? '<section class="wrap sec" id="empezar" aria-labelledby="h-emp"><h2 id="h-emp">Para empezar el módulo</h2><div class="grid" style="--min:320px">' + start.map(function (r) { return resCard(r, m); }).join('') + '</div></section>' : '') +
      '<section class="wrap sec" aria-labelledby="h-rec"><div class="sec-h"><div><h2 id="h-rec">Tu recorrido por el módulo</h2><p>' + RA.length + ' ' + ev + (m.evaluacion === 'CT' ? '. Pulsa una' : '. Pulsa uno') + ' para ver sus unidades.</p></div>' +
      '<button type="button" class="btn ghost sm" data-act="ra-all" hidden>Ver todas las unidades</button></div><div class="route">' + route + '</div></section>' +
      '<section class="wrap sec" id="unidades" aria-labelledby="h-uds"><h2 id="h-uds">Unidades</h2><div class="grid" style="--min:300px">' + cards + '</div></section>' +
      (gh ? '<section class="games-band" id="juegos" aria-labelledby="h-jue"><div class="wrap"><div><h2 id="h-jue" style="font-size:30px;font-weight:800">Juegos del módulo</h2><p class="muted" style="margin-top:6px">Decide, equivócate y vuelve a intentarlo. Además, cada unidad tiene su juego «Decide» en el apartado Juega.</p></div><div class="grid" style="--min:240px">' + gh + '</div></div></section>' : '') +
      '<section class="wrap sec" aria-labelledby="h-otros" style="padding-bottom:0"><h2 id="h-otros" style="font-size:22px">Otros módulos</h2><div class="others">' +
      C.modulos.filter(function (x) { return x.id !== id; }).map(function (x) { return '<a href="#/m/' + x.id + '" style="' + modVars(x) + '"><span class="dot"></span>' + esc(x.nombre) + '</a>'; }).join('') + '</div></section></div>';
  }
  function gameCard(m, r) {
    var n = Array.isArray(r.ud) ? r.ud : (r.ud ? [r.ud] : []), href = link(r);
    var tags = (n.length ? '<span class="chip solid">UD ' + n.join(' y ') + '</span>' : '') + '<span class="chip sand">' + (r.archivos ? 'Para imprimir' : 'En el navegador') + '</span>';
    var btn = r.archivos ? '<span class="tags" style="gap:8px">' + r.archivos.map(function (a) { return '<a class="btn ghost sm" href="' + esc(a.archivo) + '" download>' + ic('download', 16) + esc(a.t) + '</a>'; }).join('') + '</span>'
      : '<a class="btn dark" href="' + esc(href) + '" target="_blank" rel="noopener">' + ic('game', 18) + 'Jugar<span class="sr"> (se abre en otra pestaña)</span></a>';
    return '<article class="card gcard" style="' + modVars(m) + '"><div class="pic"><img src="' + esc(r.imagen || 'img/juegos/generico.svg') + '" alt="" width="360" height="290"></div><div class="body"><span class="tags">' + tags + '</span>' +
      '<h3>' + esc(r.titulo) + '</h3><p>' + esc(r.detalle || '') + '</p>' + btn + '</div>' + credRec(r, m) + '</article>';
  }

  /* ---------- unidad ---------- */
  var Q = null, D = null; // estado de la autoevaluación y del juego
  function unitPage(id, n, tab) {
    var m = mod(id), u = ud(id, n); if (!m || !u) return notFound();
    tab = AP.some(function (a) { return a.id === tab; }) ? tab : 'presentacion';
    var c = cl(id, n), L = uds(id), i = L.indexOf(u), prev = L[i - 1], next = L[i + 1];
    var side = L.map(function (x) {
      return '<a href="#/m/' + id + '/' + x.n + '"' + (x.n === n ? ' aria-current="page"' : '') + '><b>UD ' + x.n + '</b><span>' + esc(x.titulo) + '</span></a>';
    }).join('');
    var tabs = AP.map(function (a) {
      var on = a.id === tab, done = pget(id, n)[a.id];
      return '<button type="button" role="tab" id="tab-' + a.id + '" aria-controls="panel" aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '" data-act="tab" data-tab="' + a.id + '">' + ic(a.ic, 18) + a.t +
        (done ? '<span class="done" title="Hecho">' + ic('check', 16, 2.2) + '<span class="sr"> (hecho)</span></span>' : '') + '</button>';
    }).join('');
    var nav = '<nav class="unav" aria-label="Otras unidades">' +
      (prev ? '<a class="card lift" href="#/m/' + id + '/' + prev.n + '">' + ic('arrowl', 20) + '<span><small>Unidad anterior</small><b>' + esc(udLabel(prev)) + '</b></span></a>' : '') +
      (next ? '<a class="card lift next" href="#/m/' + id + '/' + next.n + '"><span><small>Unidad siguiente</small><b>' + esc(udLabel(next)) + '</b></span>' + ic('arrow', 20) + '</a>' : '') + '</nav>';
    return '<div style="' + modVars(m) + '"><section class="uhero"><div class="wrap">' + crumbs([{ t: m.nombre, href: '#/m/' + id }, { t: udLabel(u) }]) +
      '<div class="row"><div class="txt"><span class="tags"><span class="chip solid">' + esc(m.nombre) + ' · Unidad ' + n + '</span><span class="chip" style="background:#fff">' + esc(raList(u).join(' · ')) + '</span></span>' +
      '<h1 tabindex="-1">' + esc(u.titulo) + '</h1>' + (c.lema ? '<p class="lead">' + esc(c.lema) + '</p>' : '') +
      '<div class="prog">' + segs(id, n) + '<span id="u-prog"><b>' + doneCount(id, n) + ' de 5</b> apartados completados en este dispositivo</span></div></div>' +
      '<div class="pic"><img src="img/unidades/' + id + '-' + n + '.svg" alt="' + esc(c.alt || (C.alt && C.alt[id + '-' + n]) || '') + '" width="470" height="365"></div></div></div></section>' +
      '<div class="wrap ulayout"><nav class="card side" aria-label="Unidades de ' + esc(m.nombre) + '"><span class="h">' + esc(m.nombre) + ' · Unidades</span>' + side +
      '<a class="back" href="#/m/' + id + '">' + ic('arrowl', 16) + 'Volver a ' + esc(m.nombre) + '</a></nav>' +
      '<div class="panel"><div class="tabs" role="tablist" aria-label="Apartados de la unidad">' + tabs + '</div>' +
      '<div id="panel" class="tabpanel" role="tabpanel" aria-labelledby="tab-' + tab + '" tabindex="-1">' + panel(m, u, tab) + '</div>' + nav + '</div></div></div>';
  }
  function panel(m, u, tab) {
    if (tab === 'aprende') return pAprende(m, u);
    if (tab === 'practica') return pPractica(m, u);
    if (tab === 'juega') return pJuega(m, u);
    if (tab === 'comprueba') return pComprueba(m, u);
    return pPresentacion(m, u);
  }
  function empty(t) { return '<p class="empty-note">' + esc(t) + '</p>'; }
  function pPresentacion(m, u) {
    var c = cl(m.id, u.n), ev = m.evaluacion === 'CT' ? 'Criterios de evaluación' : 'Criterios de evaluación';
    var ras = raList(u).map(function (rid) {
      var ra = (prog(m.id).ra || []).filter(function (x) { return x.id === rid; })[0];
      return ra ? '<p class="ra-box"><b>' + esc(ra.id) + '.</b> ' + esc(ra.texto) + '</p>' : '';
    }).join('');
    var ce = (u.ce || []).map(function (x) { return '<li><span class="l">' + esc(x[0]) + '</span><span>' + esc(x[1]) + '</span></li>'; }).join('');
    var counts = AP.slice(1).map(function (a) {
      var txt = summary(m, u, a.id);
      return '<div class="card"><span>' + ic(a.ic, 22) + '</span><b>' + a.t + '</b><span>' + esc(txt) + '</span></div>';
    }).join('');
    var start = recs(m.id, u.n, 'presentacion').map(function (r) { return resCard(r, m); }).join('');
    return (c.situacion ? '<div class="situ"><div class="q"><span>Situación</span><p>' + esc(c.situacion) + '</p></div><div class="go"><span>' + esc(c.gancho || 'En esta unidad aprenderás a resolverlo.') + '</span>' +
      '<button type="button" class="btn" data-act="tab" data-tab="aprende">Empieza a aprender' + ic('arrow', 18) + '</button></div></div>' : '') +
      (start ? '<div class="grid" style="--min:300px">' + start + '</div>' : '') +
      '<section class="card box" aria-labelledby="h-ra"><h3 id="h-ra">Lo que vas a conseguir</h3>' + ras + (ce ? '<p class="muted" style="font-size:14px;font-weight:600">' + ev + ' de esta unidad</p><ul class="celist">' + ce + '</ul>' : '') + '</section>' +
      '<section aria-labelledby="h-hay" style="display:flex;flex-direction:column;gap:12px"><h3 id="h-hay" style="font-size:21px;font-weight:800">Qué encontrarás en la unidad</h3><div class="what">' + counts + '</div></section>';
  }
  function plural(n, s, p) { return n + ' ' + (n === 1 ? s : p); }
  function summary(m, u, ap) {
    var c = cl(m.id, u.n), R = recs(m.id, u.n, ap), parts = [];
    if (ap === 'aprende') { if (u.contenidos && u.contenidos.length) parts.push('mapa de la unidad'); if (c.ideas) parts.push(plural(c.ideas.length, 'idea clave', 'ideas clave')); if (R.length) parts.push(plural(R.length, 'recurso', 'recursos')); }
    if (ap === 'practica') { if (R.length) parts.push(plural(R.length, 'actividad', 'actividades')); if (c.caso) parts.push('un caso práctico'); if (u.actividades && u.actividades.length) parts.push('las actividades de clase'); }
    if (ap === 'juega') { if (R.length) parts.push(plural(R.length, 'juego', 'juegos')); if (c.juego) parts.push('el juego «Decide»'); }
    if (ap === 'comprueba') { if (c.autoeval) parts.push('autoevaluación de ' + c.autoeval.length + ' preguntas'); }
    if (!parts.length) return 'Próximamente';
    var s = parts.join(', '); return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function pAprende(m, u) {
    var c = cl(m.id, u.n), R = recs(m.id, u.n, 'aprende');
    var nodes = (u.contenidos || []).map(function (t, i) {
      var txt = t.replace(/^\s*\d+[.)]\s*/, '');
      return '<div class="node"><i>' + (i + 1) + '</i><span>' + esc(txt) + '</span></div>';
    }).join('');
    var map = nodes ? '<figure class="map"><figcaption><b>Mapa de la unidad</b><span class="from">Contenidos de la programación del módulo</span></figcaption><span class="core">' + esc(u.titulo) + '</span><div class="nodes">' + nodes + '</div></figure>' : '';
    var ideas = (c.ideas || []).map(function (x) { return '<div class="card idea"><b>' + esc(x.t) + '</b><p>' + esc(x.x) + '</p></div>'; }).join('');
    return map + (ideas ? '<div class="box-h"><h3 style="font-size:21px;font-weight:800">Ideas clave</h3>' + CLAUDE + '</div><div class="ideas">' + ideas + '</div>' + credClaude('Ideas clave · ' + udLabel(u)) : '') +
      (R.length ? '<h3>Para estudiar</h3><div class="grid" style="--min:300px">' + R.map(function (r) { return resCard(r, m); }).join('') + '</div>' : '') +
      (!map && !ideas && !R.length ? empty('Pronto habrá contenidos en este apartado.') : '');
  }
  function pPractica(m, u) {
    var c = cl(m.id, u.n), R = recs(m.id, u.n, 'practica'), h = '';
    if (R.length) h += '<h3>Actividades</h3><div class="grid" style="--min:300px">' + R.map(function (r) { return resCard(r, m); }).join('') + '</div>';
    if (c.caso) {
      var k = c.caso;
      h += '<section class="card case" aria-labelledby="h-caso"><div class="box-h"><h3 id="h-caso">Caso práctico: ' + esc(k.titulo) + '</h3>' + CLAUDE + '</div><p class="story">' + esc(k.historia) + '</p>' +
        '<ol>' + (k.preguntas || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>' +
        (k.pistas ? '<details><summary>Ver pistas para resolverlo</summary>' + k.pistas.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</details>' : '') + '</section>' +
        credClaude('Caso práctico: ' + k.titulo);
    }
    if (u.actividades && u.actividades.length) {
      h += '<section class="card box" aria-labelledby="h-act"><div class="box-h"><h3 id="h-act">Actividades de clase</h3><span class="from muted" style="font-size:13px">De la programación del módulo</span></div><ul class="acts">' +
        u.actividades.map(function (a) { return '<li><i>' + ic('pencil', 18) + '</i><span>' + esc(a) + '</span></li>'; }).join('') + '</ul></section>';
    }
    return h || empty('Pronto habrá actividades en este apartado.');
  }
  function pJuega(m, u) {
    var c = cl(m.id, u.n), R = recs(m.id, u.n, 'juega'), h = '';
    if (R.length) h += '<h3>Juegos de la unidad</h3><div class="grid" style="--min:280px">' + R.map(function (r) { return r.tipo === 'juego' ? gameCard(m, r) : resCard(r, m); }).join('') + '</div>';
    if (c.juego) h += '<div class="box-h"><h3 style="font-size:21px;font-weight:800">Decide: ' + esc(c.juego.titulo) + '</h3>' + CLAUDE + '</div><div id="decide" class="card decide">' + decideHTML(m, u) + '</div>' + credClaude('Decide: ' + c.juego.titulo);
    return h || empty('Pronto habrá un juego en este apartado.');
  }
  function pComprueba(m, u) {
    var c = cl(m.id, u.n);
    if (!c.autoeval) return empty('Pronto habrá una autoevaluación en este apartado.');
    return '<section class="card quiz" aria-labelledby="h-q"><div class="box-h"><h3 id="h-q">Autoevaluación</h3>' + CLAUDE + '</div><div id="quiz">' + quizHTML(m, u) + '</div></section>' + credClaude('Autoevaluación · ' + udLabel(u));
  }

  /* Orden fijo pero «barajado» de las opciones: depende del texto de la pregunta,
     así la respuesta correcta no está siempre en la misma letra y el orden no cambia entre visitas. */
  function orden(n, txt) {
    var h = 2166136261, a = [], i, j, t;
    for (i = 0; i < txt.length; i++) h = Math.imul(h ^ txt.charCodeAt(i), 16777619) >>> 0;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { h = (Math.imul(h, 1103515245) + 12345) >>> 0; j = (h >>> 16) % (i + 1); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /* ---------- autoevaluación ---------- */
  function quizHTML(m, u) {
    var A = cl(m.id, u.n).autoeval, key = pk(m.id, u.n);
    if (!Q || Q.key !== key) Q = { key: key, i: 0, picked: null, score: 0, done: false };
    var g = pget(m.id, u.n);
    if (Q.done) {
      var msg = Q.score === A.length ? '¡Todo bien! Dominas esta unidad.' : (Q.score >= A.length / 2 ? 'Vas bien. Repasa en «Aprende» lo que hayas fallado.' : 'Repasa la unidad en «Aprende» y vuelve a intentarlo.');
      return '<div class="score"><span class="big">' + Q.score + '/' + A.length + '</span><span class="tx"><b>Autoevaluación terminada</b><span>' + msg + '</span>' +
        (g.mejor != null ? '<span class="muted" style="font-size:13.5px">Tu mejor resultado en este dispositivo: ' + g.mejor + ' de ' + A.length + '</span>' : '') + '</span>' +
        '<button type="button" class="btn ghost" data-act="q-again">Repetir</button></div>';
    }
    var q = A[Q.i], ans = Q.picked !== null;
    var opts = orden(q.o.length, q.p).map(function (i, pos) {
      var t = q.o[i], cls = ans ? (i === q.ok ? ' right' : (i === Q.picked ? ' wrong' : '')) : '';
      return '<button type="button" class="opt' + cls + '" data-act="q-pick" data-i="' + i + '"' + (ans ? ' disabled' : '') + '><span class="k">' + 'abcdef'[pos] + '</span><span>' + esc(t) + '</span></button>';
    }).join('');
    var fb = ans ? (Q.picked === q.ok ? '<p class="fb ok" role="status">' + ic('check', 22, 2) + '<span>' + esc(q.si) + '</span></p>' : '<p class="fb ko" role="status">' + ic('info', 22, 2) + '<span>' + esc(q.no) + '</span></p>') : '';
    var last = Q.i >= A.length - 1;
    var nxt = ans ? '<button type="button" class="btn" style="align-self:flex-start" data-act="' + (last ? 'q-end' : 'q-next') + '">' + (last ? 'Ver resultado' : 'Siguiente pregunta') + ic('arrow', 18) + '</button>' : '';
    return '<div style="display:flex;flex-direction:column;gap:14px"><span class="meta">Pregunta ' + (Q.i + 1) + ' de ' + A.length + (q.ce ? '<span class="chip">' + esc(q.ce) + '</span>' : '') + '</span>' +
      '<p class="qt">' + esc(q.p) + '</p><div class="opts" role="group" aria-label="Opciones">' + opts + '</div>' + fb + nxt + '</div>';
  }

  /* ---------- juego «Decide» ---------- */
  function decideHTML(m, u) {
    var G = cl(m.id, u.n).juego, key = pk(m.id, u.n), N = G.pasos.length, max = N * 2;
    if (!D || D.key !== key) D = { key: key, i: -1, pts: 0, picked: null };
    var pct = Math.round(100 * D.pts / max);
    var scene = '<div class="scene"><img src="img/unidades/' + m.id + '-' + u.n + '.svg" alt=""></div>';
    var meter = '<div class="meter"><span>' + esc(G.indicador || 'Puntuación') + ': ' + D.pts + ' de ' + max + '</span><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + max + '" aria-valuenow="' + D.pts + '" aria-label="' + esc(G.indicador || 'Puntuación') + '"><span style="width:' + pct + '%"></span></div></div>';
    if (D.i < 0) {
      return scene + '<div class="play fade"><span class="chip">' + esc(G.rol || 'Tu papel') + '</span><p class="say"><b>Tu misión</b>' + esc(G.intro) + '</p>' +
        '<p class="muted" style="font-size:14px">' + N + ' decisiones. Cada una tiene consecuencias: elige con cabeza.</p><button type="button" class="btn" style="align-self:flex-start" data-act="d-start">' + ic('game', 18) + 'Empezar</button></div>';
    }
    if (D.i >= N) {
      var F = G.finales || {}, tier = D.pts >= max * 0.75 ? 'alto' : (D.pts >= max * 0.4 ? 'medio' : 'bajo');
      var title = { alto: '¡Gran trabajo!', medio: 'Bien, pero se puede mejorar', bajo: 'Toca repasar' }[tier];
      return scene + '<div class="play fade">' + meter + '<p class="say"><b>' + title + '</b>' + esc(F[tier] || '') + '</p><button type="button" class="btn ghost" style="align-self:flex-start" data-act="d-again">Jugar otra vez</button></div>';
    }
    var st = G.pasos[D.i], ans = D.picked !== null;
    var opts = orden(st.opciones.length, st.texto).map(function (i, pos) {
      var o = st.opciones[i], cls = ans ? (o.v === 2 ? ' right' : (i === D.picked && o.v === 0 ? ' wrong' : '')) : '';
      return '<button type="button" class="opt' + cls + '" data-act="d-pick" data-i="' + i + '"' + (ans ? ' disabled' : '') + '><span class="k">' + 'abcd'[pos] + '</span><span>' + esc(o.t) + '</span></button>';
    }).join('');
    var fb = '';
    if (ans) { var o = st.opciones[D.picked]; fb = '<p class="fb ' + (o.v === 2 ? 'ok' : 'ko') + '" role="status">' + ic(o.v === 2 ? 'check' : 'info', 22, 2) + '<span>' + esc(o.fb) + '</span></p>'; }
    return scene + '<div class="play fade">' + meter + '<span class="meta muted" style="font-size:14px">Decisión ' + (D.i + 1) + ' de ' + N + '</span><p class="say"><b>' + esc(st.quien || 'Situación') + '</b>' + esc(st.texto) + '</p>' +
      '<div class="opts" role="group" aria-label="Opciones">' + opts + '</div>' + fb +
      (ans ? '<button type="button" class="btn" style="align-self:flex-start" data-act="d-next">' + (D.i >= N - 1 ? 'Ver el final' : 'Continuar') + ic('arrow', 18) + '</button>' : '') + '</div>';
  }

  /* ---------- listados ---------- */
  function listPage(kind) {
    var cfg = {
      juegos: { t: 'Juegos', d: 'Los juegos de cada módulo. Además, cada unidad tiene su juego «Decide» en el apartado Juega.', f: function (r) { return r.tipo === 'juego'; } },
      presentaciones: { t: 'Presentaciones', d: 'Presentaciones y cómics de todas las unidades.', f: function (r) { return r.tipo === 'presentacion' || r.tipo === 'comic' || r.tipo === 'canva'; } },
      videos: { t: 'Vídeos y audios', d: 'Explicaciones para ver o escuchar cuando quieras.', f: function (r) { return r.tipo === 'video' || r.tipo === 'audio'; } }
    }[kind];
    var h = '';
    C.modulos.forEach(function (m) {
      var R = ((C.recursos && C.recursos[m.id]) || []).filter(function (r) { return !r.oculto && cfg.f(r); });
      if (!R.length) return;
      h += '<section class="wrap sec" style="' + modVars(m) + '" aria-labelledby="h-' + m.id + '"><h2 id="h-' + m.id + '" style="display:flex;align-items:center;gap:10px"><span class="dot" style="width:14px;height:14px"></span>' + esc(m.nombre) + '</h2>' +
        '<div class="grid" style="--min:' + (kind === 'juegos' ? '240px' : '300px') + '">' + R.map(function (r) {
          if (kind === 'juegos') return gameCard(m, r);
          var n = Array.isArray(r.ud) ? r.ud : [r.ud]; var r2 = Object.assign({}, r, { detalle: (r.ud ? 'UD ' + n.join(' y ') + ' · ' : '') + (r.detalle || '') });
          return resCard(r2, m);
        }).join('') + '</div></section>';
    });
    return '<div class="wrap page-h">' + crumbs([{ t: cfg.t }]) + '<h1 tabindex="-1">' + cfg.t + '</h1><p>' + cfg.d + '</p></div>' + (h || '<div class="wrap">' + empty('Todavía no hay recursos de este tipo.') + '</div>');
  }
  function quizList() {
    var h = '';
    C.modulos.forEach(function (m) {
      var L = uds(m.id).filter(function (u) { return cl(m.id, u.n).autoeval; });
      if (!L.length) return;
      h += '<section class="wrap sec" style="' + modVars(m) + '"><h2 style="display:flex;align-items:center;gap:10px"><span class="dot" style="width:14px;height:14px"></span>' + esc(m.nombre) + '</h2><div class="grid" style="--min:300px">' +
        L.map(function (u) {
          var g = pget(m.id, u.n), A = cl(m.id, u.n).autoeval;
          return '<a class="card res lift" href="#/m/' + m.id + '/' + u.n + '/comprueba"><span class="ico">' + ic('check', 24) + '</span><span class="tx"><b>' + esc(udLabel(u)) + '</b><span>' +
            A.length + ' preguntas' + (g.mejor != null ? ' · tu mejor resultado: ' + g.mejor + ' de ' + A.length : '') + '</span></span><span class="act">Empezar' + ic('arrow', 16) + '</span></a>';
        }).join('') + '</div></section>';
    });
    return '<div class="wrap page-h">' + crumbs([{ t: 'Autoevaluaciones' }]) + '<h1 tabindex="-1">Autoevaluaciones</h1><p>Una por unidad. Tus resultados se guardan solo en este dispositivo.</p></div>' + h;
  }
  function infoPage(k) {
    var pages = {
      ayuda: ['Cómo usar el campus', '<p>El campus tiene un edificio por módulo. Entra en el tuyo desde la portada o desde el menú de arriba, que siempre está visible.</p><h2>Cada unidad tiene cinco apartados</h2><ul>' +
        AP.map(function (a) { return '<li><b>' + a.t + ':</b> ' + a.d.toLowerCase() + '</li>'; }).join('') +
        '</ul><h2>Tu progreso</h2><p>Cuando abres un apartado, queda marcado como hecho. Al terminar la autoevaluación, se guarda tu mejor resultado. Todo se guarda solo en este navegador: no hay cuentas ni se envían datos a ningún sitio. Si usas otro ordenador o borras los datos del navegador, el progreso empieza de cero.</p>' +
        '<h2>Buscar</h2><p>Con el botón «Buscar» encuentras unidades, presentaciones, actividades y juegos de todos los módulos. No hace falta escribir las tildes.</p>'],
      accesibilidad: ['Accesibilidad', '<p>El campus está pensado para que todo el alumnado pueda usarlo:</p><ul><li>Se puede recorrer entero con el teclado (tabulador, Intro y flechas en las pestañas).</li><li>Los textos tienen buen contraste con el fondo y se pueden ampliar con el zoom del navegador.</li><li>Las imágenes decorativas no molestan a los lectores de pantalla y las importantes tienen texto alternativo.</li><li>Si tu sistema tiene activada la opción de reducir el movimiento, las animaciones se paran.</li><li>Funciona en ordenador, tableta y móvil.</li></ul><p>Si encuentras algo que no puedes usar, díselo a tu profesora.</p>']
    }[k];
    return '<div class="wrap page-h">' + crumbs([{ t: pages[0] }]) + '<h1 tabindex="-1">' + pages[0] + '</h1></div><div class="wrap"><div class="card prose">' + pages[1] + '</div></div>';
  }
  /* ---------- autoría, propiedad intelectual y condiciones de uso ---------- */
  function autoriaPage() {
    var todos = [];
    C.modulos.forEach(function (m) {
      ((C.recursos && C.recursos[m.id]) || []).forEach(function (r) { if (!r.oculto) todos.push({ m: m, r: r, f: ficha(r.autoria) }); });
    });
    function n(fn) { return todos.filter(fn).length; }
    var cc = AU.licencias['cc-by'] || {};
    var ccLink = '<a href="' + esc(cc.url) + '" target="_blank" rel="noopener license">' + esc(cc.largo) + '<span class="sr"> (se abre en otra pestaña)</span></a>';
    var orden = ['A', 'B', 'C', 'canva', 'educaplay', 'E', 'P'];
    var porTipo = orden.map(function (k) {
      var L = todos.filter(function (x) { return x.f.aut === k; }), t = AU.tipos[k] || {};
      if (!L.length) return '<li class="tipo"><b>' + esc(t.nombre) + '</b> <span class="muted">· ningún recurso entero de este tipo; las piezas de terceros se indican en cada ficha.</span></li>';
      return '<li class="tipo"><details><summary><b>' + esc(t.nombre) + '</b> <span class="muted">· ' + plural(L.length, 'recurso', 'recursos') + '</span></summary><ul>' +
        L.map(function (x) {
          var nu = Array.isArray(x.r.ud) ? x.r.ud : [x.r.ud], h = x.r.ud ? '#/m/' + x.m.id + '/' + nu[0] + '/' + (x.r.apartado || 'aprende') : '#/m/' + x.m.id;
          return '<li><a href="' + h + '">' + esc(x.r.titulo) + '</a> <span class="muted">· ' + esc(x.m.nombre) + (x.r.ud ? ' · UD ' + nu.join(' y ') : ' · inicio') + '</span> ' + licTag(x.f) + '</li>';
        }).join('') + '</ul></details></li>';
    }).join('');
    var aviso = (AU.aviso || []).map(function (l, i) { return '<p' + (i === 0 ? ' class="b"' : '') + '>' + esc(l) + '</p>'; }).join('');
    var mods = C.modulos.map(function (m) { return esc(m.completo); });
    var h =
      '<section class="card aut-sum" aria-labelledby="h-res"><h2 id="h-res">En resumen</h2><ul>' +
      '<li>' + ic('flag', 20) + '<span>Campus FOL FP es un proyecto educativo creado y dirigido por <b>' + esc(AU.autora) + '</b>.</span></li>' +
      '<li>' + ic('pencil', 20) + '<span>Los contenidos originales y las aportaciones humanas tienen una autora identificable: ' + esc(AU.autora) + '.</span></li>' +
      '<li>' + ic('spark', 20) + '<span>Se ha utilizado <b>Claude</b>, de Anthropic, como herramienta de asistencia en su desarrollo.</span></li>' +
      '<li>' + ic('users', 20) + '<span>Puedes usar y compartir los recursos cuando su licencia lo permite. Cada recurso indica la suya en su ficha «Autoría y licencia».</span></li>' +
      '<li>' + ic('shield', 20) + '<span>Reconocer a la autora es obligatorio en los materiales sujetos a atribución, y nadie debe presentar sus aportaciones originales como propias.</span></li></ul></section>' +
      '<section class="card aut-aviso" aria-labelledby="h-av"><h2 id="h-av">Aviso de autoría</h2>' + aviso + '</section>' +
      '<div class="card prose aut">' +
      '<h2 id="a-identidad">A. Identidad y titularidad del proyecto</h2>' +
      '<p>Campus FOL FP es un proyecto educativo concebido, organizado, coordinado y dirigido por ' + esc(AU.autora) + ', que es su creadora, promotora y responsable.</p>' +
      '<p>Su finalidad es educativa: reunir, ordenar y explicar materiales de clase de Formación Profesional, en los ámbitos de Formación y Orientación Laboral y del Itinerario Personal para la Empleabilidad. Incluye estos módulos: ' + mods.join(', ') + '. Cada módulo se organiza por unidades didácticas, con los resultados de aprendizaje y los criterios de evaluación de su programación.</p>' +
      '<p>Según los materiales que correspondan, la intervención de la autora comprende:</p><ul>' +
      ['la concepción y orientación general del proyecto;', 'la selección y organización de los contenidos educativos;', 'la planificación pedagógica;', 'el diseño de actividades y propuestas didácticas;', 'la definición de objetivos de aprendizaje;', 'la creación y revisión de materiales;', 'la selección y validación de los recursos;', 'la dirección del desarrollo de juegos y aplicaciones educativas;', 'la revisión y mejora de los resultados generados con herramientas digitales e inteligencia artificial.']
        .map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      '<h2 id="a-autoria">B. Autoría de los contenidos</h2>' +
      '<p>Los textos, propuestas didácticas, actividades, diseños y demás aportaciones originales de elaboración humana están protegidos por la normativa de propiedad intelectual cuando reúnen los requisitos legales.</p>' +
      '<p>Se reconoce expresamente la intervención de ' + esc(AU.autora) + ' en la concepción, el diseño pedagógico, la selección, la elaboración, la revisión y la coordinación de los materiales que correspondan. También son suyas la selección y la organización del conjunto del campus.</p>' +
      '<p>Los resultados de aprendizaje y los criterios de evaluación reproducen el currículo oficial de cada módulo. Las normas oficiales no están protegidas por derechos de autor.</p>' +
      '<h2 id="a-ia">C. Uso de inteligencia artificial</h2>' +
      '<p>En el desarrollo de Campus FOL FP se han utilizado herramientas de inteligencia artificial, principalmente <b>Claude, de Anthropic</b>, como apoyo al desarrollo técnico y educativo del proyecto. Claude ha asistido en:</p><ul>' +
      ['el desarrollo y la programación de la web;', 'la elaboración y revisión de contenidos;', 'el desarrollo técnico de juegos interactivos;', 'el diseño de actividades digitales;', 'propuestas de organización y presentación de los recursos;', 'la generación de elementos y componentes digitales, como las ilustraciones y los iconos.']
        .map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      '<p>En algunos materiales se han utilizado también NotebookLM (Google) y ChatGPT (OpenAI). La ficha «Autoría y licencia» de cada recurso indica la herramienta.</p>' +
      '<p>Claude es una herramienta de asistencia: no es autor de las obras ni cotitular de derechos. Mencionarlo no sustituye ni reduce el reconocimiento de las aportaciones humanas de ' + esc(AU.autora) + '.</p>' +
      '<p>Los textos con la marca ' + CLAUDE + ' (ideas clave, casos prácticos, juegos «Decide» y autoevaluaciones) se generaron con Claude a partir de las programaciones, por encargo de la autora y con su revisión.</p>' +
      '<p>Campus FOL FP distingue cuatro clases de contenido:</p><div class="aut-tipos">' +
      [['pencil', 'Aportaciones originales de ' + AU.autora, 'Están protegidas por la propiedad intelectual. Pueden llevar la licencia CC BY 4.0.'],
       ['spark', 'Recursos creados con asistencia de IA y aportación humana', 'La licencia, cuando la tienen, cubre solo las aportaciones de la autora.'],
       ['screen', 'Elementos generados principalmente o íntegramente con IA', 'No se atribuyen derechos exclusivos a la autora sobre ellos y no llevan licencia general.'],
       ['globe', 'Recursos de terceros', 'Conservan sus propias condiciones: Canva, Educaplay, fotos de Unsplash, tipografías y librerías.']]
        .map(function (x) { return '<div><span class="i">' + ic(x[0], 20) + '</span><b>' + esc(x[1]) + '</b><span>' + esc(x[2]) + '</span></div>'; }).join('') + '</div>' +
      '<h2 id="a-uso">D. Condiciones de utilización</h2>' +
      '<p>Cualquier docente, estudiante o persona interesada puede utilizar los recursos originales sobre los que la autora tiene derechos suficientes, conforme a la licencia que indica cada uno. Se permite:</p><ul>' +
      ['utilizarlos con fines educativos;', 'descargarlos y consultarlos;', 'compartirlos;', 'adaptarlos;', 'incorporarlos a actividades docentes;', 'difundirlos en otros entornos educativos.']
        .map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      '<p>La condición fundamental es reconocer siempre la autoría original. Quien utilice un recurso debe:</p><ol>' +
      ['identificar a ' + AU.autora + ' como autora de las aportaciones originales que correspondan;', 'citar Campus FOL FP como fuente;', 'incluir el enlace a la página original del recurso cuando sea posible;', 'mantener los créditos de autoría;', 'indicar las modificaciones realizadas cuando adapte el material;', 'no presentar el recurso original como una creación propia;', 'no eliminar ni ocultar deliberadamente las referencias de autoría.']
        .map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<h3>Cómo citar un recurso</h3><p class="cite">' + cita('Título del recurso', 'enlace a la página del recurso') + '</p>' +
      '<p>Si lo adaptas, añade «Adaptación de…» y explica qué has cambiado, para que se distinga qué parte es tuya. La ficha «Autoría y licencia» de cada recurso con licencia CC BY 4.0 trae su cita preparada.</p>' +
      '<p>La licencia CC BY 4.0 no prohíbe el uso comercial: lo permite siempre que se cumplan sus condiciones, empezando por la atribución.</p>' +
      '<p>Los recursos sin licencia general pueden consultarse y usarse para aprender desde el campus. Para cualquier otro uso, consulta antes con la autora.</p>' +
      '<h2 id="a-licencias">E. Licencias</h2>' +
      '<p class="lic-ref"><a class="ccbig" href="' + esc(cc.url) + '" target="_blank" rel="noopener license">' + ccIcons() + '<b>CC BY 4.0</b><span class="sr"> (se abre en otra pestaña)</span></a><span>La licencia de referencia es ' + ccLink + '. Se aplica solo a los materiales originales sobre los que ' + esc(AU.autora) + ' tiene derechos suficientes para concederla.</span></p>' +
      '<p>No se aplica de forma automática a toda la web. Cada recurso muestra la licencia que le corresponde según la revisión de autoría, en su ficha «Autoría y licencia»:</p><ul>' +
      '<li><b>CC BY 4.0:</b> ' + plural(n(function (x) { return x.f.lic === 'cc-by'; }), 'recurso', 'recursos') + '. La licencia cubre las aportaciones originales de la autora; las imágenes u otras piezas que indica la ficha quedan fuera.</li>' +
      '<li><b>Sin licencia general:</b> ' + plural(n(function (x) { return x.f.lic === 'consultar'; }), 'recurso', 'recursos') + '. Son recursos generados con IA, recursos pendientes de clasificar o recursos que, por decisión de la autora, no llevan licencia Creative Commons. Cuando no hay base suficiente para conceder una licencia, no se inventa: sus condiciones de uso deben consultarse.</li>' +
      '<li><b>Condiciones de Canva:</b> ' + plural(n(function (x) { return x.f.lic === 'canva'; }), 'presentación', 'presentaciones') + ' hechas desde la cuenta de la autora. Sus elementos gráficos tienen la licencia de Canva.</li>' +
      '<li><b>Condiciones de Educaplay:</b> ' + plural(n(function (x) { return x.f.lic === 'educaplay'; }), 'actividad', 'actividades') + ' creadas desde la cuenta de la autora, sujetas a las condiciones de esa plataforma.</li>' +
      '<li><b>Piezas de terceros dentro de algunos recursos:</b> fotos de Unsplash (<a href="https://unsplash.com/es/licencia" target="_blank" rel="noopener">licencia Unsplash</a>), tipografías Sora e Inter (<a href="https://openfontlicense.org/" target="_blank" rel="noopener">SIL Open Font License 1.1</a>) y librerías Phaser, React y jsPDF (<a href="https://opensource.org/license/mit" target="_blank" rel="noopener">licencia MIT</a>) en el juego «Emprende o Fracasa».</li></ul>' +
      '<h3>Recursos por tipo de autoría</h3><ul class="aut-lista">' + porTipo + '</ul>' +
      '<h3>La web</h3><ul>' +
      '<li><b>Organización del campus</b> (selección, orden y estructura de módulos, unidades y apartados): ' + esc(AU.autora) + '.</li>' +
      '<li><b>Código, iconos e ilustraciones isométricas:</b> generados con Claude bajo la dirección de la autora. No llevan licencia general.</li>' +
      '<li><b>Tipografías:</b> Sora e Inter, con licencia SIL Open Font License 1.1 (el texto de la licencia va en la carpeta <code>fonts</code>).</li>' +
      '<li><b>Iconos de las licencias:</b> Creative Commons.</li></ul>' +
      '<p>El campus no tiene publicidad ni recoge datos personales.</p>' +
      '<h2 id="a-indebido">F. Uso indebido de los materiales</h2><p>No se permite:</p><ul>' +
      '<li>atribuirse falsamente la autoría de las aportaciones originales de ' + esc(AU.autora) + ';</li><li>eliminar deliberadamente los créditos;</li><li>presentar como propio el trabajo original de Campus FOL FP.</li></ul>' +
      '<p>Las adaptaciones deben reconocer el material de procedencia y distinguir claramente las aportaciones de quien adapta.</p>' +
      '<p>Estas condiciones no limitan los usos que la ley permite sin autorización, como la cita.</p>' +
      '<p class="muted small">Última revisión: 13 de diciembre de 2026.</p></div>';
    var toc = [['a-identidad', 'A. Identidad'], ['a-autoria', 'B. Autoría'], ['a-ia', 'C. Inteligencia artificial'], ['a-uso', 'D. Condiciones de uso'], ['a-licencias', 'E. Licencias'], ['a-indebido', 'F. Uso indebido']]
      .map(function (x) { return '<a href="#' + x[0] + '">' + x[1] + '</a>'; }).join('');
    return '<div class="wrap page-h">' + crumbs([{ t: 'Autoría y condiciones de uso' }]) + '<h1 tabindex="-1">Autoría, propiedad intelectual y condiciones de uso</h1>' +
      '<p>Campus FOL FP comparte conocimiento para facilitar el trabajo docente y el aprendizaje, sin renunciar al reconocimiento de la autoría.</p>' +
      '<nav class="aut-toc" aria-label="Apartados de esta página">' + toc + '</nav></div><div class="wrap aut-page">' + h + '</div>';
  }
  function notFound() {
    return '<div class="wrap page-h"><h1 tabindex="-1">No encontramos esta página</h1><p>Vuelve al <a href="#/">inicio</a> o usa el buscador.</p></div>';
  }

  /* ---------- enrutador ---------- */
  var cur = {};
  function parse() {
    var h = decodeURIComponent((location.hash || '#/').slice(1)).replace(/^\/?/, '').split('/');
    return h;
  }
  function render() {
    var p = parse(), html, active = null, scrollKeep = false;
    var prev = cur; cur = { p: p.join('/') };
    if (p[0] === 'm' && p[1]) {
      active = p[1];
      if (p[2]) {
        var n = parseInt(p[2], 10), tab = p[3] || 'presentacion';
        html = unitPage(p[1], n, tab);
        if (mod(p[1]) && ud(p[1], n)) { mark(p[1], n, AP.some(function (a) { return a.id === tab; }) ? tab : 'presentacion'); }
        cur.unit = p[1] + '/' + n;
      } else html = modulePage(p[1]);
    } else if (p[0] === 'buscar') html = searchPage(p.slice(1).join('/'));
    else if (p[0] === 'juegos' || p[0] === 'presentaciones' || p[0] === 'videos') html = listPage(p[0]);
    else if (p[0] === 'autoevaluaciones') html = quizList();
    else if (p[0] === 'ayuda' || p[0] === 'accesibilidad') html = infoPage(p[0]);
    else if (p[0] === 'autoria' || p[0] === 'creditos') html = autoriaPage();  // #/creditos era la página anterior: se mantiene el enlace
    else if (p[0] === 'tecnicas' && window.TE) { active = 'tecnicas'; html = TE.html(p.slice(1)); }  // sexta pestaña
    else if (!p[0]) html = home();
    else html = notFound();
    document.getElementById('cabecera').innerHTML = header(active);
    main.innerHTML = html;
    if (active === 'tecnicas') TE.montar(main, p.slice(1));
    if (cur.unit) refreshUnitProgress();
    var m = active && mod(active), u = cur.unit && ud(active, parseInt(p[2], 10));
    document.title = (active === 'tecnicas' ? TE.titulo(p.slice(1)) + ' · ' : (u ? udLabel(u) + ' · ' + m.nombre + ' · ' : (m ? m.nombre + ' · ' : ''))) + 'Campus FOL FP';
    if (!scrollKeep) window.scrollTo(0, 0);
    var h1 = $('h1', main); if (h1 && prev.p !== undefined) h1.focus({ preventScroll: true });
    if (p[0] === 'buscar') { var qi = $('#q-page'); if (qi) { qi.focus(); qi.setSelectionRange(qi.value.length, qi.value.length); } }
  }
  function refreshUnitProgress() {
    var p = parse(), id = p[1], n = parseInt(p[2], 10), d = doneCount(id, n), g = pget(id, n);
    var s = $('.uhero .segs'); if (s) $$('span', s).forEach(function (x, i) { x.className = g[AP[i].id] ? 'on' : ''; });
    var t = $('#u-prog'); if (t) t.innerHTML = '<b>' + d + ' de 5</b> apartados completados en este dispositivo';
    $$('.tabs button').forEach(function (b) {
      var k = b.getAttribute('data-tab'), has = b.querySelector('.done');
      if (g[k] && !has) b.insertAdjacentHTML('beforeend', '<span class="done" title="Hecho">' + ic('check', 16, 2.2) + '<span class="sr"> (hecho)</span></span>');
    });
  }
  function switchTab(tab, focusTab) {
    var p = parse(), id = p[1], n = parseInt(p[2], 10), m = mod(id), u = ud(id, n);
    history.replaceState(null, '', '#/m/' + id + '/' + n + '/' + tab);
    $$('.tabs button').forEach(function (b) { var on = b.getAttribute('data-tab') === tab; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on && focusTab) b.focus(); });
    var pn = $('#panel'); pn.setAttribute('aria-labelledby', 'tab-' + tab); pn.innerHTML = panel(m, u, tab);
    mark(id, n, tab); refreshUnitProgress();
    if (!focusTab) { var top = $('.tabs').getBoundingClientRect().top + window.scrollY - 90; if (window.scrollY > top) window.scrollTo(0, top); pn.focus({ preventScroll: true }); }
  }

  /* ---------- eventos ---------- */
  document.addEventListener('click', function (e) {
    var ln = e.target.closest('a[href^="#"]');
    if (ln && !/^#\//.test(ln.getAttribute('href'))) {
      var tg = document.getElementById(ln.getAttribute('href').slice(1));
      if (tg) { e.preventDefault(); tg.scrollIntoView({ behavior: 'smooth', block: 'start' }); if (tg.tabIndex < 0 && !/^(A|BUTTON|INPUT)$/.test(tg.tagName)) tg.setAttribute('tabindex', '-1'); tg.focus({ preventScroll: true }); }
      return;
    }
    var b = e.target.closest('[data-act]'); if (!b) return;
    var a = b.getAttribute('data-act'), p = parse();
    if (a === 'tab') { switchTab(b.getAttribute('data-tab'), b.getAttribute('role') === 'tab'); }
    else if (a === 'try') { var qi = $('#q-home'); qi.value = b.getAttribute('data-q'); qi.dispatchEvent(new Event('input')); qi.focus(); }
    else if (a === 'reset') { if (window.confirm('¿Borrar todo tu progreso guardado en este navegador?')) { resetProgress(); render(); } }
    else if (a === 'ra' || a === 'ra-all') {
      var was = b.getAttribute('aria-pressed') === 'true', sel = (a === 'ra' && !was) ? b.getAttribute('data-ra') : null;
      $$('.route button').forEach(function (x) { x.setAttribute('aria-pressed', x === b && sel ? 'true' : 'false'); });
      $$('.udcard').forEach(function (c) { c.classList.toggle('dim', !!sel && c.getAttribute('data-ras').split('|').indexOf(sel) < 0); });
      var all = $('[data-act="ra-all"]'); if (all) all.hidden = !sel;
    }
    else if (a === 'media') {
      var box = document.getElementById(b.getAttribute('data-target')), open = b.getAttribute('aria-expanded') === 'true';
      if (!open && !box.firstChild) { var k = box.getAttribute('data-kind'), el = document.createElement(k); el.controls = true; el.preload = 'metadata'; el.src = box.getAttribute('data-src'); box.appendChild(el); }
      box.hidden = open; b.setAttribute('aria-expanded', !open);
      if (open) { var me = box.querySelector('video,audio'); if (me) me.pause(); }
    }
    else if (a.indexOf('q-') === 0) {
      var m = mod(p[1]), u = ud(p[1], parseInt(p[2], 10)), A = cl(m.id, u.n).autoeval;
      if (a === 'q-pick' && Q.picked === null) { Q.picked = +b.getAttribute('data-i'); if (Q.picked === A[Q.i].ok) Q.score++; }
      else if (a === 'q-next') { Q.i++; Q.picked = null; }
      else if (a === 'q-end') { Q.done = true; setQuiz(m.id, u.n, Q.score, A.length); refreshUnitProgress(); }
      else if (a === 'q-again') { Q = null; }
      $('#quiz').innerHTML = quizHTML(m, u);
      var f = $('#quiz .fb, #quiz .score, #quiz .opt'); if (a !== 'q-pick' && f) { var t = $('#quiz button:not([disabled])'); if (t) t.focus(); } else if (a === 'q-pick') { var nb = $('#quiz [data-act="q-next"], #quiz [data-act="q-end"]'); if (nb) nb.focus(); }
    }
    else if (a.indexOf('d-') === 0) {
      var m2 = mod(p[1]), u2 = ud(p[1], parseInt(p[2], 10)), G = cl(m2.id, u2.n).juego;
      if (a === 'd-start') { D.i = 0; D.pts = 0; D.picked = null; }
      else if (a === 'd-pick' && D.picked === null) { D.picked = +b.getAttribute('data-i'); D.pts += G.pasos[D.i].opciones[D.picked].v; }
      else if (a === 'd-next') { D.i++; D.picked = null; }
      else if (a === 'd-again') { D = null; }
      $('#decide').innerHTML = decideHTML(m2, u2);
      var t2 = a === 'd-pick' ? $('#decide [data-act="d-next"]') : $('#decide button:not([disabled])'); if (t2) t2.focus();
    }
  });
  document.addEventListener('keydown', function (e) {
    var t = e.target; if (!t.matches || !t.matches('.tabs [role="tab"]')) return;
    var L = $$('.tabs [role="tab"]'), i = L.indexOf(t), j = null;
    if (e.key === 'ArrowRight') j = (i + 1) % L.length; else if (e.key === 'ArrowLeft') j = (i - 1 + L.length) % L.length; else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = L.length - 1;
    if (j !== null) { e.preventDefault(); switchTab(L[j].getAttribute('data-tab'), true); }
  });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'q-home') { $('#q-home-res').innerHTML = resultsHTML(e.target.value, 7); }
    if (e.target.id === 'q-page') { $('#q-page-res').innerHTML = resultsHTML(e.target.value); history.replaceState(null, '', '#/buscar/' + encodeURIComponent(e.target.value)); }
  });
  window.addEventListener('hashchange', render);
  document.getElementById('pie').innerHTML = footer();
  render();
})();
