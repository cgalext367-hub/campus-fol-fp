/* Campus FOL FP · TÉCNICAS DE ESTUDIO · escena isométrica 2.5D
   Una habitación de estudio dibujada con código (sin imágenes externas). Se usa en la portada,
   en el escape room, en «Caza distracciones» y en «Diseña tu espacio de estudio».
   TE.iso.habitacion(op) devuelve un <svg>. Opciones (todas opcionales):
     lampara: true|false · persiana: 'arriba'|'abajo' · movil: 'aviso'|'mesa'|'mochila'|'fuera'
     mesa: 'ordenada'|'desordenada' · tele: 'encendida'|'apagada' · portatil: 'estudio'|'pestanas'|'apagado'
     agua: bool · plan: bool · persona: bool · puerta: 'cerrada'|'candado'|'abierta' · reloj: 'normal'|'tarde'
     comida: bool · hot: { id: 'Etiqueta accesible' } · hechos: { id: true } · marcas: { id: 'texto' } · hero: bool */
(function () {
  'use strict';
  var TE = window.TE, S = 26;
  function P(x, y, z) { return [(x - y) * S, (x + y) * S * 0.5 - z * S * 0.82]; }
  function pts(a) { return a.map(function (p) { var q = P(p[0], p[1], p[2]); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '); }
  function rgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
  function tono(h, f) {
    var c = rgb(h).map(function (v) { return f >= 1 ? Math.round(v + (255 - v) * (f - 1)) : Math.round(v * f); });
    return '#' + c.map(function (v) { v = Math.max(0, Math.min(255, v)); return (v < 16 ? '0' : '') + v.toString(16); }).join('');
  }
  function poly(a, fill, extra) { return '<polygon points="' + pts(a) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function linea(a, b, col, w) { var p = P(a[0], a[1], a[2]), q = P(b[0], b[1], b[2]); return '<line x1="' + p[0].toFixed(1) + '" y1="' + p[1].toFixed(1) + '" x2="' + q[0].toFixed(1) + '" y2="' + q[1].toFixed(1) + '" stroke="' + col + '" stroke-width="' + (w || 1) + '" stroke-linecap="round"/>'; }
  function caja(x, y, z, w, d, h, c, o) {
    o = o || {};
    var st = ' stroke="' + tono(c, 0.6) + '" stroke-width="0.6" stroke-linejoin="round"';
    var top = [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]],
      der = [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]],
      izq = [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]];
    return poly(izq, o.izq || tono(c, 0.8), st) + poly(der, o.der || tono(c, 0.92), st) + poly(top, o.top || tono(c, 1.1), st);
  }
  /* rectángulo sobre la pared del fondo derecha (plano y = 0) o izquierda (plano x = 0) */
  function paredY(x1, z1, x2, z2, fill, extra) { var e = 0.03; return poly([[x1, e, z1], [x2, e, z1], [x2, e, z2], [x1, e, z2]], fill, extra); }
  function paredX(y1, z1, y2, z2, fill, extra) { var e = 0.03; return poly([[e, y1, z1], [e, y2, z1], [e, y2, z2], [e, y1, z2]], fill, extra); }
  function circuloY(cx, cz, r, fill, extra) { var a = []; for (var i = 0; i < 20; i++) { var t = i / 20 * Math.PI * 2; a.push([cx + r * Math.cos(t), 0.04, cz + r * Math.sin(t)]); } return poly(a, fill, extra); }

  /* ---------- objetos (devuelven { k: profundidad, s: svg }) ---------- */
  function escritorio(x, y, w, d, h, mesa) {
    var c = '#B9824D', s = '';
    [[x + 0.1, y + 0.1], [x + w - 0.25, y + 0.1], [x + 0.1, y + d - 0.25], [x + w - 0.25, y + d - 0.25]].forEach(function (p) { s += caja(p[0], p[1], 0, 0.15, 0.15, h, '#7A5233'); });
    s += caja(x + w - 1.1, y + 0.15, 0.25, 0.95, d - 0.35, h - 0.55, '#A87444');            // cajonera
    s += linea([x + w - 0.15, y + 0.3, h - 0.6], [x + w - 0.15, y + d - 0.35, h - 0.6], '#6E4A2B', 0.8);
    s += caja(x, y, h, w, d, 0.14, c);
    return { k: x + y + (w + d) / 2 - 0.6, s: s };
  }
  function silla(x, y) {
    var s = '', c = '#3E4A61';
    [[x, y], [x + 0.65, y], [x, y + 0.65], [x + 0.65, y + 0.65]].forEach(function (p) { s += caja(p[0], p[1], 0, 0.1, 0.1, 0.95, '#2A3142'); });
    s += caja(x - 0.05, y - 0.05, 0.95, 0.85, 0.85, 0.14, c);
    s += caja(x - 0.05, y + 0.72, 1.09, 0.85, 0.12, 1.0, c);
    return { k: x + y + 0.8, s: s };
  }
  function estanteria(y1, y2) {
    var s = caja(0.05, y1, 0, 0.75, y2 - y1, 3.4, '#9C6B3F'), cols = ['#5E43B5', '#1F5BC4', '#B8401A', '#1D7A4B', '#8C2A4E', '#F2B416', '#0E7C86', '#E4DCCD'];
    for (var b = 0; b < 4; b++) {
      var z = 0.2 + b * 0.82, yy = y1 + 0.12, k = b * 3;
      s += poly([[0.8, y1 + 0.06, z - 0.05], [0.8, y2 - 0.06, z - 0.05], [0.8, y2 - 0.06, z - 0.12], [0.8, y1 + 0.06, z - 0.12]], '#7A5233');
      while (yy < y2 - 0.3) {
        var wb = 0.16 + ((k * 7) % 5) * 0.03, hb = 0.48 + ((k * 3) % 4) * 0.06;
        s += poly([[0.81, yy, z], [0.81, yy + wb, z], [0.81, yy + wb, z + hb], [0.81, yy, z + hb]], cols[k % cols.length], ' stroke="#00000030" stroke-width="0.5"');
        yy += wb + 0.03; k++;
      }
    }
    return { k: 0.4 + (y1 + y2) / 2 - 0.4, s: s };
  }
  function muebleTele(y1, y2, tele) {
    var s = caja(0.05, y1, 0, 0.8, y2 - y1, 0.9, '#6E4A2B');
    s += caja(0.25, y1 + 0.3, 0.9, 0.2, y2 - y1 - 0.6, 0.1, '#1E2330');
    s += caja(0.3, y1 + 0.1, 1.0, 0.12, y2 - y1 - 0.2, 1.3, '#1E2330');
    var on = tele === 'encendida';
    s += poly([[0.43, y1 + 0.2, 1.1], [0.43, y2 - 0.2, 1.1], [0.43, y2 - 0.2, 2.2], [0.43, y1 + 0.2, 2.2]], on ? '#3FA9F5' : '#2A3142');
    if (on) {
      s += poly([[0.44, y1 + 0.4, 1.3], [0.44, y1 + 0.9, 1.3], [0.44, y1 + 0.9, 1.9], [0.44, y1 + 0.4, 1.9]], '#F2B416');
      s += poly([[0.44, y1 + 1.0, 1.25], [0.44, y2 - 0.35, 1.25], [0.44, y2 - 0.35, 1.6], [0.44, y1 + 1.0, 1.6]], '#FBEAE2');
      s += poly([[0.44, y1 + 1.0, 1.7], [0.44, y2 - 0.6, 1.7], [0.44, y2 - 0.6, 2.0], [0.44, y1 + 1.0, 2.0]], '#E3F2E9');
    }
    return { k: 0.45 + (y1 + y2) / 2 - 0.3, s: s };
  }
  function lampara(x, y, z, on) {
    var s = '';
    if (on) { var p = P(x + 0.2, y + 0.6, z); s += '<ellipse cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" rx="' + (S * 1.3) + '" ry="' + (S * 0.55) + '" fill="#FFE7A3" opacity=".55"/>'; }
    s += caja(x, y, z, 0.45, 0.45, 0.08, '#2A3142');
    s += linea([x + 0.22, y + 0.22, z + 0.08], [x + 0.22, y + 0.22, z + 1.3], '#2A3142', 2.2);
    s += linea([x + 0.22, y + 0.22, z + 1.3], [x + 0.1, y + 0.7, z + 1.5], '#2A3142', 2.2);
    s += caja(x - 0.15, y + 0.5, z + 1.25, 0.5, 0.55, 0.3, on ? '#F2B416' : '#6B6F7A');
    return { k: x + y + 2, s: s };
  }
  function portatil(x, y, z, modo) {
    var s = caja(x, y, z, 1.2, 0.8, 0.06, '#C9CED8');
    var pant = modo === 'apagado' ? '#2A3142' : '#FFFDF9';
    s += poly([[x + 0.05, y + 0.02, z + 0.06], [x + 1.15, y + 0.02, z + 0.06], [x + 1.15, y - 0.08, z + 0.95], [x + 0.05, y - 0.08, z + 0.95]], '#C9CED8', ' stroke="#8A90A0" stroke-width="0.6"');
    s += poly([[x + 0.12, y + 0.03, z + 0.13], [x + 1.08, y + 0.03, z + 0.13], [x + 1.08, y - 0.06, z + 0.88], [x + 0.12, y - 0.06, z + 0.88]], pant);
    if (modo === 'pestanas') {
      for (var i = 0; i < 6; i++) { var a = x + 0.14 + i * 0.155; s += poly([[a, y + 0.035, z + 0.78], [a + 0.13, y + 0.035, z + 0.78], [a + 0.13, y - 0.05, z + 0.86], [a, y - 0.05, z + 0.86]], ['#E1306C', '#FF0000', '#25D366', '#5E43B5', '#F2B416', '#1F5BC4'][i]); }
      s += poly([[x + 0.2, y + 0.03, z + 0.3], [x + 0.6, y + 0.03, z + 0.3], [x + 0.6, y - 0.03, z + 0.7], [x + 0.2, y - 0.03, z + 0.7]], '#FF5A5A');
      s += poly([[x + 0.66, y + 0.03, z + 0.3], [x + 1.0, y + 0.03, z + 0.3], [x + 1.0, y - 0.03, z + 0.7], [x + 0.66, y - 0.03, z + 0.7]], '#3FA9F5');
    } else if (modo !== 'apagado') {
      for (var j = 0; j < 4; j++) s += linea([x + 0.22, y + 0.03 - j * 0.0, z + 0.7 - j * 0.13], [x + 0.98 - (j % 2) * 0.25, y + 0.03, z + 0.7 - j * 0.13], '#B9AEE0', 2);
      s += poly([[x + 0.18, y + 0.035, z + 0.76], [x + 0.6, y + 0.035, z + 0.76], [x + 0.6, y - 0.03, z + 0.84], [x + 0.18, y - 0.03, z + 0.84]], '#5E43B5');
    }
    return { k: x + y + 1.2, s: s };
  }
  function movil(x, y, z, aviso) {
    var s = caja(x, y, z, 0.32, 0.55, 0.05, '#1E2330', { top: aviso ? '#3FA9F5' : '#2A3142' });
    if (aviso) {
      var p = P(x + 0.3, y + 0.1, z + 0.55);
      s += '<g class="iso-pulso"><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="7" fill="#C2362F"/><text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 3.5).toFixed(1) + '" font-size="9" font-weight="800" text-anchor="middle" fill="#fff" font-family="Inter,sans-serif">9+</text></g>';
    }
    return { k: x + y + 1.4, s: s };
  }
  function libros(x, y, z, n) {
    var s = '', c = ['#1D7A4B', '#8C2A4E', '#1F5BC4', '#F2B416', '#B8401A'];
    for (var i = 0; i < n; i++) s += caja(x + (i % 2) * 0.05, y - (i % 3) * 0.03, z + i * 0.17, 0.85, 0.6, 0.16, c[i % c.length], { top: '#FFFDF9' });
    return { k: x + y + 1.1, s: s };
  }
  function papeles(x, y, z) {
    var s = '';
    [[0, 0, '#FFFDF9', 0], [0.25, 0.15, '#FDF3D3', 0.02], [-0.15, 0.3, '#E6EEFB', 0.04]].forEach(function (p) { s += poly([[x + p[0], y + p[1], z + p[3]], [x + p[0] + 0.7, y + p[1] - 0.1, z + p[3]], [x + p[0] + 0.8, y + p[1] + 0.45, z + p[3]], [x + p[0] + 0.1, y + p[1] + 0.55, z + p[3]]], p[2], ' stroke="#B8AE9C" stroke-width="0.5"'); });
    s += caja(x + 0.9, y + 0.25, z, 0.3, 0.3, 0.32, '#C2362F', { top: '#FFFDF9' }); // taza
    s += caja(x - 0.4, y - 0.1, z, 0.3, 0.6, 0.12, '#F2B416');                     // estuche
    return { k: x + y + 1.3, s: s };
  }
  function comida(x, y, z) { return { k: x + y + 1.35, s: caja(x, y, z, 0.6, 0.4, 0.35, '#E1306C', { top: '#F2B416' }) + caja(x + 0.7, y + 0.05, z, 0.22, 0.22, 0.5, '#C2362F') }; }
  function tarjetas(x, y, z) { var s = ''; for (var i = 0; i < 4; i++) s += caja(x + i * 0.03, y - i * 0.02, z + i * 0.04, 0.55, 0.38, 0.03, i % 2 ? '#EEEAFA' : '#FFFDF9'); return { k: x + y + 1.25, s: s }; }
  function botella(x, y, z) { return { k: x + y + 1.3, s: caja(x, y, z, 0.22, 0.22, 0.6, '#3FA9F5', { top: '#1F5BC4' }) + caja(x + 0.05, y + 0.05, z + 0.6, 0.12, 0.12, 0.12, '#1F5BC4') }; }
  function planta(x, y) {
    var s = caja(x, y, 0, 0.6, 0.6, 0.6, '#B8401A');
    [[0.3, 0.3, 1.25, 12], [0.05, 0.4, 1.0, 9], [0.55, 0.15, 1.0, 9], [0.35, 0.55, 1.55, 8]].forEach(function (h) { var p = P(x + h[0], y + h[1], h[2]); s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + h[3] + '" fill="' + (h[3] > 10 ? '#1D7A4B' : '#2E9A62') + '"/>'; });
    return { k: x + y + 0.6, s: s };
  }
  function papelera(x, y) { return { k: x + y + 0.5, s: caja(x, y, 0, 0.45, 0.45, 0.6, '#6B6F7A', { top: '#3A4050' }) }; }
  function mochila(x, y, dentro) {
    var s = caja(x, y, 0, 0.75, 0.45, 0.85, '#1F5BC4') + caja(x + 0.1, y + 0.45, 0.15, 0.55, 0.12, 0.45, '#1A4C9F');
    if (dentro) s += caja(x + 0.25, y + 0.1, 0.85, 0.2, 0.3, 0.12, '#1E2330');
    return { k: x + y + 0.7, s: s };
  }
  function alfombra(x, y, w, d) { return { k: -5, s: poly([[x, y, 0.01], [x + w, y, 0.01], [x + w, y + d, 0.01], [x, y + d, 0.01]], '#D9CEF3') + poly([[x + 0.3, y + 0.3, 0.02], [x + w - 0.3, y + 0.3, 0.02], [x + w - 0.3, y + d - 0.3, 0.02], [x + 0.3, y + d - 0.3, 0.02]], 'none', ' stroke="#B9AEE0" stroke-width="1.5" stroke-dasharray="4 3"') }; }
  function persona(x, y) {
    var piel = '#C98E66', cam = '#5E43B5', pan = '#2A3142', pelo = '#3A2A1E', s = '';
    s += caja(x + 0.05, y - 0.55, 0.05, 0.22, 0.22, 0.95, pan) + caja(x + 0.38, y - 0.55, 0.05, 0.22, 0.22, 0.95, pan);
    s += caja(x + 0.0, y - 0.6, 1.0, 0.62, 0.75, 0.28, pan);
    s += caja(x - 0.18, y - 0.45, 1.75, 0.18, 0.75, 0.22, cam);
    s += caja(x, y, 1.15, 0.62, 0.42, 1.05, cam);
    s += caja(x + 0.62, y - 0.45, 1.75, 0.18, 0.75, 0.22, cam);
    var h = P(x + 0.31, y + 0.2, 2.62), r = S * 0.42;
    s += '<circle cx="' + h[0].toFixed(1) + '" cy="' + h[1].toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + piel + '"/>';
    s += '<path d="M' + (h[0] - r).toFixed(1) + ' ' + (h[1] + 1).toFixed(1) + ' a' + r.toFixed(1) + ' ' + r.toFixed(1) + ' 0 0 1 ' + (2 * r).toFixed(1) + ' 0 q-4 6 -' + (r).toFixed(1) + ' 8 q-' + (r * 0.7).toFixed(1) + ' -1 -' + (r).toFixed(1) + ' -8z" fill="' + pelo + '"/>';
    return { k: x + y + 0.9, s: s };
  }
  function ventana(x1, x2, persiana) {
    var s = paredY(x1 - 0.12, 1.75, x2 + 0.12, 3.75, '#FFFDF9');
    s += paredY(x1, 1.85, x2, 3.65, persiana === 'abajo' ? '#8A8F9C' : '#BFE3FA');
    if (persiana === 'abajo') { for (var z = 2.0; z < 3.6; z += 0.2) s += linea([x1, 0.05, z], [x2, 0.05, z], '#6B6F7A', 1); }
    else { s += '<g opacity=".8">' + paredY(x1 + 0.3, 2.1, x1 + 1.0, 2.6, '#FFFFFF') + '</g>'; }
    s += linea([(x1 + x2) / 2, 0.05, 1.85], [(x1 + x2) / 2, 0.05, 3.65], '#FFFDF9', 3) + linea([x1, 0.05, 2.75], [x2, 0.05, 2.75], '#FFFDF9', 3);
    s += poly([[x1 - 0.2, 0, 1.75], [x2 + 0.2, 0, 1.75], [x2 + 0.2, 0.35, 1.75], [x1 - 0.2, 0.35, 1.75]], '#EAE2D3', ' stroke="#C8BDAA" stroke-width="0.6"');
    return s;
  }
  function puerta(x1, x2, modo) {
    var s = paredY(x1 - 0.1, 0, x2 + 0.1, 3.3, '#7A5233');
    if (modo === 'abierta') { s += paredY(x1, 0, x2, 3.2, '#FFF4C2'); s += poly([[x1, 0.03, 0], [x1, 1.3, 0], [x1, 1.3, 3.2], [x1, 0.03, 3.2]], '#A87444', ' stroke="#6E4A2B" stroke-width="0.6"'); }
    else {
      s += paredY(x1, 0, x2, 3.2, '#A87444');
      s += paredY(x1 + 0.2, 1.8, x2 - 0.2, 3.0, '#9C6B3F') + paredY(x1 + 0.2, 0.2, x2 - 0.2, 1.5, '#9C6B3F');
      var p = P(x2 - 0.25, 0.05, 1.6); s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3" fill="#F2B416"/>';
      if (modo === 'candado') { var c = P(x2 - 0.25, 0.08, 1.25); s += '<g><rect x="' + (c[0] - 8).toFixed(1) + '" y="' + (c[1] - 2).toFixed(1) + '" width="16" height="13" rx="3" fill="#F2B416" stroke="#875800"/><path d="M' + (c[0] - 5).toFixed(1) + ' ' + (c[1] - 2).toFixed(1) + 'v-4a5 5 0 0 1 10 0v4" fill="none" stroke="#875800" stroke-width="2.4"/><circle cx="' + c[0].toFixed(1) + '" cy="' + (c[1] + 4).toFixed(1) + '" r="1.8" fill="#875800"/></g>'; }
    }
    return s;
  }
  function reloj(x, z, tarde) {
    var s = circuloY(x, z, 0.42, '#FFFDF9', ' stroke="#2A3142" stroke-width="2"');
    var c = P(x, 0.05, z), a = P(x + (tarde ? -0.15 : 0.2), 0.05, z + (tarde ? -0.22 : 0.18)), b = P(x, 0.05, z + 0.32);
    s += '<line x1="' + c[0].toFixed(1) + '" y1="' + c[1].toFixed(1) + '" x2="' + a[0].toFixed(1) + '" y2="' + a[1].toFixed(1) + '" stroke="#2A3142" stroke-width="2" stroke-linecap="round"/><line x1="' + c[0].toFixed(1) + '" y1="' + c[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '" stroke="#C2362F" stroke-width="1.4" stroke-linecap="round"/>';
    return s;
  }
  function corcho(x1, x2, plan) {
    var s = paredY(x1, 2.0, x2, 3.5, '#C9A36B', ' stroke="#8A6A3A" stroke-width="1"');
    if (plan) {
      s += paredY(x1 + 0.15, 2.85, x1 + 0.75, 3.35, '#FFFDF9') + paredY(x1 + 0.85, 2.85, x2 - 0.15, 3.35, '#EEEAFA');
      s += paredY(x1 + 0.15, 2.15, x2 - 0.15, 2.7, '#FDF3D3');
      for (var i = 0; i < 3; i++) s += linea([x1 + 0.25, 0.06, 2.6 - i * 0.15], [x2 - 0.3 - i * 0.2, 0.06, 2.6 - i * 0.15], '#5E43B5', 1.2);
      s += linea([x1 + 0.25, 0.06, 3.2], [x1 + 0.6, 0.06, 3.2], '#1D7A4B', 1.5) + linea([x1 + 0.95, 0.06, 3.2], [x2 - 0.3, 0.06, 3.2], '#5E43B5', 1.5);
    }
    return s;
  }
  function calendario(y1, y2) {
    var s = paredX(y1, 2.1, y2, 3.4, '#FFFDF9', ' stroke="#B8AE9C" stroke-width="0.8"') + paredX(y1, 3.1, y2, 3.4, '#5E43B5');
    for (var f = 0; f < 3; f++) for (var c = 0; c < 4; c++) { var yy = y1 + 0.12 + c * ((y2 - y1 - 0.2) / 4), zz = 2.25 + f * 0.27; s += paredX(yy, zz, yy + 0.18, zz + 0.18, (f === 1 && c === 2) ? '#C2362F' : '#E4DCCD'); }
    return s;
  }

  /* ---------- la habitación completa ---------- */
  TE.iso = {};
  TE.iso.habitacion = function (op) {
    op = op || {};
    var W = 8, D = 6.6, H = 4.4, hot = op.hot || {}, hechos = op.hechos || {}, marcas = op.marcas || {};
    var s = '';
    /* suelo y paredes */
    s += poly([[0, 0, 0], [W, 0, 0], [W, D, 0], [0, D, 0]], '#D9B98C');
    for (var i = 1; i < W; i++) s += linea([i, 0, 0], [i, D, 0], '#C9A675', 0.8);
    s += poly([[0, D, 0], [W, D, 0], [W, D, -0.35], [0, D, -0.35]], '#B08A5C') + poly([[W, 0, 0], [W, D, 0], [W, D, -0.35], [W, 0, -0.35]], '#C29A68');
    s += poly([[0, 0, 0], [W, 0, 0], [W, 0, H], [0, 0, H]], '#F1E8D8');
    s += poly([[0, 0, 0], [0, D, 0], [0, D, H], [0, 0, H]], '#E6DAC5');
    s += poly([[0, 0, 0], [W, 0, 0], [W, 0, 0.25], [0, 0, 0.25]], '#D7C9B1') + poly([[0, 0, 0], [0, D, 0], [0, D, 0.25], [0, 0, 0.25]], '#CDBEA4');
    s += poly([[-0.3, -0.3, H], [W, -0.3, H], [W, 0, H], [0, 0, H], [0, D, H], [-0.3, D, H]], '#CFC3AE');
    s += poly([[W, -0.3, H], [W, 0, H], [W, 0, 0], [W, -0.3, 0]], '#BEB19A') + poly([[-0.3, D, H], [0, D, H], [0, D, 0], [-0.3, D, 0]], '#B3A68F');

    /* elementos de pared (con zonas pulsables) */
    function zona(id, svg) {
      if (!hot[id]) return svg;
      return '<g class="iso-hot' + (hechos[id] ? ' hecho' : '') + '" data-hot="' + id + '" tabindex="0" role="button" aria-label="' + TE.esc(hot[id]) + (hechos[id] ? ' (resuelto)' : '') + '"><g class="iso-o">' + svg + '</g></g>';
    }
    s += zona('puerta', puerta(1.1, 2.5, op.puerta || 'cerrada'));
    s += zona('corcho', corcho(2.9, 4.1, op.plan !== false));
    s += zona('ventana', ventana(4.7, 6.7, op.persiana || 'arriba'));
    s += zona('reloj', reloj(7.35, 3.5, op.reloj === 'tarde'));
    s += zona('calendario', calendario(3.1, 4.5));

    /* objetos con profundidad */
    var O = [];
    function pon(id, o) { if (o) { o.id = id; O.push(o); } }
    pon('alfombra', alfombra(2.4, 2.7, 4.2, 3.0));
    pon('estanteria', estanteria(0.5, 2.6));
    if (op.tele) pon('tele', muebleTele(4.9, 6.4, op.tele));
    var mx = 3.9, my = 0.12, mh = 1.55;
    pon('escritorio', escritorio(mx, my, 3.4, 1.35, mh));
    var zt = mh + 0.14;
    pon('lampara', lampara(6.65, 0.2, zt, op.lampara !== false));
    pon('portatil', portatil(5.05, 0.35, zt, op.portatil || 'estudio'));
    if (op.mesa === 'desordenada') pon('papeles', papeles(4.3, 0.55, zt));
    else pon('libros', libros(4.05, 0.3, zt, 3));
    if (op.movil === 'aviso' || op.movil === 'mesa') pon('movil', movil(6.25, 0.95, zt, op.movil === 'aviso'));
    if (op.agua) pon('botella', botella(6.85, 1.0, zt));
    if (op.comida) pon('comida', comida(4.15, 1.0, zt));
    if (op.tarjetas !== false && op.mesa !== 'desordenada') pon('tarjetas', tarjetas(4.35, 1.05, zt));
    pon('silla', silla(5.3, 2.05));
    if (op.persona !== false) pon('persona', persona(5.42, 2.2));
    pon('mochila', mochila(3.0, 2.0, op.movil === 'mochila'));
    pon('planta', planta(7.25, 2.6));
    pon('papelera', papelera(7.35, 4.0));
    O.sort(function (a, b) { return a.k - b.k; });
    O.forEach(function (o) { s += zona(o.id, o.s); });

    /* marcas numeradas sobre las zonas pulsables */
    var POS = { puerta: [1.8, 0, 3.9], corcho: [3.5, 0, 4.0], ventana: [5.7, 0, 4.15], reloj: [7.35, 0, 4.25], calendario: [0, 3.8, 3.95], estanteria: [0.4, 1.55, 4.1], tele: [0.4, 5.6, 2.9],
      portatil: [5.6, 0.3, 3.0], movil: [6.4, 1.2, 2.5], libros: [4.45, 0.6, 2.7], papeles: [4.7, 0.8, 2.4], tarjetas: [4.6, 1.2, 2.3], lampara: [6.85, 0.6, 3.75], botella: [6.95, 1.1, 2.75],
      comida: [4.45, 1.2, 2.55], mochila: [3.35, 2.2, 1.55], planta: [7.55, 2.9, 2.2], papelera: [7.55, 4.2, 1.2], persona: [5.7, 2.4, 3.4], silla: [5.7, 2.5, 2.4], escritorio: [5.6, 0.8, 2.15] };
    Object.keys(marcas).forEach(function (id) {
      var q = POS[id]; if (!q) return; var p = P(q[0], q[1], q[2]), ok = hechos[id], t = String(marcas[id]);
      s += '<g class="iso-marca' + (ok ? ' ok' : '') + '" aria-hidden="true" transform="translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')"><path d="M0 9 L-5 3 A9 9 0 1 1 5 3 Z" fill="' + (ok ? '#1D7A4B' : '#5E43B5') + '" stroke="#fff" stroke-width="1.5" transform="translate(0 -6)"/><text y="-2" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff" font-family="Inter,sans-serif">' + (ok ? '✓' : TE.esc(t)) + '</text></g>';
    });
    var vb = op.recorte || '-205 -118 420 330';
    return '<svg class="iso' + (op.hero ? ' hero' : '') + '" viewBox="' + vb + '" role="img" aria-label="' + TE.esc(op.alt || 'Ilustración de una habitación de estudio en perspectiva isométrica') + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  };

  /* Activa las zonas pulsables de una escena: alClic(id, elemento) con ratón, toque, Intro o espacio */
  TE.iso.activar = function (cont, alClic) {
    /* En pantallas pequeñas, los objetos diminutos (reloj, móvil…) reciben una zona táctil invisible de al menos 34 px */
    function ampliar() {
      TE.$$('svg.iso', cont).forEach(function (svg) {
        var vb = svg.viewBox && svg.viewBox.baseVal, ancho = svg.getBoundingClientRect().width;
        if (!vb || !vb.width || !ancho) return;
        var T = 34 * vb.width / ancho;   // 34 px de pantalla, en unidades de la escena
        TE.$$('.iso-hot', svg).forEach(function (g) {
          if (g.querySelector('.iso-pad')) return;
          var bb; try { bb = g.getBBox(); } catch (e) { return; }
          if (bb.width >= T && bb.height >= T) return;
          var w = Math.max(bb.width, T), h = Math.max(bb.height, T), r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
          r.setAttribute('class', 'iso-pad'); r.setAttribute('fill', 'transparent');
          r.setAttribute('x', bb.x + bb.width / 2 - w / 2); r.setAttribute('y', bb.y + bb.height / 2 - h / 2); r.setAttribute('width', w); r.setAttribute('height', h);
          g.insertBefore(r, g.firstChild);
        });
      });
    }
    if (window.MutationObserver) new MutationObserver(function () { requestAnimationFrame(ampliar); }).observe(cont, { childList: true, subtree: true });
    requestAnimationFrame(ampliar);
    /* Con las zonas ampliadas pueden solaparse: el toque va al objeto real que lo contiene (el más pequeño) o, si no, al más cercano */
    function resolver(g, e) {
      if (!e.clientX && !e.clientY) return g;   // clic de teclado o programático
      if (!e.target.classList || !e.target.classList.contains('iso-pad')) return g;   // ha tocado la forma visible del objeto
      var svg = g.closest('svg'), mejor = g, min = Infinity;
      TE.$$('.iso-hot', svg).forEach(function (h) {
        var r = (h.querySelector('.iso-o') || h).getBoundingClientRect();
        var dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
        var nota = Math.sqrt(dx * dx + dy * dy) * 1e6 + r.width * r.height;
        if (nota < min) { min = nota; mejor = h; }
      });
      return mejor;
    }
    cont.addEventListener('click', function (e) { var g = e.target.closest('.iso-hot'); if (g && cont.contains(g)) { g = resolver(g, e); alClic(g.getAttribute('data-hot'), g); } });
    cont.addEventListener('keydown', function (e) { var g = e.target.closest && e.target.closest('.iso-hot'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); alClic(g.getAttribute('data-hot'), g); } });
  };
})();
