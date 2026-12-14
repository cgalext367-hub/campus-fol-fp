/* Campus FOL FP · TÉCNICAS DE ESTUDIO · Bloques 6 y 7 (Descubre cómo estudias y Mitos) y juego «Ordena los pasos» */
(function () {
  'use strict';
  var TE = window.TE, esc = TE.esc, ic = TE.ic, $ = TE.$, $$ = TE.$$;

  /* =========================================================
     CUESTIONARIO DE REFLEXIÓN (sin etiquetas)
     ========================================================= */
  var AREAS = [
    { id: 'plan', t: 'Planificación', reco: 'Haz un plan semanal sencillo y empieza los exámenes con margen.', enl: [[1, 'planificador', 'Planificador semanal'], [1, 'cuentaatras', 'El tiempo antes de un examen']] },
    { id: 'rec', t: 'Recordar', reco: 'Comprueba lo que sabes intentando recordar sin mirar y reparte los repasos en varios días.', enl: [[2, 'recupera', 'Práctica de recuperación'], [2, 'espaciado', 'Repaso espaciado']] },
    { id: 'org', t: 'Organizar la información', reco: 'Haz esquemas o mapas con tus palabras y busca ejemplos de tu vida o tu profesión.', enl: [[3, 'esquema', 'Constructor de esquemas'], [2, 'explica', 'Explícalo con palabras sencillas']] },
    { id: 'exa', t: 'Preparar exámenes', reco: 'Practica con preguntas como las del examen y analiza tus errores para no repetirlos.', enl: [[4, 'simulacro', 'Simulador de examen'], [4, 'errores', 'Detecta y corrige errores']] },
    { id: 'con', t: 'Concentración', reco: 'Prepara tu espacio y estudia en bloques con descansos cortos.', enl: [[5, 'espacio', 'Diseña tu espacio de estudio'], [5, 'temporizador', 'Temporizador por bloques']] },
    { id: 'aut', t: 'Autorregulación', reco: 'Antes de estudiar, predice cuánto sabrás; después, compruébalo y ajusta.', enl: [[6, 'diario', 'Diario de estudio'], [2, 'tarjetas', 'Tarjetas de memoria']] }
  ];
  var PREG = [
    ['plan', '¿Cómo decides qué estudiar cada día?', ['Lo que me apetece en el momento', 'Tengo una idea general', 'Sigo un plan semanal que reviso']],
    ['plan', '¿Cuándo empiezas a preparar un examen?', ['El día antes', 'Dos o tres días antes', 'Una semana o más antes']],
    ['rec', '¿Qué haces para comprobar si te sabes un tema?', ['Lo releo y, si me suena, lo doy por sabido', 'Repaso lo que subrayé', 'Intento recordarlo sin mirar o respondo preguntas']],
    ['rec', '¿Repasas lo que estudiaste días atrás?', ['Casi nunca', 'Solo justo antes del examen', 'Sí, varias veces repartidas']],
    ['org', '¿Cómo preparas tus apuntes?', ['Copio frases del libro tal cual', 'Subrayo mucho', 'Hago esquemas o mapas con mis palabras']],
    ['org', '¿Relacionas lo que estudias con ejemplos?', ['No', 'A veces', 'Sí, busco ejemplos de mi vida o de mi profesión']],
    ['exa', '¿Practicas con preguntas parecidas a las del examen?', ['No', 'Alguna vez', 'Sí, hago preguntas de práctica o simulacros']],
    ['exa', '¿Qué haces cuando te devuelven un examen corregido?', ['Miro la nota y lo guardo', 'Miro algún fallo', 'Analizo mis errores y los repaso']],
    ['con', '¿Dónde está tu móvil cuando estudias?', ['A mano y con avisos', 'En la mesa, en silencio', 'Fuera de la vista']],
    ['con', '¿Cómo organizas el tiempo de una sesión?', ['De un tirón hasta que me canso', 'Paro cuando me aburro', 'Bloques con descansos cortos']],
    ['aut', 'Antes de un examen, ¿sabes si lo llevas bien?', ['No, me llevo sorpresas', 'Más o menos', 'Sí, porque me pongo a prueba antes']],
    ['aut', 'Cuando una forma de estudiar no te funciona…', ['Sigo haciendo lo mismo', 'Lo dejo para más adelante', 'Pruebo otra técnica o pido ayuda']]
  ];
  TE.tools.reflexion = function (el, cfg, id) {
    var R = TE.dato('reflexion') || {}, ver = !!R.ver;
    function res() {
      return AREAS.map(function (a) { var p = 0, m = 0; PREG.forEach(function (q, i) { if (q[0] === a.id) { m += 2; p += R[i] || 0; } }); return { a: a, p: Math.round(p / m * 100) }; });
    }
    function pinta() {
      var n = PREG.filter(function (q, i) { return R[i] != null; }).length;
      var h = '<div class="te-q-list">' + PREG.map(function (q, i) {
        return '<div class="te-q"><p class="te-qq"><span class="n">' + (i + 1) + '</span>' + esc(q[1]) + '</p><div class="te-ops">' + q[2].map(function (o, v) { return '<button type="button" class="te-op' + (R[i] === v ? ' sel' : '') + '" data-q="' + i + '" data-v="' + v + '" aria-pressed="' + (R[i] === v) + '">' + esc(o) + '</button>'; }).join('') + '</div></div>';
      }).join('') + '</div><div class="te-acciones"><button type="button" class="btn" data-ver' + (n < PREG.length ? ' disabled' : '') + '>' + ic('compass', 18) + 'Ver mis recomendaciones</button><span class="small muted">' + n + ' de ' + PREG.length + ' respondidas</span></div>';
      if (ver && n === PREG.length) {
        var r = res(), mejora = r.filter(function (x) { return x.p < 75; }).sort(function (a, b) { return a.p - b.p; }), fuertes = r.filter(function (x) { return x.p >= 75; });
        h += '<div class="te-sec" style="padding-top:16px" id="te-rf-res"><h4 style="font-size:20px">Cómo estudias ahora</h4><p class="small muted">Esto no es una etiqueta: es una foto de tus hábitos de hoy. Los hábitos se cambian.</p>' +
          '<div class="te-perfil">' + r.map(function (x) { return '<div><span>' + x.a.t + '</span><div class="te-bar" style="--bc:' + (x.p >= 75 ? 'var(--ok)' : x.p >= 40 ? '#C79A1A' : 'var(--ko)') + '"><span style="width:' + x.p + '%"></span></div><span>' + x.p + '%</span></div>'; }).join('') + '</div>' +
          (fuertes.length ? '<div class="te-reco fuerte" style="margin-top:12px"><h4>' + ic('star', 18) + ' Tus puntos fuertes</h4><p>' + fuertes.map(function (x) { return x.a.t; }).join(', ') + '. Sigue así.</p></div>' : '') +
          (mejora.length ? '<h4 style="margin-top:12px">Recomendaciones para ti</h4><div class="te-recos">' + mejora.map(function (x) { return '<div class="te-reco"><h4>' + x.a.t + '</h4><p>' + esc(x.a.reco) + '</p><p>' + x.a.enl.map(function (l) { return '<a href="#/tecnicas/b/' + l[0] + '/' + l[1] + '">' + esc(l[2]) + ' →</a>'; }).join(' · ') + '</p></div>'; }).join('') + '</div><p class="small muted">Empieza por la primera recomendación y pruébala una semana.</p>' : '<div class="te-fbox bien" style="margin-top:12px">Usas muy buenas estrategias en todas las áreas.</div>') +
          '<div class="te-cuando" style="margin-top:12px">' + ic('info', 18) + '<span><b>¿Y si me dicen que soy «visual»?</b> La investigación no ha encontrado que estudiar según un estilo (visual, auditivo o kinestésico) mejore los resultados. Elige la técnica según el contenido y combina palabras con imágenes.</span></div>' +
          '<div class="te-acciones"><button type="button" class="btn ghost" data-pdf>' + ic('download', 18) + 'Descargar mis recomendaciones</button><button type="button" class="btn ghost" data-borrar>' + ic('refresh', 18) + 'Volver a empezar</button></div></div>';
      }
      el.innerHTML = h;
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-q')) { var q = +b.getAttribute('data-q'), v = +b.getAttribute('data-v'); R[q] = v; TE.dato('reflexion', R); pinta(); var f = $('[data-q="' + q + '"][data-v="' + v + '"]', el); if (f) f.focus(); }
      else if (b.hasAttribute('data-ver')) { ver = true; R.ver = true; TE.dato('reflexion', R); TE.logro(id); pinta(); var s = $('#te-rf-res', el); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      else if (b.hasAttribute('data-borrar')) { R = {}; ver = false; TE.dato('reflexion', R); pinta(); }
      else if (b.hasAttribute('data-pdf')) {
        TE.pdf('Mi forma de estudiar', function (d) {
          var r = res();
          d.h1('Mi forma de estudiar'); d.nota('Una foto de mis hábitos de hoy, no una etiqueta.');
          d.tabla([['Área', 'Resultado', 'Recomendación']].concat(r.map(function (x) { return [x.a.t, x.p + ' %', x.p >= 75 ? 'Punto fuerte: mantenlo.' : x.a.reco + ' Técnicas: ' + x.a.enl.map(function (l) { return l[2]; }).join(', ') + '.']; })), { cabecera: true });
          d.h3('Mi compromiso para esta semana'); d.p('Voy a probar: ______________________________________________');
        }, 'mi-forma-de-estudiar.pdf');
      }
    });
    pinta();
  };

  /* =========================================================
     DIARIO DE ESTUDIO (antes, durante y después)
     ========================================================= */
  var TECS = ['Práctica de recuperación', 'Tarjetas de memoria', 'Repaso espaciado', 'Esquema o mapa', 'Explicar con mis palabras', 'Preguntas de práctica', 'Otra'];
  TE.tools.diario = function (el, cfg, id) {
    var D = TE.dato('diario') || { e: [] };
    function guarda() { TE.dato('diario', D); }
    function pinta() {
      var ab = D.e.filter(function (x) { return !x.fin; });
      var h = '<div class="te-2c" style="align-items:start"><div class="te-caja-gris"><h4 style="margin-bottom:8px">' + ic('flag', 18) + ' Antes de estudiar</h4><div class="te-form">' +
        '<label>Módulo o tema<input type="text" id="te-di-m" maxlength="60" placeholder="Ej.: FOL · UD 3"></label><label>Mi meta concreta<input type="text" id="te-di-g" maxlength="120" placeholder="Ej.: saber explicar los elementos del contrato"></label>' +
        '<div class="te-2c"><label>Técnica<select id="te-di-t">' + TECS.map(function (t) { return '<option>' + t + '</option>'; }).join('') + '</select></label><label>Tiempo previsto<select id="te-di-min">' + [25, 45, 60, 90].map(function (m) { return '<option value="' + m + '">' + m + ' min</option>'; }).join('') + '</select></label></div>' +
        '<label>¿Cuánto crees que sabrás al terminar? <output id="te-di-po">7</output>/10<input type="range" id="te-di-p" min="1" max="10" value="7" style="min-height:0;padding:0"></label>' +
        '<button type="button" class="btn" data-abrir>' + ic('play', 18) + 'Empezar la sesión</button></div></div>' +
        '<div class="te-caja-gris"><h4 style="margin-bottom:8px">' + ic('check', 18) + ' Después de estudiar</h4>' + (ab.length ? ab.map(function (x) {
          var k = D.e.indexOf(x);
          return '<div class="te-form" style="margin-bottom:10px"><p><b>' + esc(x.m || 'Sesión') + ':</b> ' + esc(x.g || '') + ' <span class="small muted">(' + TE.fmt(x.f) + ')</span></p>' +
            '<label>Hazte 5 preguntas sin mirar. ¿Cuánto sabes de verdad? <output id="te-di-ro' + k + '">5</output>/10<input type="range" data-real="' + k + '" min="1" max="10" value="5" style="min-height:0;padding:0"></label>' +
            '<label>¿Cumpliste la meta?<select data-cum="' + k + '"><option>Sí</option><option>En parte</option><option>No</option></select></label>' +
            '<label>¿Qué te distrajo?<input type="text" data-dis="' + k + '" maxlength="100" placeholder="Ej.: el móvil, el ruido, nada"></label>' +
            '<label>¿Qué cambiarás la próxima vez?<input type="text" data-cam="' + k + '" maxlength="120"></label><button type="button" class="btn" data-cerrar="' + k + '">' + ic('check', 18) + 'Guardar y comparar</button></div>';
        }).join('') : '<p class="small muted">Cuando empieces una sesión, aparecerá aquí para que la completes al terminar.</p>') + '</div></div>';
      var hechas = D.e.filter(function (x) { return x.fin; });
      if (hechas.length) {
        h += '<div class="te-sec" style="padding-top:16px"><h4 style="font-size:19px">Mi diario</h4><div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:14px;background:#fff;border:1px solid var(--line);border-radius:12px"><thead><tr style="background:var(--t)">' + ['Fecha', 'Tema y meta', 'Técnica', 'Creía saber', 'Sabía', '¿Meta?', 'Cambiaré'].map(function (t) { return '<th style="text-align:left;padding:8px">' + t + '</th>'; }).join('') + '</tr></thead><tbody>' +
          hechas.slice(-10).reverse().map(function (x) { return '<tr style="border-top:1px solid var(--line)"><td style="padding:8px">' + TE.fmt(x.f) + '</td><td style="padding:8px">' + esc(x.m) + ': ' + esc(x.g) + '</td><td style="padding:8px">' + esc(x.t) + '</td><td style="padding:8px">' + x.p + '</td><td style="padding:8px;font-weight:700;color:' + (Math.abs(x.p - x.r) <= 1 ? 'var(--ok-ink)' : 'var(--ko-ink)') + '">' + x.r + '</td><td style="padding:8px">' + esc(x.c) + '</td><td style="padding:8px">' + esc(x.cam || '') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
          calibra(hechas) + '<div class="te-acciones"><button type="button" class="btn ghost" data-pdf>' + ic('download', 18) + 'Descargar mi diario</button></div></div>';
      }
      el.innerHTML = h;
    }
    function calibra(L) {
      var x = L[L.length - 1], d = x.p - x.r, media = L.reduce(function (s, y) { return s + (y.p - y.r); }, 0) / L.length;
      var t = Math.abs(d) <= 1 ? 'Tu predicción fue muy ajustada: te conoces bien.' : d > 0 ? 'Creías saber ' + d + ' puntos más de lo que sabías. Es muy normal: releer da sensación de saber. Ponte a prueba con preguntas antes de darlo por sabido.' : 'Sabías ' + (-d) + ' puntos más de lo que creías. ¡Confía más en tu trabajo!';
      return '<div class="te-fbox info" style="margin-top:10px"><b>Última sesión:</b> ' + t + (L.length > 2 ? ' <br>De media, tu predicción se desvía ' + Math.abs(media).toFixed(1).replace('.', ',') + ' puntos ' + (media > 0 ? 'hacia arriba' : 'hacia abajo') + '.' : '') + '</div>';
    }
    el.addEventListener('input', function (e) {
      if (e.target.id === 'te-di-p') $('#te-di-po', el).textContent = e.target.value;
      var r = e.target.getAttribute('data-real'); if (r != null) $('#te-di-ro' + r, el).textContent = e.target.value;
    });
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-abrir')) {
        var g = $('#te-di-g', el).value.trim(); if (!g) { TE.toast('Escribe tu meta para esta sesión.'); $('#te-di-g', el).focus(); return; }
        D.e.push({ f: TE.hoyISO(), m: $('#te-di-m', el).value.trim(), g: g, t: $('#te-di-t', el).value, min: +$('#te-di-min', el).value, p: +$('#te-di-p', el).value, fin: false });
        guarda(); pinta(); TE.toast('Sesión empezada. Al terminar, complétala en «Después de estudiar».');
      } else if (b.hasAttribute('data-cerrar')) {
        var k = +b.getAttribute('data-cerrar'), x = D.e[k];
        x.r = +$('[data-real="' + k + '"]', el).value; x.c = $('[data-cum="' + k + '"]', el).value; x.dis = $('[data-dis="' + k + '"]', el).value.trim(); x.cam = $('[data-cam="' + k + '"]', el).value.trim(); x.fin = true;
        guarda(); TE.logro(id); pinta();
      } else if (b.hasAttribute('data-pdf')) {
        TE.pdf('Mi diario de estudio', function (d) {
          d.h1('Mi diario de estudio');
          d.tabla([['Fecha', 'Tema y meta', 'Técnica', 'Creía saber', 'Sabía', 'Meta', 'Distracciones', 'Cambiaré']].concat(D.e.filter(function (x) { return x.fin; }).map(function (x) { return [TE.fmt(x.f, true), (x.m ? x.m + ': ' : '') + x.g, x.t, String(x.p), String(x.r), x.c, x.dis || '', x.cam || '']; })), { cabecera: true, tam: 8 });
        }, 'mi-diario-de-estudio.pdf');
      }
    });
    pinta();
  };

  /* =========================================================
     MITOS DEL ESTUDIO: verdadero o falso
     ========================================================= */
  var MITOS = [
    [ ['Releer el tema muchas veces es la mejor forma de prepararlo.', false, 'Releer da sensación de dominio porque el texto te suena, pero rinde poco. Intentar recordar sin mirar funciona mucho mejor.'],
      ['Intentar recordar sin mirar los apuntes ayuda a fijar lo aprendido.', true, 'Es la práctica de recuperación, una de las técnicas con más respaldo científico.'],
      ['Subrayar casi todo el texto ayuda a estudiar mejor.', false, 'Si todo está subrayado, nada destaca. Subrayar poco y con criterio, y pasarlo a un esquema, sí ayuda.'],
      ['Hacer descansos cortos durante el estudio ayuda a mantener la atención.', true, 'Las pausas breves reducen la fatiga y te ayudan a volver a la tarea.'],
      ['Darse un atracón de estudio el día antes es tan eficaz como repartirlo en varios días.', false, 'Puede servir para salir del paso, pero se olvida muy rápido. Repartir el estudio deja un recuerdo más duradero.'] ],
    [ ['Las preguntas de práctica solo sirven para evaluar, no para aprender.', false, 'Responder preguntas es, en sí mismo, una forma muy eficaz de aprender.'],
      ['Dormir bien la noche antes del examen ayuda a rendir mejor.', true, 'El sueño ayuda a consolidar lo aprendido y a mantener la atención.'],
      ['Puedes estudiar igual de bien mientras contestas mensajes.', false, 'Cambiar de tarea tiene un coste: tardas más y cometes más errores. Le pasa a todo el mundo.'],
      ['Equivocarse al practicar puede ayudar a aprender, si después corriges.', true, 'Detectar el error y corregirlo refuerza el aprendizaje.'],
      ['Si al releer un texto te resulta familiar, es que ya te lo sabes.', false, 'Reconocer no es recordar. Compruébalo intentando explicarlo sin mirar.'] ],
    [ ['Aprendemos mejor si estudiamos según nuestro estilo: visual, auditivo o kinestésico.', false, 'Es uno de los neuromitos más extendidos. No hay pruebas de que adaptar el estudio a un «estilo» mejore los resultados.'],
      ['Solo usamos el 10 % de nuestro cerebro.', false, 'Es falso: usamos todo el cerebro, aunque no todas las zonas a la vez.'],
      ['Mezclar distintos tipos de ejercicios en una sesión puede ayudar a aprender a elegir el procedimiento correcto.', true, 'Es la práctica intercalada: cuesta más, pero ayuda a distinguir cuándo usar cada procedimiento.'],
      ['Explicar con tus palabras lo que estudias ayuda a entenderlo.', true, 'Es la autoexplicación: te obliga a relacionar ideas y te muestra lo que aún no sabes.'],
      ['Cuantas más horas pasas delante de los apuntes, más aprendes, hagas lo que hagas.', false, 'Importa mucho cómo usas ese tiempo: una sesión corta con preguntas de práctica puede rendir más que una larga releyendo.'] ]
  ];
  TE.MITOS = MITOS;
  TE.tools.mitos = function (el, cfg, id) {
    var G = TE.dato('mitos') || { desbloq: 0 }, nv = Math.min(G.desbloq, 2), orden, i, r, ok, racha;
    function nuevo() { orden = TE.mezcla(MITOS[nv].map(function (x, k) { return k; })); i = 0; r = null; ok = 0; racha = 0; }
    nuevo();
    function pinta() {
      var L = MITOS[nv], h = TE.niveles(3, nv, G.desbloq) + '<div class="te-mito">';
      if (i >= L.length) {
        var pasa = ok >= 4;
        h += '<div class="te-fbox ' + (pasa ? 'bien' : 'mal') + '"><b>' + ok + ' de ' + L.length + ' aciertos.</b> ' + (pasa ? (nv < 2 ? '¡Nivel superado! El siguiente es más difícil.' : '¡Eres experto en mitos del estudio!') : 'Necesitas 4 aciertos para pasar. Lee de nuevo las explicaciones y vuelve a intentarlo.') + '</div><div class="te-row" style="justify-content:center"><button type="button" class="btn ghost" data-otra>' + ic('refresh', 18) + 'Repetir</button>' + (pasa && nv < 2 ? '<button type="button" class="btn" data-sig>Siguiente nivel' + ic('arrow', 18) + '</button>' : '') + '</div>';
      } else {
        var M = L[orden[i]];
        h += '<div class="te-hud" style="justify-content:center"><span>' + (i + 1) + ' de ' + L.length + '</span><span>' + ic('check', 16) + ok + ' aciertos</span><span>' + ic('star', 16) + 'Racha: ' + racha + '</span></div><div class="te-mito-c">«' + esc(M[0]) + '»</div>';
        if (r === null) h += '<div class="te-mito-b"><button type="button" class="btn v" data-r="1">' + ic('check', 20) + 'Verdadero</button><button type="button" class="btn f" data-r="0">' + ic('x', 20) + 'Falso</button></div>';
        else h += '<div class="te-fbox ' + (r === M[1] ? 'bien' : 'mal') + '"><b>' + (r === M[1] ? '¡Correcto! ' : 'No. ') + 'Es ' + (M[1] ? 'verdadero' : 'falso') + '.</b> ' + esc(M[2]) + '</div><div class="te-row" style="justify-content:center"><button type="button" class="btn" data-next>' + (i < L.length - 1 ? 'Siguiente' : 'Ver resultado') + ic('arrow', 18) + '</button></div>';
      }
      el.innerHTML = h + '</div>';
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-nivel')) { nv = +b.getAttribute('data-nivel'); nuevo(); pinta(); }
      else if (b.hasAttribute('data-r') && r === null) { r = b.getAttribute('data-r') === '1'; if (r === MITOS[nv][orden[i]][1]) { ok++; racha++; } else racha = 0; pinta(); $('[data-next]', el).focus(); }
      else if (b.hasAttribute('data-next')) {
        i++; r = null;
        if (i >= MITOS[nv].length && ok >= 4) { TE.logro(id); if (G.desbloq < nv + 1) { G.desbloq = Math.min(2, nv + 1); TE.dato('mitos', G); } }
        pinta(); var f = $('[data-r], [data-sig], [data-otra]', el); if (f) f.focus();
      }
      else if (b.hasAttribute('data-otra')) { nuevo(); pinta(); }
      else if (b.hasAttribute('data-sig')) { nv++; nuevo(); pinta(); }
    });
    pinta();
  };

  /* =========================================================
     SITUACIONES DE LA VIDA REAL
     ========================================================= */
  var SITS = [
    { d: 'Lunes', s: 'Te dan la fecha del examen de FOL: dentro de diez días.', o: [['Lo apunto y hoy mismo reparto los temas en el calendario', 2, 'Con diez días puedes repartir el estudio y repasar varias veces.'], ['Ya me pondré el fin de semana antes', 0, 'Te quedarán pocos días y tendrás que concentrarlo todo.'], ['Empiezo hoy a estudiarlo todo, cinco horas seguidas', 1, 'Buena intención, pero mejor bloques cortos repartidos en varios días.']] },
    { d: 'Martes', s: 'Llevas veinte minutos estudiando y te llega un mensaje del grupo de clase.', o: [['Lo miro y contesto: solo es un momento', 0, 'Volver a concentrarte después te costará varios minutos.'], ['Termino el bloque y lo miro en el descanso', 2, 'El descanso es el momento de mirar el móvil.'], ['Apago el móvil para siempre', 1, 'No hace falta tanto: basta con silenciarlo durante los bloques.']] },
    { d: 'Miércoles', s: 'Has leído el tema dos veces y te suena todo.', o: [['Doy el tema por sabido', 0, 'Que te suene no significa que lo recuerdes.'], ['Cierro los apuntes e intento explicarlo', 2, 'Así compruebas qué sabes de verdad.'], ['Lo leo una tercera vez', 1, 'Releer rinde poco: mejor ponerte a prueba.']] },
    { d: 'Jueves', s: 'En las preguntas de práctica fallas tres de diez.', o: [['Me agobio y lo dejo', 0, 'Fallar en la práctica es información útil, no un fracaso.'], ['Miro las respuestas correctas y sigo', 1, 'Mejor entender por qué fallaste.'], ['Analizo por qué fallé y repaso esos puntos', 2, 'Así conviertes cada error en aprendizaje.']] },
    { d: 'Domingo', s: 'Tus amigos quedan por la tarde y te quedan dos repasos.', o: [['No voy: estudio todo el día', 1, 'Descansar también forma parte del plan si lo organizas.'], ['Hago los repasos por la mañana y voy por la tarde', 2, 'Plan y descanso: equilibrio.'], ['Voy y dejo los repasos para la noche antes del examen', 0, 'Acumularás estudio y dormirás menos.']] },
    { d: 'Víspera', s: 'Son las once de la noche y aún te quedan cosas por repasar.', o: [['Me quedo hasta las tres de la madrugada', 0, 'Dormir poco empeora la atención y la memoria al día siguiente.'], ['Repaso quince minutos mis tarjetas y me voy a dormir', 2, 'Un repaso ligero y dormir bien es lo mejor.'], ['Leo deprisa todo el tema', 1, 'Mejor un repaso breve de lo clave y descansar.']] }
  ];
  TE.tools.situaciones = function (el, cfg, id) {
    var i = 0, pts = 0, r = null, orden = SITS.map(function (s) { return TE.mezcla([0, 1, 2]); });
    function pinta() {
      var max = SITS.length * 2, h = '<div class="te-hud"><span>' + ic('calendar', 16) + 'Día ' + Math.min(i + 1, SITS.length) + ' de ' + SITS.length + '</span><span style="min-width:200px">' + ic('bulb', 16) + 'Estudio eficaz <span class="te-bar" style="width:90px;display:inline-block;vertical-align:middle"><span style="width:' + Math.round(pts / max * 100) + '%"></span></span></span></div>';
      if (i >= SITS.length) {
        var p = Math.round(pts / max * 100);
        h += '<div class="te-fbox ' + (p >= 75 ? 'bien' : 'info') + '"><b>' + (p >= 90 ? '¡Semana de estudio ejemplar!' : p >= 75 ? '¡Muy buena semana!' : p >= 50 ? 'Vas por buen camino.' : 'Esta semana se puede mejorar.') + '</b> Has conseguido ' + pts + ' de ' + max + ' puntos de estudio eficaz.<p>Lo que funciona: planificar con tiempo, ponerte a prueba, aprender de los errores, descansar y dormir bien.</p><button type="button" class="btn sm ghost" data-otra>' + ic('refresh', 16) + 'Jugar otra vez</button></div>';
      } else {
        var S = SITS[i];
        h += '<div class="te-mito-c" style="text-align:left"><span class="te-k">' + S.d + '</span><br>' + esc(S.s) + '</div><p style="margin:12px 0 6px;font-weight:700">¿Qué haces?</p><div class="te-ops" style="flex-direction:column">' + orden[i].map(function (k) {
          var o = S.o[k], cls = r === null ? '' : (o[1] === 2 ? ' ok' : r === k ? ' ko' : '');
          return '<button type="button" class="te-op' + cls + '" data-o="' + k + '"' + (r !== null ? ' disabled' : '') + '>' + esc(o[0]) + '</button>';
        }).join('') + '</div>';
        if (r !== null) { var o = S.o[r]; h += '<p class="te-fb ' + (o[1] === 2 ? 'bien' : 'mal') + '" style="margin-top:10px"><b>' + (o[1] === 2 ? 'Buena decisión. ' : o[1] === 1 ? 'Regular. ' : 'Consecuencia: ') + '</b>' + esc(o[2]) + '</p><div class="te-acciones"><button type="button" class="btn" data-next>' + (i < SITS.length - 1 ? 'Siguiente día' : 'Ver cómo te ha ido') + ic('arrow', 18) + '</button></div>'; }
      }
      el.innerHTML = h;
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-o') && r === null) { r = +b.getAttribute('data-o'); pts += SITS[i].o[r][1]; pinta(); $('[data-next]', el).focus(); }
      else if (b.hasAttribute('data-next')) { i++; r = null; if (i >= SITS.length) TE.logro(id); pinta(); var f = $('[data-o], [data-otra]', el); if (f) f.focus(); }
      else if (b.hasAttribute('data-otra')) { i = 0; pts = 0; r = null; pinta(); }
    });
    pinta();
  };

  /* =========================================================
     JUEGO: ORDENA LOS PASOS
     ========================================================= */
  var PASOS = [
    { t: 'Práctica de recuperación', items: ['Estudiar un apartado corto', 'Cerrar los apuntes', 'Escribir lo que recuerdas', 'Comprobar y corregir'] },
    { t: 'Hacer un esquema', items: ['Leer el texto completo', 'Buscar la idea principal', 'Marcar las ideas secundarias', 'Ordenarlas por niveles con palabras clave', 'Repasarlo tapando y recordando'] },
    { t: 'Preparar un examen', items: ['Apuntar la fecha del examen', 'Repartir los temas en el calendario', 'Estudiar y esquematizar cada tema', 'Practicar con preguntas', 'Repasar los errores', 'Repaso ligero y dormir bien'] },
    { t: 'Una sesión de estudio eficaz', items: ['Decidir la meta de la sesión', 'Preparar el espacio y apartar el móvil', 'Poner el temporizador', 'Trabajar en la tarea más exigente', 'Hacer un descanso corto', 'Recordar sin mirar lo estudiado', 'Revisar qué ha funcionado'] }
  ];
  TE.tools.pasos = function (el, cfg, id) {
    var G = TE.dato('pasos') || { desbloq: 0 }, nv = Math.min(G.desbloq, PASOS.length - 1);
    function pinta() {
      el.innerHTML = TE.niveles(PASOS.length, nv, G.desbloq) + '<h4 style="font-size:19px;margin-bottom:6px">Nivel ' + (nv + 1) + ': ' + esc(PASOS[nv].t) + ' (' + PASOS[nv].items.length + ' pasos)</h4><div id="te-ps"></div>';
      TE.ordenar($('#te-ps', el), { items: PASOS[nv].items, instr: 'Usa las flechas para poner los pasos en orden y pulsa «Comprobar».', fb: nv < PASOS.length - 1 ? '¡Nivel superado! Ya puedes jugar el siguiente.' : '¡Has completado todos los niveles!' }, function (bien) {
        if (bien) { TE.logro(id); if (G.desbloq < nv + 1) { G.desbloq = Math.min(PASOS.length - 1, nv + 1); TE.dato('pasos', G); } var n = $('.te-niv', el); if (n) n.outerHTML = TE.niveles(PASOS.length, nv, G.desbloq); }
      });
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('[data-nivel]'); if (b && el.contains(b) && !b.disabled) { nv = +b.getAttribute('data-nivel'); pinta(); } });
    pinta();
  };
})();
