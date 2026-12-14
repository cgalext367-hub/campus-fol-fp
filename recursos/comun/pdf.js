/* Campus FOL FP · Descarga directa en PDF, sin librerías externas.
   Convierte una parte de la página (cuaderno, dossier, informe, planificador…) en un archivo .pdf
   con texto real (Helvetica, codificación WinAnsi), tablas, listas, saltos de página y pie con
   el número de página. Todo ocurre en el navegador: no se envía nada a ningún servidor.

   Uso:
     CampusPDF.desdeElemento(elemento, { titulo: 'Mi cuaderno', archivo: 'mi-cuaderno.pdf' });
     var d = CampusPDF.documento({ titulo: 'Mi plan' });
     d.h1('Mi plan semanal'); d.p('Texto'); d.lista(['uno', 'dos']); d.tabla([['A', 'B'], ['1', '2']], { cabecera: true });
     d.descargar('mi-plan.pdf');
*/
(function () {
  'use strict';

  /* ---------- métricas de Helvetica y Helvetica-Bold (anchos en milésimas de em) ---------- */
  function rep(v, n) { var a = []; for (var i = 0; i < n; i++) a.push(v); return a; }
  var BAJO = {
    r: [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278].concat(rep(556, 10), [278, 278, 584, 584, 584, 556, 1015,
      667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611,
      278, 278, 278, 469, 556, 333,
      556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500,
      334, 260, 334, 584]),
    b: [278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278].concat(rep(556, 10), [333, 333, 584, 584, 584, 611, 975,
      722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611,
      333, 278, 333, 584, 556, 333,
      556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500,
      389, 280, 389, 584])
  };
  var ALTO = {
    r: [278, 333, 556, 556, 556, 556, 260, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400, 584, 333, 333, 333, 556, 537, 278, 333, 333, 365, 556, 834, 834, 834, 611]
      .concat(rep(667, 6), [1000, 722], rep(667, 4), rep(278, 4), [722, 722], rep(778, 5), [584, 778], rep(722, 4), [667, 667, 611],
        rep(556, 6), [889, 500], rep(556, 4), rep(278, 4), [556, 556], rep(556, 5), [584, 611], rep(556, 4), [500, 556, 500]),
    b: [278, 333, 556, 556, 556, 556, 280, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400, 584, 333, 333, 333, 611, 556, 278, 333, 333, 365, 556, 834, 834, 834, 611]
      .concat(rep(722, 6), [1000, 722], rep(667, 4), rep(278, 4), [722, 722], rep(778, 5), [584, 778], rep(722, 4), [667, 667, 611],
        rep(556, 6), [889, 556], rep(556, 4), rep(278, 4), [611, 611], rep(611, 5), [584, 611], rep(611, 4), [556, 611, 556])
  };
  /* Caracteres de WinAnsi entre 128 y 159: código Unicode → [byte, ancho normal, ancho negrita] */
  var WIN = {
    0x20AC: [128, 556, 556], 0x201A: [130, 222, 278], 0x0192: [131, 556, 556], 0x201E: [132, 333, 500], 0x2026: [133, 1000, 1000],
    0x2020: [134, 556, 556], 0x2021: [135, 556, 556], 0x02C6: [136, 333, 333], 0x2030: [137, 1000, 1000], 0x0160: [138, 667, 667],
    0x2039: [139, 333, 333], 0x0152: [140, 1000, 1000], 0x017D: [142, 611, 611], 0x2018: [145, 222, 278], 0x2019: [146, 222, 278],
    0x201C: [147, 333, 500], 0x201D: [148, 333, 500], 0x2022: [149, 350, 350], 0x2013: [150, 556, 556], 0x2014: [151, 1000, 1000],
    0x02DC: [152, 333, 333], 0x2122: [153, 1000, 1000], 0x0161: [154, 500, 556], 0x203A: [155, 333, 333], 0x0153: [156, 944, 944],
    0x017E: [158, 500, 500], 0x0178: [159, 667, 667]
  };
  /* Lo que la fuente estándar no tiene se sustituye por algo equivalente */
  var SUST = {
    0x2192: '->', 0x2190: '<-', 0x2191: '^', 0x2193: 'v', 0x21D2: '=>', 0x2713: 'v', 0x2714: 'v', 0x2717: 'x', 0x2718: 'x', 0x2605: '*', 0x2606: '*',
    0x2248: '~', 0x2264: '<=', 0x2265: '>=', 0x2212: '-', 0x2010: '-', 0x2011: '-', 0x2009: ' ', 0x202F: ' ', 0x2007: ' ', 0x2002: ' ', 0x2003: ' ',
    0x200B: '', 0x200C: '', 0x200D: '', 0xFE0F: '', 0x25BA: '>', 0x25B8: '>', 0x25CF: '•', 0x25CB: 'o', 0x25A1: '[ ]', 0x25A0: '•',
    0x2032: "'", 0x2033: '"', 0x00AD: ''
  };

  /* Texto Unicode → lista de códigos WinAnsi */
  function codigos(s) {
    var out = [];
    for (var ch of String(s)) {
      var u = ch.codePointAt(0);
      if (u === 9) { out.push(32); continue; }
      if ((u >= 32 && u <= 126) || (u >= 160 && u <= 255)) out.push(u);
      else if (WIN[u]) out.push(WIN[u][0]);
      else if (SUST[u] != null) { for (var c of SUST[u]) { var v = c.codePointAt(0); out.push(WIN[v] ? WIN[v][0] : v); } }
      else if (u > 0xFFFF || (u >= 0x2600 && u <= 0x27BF) || (u >= 0x1F000)) { /* emojis y símbolos: se omiten */ }
      else if (u >= 32) out.push(63); /* «?» */
    }
    return out;
  }
  var INV = {}; Object.keys(WIN).forEach(function (k) { INV[WIN[k][0]] = WIN[k]; });
  function anchoCod(c, negrita) {
    var t = negrita ? 'b' : 'r';
    if (c >= 32 && c <= 126) return BAJO[t][c - 32];
    if (c >= 160 && c <= 255) return ALTO[t][c - 160];
    if (INV[c]) return INV[c][negrita ? 2 : 1];
    return 556;
  }
  function ancho(s, tam, negrita) {
    var cs = codigos(s), w = 0;
    for (var i = 0; i < cs.length; i++) w += anchoCod(cs[i], negrita);
    return w * tam / 1000;
  }
  function cadenaPDF(s) {
    var cs = codigos(s), o = '';
    for (var i = 0; i < cs.length; i++) {
      var c = cs[i];
      if (c === 40 || c === 41 || c === 92) o += '\\' + String.fromCharCode(c);
      else if (c < 32 || c > 126) o += '\\' + ('00' + c.toString(8)).slice(-3);
      else o += String.fromCharCode(c);
    }
    return '(' + o + ')';
  }
  function utf16hex(s) {
    var h = 'FEFF';
    for (var i = 0; i < s.length; i++) h += ('000' + s.charCodeAt(i).toString(16)).slice(-4).toUpperCase();
    return '<' + h + '>';
  }
  function num(n) { return (Math.round(n * 100) / 100).toString(); }
  function color(c) { return num(c[0]) + ' ' + num(c[1]) + ' ' + num(c[2]); }

  /* ---------- página ---------- */
  var PW = 595.28, PH = 841.89, MX = 52, MT = 58, MB = 62, ANCHO = PW - 2 * MX;
  var NEGRO = [0.13, 0.14, 0.17], GRIS = [0.42, 0.44, 0.48];

  function run(t, o) { o = o || {}; return { t: t, b: !!o.b, i: !!o.i, c: o.c || NEGRO, s: o.s || 0 }; }

  /* ---------- maquetación ---------- */
  function maquetar(bloques, opt) {
    var paginas = [], ops, y;
    function nueva() { ops = []; paginas.push(ops); y = PH - MT; }
    nueva();
    function cabe(h) { return y - h >= MB; }

    function partirLineas(runs, maxw, base) {
      var lineas = [], linea = [], lw = 0, hayEsp = false;
      maxw += 0.01;   /* tolerancia de redondeo: una palabra que cabe justa no se parte */
      function cierra() { lineas.push({ segs: linea, w: lw }); linea = []; lw = 0; hayEsp = false; }
      runs.forEach(function (r) {
        var tam = r.s || base, partes = String(r.t).split(/(\n|[ \t]+)/);
        partes.forEach(function (p) {
          if (p === '') return;
          if (p === '\n') { cierra(); return; }
          if (/^[ \t]+$/.test(p)) { if (linea.length) hayEsp = true; return; }
          var esp = hayEsp ? ancho(' ', tam, r.b) : 0, w = ancho(p, tam, r.b);
          if (linea.length && lw + esp + w > maxw) { cierra(); esp = 0; }
          while (w > maxw) { /* palabra más larga que la línea: se corta */
            var corte = p.length;
            while (corte > 1 && ancho(p.slice(0, corte), tam, r.b) > maxw - lw) corte--;
            linea.push({ t: p.slice(0, corte), r: r, tam: tam, x: lw, w: ancho(p.slice(0, corte), tam, r.b) });
            lw += ancho(p.slice(0, corte), tam, r.b); cierra(); p = p.slice(corte); w = ancho(p, tam, r.b);
          }
          linea.push({ t: (esp ? ' ' : '') + p, r: r, tam: tam, x: lw, w: esp + w });
          lw += esp + w; hayEsp = false;
        });
      });
      if (linea.length) cierra();
      return lineas;
    }
    function altoLinea(l, base) { var m = base; l.segs.forEach(function (s) { if (s.tam > m) m = s.tam; }); return m * 1.32; }
    function pintaLinea(l, x, yb) {
      var o = '';
      l.segs.forEach(function (s) {
        var f = s.r.b ? (s.r.i ? 'F4' : 'F2') : (s.r.i ? 'F3' : 'F1');
        o += 'BT /' + f + ' ' + num(s.tam) + ' Tf ' + color(s.r.c) + ' rg ' + num(x + s.x) + ' ' + num(yb) + ' Td ' + cadenaPDF(s.t) + ' Tj ET\n';
      });
      ops.push(o);
    }

    function texto(b, sig) {
      var base = b.tam || 10, ind = b.ind || 0, bul = b.vineta, negB = !!(b.runs[0] && b.runs[0].b);
      var bw = bul ? Math.max(14, ancho(bul, base, negB) + 5) : 0;   /* la viñeta o el número («3.2.1.») ocupa lo que mide */
      var xt = MX + ind + bw, maxw = ANCHO - ind - bw;
      var lineas = partirLineas(b.runs, maxw, base);
      if (!lineas.length) return;
      var antes = b.antes != null ? b.antes : 0;
      if (y < PH - MT - 1) y -= antes;
      var hTot = 0; lineas.forEach(function (l) { hTot += altoLinea(l, base); });
      var hMin = Math.min(hTot, altoLinea(lineas[0], base) * (lineas.length > 1 ? 2 : 1));
      if (b.titulo) { /* un título no se queda solo al final de la página */
        var extra = 0;
        if (sig && sig.runs) extra = (sig.tam || 10) * 1.32 * (sig.titulo ? 1 : 2) + (sig.antes || 0) + (sig.titulo ? 10 * 1.32 * 2 + 6 : 0);
        else if (sig && sig.k === 'tabla') extra = 40;
        if (!cabe(hTot + extra)) nueva();
      } else if (!cabe(hMin)) nueva();
      lineas.forEach(function (l, i) {
        var h = altoLinea(l, base);
        if (!cabe(h)) nueva();
        y -= h;
        var yb = y + h * 0.24;
        if (i === 0 && bul) {
          var rb = run(bul, { c: b.runs[0] ? b.runs[0].c : NEGRO, b: negB });
          pintaLinea({ segs: [{ t: bul, r: rb, tam: base, x: 0, w: 0 }] }, MX + ind, yb);
        }
        pintaLinea(l, xt, yb);
      });
      if (b.raya) { ops.push(color(b.raya) + ' RG 1.2 w ' + num(MX + ind) + ' ' + num(y - 3) + ' m ' + num(MX + ANCHO) + ' ' + num(y - 3) + ' l S\n'); y -= 4; }
      y -= (b.despues != null ? b.despues : base * 0.45);
    }

    function tabla(b) {
      var filas = b.filas.filter(function (f) { return f.celdas.length; });
      if (!filas.length) return;
      var n = 0; filas.forEach(function (f) { if (f.celdas.length > n) n = f.celdas.length; });
      var tam = b.tam || 8.8, pad = 4, lh = tam * 1.3, ind = b.ind || 0, disp = ANCHO - ind;
      /* anchos: según el contenido de cada columna, con un mínimo, y ocupando todo el ancho */
      var nat = [], minw = [];
      for (var c = 0; c < n; c++) { nat[c] = 0; minw[c] = 0; }
      filas.forEach(function (f) {
        f.celdas.forEach(function (cel, c) {
          var tot = 0, palabraMax = 0;
          cel.runs.forEach(function (r) {
            String(r.t).split('\n').forEach(function (seg) { tot = Math.max(tot, ancho(seg, tam, r.b || f.cab)); });
            String(r.t).split(/\s+/).forEach(function (p) { palabraMax = Math.max(palabraMax, ancho(p, tam, r.b || f.cab)); });
          });
          nat[c] = Math.max(nat[c], Math.min(tot, disp)); minw[c] = Math.max(minw[c], Math.min(palabraMax, 90));
        });
      });
      var base = minw.map(function (v) { return Math.max(v, 18) + 2 * pad + 1; });
      var deseo = nat.map(function (v, c) { return Math.max(v + 2 * pad, base[c]); });
      var sumaBase = base.reduce(function (a, v) { return a + v; }, 0), sumaDeseo = deseo.reduce(function (a, v) { return a + v; }, 0);
      var w;
      if (sumaDeseo <= disp) w = deseo.map(function (v) { return v * disp / sumaDeseo; });
      else if (sumaBase >= disp) w = base.map(function (v) { return v * disp / sumaBase; });
      else {
        var libre = disp - sumaBase, extra = sumaDeseo - sumaBase;
        w = base.map(function (v, c) { return v + (deseo[c] - v) * libre / extra; });
      }
      var cab = filas[0].cab ? filas[0] : null;
      function lineasFila(f) {
        return f.celdas.map(function (cel, c) {
          var rs = cel.runs.map(function (r) { return { t: r.t, b: r.b || f.cab, i: r.i, c: r.c, s: tam }; });
          return partirLineas(rs, w[c] - 2 * pad, tam);
        });
      }
      function pintaFila(f, ls, desde, cuantas) {
        var h = cuantas * lh + 2 * pad, x = MX + ind;
        if (f.cab) ops.push('0.93 0.94 0.95 rg ' + num(x) + ' ' + num(y - h) + ' ' + num(disp) + ' ' + num(h) + ' re f\n');
        for (var c = 0; c < n; c++) {
          ops.push('0.72 0.74 0.77 RG 0.6 w ' + num(x) + ' ' + num(y - h) + ' ' + num(w[c]) + ' ' + num(h) + ' re S\n');
          var lc = (ls[c] || []).slice(desde, desde + cuantas);
          lc.forEach(function (l, i) { pintaLinea(l, x + pad, y - pad - (i + 1) * lh + lh * 0.26); });
          x += w[c];
        }
        y -= h;
      }
      if (b.antes) y -= b.antes;
      var lsCab = cab ? lineasFila(cab) : null, altoCab = 0;
      if (cab) { lsCab.forEach(function (l) { altoCab = Math.max(altoCab, l.length); }); altoCab = altoCab * lh + 2 * pad; }
      filas.forEach(function (f, fi) {
        var ls = lineasFila(f), max = 0; ls.forEach(function (l) { max = Math.max(max, l.length); });
        if (!max) max = 1;
        var desde = 0;
        while (desde < max) {
          var cabenLineas = Math.floor((y - MB - 2 * pad) / lh);
          var minimo = Math.min(max - desde, 2);
          if (cabenLineas < minimo) {
            nueva();
            if (cab && f !== cab) { var mc = 0; lsCab.forEach(function (l) { mc = Math.max(mc, l.length); }); pintaFila(cab, lsCab, 0, mc || 1); }
            cabenLineas = Math.floor((y - MB - 2 * pad) / lh);
          }
          var cuantas = Math.min(max - desde, cabenLineas);
          pintaFila(f, ls, desde, cuantas);
          desde += cuantas;
        }
      });
      y -= b.despues != null ? b.despues : 8;
    }

    bloques.forEach(function (b, i) {
      if (b.k === 'salto') { if (y < PH - MT - 1) nueva(); return; }
      if (b.k === 'tabla') return tabla(b);
      if (b.k === 'raya') { if (!cabe(10)) nueva(); y -= 4; ops.push('0.8 0.81 0.83 RG 0.6 w ' + num(MX) + ' ' + num(y) + ' m ' + num(MX + ANCHO) + ' ' + num(y) + ' l S\n'); y -= 8; return; }
      texto(b, bloques[i + 1]);
    });

    /* pie de página */
    var tot = paginas.length, pie = opt.pie || 'Campus FOL FP';
    paginas.forEach(function (p, i) {
      var t = 'Página ' + (i + 1) + ' de ' + tot;
      p.push('0.85 0.86 0.88 RG 0.5 w ' + num(MX) + ' ' + num(MB - 22) + ' m ' + num(MX + ANCHO) + ' ' + num(MB - 22) + ' l S\n');
      p.push('BT /F1 7.5 Tf ' + color(GRIS) + ' rg ' + num(MX) + ' ' + num(MB - 34) + ' Td ' + cadenaPDF(pie.length > 95 ? pie.slice(0, 94) + '…' : pie) + ' Tj ET\n');
      p.push('BT /F1 7.5 Tf ' + color(GRIS) + ' rg ' + num(MX + ANCHO - ancho(t, 7.5)) + ' ' + num(MB - 34) + ' Td ' + cadenaPDF(t) + ' Tj ET\n');
    });
    return paginas;
  }

  /* ---------- archivo PDF ---------- */
  function generar(bloques, opt) {
    opt = opt || {};
    var paginas = maquetar(bloques, opt), objs = [];
    function obj(s) { objs.push(s); return objs.length; }
    var cat = obj(''), pags = obj('');
    var fuentes = ['Helvetica', 'Helvetica-Bold', 'Helvetica-Oblique', 'Helvetica-BoldOblique'].map(function (f) {
      return obj('<< /Type /Font /Subtype /Type1 /BaseFont /' + f + ' /Encoding /WinAnsiEncoding >>');
    });
    var d = new Date(), p2 = function (n) { return ('0' + n).slice(-2); };
    var fecha = 'D:' + d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + p2(d.getHours()) + p2(d.getMinutes()) + p2(d.getSeconds());
    var info = obj('<< /Title ' + utf16hex(opt.titulo || 'Campus FOL FP') + ' /Creator ' + utf16hex('Campus FOL FP') + ' /Producer ' + utf16hex('Campus FOL FP') + ' /CreationDate (' + fecha + ') >>');
    var res = '<< /Font << /F1 ' + fuentes[0] + ' 0 R /F2 ' + fuentes[1] + ' 0 R /F3 ' + fuentes[2] + ' 0 R /F4 ' + fuentes[3] + ' 0 R >> >>';
    var kids = paginas.map(function (ops) {
      var cont = ops.join('');
      var c = obj('<< /Length ' + cont.length + ' >>\nstream\n' + cont + '\nendstream');
      return obj('<< /Type /Page /Parent ' + pags + ' 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] /Resources ' + res + ' /Contents ' + c + ' 0 R >>');
    });
    objs[cat - 1] = '<< /Type /Catalog /Pages ' + pags + ' 0 R /Lang ' + utf16hex('es-ES') + ' >>';
    objs[pags - 1] = '<< /Type /Pages /Kids [' + kids.map(function (k) { return k + ' 0 R'; }).join(' ') + '] /Count ' + kids.length + ' >>';
    var s = '%PDF-1.4\n%âãÏÓ\n', offs = [];
    objs.forEach(function (o, i) { offs.push(s.length); s += (i + 1) + ' 0 obj\n' + o + '\nendobj\n'; });
    var xref = s.length;
    s += 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n';
    offs.forEach(function (o) { s += ('0000000000' + o).slice(-10) + ' 00000 n \n'; });
    s += 'trailer\n<< /Size ' + (objs.length + 1) + ' /Root ' + cat + ' 0 R /Info ' + info + ' 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
    var bytes = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i) & 255;
    return { bytes: bytes, paginas: paginas.length };
  }

  function descargar(bytes, archivo) {
    var blob = new Blob([bytes], { type: 'application/pdf' }), url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = archivo || 'documento.pdf'; a.rel = 'noopener';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 5000);
  }

  /* ---------- de la página al PDF ---------- */
  var OMITIR = 'script,style,svg,button,input,select,textarea,canvas,video,audio,iframe,img,noscript,template,.no-print,.sr,.sr-only,[aria-hidden="true"],[data-no-pdf]';
  var BLOQUE_TAG = /^(H[1-6]|P|DIV|SECTION|ARTICLE|HEADER|FOOTER|MAIN|ASIDE|NAV|UL|OL|LI|TABLE|BLOCKQUOTE|FIGURE|FIGCAPTION|DETAILS|SUMMARY|DL|DT|DD|PRE|HR|ADDRESS|FIELDSET|FORM)$/;
  function rgb(s) {
    var m = String(s).match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);
    if (!m) return NEGRO;
    var c = [m[1] / 255, m[2] / 255, m[3] / 255];
    if (m[4] !== undefined && +m[4] < 0.35) return GRIS;
    if (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2] > 0.8) return NEGRO; /* texto blanco sobre fondo de color */
    return c;
  }
  function visible(el) {
    if (el.matches(OMITIR)) return false;
    var cs = getComputedStyle(el);
    if (cs.display === 'none' && !el.classList.contains('print-only')) return false;
    if (cs.visibility === 'hidden') return false;
    return true;
  }
  function esBloque(el) {
    var d = getComputedStyle(el).display;
    if (d === 'none') return BLOQUE_TAG.test(el.tagName);
    if (/^inline/.test(d) || d === 'contents') return false;
    return true;
  }
  function separa(el) {
    var cs = getComputedStyle(el), d = cs.display;
    return { antes: /inline-(block|flex|grid)/.test(d) || parseFloat(cs.marginLeft) + parseFloat(cs.paddingLeft) >= 3,
      despues: /inline-(block|flex|grid)/.test(d) || parseFloat(cs.marginRight) + parseFloat(cs.paddingRight) >= 3 };
  }
  function espacio(runs) { if (runs.length && !/\s$/.test(runs[runs.length - 1].t)) runs.push(run(' ')); }
  function estilo(el) {
    var cs = getComputedStyle(el), px = parseFloat(cs.fontSize) || 16;
    return { b: (parseInt(cs.fontWeight, 10) || 400) >= 600, i: cs.fontStyle === 'italic', c: rgb(cs.color), s: Math.max(7, Math.min(22, px * 0.62)), pre: /pre/.test(cs.whiteSpace) };
  }

  /* Runs de un elemento, aplanando su contenido (para celdas de tabla) */
  function runsPlanos(el) {
    var out = [];
    (function rec(n, primero) {
      Array.prototype.forEach.call(n.childNodes, function (h) {
        if (h.nodeType === 3) {
          var st = estilo(h.parentElement), t = st.pre ? h.nodeValue : h.nodeValue.replace(/\s+/g, ' ');
          if (t) out.push(run(t, st));
        } else if (h.nodeType === 1 && visible(h)) {
          if (h.tagName === 'BR') { out.push(run('\n')); return; }
          var bl = esBloque(h);
          if (bl && out.length && !/\n$/.test(out[out.length - 1].t)) out.push(run('\n'));
          if (h.tagName === 'LI' && getComputedStyle(h.parentElement).listStyleType !== 'none') out.push(run('• '));
          var sp = bl ? null : separa(h);
          if (sp && sp.antes) espacio(out);
          rec(h);
          if (sp && sp.despues) espacio(out);
          if (bl && out.length && !/\n$/.test(out[out.length - 1].t)) out.push(run('\n'));
        }
      });
    })(el);
    while (out.length && /^\s*$/.test(out[out.length - 1].t)) out.pop();
    if (out.length) out[out.length - 1].t = out[out.length - 1].t.replace(/\s+$/, '');
    return out;
  }

  function extraer(raiz) {
    var bloques = [], actual = null, ind = 0, vineta = null;
    function cierra() {
      if (actual) {
        var rs = actual.runs;
        while (rs.length && !rs[0].t.replace(/^\s+/, '')) rs.shift();
        if (rs.length) rs[0].t = rs[0].t.replace(/^\s+/, '');
        while (rs.length && !rs[rs.length - 1].t.replace(/\s+$/, '')) rs.pop();
        if (rs.length) { rs[rs.length - 1].t = rs[rs.length - 1].t.replace(/\s+$/, ''); bloques.push(actual); }
      }
      actual = null;
    }
    function abre(el) {
      if (actual) return;
      var st = estilo(el), tit = /^H[1-6]$/.test(el.tagName);
      actual = { runs: [], ind: ind, tam: st.s, vineta: vineta, titulo: tit, antes: tit ? st.s * 0.7 : 0, despues: tit ? st.s * 0.3 : null };
      if (el.tagName === 'H1' && st.s >= 14) actual.raya = st.c;
      vineta = null;
    }
    function rec(el, bloqueEl) {
      Array.prototype.forEach.call(el.childNodes, function (n) {
        if (n.nodeType === 3) {
          var st = estilo(n.parentElement), t = st.pre ? n.nodeValue : n.nodeValue.replace(/\s+/g, ' ');
          if (!t || (!actual && !t.trim())) return;
          abre(bloqueEl);
          actual.runs.push(run(t, st));
          return;
        }
        if (n.nodeType !== 1 || !visible(n)) return;
        var tag = n.tagName;
        if (tag === 'BR') { if (actual) actual.runs.push(run('\n')); return; }
        if (tag === 'HR') { cierra(); bloques.push({ k: 'raya' }); return; }
        if (tag === 'TABLE') {
          cierra();
          var filas = [];
          Array.prototype.forEach.call(n.querySelectorAll('tr'), function (tr) {
            if (tr.closest('table') !== n || !visible(tr)) return;
            var celdas = [], cab = tr.parentElement.tagName === 'THEAD';
            Array.prototype.forEach.call(tr.children, function (td) {
              if (!/^T[DH]$/.test(td.tagName)) return;
              if (td.tagName === 'TH' && tr.parentElement.tagName !== 'TBODY') cab = cab || true;
              celdas.push({ runs: visible(td) ? runsPlanos(td) : [] });
            });
            if (cab && Array.prototype.some.call(tr.children, function (td) { return td.tagName === 'TD'; })) cab = false;
            filas.push({ celdas: celdas, cab: cab });
          });
          bloques.push({ k: 'tabla', filas: filas, ind: ind, antes: 2 });
          return;
        }
        if (n.classList.contains('pbreak') && bloques.length) { cierra(); bloques.push({ k: 'salto' }); }
        if (tag === 'UL' || tag === 'OL') {
          cierra();
          var i = 0, inicio = parseInt(n.getAttribute('start'), 10) || 1;
          ind += 4;
          Array.prototype.forEach.call(n.children, function (li) {
            if (li.tagName !== 'LI' || !visible(li)) return;
            vineta = getComputedStyle(li).listStyleType === 'none' ? null : (tag === 'OL' ? (inicio + i) + '.' : '•'); i++;
            rec(li, li); cierra(); vineta = null;
          });
          ind -= 4;
          return;
        }
        if (esBloque(n)) {
          cierra();
          var antes = bloques.length;
          rec(n, n);
          cierra();
          if (/^H[1-6]$/.test(tag) === false && bloques.length > antes && n.matches('section,article,.card,.note,.sec-doc')) {
            var ult = bloques[bloques.length - 1]; if (ult.runs && ult.despues == null) ult.despues = (ult.tam || 10) * 0.8;
          }
          return;
        }
        var sp = separa(n);
        if (sp.antes && actual) espacio(actual.runs);
        rec(n, bloqueEl);
        if (sp.despues && actual) espacio(actual.runs);
      });
    }
    rec(raiz, raiz);
    cierra();
    return bloques;
  }

  /* ---------- constructor para documentos hechos a medida ---------- */
  function documento(opt) {
    opt = opt || {};
    var bl = [], col = opt.color ? (Array.isArray(opt.color) ? opt.color : rgb(opt.color)) : [0.12, 0.36, 0.77];
    function runs(x, o) { if (x && typeof x === 'object' && !Array.isArray(x)) x = [x]; return Array.isArray(x) ? x.map(function (r) { return typeof r === 'string' ? run(r, o) : run(r.t, { b: r.b, i: r.i, c: r.c || (o && o.c), s: r.s }); }) : [run(String(x == null ? '' : x), o)]; }
    var api = {
      h1: function (t) { bl.push({ runs: runs(t, { b: true, c: col }), tam: 20, titulo: true, raya: col, antes: 4, despues: 10 }); return api; },
      h2: function (t) { bl.push({ runs: runs(t, { b: true, c: col }), tam: 14, titulo: true, antes: 10, despues: 4 }); return api; },
      h3: function (t) { bl.push({ runs: runs(t, { b: true }), tam: 11.5, titulo: true, antes: 8, despues: 3 }); return api; },
      p: function (t, o) { bl.push({ runs: runs(t, o), tam: (o && o.tam) || 10 }); return api; },
      nota: function (t) { bl.push({ runs: runs(t, { c: GRIS, i: true }), tam: 8.5 }); return api; },
      lista: function (items, o) {
        (items || []).forEach(function (it, i) { bl.push({ runs: runs(it), tam: 10, ind: 4, vineta: o && o.numerada ? (i + 1) + '.' : '•', despues: 2 }); });
        if (bl.length) bl[bl.length - 1].despues = 6; return api;
      },
      tabla: function (filas, o) {
        o = o || {};
        bl.push({ k: 'tabla', filas: filas.map(function (f, i) { return { celdas: f.map(function (c) { return { runs: runs(c) }; }), cab: !!o.cabecera && i === 0 }; }), tam: o.tam, antes: 2 });
        return api;
      },
      item: function (t, o) { o = o || {}; bl.push({ runs: runs(t, o), tam: o.tam || 10, ind: 4 + (o.nivel || 0) * 16, vineta: o.vineta === undefined ? '•' : o.vineta, despues: o.despues || 2 }); return api; },
      salto: function () { bl.push({ k: 'salto' }); return api; },
      raya: function () { bl.push({ k: 'raya' }); return api; },
      bloques: function () { return bl; },
      generar: function () { return generar(bl, { titulo: opt.titulo, pie: opt.pie || ('Campus FOL FP' + (opt.titulo ? ' · ' + opt.titulo : '')) }); },
      descargar: function (archivo) { var r = api.generar(); descargar(r.bytes, archivo || nombreArchivo(opt.titulo)); return r; }
    };
    return api;
  }

  function nombreArchivo(t) {
    var s = String(t || 'documento').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return (s || 'documento').slice(0, 60) + '.pdf';
  }

  window.CampusPDF = {
    /* Devuelve { bytes, paginas } sin descargar (útil para comprobar) */
    generarDesde: function (el, opt) { opt = opt || {}; return generar(extraer(el), { titulo: opt.titulo, pie: opt.pie || ('Campus FOL FP' + (opt.titulo ? ' · ' + opt.titulo : '')) }); },
    desdeElemento: function (el, opt) {
      opt = opt || {};
      var r = window.CampusPDF.generarDesde(el, opt);
      descargar(r.bytes, opt.archivo || nombreArchivo(opt.titulo));
      return r;
    },
    documento: documento,
    nombreArchivo: nombreArchivo,
    _extraer: extraer
  };
})();
