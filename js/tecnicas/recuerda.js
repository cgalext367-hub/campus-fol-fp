/* Campus FOL FP · TÉCNICAS DE ESTUDIO · Bloque 2 (Aprende a recordar) */
(function () {
  'use strict';
  var TE = window.TE, esc = TE.esc, ic = TE.ic, $ = TE.$, $$ = TE.$$;

  function contiene(txt, k) {
    k = TE.norm(k);
    if (k.length <= 2) return new RegExp('(^|[^a-z0-9])' + k + '([^a-z0-9]|$)').test(txt);
    return txt.indexOf(k) >= 0;
  }
  TE.contiene = contiene;

  /* =========================================================
     ENTRENADOR DE MEMORIA (mostrar, ocultar, preguntar)
     ========================================================= */
  TE.tools.memoria = function (el, cfg, id) {
    var L = cfg.niveles, G = TE.dato('memoria') || { desbloq: 0 }, nv = Math.min(G.desbloq, L.length - 1), fase = 'listo', orden, timer, res;
    function pinta() {
      var N = L[nv], h = TE.niveles(L.length, nv, G.desbloq) + '<div class="te-caja-gris" style="display:flex;flex-direction:column;gap:12px;align-items:stretch">' +
        '<div><span class="te-k">Nivel ' + (nv + 1) + ' · ' + esc(N.t) + '</span><h4 style="font-size:18px;margin-top:2px">' + esc(N.d) + '</h4></div>';
      if (fase === 'listo') h += '<p>Verás <b>' + N.items.length + ' elementos</b> durante <b>' + N.seg + ' segundos</b>. Después se ocultarán y tendrás que escribir todos los que recuerdes, en cualquier orden.</p><div><button type="button" class="btn" data-empezar>' + ic('eye', 18) + 'Empezar</button></div>';
      else if (fase === 'ver') h += '<div class="te-cuenta" id="te-mem-c" aria-live="off">' + N.seg + '</div><div class="te-mem-lista">' + orden.map(function (it) { return '<span>' + esc(it.t) + '</span>'; }).join('') + '</div><div><button type="button" class="btn ghost sm" data-ya>Ya lo tengo, ocúltalo</button></div>';
      else if (fase === 'escribir') h += '<p><b>Ahora, sin mirar:</b> escribe todos los elementos que recuerdes (uno por línea o separados por comas). No importa el orden ni las tildes.</p><label class="sr" for="te-mem-t">Elementos que recuerdas</label><textarea id="te-mem-t" placeholder="Escribe aquí…"></textarea><div><button type="button" class="btn" data-comp>' + ic('check', 18) + 'Comprobar</button></div>';
      else if (fase === 'res') {
        var bien = res.filter(function (x) { return x.ok; }).length, p = Math.round(bien / res.length * 100);
        h += '<div class="te-fbox ' + (p >= 80 ? 'bien' : 'mal') + '"><b>Has recordado ' + bien + ' de ' + res.length + ' (' + p + ' %).</b> ' + (p >= 80 ? (nv < L.length - 1 ? '¡Nivel superado! Ya puedes pasar al siguiente.' : '¡Has superado todos los niveles!') : 'Necesitas un 80 % para pasar. Fíjate en lo que te faltó y vuelve a intentarlo en un rato: así se fortalece el recuerdo.') + '</div>' +
          '<div class="te-mem-lista" style="background:#fff;border:1px solid var(--line)">' + res.map(function (x) { return '<span style="background:' + (x.ok ? 'var(--ok-bg)' : 'var(--ko-bg)') + ';color:' + (x.ok ? 'var(--ok-ink)' : 'var(--ko-ink)') + '">' + (x.ok ? '✔ ' : '✘ ') + esc(x.t) + '</span>'; }).join('') + '</div>' +
          '<p class="small muted">Truco: agrupa los elementos (por ejemplo, por su primera letra) o invéntate una frase con ellos. Y repite el reto mañana: el repaso espaciado hace el resto.</p>' +
          '<div class="te-row"><button type="button" class="btn ghost" data-otra>' + ic('refresh', 18) + 'Repetir</button>' + (p >= 80 && nv < L.length - 1 ? '<button type="button" class="btn" data-sig>Siguiente nivel' + ic('arrow', 18) + '</button>' : '') + '</div>';
      }
      el.innerHTML = h + '</div>';
    }
    function empezar() {
      orden = TE.mezcla(L[nv].items); fase = 'ver'; pinta();
      var fin = Date.now() + L[nv].seg * 1000;
      clearInterval(timer);
      timer = setInterval(function () {
        if (!document.body.contains(el)) { clearInterval(timer); return; }
        var s = Math.ceil((fin - Date.now()) / 1000), c = $('#te-mem-c', el);
        if (c) c.textContent = Math.max(0, s);
        if (s <= 0) ocultar();
      }, 200);
    }
    function ocultar() { clearInterval(timer); fase = 'escribir'; pinta(); var t = $('#te-mem-t', el); if (t) t.focus(); }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-nivel')) { clearInterval(timer); nv = +b.getAttribute('data-nivel'); fase = 'listo'; pinta(); }
      else if (b.hasAttribute('data-empezar') || b.hasAttribute('data-otra')) empezar();
      else if (b.hasAttribute('data-ya')) ocultar();
      else if (b.hasAttribute('data-sig')) { nv++; fase = 'listo'; pinta(); }
      else if (b.hasAttribute('data-comp')) {
        var txt = TE.norm($('#te-mem-t', el).value);
        res = L[nv].items.map(function (it) { return { t: it.t, ok: it.k.some(function (k) { return contiene(txt, k); }) }; });
        var bien = res.filter(function (x) { return x.ok; }).length;
        if (bien / res.length >= 0.8) { TE.logro(id); if (G.desbloq < nv + 1) { G.desbloq = Math.min(L.length - 1, nv + 1); TE.dato('memoria', G); } }
        fase = 'res'; pinta();
      }
    });
    pinta();
  };

  /* =========================================================
     TARJETAS DE MEMORIA con tres cajas
     ========================================================= */
  TE.tools.tarjetas = function (el, cfg, id) {
    var D = TE.dato('tarjetas') || { c: [], ses: 0 }, vista = D.c.length ? 'practicar' : 'mis', cola = null, i = 0, vuelta = false, cuenta = null;
    function guarda() { TE.dato('tarjetas', D); }
    function cajas() { var n = [0, 0, 0]; D.c.forEach(function (c) { n[(c.k || 1) - 1]++; }); return '<div class="te-cajas3"><span>Caja 1 (cada sesión): ' + n[0] + '</span><span>Caja 2 (cada 2 sesiones): ' + n[1] + '</span><span>Caja 3 (cada 4 sesiones): ' + n[2] + '</span></div>'; }
    function tabs() {
      return '<div class="te-niv" role="group" aria-label="Modo">' + [['mis', 'Mis tarjetas (' + D.c.length + ')'], ['practicar', 'Practicar']].map(function (x) { return '<button type="button" data-vista="' + x[0] + '" aria-pressed="' + (vista === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>';
    }
    function pinta() {
      var h = tabs();
      if (vista === 'mis') {
        h += '<div class="te-form"><div class="te-2c"><label>Pregunta (delante)<input type="text" id="te-fc-q" maxlength="160" placeholder="Ej.: ¿Qué significan las siglas ASG?"></label><label>Respuesta (detrás)<input type="text" id="te-fc-a" maxlength="240" placeholder="Ej.: Ambiental, Social y Gobernanza"></label></div>' +
          '<div class="te-acciones"><button type="button" class="btn sm" data-anadir>' + ic('plus', 16) + 'Añadir tarjeta</button></div>' +
          '<div class="te-row"><label style="flex:1 1 260px">Cargar un mazo de ejemplo<select id="te-fc-m">' + cfg.mazos.map(function (m, k) { return '<option value="' + k + '">' + esc(m.t) + ' (' + m.c.length + ')</option>'; }).join('') + '</select></label><button type="button" class="btn sm ghost" data-mazo style="align-self:flex-end">' + ic('cards', 16) + 'Cargar</button></div></div>' +
          '<div class="te-lista-fc" style="margin-top:12px">' + (D.c.length ? D.c.map(function (c, k) { return '<div><span><b>' + esc(c.q) + '</b></span><span>' + esc(c.a) + '</span><button type="button" class="te-ib" data-borra="' + k + '" aria-label="Borrar tarjeta ' + (k + 1) + '">' + ic('trash', 16) + '</button></div>'; }).join('') : '<p class="small muted">Aún no tienes tarjetas. Escribe la primera o carga un mazo de ejemplo.</p>') + '</div>' +
          (D.c.length ? '<div class="te-acciones"><button type="button" class="btn" data-vista="practicar">' + ic('play', 18) + 'Practicar ahora</button><button type="button" class="btn ghost" data-pdf>' + ic('download', 18) + 'Descargar para imprimir</button><button type="button" class="btn ghost" data-vacia>' + ic('trash', 18) + 'Borrar todas</button></div>' : '');
      } else {
        if (!D.c.length) h += '<p>Primero crea algunas tarjetas en «Mis tarjetas».</p>';
        else if (!cola) h += cajas() + '<div class="te-acciones" style="justify-content:center"><button type="button" class="btn" data-sesion>' + ic('play', 18) + 'Empezar sesión de repaso</button></div><p class="small muted" style="text-align:center">Sesiones hechas: ' + D.ses + '. Responde de memoria antes de girar cada tarjeta.</p>';
        else if (i >= cola.length) h += '<div class="te-fbox bien"><b>Sesión terminada.</b> Lo sabías: ' + cuenta[2] + ' · Dudaste: ' + cuenta[1] + ' · No lo sabías: ' + cuenta[0] + '. Las que fallaste volverán en la próxima sesión.</div>' + cajas() + '<div class="te-acciones" style="justify-content:center"><button type="button" class="btn" data-sesion>' + ic('refresh', 18) + 'Otra sesión</button></div>';
        else {
          var c = D.c[cola[i]];
          h += '<div class="te-fc-wrap"><span class="small muted">Tarjeta ' + (i + 1) + ' de ' + cola.length + ' · caja ' + (c.k || 1) + '</span>' +
            '<button type="button" class="te-fc' + (vuelta ? ' vuelta' : '') + '" data-girar aria-label="' + (vuelta ? 'Respuesta mostrada' : 'Girar la tarjeta para ver la respuesta') + '"><span class="te-fc-in"><span class="te-fc-cara a"' + (vuelta ? ' aria-hidden="true"' : '') + '><small>Pregunta</small>' + esc(c.q) + '<small style="margin-top:8px;text-transform:none;letter-spacing:0">Responde en voz alta y toca para girar</small></span><span class="te-fc-cara b"' + (vuelta ? '' : ' aria-hidden="true"') + '><small>Respuesta</small>' + esc(c.a) + '</span></span></button>' +
            (vuelta ? '<div class="te-row" style="justify-content:center"><button type="button" class="btn" style="background:var(--ko)" data-r="0">No lo sabía</button><button type="button" class="btn" style="background:#875800" data-r="1">Dudé</button><button type="button" class="btn" style="background:var(--ok)" data-r="2">Lo sabía</button></div>' : '<p class="small muted">Piensa la respuesta antes de girar: ese esfuerzo es lo que te hace recordar.</p>') + '</div>';
        }
      }
      el.innerHTML = h;
    }
    function sesion() {
      var s = D.ses + 1, venc = [];
      D.c.forEach(function (c, k) { var b = c.k || 1; if (b === 1 || (b === 2 && s % 2 === 0) || (b === 3 && s % 4 === 0)) venc.push(k); });
      if (!venc.length) venc = D.c.map(function (c, k) { return k; });
      venc = TE.mezcla(venc).sort(function (a, b) { return (D.c[a].k || 1) - (D.c[b].k || 1); });
      cola = venc; i = 0; vuelta = false; cuenta = [0, 0, 0];
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-vista')) { vista = b.getAttribute('data-vista'); cola = null; pinta(); }
      else if (b.hasAttribute('data-anadir')) {
        var q = $('#te-fc-q', el).value.trim(), a = $('#te-fc-a', el).value.trim();
        if (!q || !a) { TE.toast('Escribe la pregunta y la respuesta.'); return; }
        D.c.push({ q: q, a: a, k: 1 }); guarda(); pinta(); $('#te-fc-q', el).focus(); TE.toast('Tarjeta añadida.');
      }
      else if (b.hasAttribute('data-mazo')) {
        var m = cfg.mazos[+$('#te-fc-m', el).value], n = 0;
        m.c.forEach(function (x) { if (!D.c.some(function (c) { return c.q === x[0]; })) { D.c.push({ q: x[0], a: x[1], k: 1 }); n++; } });
        guarda(); pinta(); TE.toast(n ? n + ' tarjetas añadidas.' : 'Ese mazo ya estaba cargado.');
      }
      else if (b.hasAttribute('data-borra')) { D.c.splice(+b.getAttribute('data-borra'), 1); guarda(); pinta(); }
      else if (b.hasAttribute('data-vacia')) { if (window.confirm('¿Borrar todas tus tarjetas?')) { D.c = []; D.ses = 0; guarda(); pinta(); } }
      else if (b.hasAttribute('data-sesion')) { sesion(); pinta(); var f = $('.te-fc', el); if (f) f.focus(); }
      else if (b.hasAttribute('data-girar')) { vuelta = true; pinta(); var r = $('[data-r="2"]', el); if (r) r.focus(); }
      else if (b.hasAttribute('data-r')) {
        var v = +b.getAttribute('data-r'), c = D.c[cola[i]];
        c.k = v === 0 ? 1 : v === 1 ? (c.k || 1) : Math.min(3, (c.k || 1) + 1);
        cuenta[v]++; i++; vuelta = false;
        if (i >= cola.length) { D.ses++; TE.logro(id); }
        guarda(); pinta(); var nf = $('.te-fc', el) || $('[data-sesion]', el); if (nf) nf.focus();
      }
      else if (b.hasAttribute('data-pdf')) {
        TE.pdf('Mis tarjetas de memoria', function (d) {
          d.h1('Mis tarjetas de memoria');
          d.nota('Imprime, recorta por la línea del centro y dobla: la pregunta delante y la respuesta detrás.');
          d.tabla([['Pregunta', 'Respuesta']].concat(D.c.map(function (c) { return [c.q, c.a]; })), { cabecera: true });
        }, 'mis-tarjetas-de-memoria.pdf');
      }
    });
    pinta();
  };

  /* =========================================================
     REPASO ESPACIADO
     ========================================================= */
  var INT = [1, 3, 7, 14, 30];
  function curva() {
    return '<svg viewBox="0 0 520 170" class="te-curva" role="img" aria-label="Esquema orientativo: sin repasos el recuerdo baja deprisa; con repasos espaciados se mantiene alto" style="width:100%;max-width:560px;height:auto;background:#fff;border:1px solid var(--line);border-radius:14px">' +
      '<line x1="40" y1="140" x2="500" y2="140" stroke="#B8AE9C"/><line x1="40" y1="20" x2="40" y2="140" stroke="#B8AE9C"/>' +
      '<text x="10" y="26" font-size="11" fill="#4A5060" font-family="Inter">100%</text><text x="440" y="158" font-size="11" fill="#4A5060" font-family="Inter">tiempo →</text>' +
      '<path d="M40 25 C90 95 160 120 500 132" fill="none" stroke="#C2362F" stroke-width="3" stroke-dasharray="6 4"/>' +
      '<path d="M40 25 C60 60 75 68 90 72 L90 28 C120 60 140 66 160 68 L160 30 C210 52 240 58 270 60 L270 32 C350 46 400 50 500 54" fill="none" stroke="#5E43B5" stroke-width="3"/>' +
      '<g font-family="Inter" font-size="11" font-weight="700"><text x="300" y="120" fill="#C2362F">Sin repasar</text><text x="300" y="44" fill="#5E43B5">Con repasos espaciados</text></g>' +
      '<g fill="#5E43B5">' + [90, 160, 270].map(function (x) { return '<circle cx="' + x + '" cy="28" r="4"/>'; }).join('') + '</g><text x="96" y="16" font-size="10" fill="#5E43B5" font-family="Inter">repasos</text></svg><p class="small muted">Esquema orientativo, no a escala.</p>';
  }
  TE.tools.espaciado = function (el, cfg, id) {
    var D = TE.dato('espaciado') || { temas: [] };
    function guarda() { TE.dato('espaciado', D); }
    function fechas(ini, ex) {
      var L = INT.map(function (n) { return n; });
      if (ex) { var E = TE.dif(ini, ex); L = L.filter(function (n) { return n < E - 1; }); if (E - 1 >= 1 && L.indexOf(E - 1) < 0) L.push(E - 1); }
      return L.map(function (n) { return { f: TE.mas(ini, n), h: false }; });
    }
    function pinta() {
      var hoy = TE.hoyISO(), tocaHoy = [];
      D.temas.forEach(function (t) { t.r.forEach(function (r) { if (!r.h && TE.dif(r.f, hoy) >= 0) tocaHoy.push(t.t + ' (' + (TE.dif(r.f, hoy) === 0 ? 'hoy' : 'pendiente desde el ' + TE.fmt(r.f)) + ')'); }); });
      el.innerHTML = curva() + '<div class="te-form" style="margin-top:12px"><div class="te-3c"><label>¿Qué estudias?<input type="text" id="te-es-t" maxlength="80" placeholder="Ej.: IPE II · UD 6 Marketing"></label><label>Primer estudio<input type="date" id="te-es-i" value="' + hoy + '"></label><label>Examen (opcional)<input type="date" id="te-es-e"></label></div>' +
        '<div class="te-acciones"><button type="button" class="btn" data-crear>' + ic('calendar', 18) + 'Programar repasos</button></div></div>' +
        (tocaHoy.length ? '<div class="te-aviso" style="margin-top:12px"><b>Te toca repasar:</b> ' + tocaHoy.map(esc).join(' · ') + '</div>' : '') +
        '<div style="display:flex;flex-direction:column;gap:10px;margin-top:12px">' + D.temas.map(function (t, k) {
          return '<div class="te-caja-gris"><div class="te-row" style="justify-content:space-between"><h4>' + esc(t.t) + '</h4><button type="button" class="te-ib" data-quita="' + k + '" aria-label="Quitar ' + esc(t.t) + '">' + ic('trash', 16) + '</button></div>' +
            '<p class="small muted">Estudiado el ' + TE.fmt(t.i, true) + (t.e ? ' · examen el ' + TE.fmt(t.e, true) : '') + '</p><div class="te-row" style="margin-top:8px">' + t.r.map(function (r, j) {
              var d = TE.dif(hoy, r.f), est = r.h ? 'background:var(--ok-bg);border-color:var(--ok)' : d < 0 ? 'background:var(--ko-bg);border-color:var(--ko)' : d === 0 ? 'background:#FDF3D3;border-color:#C79A1A' : '';
              return '<label class="te-chipbtn" style="cursor:pointer;' + est + '"><input type="checkbox" data-r="' + k + '-' + j + '"' + (r.h ? ' checked' : '') + ' style="width:18px;height:18px;min-height:0">Repaso ' + (j + 1) + ': ' + TE.fmt(r.f) + '</label>';
            }).join('') + '</div></div>';
        }).join('') + '</div>' + (D.temas.length ? '<div class="te-acciones"><button type="button" class="btn ghost" data-pdf>' + ic('download', 18) + 'Descargar mi calendario de repasos</button></div>' : '');
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-crear')) {
        var t = $('#te-es-t', el).value.trim(), ini = $('#te-es-i', el).value, ex = $('#te-es-e', el).value;
        if (!t || !ini) { TE.toast('Escribe qué estudias y la fecha.'); return; }
        if (ex && TE.dif(ini, ex) < 2) { TE.toast('El examen debe ser al menos dos días después del primer estudio.'); return; }
        D.temas.unshift({ t: t, i: ini, e: ex || '', r: fechas(ini, ex) }); guarda(); pinta(); TE.logro(id);
      }
      else if (b.hasAttribute('data-quita')) { D.temas.splice(+b.getAttribute('data-quita'), 1); guarda(); pinta(); }
      else if (b.hasAttribute('data-pdf')) {
        TE.pdf('Mi calendario de repasos', function (d) {
          d.h1('Mi calendario de repasos');
          d.p('En cada repaso, intenta recordar antes de mirar: escribe lo que sabes y después comprueba.');
          D.temas.forEach(function (t) { d.h3(t.t + (t.e ? ' (examen: ' + TE.fmt(t.e, true) + ')' : '')); d.tabla([['Repaso', 'Fecha', 'Hecho']].concat(t.r.map(function (r, j) { return ['Repaso ' + (j + 1), TE.fmt(r.f, true), r.h ? 'Sí' : '']; })), { cabecera: true }); });
        }, 'mi-calendario-de-repasos.pdf');
      }
    });
    el.addEventListener('change', function (e) { var r = e.target.getAttribute('data-r'); if (!r) return; var p = r.split('-'); D.temas[+p[0]].r[+p[1]].h = e.target.checked; guarda(); pinta(); var c = $('[data-r="' + r + '"]', el); if (c) c.focus(); });
    pinta();
  };

  /* =========================================================
     EXPLÍCALO CON PALABRAS SENCILLAS
     ========================================================= */
  TE.tools.explica = function (el, cfg, id) {
    var D = TE.dato('explica') || {}, k = 0, rev = null;
    var CHK = ['He usado palabras sencillas (o he explicado las difíciles)', 'He puesto un ejemplo', 'Se entiende sin haber estudiado el tema', 'Lo he escrito sin mirar los apuntes'];
    function pinta() {
      var C = cfg.conceptos[k], txt = D[k] || '';
      el.innerHTML = '<div class="te-row" role="group" aria-label="Concepto">' + cfg.conceptos.map(function (c, j) { return '<button type="button" class="te-chipbtn"' + (j === k ? ' style="border-color:var(--c);background:var(--t);color:var(--ink)"' : '') + ' data-c="' + j + '" aria-pressed="' + (j === k) + '">' + esc(c.t) + '</button>'; }).join('') + '</div>' +
        '<div class="te-caja-gris" style="margin-top:12px;display:flex;flex-direction:column;gap:10px"><span class="te-k">' + esc(C.m) + '</span><h4 style="font-size:19px">Explica «' + esc(C.t) + '» a alguien de 12 años</h4>' +
        '<label class="sr" for="te-ex-t">Tu explicación</label><textarea id="te-ex-t" style="min-height:140px" placeholder="Empieza por: «Es como…» o «Imagina que…». No mires los apuntes.">' + esc(txt) + '</textarea>' +
        '<fieldset style="border:0;padding:0;margin:0;display:flex;flex-direction:column;gap:6px"><legend class="small" style="font-weight:700;margin-bottom:4px">Revisa tu explicación antes de enviarla:</legend>' + CHK.map(function (c, j) { return '<label style="flex-direction:row;align-items:center;gap:8px;font-weight:500"><input type="checkbox" data-chk="' + j + '" style="width:20px;height:20px;min-height:0">' + c + '</label>'; }).join('') + '</fieldset>' +
        '<div><button type="button" class="btn" data-rev>' + ic('check', 18) + 'Revisar mi explicación</button></div></div><div class="te-res" aria-live="polite">' + (rev || '') + '</div>';
    }
    function revisar() {
      var C = cfg.conceptos[k], t = $('#te-ex-t', el).value, n = TE.norm(t), pal = t.trim() ? t.trim().split(/\s+/).length : 0;
      D[k] = t; TE.dato('explica', D);
      if (pal < 8) { rev = '<div class="te-fbox mal">Escribe al menos un par de frases para poder revisarla.</div>'; pinta(); return; }
      var claves = C.claves.map(function (c) { return { t: c.t, ok: c.k.some(function (x) { return contiene(n, x); }) }; }), bien = claves.filter(function (c) { return c.ok; }).length;
      var ejemplo = /ejemplo|imagina|como cuando|es como|por ejemplo|pongamos/.test(n), marcadas = $$('[data-chk]:checked', el).length;
      var cons = [];
      if (pal < 30) cons.push('Desarrolla un poco más: con dos o tres frases se entiende mejor.');
      if (pal > 140) cons.push('Intenta decirlo más corto: si sabes resumirlo, lo has entendido.');
      if (!ejemplo) cons.push('Añade un ejemplo: «Por ejemplo…» o «Es como cuando…».');
      claves.forEach(function (c) { if (!c.ok) cons.push('No aparece la idea «' + c.t + '». Repásala en tus apuntes y añádela con tus palabras.'); });
      if (marcadas < CHK.length) cons.push('Revisa los puntos de la lista que no has marcado.');
      rev = '<div class="te-fbox ' + (bien === claves.length && ejemplo ? 'bien' : 'info') + '"><b>Ideas clave encontradas: ' + bien + ' de ' + claves.length + '.</b><ul>' + claves.map(function (c) { return '<li>' + (c.ok ? '✔ ' : '○ ') + esc(c.t) + '</li>'; }).join('') + '</ul>' +
        (cons.length ? '<b>Para mejorarla:</b><ul>' + cons.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' : '<p>¡Muy buena explicación! Ahora intenta decirla en voz alta en menos de un minuto.</p>') +
        '<details><summary style="cursor:pointer;font-weight:700">Ver una explicación modelo (después de intentarlo)</summary><p style="margin-top:6px">' + esc(C.modelo) + '</p></details>' +
        '<p class="small">La revisión automática solo busca ideas clave: tu profesor o un compañero pueden darte una opinión más completa.</p></div>';
      TE.logro(id); pinta();
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-c')) { var t = $('#te-ex-t', el); if (t) { D[k] = t.value; TE.dato('explica', D); } k = +b.getAttribute('data-c'); rev = null; pinta(); }
      else if (b.hasAttribute('data-rev')) revisar();
    });
    pinta();
  };

  /* =========================================================
     PAREJAS DE CONCEPTOS (memoria)
     ========================================================= */
  var PAREJAS = [
    ['Riesgo laboral', 'Posibilidad de sufrir un daño por el trabajo'],
    ['EPI', 'Equipo de protección individual: la última medida'],
    ['PAS', 'Proteger, Avisar y Socorrer'],
    ['Desarrollo sostenible', 'Atender el presente sin comprometer el futuro'],
    ['ASG', 'Ambiental, Social y Gobernanza'],
    ['Modelo lineal', 'Extraer, fabricar, usar y tirar'],
    ['Segmentar', 'Elegir a qué grupo de clientes te diriges'],
    ['Umbral de rentabilidad', 'Ventas mínimas para cubrir todos los costes'],
    ['Convenio colectivo', 'Acuerdo que mejora o concreta la ley'],
    ['Huella de carbono', 'Gases de efecto invernadero emitidos, en CO₂ equivalente'],
    ['Objetivos SMART', 'Específicos, medibles, alcanzables, relevantes y con fecha'],
    ['Microsueños', 'Segundos de sueño al volante sin darte cuenta']
  ];
  TE.PAREJAS = PAREJAS;
  TE.tools.parejas = function (el, cfg, id) {
    var NIV = [4, 6, 8], G = TE.dato('parejas') || { desbloq: 0, mejor: {} }, nv = Math.min(G.desbloq, 2), cartas, vistas, hechas, mov, t0, bloqueo, fin;
    function nueva() {
      var sel = TE.mezcla(PAREJAS).slice(0, NIV[nv]); cartas = [];
      sel.forEach(function (p, i) { cartas.push({ p: i, x: p[0], c: true }, { p: i, x: p[1] }); });
      cartas = TE.mezcla(cartas); vistas = []; hechas = {}; mov = 0; t0 = Date.now(); bloqueo = false; fin = false;
    }
    function pinta() {
      var n = NIV[nv], cols = n <= 4 ? 4 : n <= 6 ? 4 : 4;
      var h = TE.niveles(3, nv, G.desbloq) + '<div class="te-hud"><span>' + ic('cards', 16) + 'Parejas: ' + Object.keys(hechas).length + '/' + n + '</span><span>' + ic('refresh', 16) + 'Intentos: ' + mov + '</span>' + (G.mejor[nv] ? '<span>' + ic('star', 16) + 'Tu mejor: ' + G.mejor[nv] + ' intentos</span>' : '') + '</div>';
      if (fin) {
        var est = mov <= n + 2 ? 3 : mov <= n * 2 ? 2 : 1, seg = Math.round((Date.now() - t0) / 1000);
        h += '<div class="te-fbox bien"><b>¡Completado en ' + mov + ' intentos y ' + seg + ' segundos!</b> ' + '★'.repeat(est) + '☆'.repeat(3 - est) + '<p>Repite el nivel otro día: notarás que recuerdas más parejas. Eso es el repaso espaciado.</p><div class="te-row"><button type="button" class="btn ghost sm" data-otra>' + ic('refresh', 16) + 'Repetir</button>' + (nv < 2 ? '<button type="button" class="btn sm" data-sig>Siguiente nivel' + ic('arrow', 16) + '</button>' : '') + '</div></div>';
      }
      h += '<div class="te-parejas" style="--cols:' + cols + '">' + cartas.map(function (c, i) {
        var vis = vistas.indexOf(i) >= 0, ok = hechas[c.p];
        return '<button type="button" class="te-carta' + (vis ? ' vista' : '') + (ok ? ' hecha' : '') + '" data-carta="' + i + '"' + (ok ? ' disabled' : '') + ' aria-label="' + (vis || ok ? esc(c.x) : 'Carta ' + (i + 1) + ' boca abajo') + '"><span class="te-carta-in"><span class="c1" aria-hidden="true"></span><span class="c2"' + (c.c ? ' style="font-family:var(--sora);font-size:14.5px"' : '') + '>' + esc(c.x) + '</span></span></button>';
      }).join('') + '</div><p class="small muted" style="margin-top:8px">Las cartas con letra grande son conceptos; las otras, definiciones.</p>';
      el.innerHTML = h;
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-nivel')) { nv = +b.getAttribute('data-nivel'); nueva(); pinta(); return; }
      if (b.hasAttribute('data-otra')) { nueva(); pinta(); return; }
      if (b.hasAttribute('data-sig')) { nv++; nueva(); pinta(); return; }
      if (!b.hasAttribute('data-carta') || bloqueo) return;
      var i = +b.getAttribute('data-carta'); if (vistas.indexOf(i) >= 0) return;
      vistas.push(i); pinta(); $('[data-carta="' + i + '"]', el).focus();
      if (vistas.length === 2) {
        mov++; var a = cartas[vistas[0]], c = cartas[vistas[1]];
        if (a.p === c.p && a.c !== c.c) {
          hechas[a.p] = 1; vistas = [];
          if (Object.keys(hechas).length === NIV[nv]) {
            fin = true; TE.logro(id);
            if (!G.mejor[nv] || mov < G.mejor[nv]) G.mejor[nv] = mov;
            if (G.desbloq < nv + 1) G.desbloq = Math.min(2, nv + 1);
            TE.dato('parejas', G);
          }
          pinta(); var nx = $('.te-carta:not([disabled])', el); if (nx) nx.focus();
        } else {
          bloqueo = true;
          setTimeout(function () { vistas = []; bloqueo = false; if (document.body.contains(el)) { pinta(); var f = $('[data-carta="' + i + '"]', el); if (f) f.focus(); } }, 1100);
          pinta();
        }
      }
    });
    nueva(); pinta();
  };
})();
