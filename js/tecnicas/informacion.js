/* Campus FOL FP · TÉCNICAS DE ESTUDIO · Bloque 3 (Organiza la información) */
(function () {
  'use strict';
  var TE = window.TE, esc = TE.esc, ic = TE.ic, $ = TE.$, $$ = TE.$$;
  var V = '#0E7C86', V2 = '#9ED3D8';

  /* ---------- las ocho formas, con un dibujo cada una ---------- */
  var FORMAS = [
    { id: 'esquema', t: 'Esquema', u: 'El tema tiene apartados y subapartados (jerarquía).', ej: 'IPE II · UD 6: el marketing y sus apartados.',
      svg: '<rect x="10" y="10" width="70" height="10" rx="3" fill="' + V + '"/><rect x="26" y="28" width="90" height="8" rx="3" fill="' + V2 + '"/><rect x="42" y="42" width="80" height="7" rx="3" fill="#E4DCCD"/><rect x="42" y="54" width="64" height="7" rx="3" fill="#E4DCCD"/><rect x="26" y="68" width="76" height="8" rx="3" fill="' + V2 + '"/>' },
    { id: 'mapa', t: 'Mapa conceptual', u: 'Quieres ver cómo se relacionan los conceptos, con palabras de enlace.', ej: 'IPE I · UD 1: riesgo, daño y prevención.',
      svg: '<rect x="70" y="6" width="60" height="16" rx="5" fill="' + V + '"/><line x1="100" y1="22" x2="45" y2="58" stroke="#9A8FC6" stroke-width="2"/><line x1="100" y1="22" x2="155" y2="58" stroke="#9A8FC6" stroke-width="2"/><rect x="58" y="34" width="40" height="7" rx="2" fill="#F5F0E7"/><rect x="15" y="58" width="60" height="16" rx="5" fill="' + V2 + '"/><rect x="125" y="58" width="60" height="16" rx="5" fill="' + V2 + '"/>' },
    { id: 'mental', t: 'Mapa mental', u: 'Necesitas generar ideas o tener una visión global y creativa.', ej: 'IPE II · UD 4: ideas para tu proyecto.',
      svg: '<ellipse cx="100" cy="44" rx="28" ry="14" fill="' + V + '"/>' + [[30, 14], [170, 14], [24, 74], [176, 74], [100, 82]].map(function (p) { return '<path d="M100 44 Q' + ((100 + p[0]) / 2) + ' ' + (p[1] + 10) + ' ' + p[0] + ' ' + p[1] + '" stroke="' + V2 + '" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#F2B416"/>'; }).join('') },
    { id: 'resumen', t: 'Resumen', u: 'Debes contar con tus palabras las ideas clave de un texto, en pocas líneas.', ej: 'Sostenibilidad · UD 1: el desarrollo sostenible en diez líneas.',
      svg: [12, 26, 40, 54, 68].map(function (y, i) { return '<rect x="14" y="' + y + '" width="' + [172, 160, 168, 150, 96][i] + '" height="7" rx="3" fill="' + (i ? '#E4DCCD' : V) + '"/>'; }).join('') },
    { id: 'cuadro', t: 'Cuadro comparativo', u: 'Comparas dos o más cosas según los mismos criterios.', ej: 'IPE II · UD 9: persona física frente a sociedad.',
      svg: '<rect x="10" y="8" width="180" height="72" rx="6" fill="#fff" stroke="#C8BDAA"/><rect x="10" y="8" width="180" height="16" rx="6" fill="' + V + '"/><line x1="70" y1="8" x2="70" y2="80" stroke="#C8BDAA"/><line x1="130" y1="8" x2="130" y2="80" stroke="#C8BDAA"/><line x1="10" y1="42" x2="190" y2="42" stroke="#C8BDAA"/><line x1="10" y1="61" x2="190" y2="61" stroke="#C8BDAA"/><rect x="16" y="30" width="40" height="6" rx="2" fill="' + V2 + '"/><rect x="16" y="49" width="40" height="6" rx="2" fill="' + V2 + '"/><rect x="16" y="68" width="40" height="6" rx="2" fill="' + V2 + '"/>' },
    { id: 'flujo', t: 'Diagrama de flujo', u: 'Estudias un proceso con pasos (y a veces decisiones).', ej: 'IPE I · UD 3: actuar ante un accidente (PAS).',
      svg: '<rect x="8" y="30" width="44" height="26" rx="6" fill="' + V + '"/><path d="M52 43h18" stroke="#6B6F7A" stroke-width="2" marker-end="url(#fl)"/><path d="M100 22 L124 43 L100 64 L76 43Z" fill="#F2B416"/><path d="M124 43h18" stroke="#6B6F7A" stroke-width="2"/><rect x="146" y="30" width="46" height="26" rx="6" fill="' + V2 + '"/><defs><marker id="fl" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6z" fill="#6B6F7A"/></marker></defs>' },
    { id: 'linea', t: 'Línea del tiempo', u: 'Hay fechas, etapas o hechos que siguen un orden temporal.', ej: 'Los cambios de una norma a lo largo de los años.',
      svg: '<line x1="10" y1="46" x2="190" y2="46" stroke="' + V + '" stroke-width="4" stroke-linecap="round"/>' + [30, 80, 120, 170].map(function (x, i) { return '<circle cx="' + x + '" cy="46" r="7" fill="' + (i % 2 ? '#F2B416' : V) + '"/><rect x="' + (x - 18) + '" y="' + (i % 2 ? 60 : 20) + '" width="36" height="9" rx="3" fill="#E4DCCD"/>'; }).join('') },
    { id: 'tabla', t: 'Tabla', u: 'Tienes datos o cifras que conviene ordenar en filas y columnas.', ej: 'IPE I · UD 6: devengos y deducciones de una nómina.',
      svg: '<rect x="20" y="8" width="160" height="72" rx="4" fill="#fff" stroke="#C8BDAA"/>' + [26, 44, 62].map(function (y) { return '<line x1="20" y1="' + y + '" x2="180" y2="' + y + '" stroke="#C8BDAA"/>'; }).join('') + '<line x1="120" y1="8" x2="120" y2="80" stroke="#C8BDAA"/>' + [32, 50, 68].map(function (y) { return '<rect x="130" y="' + y + '" width="' + (30 + y % 3 * 4) + '" height="7" rx="2" fill="' + V2 + '"/>'; }).join('') }
  ];
  TE.FORMAS = FORMAS;

  TE.tools.galeria = function (el, cfg, id) {
    el.innerHTML = '<div class="te-gal">' + FORMAS.map(function (f) { return '<div><svg viewBox="0 0 200 88" aria-hidden="true">' + f.svg + '</svg><h4>' + f.t + '</h4><p><b>Úsalo cuando:</b> ' + f.u + '</p><p class="small"><b>Ejemplo:</b> ' + f.ej + '</p></div>'; }).join('') + '</div>' +
      '<h4 style="margin:18px 0 6px;font-size:18px">Reto rápido: ¿qué forma le va a cada contenido?</h4><div id="te-gal-rel"></div>';
    TE.relacionar($('#te-gal-rel', el), {
      instr: 'Toca un contenido de la izquierda y después la forma de organizarlo que mejor le va.',
      pares: [
        { a: 'Comparar persona física y sociedad según responsabilidad, trámites e impuestos', b: 'Cuadro comparativo', fb: 'Mismos criterios para varias opciones.' },
        { a: 'Qué hacer ante un accidente, paso a paso', b: 'Diagrama de flujo', fb: 'Es un proceso con pasos.' },
        { a: 'Cómo se relacionan riesgo, daño, prevención y protección', b: 'Mapa conceptual', fb: 'Lo importante son las relaciones.' },
        { a: 'Ideas sueltas para la marca de tu proyecto', b: 'Mapa mental', fb: 'Para generar ideas alrededor de un centro.' },
        { a: 'Los apartados y subapartados de un tema largo', b: 'Esquema', fb: 'Es una jerarquía.' },
        { a: 'Los cambios de una norma a lo largo de los años', b: 'Línea del tiempo', fb: 'Hay fechas y orden temporal.' },
        { a: 'Las ideas clave de un texto en un párrafo propio', b: 'Resumen', fb: 'Texto breve con tus palabras.' },
        { a: 'Los importes de cada concepto de una nómina', b: 'Tabla', fb: 'Datos y cifras en filas y columnas.' }
      ]
    }, function (b, t) { if (b / t >= 0.75) TE.logro(id); });
  };

  /* =========================================================
     CONSTRUCTOR DE ESQUEMAS
     ========================================================= */
  var EJ_ESQ = { titulo: 'El marketing (IPE II · UD 6)', filas: [
    { t: 'Segmentar y posicionar', n: 0 }, { t: 'Segmentar: elegir a qué grupo de clientes te diriges', n: 1 }, { t: 'Posicionar: el lugar que quieres ocupar en su mente frente a la competencia', n: 1 },
    { t: 'Las 4 P (marketing operativo)', n: 0 }, { t: 'Producto', n: 1 }, { t: 'Precio', n: 1 }, { t: 'Promoción', n: 1 }, { t: 'Distribución (place)', n: 1 },
    { t: 'Marketing digital', n: 0 }, { t: 'Redes, web, contenidos y anuncios segmentados', n: 1 }, { t: 'Se mide todo', n: 1 }, { t: 'Alcance', n: 2 }, { t: 'Interacción', n: 2 }, { t: 'Conversión', n: 2 }] };
  function numeros(filas) {
    var c = [0, 0, 0, 0];
    return filas.map(function (f) { c[f.n]++; for (var k = f.n + 1; k < 4; k++) c[k] = 0; return f.n === 3 ? String.fromCharCode(96 + c[3]) + ')' : c.slice(0, f.n + 1).join('.') + '.'; });
  }
  TE.tools.esquema = function (el, cfg, id) {
    var D = TE.dato('esquema') || { titulo: '', filas: [{ t: '', n: 0 }] }, tapar = false;
    function guarda() { TE.dato('esquema', D); }
    function arbol(filas, nums) {
      var h = '', pila = [-1];
      filas.forEach(function (f, i) {
        while (f.n < pila.length - 1) { h += '</li></ul>'; pila.pop(); }
        if (f.n > pila.length - 1) { while (f.n > pila.length - 1) { h += '<ul>'; pila.push(f.n); } } else if (i) h += '</li>';
        h += '<li class="n' + f.n + '"><span' + (tapar && f.n > 0 ? ' style="filter:blur(5px)"' : '') + '><b>' + nums[i] + '</b> ' + esc(f.t || '…') + '</span>';
      });
      while (pila.length > 1) { h += '</li></ul>'; pila.pop(); }
      return h;
    }
    function pinta(foco) {
      var nums = numeros(D.filas);
      el.innerHTML = '<div class="te-form"><label>Título del tema<input type="text" id="te-esq-tit" maxlength="120" value="' + esc(D.titulo) + '" placeholder="Ej.: El marketing"></label>' +
        '<div class="te-esq" role="list">' + D.filas.map(function (f, i) {
          return '<div class="te-esq-f n' + f.n + '" style="--niv:' + f.n + '" role="listitem"><span class="num">' + nums[i] + '</span><input type="text" data-f="' + i + '" value="' + esc(f.t) + '" maxlength="140" aria-label="Línea ' + nums[i] + ', nivel ' + (f.n + 1) + '" placeholder="Idea clave"><span class="te-esq-b">' +
            '<button type="button" class="te-ib" data-a="out" data-i="' + i + '" aria-label="Subir de nivel"' + (f.n === 0 ? ' disabled' : '') + '>' + ic('outdent', 16) + '</button>' +
            '<button type="button" class="te-ib" data-a="in" data-i="' + i + '" aria-label="Bajar de nivel"' + (f.n === 3 || i === 0 || D.filas[i - 1].n < f.n ? ' disabled' : '') + '>' + ic('indent', 16) + '</button>' +
            '<button type="button" class="te-ib" data-a="up" data-i="' + i + '" aria-label="Mover arriba"' + (i === 0 ? ' disabled' : '') + '>' + ic('up', 16) + '</button>' +
            '<button type="button" class="te-ib" data-a="down" data-i="' + i + '" aria-label="Mover abajo"' + (i === D.filas.length - 1 ? ' disabled' : '') + '>' + ic('down', 16) + '</button>' +
            '<button type="button" class="te-ib" data-a="del" data-i="' + i + '" aria-label="Borrar línea"' + (D.filas.length === 1 ? ' disabled' : '') + '>' + ic('trash', 16) + '</button></span></div>';
        }).join('') + '</div><p class="small muted">Pulsa Intro para añadir una línea debajo. Con Alt + flecha derecha o izquierda cambias de nivel.</p>' +
        '<div class="te-acciones"><button type="button" class="btn sm" data-a="add">' + ic('plus', 16) + 'Añadir línea</button><button type="button" class="btn sm ghost" data-a="ej">Cargar el ejemplo</button><button type="button" class="btn sm ghost" data-a="nuevo">Empezar de cero</button></div></div>' +
        '<div class="te-sec" style="padding-top:16px"><div class="te-row" style="justify-content:space-between"><h4 style="font-size:18px">Vista del esquema</h4><button type="button" class="btn sm ghost" data-a="tapar" aria-pressed="' + tapar + '">' + ic('eye', 16) + (tapar ? 'Destapar' : 'Modo repaso: tapar detalles') + '</button></div>' +
        '<div class="te-esq-vista"><p style="font-family:var(--sora);font-weight:800;font-size:18px;margin-bottom:6px">' + esc(D.titulo || 'Sin título') + '</p><ul>' + arbol(D.filas, nums) + '</ul></div>' +
        (tapar ? '<p class="small">Intenta decir en voz alta lo que hay debajo de cada idea principal antes de destapar.</p>' : '') +
        '<div class="te-acciones"><button type="button" class="btn" data-a="pdf">' + ic('download', 18) + 'Descargar en PDF</button></div></div>';
      if (foco != null) { var inp = $('[data-f="' + foco + '"]', el); if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); } }
    }
    function accion(a, i) {
      var F = D.filas;
      if (a === 'out' && F[i].n > 0) { F[i].n--; }
      else if (a === 'in' && i > 0 && F[i].n < 3 && F[i - 1].n >= F[i].n) { F[i].n++; }
      else if (a === 'up' && i > 0) { var t = F[i]; F[i] = F[i - 1]; F[i - 1] = t; i--; }
      else if (a === 'down' && i < F.length - 1) { var t2 = F[i]; F[i] = F[i + 1]; F[i + 1] = t2; i++; }
      else if (a === 'del' && F.length > 1) { F.splice(i, 1); i = Math.max(0, i - 1); }
      else if (a === 'add') { F.push({ t: '', n: F.length ? F[F.length - 1].n : 0 }); i = F.length - 1; }
      else if (a === 'ej') { D = JSON.parse(JSON.stringify(EJ_ESQ)); i = null; }
      else if (a === 'nuevo') { if (!window.confirm('¿Empezar un esquema nuevo? Se borrará el actual.')) return; D = { titulo: '', filas: [{ t: '', n: 0 }] }; i = 0; }
      else if (a === 'tapar') { tapar = !tapar; i = null; }
      else if (a === 'pdf') {
        var nums = numeros(D.filas);
        TE.pdf('Esquema · ' + (D.titulo || 'sin título'), function (d) { d.h1(D.titulo || 'Esquema'); D.filas.forEach(function (f, k) { if (f.t) d.item(f.n === 0 ? { t: f.t, b: true } : f.t, { nivel: f.n, vineta: nums[k] }); }); }, TE.nombrePDF('esquema ' + (D.titulo || '')));
        return;
      }
      for (var k = 0; k < F.length; k++) { if (k === 0) F[k].n = 0; else if (F[k].n > F[k - 1].n + 1) F[k].n = F[k - 1].n + 1; }
      guarda(); pinta(i);
      if (D.filas.some(function (f) { return f.t.trim(); }) && D.filas.length >= 4) TE.logro(id);
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button[data-a]'); if (!b || !el.contains(b) || b.disabled) return; accion(b.getAttribute('data-a'), b.hasAttribute('data-i') ? +b.getAttribute('data-i') : null); if (b.getAttribute('data-a') === 'tapar') { var t = $('[data-a="tapar"]', el); if (t) t.focus(); } });
    el.addEventListener('input', function (e) {
      if (e.target.hasAttribute('data-f')) { D.filas[+e.target.getAttribute('data-f')].t = e.target.value; guarda(); }
      if (e.target.id === 'te-esq-tit') { D.titulo = e.target.value; guarda(); }
    });
    el.addEventListener('change', function () { pintaVista(); });
    function pintaVista() { var nums = numeros(D.filas), v = $('.te-esq-vista', el); if (v) v.innerHTML = '<p style="font-family:var(--sora);font-weight:800;font-size:18px;margin-bottom:6px">' + esc(D.titulo || 'Sin título') + '</p><ul>' + arbol(D.filas, nums) + '</ul>'; }
    el.addEventListener('keydown', function (e) {
      var t = e.target; if (!t.hasAttribute || !t.hasAttribute('data-f')) return;
      var i = +t.getAttribute('data-f');
      if (e.key === 'Enter') { e.preventDefault(); D.filas.splice(i + 1, 0, { t: '', n: D.filas[i].n }); guarda(); pinta(i + 1); }
      else if (e.altKey && e.key === 'ArrowRight') { e.preventDefault(); accion('in', i); }
      else if (e.altKey && e.key === 'ArrowLeft') { e.preventDefault(); accion('out', i); }
    });
    pinta();
  };
  TE.nombrePDF = function (t) { return window.CampusPDF ? window.CampusPDF.nombreArchivo(t) : 'documento.pdf'; };

  /* =========================================================
     DEL TEXTO AL ESQUEMA (rotuladores)
     ========================================================= */
  var TEXTOS = [
    { t: 'La economía circular (Sostenibilidad · UD 4)', f: [
      ['La economía circular busca mantener los productos y los materiales en uso el mayor tiempo posible.', 0],
      ['Es lo contrario del modelo lineal, que consiste en extraer, fabricar, usar y tirar.', 1],
      ['Por ejemplo, un móvil que se usa dos años y acaba olvidado en un cajón.', 2],
      ['Para conseguirlo se aplican varias acciones: reducir, reutilizar, reparar, remanufacturar y reciclar.', 1],
      ['Un taller que arregla bicicletas en lugar de desecharlas es un caso de reparación.', 2],
      ['También ayuda el ecodiseño, que piensa en todo el ciclo de vida del producto desde que se diseña.', 1],
      ['Así, una silla con piezas atornilladas se repara mejor que una pegada.', 2]] },
    { t: 'El marketing (IPE II · UD 6)', f: [
      ['El marketing ayuda a una empresa a decidir a quién se dirige y cómo llega a sus clientes.', 0],
      ['Primero se segmenta: se elige a qué grupo de clientes se dirige.', 1],
      ['Una academia, por ejemplo, puede dirigirse solo a personas que trabajan y quieren estudiar por la tarde.', 2],
      ['Después se posiciona: se decide qué lugar quiere ocupar en la mente del cliente frente a la competencia.', 1],
      ['Las decisiones del marketing operativo se resumen en las 4 P: producto, precio, promoción y distribución.', 1],
      ['Por ejemplo, decidir si se vende en tienda física, en línea o en las dos.', 2],
      ['En el marketing digital todo se mide: alcance, interacción y conversión.', 1],
      ['Una publicación que ven 2.000 personas y que termina en 40 compras.', 2]] }
  ];
  var TIPOS = ['Idea principal', 'Idea secundaria', 'Detalle o ejemplo'];
  TE.tools.textoesquema = function (el, cfg, id) {
    var nv = 0, rot = 0, marca = {}, comp = false, G = TE.dato('textoesq') || { desbloq: 0 };
    function esquema(m) {
      var T = TEXTOS[nv].f, h = '<ul style="padding-left:18px;margin:0">', abierta = false, enSec = false;
      var pri = T.map(function (f, i) { return i; }).filter(function (i) { return m[i] === 0; });
      h = '<p style="font-weight:800">' + (pri.length ? pri.map(function (i) { return esc(T[i][0]); }).join(' ') : '<span class="muted">(sin idea principal)</span>') + '</p><ul style="padding-left:18px;margin:4px 0 0">';
      T.forEach(function (f, i) {
        if (m[i] === 1) { if (enSec) h += '</ul></li>'; else if (abierta) h += ''; h += '<li>' + esc(f[0]) + '<ul style="padding-left:18px">'; enSec = true; abierta = true; }
        else if (m[i] === 2) { if (!enSec) { h += '<li class="muted">(detalle sin idea secundaria)<ul style="padding-left:18px">'; enSec = true; } h += '<li class="small">' + esc(f[0]) + '</li>'; }
      });
      if (enSec) h += '</ul></li>';
      return h + '</ul>';
    }
    function pinta() {
      var T = TEXTOS[nv], h = TE.niveles(TEXTOS.length, nv, G.desbloq) + '<p class="te-instr"><b>' + esc(T.t) + '.</b> Elige rotulador y toca cada frase.</p>' +
        '<div class="te-row" role="group" aria-label="Rotuladores" style="margin-bottom:10px">' + TIPOS.map(function (x, k) { return '<button type="button" class="te-chipbtn" data-rot="' + k + '" aria-pressed="' + (rot === k) + '"' + (rot === k ? ' style="box-shadow:inset 0 0 0 2px var(--c)"' : '') + '><span class="te-frag t' + k + '" style="pointer-events:none;padding:0 6px">' + x + '</span></button>'; }).join('') + '</div>' +
        '<div class="te-texto">' + T.f.map(function (f, i) {
          var cls = marca[i] != null ? ' t' + marca[i] : '';
          if (comp) cls += marca[i] === f[1] ? ' ok' : ' ko';
          return '<button type="button" class="te-frag' + cls + '" data-frag="' + i + '"' + (comp ? ' disabled' : '') + ' aria-label="' + esc(f[0]) + (marca[i] != null ? '. Marcada como ' + TIPOS[marca[i]] : '. Sin marcar') + '">' + esc(f[0]) + '</button> ';
        }).join('') + '</div>' +
        '<div class="te-acciones">' + (comp ? '<button type="button" class="btn ghost" data-otra>' + ic('refresh', 18) + 'Otra vez</button>' + (nv < TEXTOS.length - 1 && G.desbloq > nv ? '<button type="button" class="btn" data-sig>Siguiente texto' + ic('arrow', 18) + '</button>' : '') : '<button type="button" class="btn" data-comp' + (Object.keys(marca).length < T.f.length ? ' disabled' : '') + '>' + ic('check', 18) + 'Comprobar</button><span class="small muted">' + Object.keys(marca).length + ' de ' + T.f.length + ' frases marcadas</span>') + '</div>';
      if (comp) {
        var bien = T.f.filter(function (f, i) { return marca[i] === f[1]; }).length, mal = T.f.map(function (f, i) { return i; }).filter(function (i) { return marca[i] !== T.f[i][1]; });
        var correcto = {}; T.f.forEach(function (f, i) { correcto[i] = f[1]; });
        h += '<div class="te-fbox ' + (mal.length ? 'mal' : 'bien') + '" style="margin-top:12px"><b>' + bien + ' de ' + T.f.length + ' frases bien marcadas.</b>' + (mal.length ? '<ul>' + mal.map(function (i) { return '<li>«' + esc(T.f[i][0].slice(0, 60)) + '…» es <b>' + TIPOS[T.f[i][1]].toLowerCase() + '</b>.</li>'; }).join('') + '</ul>' : '') + '</div>' +
          '<div class="te-2c" style="margin-top:12px"><div class="te-esq-vista"><h4 style="margin-bottom:6px">Tu esquema</h4>' + esquema(marca) + '</div><div class="te-esq-vista"><h4 style="margin-bottom:6px">Esquema correcto</h4>' + esquema(correcto) + '</div></div>' +
          '<p class="small muted" style="margin-top:8px">Ahora intenta reescribir el esquema con tus palabras y menos texto: solo palabras clave.</p>';
      }
      el.innerHTML = h;
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-nivel')) { nv = +b.getAttribute('data-nivel'); marca = {}; comp = false; pinta(); }
      else if (b.hasAttribute('data-rot')) { rot = +b.getAttribute('data-rot'); pinta(); $('[data-rot="' + rot + '"]', el).focus(); }
      else if (b.hasAttribute('data-frag')) { var i = +b.getAttribute('data-frag'); if (marca[i] === rot) delete marca[i]; else marca[i] = rot; pinta(); $('[data-frag="' + i + '"]', el).focus(); }
      else if (b.hasAttribute('data-comp')) {
        comp = true; var T = TEXTOS[nv], bien = T.f.filter(function (f, i) { return marca[i] === f[1]; }).length;
        if (bien / T.f.length >= 0.8) { TE.logro(id); if (G.desbloq < nv + 1) { G.desbloq = Math.min(TEXTOS.length - 1, nv + 1); TE.dato('textoesq', G); } }
        pinta();
      }
      else if (b.hasAttribute('data-otra')) { marca = {}; comp = false; pinta(); }
      else if (b.hasAttribute('data-sig')) { nv++; marca = {}; comp = false; pinta(); }
    });
    pinta();
  };

  /* =========================================================
     COMPLETA EL MAPA CONCEPTUAL
     ========================================================= */
  var MAPAS = [
    { t: 'Los aspectos ASG (Sostenibilidad · UD 1)', w: 760, h: 360,
      nodos: [
        { id: 'r', t: 'Aspectos ASG', x: 380, y: 40, raiz: true },
        { id: 'a', t: 'Ambiental', x: 130, y: 175 }, { id: 's', t: 'Social', x: 380, y: 175, hueco: true }, { id: 'g', t: 'Gobernanza', x: 630, y: 175, hueco: true },
        { id: 'a1', t: 'Emisiones y residuos', x: 130, y: 310, hueco: true }, { id: 's1', t: 'Salud e igualdad', x: 380, y: 310 }, { id: 'g1', t: 'Ética y transparencia', x: 630, y: 310, hueco: true }],
      enlaces: [{ de: 'r', a: ['a', 's', 'g'], t: 'se dividen en', x: 380, y: 108 }, { de: 'a', a: ['a1'], t: 'por ejemplo', x: 130, y: 244 }, { de: 's', a: ['s1'], t: 'por ejemplo', x: 380, y: 244 }, { de: 'g', a: ['g1'], t: 'por ejemplo', x: 630, y: 244 }],
      extra: ['Beneficio económico', 'Publicidad'] },
    { t: 'El riesgo laboral (IPE I · UD 1)', w: 860, h: 450,
      nodos: [
        { id: 'r', t: 'Riesgo laboral', x: 430, y: 36, raiz: true },
        { id: 'p', t: 'Probabilidad', x: 75, y: 180 }, { id: 'g', t: 'Gravedad', x: 205, y: 180, hueco: true },
        { id: 'ac', t: 'Accidente de trabajo', x: 365, y: 180 }, { id: 'ep', t: 'Enfermedad profesional', x: 565, y: 180, hueco: true },
        { id: 'o', t: 'Prevención en el origen', x: 760, y: 180 }, { id: 'pc', t: 'Protección colectiva', x: 760, y: 305, hueco: true }, { id: 'epi', t: 'EPI', x: 760, y: 420, hueco: true }],
      enlaces: [{ de: 'r', a: ['p', 'g'], t: 'se valora por', x: 140, y: 105 }, { de: 'r', a: ['ac', 'ep'], t: 'puede causar', x: 465, y: 110 }, { de: 'r', a: ['o'], t: 'se evita con', x: 690, y: 105 }, { de: 'o', a: ['pc'], t: 'si no basta', x: 760, y: 244 }, { de: 'pc', a: ['epi'], t: 'en último lugar', x: 760, y: 364 }],
      extra: ['Salario', 'Convenio colectivo'] }
  ];
  TE.tools.mapa = function (el, cfg, id) {
    var nv = 0, G = TE.dato('mapa') || { desbloq: 0 }, puesto, sel, comp, banco;
    function reinicia() { var M = MAPAS[nv]; puesto = {}; sel = null; comp = false; banco = TE.mezcla(M.nodos.filter(function (n) { return n.hueco; }).map(function (n) { return n.t; }).concat(M.extra)); }
    reinicia();
    function ancho(t) { return Math.max(90, t.length * 8.2 + 26); }
    function nodo(id) { return MAPAS[nv].nodos.filter(function (n) { return n.id === id; })[0]; }
    function svg() {
      var M = MAPAS[nv], s = '';
      M.enlaces.forEach(function (e) {
        var o = nodo(e.de);
        s += '<line x1="' + o.x + '" y1="' + (o.y + 17) + '" x2="' + e.x + '" y2="' + (e.y - 8) + '"/>';
        e.a.forEach(function (d) { var n = nodo(d); s += '<line x1="' + e.x + '" y1="' + (e.y + 6) + '" x2="' + n.x + '" y2="' + (n.y - 17) + '"/>'; });
        var w = e.t.length * 7 + 12; s += '<rect x="' + (e.x - w / 2) + '" y="' + (e.y - 12) + '" width="' + w + '" height="20" rx="6" fill="#fff"/><text class="enl" x="' + e.x + '" y="' + (e.y + 3) + '" text-anchor="middle">' + esc(e.t) + '</text>';
      });
      M.nodos.forEach(function (n) {
        if (n.hueco) {
          var v = puesto[n.id], w = ancho(v || n.t), cls = 'hueco' + (v ? ' lleno' : '') + (comp ? (v === n.t ? ' ok' : ' ko') : '');
          s += '<g class="' + cls + '" data-hueco="' + n.id + '" tabindex="0" role="button" aria-label="' + (v ? 'Hueco con «' + esc(v) + '»' + (comp ? (v === n.t ? ', correcto' : ', incorrecto') : '. Pulsa para quitarlo') : 'Hueco vacío') + '"><rect x="' + (n.x - w / 2) + '" y="' + (n.y - 17) + '" width="' + w + '" height="34" rx="10"/><text x="' + n.x + '" y="' + (n.y + 5) + '" text-anchor="middle">' + esc(v || '?') + '</text></g>';
        } else {
          var w2 = ancho(n.t); s += '<g class="nodo' + (n.raiz ? ' raiz' : '') + '"><rect x="' + (n.x - w2 / 2) + '" y="' + (n.y - 17) + '" width="' + w2 + '" height="34" rx="10"/><text x="' + n.x + '" y="' + (n.y + 5) + '" text-anchor="middle">' + esc(n.t) + '</text></g>';
        }
      });
      return '<span class="te-desliza small muted">Desliza el mapa hacia los lados para verlo entero.</span><div class="te-mapa-sc" style="overflow-x:auto"><svg class="te-mapa" viewBox="0 0 ' + M.w + ' ' + M.h + '" style="min-width:640px" role="group" aria-label="Mapa conceptual: ' + esc(M.t) + '">' + s + '</svg></div>';
    }
    function frases() {
      var M = MAPAS[nv], L = [];
      M.enlaces.forEach(function (e) { var o = nodo(e.de), ot = o.hueco ? (puesto[o.id] || '?') : o.t; e.a.forEach(function (d) { var n = nodo(d); L.push(ot + ' → ' + e.t + ' → ' + (n.hueco ? (puesto[n.id] || '?') : n.t)); }); });
      return L;
    }
    function pinta() {
      var M = MAPAS[nv], usados = Object.keys(puesto).map(function (k) { return puesto[k]; }), huecos = M.nodos.filter(function (n) { return n.hueco; });
      var h = TE.niveles(MAPAS.length, nv, G.desbloq) + '<p class="te-instr"><b>' + esc(M.t) + '.</b> Toca una palabra y después el hueco con «?». Sobran dos palabras.</p>' +
        '<div class="te-banco" aria-label="Banco de palabras">' + banco.map(function (w) { var u = usados.indexOf(w) >= 0; return '<button type="button" class="te-ficha-b' + (sel === w ? ' sel' : '') + '" data-pal="' + esc(w) + '"' + (u || comp ? ' disabled' : '') + ' aria-pressed="' + (sel === w) + '"' + (u ? ' style="opacity:.35"' : '') + '>' + esc(w) + '</button>'; }).join('') + '</div>' + svg() +
        '<div class="te-acciones">' + (comp ? '<button type="button" class="btn ghost" data-otra>' + ic('refresh', 18) + 'Otra vez</button>' + (nv < MAPAS.length - 1 && G.desbloq > nv ? '<button type="button" class="btn" data-sig>Siguiente mapa' + ic('arrow', 18) + '</button>' : '') : '<button type="button" class="btn" data-comp' + (Object.keys(puesto).length < huecos.length ? ' disabled' : '') + '>' + ic('check', 18) + 'Comprobar</button>') + '</div>';
      if (comp) {
        var bien = huecos.filter(function (n) { return puesto[n.id] === n.t; }).length;
        h += '<div class="te-fbox ' + (bien === huecos.length ? 'bien' : 'mal') + '" style="margin-top:12px"><b>' + bien + ' de ' + huecos.length + ' huecos correctos.</b>' + (bien < huecos.length ? '<ul>' + huecos.filter(function (n) { return puesto[n.id] !== n.t; }).map(function (n) { return '<li>Donde pusiste «' + esc(puesto[n.id]) + '» va <b>' + esc(n.t) + '</b>.</li>'; }).join('') + '</ul>' : '') +
          '<p><b>Lee tu mapa como frases:</b></p><ul>' + frases().map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></div>';
      }
      var sc0 = el.querySelector('.te-mapa-sc'), x0 = sc0 ? sc0.scrollLeft : null;   // en el móvil, el mapa no vuelve al principio tras cada toque
      el.innerHTML = h; el.classList.toggle('te-eligiendo', !!sel);
      var sc = el.querySelector('.te-mapa-sc'); if (sc) sc.scrollLeft = x0 != null ? x0 : (sc.scrollWidth - sc.clientWidth) / 2;
    }
    function pulsaHueco(hid) {
      if (comp) return;
      if (sel) { Object.keys(puesto).forEach(function (k) { if (puesto[k] === sel) delete puesto[k]; }); puesto[hid] = sel; sel = null; }
      else if (puesto[hid]) { sel = puesto[hid]; delete puesto[hid]; }
      else { TE.toast('Primero toca una palabra del banco.'); return; }
      pinta(); var n = $('.te-banco button:not([disabled])', el) || $('[data-comp]', el); if (n && !n.disabled) n.focus();
    }
    el.addEventListener('click', function (e) {
      var g = e.target.closest('[data-hueco]'); if (g && el.contains(g)) { pulsaHueco(g.getAttribute('data-hueco')); return; }
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-nivel')) { nv = +b.getAttribute('data-nivel'); reinicia(); pinta(); }
      else if (b.hasAttribute('data-pal')) { var w = b.getAttribute('data-pal'); sel = sel === w ? null : w; pinta(); var hu = $('[data-hueco]', el); if (sel && hu) hu.focus(); }
      else if (b.hasAttribute('data-comp')) {
        comp = true; var hs = MAPAS[nv].nodos.filter(function (n) { return n.hueco; }), bien = hs.filter(function (n) { return puesto[n.id] === n.t; }).length;
        if (bien === hs.length) { TE.logro(id); if (G.desbloq < nv + 1) { G.desbloq = Math.min(MAPAS.length - 1, nv + 1); TE.dato('mapa', G); } }
        pinta();
      }
      else if (b.hasAttribute('data-otra')) { reinicia(); pinta(); }
      else if (b.hasAttribute('data-sig')) { nv++; reinicia(); pinta(); }
    });
    el.addEventListener('keydown', function (e) { var g = e.target.closest && e.target.closest('[data-hueco]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pulsaHueco(g.getAttribute('data-hueco')); } });
    pinta();
  };

  /* =========================================================
     RETO: ¿QUÉ TÉCNICA USO?
     ========================================================= */
  var SIT = [
    [ { s: 'Tienes que estudiar cómo ha cambiado una norma a lo largo de varios años.', ok: 'linea', fb: 'Hay fechas y un orden temporal: línea del tiempo.' },
      { s: 'Quieres comparar el contrato indefinido y el temporal según su duración, su causa y su forma.', ok: 'cuadro', fb: 'Mismos criterios para dos opciones: cuadro comparativo.' },
      { s: 'Debes aprender los pasos que hay que seguir ante un accidente.', ok: 'flujo', fb: 'Es un proceso paso a paso: diagrama de flujo.' },
      { s: 'Necesitas ver de un vistazo los apartados y subapartados de un tema largo.', ok: 'esquema', fb: 'Es una jerarquía de ideas: esquema.' } ],
    [ { s: 'Quieres entender cómo se relacionan la empresa, sus grupos de interés y su plan de sostenibilidad.', ok: 'mapa', fb: 'Lo importante son las relaciones entre conceptos: mapa conceptual.' },
      { s: 'Estás buscando ideas para el nombre y la imagen de tu proyecto de empresa.', ok: 'mental', fb: 'Para generar ideas alrededor de un centro: mapa mental.' },
      { s: 'Tienes que repasar las cantidades de cada concepto de una nómina.', ok: 'tabla', fb: 'Datos y cifras ordenados: tabla.' },
      { s: 'Te piden explicar con tus palabras, en diez líneas, de qué trata la unidad.', ok: 'resumen', fb: 'Texto breve con las ideas clave: resumen.' } ],
    [ { s: 'Comparas tres formas jurídicas según el número de socios, la responsabilidad y los trámites.', ok: 'cuadro', fb: 'Es una tabla, sí, pero para comparar opciones con los mismos criterios: cuadro comparativo.' },
      { s: 'Quieres estudiar el proceso de selección: desde la oferta hasta la incorporación, con decisiones por el camino.', ok: 'flujo', fb: 'Un proceso con pasos y decisiones se ve mejor en un diagrama de flujo.' },
      { s: 'Tienes muchos conceptos de un tema y no ves cómo se conectan entre sí.', ok: 'mapa', fb: 'Las palabras de enlace del mapa conceptual te obligan a explicar cada conexión.' },
      { s: 'Antes del examen quieres una hoja con la estructura de cinco temas para repasar tapando partes.', ok: 'esquema', fb: 'El esquema es ideal para repasar tapando los niveles inferiores.' } ]
  ];
  TE.tools.elige = function (el, cfg, id) {
    var G = TE.dato('elige') || { desbloq: 0 }, nv = Math.min(G.desbloq, 2), i = 0, pick = null, ok = 0;
    function pinta() {
      var L = SIT[nv], h = TE.niveles(3, nv, G.desbloq);
      if (i >= L.length) {
        var pasa = ok >= 3;
        h += '<div class="te-fbox ' + (pasa ? 'bien' : 'mal') + '"><b>' + ok + ' de ' + L.length + ' aciertos.</b> ' + (pasa ? (nv < 2 ? 'Nivel superado.' : '¡Has superado los tres niveles!') : 'Necesitas 3 aciertos para pasar de nivel. Repasa la galería de las ocho formas y vuelve a intentarlo.') +
          '<div class="te-row" style="margin-top:6px"><button type="button" class="btn ghost sm" data-otra>' + ic('refresh', 16) + 'Repetir</button>' + (pasa && nv < 2 ? '<button type="button" class="btn sm" data-sig>Siguiente nivel' + ic('arrow', 16) + '</button>' : '') + '</div></div>';
      } else {
        var S = L[i];
        h += '<div class="te-hud"><span>Situación ' + (i + 1) + ' de ' + L.length + '</span><span>' + ic('check', 16) + 'Aciertos: ' + ok + '</span></div><div class="te-mito-c" style="font-size:18px;text-align:left">' + esc(S.s) + '</div>' +
          '<div class="te-gal" style="margin-top:12px;grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">' + FORMAS.map(function (f) {
            var cls = pick === null ? '' : (f.id === S.ok ? ' ok' : (pick === f.id ? ' ko' : ''));
            return '<button type="button" class="te-op' + cls + '" data-f="' + f.id + '"' + (pick !== null ? ' disabled' : '') + ' style="display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px"><svg viewBox="0 0 200 88" width="100%" height="54" aria-hidden="true">' + f.svg + '</svg>' + f.t + '</button>';
          }).join('') + '</div>' +
          (pick !== null ? '<p class="te-fb ' + (pick === S.ok ? 'bien' : 'mal') + '" style="margin-top:10px"><b>' + (pick === S.ok ? '¡Bien!' : 'No exactamente.') + '</b> ' + esc(S.fb) + '</p><div class="te-acciones"><button type="button" class="btn" data-next>' + (i < L.length - 1 ? 'Siguiente situación' : 'Ver resultado') + ic('arrow', 18) + '</button></div>' : '');
      }
      el.innerHTML = h;
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-nivel')) { nv = +b.getAttribute('data-nivel'); i = 0; ok = 0; pick = null; pinta(); }
      else if (b.hasAttribute('data-f') && pick === null) { pick = b.getAttribute('data-f'); if (pick === SIT[nv][i].ok) ok++; pinta(); var n = $('[data-next]', el); if (n) n.focus(); }
      else if (b.hasAttribute('data-next')) {
        i++; pick = null;
        if (i >= SIT[nv].length && ok >= 3) { TE.logro(id); if (G.desbloq < nv + 1) { G.desbloq = Math.min(2, nv + 1); TE.dato('elige', G); } }
        pinta(); var f = $('button', el.querySelector('.te-gal') || el); if (f) f.focus();
      }
      else if (b.hasAttribute('data-otra')) { i = 0; ok = 0; pick = null; pinta(); }
      else if (b.hasAttribute('data-sig')) { nv++; i = 0; ok = 0; pick = null; pinta(); }
    });
    pinta();
  };
})();
