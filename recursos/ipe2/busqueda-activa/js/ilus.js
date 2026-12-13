/* Ilustraciones del recurso: escenas isométricas, personajes e infografías.
   Todo está dibujado con código para este proyecto (sin imágenes ni bibliotecas de terceros). */
(function () {
  'use strict';
  var B = window.BAE, I = B.ilus;
  var C = { ter: '#B8401A', terL: '#E2AE97', terS: '#F3D3C4', crema: '#FFFDF9', arena: '#EAE2D3', arena2: '#D9CFBD', tinta: '#1E2330', gris: '#4A5060',
    azul: '#1F5BC4', azulL: '#9DB8EA', verde: '#1D7A4B', verdeL: '#9ED3B4', oro: '#F2B416', oroL: '#F8D877', rosa: '#C2577F', blanco: '#FFFFFF' };
  I.C = C;
  /* proyección isométrica 2:1 */
  function P(x, y, z) { return [((x - y) * 0.866).toFixed(1), ((x + y) * 0.5 - (z || 0)).toFixed(1)]; }
  function pts(arr) { return arr.map(function (p) { var q = P(p[0], p[1], p[2]); return q[0] + ',' + q[1]; }).join(' '); }
  function shade(hex, f) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    function m(c) { return Math.max(0, Math.min(255, Math.round(f > 0 ? c + (255 - c) * f : c * (1 + f)))); }
    return '#' + ((1 << 24) + (m(r) << 16) + (m(g) << 8) + m(b)).toString(16).slice(1);
  }
  I.shade = shade;
  /* caja: x, y, z, ancho (x), fondo (y), alto (z), color base */
  function box(x, y, z, w, d, h, col, opt) {
    opt = opt || {};
    var top = opt.top || shade(col, 0.28), left = opt.left || col, right = opt.right || shade(col, -0.18);
    return '<polygon points="' + pts([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]]) + '" fill="' + left + '"/>' +
      '<polygon points="' + pts([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]]) + '" fill="' + right + '"/>' +
      '<polygon points="' + pts([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]) + '" fill="' + top + '"/>';
  }
  function plano(x, y, z, w, d, col) { return '<polygon points="' + pts([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]]) + '" fill="' + col + '"/>'; }
  /* panel vertical en la cara frontal-izquierda (mira hacia +y) */
  function panelY(x, y, z, w, h, col) { return '<polygon points="' + pts([[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]]) + '" fill="' + col + '"/>'; }
  /* panel vertical en la cara frontal-derecha (mira hacia +x) */
  function panelX(x, y, z, d, h, col) { return '<polygon points="' + pts([[x, y, z], [x, y + d, z], [x, y + d, z + h], [x, y, z + h]]) + '" fill="' + col + '"/>'; }
  /* persona isométrica de pie */
  function persona(x, y, ropa, piel, pelo, opt) {
    opt = opt || {};
    var p = P(x, y, 0), cx = +p[0], cy = +p[1], s = opt.s || 1;
    var h = '<ellipse cx="' + cx + '" cy="' + (cy + 2) + '" rx="' + (13 * s) + '" ry="' + (5.5 * s) + '" fill="#1E2330" opacity=".16"/>';
    h += '<rect x="' + (cx - 9 * s) + '" y="' + (cy - 40 * s) + '" width="' + (18 * s) + '" height="' + (40 * s) + '" rx="' + (8 * s) + '" fill="' + ropa + '"/>';
    h += '<rect x="' + (cx - 9 * s) + '" y="' + (cy - 14 * s) + '" width="' + (18 * s) + '" height="' + (14 * s) + '" rx="' + (5 * s) + '" fill="' + shade(ropa, -0.35) + '"/>';
    h += '<circle cx="' + cx + '" cy="' + (cy - 50 * s) + '" r="' + (10 * s) + '" fill="' + piel + '"/>';
    h += '<path d="M' + (cx - 10.5 * s) + ' ' + (cy - 50 * s) + 'a' + (10.5 * s) + ' ' + (10.5 * s) + ' 0 0 1 ' + (21 * s) + ' -1.5c-4 -3 -9 -2 -13 -6c-2 4 -5 5.5 -8 7.5z" fill="' + pelo + '"/>';
    if (opt.brazo) h += '<path d="M' + (cx + 8 * s) + ' ' + (cy - 34 * s) + 'l' + (12 * s) + ' ' + (-12 * s) + '" stroke="' + ropa + '" stroke-width="' + (6 * s) + '" stroke-linecap="round"/>';
    return h;
  }
  function planta(x, y) { return box(x, y, 0, 10, 10, 12, '#C98E6B') + '<circle cx="' + P(x + 5, y + 5, 30)[0] + '" cy="' + P(x + 5, y + 5, 30)[1] + '" r="13" fill="' + C.verde + '"/><circle cx="' + (+P(x + 5, y + 5, 30)[0] + 6) + '" cy="' + (+P(x + 5, y + 5, 30)[1] - 8) + '" r="8" fill="#2E9A63"/>'; }
  function svg(vb, inner, label, tx, ty) {
    return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" ' + (label ? 'role="img" aria-label="' + B.esc(label) + '"' : 'aria-hidden="true"') + ' focusable="false"><g transform="translate(' + (tx || 0) + ',' + (ty || 0) + ')">' + inner + '</g></svg>';
  }
  function suelo(w, d, col) { return box(0, 0, -10, w, d, 10, col || C.arena, { top: col || '#EFE8DA', left: shade(col || C.arena, -0.06), right: shade(col || C.arena, -0.16) }); }
  var GENTE = {
    nadia: { ropa: C.ter, piel: '#C98E6B', pelo: '#2A1A12', fondo: '#FBEAE2' },
    ivan: { ropa: C.azul, piel: '#F1C7A4', pelo: '#6B4A2A', fondo: '#E6EEFB' },
    lucia: { ropa: C.verde, piel: '#F4D2B8', pelo: '#B5651D', fondo: '#E3F2E9' },
    samuel: { ropa: '#2E3550', piel: '#8D5A3B', pelo: '#1E2330', fondo: '#FDF3D3' },
    malak: { ropa: '#7A2343', piel: '#D9A27E', pelo: '#3A2A20', fondo: '#F6E6EC' },
    javier: { ropa: '#4A5060', piel: '#E8B892', pelo: '#8A8F99', fondo: '#EAE2D3' },
    rrhh: { ropa: '#1E2330', piel: '#C98E6B', pelo: '#3A2A20', fondo: '#FBEAE2' },
    tu: { ropa: C.oro, piel: '#E0B08C', pelo: '#4A3020', fondo: '#FDF3D3' },
    /* candidatos ficticios del módulo 7 */
    c1: { ropa: '#1A4A9E', piel: '#F1C7A4', pelo: '#2A1A12', fondo: '#E6EEFB', estilo: 'nadia' },
    c2: { ropa: '#14532F', piel: '#8D5A3B', pelo: '#1E2330', fondo: '#E3F2E9', estilo: 'ivan' },
    c3: { ropa: '#B8401A', piel: '#E8B892', pelo: '#B5651D', fondo: '#FBEAE2', estilo: 'lucia' },
    c4: { ropa: '#4A5060', piel: '#C98E6B', pelo: '#3A2A20', fondo: '#FDF3D3', estilo: 'javier' },
    c5: { ropa: '#7A2343', piel: '#F4D2B8', pelo: '#6B4A2A', fondo: '#F6E6EC', estilo: 'tu' },
    /* personas que entrevistan en el simulador del módulo 9 */
    e1: { ropa: '#2E3550', piel: '#E8B892', pelo: '#1E2330', fondo: '#E3F2E9', estilo: 'lucia' },
    e2: { ropa: '#1E2330', piel: '#F1C7A4', pelo: '#5A5F69', fondo: '#EAE2D3', estilo: 'javier' },
    e3: { ropa: '#4A5060', piel: '#C98E6B', pelo: '#8A8F99', fondo: '#E6EEFB', estilo: 'nadia' },
    e4: { ropa: '#14532F', piel: '#8D5A3B', pelo: '#1E2330', fondo: '#FDF3D3', estilo: 'samuel' },
    e5: { ropa: '#B8401A', piel: '#F4D2B8', pelo: '#3A2A20', fondo: '#FBEAE2', estilo: 'tu' },
    e6: { ropa: '#1A4A9E', piel: '#F4D2B8', pelo: '#B5651D', fondo: '#E6EEFB', estilo: 'rrhh' }
  };
  I.GENTE = GENTE;
  function pj(id, x, y, opt) { var g = GENTE[id] || GENTE.tu; return persona(x, y, g.ropa, g.piel, g.pelo, opt); }

  /* ---------- retratos de los personajes ---------- */
  I.avatar = function (id, size, gesto) {
    var g = GENTE[id] || GENTE.tu, s = size || 72;
    var boca = gesto === 'duda' ? '<path d="M31 41h10" stroke="#1E2330" stroke-width="2" stroke-linecap="round"/>'
      : gesto === 'mal' ? '<path d="M31 43c2-2.5 8-2.5 10 0" stroke="#1E2330" stroke-width="2" fill="none" stroke-linecap="round"/>'
        : '<path d="M31 40c2 2.5 8 2.5 10 0" stroke="#1E2330" stroke-width="2" fill="none" stroke-linecap="round"/>';
    var pelo = {
      nadia: '<path d="M22 30a14 14 0 0 1 28 0c0 10 2 16 4 20-6-1-9-6-10-12l-6-9-8 6c-2 6-5 10-10 13 2-6 2-12 2-18z" fill="' + g.pelo + '"/>',
      ivan: '<path d="M22 28a14 13 0 0 1 28-1c-4-3-9-4-14-2-5-1-10 0-14 3z" fill="' + g.pelo + '"/>',
      lucia: '<path d="M21 31a15 15 0 0 1 30 0v12c-3-3-4-8-4-13-6-1-13-4-16-8-2 5-6 8-10 9z" fill="' + g.pelo + '"/><circle cx="36" cy="14" r="6" fill="' + g.pelo + '"/>',
      samuel: '<path d="M23 27a13 12 0 0 1 26 0c-5-2-9-2-13-1-4-1-9-1-13 1z" fill="' + g.pelo + '"/>',
      malak: '<path d="M19 34a17 18 0 0 1 34 0v20H19z" fill="#7A2343"/><path d="M23 34a13 13 0 0 1 26 0" fill="#7A2343"/>',
      javier: '<path d="M22 29a14 13 0 0 1 28 0c-3-2-5-6-14-6s-11 4-14 6z" fill="' + g.pelo + '"/><path d="M27 44c3 4 15 4 18 0" stroke="' + g.pelo + '" stroke-width="3" fill="none"/>',
      rrhh: '<path d="M21 31a15 15 0 0 1 30-1c-6-5-14-4-21-9-3 5-6 7-9 10z" fill="' + g.pelo + '"/>',
      tu: '<path d="M22 29a14 14 0 0 1 28 0c-5-3-9-2-14-6-4 4-9 4-14 6z" fill="' + g.pelo + '"/>'
    }[g.estilo || id] || '';
    var esM = (g.estilo || id) === 'malak';
    var cara = esM ? '<circle cx="36" cy="34" r="11.5" fill="' + g.piel + '"/>' : '<circle cx="36" cy="33" r="13" fill="' + g.piel + '"/>';
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 72 72" aria-hidden="true" focusable="false"><circle cx="36" cy="36" r="36" fill="' + g.fondo + '"/>' +
      '<path d="M12 70a24 20 0 0 1 48 0z" fill="' + g.ropa + '"/>' + (esM ? pelo + cara : cara + pelo) +
      '<circle cx="31" cy="33" r="1.8" fill="#1E2330"/><circle cx="41" cy="33" r="1.8" fill="#1E2330"/>' + boca + '</svg>';
  };

  /* ---------- escenas isométricas (una por módulo) ---------- */
  var E = {};
  E.portada = function () {
    var h = suelo(230, 200);
    h += box(40, 30, 0, 120, 90, 80, '#E2AE97', { top: C.ter, left: C.terS, right: '#D99C82' });
    h += panelY(55, 120, 18, 24, 24, C.crema) + panelY(95, 120, 18, 24, 24, C.crema) + panelY(55, 120, 50, 24, 20, C.crema) + panelY(95, 120, 50, 24, 20, C.crema);
    h += panelX(160, 45, 0, 22, 44, C.tinta) + panelX(160, 80, 30, 26, 22, '#FBEAE2');
    h += box(42, 32, 80, 116, 86, 4, C.tinta);
    h += box(175, 120, 0, 6, 6, 50, C.tinta) + box(215, 120, 0, 6, 6, 50, C.tinta);
    h += panelY(172, 126, 30, 52, 44, C.crema);
    h += panelY(178, 126, 58, 14, 10, C.oro) + panelY(196, 126, 58, 20, 10, C.ter) + panelY(178, 126, 44, 22, 8, C.azulL) + panelY(204, 126, 44, 12, 8, C.oro);
    h += pj('nadia', 185, 170) + pj('samuel', 215, 160);
    h += planta(15, 150);
    return svg('-230 -40 470 330', h, 'Ilustración isométrica: una oficina de empleo con un tablón de ofertas y dos jóvenes que las miran', 0, 0);
  };
  E.m1 = function () {
    var h = suelo(220, 190);
    h += box(30, 20, 0, 150, 10, 90, C.crema, { top: C.arena2, right: '#E8DFD0' });
    var notas = [[40, 50, C.oroL], [72, 62, C.terS], [104, 50, C.azulL], [136, 66, C.verdeL], [48, 22, C.terS], [86, 28, C.oroL], [124, 24, C.azulL]];
    notas.forEach(function (n) { h += panelY(n[0], 30, n[1] - 10, 24, 20, n[2]); });
    h += '<g transform="translate(' + P(160, 120, 0)[0] + ',' + P(160, 120, 0)[1] + ')"><ellipse cx="0" cy="0" rx="40" ry="20" fill="' + C.tinta + '"/><ellipse cx="0" cy="-6" rx="40" ry="20" fill="' + C.crema + '" stroke="' + C.tinta + '" stroke-width="3"/>' +
      '<path d="M0 -20 L7 -6 L0 8 L-7 -6z" fill="' + C.ter + '"/><path d="M0 -20 L7 -6 L-7 -6z" fill="' + C.tinta + '"/></g>';
    h += pj('javier', 90, 120, { brazo: true });
    h += planta(195, 30);
    return svg('-200 -50 420 310', h, 'Ilustración: Javier ante un panel de notas de colores sobre sus intereses y una brújula en el suelo');
  };
  E.m2 = function () {
    var h = suelo(240, 220, '#DCE7DA');
    h += box(20, 20, 0, 60, 50, 70, '#9DB8EA', { top: '#C9D8F4' }) + panelY(30, 70, 30, 12, 16, C.crema) + panelY(54, 70, 30, 12, 16, C.crema) + panelY(30, 70, 50, 12, 12, C.crema) + panelY(54, 70, 50, 12, 12, C.crema);
    h += box(110, 15, 0, 70, 45, 40, C.terS, { top: C.ter }) + box(150, 20, 40, 14, 14, 30, '#8A8F99');
    h += box(25, 110, 0, 55, 45, 30, '#F4E3B5', { top: C.oro }) + panelY(35, 155, 0, 16, 18, C.tinta);
    h += box(120, 100, 0, 60, 55, 55, C.crema, { top: '#E8DFD0' }) + panelY(140, 155, 25, 18, 18, C.ko || '#C2362F') + panelY(146, 155, 29, 6, 10, C.crema) + panelY(144, 155, 32, 10, 4, C.crema);
    h += box(200, 60, 0, 10, 10, 4, '#C98E6B') + '<circle cx="' + P(205, 65, 22)[0] + '" cy="' + P(205, 65, 22)[1] + '" r="14" fill="' + C.verde + '"/>';
    h += pj('malak', 100, 200, { s: .8 }) + pj('ivan', 200, 190, { s: .8 });
    return svg('-215 -60 450 330', h, 'Ilustración: un pequeño barrio con oficinas, un taller, una tienda y un centro de salud, y dos jóvenes paseando');
  };
  E.m3 = function () {
    var h = suelo(220, 200);
    h += box(30, 40, 0, 100, 55, 36, '#C98E6B', { top: '#E2B48F' });
    h += box(50, 50, 36, 40, 28, 2, C.tinta) + panelX(90, 50, 36, 28, 26, '#2E3550');
    h += panelX(91, 53, 40, 22, 18, C.azulL);
    h += box(105, 72, 36, 12, 18, 2, '#2E3550');
    h += box(170, 110, 0, 6, 6, 80, C.tinta);
    h += '<polygon points="' + pts([[176, 106, 72], [215, 106, 72], [225, 106, 64], [215, 106, 56], [176, 106, 56]]) + '" fill="' + C.ter + '"/>';
    h += '<polygon points="' + pts([[170, 110, 52], [135, 110, 52], [125, 110, 44], [135, 110, 36], [170, 110, 36]]) + '" fill="' + C.azul + '"/>';
    h += '<polygon points="' + pts([[176, 106, 32], [205, 106, 32], [213, 106, 26], [205, 106, 20], [176, 106, 20]]) + '" fill="' + C.verde + '"/>';
    h += box(30, 140, 0, 22, 16, 36, C.ter) + plano(30, 140, 36, 22, 16, '#D99C82');
    h += pj('ivan', 120, 150, { brazo: true });
    return svg('-200 -60 430 310', h, 'Ilustración: Iván ante un poste con tres flechas de colores, junto a una mesa con un portátil y un buzón');
  };
  E.m4 = function () {
    var h = suelo(220, 200, C.terS);
    h += '<g transform="translate(-10,-6)">' + plano(30, 30, 2, 130, 150, '#1E233022') + '</g>';
    h += plano(30, 30, 4, 130, 150, C.blanco);
    [[45, 50, 70, C.tinta], [45, 68, 46, '#B6AFA3'], [45, 92, 90, C.terL], [45, 104, 70, C.terL], [45, 124, 80, C.oroL], [45, 146, 96, C.verdeL], [45, 158, 60, C.verdeL]].forEach(function (l) {
      h += plano(l[0], l[1], 5, l[2], 6, l[3]);
    });
    var c = P(150, 70, 40);
    h += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="34" fill="#FFFFFF66" stroke="' + C.tinta + '" stroke-width="7"/><path d="M' + (+c[0] + 24) + ' ' + (+c[1] + 24) + 'l26 24" stroke="' + C.tinta + '" stroke-width="11" stroke-linecap="round"/>';
    h += pj('nadia', 200, 150);
    return svg('-190 -60 410 300', h, 'Ilustración: una oferta de empleo enorme sobre el suelo y una lupa que destaca uno de sus requisitos');
  };
  E.m5 = function () {
    var h = suelo(220, 190);
    h += box(30, 40, 0, 140, 80, 40, C.crema, { top: '#E8DFD0' });
    h += box(50, 55, 40, 60, 70, 3, C.blanco) + box(46, 50, 43, 60, 70, 3, C.blanco);
    h += plano(54, 58, 46.5, 22, 22, C.terS) + plano(82, 58, 46.5, 18, 5, C.tinta) + plano(82, 68, 46.5, 14, 4, '#B6AFA3');
    [86, 96, 106].forEach(function (y) { h += plano(54, y, 46.5, 48, 4, '#CFC6B6'); });
    h += plano(54, 80, 46.5, 10, 3, C.ter) + plano(54, 92, 46.5, 10, 3, C.ter);
    h += box(125, 60, 40, 30, 6, 3, C.oro) + box(155, 60, 40, 6, 6, 3, C.tinta);
    h += box(185, 30, 0, 24, 24, 60, C.terS, { top: C.ter });
    h += pj('lucia', 150, 160);
    return svg('-200 -40 420 300', h, 'Ilustración: Lucía junto a una mesa con su currículum impreso y un lápiz');
  };
  E.m6 = function () {
    var h = suelo(220, 190);
    h += plano(40, 50, 2, 110, 80, C.blanco) + '<polyline points="' + pts([[40, 50, 2], [95, 90, 2], [150, 50, 2]]) + '" fill="none" stroke="' + C.arena2 + '" stroke-width="3"/>';
    h += box(40, 50, 0, 110, 80, 3, C.oroL, { top: '#FBE7A6' });
    h += '<polygon points="' + pts([[40, 50, 3], [95, 90, 3], [150, 50, 3]]) + '" fill="#F8D877"/><polygon points="' + pts([[40, 130, 3], [95, 90, 3], [150, 130, 3]]) + '" fill="#F4CF5F"/>';
    var c = P(95, 90, 3); h += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="9" fill="' + C.ter + '"/>';
    var a = P(170, 40, 90);
    h += '<g transform="translate(' + a[0] + ',' + a[1] + ') rotate(-18)"><polygon points="0,0 54,14 12,20" fill="' + C.crema + '" stroke="' + C.tinta + '" stroke-width="2"/><polygon points="12,20 54,14 18,30" fill="#E8DFD0" stroke="' + C.tinta + '" stroke-width="2"/></g>';
    h += '<path d="M' + (+a[0] - 90) + ' ' + (+a[1] + 70) + ' q40 -50 80 -40" fill="none" stroke="' + C.tinta + '" stroke-width="2" stroke-dasharray="5 6"/>';
    h += pj('malak', 175, 150, { brazo: true });
    return svg('-200 -40 420 300', h, 'Ilustración: un sobre con su sello y un avión de papel que sale volando, lanzado por Malak');
  };
  E.m7 = function () {
    var h = suelo(220, 200, '#E6EEFB');
    h += box(70, 70, 0, 70, 12, 130, C.tinta);
    h += panelY(76, 82, 10, 58, 112, C.crema);
    h += panelY(84, 82.5, 92, 20, 20, C.azulL) + panelY(108, 82.5, 104, 22, 5, C.tinta) + panelY(108, 82.5, 96, 18, 4, '#B6AFA3');
    h += panelY(84, 82.5, 60, 44, 24, C.arena) + panelY(84, 82.5, 30, 44, 24, C.arena) + panelY(88, 82.5, 74, 20, 4, C.ter) + panelY(88, 82.5, 44, 26, 4, C.verde);
    var nodos = [[30, 150, 40], [180, 40, 70], [190, 150, 30], [20, 40, 100]];
    var cen = P(105, 76, 150);
    nodos.forEach(function (n, i) { var q = P(n[0], n[1], n[2]); h += '<line x1="' + cen[0] + '" y1="' + cen[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="' + C.azul + '" stroke-width="2" stroke-dasharray="4 5"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="13" fill="' + [C.ter, C.verde, C.oro, C.azul][i] + '"/><circle cx="' + q[0] + '" cy="' + (+q[1] - 3) + '" r="4" fill="' + C.crema + '"/><path d="M' + (+q[0] - 6) + ' ' + (+q[1] + 7) + 'a6 5 0 0 1 12 0" fill="' + C.crema + '"/>'; });
    h += '<circle cx="' + cen[0] + '" cy="' + cen[1] + '" r="8" fill="' + C.azul + '"/>';
    h += pj('malak', 160, 160);
    return svg('-200 -110 420 360', h, 'Ilustración: un móvil gigante con un perfil profesional y una red de contactos conectados a él');
  };
  E.m8 = function () {
    var h = suelo(230, 200);
    var t = P(110, 80, 150), m = P(110, 80, 60);
    h += '<path d="M' + (+t[0] - 90) + ' ' + t[1] + ' L' + (+t[0] + 90) + ' ' + t[1] + ' L' + (+m[0] + 16) + ' ' + m[1] + ' L' + (+m[0] + 16) + ' ' + (+m[1] + 40) + ' L' + (+m[0] - 16) + ' ' + (+m[1] + 40) + ' L' + (+m[0] - 16) + ' ' + m[1] + 'z" fill="' + C.terS + '" stroke="' + C.ter + '" stroke-width="3"/>';
    h += '<ellipse cx="' + t[0] + '" cy="' + t[1] + '" rx="90" ry="22" fill="' + C.ter + '"/><ellipse cx="' + t[0] + '" cy="' + t[1] + '" rx="80" ry="17" fill="#8E3014"/>';
    [[-50, -4, C.azul], [-22, 4, C.verde], [8, -6, '#7A2343'], [36, 2, '#2E3550'], [60, -3, C.gris]].forEach(function (d) { h += '<circle cx="' + (+t[0] + d[0]) + '" cy="' + (+t[1] + d[1] - 8) + '" r="8" fill="' + d[2] + '"/>'; });
    h += pj('lucia', 150, 150);
    h += box(20, 140, 0, 40, 30, 26, C.crema, { top: '#E8DFD0' }) + pj('rrhh', 40, 190, { s: .9 });
    return svg('-200 -120 430 370', h, 'Ilustración: un embudo por el que entran muchas candidaturas y sale una persona seleccionada');
  };
  E.m9 = function () {
    var h = suelo(230, 200);
    h += box(60, 70, 0, 100, 50, 34, C.crema, { top: '#E8DFD0' });
    h += box(80, 80, 34, 22, 16, 2, C.blanco) + box(130, 88, 34, 8, 8, 12, C.azulL);
    h += box(85, 30, 0, 30, 24, 22, C.tinta) + box(85, 30, 22, 30, 4, 30, C.tinta);
    h += pj('rrhh', 100, 58);
    h += box(95, 140, 0, 30, 24, 22, C.ter) + box(95, 160, 22, 30, 4, 30, C.ter);
    h += pj('samuel', 110, 150);
    h += planta(185, 40);
    return svg('-200 -60 420 300', h, 'Ilustración: una entrevista de trabajo; la entrevistadora y Samuel, sentados a una mesa');
  };
  E.m10 = function () {
    var h = suelo(220, 190);
    h += box(30, 20, 0, 150, 10, 100, C.crema, { top: C.arena2, right: '#E8DFD0' });
    for (var r = 0; r < 4; r++) for (var c = 0; c < 6; c++) {
      var col = (r * 6 + c) % 5 === 0 ? C.ter : ((r * 6 + c) % 7 === 0 ? C.verde : '#E8DFD0');
      h += panelY(40 + c * 22, 30, 74 - r * 20, 18, 15, col);
    }
    h += panelY(40, 30, 92, 130, 4, C.tinta);
    h += box(150, 120, 0, 40, 30, 50, C.oroL, { top: C.oro }) + plano(156, 124, 50.5, 28, 4, C.tinta) + plano(156, 132, 50.5, 20, 4, C.tinta) + plano(156, 140, 50.5, 24, 4, C.tinta);
    h += pj('lucia', 100, 140, { brazo: true });
    return svg('-200 -60 420 300', h, 'Ilustración: Lucía planifica su búsqueda en un calendario de pared, junto a una lista de tareas');
  };
  E.dossier = function () {
    var h = suelo(200, 170);
    h += box(40, 40, 0, 110, 90, 10, C.ter, { top: '#D45A30' });
    h += box(46, 46, 10, 98, 78, 6, C.blanco);
    h += box(46, 46, 16, 98, 78, 4, C.crema);
    h += plano(56, 54, 20.5, 40, 6, C.tinta) + plano(56, 66, 20.5, 70, 4, '#CFC6B6') + plano(56, 76, 20.5, 60, 4, '#CFC6B6') + plano(56, 90, 20.5, 76, 16, C.terS);
    return svg('-170 -20 350 230', h, 'Ilustración: una carpeta con tus documentos de búsqueda de empleo');
  };
  /* edificio de la escape room: 6 salas; las resueltas se iluminan */
  E.escape = function (hechas) {
    hechas = hechas || [];
    var h = suelo(260, 130, '#2F3650');
    for (var c = 0; c < 3; c++) {
      for (var f = 0; f < 2; f++) {
        var i = f * 3 + c, on = hechas.indexOf(i) >= 0;
        h += box(20 + c * 76, 25, f * 56, 70, 80, 52, on ? '#F2B416' : '#3E4663', { top: on ? '#FBE7A6' : '#4C5575', left: on ? '#F2B416' : '#3E4663', right: on ? '#D99A0B' : '#343B55' });
        h += panelY(32 + c * 76, 105, f * 56 + 10, 20, 30, on ? '#FFF4CC' : '#2A3047');
        var l = P(20 + c * 76 + 50, 105, f * 56 + 18);
        h += '<text x="' + l[0] + '" y="' + l[1] + '" text-anchor="middle" font-family="Sora, sans-serif" font-weight="800" font-size="17" fill="' + (on ? C.tinta : '#C9CEDB') + '">' + (i + 1) + '</text>';
      }
    }
    h += box(240, 40, 0, 6, 6, 70, '#8A92A8') + '<polygon points="' + pts([[246, 40, 70], [276, 40, 70], [276, 40, 55], [246, 40, 55]]) + '" fill="' + (hechas.length >= 6 ? C.verde : C.ter) + '"/>';
    return svg('-140 -120 400 330', h, 'Edificio de la escape room con seis salas; ' + hechas.length + ' de 6 resueltas');
  };
  I.escena = function (k, arg) { return E[k] ? E[k](arg) : ''; };

  /* ---------- infografías ---------- */
  function T(x, y, lineas, o) {
    o = o || {};
    if (!Array.isArray(lineas)) lineas = [lineas];
    var lh = o.lh || (o.s || 15) * 1.3;
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '" font-family="' + (o.f || 'Inter, sans-serif') + '" font-size="' + (o.s || 15) + '" font-weight="' + (o.w || 500) + '" fill="' + (o.c || C.tinta) + '">' +
      lineas.map(function (l, i) { return '<tspan x="' + x + '" dy="' + (i ? lh : 0) + '">' + B.esc(l) + '</tspan>'; }).join('') + '</text>';
  }
  function info(vb, inner, label) { return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + B.esc(label) + '" focusable="false">' + inner + '</svg>'; }
  var F = {};
  F.perfil = function () {
    var h = '<circle cx="230" cy="150" r="110" fill="' + C.terS + '" opacity=".85"/><circle cx="370" cy="150" r="110" fill="' + C.azulL + '" opacity=".7"/><circle cx="300" cy="265" r="110" fill="' + C.verdeL + '" opacity=".7"/>';
    h += T(185, 110, ['Lo que', 'te interesa'], { w: 700, s: 17 }) + T(185, 158, ['intereses, valores,', 'motivaciones'], { s: 13, c: C.gris });
    h += T(415, 110, ['Lo que', 'sabes hacer'], { w: 700, s: 17 }) + T(415, 158, ['competencias técnicas', 'y personales'], { s: 13, c: C.gris });
    h += T(300, 318, ['Lo que se necesita'], { w: 700, s: 17 }) + T(300, 340, ['ofertas y sectores con empleo'], { s: 13, c: C.gris });
    h += '<circle cx="300" cy="190" r="38" fill="' + C.tinta + '"/>' + T(300, 186, ['Tu', 'objetivo'], { w: 800, s: 14, c: C.crema, f: 'Sora, sans-serif' });
    return info('40 20 520 360', h, 'Esquema de tres círculos que se cruzan: lo que te interesa, lo que sabes hacer y lo que se necesita en el mercado. En el centro, tu objetivo profesional.');
  };
  F.mercado = function () {
    var h = '<rect x="20" y="40" width="200" height="230" rx="18" fill="' + C.terS + '"/><rect x="420" y="40" width="200" height="230" rx="18" fill="' + C.azulL + '"/>';
    h += T(120, 75, ['Demanda de empleo'], { w: 800, s: 16 }) + T(120, 102, ['Personas que buscan', 'trabajo y se inscriben', 'como demandantes'], { s: 13.5 });
    h += T(520, 75, ['Oferta de empleo'], { w: 800, s: 16 }) + T(520, 102, ['Puestos que las', 'empresas y las', 'administraciones', 'necesitan cubrir'], { s: 13.5 });
    [0, 1, 2].forEach(function (i) { h += '<circle cx="' + (80 + i * 40) + '" cy="210" r="14" fill="' + C.ter + '"/>'; h += '<rect x="' + (470 + i * 36) + '" y="196" width="28" height="28" rx="6" fill="' + C.azul + '"/>'; });
    h += '<path d="M230 155h70 M340 155h70" stroke="' + C.tinta + '" stroke-width="3" marker-end="url(#fl)"/><defs><marker id="fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="' + C.tinta + '"/></marker></defs>';
    h += '<path d="M410 155h-70" stroke="' + C.tinta + '" stroke-width="3" marker-end="url(#fl)"/>';
    h += '<circle cx="320" cy="155" r="58" fill="' + C.tinta + '"/>' + T(320, 140, ['Intermediación'], { w: 800, s: 12.5, c: C.crema }) + T(320, 160, ['servicios de empleo,', 'portales, agencias,', 'contactos'], { s: 11, c: '#E4DCCD' });
    h += T(320, 300, ['Ojo: la persona que busca trabajo «demanda» empleo; la empresa lo «ofrece».'], { s: 13.5, w: 600, c: C.gris });
    return info('0 20 640 300', h, 'Esquema: a la izquierda, la demanda de empleo (personas que buscan trabajo); a la derecha, la oferta de empleo (puestos que necesitan cubrir empresas y administraciones). En medio, la intermediación: servicios de empleo, portales, agencias y contactos.');
  };
  F.iceberg = function () {
    var h = '<rect x="0" y="130" width="640" height="230" fill="#DCE7F6"/><path d="M0 130h640" stroke="' + C.azul + '" stroke-width="2"/>';
    h += '<polygon points="270,40 370,40 410,130 230,130" fill="' + C.crema + '" stroke="' + C.azulL + '" stroke-width="2"/>';
    h += '<polygon points="230,130 410,130 500,250 450,340 190,340 140,250" fill="#A9C1EC" stroke="' + C.azul + '" stroke-width="2"/>';
    h += T(320, 70, ['Mercado visible'], { w: 800, s: 15 }) + T(320, 92, ['ofertas publicadas'], { s: 12.5 });
    h += T(110, 60, ['portales de empleo', 'servicios públicos', 'webs de empresas', 'boletines oficiales'], { s: 13, a: 'middle', c: C.gris });
    h += T(320, 175, ['Mercado oculto'], { w: 800, s: 15 }) + T(320, 200, ['puestos que se cubren sin', 'publicar una oferta'], { s: 12.5 });
    h += T(320, 250, ['contactos y recomendaciones', 'autocandidaturas', 'bolsas internas', 'formación en empresa'], { s: 13, c: C.tinta });
    h += T(565, 200, ['Para llegar', 'hace falta', 'iniciativa:', 'red, carta y', 'seguimiento'], { s: 13, w: 600, c: C.azul });
    return info('0 20 640 340', h, 'Iceberg del mercado de trabajo. Arriba, el mercado visible: ofertas publicadas en portales, servicios públicos de empleo, webs de empresas y boletines oficiales. Bajo el agua, el mercado oculto: puestos que se cubren sin publicar oferta, a través de contactos, recomendaciones, autocandidaturas, bolsas internas y la formación en empresa.');
  };
  F.oferta = function () {
    var h = '<rect x="170" y="10" width="300" height="400" rx="16" fill="#FFFFFF" stroke="' + C.line + '" stroke-width="2"/>';
    var filas = [[30, 160, 16, C.tinta], [56, 110, 10, '#B6AFA3'], [92, 240, 56, C.terS], [160, 240, 48, '#FDF3D3'], [220, 240, 50, '#E6EEFB'], [282, 240, 64, '#E3F2E9'], [360, 130, 32, C.tinta]];
    filas.forEach(function (f) { h += '<rect x="200" y="' + f[0] + '" width="' + f[1] + '" height="' + f[2] + '" rx="8" fill="' + f[3] + '"/>'; });
    var etq = [[43, 'Puesto y empresa', 'quién busca y qué', C.tinta], [120, 'Requisitos obligatorios', 'sin ellos te descartan', C.ter], [184, 'Valorables', 'suman, no excluyen', '#875800'], [245, 'Competencias', 'técnicas y transversales', C.azul], [314, 'Condiciones', 'jornada, salario, contrato, lugar', C.verde], [376, 'Cómo inscribirse', 'canal, plazo y documentos', C.tinta]];
    etq.forEach(function (e, i) {
      var izq = i % 2 === 0, x = izq ? 150 : 490;
      h += '<line x1="' + (izq ? 165 : 475) + '" y1="' + e[0] + '" x2="' + (izq ? 200 : 440) + '" y2="' + e[0] + '" stroke="' + e[3] + '" stroke-width="2"/>';
      h += '<circle cx="' + (izq ? 200 : 440) + '" cy="' + e[0] + '" r="4" fill="' + e[3] + '"/>';
      h += T(x, e[0] - 2, [e[1]], { a: izq ? 'end' : 'start', w: 800, s: 14, c: e[3] }) + T(x, e[0] + 16, [e[2]], { a: izq ? 'end' : 'start', s: 12, c: C.gris });
    });
    return info('0 0 640 420', h, 'Anatomía de una oferta de empleo: puesto y empresa; requisitos obligatorios, sin los que te descartan; requisitos valorables, que suman pero no excluyen; competencias técnicas y transversales; condiciones (jornada, salario, contrato y lugar) y cómo inscribirse (canal, plazo y documentos).');
  };
  F.cvtipos = function () {
    var h = '';
    var tipos = [['Cronológico', 'Experiencia y formación', 'ordenadas por fechas,', 'de la más reciente', 'a la más antigua.', 'Si tu trayectoria', 'es continua.'],
      ['Funcional', 'Agrupa por', 'competencias y logros,', 'sin seguir las fechas.', '', 'Si tienes poca', 'experiencia o huecos.'],
      ['Combinado', 'Primero competencias', 'clave; después,', 'la trayectoria', 'con fechas.', 'El más versátil', 'para empezar.']];
    tipos.forEach(function (t, i) {
      var x = 20 + i * 210;
      h += '<rect x="' + x + '" y="10" width="190" height="320" rx="14" fill="' + (i === 2 ? C.terS : C.blanco) + '" stroke="' + C.line + '" stroke-width="2"/>';
      h += T(x + 95, 42, [t[0]], { w: 800, s: 17, f: 'Sora, sans-serif' });
      for (var k = 0; k < 4; k++) {
        var y = 64 + k * 26;
        if (i === 0) h += '<rect x="' + (x + 20) + '" y="' + y + '" width="30" height="14" rx="4" fill="' + C.ter + '"/><rect x="' + (x + 58) + '" y="' + y + '" width="' + (110 - k * 12) + '" height="14" rx="4" fill="#CFC6B6"/>';
        if (i === 1) h += '<circle cx="' + (x + 30) + '" cy="' + (y + 7) + '" r="7" fill="' + C.azul + '"/><rect x="' + (x + 46) + '" y="' + y + '" width="' + (120 - k * 10) + '" height="14" rx="4" fill="#CFC6B6"/>';
        if (i === 2) h += (k < 2 ? '<circle cx="' + (x + 30) + '" cy="' + (y + 7) + '" r="7" fill="' + C.azul + '"/>' : '<rect x="' + (x + 20) + '" y="' + y + '" width="26" height="14" rx="4" fill="' + C.ter + '"/>') + '<rect x="' + (x + 52) + '" y="' + y + '" width="' + (110 - k * 8) + '" height="14" rx="4" fill="#CFC6B6"/>';
      }
      h += T(x + 95, 188, t.slice(1, 5), { s: 13 }) + T(x + 95, 280, t.slice(5), { s: 13, w: 700, c: C.ter });
    });
    return info('0 0 660 340', h, 'Los tres tipos de currículum. Cronológico: experiencia y formación ordenadas por fechas, de la más reciente a la más antigua; útil si tu trayectoria es continua. Funcional: agrupa por competencias y logros, sin seguir las fechas; útil con poca experiencia o con huecos. Combinado: primero las competencias clave y después la trayectoria con fechas; el más versátil para empezar.');
  };
  F.carta = function () {
    var h = '<rect x="140" y="10" width="360" height="420" rx="10" fill="#FFFFFF" stroke="' + C.line + '" stroke-width="2"/>';
    var bl = [[30, 40, C.arena, '1 Encabezado y saludo', 'a una persona concreta si es posible'], [86, 56, C.terS, '2 Gancho', 'por qué escribes y a qué puesto'], [158, 80, '#E6EEFB', '3 Lo que aportas', 'dos o tres competencias con pruebas'], [254, 60, '#E3F2E9', '4 Por qué esa empresa', 'demuestra que la conoces'], [330, 50, '#FDF3D3', '5 Cierre y despedida', 'propón una entrevista; firma']];
    bl.forEach(function (b, i) {
      h += '<rect x="165" y="' + b[0] + '" width="310" height="' + b[1] + '" rx="8" fill="' + b[2] + '"/>';
      var izq = i % 2 === 0, x = izq ? 130 : 510, y = b[0] + b[1] / 2;
      h += T(x, y - 2, [b[3]], { a: izq ? 'end' : 'start', w: 800, s: 14 }) + T(x, y + 16, [b[4]], { a: izq ? 'end' : 'start', s: 12, c: C.gris });
    });
    h += T(320, 420, ['Una página como máximo · tono profesional y cercano'], { s: 12.5, c: C.gris, w: 600 });
    return info('0 0 640 440', h, 'Estructura de la carta de presentación en cinco bloques: 1, encabezado y saludo, a una persona concreta si es posible; 2, gancho: por qué escribes y a qué puesto; 3, lo que aportas: dos o tres competencias con pruebas; 4, por qué esa empresa, demostrando que la conoces; 5, cierre y despedida, proponiendo una entrevista. Una página como máximo.');
  };
  F.huella = function () {
    var h = '<circle cx="320" cy="200" r="170" fill="' + C.arena + '"/><circle cx="320" cy="200" r="118" fill="#C9D8F4"/><circle cx="320" cy="200" r="64" fill="' + C.azul + '"/>';
    h += T(320, 195, ['Lo que', 'publicas tú'], { w: 800, s: 14, c: C.crema });
    h += T(320, 112, ['Lo que publican de ti'], { w: 800, s: 14 }) + T(320, 130, ['etiquetas, comentarios, fotos de grupo'], { s: 11.5, c: C.gris });
    h += T(320, 50, ['Lo que queda sin que lo veas'], { w: 800, s: 14 }) + T(320, 68, ['búsquedas, «me gusta», cuentas antiguas'], { s: 11.5, c: C.gris });
    h += T(320, 395, ['Todo junto forma tu huella digital y, con ella, tu reputación.'], { s: 13, w: 600, c: C.gris });
    return info('0 20 640 390', h, 'Tres círculos concéntricos de la huella digital. En el centro, lo que publicas tú. Alrededor, lo que publican de ti: etiquetas, comentarios, fotos de grupo. En el exterior, lo que queda sin que lo veas: búsquedas, «me gusta», cuentas antiguas. Todo junto forma tu huella digital y tu reputación.');
  };
  F.embudo = function () {
    var fases = [['Reclutamiento', 'atraer candidaturas'], ['Preselección', 'CV, requisitos, filtros'], ['Pruebas', 'profesionales, psicotécnicas, dinámicas'], ['Entrevista', 'una o varias'], ['Decisión', 'y comunicación'], ['Incorporación', 'acogida en el puesto']];
    var h = '';
    fases.forEach(function (f, i) {
      var w = 560 - i * 70, x = 320 - w / 2, y = 10 + i * 58;
      h += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="48" rx="12" fill="' + [C.terS, '#F0C2AE', '#E8A98E', C.ter, '#8E3014', C.tinta][i] + '"/>';
      h += T(320, y + 21, [f[0]], { w: 800, s: 15, c: i > 2 ? C.crema : C.tinta }) + T(320, y + 38, [f[1]], { s: 11.5, c: i > 2 ? '#F5E6DE' : C.tinta });
    });
    return info('0 0 640 360', h, 'Embudo del proceso de selección en seis fases: reclutamiento, para atraer candidaturas; preselección, con el CV, los requisitos y los filtros; pruebas profesionales, psicotécnicas o dinámicas de grupo; una o varias entrevistas; decisión y comunicación; incorporación y acogida en el puesto.');
  };
  F.entrevista = function () {
    var col = [['Antes', C.azul, ['Investiga la empresa', 'Relee la oferta y tu CV', 'Prepara 3 ejemplos', 'Ensaya en voz alta', 'Planifica cómo llegar']],
      ['Durante', C.ter, ['Llega con 10 minutos', 'Saluda y escucha', 'Responde con ejemplos', 'Cuida la postura', 'Haz tus preguntas']],
      ['Después', C.verde, ['Anota qué preguntaron', 'Agradece por correo', 'Respeta los plazos', 'Haz seguimiento', 'Aprende para la próxima']]];
    var h = '';
    col.forEach(function (c, i) {
      var x = 20 + i * 210;
      h += '<rect x="' + x + '" y="10" width="190" height="300" rx="16" fill="#FFFFFF" stroke="' + c[1] + '" stroke-width="3"/><rect x="' + x + '" y="10" width="190" height="50" rx="16" fill="' + c[1] + '"/><rect x="' + x + '" y="40" width="190" height="20" fill="' + c[1] + '"/>';
      h += T(x + 95, 42, [c[0]], { w: 800, s: 19, c: C.crema, f: 'Sora, sans-serif' });
      c[2].forEach(function (t, k) { h += '<circle cx="' + (x + 22) + '" cy="' + (88 + k * 46) + '" r="6" fill="' + c[1] + '"/>' + T(x + 36, 93 + k * 46, [t], { a: 'start', s: 13.5 }); });
      if (i < 2) h += '<path d="M' + (x + 194) + ' 160h12" stroke="' + C.tinta + '" stroke-width="3"/>';
    });
    return info('0 0 660 320', h, 'La entrevista en tres momentos. Antes: investiga la empresa, relee la oferta y tu CV, prepara tres ejemplos, ensaya en voz alta y planifica cómo llegar. Durante: llega con diez minutos de margen, saluda y escucha, responde con ejemplos, cuida la postura y haz tus preguntas. Después: anota qué te preguntaron, agradece por correo, respeta los plazos, haz seguimiento y aprende para la próxima.');
  };
  F.ciclo = function () {
    var et = [['Objetivo', 'qué, dónde, cuándo'], ['Canales', 'dónde buscar'], ['Candidaturas', 'CV y carta a medida'], ['Seguimiento', 'tablero y llamadas'], ['Evaluar', '¿qué funciona?'], ['Ajustar', 'cambia lo que no']];
    var h = '<circle cx="320" cy="200" r="130" fill="none" stroke="' + C.arena2 + '" stroke-width="16"/>';
    et.forEach(function (e, i) {
      var a = -Math.PI / 2 + i * Math.PI / 3, x = 320 + 130 * Math.cos(a), y = 200 + 130 * Math.sin(a);
      h += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="50" fill="' + [C.ter, C.azul, C.verde, '#875800', '#7A2343', C.tinta][i] + '"/>';
      h += T(x.toFixed(1), (y - 2).toFixed(1), [e[0]], { w: 800, s: 13, c: C.crema }) + T(x.toFixed(1), (y + 15).toFixed(1), [e[1]], { s: 9.8, c: '#F5EEE6' });
    });
    h += T(320, 196, ['Tu plan'], { w: 800, s: 20, f: 'Sora, sans-serif' }) + T(320, 218, ['un ciclo que se repite'], { s: 12.5, c: C.gris });
    return info('120 10 400 380', h, 'Ciclo del plan de búsqueda de empleo en seis pasos que se repiten: objetivo (qué, dónde y cuándo), canales (dónde buscar), candidaturas (CV y carta a medida), seguimiento (tablero y llamadas), evaluar (qué funciona) y ajustar (cambiar lo que no funciona).');
  };
  C.line = '#E4DCCD';
  I.info = function (k) { return F[k] ? F[k]() : ''; };
})();
