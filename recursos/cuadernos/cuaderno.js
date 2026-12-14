/* Cuadernos de Campus FOL FP · motor común
   Cada cuaderno define window.CDATOS en su datos.js (pasos, textos, actividades y campos) y carga este archivo después.
   Todo lo que escribe el alumnado se guarda solo en este navegador (localStorage), nunca en un servidor.
   La entrega es el PDF que se descarga desde «Mi cuaderno». */
(function () {
  'use strict';
  var D = window.CDATOS;
  if (!D) return;
  var C = window.CUADERNO = {};
  var CAMPUS = '../../../index.html';
  var M = D.modulo;
  var UDURL = CAMPUS + '#/m/' + M.k + '/' + D.ud.n + '/' + (D.ud.tab || 'practica');
  var KEY = 'campusfp.cuaderno.' + D.id + '.v1';

  /* ---------- utilidades ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function palabras(s) { s = String(s || '').trim(); return s ? s.split(/\s+/).length : 0; }
  C.esc = esc;
  C.palabras = palabras;

  var ICONS = {
    arrow: 'M5 12h14 M13 6l6 6-6 6', arrowl: 'M19 12H5 M11 6l-6 6 6 6', home: 'M4 11l8-7 8 7 M6 9.5V20h12V9.5',
    compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M15.5 8.5l-2 5-5 2 2-5z', flag: 'M5 21V4 M5 4h12l-2.5 4L17 12H5',
    book: 'M3 5.5c2.5-1 5.5-1 9 1 3.5-2 6.5-2 9-1V19c-2.5-1-5.5-1-9 1-3.5-2-6.5-2-9-1z M12 6.5V20', pencil: 'M4 20l1-4L16 5l3 3L8 19z M14 7l3 3',
    check: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M8 12.5l2.7 2.7L16 10', tick: 'M5 12.5l4.5 4.5L19 7.5', x: 'M6 6l12 12 M18 6L6 18',
    info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 11v5 M12 8h.01', download: 'M12 4v11 M7 10l5 5 5-5 M5 20h14', upload: 'M12 20V9 M7 14l5-5 5 5 M5 4h14',
    print: 'M7 9V3h10v6 M5 9h14v8H5z M7 14h10v7H7z', doc: 'M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 15h6 M9 18h4',
    shield: 'M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z M9 12l2 2 4-4', warn: 'M12 3.5L21.5 20h-19z M12 10v4 M12 17h.01',
    brief: 'M3 8h18v11H3z M8 8V5h8v3 M3 13h18', bulb: 'M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z',
    users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c.8-3.5 3.3-5.5 6.5-5.5s5.7 2 6.5 5.5 M16 4.5a3.5 3.5 0 0 1 0 6.5 M18 14.8c1.8.7 3 2.5 3.5 5.2',
    target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
    chart: 'M4 20V4 M4 20h16 M8 16v-4 M12 16V8 M16 16v-6', globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z',
    trash: 'M4 7h16 M9 7V4h6v3 M6 7l1 13h10l1-13', mail: 'M3 6h18v12H3z M3 7l9 6 9-6', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c1-4 4-6 8-6s7 2 8 6',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2', cal: 'M4 6h16v15H4z M4 10h16 M8 3v4 M16 3v4',
    mic: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z M5 11a7 7 0 0 0 14 0 M12 18v3', refresh: 'M20 11a8 8 0 1 0-2.3 5.7 M20 4v7h-7',
    plus: 'M12 5v14 M5 12h14', chat: 'M4 5h16v11H10l-4 4v-4H4z', link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
    list: 'M9 6h11 M9 12h11 M9 18h11 M4.5 6h.01 M4.5 12h.01 M4.5 18h.01', star: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z',
    play: 'M7 4.5v15l12-7.5z', pause: 'M7 5h3.5v14H7z M13.5 5H17v14h-3.5z', trend: 'M3 17l6-6 4 4 8-8 M15 7h6v6',
    puzzle: 'M5 8h3a2 2 0 1 1 4 0h3v3a2 2 0 1 1 0 4v3h-3a2 2 0 1 0-4 0H5v-3a2 2 0 1 0 0-4z', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M20 20l-4-4',
    route: 'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M8 17h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7',
    cpu: 'M7 7h10v10H7z M10 10h4v4h-4z M10 3v4 M14 3v4 M10 17v4 M14 17v4 M3 10h4 M3 14h4 M17 10h4 M17 14h4',
    layers: 'M12 3l9 5-9 5-9-5z M3 13l9 5 9-5', board: 'M3 4h18v14H3z M8 4v14 M14 4v14 M5 7h1.5 M10 7h2 M16 7h3', heart: 'M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.7-7 10-7 10z',
    scale: 'M12 4v16 M7 20h10 M5 8h14 M5 8l-3 6a3 3 0 0 0 6 0z M19 8l-3 6a3 3 0 0 0 6 0z', tool: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z', leaf: 'M5 19c0-8 5-14 15-14 0 10-6 15-14 15 M5 19l7-7'
  };
  function ic(n, size, sw) {
    return '<svg width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.9) +
      '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="' + (ICONS[n] || ICONS.info) + '"/></svg>';
  }
  C.ic = ic;

  /* ---------- color del módulo ---------- */
  var root = document.documentElement.style;
  root.setProperty('--c', M.color); root.setProperty('--c-dark', M.dark); root.setProperty('--t', M.t); root.setProperty('--t2', M.t2);

  /* ---------- estado guardado en el navegador ---------- */
  function vacio() { return { v: 1, id: D.id, r: {}, vis: {}, perfil: '', last: '' }; }
  var st;
  try { st = JSON.parse(localStorage.getItem(KEY)) || vacio(); } catch (e) { st = vacio(); }
  if (!st || typeof st !== 'object' || typeof st.r !== 'object' || st.r === null) st = vacio();
  if (!st.vis) st.vis = {};
  var R = st.r;
  C.R = function () { return R; };
  var tSave = null, okStorage = true;
  function guarda() {
    clearTimeout(tSave);
    tSave = setTimeout(function () {
      try { localStorage.setItem(KEY, JSON.stringify(st)); okStorage = true; marcaGuardado(); } catch (e) {
        if (okStorage) toast('No se ha podido guardar en este navegador (¿modo privado?). Descarga tu cuaderno en PDF o guarda una copia en un archivo.');
        okStorage = false;
      }
    }, 300);
  }
  function marcaGuardado() { var e = $('#guardado'); if (e) { e.textContent = 'Guardado en este navegador'; } }
  var tToast;
  function toast(msg) {
    var t = document.getElementById('toast'); if (!t) return;
    t.textContent = msg; t.classList.add('on'); clearTimeout(tToast);
    tToast = setTimeout(function () { t.classList.remove('on'); }, 3200);
  }
  C.toast = toast;

  /* ---------- perfiles (ciclos) ---------- */
  C.perfil = function () { return st.perfil; };
  function nombrePerfil(k) { var p = (D.perfiles || []).filter(function (x) { return x.k === k; })[0]; return p ? p.t : ''; }
  /* Un texto puede ser una cadena o un objeto con una versión por ciclo: { idi: '…', afa: '…' } */
  C.txt = function (x) {
    if (x == null) return '';
    if (typeof x !== 'object') return String(x);
    if (st.perfil && x[st.perfil] != null) return x[st.perfil];
    if (x.todos != null) return x.todos;
    return (D.perfiles || []).map(function (p) { return x[p.k] != null ? '<b>' + esc(p.corto) + ':</b> ' + x[p.k] : ''; }).filter(Boolean).join('<br>');
  };
  function plano(x) { var d = document.createElement('div'); d.innerHTML = C.txt(x); return d.textContent; }
  function visible(b) { return !b.solo || !st.perfil || b.solo === st.perfil; }

  /* ---------- campos ---------- */
  function campos(paso) {
    var out = [];
    paso.bloques.forEach(function (b) { if (b.t === 'act' && visible(b)) (b.campos || []).forEach(function (f) { if (f.t !== 'crono' && visible(f)) out.push(f); }); });
    return out;
  }
  function filaLlena(f, r) { return !!r && f.cols.every(function (c) { return c.opc || (r[c.k] != null && String(r[c.k]).trim() !== ''); }); }
  function lleno(f) {
    var v = R[f.k];
    switch (f.t) {
      case 'area': case 'texto': case 'sel': case 'radio': return v != null && String(v).trim() !== '';
      case 'chk': return !!(v && v.length);
      case 'escala': case 'test': case 'clas': return !!v && f.items.every(function (_, i) { return v[i] != null; });
      case 'rub': return !!v && f.crit.every(function (_, i) { return v[i] != null; });
      case 'filas': return (v || []).filter(function (r) { return filaLlena(f, r); }).length >= (f.min || 1);
      default: return true;
    }
  }
  function algo(f) {
    var v = R[f.k];
    if (v == null) return false;
    if (typeof v === 'string') return v.trim() !== '';
    if (Array.isArray(v)) return v.some(function (x) { return x != null && (typeof x !== 'object' || Object.keys(x).some(function (k) { return String(x[k]).trim() !== ''; })); });
    return Object.keys(v).length > 0;
  }
  function estadoPaso(p) {
    var cs = campos(p).filter(function (f) { return !f.opc; });
    if (cs.length && cs.every(lleno)) return 'hecho';
    if (cs.some(algo) || st.vis[p.id]) return 'curso';
    return 'no';
  }
  function hechos() { return D.pasos.filter(function (p) { return estadoPaso(p) === 'hecho'; }).length; }
  function cuenta(v, min) { var n = palabras(v); return '<span class="' + (n >= min ? 'ok' : '') + '">' + n + (n === 1 ? ' palabra' : ' palabras') + ' · recomendado: ' + min + ' o más</span>'; }
  function opcTag(f) { return f.opc ? ' <span class="muted small">(opcional)</span>' : ''; }
  function helpOf(f, id) { return f.help ? '<span class="help" id="' + id + '-h">' + C.txt(f.help) + '</span>' : ''; }
  function ariaOf(f, id) { return f.help ? ' aria-describedby="' + id + '-h"' : ''; }

  function campo(f) {
    var k = f.k, v = R[k], id = 'f-' + k;
    switch (f.t) {
      case 'area':
        return '<div class="field"><label for="' + id + '">' + C.txt(f.l) + opcTag(f) + '</label>' + helpOf(f, id) +
          '<textarea id="' + id + '" data-k="' + k + '" rows="' + (f.rows || 4) + '" placeholder="' + esc(plano(f.ph)) + '"' + ariaOf(f, id) + '>' + esc(v || '') + '</textarea>' +
          (f.min ? '<span class="cnt" data-cnt="' + k + '">' + cuenta(v, f.min) + '</span>' : '') + '</div>';
      case 'texto':
        return '<div class="field"><label for="' + id + '">' + C.txt(f.l) + opcTag(f) + '</label>' + helpOf(f, id) +
          '<input type="' + (f.url ? 'url' : 'text') + '" id="' + id + '" data-k="' + k + '" value="' + esc(v || '') + '" placeholder="' + esc(plano(f.ph)) + '" autocomplete="off"' + ariaOf(f, id) + '></div>';
      case 'sel':
        return '<div class="field"><label for="' + id + '">' + C.txt(f.l) + opcTag(f) + '</label>' + helpOf(f, id) +
          '<select id="' + id + '" data-k="' + k + '"' + ariaOf(f, id) + '><option value="">Elige una opción</option>' +
          f.ops.map(function (o) { o = plano(o); return '<option' + (v === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select></div>';
      case 'radio': case 'chk':
        var tipo = f.t === 'radio' ? 'radio' : 'checkbox', arr = f.t === 'chk' ? (v || []) : null;
        return '<fieldset class="field" style="border:0;padding:0;margin:0"><legend class="lbl">' + C.txt(f.l) + opcTag(f) + '</legend>' + helpOf(f, id) + '<div class="opts">' +
          f.ops.map(function (o, i) {
            o = plano(o);
            var on = arr ? arr.indexOf(o) >= 0 : v === o;
            return '<label class="opt"><input type="' + tipo + '" name="' + id + '" data-k="' + k + '" value="' + esc(o) + '"' + (on ? ' checked' : '') + '><span>' + esc(o) + '</span></label>';
          }).join('') + '</div></fieldset>';
      case 'escala':
        v = v || {};
        return '<div class="field"><span class="lbl" id="' + id + '-l">' + C.txt(f.l) + '</span>' + helpOf(f, id) + '<div class="tw"><table class="escala" aria-labelledby="' + id + '-l"><thead><tr><th scope="col">Afirmación</th>' +
          f.niv.map(function (n) { return '<th scope="col">' + esc(n) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          f.items.map(function (it, i) {
            return '<tr><th scope="row" style="font-weight:500">' + C.txt(it) + '</th>' + f.niv.map(function (n, j) {
              return '<td><input type="radio" name="' + id + '-' + i + '" data-k="' + k + '" data-i="' + i + '" value="' + j + '"' + (v[i] === j ? ' checked' : '') + ' aria-label="' + esc(plano(it)) + ': ' + esc(n) + '"></td>';
            }).join('') + '</tr>';
          }).join('') + '</tbody></table></div></div>';
      case 'filas': return '<div class="field" data-filas="' + k + '">' + filas(f) + '</div>';
      case 'test': return '<div class="stack" data-test="' + k + '">' + f.items.map(function (q, i) { return pregunta(f, i); }).join('') + '<p class="note t" data-score="' + k + '">' + puntos(f) + '</p></div>';
      case 'clas': return '<div class="clas" data-clas="' + k + '">' + (f.l ? '<p class="lbl" style="font-weight:700">' + C.txt(f.l) + '</p>' : '') + f.items.map(function (it, i) { return clasItem(f, i); }).join('') + '<p class="note t" data-score="' + k + '" style="margin-top:12px">' + puntos(f) + '</p></div>';
      case 'rub': return '<div class="field" data-rub="' + k + '"><span class="lbl">' + C.txt(f.l) + '</span>' + helpOf(f, id) + '<div class="tw">' + rubrica(f) + '</div><p class="note t" data-score="' + k + '">' + puntosRub(f) + '</p></div>';
      case 'crono': return crono(f);
      default: return '';
    }
  }

  function filas(f) {
    var k = f.k, v = R[k], n = Math.max((v || []).length, f.ini || f.min || 1), max = f.max || 12, out = '';
    for (var i = 0; i < n; i++) {
      var r = (v && v[i]) || {};
      out += '<fieldset class="fila"><legend>' + esc(f.item || 'Fila') + ' ' + (i + 1) + '</legend><div class="cols">' +
        f.cols.map(function (c) {
          var id = 'f-' + k + '-' + i + '-' + c.k, val = r[c.k] || '', lab = '<label for="' + id + '">' + C.txt(c.l) + (c.opc ? ' <span class="muted">(opcional)</span>' : '') + '</label>', ctl;
          var data = ' data-f="' + k + '" data-i="' + i + '" data-c="' + c.k + '"';
          if (c.t === 'sel') ctl = '<select id="' + id + '"' + data + '><option value="">Elige</option>' + c.ops.map(function (o) { o = plano(o); return '<option' + (val === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>';
          else if (c.t === 'area') ctl = '<textarea id="' + id + '"' + data + ' rows="' + (c.rows || 2) + '" placeholder="' + esc(plano(c.ph)) + '">' + esc(val) + '</textarea>';
          else ctl = '<input type="text" id="' + id + '"' + data + ' value="' + esc(val) + '" placeholder="' + esc(plano(c.ph)) + '" autocomplete="off">';
          return '<div class="field' + (c.ancho ? ' ancho' : '') + '">' + lab + ctl + '</div>';
        }).join('') + '</div>' +
        (n > (f.min || 1) ? '<button type="button" class="btn danger sm del" data-del="' + k + '" data-i="' + i + '">' + ic('trash', 16) + 'Quitar ' + esc((f.item || 'fila').toLowerCase()) + ' ' + (i + 1) + '</button>' : '') + '</fieldset>';
    }
    return '<span class="lbl">' + C.txt(f.l) + '</span>' + helpOf(f, 'f-' + k) + '<div class="filas">' + out + '</div>' +
      (max > (f.min || 1) ? '<div class="row"><button type="button" class="btn soft sm" data-add="' + k + '"' + (n >= max ? ' disabled' : '') + '>' + ic('plus', 16) + 'Añadir ' + esc((f.item || 'fila').toLowerCase()) + '</button>' +
      '<span class="small muted">' + (f.min ? 'Mínimo ' + f.min + '. ' : '') + 'Máximo ' + max + '.</span></div>' : '');
  }

  function pregunta(f, i) {
    var q = f.items[i], v = (R[f.k] || [])[i], id = 'f-' + f.k + '-' + i, resp = v != null;
    return '<fieldset class="q" data-q="' + f.k + '-' + i + '" style="border:0;margin:0;padding:12px 0"><legend class="enun">' + (i + 1) + '. ' + C.txt(q.q) + '</legend><div class="opts">' +
      q.ops.map(function (o, j) {
        var cls = resp ? (j === q.ok ? ' bien' : (j === v ? ' mal' : '')) : '';
        return '<label class="opt' + cls + '"><input type="radio" name="' + id + '" data-k="' + f.k + '" data-i="' + i + '" value="' + j + '"' + (v === j ? ' checked' : '') + '><span>' + C.txt(o) + '</span></label>';
      }).join('') + '</div><div class="fb" aria-live="polite">' + (resp ? (v === q.ok ? '<b style="color:var(--ok-ink)">Correcto.</b> ' : '<b style="color:var(--ko-ink)">No es la respuesta correcta.</b> ') + C.txt(q.fb || '') : '') + '</div></fieldset>';
  }
  function clasItem(f, i) {
    var it = f.items[i], v = (R[f.k] || [])[i], id = 'f-' + f.k + '-' + i, resp = v != null, ok = resp && v === it.ok;
    return '<div class="it' + (resp ? (ok ? ' bien' : ' mal') : '') + '"><label for="' + id + '"><span>' + C.txt(it.x) + '</span></label>' +
      '<select id="' + id + '" data-k="' + f.k + '" data-i="' + i + '"><option value="">Elige</option>' + f.cats.map(function (c, j) { return '<option value="' + j + '"' + (v === j ? ' selected' : '') + '>' + esc(plano(c)) + '</option>'; }).join('') + '</select>' +
      '<div class="fb" aria-live="polite">' + (resp ? (ok ? '<b style="color:var(--ok-ink)">Bien.</b> ' : '<b style="color:var(--ko-ink)">Revísalo:</b> es «' + esc(plano(f.cats[it.ok])) + '». ') + C.txt(it.fb || '') : '') + '</div></div>';
  }
  function puntos(f) {
    var v = R[f.k] || [], n = 0, r = 0;
    f.items.forEach(function (q, i) { if (v[i] != null) { r++; if (v[i] === q.ok) n++; } });
    return r < f.items.length ? 'Respondidas: ' + r + ' de ' + f.items.length + ' · Aciertos: ' + n + '.' : '<b>Aciertos: ' + n + ' de ' + f.items.length + '.</b> ' + (n === f.items.length ? '¡Perfecto!' : 'Lee la explicación de las que has fallado.');
  }
  function rubrica(f) {
    var v = R[f.k] || {}, id = 'f-' + f.k;
    return '<table class="rub"><thead><tr><th scope="col">Criterio</th>' + f.niv.map(function (n) { return '<th scope="col">' + esc(n) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      f.crit.map(function (c, i) {
        return '<tr><th scope="row">' + C.txt(c.c) + '</th>' + c.d.map(function (d, j) {
          return '<td class="' + (v[i] === j ? 'sel' : '') + '"><label><input type="radio" name="' + id + '-' + i + '" data-k="' + f.k + '" data-i="' + i + '" value="' + j + '"' + (v[i] === j ? ' checked' : '') + '><span>' + C.txt(d) + '</span></label></td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody></table>';
  }
  function puntosRub(f) {
    var v = R[f.k] || {}, s = 0, r = 0;
    f.crit.forEach(function (_, i) { if (v[i] != null) { r++; s += v[i] + 1; } });
    var max = f.crit.length * f.niv.length;
    return r < f.crit.length ? 'Valorados ' + r + ' de ' + f.crit.length + ' criterios.' : '<b>Puntuación: ' + s + ' de ' + max + '.</b> ' + esc(f.cierre || 'Anota qué vas a mejorar.');
  }

  /* ---------- cronómetro (no se guarda) ---------- */
  var cronos = {};
  function crono(f) {
    var id = 'crono-' + (f.id || 'c'), seg = (f.min || 3) * 60;
    if (!cronos[id]) cronos[id] = { total: seg, resto: seg, t: null };
    return '<div class="card pad crono" data-crono="' + id + '"><span class="t" aria-live="off">' + mmss(cronos[id].resto) + '</span><div class="row">' +
      '<button type="button" class="btn" data-cr="play" data-id="' + id + '">' + ic('play', 16) + 'Empezar</button>' +
      '<button type="button" class="btn ghost" data-cr="reset" data-id="' + id + '">' + ic('refresh', 16) + 'Reiniciar</button></div>' +
      '<span class="small muted" style="flex:1 1 220px">' + esc(f.l || ('Cronómetro de ' + (f.min || 3) + ' minutos para ensayar.')) + '</span></div>';
  }
  function mmss(s) { s = Math.max(0, s); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function pintaCrono(id) {
    var c = cronos[id], el = $('[data-crono="' + id + '"]'); if (!el) return;
    var t = $('.t', el); t.textContent = mmss(c.resto); t.classList.toggle('fin', c.resto <= 0);
    var b = $('[data-cr="play"]', el); b.innerHTML = c.t ? ic('pause', 16) + 'Pausar' : ic('play', 16) + (c.resto < c.total && c.resto > 0 ? 'Seguir' : 'Empezar');
  }
  function paraCronos() { Object.keys(cronos).forEach(function (id) { clearInterval(cronos[id].t); cronos[id].t = null; }); }

  /* ---------- bloques de contenido ---------- */
  function bloque(b, ctx) {
    if (!visible(b)) return '';
    switch (b.t) {
      case 'p': return '<div class="txt"><p>' + C.txt(b.x) + '</p></div>';
      case 'h': return '<h2>' + C.txt(b.x) + '</h2>';
      case 'lista': var tg = b.ord ? 'ol' : 'ul'; return '<div class="txt">' + (b.x ? '<p>' + C.txt(b.x) + '</p>' : '') + '<' + tg + '>' + b.items.map(function (i) { return '<li>' + C.txt(i) + '</li>'; }).join('') + '</' + tg + '></div>';
      case 'claves': return '<div class="claves">' + b.items.filter(visible).map(function (i) { return '<div class="card">' + (i.ic ? '<span class="ico" style="width:38px;height:38px;border-radius:11px">' + ic(i.ic, 20) + '</span>' : '') + '<b>' + C.txt(i.b) + '</b><p>' + C.txt(i.p) + '</p></div>'; }).join('') + '</div>';
      case 'nota': return '<div class="note ' + (b.tipo || 't') + '">' + (b.b ? '<b>' + C.txt(b.b) + '</b>' : '') + '<span>' + C.txt(b.x) + '</span></div>';
      case 'ej': return '<details class="ej"' + (b.abierto ? ' open' : '') + '><summary>' + C.txt(b.s) + '</summary><div class="txt stack" style="gap:8px">' + C.txt(b.x) + '</div></details>';
      case 'links': return '<div class="card pad stack" style="gap:10px">' + (b.b ? '<b style="font-family:var(--sora)">' + C.txt(b.b) + '</b>' : '') + '<ul class="links">' + b.items.filter(visible).map(function (l) {
        return '<li><a href="' + esc(l.u) + '" target="_blank" rel="noopener">' + esc(l.x) + '<span class="sr"> (se abre en otra pestaña)</span></a>' + (l.d ? '<br><span class="small muted">' + C.txt(l.d) + '</span>' : '') + '</li>';
      }).join('') + '</ul></div>';
      case 'tabla': return '<div class="tw"><table class="escala" style="min-width:520px"><thead><tr>' + b.cab.map(function (c) { return '<th scope="col" style="text-align:left">' + C.txt(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        b.filas.filter(function (r) { return !r.solo || visible(r); }).map(function (r) { r = r.c || r; return '<tr>' + r.map(function (c, i) { return (i === 0 ? '<th scope="row" style="text-align:left">' : '<td style="text-align:left">') + C.txt(c) + (i === 0 ? '</th>' : '</td>'); }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      case 'flujo': return '<div class="flujo">' + b.rutas.filter(visible).map(function (r) {
        return '<div class="ruta"><b>' + C.txt(r.b) + '</b>' + r.pasos.map(function (p, i) { return (i ? '<span class="fl" aria-hidden="true">→</span>' : '') + '<span class="paso' + (i === r.pasos.length - 1 ? ' meta' : '') + '">' + C.txt(p) + '</span>'; }).join('') + (r.d ? '<span class="small muted" style="flex:1 1 100%">' + C.txt(r.d) + '</span>' : '') + '</div>';
      }).join('') + '</div>';
      case 'vista': return '<div class="vista" data-v="' + b.v + '">' + vista(b.v) + '</div>';
      case 'skills': return skillsHtml(b);
      case 'act':
        ctx.n++;
        return '<section class="card pad act stack" id="act-' + esc(b.id) + '" aria-labelledby="act-' + esc(b.id) + '-h"><div class="act-h"><span class="tag">' + esc(b.tag || ('Actividad ' + ctx.n)) + '</span>' +
          (b.ce || []).map(function (c) { return '<span class="chip">CE ' + esc(c) + '</span>'; }).join('') + (b.modo ? '<span class="chip sand">' + C.txt(b.modo) + '</span>' : '') + '</div>' +
          '<h2 id="act-' + esc(b.id) + '-h" style="font-size:1.3rem">' + C.txt(b.h) + '</h2>' + (b.x ? '<div class="txt stack" style="gap:8px">' + C.txt(b.x) + '</div>' : '') +
          (b.campos || []).filter(visible).map(campo).join('') + '</section>';
      default: return '';
    }
  }
  /* Hard skills y soft skills: mismas definiciones en todos los cuadernos.
     Las seis soft skills son las que nombra la programación de IPE II. */
  var SOFT6 = ['Comunicación', 'Trabajo en equipo', 'Inteligencia emocional', 'Pensamiento crítico', 'Resolución de problemas', 'Creatividad'];
  function listaPerfil(x) {
    function ul(a) { return '<ul>' + a.map(function (i) { return '<li>' + C.txt(i) + '</li>'; }).join('') + '</ul>'; }
    if (Array.isArray(x)) return ul(x);
    if (st.perfil && x[st.perfil]) return ul(x[st.perfil]);
    return (D.perfiles || []).map(function (p) { return x[p.k] ? '<span class="small"><b>' + esc(p.corto) + '</b></span>' + ul(x[p.k]) : ''; }).join('');
  }
  function skillsHtml(b) {
    return '<div class="skills"><div class="card sk hard"><div class="sk-h"><span class="ico">' + ic('tool', 22) + '</span><div><b>Hard skills</b><span class="s">Habilidades técnicas o «duras»</span></div></div>' +
      '<p>Los conocimientos y las destrezas técnicas de tu profesión. Se aprenden con formación y práctica, se pueden medir y se demuestran con títulos, certificados o una prueba práctica.</p>' +
      '<b class="sk-ej">' + C.txt(b.hardT || 'Ejemplos en tu sector') + '</b>' + listaPerfil(b.hard || []) + '</div>' +
      '<div class="card sk soft"><div class="sk-h"><span class="ico">' + ic('users', 22) + '</span><div><b>Soft skills</b><span class="s">Habilidades personales y sociales o «blandas»</span></div></div>' +
      '<p>Tu forma de comunicarte, relacionarte, organizarte y afrontar los problemas. Sirven en cualquier trabajo y se demuestran con ejemplos concretos de lo que has hecho.</p>' +
      '<b class="sk-ej">' + C.txt(b.softT || 'Seis soft skills clave para la empleabilidad') + '</b>' + listaPerfil(b.soft || SOFT6) + '</div></div>' +
      '<div class="note t"><b>Las dos cuentan.</b><span>' + C.txt(b.x || 'Las ofertas de empleo piden las dos. Las hard skills suelen ser el requisito para optar a un puesto; las soft skills marcan la diferencia en el día a día con las personas a las que atiendes y con tu equipo, y en tu desarrollo profesional.') + '</span></div>';
  }
  /* Mapa de dos columnas a partir de una lista [{ n, tipo, d }]; tipo empieza por «Hard» o «Soft», o dice «Las dos». */
  C.mapaSkills = function (items, opt) {
    opt = opt || {};
    var hard = items.filter(function (i) { return /^hard|dos/i.test(i.tipo || ''); }), soft = items.filter(function (i) { return /^soft|dos/i.test(i.tipo || ''); });
    function col(cls, t, its) {
      return '<div class="card sk ' + cls + '"><div class="sk-h"><span class="ico">' + ic(cls === 'hard' ? 'tool' : 'users', 22) + '</span><div><b>' + t + '</b><span class="s">' + its.length + (its.length === 1 ? ' habilidad' : ' habilidades') + '</span></div></div>' +
        (its.length ? '<ul>' + its.map(function (i) { return '<li><b style="font-family:inherit;font-size:inherit">' + esc(i.n) + '</b>' + (i.d ? ' <span class="muted">— ' + esc(i.d) + '</span>' : '') + '</li>'; }).join('') + '</ul>' : '<span class="small muted">Todavía ninguna</span>') + '</div>';
    }
    var min = opt.min || 0, aviso = '';
    if (min && (hard.length < min || soft.length < min)) aviso = '<div class="note warn no-print">Necesitas al menos ' + min + ' hard skills y ' + min + ' soft skills.</div>';
    return '<div class="card pad stack"><b style="font-family:var(--sora)">' + esc(opt.t || 'Mis hard skills y soft skills') + '</b><div class="skills">' + col('hard', 'Hard skills', hard) + col('soft', 'Soft skills', soft) + '</div>' + aviso + '</div>';
  };

  function vista(nombre) { var fn = D.vistas && D.vistas[nombre]; try { return fn ? fn(R, C) : ''; } catch (e) { return ''; } }

  /* ---------- piezas de página ---------- */
  function heroSvg(icon) {
    return '<svg viewBox="0 0 260 210" role="img" aria-label="Ilustración: cuaderno de trabajo"><rect x="34" y="18" width="190" height="176" rx="20" style="fill:#FFFDF9;stroke:#E4DCCD;stroke-width:2"/>' +
      [0, 1, 2, 3, 4, 5].map(function (i) { return '<circle cx="34" cy="' + (42 + i * 26) + '" r="7" style="fill:var(--t);stroke:var(--c);stroke-width:2.5"/>'; }).join('') +
      [0, 1, 2, 3].map(function (i) { return '<rect x="62" y="' + (118 + i * 17) + '" width="' + [130, 110, 140, 90][i] + '" height="7" rx="3.5" style="fill:#EEE7DA"/>'; }).join('') +
      '<circle cx="128" cy="66" r="38" style="fill:var(--c)"/><g transform="translate(104 42) scale(2)" style="fill:none;stroke:#fff;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"><path d="' + (ICONS[icon] || ICONS.book) + '"/></g>' +
      '<circle cx="214" cy="176" r="22" style="fill:#F2B416"/><path d="M204 176l7 7 13-14" style="fill:none;stroke:#1E2330;stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round"/></svg>';
  }
  function selectorPerfil(compacto) {
    if (!D.perfiles) return '';
    return '<div class="' + (compacto ? 'note t' : 'card pad stack') + '" style="gap:10px"><b>' + (compacto ? 'Tu ciclo' : 'Elige tu ciclo para ver los ejemplos y casos de tu sector') + '</b><div class="seg" role="group" aria-label="Tu ciclo">' +
      D.perfiles.map(function (p) { return '<button type="button" data-perfil="' + p.k + '" aria-pressed="' + (st.perfil === p.k) + '">' + esc(p.t) + '</button>'; }).join('') + '</div>' +
      (!st.perfil ? '<span class="small muted">Mientras no elijas, verás los ejemplos de los dos ciclos.</span>' : '') + '</div>';
  }
  function cabecera() {
    $('#top').innerHTML = '<div class="wrap"><a class="brand" href="' + CAMPUS + '"><img src="../../../img/logo.svg" alt="" width="30" height="30"><b>Campus FOL FP</b><span class="sr"> (volver al campus)</span></a>' +
      '<span class="where"><a href="' + CAMPUS + '#/m/' + M.k + '">' + esc(M.nombre) + '</a> › <a href="' + UDURL + '">UD ' + D.ud.n + ' · ' + esc(D.ud.t) + '</a></span>' +
      '<nav class="tools" aria-label="Cuaderno"><a class="iconbtn" href="#/"' + (location.hash === '#/' || !location.hash ? ' aria-current="page"' : '') + '>' + ic('home', 18) + 'Inicio</a>' +
      '<a class="iconbtn" href="#/cuaderno"' + (location.hash === '#/cuaderno' ? ' aria-current="page"' : '') + '>' + ic('doc', 18) + 'Mi cuaderno · ' + hechos() + ' de ' + D.pasos.length + '</a></nav></div>';
  }
  function pie() {
    var A = (window.CAMPUS && window.CAMPUS.autoria) || {}, av = A.aviso || [];
    $('#foot').innerHTML = '<div class="wrap"><p><b>Campus FOL FP</b> · Autora y responsable del diseño pedagógico: Carmen Gálvez Extremera. Desarrollo técnico y elaboración de contenidos con asistencia de inteligencia artificial.</p>' +
      '<p><a href="#/info">Créditos, fuentes y tus datos</a> · <a href="' + UDURL + '">Volver a la UD ' + D.ud.n + '</a></p>' +
      av.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + '<p><a href="../../../index.html#/autoria">Autoría, propiedad intelectual y condiciones de uso</a></p></div>';
  }
  function railHtml(actual) {
    return '<nav class="card rail no-print" aria-label="Pasos del cuaderno"><b class="h">' + esc(D.titulo) + '</b>' +
      D.pasos.map(function (p, i) {
        var e = estadoPaso(p);
        return '<a href="#/p/' + p.id + '" data-paso="' + p.id + '" class="' + (e === 'hecho' ? 'done' : '') + '"' + (p.id === actual ? ' aria-current="step"' : '') + '><span class="n">' + (e === 'hecho' ? '✓' : i + 1) + '</span><span>' + esc(p.t) + '<span class="sr">' + (e === 'hecho' ? ' (terminado)' : '') + '</span></span></a>';
      }).join('') + '<a href="#/cuaderno"' + (actual === 'cuaderno' ? ' aria-current="step"' : '') + '><span class="n">' + ic('doc', 14, 2.2) + '</span><span>Mi cuaderno (PDF)</span></a></nav>';
  }
  function ceTexto(l) { var c = D.ce.filter(function (x) { return x.l === l; })[0]; return c ? c.x : ''; }

  /* ---------- páginas ---------- */
  function portada() {
    var empez = D.pasos.filter(function (p) { return estadoPaso(p) !== 'no'; }).length > 0;
    var sig = D.pasos.filter(function (p) { return estadoPaso(p) !== 'hecho'; })[0] || D.pasos[0];
    var dest = st.last && /^#\/p\//.test(st.last) ? st.last : '#/p/' + sig.id;
    return '<section class="mhero"><div class="wrap"><div class="tx"><div class="row"><span class="chip">' + esc(M.nombre) + '</span><span class="chip">UD ' + D.ud.n + ' · ' + esc(D.ud.t) + '</span>' + (D.ffeoe ? '<span class="chip">Fase dual (FFEOE)</span>' : '') + '</div>' +
      '<span class="k">' + esc(D.tipo || 'Cuaderno interactivo') + '</span><h1>' + esc(D.titulo) + '</h1><p class="lema">' + D.lema + '</p>' +
      '<div class="row"><a class="btn" href="' + dest + '">' + (empez ? 'Seguir donde lo dejé' : 'Empezar') + ic('arrow', 18) + '</a><a class="btn ghost" href="#/cuaderno">' + ic('doc', 18) + 'Mi cuaderno</a></div></div>' +
      '<div class="pic">' + heroSvg(D.icono) + '</div></div></section>' +
      '<div class="wrap">' +
      (D.hilo ? '<section class="sec"><div class="card pad stack hilo"><div class="row"><span class="ico">' + ic('star', 22) + '</span><h2 style="font-size:1.3rem">' + esc(D.hilo.t) + '</h2></div><p style="font-size:1.05rem">' + D.hilo.x + '</p></div></section>' : '') +
      (D.perfiles ? '<section class="sec">' + selectorPerfil(false) + '</section>' : '') +
      '<section class="sec" aria-labelledby="h-ce"><div class="sec-h"><h2 id="h-ce">Qué vas a conseguir</h2><span class="muted">' + esc(M.nombre) + ' · RA ' + D.ra.n + '</span></div>' +
      '<div class="card pad stack"><p class="muted"><b>Resultado de aprendizaje ' + D.ra.n + '.</b> ' + esc(D.ra.x) + '</p><ul class="ce-list">' +
      D.ce.map(function (c) { return '<li><span class="l">' + esc(c.l) + '</span><span>' + esc(c.x) + (c.ffeoe ? ' <span class="chip sand">FFEOE</span>' : '') + '</span></li>'; }).join('') + '</ul>' +
      (D.notaCe ? '<div class="note info">' + D.notaCe + '</div>' : '') + '</div></section>' +
      '<section class="sec" aria-labelledby="h-pasos"><div class="sec-h"><h2 id="h-pasos">Los pasos</h2><span class="muted">' + hechos() + ' de ' + D.pasos.length + ' terminados</span></div><div class="grid" style="--min:240px">' +
      D.pasos.map(function (p, i) {
        var e = estadoPaso(p);
        return '<a class="card pcard ' + (e === 'hecho' ? 'hecho' : e === 'curso' ? 'curso' : '') + '" href="#/p/' + p.id + '"><span class="num">' + (e === 'hecho' ? '✓' : i + 1) + '</span><b class="t">' + esc(p.t) + '</b><span class="d">' + esc(p.d) + '</span>' +
          '<span class="a">' + (p.ce || []).map(function (c) { return 'CE ' + esc(c); }).join(' · ') + (p.tiempo ? ' · ' + esc(p.tiempo) : '') + ' · ' + { hecho: 'Terminado', curso: 'En curso', no: 'Sin empezar' }[e] + '</span></a>';
      }).join('') + '</div></section>' +
      '<section class="sec" aria-labelledby="h-entrega"><div class="sec-h"><h2 id="h-entrega">Qué entregas</h2></div><div class="grid" style="--min:300px">' +
      '<div class="card pad stack"><span class="ico">' + ic('doc', 22) + '</span><b>' + esc(D.entrega.t) + '</b><p class="muted">' + D.entrega.x + '</p></div>' +
      '<div class="card pad stack"><span class="ico">' + ic('shield', 22) + '</span><b>Tus datos se quedan en este navegador</b><p class="muted">Lo que escribes se guarda solo en este dispositivo. No hay registro ni servidor que lo reciba. En un ordenador compartido, guarda una copia en un archivo y borra tus datos al terminar. ' + (D.privacidad || '') + '</p></div></div></section>' +
      '</div>';
  }

  function pagPaso(p) {
    var i = D.pasos.indexOf(p), ant = D.pasos[i - 1], sig = D.pasos[i + 1], ctx = { n: 0 };
    if (!st.vis[p.id]) { st.vis[p.id] = 1; guarda(); }
    var e = estadoPaso(p);
    return '<div class="wrap mbody">' + railHtml(p.id) + '<div class="mmain">' +
      '<header class="steph"><span class="k">Paso ' + (i + 1) + ' de ' + D.pasos.length + (p.ce && p.ce.length ? ' · CE ' + p.ce.join(', ') : '') + (p.tiempo ? ' · ' + esc(p.tiempo) : '') + '</span><h1>' + esc(p.t) + '</h1>' +
      (p.intro ? '<p class="muted" style="font-size:1.08rem">' + C.txt(p.intro) + '</p>' : '') + '</header>' +
      (D.perfiles ? selectorPerfil(true) : '') +
      p.bloques.map(function (b) { return bloque(b, ctx); }).join('') +
      '<div class="note ' + (e === 'hecho' ? 'ok' : 't') + '" data-estado="' + p.id + '">' + avisoEstado(p) + '</div>' +
      '<div class="navstep">' + (ant ? '<a class="btn ghost" href="#/p/' + ant.id + '">' + ic('arrowl', 18) + 'Anterior</a>' : '<a class="btn ghost" href="#/">' + ic('home', 18) + 'Inicio</a>') +
      '<span class="small muted" id="guardado" aria-live="polite">Se guarda solo en este navegador</span>' +
      (sig ? '<a class="btn" href="#/p/' + sig.id + '">Siguiente: ' + esc(sig.t) + ic('arrow', 18) + '</a>' : '<a class="btn" href="#/cuaderno">' + ic('doc', 18) + 'Ver mi cuaderno</a>') + '</div></div></div>';
  }
  function avisoEstado(p) {
    var cs = campos(p).filter(function (f) { return !f.opc; }), ll = cs.filter(lleno).length;
    if (!cs.length) return 'Este paso no tiene campos que rellenar.';
    if (ll === cs.length) return '<b>Paso terminado.</b> Puedes seguir mejorando tus respuestas cuando quieras.';
    return '<b>' + ll + ' de ' + cs.length + ' apartados completos.</b> Los apartados con varias filas cuentan cuando llegas al mínimo y rellenas todas las columnas obligatorias.';
  }

  /* ---------- mi cuaderno: documento para imprimir o guardar en PDF ---------- */
  function docValor(f) {
    var v = R[f.k], vacio = '<p class="vacio">Sin responder.</p>';
    switch (f.t) {
      case 'area': case 'texto': case 'sel': case 'radio': return v && String(v).trim() ? '<div class="resp">' + esc(v) + '</div>' : vacio;
      case 'chk': return v && v.length ? '<ul>' + v.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : vacio;
      case 'escala': v = v || {}; return '<table class="dt"><tbody>' + f.items.map(function (it, i) { return '<tr><td>' + C.txt(it) + '</td><td style="width:30%">' + (v[i] != null ? esc(f.niv[v[i]]) : '—') + '</td></tr>'; }).join('') + '</tbody></table>';
      case 'filas':
        var rs = (v || []).filter(function (r) { return r && Object.keys(r).some(function (k) { return String(r[k]).trim() !== ''; }); });
        if (!rs.length) return vacio;
        return '<table class="dt"><thead><tr><th>#</th>' + f.cols.map(function (c) { return '<th>' + esc(plano(c.l)) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          rs.map(function (r, i) { return '<tr><td>' + (i + 1) + '</td>' + f.cols.map(function (c) { return '<td>' + esc(r[c.k] || '') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
      case 'test': case 'clas': return '<p>' + puntos(f) + '</p>';
      case 'rub':
        v = v || {};
        return '<table class="dt"><thead><tr><th>Criterio</th><th>Nivel</th></tr></thead><tbody>' + f.crit.map(function (c, i) { return '<tr><td>' + C.txt(c.c) + '</td><td>' + (v[i] != null ? '<b>' + esc(f.niv[v[i]]) + '.</b> ' + C.txt(c.d[v[i]]) : '—') + '</td></tr>'; }).join('') + '</tbody></table><p>' + puntosRub(f) + '</p>';
      default: return '';
    }
  }
  function descargaPDF() {
    var doc = $('.doc'), nom = ($('#nombre') || {}).value || '';
    if (!doc) return;
    if (!window.CampusPDF) { toast('No se ha podido crear el PDF. Pulsa «Imprimir» y elige «Guardar como PDF».'); return; }
    try {
      var r = window.CampusPDF.desdeElemento(doc, { titulo: D.titulo, archivo: window.CampusPDF.nombreArchivo(D.titulo + (nom.trim() ? ' ' + nom.trim() : '')) });
      toast('PDF descargado (' + r.paginas + (r.paginas === 1 ? ' página' : ' páginas') + '). Búscalo en tu carpeta de descargas.');
    } catch (e) { toast('No se ha podido crear el PDF. Pulsa «Imprimir» y elige «Guardar como PDF».'); }
  }
  function pagCuaderno() {
    var secs = D.pasos.map(function (p, i) {
      var acts = p.bloques.filter(function (b) { return (b.t === 'act' || (b.t === 'vista' && b.doc)) && visible(b); });
      if (!acts.length) return '';
      return '<section class="sec-doc"><h2>' + (i + 1) + '. ' + esc(p.t) + (p.ce && p.ce.length ? ' <span class="small muted">(CE ' + p.ce.join(', ') + ')</span>' : '') + '</h2>' +
        acts.map(function (b) {
          if (b.t === 'vista') return '<div>' + vista(b.v) + '</div>';
          var cs = (b.campos || []).filter(function (f) { return f.t !== 'crono' && visible(f) && !f.noDoc; });
          if (!cs.length) return '';
          return '<h3>' + C.txt(b.h) + '</h3>' + cs.map(function (f) { return (f.l && f.t !== 'test' && f.t !== 'clas' ? '<p class="small"><b>' + C.txt(f.l) + '</b></p>' : '') + docValor(f); }).join('');
        }).join('') + '</section>';
    }).join('');
    var tot = hechos();
    return '<div class="wrap" style="padding-top:26px;padding-bottom:40px"><div class="stack">' +
      '<div class="card pad stack no-print"><h1 style="font-size:1.8rem">Mi cuaderno</h1><p>Aquí se reúne todo lo que has escrito. Para entregarlo, <b>descárgalo en PDF</b> y entrégalo por Classroom.</p>' +
      '<p class="small muted">' + tot + ' de ' + D.pasos.length + ' pasos terminados.' + (tot < D.pasos.length ? ' Puedes descargarlo antes de terminar, pero lo que falte aparecerá como «Sin responder».' : '') + '</p>' +
      '<div class="field" style="max-width:420px"><label for="nombre">Tu nombre para el PDF (opcional, no se guarda)</label><input type="text" id="nombre" autocomplete="off" placeholder="Nombre y apellidos"></div>' +
      (D.perfiles ? selectorPerfil(true) + (!st.perfil ? '<div class="note warn"><b>Elige tu ciclo antes de descargar el PDF.</b><span>Así en tu cuaderno solo aparecerán los casos de tu sector.</span></div>' : '') : '') +
      '<div class="row"><button type="button" class="btn" data-accion="pdf">' + ic('download', 18) + 'Descargar en PDF</button>' +
      '<button type="button" class="btn ghost" data-accion="imprimir">' + ic('print', 18) + 'Imprimir</button>' +
      '<button type="button" class="btn ghost" data-accion="exportar">' + ic('download', 18) + 'Guardar copia en un archivo</button>' +
      '<label class="btn ghost" for="importar" style="cursor:pointer">' + ic('upload', 18) + 'Recuperar desde un archivo</label><input type="file" id="importar" accept="application/json,.json" class="sr">' +
      '</div><div class="row" id="zona-borrar"><button type="button" class="btn danger sm" data-accion="borrar">' + ic('trash', 16) + 'Borrar mis respuestas de este navegador</button></div></div>' +
      '<article class="doc"><header><span class="small muted">Campus FOL FP · ' + esc(M.largo) + ' · UD ' + D.ud.n + ' · ' + esc(D.ud.t) + '</span><h1>' + esc(D.titulo) + '</h1>' +
      '<p><b>Nombre:</b> <span id="nombre-doc">______________________________</span>' + (D.perfiles ? ' · <b>Ciclo:</b> ' + esc(nombrePerfil(st.perfil) || '______________') : '') + '</p>' +
      '<p class="small muted">RA ' + D.ra.n + ' · CE ' + D.ce.map(function (c) { return c.l; }).join(', ') + '</p></header>' + secs +
      '<p class="small muted">Documento generado desde Campus FOL FP. Las respuestas son del alumno o alumna; el recurso solo las ordena.</p></article></div></div>';
  }

  /* ---------- créditos, fuentes y datos ---------- */
  function pagInfo() {
    return '<div class="wrap" style="padding-top:26px;padding-bottom:40px"><div class="stack" style="max-width:860px">' +
      '<h1 style="font-size:1.9rem">Créditos, fuentes y tus datos</h1>' +
      '<div class="card pad stack"><h2 style="font-size:1.2rem">Tus datos</h2><p>Este cuaderno funciona entero en tu navegador. <b>No hay cuentas, ni registro, ni servidor que reciba lo que escribes.</b> Tus respuestas se guardan en el almacenamiento local de este navegador (localStorage), en este dispositivo. Tu profesora no puede verlas desde otro ordenador: por eso entregas el PDF en Classroom.</p>' +
      '<ul><li>En un ordenador compartido, guarda una copia en un archivo y, al terminar, borra tus respuestas desde «Mi cuaderno».</li><li>No escribas datos de otras personas ni información privada que no quieras compartir (salud, familia, situación económica…).</li><li>Si borras los datos del navegador o usas el modo privado, perderás lo guardado.</li></ul></div>' +
      (D.fuentes ? '<div class="card pad stack"><h2 style="font-size:1.2rem">Fuentes oficiales que se citan</h2><p class="small muted">Los enlaces llevan a páginas oficiales. Su contenido puede cambiar: consulta siempre la versión vigente.</p><ul class="links">' +
        D.fuentes.map(function (f) { return '<li><a href="' + esc(f.u) + '" target="_blank" rel="noopener">' + esc(f.x) + '<span class="sr"> (se abre en otra pestaña)</span></a>' + (f.d ? ' — <span class="small muted">' + esc(f.d) + '</span>' : '') + '</li>'; }).join('') + '</ul></div>' : '') +
      '<div class="card pad stack"><h2 style="font-size:1.2rem">Autoría</h2><p>Recurso elaborado con inteligencia artificial (Claude, de Anthropic) bajo la dirección, selección y revisión de Carmen Gálvez Extremera, a partir de su programación didáctica de ' + esc(M.largo) + '.</p>' +
      '<ul><li>Textos, actividades, casos y ejemplos: creados para este recurso. Las empresas, personas y situaciones de los ejemplos son ficticias.</li><li>Ilustraciones e iconos dibujados con código para este recurso. No se usan imágenes, vídeos ni materiales de terceros.</li><li>Tipografías Sora e Inter, con licencia SIL Open Font License 1.1, alojadas en el campus.</li>' +
      '<li>Condiciones generales: <a href="../../../index.html#/autoria">Autoría, propiedad intelectual y condiciones de uso</a>.</li></ul></div>' +
      (D.docente ? '<details class="card pad ej" style="border-style:solid"><summary>Guía para el profesorado</summary><div class="txt stack" style="gap:8px">' + D.docente + '</div></details>' : '') +
      '<p><a class="btn ghost" href="#/">' + ic('arrowl', 18) + 'Volver al inicio del cuaderno</a></p></div></div>';
  }

  /* ---------- rutas ---------- */
  function render() {
    paraCronos();
    var h = location.hash || '#/', main = $('#main'), m;
    if (h === '#/' || h === '#') main.innerHTML = portada();
    else if ((m = h.match(/^#\/p\/([\w-]+)$/))) {
      var p = D.pasos.filter(function (x) { return x.id === m[1]; })[0];
      if (!p) { main.innerHTML = '<div class="wrap" style="padding:40px 24px"><h1>No encontramos este paso</h1><p><a href="#/">Vuelve al inicio del cuaderno</a>.</p></div>'; }
      else { main.innerHTML = pagPaso(p); st.last = h; guarda(); }
    } else if (h === '#/cuaderno') main.innerHTML = pagCuaderno();
    else if (h === '#/info') main.innerHTML = pagInfo();
    else main.innerHTML = '<div class="wrap" style="padding:40px 24px"><h1>No encontramos esta página</h1><p><a href="#/">Vuelve al inicio del cuaderno</a>.</p></div>';
    cabecera();
    document.title = D.titulo + ' · Campus FOL FP';
    window.scrollTo(0, 0);
    var t = main.querySelector('h1'); if (t) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
  }

  /* ---------- actualizar tras cada cambio ---------- */
  var tVista;
  function actualiza(k) {
    guarda();
    var cnt = $('[data-cnt="' + k + '"]');
    if (cnt) { var f = buscaCampo(k); if (f) cnt.innerHTML = cuenta(R[k], f.min); }
    var p = pasoActual();
    if (p) {
      var rail = $('.rail'); if (rail) { var tmp = document.createElement('div'); tmp.innerHTML = railHtml(p.id); rail.innerHTML = tmp.firstChild.innerHTML; }
      var es = $('[data-estado="' + p.id + '"]'); if (es) { es.innerHTML = avisoEstado(p); es.className = 'note ' + (estadoPaso(p) === 'hecho' ? 'ok' : 't'); }
    }
    var tools = $('.tools a[href="#/cuaderno"]'); if (tools) tools.innerHTML = ic('doc', 18) + 'Mi cuaderno · ' + hechos() + ' de ' + D.pasos.length;
    clearTimeout(tVista);
    tVista = setTimeout(function () { $$('.vista[data-v]').forEach(function (el) { el.innerHTML = vista(el.getAttribute('data-v')); }); }, 200);
  }
  function pasoActual() { var m = (location.hash || '').match(/^#\/p\/([\w-]+)$/); return m ? D.pasos.filter(function (x) { return x.id === m[1]; })[0] : null; }
  function buscaCampo(k) {
    var r = null;
    D.pasos.forEach(function (p) { p.bloques.forEach(function (b) { (b.campos || []).forEach(function (f) { if (f.k === k) r = f; }); }); });
    return r;
  }

  function alCambiar(e) {
    var el = e.target;
    if (el.id === 'nombre') { var nd = $('#nombre-doc'); if (nd) nd.textContent = el.value.trim() || '______________________________'; return; }
    if (el.hasAttribute('data-f')) {
      var k = el.getAttribute('data-f'), i = +el.getAttribute('data-i'), c = el.getAttribute('data-c');
      var f0 = buscaCampo(k), arr = R[k] = R[k] || [];
      while (arr.length < Math.max(i + 1, (f0 && (f0.ini || f0.min)) || 1)) arr.push({});
      arr[i] = arr[i] || {}; arr[i][c] = el.value;
      actualiza(k); return;
    }
    if (!el.hasAttribute('data-k')) return;
    var key = el.getAttribute('data-k'), f = buscaCampo(key); if (!f) return;
    if (f.t === 'chk') { R[key] = $$('input[data-k="' + key + '"]:checked').map(function (x) { return x.value; }); }
    else if (f.t === 'escala' || f.t === 'rub') { R[key] = R[key] || {}; R[key][+el.getAttribute('data-i')] = +el.value; }
    else if (f.t === 'test' || f.t === 'clas') {
      R[key] = R[key] || [];
      var idx = +el.getAttribute('data-i');
      if (el.value === '') R[key][idx] = null; else R[key][idx] = +el.value;
      var box = el.closest(f.t === 'test' ? '.q' : '.it');
      if (box) { var tmp = document.createElement('div'); tmp.innerHTML = f.t === 'test' ? pregunta(f, idx) : clasItem(f, idx); var nuevo = tmp.firstChild; box.parentNode.replaceChild(nuevo, box); var foco = $('[data-k="' + key + '"][data-i="' + idx + '"]' + (f.t === 'test' ? '[value="' + el.value + '"]' : ''), nuevo); if (foco) foco.focus(); }
      var sc = $('[data-score="' + key + '"]'); if (sc) sc.innerHTML = puntos(f);
    } else { R[key] = el.value; }
    if (f.t === 'rub') {
      var tb = $('[data-rub="' + key + '"] .tw'); if (tb) { $$('input[name="' + el.name + '"]', tb).forEach(function (x) { x.closest('td').classList.toggle('sel', x.checked); }); }
      var sr = $('[data-score="' + key + '"]'); if (sr) sr.innerHTML = puntosRub(f);
    }
    actualiza(key);
  }

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.tagName === 'SELECT' || t.type === 'radio' || t.type === 'checkbox') return;
    if (t.closest('#main')) alCambiar(e);
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 'importar') { importar(e.target); return; }
    if (e.target.closest('#main') && (e.target.tagName === 'SELECT' || e.target.type === 'radio' || e.target.type === 'checkbox')) alCambiar(e);
  });
  document.addEventListener('click', function (e) {
    var b;
    if ((b = e.target.closest('[data-perfil]'))) {
      st.perfil = b.getAttribute('data-perfil'); guarda();
      var y = window.scrollY; render(); window.scrollTo(0, y);
      toast('Ciclo elegido: ' + nombrePerfil(st.perfil)); return;
    }
    if ((b = e.target.closest('[data-add]'))) {
      var k = b.getAttribute('data-add'), f = buscaCampo(k), arr = R[k] = R[k] || [];
      while (arr.length < (f.ini || f.min || 1)) arr.push({});
      if (arr.length < (f.max || 12)) arr.push({});
      guarda(); repintaFilas(f, arr.length - 1); actualiza(k); return;
    }
    if ((b = e.target.closest('[data-del]'))) {
      var kd = b.getAttribute('data-del'), fd = buscaCampo(kd), ad = R[kd] = R[kd] || [];
      while (ad.length < (fd.ini || fd.min || 1)) ad.push({});
      ad.splice(+b.getAttribute('data-i'), 1);
      guarda(); repintaFilas(fd, Math.max(0, +b.getAttribute('data-i') - 1)); actualiza(kd); toast('Fila quitada'); return;
    }
    if ((b = e.target.closest('[data-cr]'))) {
      var id = b.getAttribute('data-id'), c = cronos[id];
      if (b.getAttribute('data-cr') === 'reset') { clearInterval(c.t); c.t = null; c.resto = c.total; pintaCrono(id); return; }
      if (c.t) { clearInterval(c.t); c.t = null; }
      else {
        if (c.resto <= 0) c.resto = c.total;
        c.t = setInterval(function () { c.resto--; if (c.resto <= 0) { clearInterval(c.t); c.t = null; toast('¡Tiempo!'); } pintaCrono(id); }, 1000);
      }
      pintaCrono(id); return;
    }
    if ((b = e.target.closest('[data-accion]'))) {
      var a = b.getAttribute('data-accion');
      if (a === 'imprimir') window.print();
      if (a === 'pdf') descargaPDF();
      else if (a === 'exportar') exportar();
      else if (a === 'borrar') {
        $('#zona-borrar').innerHTML = '<span><b>¿Seguro?</b> Se borrarán todas tus respuestas de este cuaderno en este navegador. No se puede deshacer.</span>' +
          '<button type="button" class="btn danger sm" data-accion="borrar-si">Sí, borrar</button><button type="button" class="btn ghost sm" data-accion="borrar-no">Cancelar</button>';
      } else if (a === 'borrar-no') render();
      else if (a === 'borrar-si') {
        try { localStorage.removeItem(KEY); } catch (er) { /* sin almacenamiento */ }
        st = vacio(); R = st.r; render(); toast('Respuestas borradas de este navegador');
      }
    }
  });
  function repintaFilas(f, foco) {
    var box = $('[data-filas="' + f.k + '"]'); if (!box) return;
    var y = window.scrollY; box.innerHTML = filas(f); window.scrollTo(0, y);
    var el = $('[data-i="' + foco + '"][data-f="' + f.k + '"]', box); if (el) el.focus({ preventScroll: true });
  }
  function exportar() {
    var data = JSON.stringify({ app: 'campusfp-cuaderno', id: D.id, v: 1, perfil: st.perfil, r: R, vis: st.vis }, null, 1);
    var blob = new Blob([data], { type: 'application/json' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'copia-' + D.id + '.json';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast('Copia descargada en tu dispositivo');
  }
  function importar(inp) {
    var file = inp.files && inp.files[0]; if (!file) return;
    if (file.size > 1048576) { toast('El archivo es demasiado grande.'); return; }
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var d = JSON.parse(rd.result);
        if (!d || d.app !== 'campusfp-cuaderno' || d.id !== D.id || typeof d.r !== 'object' || d.r === null) throw new Error('no');
        st = { v: 1, id: D.id, r: d.r, vis: d.vis || {}, perfil: typeof d.perfil === 'string' ? d.perfil : '', last: '' }; R = st.r; guarda(); render();
        toast('Copia recuperada');
      } catch (er) { toast('Ese archivo no es una copia de este cuaderno.'); }
    };
    rd.readAsText(file);
  }

  window.addEventListener('hashchange', render);
  document.addEventListener('DOMContentLoaded', function () { pie(); render(); });
})();
