/* Campus FOL FP · TÉCNICAS DE ESTUDIO · Bloque 4 (Prepara tus exámenes) */
(function () {
  'use strict';
  var TE = window.TE, esc = TE.esc, ic = TE.ic, $ = TE.$, $$ = TE.$$;

  /* =========================================================
     PLANIFICADOR DE EXÁMENES
     ========================================================= */
  var TIPO = { estudio: ['Estudio y esquema', '#1F5BC4'], practica: ['Preguntas de práctica', '#5E43B5'], simulacro: ['Simulacro', '#B8401A'], errores: ['Repaso de errores', '#1D7A4B'], vispera: ['Repaso ligero', '#875800'], examen: ['Examen', '#C2362F'] };
  TE.tools.planexamen = function (el, cfg, id) {
    var D = TE.dato('planexamen') || { nombre: '', fecha: TE.mas(TE.hoyISO(), 10), inicio: TE.hoyISO(), porDia: 2, temas: [{ t: '', d: 'normal' }, { t: '', d: 'normal' }] }, plan = null;
    function guarda() { TE.dato('planexamen', D); }
    function pinta() {
      el.innerHTML = '<div class="te-form"><div class="te-2c"><label>Examen<input type="text" id="te-pe-n" maxlength="80" value="' + esc(D.nombre) + '" placeholder="Ej.: FOL · UD 2 y 3"></label><label>Fecha del examen<input type="date" id="te-pe-f" value="' + esc(D.fecha) + '"></label>' +
        '<label>Empiezo el<input type="date" id="te-pe-i" value="' + esc(D.inicio) + '"></label><label>Sesiones al día (de 30 a 50 min)<select id="te-pe-s">' + [1, 2, 3].map(function (n) { return '<option' + (+D.porDia === n ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label></div>' +
        '<div class="te-caja-gris"><h4 style="margin-bottom:8px">Temas que entran</h4><div class="te-form">' + D.temas.map(function (t, i) {
          return '<div class="te-fila" style="grid-template-columns:2fr 1fr auto"><label>Tema ' + (i + 1) + '<input type="text" data-t="' + i + '" value="' + esc(t.t) + '" maxlength="80" placeholder="Ej.: UD 2 · La relación laboral"></label><label>Dificultad<select data-d="' + i + '">' + ['fácil', 'normal', 'difícil'].map(function (x) { return '<option' + (t.d === x ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select></label><button type="button" class="te-ib" data-quita="' + i + '" aria-label="Quitar el tema ' + (i + 1) + '"' + (D.temas.length === 1 ? ' disabled' : '') + '>' + ic('trash', 16) + '</button></div>';
        }).join('') + '</div><div class="te-acciones"><button type="button" class="btn sm ghost" data-mas' + (D.temas.length >= 10 ? ' disabled' : '') + '>' + ic('plus', 16) + 'Añadir tema</button></div></div>' +
        '<div class="te-acciones"><button type="button" class="btn" data-gen>' + ic('exam', 18) + 'Crear mi plan de examen</button></div></div><div id="te-pe-r" aria-live="polite"></div>';
      if (plan) pintaPlan();
    }
    function lee() {
      D.nombre = $('#te-pe-n', el).value.trim(); D.fecha = $('#te-pe-f', el).value; D.inicio = $('#te-pe-i', el).value; D.porDia = +$('#te-pe-s', el).value;
      $$('[data-t]', el).forEach(function (x) { D.temas[+x.getAttribute('data-t')].t = x.value.trim(); });
      $$('[data-d]', el).forEach(function (x) { D.temas[+x.getAttribute('data-d')].d = x.value; });
      guarda();
    }
    function generar() {
      lee();
      var temas = D.temas.map(function (t, i) { return { t: t.t || ('Tema ' + (i + 1)), d: t.d }; });
      if (!D.fecha || !D.inicio) { TE.toast('Indica la fecha del examen y el día de inicio.'); return; }
      var total = TE.dif(D.inicio, D.fecha);
      if (total < 2) { TE.toast('Necesitas al menos dos días antes del examen.'); return; }
      var diasEst = total - 1, ses = [], orden = temas.slice().sort(function (a, b) { var V = { 'difícil': 0, normal: 1, 'fácil': 2 }; return V[a.d] - V[b.d]; });
      /* p = prioridad si no cabe todo: 1 estudiar cada tema · 2 simulacro · 3 errores · 4 segunda parte de lo difícil · 5 práctica */
      orden.forEach(function (t) { ses.push({ k: 'estudio', t: t.t, p: 1 }); });
      orden.forEach(function (t) { if (t.d === 'difícil') ses.push({ k: 'estudio', t: t.t + ' (segunda parte o dudas)', p: 4 }); });   // separada de la primera: repaso espaciado
      for (var i = 0; i < temas.length; i++) ses.push({ k: 'practica', t: temas[i].t + (temas.length > 1 ? ' + repaso de ' + temas[(i + 1) % temas.length].t : ''), p: 5 });
      ses.push({ k: 'simulacro', t: 'Examen de prueba con todos los temas, sin apuntes y con tiempo', p: 2 });
      ses.push({ k: 'errores', t: 'Repasar los fallos del simulacro', p: 3 });
      var huecos = diasEst * D.porDia, avisos = [];
      if (ses.length > huecos) {
        var quedan = ses.map(function (s, k) { return { s: s, k: k }; }).sort(function (a, b) { return a.s.p - b.s.p || a.k - b.k; }).slice(0, huecos).sort(function (a, b) { return a.k - b.k; }).map(function (x) { return x.s; });
        var fuera = temas.length > huecos;
        avisos.push('No caben las ' + ses.length + ' sesiones en ' + diasEst + (diasEst === 1 ? ' día' : ' días') + ' a ' + D.porDia + ' por día. Empieza antes o haz más sesiones al día. ' + (fuera ? 'Ni siquiera hay una sesión para cada tema: empieza por los más difíciles y los que más cuentan.' : 'Se ha dado prioridad a estudiar cada tema una vez; se han quitado ' + (ses.length - huecos) + ' sesiones de práctica o de repaso.'));
        ses = quedan;
      }
      var dias = [];
      for (var d = 0; d < total + 1; d++) dias.push({ f: TE.mas(D.inicio, d), s: [] });
      ses.forEach(function (s, k) { var d2 = Math.min(diasEst - 1, Math.floor(k * diasEst / ses.length)); while (dias[d2].s.length >= D.porDia && d2 < diasEst - 1) d2++; dias[d2].s.push(s); });
      dias[total - 1].s = [{ k: 'vispera', t: 'Repaso ligero con tus tarjetas y esquemas. Prepara el material y duerme bien.' }];
      dias[total].s = [{ k: 'examen', t: 'Lee todo, reparte el tiempo, empieza por lo que sabes y revisa al final.' }];
      plan = { dias: dias, avisos: avisos };
      TE.logro(id);
    }
    function pintaPlan() {
      var r = $('#te-pe-r', el);
      r.innerHTML = '<div class="te-sec" style="padding-top:18px"><h3 style="font-size:20px">Plan para ' + esc(D.nombre || 'tu examen') + '</h3>' + (plan.avisos.length ? '<div class="te-aviso">' + plan.avisos.map(esc).join('<br>') + '</div>' : '') +
        '<div class="te-leyenda">' + Object.keys(TIPO).map(function (k) { return '<span style="--col:' + TIPO[k][1] + '"><i></i>' + TIPO[k][0] + '</span>'; }).join('') + '</div>' +
        '<div class="te-plan" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">' + plan.dias.map(function (d) {
          return '<div class="te-dia"><h4>' + TE.fmt(d.f) + '</h4>' + (d.s.length ? d.s.map(function (s) { return '<div class="te-blq" style="--col:' + TIPO[s.k][1] + '"><b>' + TIPO[s.k][0] + '</b>' + esc(s.t) + '</div>'; }).join('') : '<div class="te-blq libre">Descanso o repaso de tarjetas</div>') + '</div>';
        }).join('') + '</div><div class="te-acciones"><button type="button" class="btn" data-pdf>' + ic('download', 18) + 'Descargar el plan en PDF</button></div></div>';
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-mas')) { lee(); D.temas.push({ t: '', d: 'normal' }); guarda(); pinta(); var ins = $$('[data-t]', el); ins[ins.length - 1].focus(); }
      else if (b.hasAttribute('data-quita')) { lee(); D.temas.splice(+b.getAttribute('data-quita'), 1); guarda(); pinta(); }
      else if (b.hasAttribute('data-gen')) { generar(); if (plan) { pintaPlan(); $('#te-pe-r', el).scrollIntoView({ behavior: 'smooth', block: 'start' }); } }
      else if (b.hasAttribute('data-pdf')) {
        TE.pdf('Plan de examen', function (d) {
          d.h1('Plan para ' + (D.nombre || 'mi examen'));
          d.p('Examen: ' + TE.fmt(D.fecha, true) + '. Sesiones al día: ' + D.porDia + '.');
          plan.avisos.forEach(function (a) { d.nota(a); });
          d.tabla([['Día', 'Sesiones']].concat(plan.dias.map(function (x) { return [TE.fmt(x.f, true), x.s.length ? x.s.map(function (s) { return TIPO[s.k][0] + ': ' + s.t; }).join(' · ') : 'Descanso o repaso de tarjetas']; })), { cabecera: true });
          d.h3('Después de cada sesión de práctica'); d.lista(['¿Qué he fallado?', '¿Por qué: no lo sabía, no leí bien o me faltó tiempo?', '¿Qué repaso en la próxima sesión?']);
        }, TE.nombrePDF('plan de examen ' + (D.nombre || '')));
      }
    });
    pinta();
  };

  /* =========================================================
     SIMULADOR DE EXAMEN
     ========================================================= */
  var SIM = [
    { tipo: 'opcion', q: 'Según la investigación, ¿cuál de estas técnicas es de las más eficaces para recordar a largo plazo?', ops: ['Releer el tema varias veces', 'Practicar con preguntas sin mirar', 'Subrayar con varios colores'], ok: 1, tec: [2, 'recupera'], fb: 'La práctica de recuperación es de las técnicas con más evidencia.' },
    { tipo: 'vf', q: 'Repartir el estudio en varios días produce un recuerdo más duradero que concentrarlo en uno.', ok: true, tec: [2, 'espaciado'], fb: 'Es el efecto del repaso espaciado.' },
    { tipo: 'orden', q: 'Ordena los pasos de la práctica de recuperación.', items: ['Estudiar un apartado corto', 'Cerrar los apuntes', 'Escribir lo que recuerdas', 'Comprobar y corregir'], tec: [2, 'recupera'], fb: 'Estudiar, cerrar, recordar y comprobar.' },
    { tipo: 'completar', q: 'En un mapa conceptual, los conceptos se unen con ___ que forman frases.', ops: ['palabras de enlace', 'colores', 'números'], ok: 0, tec: [3, 'mapa'], fb: 'Las palabras de enlace convierten cada rama en una frase.' },
    { tipo: 'relacionar', q: 'Relaciona cada forma de organizar la información con su uso.', pares: [['Esquema', 'Jerarquía de ideas'], ['Cuadro comparativo', 'Comparar según criterios'], ['Diagrama de flujo', 'Pasos de un proceso'], ['Línea del tiempo', 'Hechos ordenados por fechas']], tec: [3, 'formas'], fb: 'Cada contenido tiene su forma.' },
    { tipo: 'corta', q: 'Explica en una frase qué es el repaso espaciado.', claves: [['repas', 'repet', 'repit', 'volver', 'vuelv', 'estudi'], ['dia', 'tiempo', 'separ', 'espac', 'interval', 'distint', 'semana', 'repart']], modelo: 'Repasar lo mismo varias veces dejando cada vez más tiempo entre un repaso y otro.', tec: [2, 'espaciado'] },
    { tipo: 'varias', q: 'Marca las dos técnicas con más respaldo científico.', ops: ['Practicar con preguntas', 'Repaso espaciado', 'Releer', 'Subrayar mucho'], ok: [0, 1], tec: [2, 'recupera'], fb: 'Práctica con preguntas y repaso espaciado.' },
    { tipo: 'opcion', q: 'Leo quiere concentrarse. ¿Qué hace con el móvil?', ops: ['Lo deja bocabajo en la mesa, con avisos', 'Lo pone en silencio y fuera de la vista', 'Lo usa de reloj junto al libro'], ok: 1, tec: [5, 'espacio'], fb: 'Fuera de la vista y en silencio: una distracción menos.' },
    { tipo: 'vf', q: 'Estudiar según tu «estilo de aprendizaje» (visual, auditivo o kinestésico) mejora tus resultados.', ok: false, tec: [6, 'reflexion'], fb: 'Es un neuromito: no hay pruebas de que funcione.' },
    { tipo: 'opcion', q: 'En un examen, lo primero que conviene hacer es…', ops: ['Contestar la primera pregunta cuanto antes', 'Leer todas las preguntas y repartir el tiempo', 'Empezar por la más difícil'], ok: 1, tec: [4, 'errores'], fb: 'Una visión general te permite planificar el tiempo.' },
    { tipo: 'completar', q: 'Una tarjeta de memoria que no sabías vuelve a la caja ___ y se repasa más a menudo.', ops: ['1', '3', 'de las aprendidas'], ok: 0, tec: [2, 'tarjetas'], fb: 'Las que fallas vuelven a la caja 1.' },
    { tipo: 'orden', q: 'Ordena las fases de la preparación de un examen.', items: ['Estudiar y esquematizar cada tema', 'Practicar con preguntas mezclando temas', 'Repasar los errores', 'Repaso ligero y descanso la víspera'], tec: [4, 'planexamen'], fb: 'Entender, practicar, corregir y descansar.' },
    { tipo: 'corta', q: '¿Por qué conviene explicar un concepto con tus palabras?', claves: [['entend', 'entiend', 'comprend', 'relacion', 'sentido', 'pensar', 'piens'], ['lagun', 'fall', 'no sab', 'no lo se', 'atasc', 'detect', 'descubr', 'falta', 'recuerd', 'memori', 'dud', 'error', 'comprueb', 'compruebo', 'sabes']], modelo: 'Porque te obliga a entender y relacionar las ideas, y te muestra lo que todavía no sabes.', tec: [2, 'explica'] }
  ];
  var TIPON = { opcion: 'Elección', vf: 'Verdadero o falso', orden: 'Ordenar', completar: 'Completar', relacionar: 'Relacionar', corta: 'Respuesta corta', varias: 'Respuesta múltiple' };
  TE.tools.simulacro = function (el, cfg, id) {
    var est, i, R, conTiempo = false, fin, timer, ordenes, der, lim = 0;
    function reinicia() {
      i = -1; R = SIM.map(function () { return null; }); clearInterval(timer);
      ordenes = SIM.map(function (q) { if (q.tipo !== 'orden') return null; var o = TE.mezcla(q.items.map(function (x, k) { return k; })); if (o.every(function (v, k) { return v === k; })) o.reverse(); return o; });
      der = SIM.map(function (q) { return q.tipo === 'relacionar' ? TE.mezcla(q.pares.map(function (p, k) { return k; })) : null; });
    }
    reinicia();
    function correcta(q, r) {
      if (r == null) return false;
      if (q.tipo === 'opcion' || q.tipo === 'completar') return r === q.ok;
      if (q.tipo === 'vf') return r === q.ok;
      if (q.tipo === 'orden') return r.every(function (v, k) { return v === k; });
      if (q.tipo === 'varias') { var a = r.slice().sort(), b = q.ok.slice().sort(); return a.length === b.length && a.every(function (v, k) { return v === b[k]; }); }
      if (q.tipo === 'relacionar') return q.pares.every(function (p, k) { return r[k] === k; });
      if (q.tipo === 'corta') { var n = TE.norm(r); return q.claves.every(function (g) { return g.some(function (x) { return n.indexOf(TE.norm(x)) >= 0; }); }); }
    }
    function pregunta() {
      var q = SIM[i], r = R[i], h = '<div class="te-sim-q"><div class="te-sim-top"><span class="te-k">Pregunta ' + (i + 1) + ' de ' + SIM.length + ' · ' + TIPON[q.tipo] + '</span>' + (conTiempo ? '<span class="chip" id="te-sim-t" role="timer">' + ic('clock', 14) + reloj() + '</span>' : '') + '</div>' +
        '<div class="te-bar"><span style="width:' + Math.round(i / SIM.length * 100) + '%"></span></div><p style="font-weight:700;font-size:17px">' + esc(q.q) + '</p>';
      if (q.tipo === 'opcion' || q.tipo === 'completar' || q.tipo === 'vf') {
        var ops = q.tipo === 'vf' ? ['Verdadero', 'Falso'] : q.ops;
        h += '<div class="te-ops">' + ops.map(function (o, k) { var v = q.tipo === 'vf' ? k === 0 : k; return '<button type="button" class="te-op' + (r === v ? ' sel' : '') + '" data-v="' + k + '" aria-pressed="' + (r === v) + '">' + esc(o) + '</button>'; }).join('') + '</div>';
      } else if (q.tipo === 'varias') {
        r = r || []; h += '<p class="small muted">Puedes marcar varias.</p><div class="te-ops">' + q.ops.map(function (o, k) { var on = r.indexOf(k) >= 0; return '<button type="button" class="te-op' + (on ? ' sel' : '') + '" data-m="' + k + '" aria-pressed="' + on + '">' + esc(o) + '</button>'; }).join('') + '</div>';
      } else if (q.tipo === 'orden') {
        var o = ordenes[i];
        h += '<ol class="te-ord grande">' + o.map(function (k, p) { return '<li><span class="te-ord-n">' + (p + 1) + '</span><span class="te-ord-x">' + esc(q.items[k]) + '</span><span class="te-ord-b"><button type="button" class="te-ib" data-mv="' + p + ':-1" aria-label="Subir"' + (p === 0 ? ' disabled' : '') + '>' + ic('up', 18) + '</button><button type="button" class="te-ib" data-mv="' + p + ':1" aria-label="Bajar"' + (p === o.length - 1 ? ' disabled' : '') + '>' + ic('down', 18) + '</button></span></li>'; }).join('') + '</ol>';
      } else if (q.tipo === 'relacionar') {
        r = r || {};
        h += '<div style="display:flex;flex-direction:column;gap:8px">' + q.pares.map(function (p, k) { return '<label class="te-lk" style="grid-template-columns:minmax(0,1fr) minmax(0,1.2fr)"><span style="font-weight:700">' + esc(p[0]) + '</span><select data-rel="' + k + '"><option value="">Elige…</option>' + der[i].map(function (j) { return '<option value="' + j + '"' + (r[k] === j ? ' selected' : '') + '>' + esc(q.pares[j][1]) + '</option>'; }).join('') + '</select></label>'; }).join('') + '</div>';
      } else if (q.tipo === 'corta') {
        h += '<label class="sr" for="te-sim-c">Tu respuesta</label><textarea id="te-sim-c" placeholder="Escribe tu respuesta con tus palabras">' + esc(r || '') + '</textarea>';
      }
      h += '<div class="te-acciones">' + (i > 0 ? '<button type="button" class="btn ghost" data-ant>' + ic('arrowl', 18) + 'Anterior</button>' : '') + '<button type="button" class="btn" data-sig>' + (i < SIM.length - 1 ? 'Siguiente' + ic('arrow', 18) : 'Terminar y corregir' + ic('check', 18)) + '</button></div></div>';
      return h;
    }
    function reloj() { var s = Math.max(0, Math.round((lim - Date.now()) / 1000)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
    function guardaCorta() { var c = $('#te-sim-c', el); if (c) R[i] = c.value; if (SIM[i].tipo === 'orden') R[i] = ordenes[i].slice(); }
    function informe() {
      clearInterval(timer);
      var ok = SIM.map(function (q, k) { return correcta(q, R[k]); }), bien = ok.filter(Boolean).length, por = {}, rep = {};
      SIM.forEach(function (q, k) { por[q.tipo] = por[q.tipo] || [0, 0]; por[q.tipo][1]++; if (ok[k]) por[q.tipo][0]++; else rep[q.tec.join('/')] = q.tec; });
      var nota = Math.round(bien / SIM.length * 100) / 10;
      var hb = TE.bloques;
      function nombreTec(t) { var b = hb.filter(function (x) { return x.n === t[0]; })[0], tt = b && b.tecnicas.filter(function (x) { return x.id === t[1]; })[0]; return tt ? tt.t : ''; }
      var h = '<div class="te-fbox ' + (nota >= 5 ? 'bien' : 'mal') + '"><b>Resultado: ' + bien + ' de ' + SIM.length + ' (' + String(nota).replace('.', ',') + ' sobre 10).</b>' + (fin === 'tiempo' ? ' Se acabó el tiempo.' : '') + '</div>' +
        '<h4 style="margin-top:14px">Por tipo de pregunta</h4><div class="te-perfil" style="margin-top:6px">' + Object.keys(por).map(function (k) { return '<div><span>' + TIPON[k] + '</span><div class="te-bar"><span style="width:' + Math.round(por[k][0] / por[k][1] * 100) + '%"></span></div><span>' + por[k][0] + '/' + por[k][1] + '</span></div>'; }).join('') + '</div>' +
        '<h4 style="margin-top:14px">Corrección</h4><div class="te-q-list" style="margin-top:6px">' + SIM.map(function (q, k) {
          var sol = q.tipo === 'vf' ? (q.ok ? 'Verdadero' : 'Falso') : q.tipo === 'opcion' || q.tipo === 'completar' ? q.ops[q.ok] : q.tipo === 'varias' ? q.ok.map(function (x) { return q.ops[x]; }).join(' y ') : q.tipo === 'orden' ? q.items.join(' → ') : q.tipo === 'relacionar' ? q.pares.map(function (p) { return p[0] + ': ' + p[1]; }).join(' · ') : q.modelo;
          return '<div class="te-q ' + (ok[k] ? 'bien' : 'mal') + '"><p class="te-qq"><span class="n">' + (k + 1) + '</span>' + esc(q.q) + '</p><p class="small"><b>' + (ok[k] ? '✔ Correcta.' : '✘ Respuesta correcta:') + '</b> ' + (ok[k] ? esc(q.fb || '') : esc(sol)) + '</p>' + (q.tipo === 'corta' && !ok[k] ? '<p class="small muted">En las respuestas cortas buscamos ideas clave; compara tu respuesta con el modelo.</p>' : '') + '</div>';
        }).join('') + '</div>' +
        (Object.keys(rep).length ? '<h4 style="margin-top:14px">Qué repasar</h4><ul>' + Object.keys(rep).map(function (k) { var t = rep[k]; return '<li><a href="#/tecnicas/b/' + t[0] + '/' + t[1] + '">' + esc(nombreTec(t)) + '</a></li>'; }).join('') + '</ul>' : '') +
        '<div class="te-acciones"><button type="button" class="btn" data-otra>' + ic('refresh', 18) + 'Repetir el simulacro</button></div><p class="small muted">Analiza cada fallo: ¿no lo sabías, no leíste bien o te faltó tiempo? Cada tipo de error tiene su solución.</p>';
      TE.logro(id);
      return h;
    }
    function pinta() {
      if (i === -1) {
        el.innerHTML = '<div class="te-caja-gris" style="display:flex;flex-direction:column;gap:10px;align-items:flex-start"><p><b>' + SIM.length + ' preguntas de siete tipos</b>: elección, verdadero o falso, ordenar, completar, relacionar, respuesta corta y respuesta múltiple. Como en un examen real, la corrección llega al final.</p>' +
          '<label style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" id="te-sim-ct" style="width:20px;height:20px;min-height:0"' + (conTiempo ? ' checked' : '') + '>Con tiempo: 12 minutos</label><button type="button" class="btn" data-empezar>' + ic('play', 18) + 'Empezar el simulacro</button></div>';
      } else if (i >= SIM.length) el.innerHTML = informe();
      else el.innerHTML = pregunta();
    }
    function empieza() {
      conTiempo = $('#te-sim-ct', el).checked; i = 0; fin = null; lim = Date.now() + 12 * 60000; pinta();
      if (conTiempo) {
        timer = setInterval(function () {
          if (!document.body.contains(el)) { clearInterval(timer); return; }
          var s = Math.max(0, Math.round((lim - Date.now()) / 1000)), t = $('#te-sim-t', el);
          if (t) t.innerHTML = ic('clock', 14) + reloj();
          if (s <= 0) { guardaCorta(); fin = 'tiempo'; i = SIM.length; pinta(); }
        }, 500);
      }
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-empezar')) { empieza(); return; }
      if (b.hasAttribute('data-otra')) { reinicia(); pinta(); return; }
      var q = SIM[i];
      if (b.hasAttribute('data-v')) { var k = +b.getAttribute('data-v'); R[i] = q.tipo === 'vf' ? k === 0 : k; pinta(); $('[data-v="' + k + '"]', el).focus(); }
      else if (b.hasAttribute('data-m')) { var m = +b.getAttribute('data-m'), a = R[i] || [], ix = a.indexOf(m); if (ix >= 0) a.splice(ix, 1); else a.push(m); R[i] = a; pinta(); $('[data-m="' + m + '"]', el).focus(); }
      else if (b.hasAttribute('data-mv')) { var p = b.getAttribute('data-mv').split(':'), po = +p[0], d = +p[1], o = ordenes[i], t = o[po]; o[po] = o[po + d]; o[po + d] = t; R[i] = o.slice(); pinta(); var f = $('[data-mv="' + (po + d) + ':' + d + '"]', el); if (f && !f.disabled) f.focus(); }
      else if (b.hasAttribute('data-sig')) { guardaCorta(); i++; pinta(); var x = $('.te-sim-q button, .te-sim-q select, .te-sim-q textarea', el) || $('button', el); if (x) x.focus(); }
      else if (b.hasAttribute('data-ant')) { guardaCorta(); i--; pinta(); }
    });
    el.addEventListener('change', function (e) { var s = e.target.getAttribute('data-rel'); if (s == null) return; var r = R[i] || {}; r[+s] = e.target.value === '' ? undefined : +e.target.value; R[i] = r; });
    pinta();
  };

  /* =========================================================
     DETECTA Y CORRIGE ERRORES
     ========================================================= */
  var ERR = [
    { t: 'Nivel 1 · El plan de Dani', intro: 'Dani ha escrito cómo va a preparar su examen. Toca las frases que contienen un error de estudio.', f: [
      { x: 'Dani tiene examen de Sostenibilidad el viernes.' },
      { x: 'Decide empezar a estudiar el jueves por la tarde, para tenerlo fresco.', e: ['Empezar una semana antes y repartir el estudio en varios días', 'Empezar el jueves, pero sin descansos', 'Estudiar solo el viernes por la mañana'], fb: 'Repartir el estudio en varios días deja un recuerdo más duradero.' },
      { x: 'Su método es leer el tema cuatro veces seguidas.', e: ['Leerlo una vez y practicar recordando sin mirar y con preguntas', 'Leerlo seis veces', 'Subrayarlo entero'], fb: 'Releer rinde poco; recordar sin mirar funciona mucho mejor.' },
      { x: 'Hace un esquema con las ideas principales del tema.' },
      { x: 'Estudia con el móvil al lado para contestar los mensajes del grupo.', e: ['Móvil en silencio y fuera de la vista durante los bloques de estudio', 'Contestar más deprisa', 'Bajar el brillo de la pantalla'], fb: 'Cada interrupción obliga a volver a concentrarse.' },
      { x: 'Piensa estudiar cinco horas seguidas, sin descansos.', e: ['Bloques de 25 a 50 minutos con descansos cortos', 'Seis horas seguidas', 'Descansar solo al terminar'], fb: 'Los descansos cortos ayudan a mantener la atención.' },
      { x: 'Al terminar cada sesión, se hace preguntas sin mirar los apuntes.' },
      { x: 'La noche antes dormirá cuatro horas para repasar más.', e: ['Dormir bien: el sueño ayuda a consolidar lo aprendido', 'No dormir nada', 'Tomar mucho café'], fb: 'Dormir poco empeora la memoria y la atención.' }] },
    { t: 'Nivel 2 · El examen de Dani', intro: 'Ahora mira cómo hace Dani el examen. Toca las decisiones equivocadas.', f: [
      { x: 'Dani recibe el examen: cinco preguntas y una hora.' },
      { x: 'Empieza a contestar la primera pregunta sin leer las demás.', e: ['Leer todas las preguntas y repartir el tiempo según su valor', 'Contestar más deprisa', 'Empezar por la última'], fb: 'Una visión general evita quedarse sin tiempo.' },
      { x: 'La pregunta 1 pide «compara» dos conceptos y Dani solo define uno.', e: ['Fijarse en el verbo del enunciado y responder exactamente a lo que pide', 'Escribir más largo', 'Dejarla en blanco'], fb: 'Comparar exige semejanzas y diferencias de los dos conceptos.' },
      { x: 'En la pregunta 2 hace un pequeño esquema antes de redactar.' },
      { x: 'Se atasca en la pregunta 3 y pasa veinte minutos en ella.', e: ['Dejarla para el final y seguir con las que sabe', 'Quedarse hasta resolverla', 'Entregar el examen'], fb: 'Gestionar el tiempo es parte del examen.' },
      { x: 'Deja en blanco la pregunta 4, aunque sabe una parte.', e: ['Escribir lo que sabe: una respuesta parcial suele valer algo', 'Inventarse la respuesta', 'Dejarla en blanco igualmente'], fb: 'Lo que sabes, escríbelo con claridad.' },
      { x: 'Entrega en cuanto termina, sin releer.', e: ['Reservar unos minutos para revisar respuestas, datos y ortografía', 'Entregar todavía antes', 'Releer solo la primera pregunta'], fb: 'Revisar detecta despistes fáciles de corregir.' },
      { x: 'Al recibir la nota, apunta qué preguntas le costaron para repasarlas.' }] }
  ];
  TE.tools.errores = function (el, cfg, id) {
    var G = TE.dato('errores') || { desbloq: 0 }, nv = 0, marc, fase, elec, opc;
    function reinicia() { marc = {}; fase = 'buscar'; elec = {}; opc = ERR[nv].f.map(function (f) { return f.e ? TE.mezcla(f.e.map(function (x, k) { return k; })) : null; }); }
    reinicia();
    function pinta() {
      var L = ERR[nv], h = TE.niveles(ERR.length, nv, G.desbloq) + '<p class="te-instr"><b>' + esc(L.t) + '.</b> ' + esc(L.intro) + '</p>';
      if (fase === 'buscar') {
        h += '<div class="te-texto" style="display:flex;flex-direction:column;gap:6px">' + L.f.map(function (f, i) { return '<button type="button" class="te-frag' + (marc[i] ? ' marcado' : '') + '" data-f="' + i + '" aria-pressed="' + !!marc[i] + '">' + (marc[i] ? '⚠ ' : '') + esc(f.x) + '</button>'; }).join('') + '</div>' +
          '<div class="te-acciones"><button type="button" class="btn" data-comp>' + ic('check', 18) + 'Comprobar</button><span class="small muted">' + Object.keys(marc).length + ' frases marcadas</span></div>';
      } else {
        var errs = L.f.map(function (f, i) { return i; }).filter(function (i) { return L.f[i].e; }), hall = errs.filter(function (i) { return marc[i]; }).length, falsos = Object.keys(marc).filter(function (i) { return !L.f[i].e; }).length;
        h += '<div class="te-fbox ' + (hall === errs.length && !falsos ? 'bien' : 'info') + '"><b>Has encontrado ' + hall + ' de ' + errs.length + ' errores' + (falsos ? ' y has marcado ' + falsos + ' frase' + (falsos > 1 ? 's' : '') + ' que estaba' + (falsos > 1 ? 'n' : '') + ' bien' : '') + '.</b> Ahora, elige la corrección de cada error.</div>' +
          '<div class="te-q-list" style="margin-top:12px">' + errs.map(function (i) {
            var f = L.f[i], r = elec[i];
            return '<div class="te-q' + (r == null ? '' : r === 0 ? ' bien' : ' mal') + '"><p class="te-qq"><span class="n">' + (marc[i] ? '✔' : '!') + '</span>' + esc(f.x) + '</p>' + (marc[i] ? '' : '<p class="small muted">Este error se te había escapado.</p>') +
              '<div class="te-ops">' + opc[i].map(function (k) { var cls = r == null ? '' : k === 0 ? ' ok' : (r === k ? ' ko' : ''); return '<button type="button" class="te-op' + cls + '" data-c="' + i + ':' + k + '"' + (r != null ? ' disabled' : '') + '>' + esc(f.e[k]) + '</button>'; }).join('') + '</div>' +
              (r != null ? '<p class="te-fb ' + (r === 0 ? 'bien' : 'mal') + '">' + esc(f.fb) + '</p>' : '') + '</div>';
          }).join('') + '</div>';
        var todas = errs.every(function (i) { return elec[i] != null; });
        if (todas) {
          var bien = errs.filter(function (i) { return elec[i] === 0 && marc[i]; }).length;
          h += '<div class="te-fbox ' + (bien >= errs.length - 1 ? 'bien' : 'mal') + '" style="margin-top:12px"><b>' + bien + ' de ' + errs.length + ' errores encontrados y bien corregidos.</b><div class="te-row" style="margin-top:6px"><button type="button" class="btn ghost sm" data-otra>' + ic('refresh', 16) + 'Repetir</button>' + (nv < ERR.length - 1 && G.desbloq > nv ? '<button type="button" class="btn sm" data-sig>Siguiente nivel' + ic('arrow', 16) + '</button>' : '') + '</div></div>';
        }
      }
      el.innerHTML = h;
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-nivel')) { nv = +b.getAttribute('data-nivel'); reinicia(); pinta(); }
      else if (b.hasAttribute('data-f')) { var i = +b.getAttribute('data-f'); if (marc[i]) delete marc[i]; else marc[i] = 1; pinta(); $('[data-f="' + i + '"]', el).focus(); }
      else if (b.hasAttribute('data-comp')) { fase = 'corregir'; pinta(); }
      else if (b.hasAttribute('data-c')) {
        var p = b.getAttribute('data-c').split(':'); elec[+p[0]] = +p[1];
        var L = ERR[nv], errs = L.f.map(function (f, k) { return k; }).filter(function (k) { return L.f[k].e; });
        if (errs.every(function (k) { return elec[k] != null; })) { var bien = errs.filter(function (k) { return elec[k] === 0 && marc[k]; }).length; if (bien >= errs.length - 1) { TE.logro(id); if (G.desbloq < nv + 1) { G.desbloq = Math.min(ERR.length - 1, nv + 1); TE.dato('errores', G); } } }
        pinta(); var n = $('.te-op:not([disabled])', el) || $('[data-sig]', el) || $('[data-otra]', el); if (n) n.focus();
      }
      else if (b.hasAttribute('data-otra')) { reinicia(); pinta(); }
      else if (b.hasAttribute('data-sig')) { nv++; reinicia(); pinta(); }
    });
    pinta();
  };
})();
