/* Campus FOL FP · TÉCNICAS DE ESTUDIO · Bloque 5 (Concentración y atención) */
(function () {
  'use strict';
  var TE = window.TE, esc = TE.esc, ic = TE.ic, $ = TE.$, $$ = TE.$$;

  /* aviso sonoro suave, generado en el navegador (sin archivos de audio) */
  var AC = null;
  TE.pitido = function (n) {
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      for (var k = 0; k < (n || 2); k++) {
        var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + k * 0.32;
        o.type = 'sine'; o.frequency.value = k % 2 ? 660 : 880; o.connect(g); g.connect(AC.destination);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
        o.start(t); o.stop(t + 0.3);
      }
    } catch (e) { /* sin audio */ }
  };

  /* =========================================================
     TEMPORIZADOR POR BLOQUES
     ========================================================= */
  TE.tools.temporizador = function (el, cfg, id) {
    var C = TE.dato('temporizador') || { est: 25, des: 5, ron: 4, son: true, meta: '' };
    var fase = 'estudio', ronda = 1, resto = C.est * 60, fin = null, timer = null, R = 90, L = 2 * Math.PI * R;
    function guarda() { TE.dato('temporizador', C); }
    function mmss(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
    function total() { return (fase === 'estudio' ? C.est : C.des) * 60; }
    function pinta() {
      var corre = !!fin, hecho = fase === 'fin';
      el.innerHTML = '<div class="te-timer"><div class="te-anillo' + (fase === 'descanso' ? ' descanso' : '') + '"><svg viewBox="0 0 200 200" aria-hidden="true"><circle class="fondo" cx="100" cy="100" r="' + R + '" fill="none" stroke-width="14"/><circle class="arco" cx="100" cy="100" r="' + R + '" fill="none" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + L.toFixed(1) + '" stroke-dashoffset="0"/></svg>' +
        '<div class="tx"><span id="te-tm-f">' + (hecho ? '¡Terminado!' : fase === 'estudio' ? 'Estudio' : 'Descanso') + '</span><b id="te-tm-t" role="timer" aria-live="off">' + (hecho ? '✓' : mmss(resto)) + '</b><div class="te-rondas" aria-label="Bloque ' + Math.min(ronda, C.ron) + ' de ' + C.ron + '">' + Array.apply(null, Array(C.ron)).map(function (x, k) { return '<i class="' + (k < ronda - (fase === 'estudio' && !hecho ? 1 : 0) || hecho ? 'on' : '') + '"></i>'; }).join('') + '</div></div></div>' +
        '<div style="flex:1 1 280px;display:flex;flex-direction:column;gap:10px"><label>Meta de este bloque<input type="text" id="te-tm-m" maxlength="100" value="' + esc(C.meta) + '" placeholder="Ej.: hacer el esquema del apartado 2"></label>' +
        '<div class="te-3c"><label>Estudio<select data-c="est"' + (corre ? ' disabled' : '') + '>' + [15, 20, 25, 30, 40, 45, 50].map(function (v) { return '<option value="' + v + '"' + (C.est === v ? ' selected' : '') + '>' + v + ' min</option>'; }).join('') + '</select></label>' +
        '<label>Descanso<select data-c="des"' + (corre ? ' disabled' : '') + '>' + [3, 5, 10, 15].map(function (v) { return '<option value="' + v + '"' + (C.des === v ? ' selected' : '') + '>' + v + ' min</option>'; }).join('') + '</select></label>' +
        '<label>Bloques<select data-c="ron"' + (corre ? ' disabled' : '') + '>' + [2, 3, 4, 5, 6].map(function (v) { return '<option value="' + v + '"' + (C.ron === v ? ' selected' : '') + '>' + v + '</option>'; }).join('') + '</select></label></div>' +
        '<label style="flex-direction:row;align-items:center;gap:8px;font-weight:600"><input type="checkbox" data-c="son"' + (C.son ? ' checked' : '') + ' style="width:20px;height:20px;min-height:0">Aviso sonoro al cambiar de fase</label>' +
        '<div class="te-row">' + (hecho ? '<button type="button" class="btn" data-reset>' + ic('refresh', 18) + 'Empezar de nuevo</button>' : (corre ? '<button type="button" class="btn" data-pausa>' + ic('pause', 18) + 'Pausar</button>' : '<button type="button" class="btn" data-play>' + ic('play', 18) + (resto < total() ? 'Seguir' : 'Empezar') + '</button>') + '<button type="button" class="btn ghost" data-salta>Saltar fase</button><button type="button" class="btn ghost" data-reset>' + ic('refresh', 18) + 'Reiniciar</button>') + '</div>' +
        '<p class="small muted" id="te-tm-tip">' + (fase === 'descanso' ? 'Descansa de verdad: levántate, bebe agua, mira lejos. Mejor sin pantallas.' : hecho ? 'Buen trabajo. Tras varios bloques, haz un descanso más largo.' : 'Durante el bloque, solo una tarea. Si te viene algo a la cabeza, apúntalo y sigue.') + '</p>' +
        '<p class="small muted" aria-live="polite" id="te-tm-aviso"></p></div></div>';
      arco();
    }
    function arco() { var a = $('.arco', el); if (a) a.setAttribute('stroke-dashoffset', (L * (1 - resto / total())).toFixed(1)); }
    function tic() {
      if (!document.body.contains(el)) { clearInterval(timer); return; }
      resto = (fin - Date.now()) / 1000;
      var t = $('#te-tm-t', el); if (t) t.textContent = mmss(resto); arco();
      if (resto <= 0) cambia(true);
    }
    function cambia(auto) {
      if (fase === 'estudio') {
        if (auto) { TE.logro(id); TE.dato('bloques-hechos', (TE.dato('bloques-hechos') || 0) + 1); }   // solo cuenta un bloque completo, no uno saltado
        if (ronda >= C.ron) { fase = 'fin'; parar(); if (C.son && auto) TE.pitido(3); pinta(); anuncia('Has terminado todos los bloques.'); return; }
        fase = 'descanso'; resto = C.des * 60; anuncia('Bloque ' + ronda + ' terminado. Toca descansar.');
      } else { fase = 'estudio'; ronda++; resto = C.est * 60; anuncia('Descanso terminado. Empieza el bloque ' + ronda + '.'); }
      if (C.son && auto) TE.pitido(2);
      if (fin) fin = Date.now() + resto * 1000;
      pinta();
    }
    function anuncia(t) { setTimeout(function () { var a = $('#te-tm-aviso', el); if (a) a.textContent = t; }, 50); }
    function parar() { clearInterval(timer); timer = null; fin = null; }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-play')) { if (C.son) TE.pitido(0); fin = Date.now() + resto * 1000; clearInterval(timer); timer = setInterval(tic, 250); pinta(); $('[data-pausa]', el).focus(); }
      else if (b.hasAttribute('data-pausa')) { resto = (fin - Date.now()) / 1000; parar(); pinta(); $('[data-play]', el).focus(); }
      else if (b.hasAttribute('data-salta')) { cambia(false); }
      else if (b.hasAttribute('data-reset')) { parar(); fase = 'estudio'; ronda = 1; resto = C.est * 60; pinta(); }
    });
    el.addEventListener('change', function (e) {
      var c = e.target.getAttribute('data-c'); if (!c) return;
      C[c] = c === 'son' ? e.target.checked : +e.target.value; guarda();
      if (!fin && c !== 'son') { fase = 'estudio'; ronda = 1; resto = C.est * 60; pinta(); }
    });
    el.addEventListener('input', function (e) { if (e.target.id === 'te-tm-m') { C.meta = e.target.value; guarda(); } });
    pinta();
  };

  /* =========================================================
     CAZA DISTRACCIONES (escena isométrica)
     ========================================================= */
  var DIS = {
    movil: { t: 'El móvil con notificaciones', x: 'Las notificaciones están diseñadas para llamar tu atención. Cada aviso te saca de la tarea y cuesta varios minutos volver a concentrarse. No es falta de fuerza de voluntad: le pasa a todo el mundo.', ops: ['Silenciarlo y dejarlo fuera de la vista durante el bloque', 'Ponerlo bocabajo con el sonido activado', 'Contestar rápido para quitárselo de encima'], fb: ['Fuera de la vista y en silencio: lo miras en el descanso.', 'Sigue sonando y vibrando: te interrumpirá igual.', 'Cada respuesta abre otra conversación.'] },
    tele: { t: 'La tele encendida', x: 'Las imágenes y las voces compiten con lo que lees por tu atención, aunque creas que no la miras.', ops: ['Apagarla mientras estudias', 'Bajar un poco el volumen', 'Ponerla de espaldas'], fb: ['Sin estímulos que compitan, te concentras mejor.', 'Las imágenes y voces siguen distrayendo.', 'Seguirás oyéndola.'] },
    portatil: { t: 'Muchas pestañas y redes abiertas', x: 'Saltar de una pestaña a otra parece rápido, pero cambiar de tarea tiene un coste: tardas más y cometes más errores.', ops: ['Cerrar todo lo que no necesitas para esta tarea', 'Dejar las redes abiertas por si acaso', 'Abrir otra pestaña para organizarte'], fb: ['Una tarea, una ventana.', 'Cualquier aviso te sacará de la tarea.', 'Más pestañas, más tentaciones.'] },
    papeles: { t: 'La mesa llena de cosas', x: 'Buscar el material entre papeles y objetos que no necesitas interrumpe y cansa.', ops: ['Dejar en la mesa solo lo que necesitas para esta sesión', 'Apartarlo todo a un lado de la mesa', 'Estudiar en la cama'], fb: ['Mesa despejada, cabeza despejada.', 'Sigue a la vista y en medio.', 'La cama invita a descansar, no a estudiar.'] },
    ventana: { t: 'Poca luz', x: 'Con la persiana bajada y sin lámpara, la vista se cansa antes y aparece el sueño.', ops: ['Subir la persiana o encender una buena lámpara', 'Acercar mucho la cara al libro', 'Estudiar solo con la luz de la pantalla'], fb: ['Buena luz, menos cansancio.', 'Forzarás la vista y la postura.', 'La pantalla sola no ilumina bien la mesa.'] },
    reloj: { t: 'Dos horas sin descansar', x: 'La atención no se mantiene igual durante horas. Sin descansos, rindes menos aunque sigas sentado.', ops: ['Trabajar en bloques con descansos cortos', 'Aguantar hasta terminar todo', 'Descansar una hora entera cada 15 minutos'], fb: ['Bloques y pausas cortas: más atención.', 'Acabarás rindiendo menos.', 'Demasiado descanso rompe el ritmo.'] }
  };
  var AYUDA = {
    botella: 'El agua a mano ayuda: no tienes que levantarte y estar hidratado ayuda a mantener la atención.',
    corcho: 'Tener a la vista la meta de la sesión te ayuda a saber qué hacer y a volver a la tarea.',
    calendario: 'El calendario con las fechas importantes ayuda a planificar. No es una distracción.',
    planta: 'Una planta no te distrae. Un espacio agradable puede hacer que te apetezca más estudiar.',
    estanteria: 'Los libros ordenados en la estantería no te distraen: están en su sitio.',
    mochila: 'La mochila en el suelo no molesta. Incluso es un buen sitio para dejar el móvil en silencio.'
  };
  TE.tools.cazad = function (el, cfg, id) {
    var est, panel, inicio = true;
    function reinicia() { est = { hallados: {}, elegidas: {}, fallos: 0, pistas: 0 }; panel = null; }
    reinicia();
    function escena() {
      var hot = {}, hechos = {}, marcas = {};
      Object.keys(DIS).forEach(function (k) { hot[k] = 'Revisar: ' + ({ movil: 'el móvil', tele: 'la tele', portatil: 'el portátil', papeles: 'la mesa', ventana: 'la ventana', reloj: 'el reloj' })[k]; if (est.hallados[k]) { hechos[k] = true; marcas[k] = '✓'; } });
      Object.keys(AYUDA).forEach(function (k) { hot[k] = 'Revisar: ' + ({ botella: 'la botella de agua', corcho: 'el corcho de la pared', calendario: 'el calendario', planta: 'la planta', estanteria: 'la estantería', mochila: 'la mochila' })[k]; });
      var ok = function (k) { return est.elegidas[k] === 0; };   // con la solución buena, la habitación cambia
      return TE.iso.habitacion({ hot: hot, hechos: hechos, marcas: marcas, movil: ok('movil') ? 'mochila' : 'aviso', tele: ok('tele') ? 'apagada' : 'encendida', portatil: ok('portatil') ? 'estudio' : 'pestanas', mesa: ok('papeles') ? 'ordenada' : 'desordenada', persiana: ok('ventana') ? 'arriba' : 'abajo', lampara: ok('ventana'), reloj: ok('reloj') ? undefined : 'tarde', agua: true, plan: true, alt: 'Habitación de Leo. Busca las distracciones.' });
    }
    function pinta() {
      var n = Object.keys(est.hallados).length, todo = n === 6 && Object.keys(est.elegidas).length === 6;
      var h = '<div class="te-juego"><div class="te-hud2"><div class="te-mision"><b>Misión: caza distracciones</b>Leo lleva una hora con el examen de Seguridad Vial y no avanza. Encuentra las 6 cosas que le roban la atención.</div><div class="te-ind"><span>' + ic('eye', 16) + n + '/6</span><span>' + ic('x', 16) + 'Fallos: ' + est.fallos + '</span><button type="button" data-pista>' + ic('bulb', 16) + 'Pista</button></div></div>' +
        '<div class="te-escena">' + escena() + '</div>';
      if (inicio) h += '<div class="te-intro"><div><h3>Caza distracciones</h3><p>Toca los objetos de la habitación que pueden distraer a Leo. Cuidado: algunos objetos ayudan a concentrarse. Para cada distracción, elige la mejor solución.</p><p class="small">También puedes usar la lista de objetos que hay debajo de la escena.</p><button type="button" class="btn" data-empezar>' + ic('play', 18) + 'Empezar</button></div></div>';
      if (panel) h += '<div class="te-panel" role="dialog" aria-modal="false" aria-labelledby="te-pan-h"><button type="button" class="te-ib cerrar" data-cerrar aria-label="Cerrar">' + ic('x', 18) + '</button>' + panel + '</div>';
      h += '<div class="te-juego-pie"><span>' + (todo ? '¡Lo has conseguido!' : 'Pista: mira la mesa, las paredes y el mueble de la tele.') + '</span><button type="button" class="btn sm ghost" data-reini>' + ic('refresh', 16) + 'Reiniciar</button></div></div>';
      h += '<details style="margin-top:10px"' + (window.matchMedia && matchMedia('(max-width: 700px)').matches ? ' open' : '') + '><summary style="cursor:pointer;font-weight:700">Lista de objetos de la habitación (alternativa a la escena)</summary><div class="te-row" style="margin-top:8px">' + Object.keys(DIS).concat(Object.keys(AYUDA)).sort().map(function (k) { return '<button type="button" class="te-chipbtn" data-hot="' + k + '">' + ({ movil: 'Móvil', tele: 'Tele', portatil: 'Portátil', papeles: 'Mesa', ventana: 'Ventana', reloj: 'Reloj', botella: 'Botella de agua', corcho: 'Corcho', calendario: 'Calendario', planta: 'Planta', estanteria: 'Estantería', mochila: 'Mochila' })[k] + (est.hallados[k] ? ' ✓' : '') + '</button>'; }).join('') + '</div></details>';
      if (todo) h += resumen();
      el.innerHTML = h;
    }
    function resumen() {
      var bien = Object.keys(est.elegidas).filter(function (k) { return est.elegidas[k] === 0; }).length;
      return '<div class="te-fbox ' + (bien >= 5 ? 'bien' : 'info') + '" style="margin-top:14px"><b>Has encontrado las 6 distracciones y elegido ' + bien + ' soluciones de 6.</b> Fallos: ' + est.fallos + ' · Pistas: ' + est.pistas + '.<p>Recuerda: no se trata de tener más fuerza de voluntad, sino de preparar el entorno para que concentrarse cueste menos.</p><div class="te-row"><button type="button" class="btn sm" data-pdf>' + ic('download', 16) + 'Descargar mi plan anti-distracciones</button><a class="btn sm ghost" href="#/tecnicas/b/5/espacio">Diseña tu espacio' + ic('arrow', 16) + '</a></div></div>';
    }
    function abre(k) {
      if (inicio) return;
      if (DIS[k]) {
        var D = DIS[k], nuevo = !est.hallados[k]; est.hallados[k] = 1;
        var r = est.elegidas[k];
        panel = '<h3 id="te-pan-h">' + ic('eye', 20) + esc(D.t) + '</h3>' + (r == null ? '<p class="te-fb bien" style="margin:0">' + (nuevo ? '¡Distracción encontrada!' : 'Ya la habías encontrado.') + '</p>' : '') + '<p>' + esc(D.x) + '</p><p><b>¿Qué solución propones?</b></p><div class="te-ops" style="flex-direction:column">' +
          D.ops.map(function (o, j) { var cls = r == null ? '' : j === 0 ? ' ok' : r === j ? ' ko' : ''; return '<button type="button" class="te-op' + cls + '" data-sol="' + k + ':' + j + '"' + (r != null ? ' disabled' : '') + '>' + esc(o) + '</button>'; }).join('') + '</div>' +
          (r != null ? '<p class="te-fb ' + (r === 0 ? 'bien' : 'mal') + '">' + esc(D.fb[r]) + (r ? ' Mejor: ' + esc(D.ops[0].toLowerCase()) + '.' : '') + '</p><button type="button" class="btn" data-cerrar>Seguir buscando' + ic('arrow', 18) + '</button>' : '');
      } else if (AYUDA[k]) {
        est.fallos++;
        panel = '<h3 id="te-pan-h">' + ic('check', 20) + 'Esto ayuda</h3><p>' + esc(AYUDA[k]) + '</p><button type="button" class="btn" data-cerrar>Seguir buscando' + ic('arrow', 18) + '</button>';
      } else return;
      pinta(); var p = $('.te-panel button:not(.cerrar):not([disabled])', el) || $('.te-panel .cerrar', el); if (p) p.focus();
    }
    TE.iso.activar(el, function (k) { abre(k); });
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-hot') && !b.closest('svg')) { abre(b.getAttribute('data-hot')); }
      else if (b.hasAttribute('data-empezar')) { inicio = false; pinta(); var g = $('.iso-hot', el); if (g) g.focus(); }
      else if (b.hasAttribute('data-cerrar')) { panel = null; pinta(); if (Object.keys(est.elegidas).length === 6) { TE.logro(id); var f = $('.te-fbox', el); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } }
      else if (b.hasAttribute('data-sol')) { var p = b.getAttribute('data-sol').split(':'); est.elegidas[p[0]] = +p[1]; abre(p[0]); }
      else if (b.hasAttribute('data-pista')) { var falta = Object.keys(DIS).filter(function (k) { return !est.hallados[k]; }); if (!falta.length) { TE.toast('Ya las has encontrado todas.'); return; } est.pistas++; TE.toast('Pista: revisa ' + ({ movil: 'lo que hay encima de la mesa, a la derecha', tele: 'el mueble de la pared izquierda', portatil: 'la pantalla del portátil', papeles: 'el lado izquierdo de la mesa', ventana: 'la ventana: ¿hay buena luz?', reloj: 'el reloj de la pared: ¿cuánto tiempo lleva?' })[falta[0]] + '.'); pinta(); }
      else if (b.hasAttribute('data-reini')) { reinicia(); inicio = true; pinta(); }
      else if (b.hasAttribute('data-pdf')) {
        TE.pdf('Mi plan anti-distracciones', function (d) {
          d.h1('Mi plan anti-distracciones');
          d.p('Preparar el entorno antes de empezar hace que concentrarse cueste menos.');
          d.tabla([['Distracción', 'Mi solución']].concat(Object.keys(DIS).map(function (k) { return [DIS[k].t, DIS[k].ops[0]]; })), { cabecera: true });
          d.h3('Antes de cada sesión'); d.lista(['Meta clara de la sesión', 'Móvil en silencio y fuera de la vista', 'Solo el material necesario', 'Agua a mano y buena luz', 'Temporizador con bloques y descansos']);
        }, 'mi-plan-anti-distracciones.pdf');
      }
    });
    pinta();
  };

  /* =========================================================
     DISEÑA TU ESPACIO DE ESTUDIO (escena isométrica que cambia)
     ========================================================= */
  var OPS = [
    { k: 'luz', t: 'Luz', o: [['natural', 'Luz natural y lámpara', 2], ['lampara', 'Solo la lámpara', 1], ['poca', 'Persiana bajada y sin lámpara', 0]], tip: 'Una buena luz cansa menos la vista.' },
    { k: 'movil', t: 'Móvil', o: [['fuera', 'En otra habitación', 2], ['mochila', 'En silencio, en la mochila', 2], ['mesa', 'En silencio, en la mesa', 1], ['aviso', 'En la mesa, con avisos', 0]], tip: 'Fuera de la vista y en silencio: lo miras en el descanso.' },
    { k: 'mesa', t: 'Mesa', o: [['ordenada', 'Solo lo que necesito', 2], ['desordenada', 'Con muchas cosas encima', 0]], tip: 'Menos objetos, menos interrupciones.' },
    { k: 'tele', t: 'Tele', o: [['apagada', 'Apagada', 2], ['encendida', 'Encendida de fondo', 0]], tip: 'Voces e imágenes compiten con lo que lees.' },
    { k: 'portatil', t: 'Ordenador', o: [['estudio', 'Solo lo que necesito para la tarea', 2], ['pestanas', 'Redes y muchas pestañas abiertas', 0], ['apagado', 'Apagado (estudio en papel)', 2]], tip: 'Una tarea, una ventana.' },
    { k: 'agua', t: 'Agua', o: [['si', 'Botella a mano', 1], ['no', 'Sin agua', 0]], tip: 'Tenerla a mano evita levantarte.' },
    { k: 'plan', t: 'Meta visible', o: [['si', 'La meta de la sesión a la vista', 1], ['no', 'Sin meta escrita', 0]], tip: 'Saber qué toca te ayuda a volver a la tarea.' }
  ];
  TE.tools.espacio = function (el, cfg, id) {
    var S = TE.dato('espacio') || { luz: 'poca', movil: 'aviso', mesa: 'desordenada', tele: 'encendida', portatil: 'pestanas', agua: 'no', plan: 'no' };
    function puntos() { var p = 0, m = 0; OPS.forEach(function (g) { var mx = 0; g.o.forEach(function (o) { mx = Math.max(mx, o[2]); if (o[0] === S[g.k]) p += o[2]; }); m += mx; }); return [p, m]; }
    function escena() {
      return TE.iso.habitacion({ lampara: S.luz !== 'poca', persiana: S.luz === 'natural' ? 'arriba' : 'abajo', movil: S.movil, mesa: S.mesa, tele: S.tele, portatil: S.portatil, agua: S.agua === 'si', plan: S.plan === 'si', alt: 'Tu espacio de estudio según las opciones elegidas' });
    }
    function medidor() {
      var p = puntos(), pc = Math.round(p[0] / p[1] * 100), txt = pc >= 85 ? 'Tu espacio te ayuda mucho a concentrarte.' : pc >= 55 ? 'Vas bien: cambia alguna cosa más.' : 'Tu espacio te lo pone difícil: prueba otras opciones.';
      return '<div class="te-medidor"><span>Concentración</span><div class="te-bar" style="--bc:' + (pc >= 85 ? 'var(--ok)' : pc >= 55 ? '#C79A1A' : 'var(--ko)') + '"><span style="width:' + pc + '%"></span></div><span>' + pc + ' %</span></div><p class="small" aria-live="polite">' + txt + '</p>';
    }
    function pinta() {
      el.innerHTML = '<div class="te-esp"><div class="te-esp-escena">' + escena() + '<div style="padding:8px 10px" id="te-esp-med">' + medidor() + '</div></div><div class="te-esp-ops">' + OPS.map(function (g) {
        var mejor = Math.max.apply(null, g.o.map(function (o) { return o[2]; })), act = g.o.filter(function (o) { return o[0] === S[g.k]; })[0];
        return '<fieldset class="te-esp-op" style="margin:0"><legend><b>' + g.t + '</b></legend><div class="te-ops">' + g.o.map(function (o) { return '<button type="button" class="te-op' + (S[g.k] === o[0] ? ' sel' : '') + '" data-g="' + g.k + '" data-v="' + o[0] + '" aria-pressed="' + (S[g.k] === o[0]) + '" style="min-height:40px;padding:6px 12px;font-size:14px">' + o[1] + '</button>'; }).join('') + '</div>' + (act && act[2] < mejor ? '<span class="small" style="color:var(--ko-ink)">' + g.tip + '</span>' : '<span class="small" style="color:var(--ok-ink)">✔ Bien elegido.</span>') + '</fieldset>';
      }).join('') + '<div class="te-acciones"><button type="button" class="btn" data-pdf>' + ic('download', 18) + 'Descargar mi lista para preparar el espacio</button></div></div></div>';
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-g')) {
        S[b.getAttribute('data-g')] = b.getAttribute('data-v'); TE.dato('espacio', S); pinta();
        var f = $('[data-g="' + b.getAttribute('data-g') + '"][data-v="' + b.getAttribute('data-v') + '"]', el); if (f) f.focus();
        var p = puntos(); if (p[0] / p[1] >= 0.85) TE.logro(id);
      } else if (b.hasAttribute('data-pdf')) {
        TE.pdf('Mi espacio de estudio', function (d) {
          var p = puntos();
          d.h1('Mi espacio de estudio'); d.p('Concentración estimada de mi espacio: ' + Math.round(p[0] / p[1] * 100) + ' %.');
          d.tabla([['Aspecto', 'Mi elección', 'Consejo']].concat(OPS.map(function (g) { var o = g.o.filter(function (x) { return x[0] === S[g.k]; })[0]; return [g.t, o ? o[1] : '', g.tip]; })), { cabecera: true });
          d.h3('Lista para antes de empezar'); ['Buena luz', 'Móvil en silencio y fuera de la vista', 'Solo el material necesario', 'Tele apagada y solo las ventanas necesarias', 'Agua a mano', 'Meta de la sesión escrita'].forEach(function (x) { d.item('[ ] ' + x, { vineta: '' }); });
        }, 'mi-espacio-de-estudio.pdf');
      }
    });
    pinta();
  };

  /* =========================================================
     AUTOEVALUACIÓN DE HÁBITOS DE CONCENTRACIÓN
     ========================================================= */
  var HAB = [
    ['Antes de empezar, decido qué voy a hacer en la sesión.', 'Escribe una meta concreta antes de empezar: «hacer el esquema del apartado 2».', [1, 'divide']],
    ['Dejo el móvil en silencio y fuera de mi vista.', 'Prueba a dejar el móvil en otra habitación durante un bloque y fíjate en la diferencia.', [5, 'espacio']],
    ['Estudio en un sitio con buena luz y sin ruido fuerte.', 'Busca el sitio con mejor luz de casa o prueba la biblioteca.', [5, 'espacio']],
    ['Tengo a mano todo el material antes de empezar.', 'Prepara el material antes del primer bloque: así no te levantas.', [5, 'espacio']],
    ['Hago descansos cortos cada cierto tiempo.', 'Usa el temporizador por bloques con descansos de 5 minutos.', [5, 'temporizador']],
    ['Cuando me distraigo, vuelvo a la tarea sin agobiarme.', 'Distraerse es normal. Apunta lo que te ha venido a la cabeza y vuelve a la tarea.', [5, 'temporizador']],
    ['Trabajo en una sola tarea cada vez.', 'Cierra lo que no necesitas: una tarea, una ventana.', [5, 'cazad']],
    ['Duermo lo suficiente la mayoría de los días.', 'Dormir bien ayuda a la memoria y a la atención. Intenta mantener un horario regular.', [7, 'mitos']],
    ['Empiezo por lo que más concentración me exige.', 'Coloca lo difícil al principio de la sesión, cuando estás más fresco.', [1, 'prioriza']],
    ['Al terminar, reviso qué me ha distraído y qué puedo cambiar.', 'Dedica un minuto al final a pensar qué te ha distraído hoy.', [6, 'diario']]
  ];
  var ESC = ['Nunca', 'A veces', 'A menudo', 'Siempre'];
  TE.tools.habitos = function (el, cfg, id) {
    var R = TE.dato('habitos') || {}, ver = false;
    function nombreTec(t) { var b = TE.bloque(t[0]), x = b && b.tecnicas.filter(function (y) { return y.id === t[1]; })[0]; return x ? x.t : ''; }
    function pinta() {
      var n = Object.keys(R).length, h = '<div class="te-likert">' + HAB.map(function (q, i) {
        return '<div class="te-lk"><p>' + (i + 1) + '. ' + esc(q[0]) + '</p><div class="te-lk-ops" role="group" aria-label="' + esc(q[0]) + '">' + ESC.map(function (e, v) { return '<button type="button" data-q="' + i + '" data-v="' + v + '" aria-pressed="' + (R[i] === v) + '">' + e + '</button>'; }).join('') + '</div></div>';
      }).join('') + '</div><div class="te-acciones"><button type="button" class="btn" data-ver' + (n < HAB.length ? ' disabled' : '') + '>' + ic('check', 18) + 'Ver mi resumen</button><span class="small muted">' + n + ' de ' + HAB.length + ' respondidas</span></div>';
      if (ver && n === HAB.length) {
        var fuertes = HAB.filter(function (q, i) { return R[i] >= 2; }), mejora = HAB.map(function (q, i) { return { q: q, v: R[i] }; }).filter(function (x) { return x.v <= 1; }).sort(function (a, b) { return a.v - b.v; });
        h += '<div class="te-sec" style="padding-top:16px"><h4 style="font-size:19px">Tu resumen</h4><p class="small muted">No es cuestión de fuerza de voluntad: estos cambios hacen que concentrarte cueste menos.</p>' +
          '<div class="te-reco fuerte"><h4>' + ic('star', 18) + ' Tus puntos fuertes (' + fuertes.length + ')</h4>' + (fuertes.length ? '<ul style="margin:0;padding-left:20px">' + fuertes.map(function (q) { return '<li>' + esc(q[0]) + '</li>'; }).join('') + '</ul>' : '<p>Todavía no destacas en ninguno, ¡y eso significa que tienes mucho margen para mejorar con cambios pequeños!</p>') + '</div>' +
          (mejora.length ? '<div class="te-recos">' + mejora.slice(0, 3).map(function (x) { return '<div class="te-reco"><h4>Prueba esta semana</h4><p>' + esc(x.q[1]) + '</p><a href="#/tecnicas/b/' + x.q[2][0] + '/' + x.q[2][1] + '">' + esc(nombreTec(x.q[2])) + ' →</a></div>'; }).join('') + '</div><p class="small muted">Elige solo uno o dos cambios. Cuando se conviertan en hábito, añade otro.</p>' : '<div class="te-fbox bien">¡Tienes muy buenos hábitos de concentración!</div>') +
          '<div class="te-acciones"><button type="button" class="btn ghost" data-pdf>' + ic('download', 18) + 'Descargar mi resumen</button></div></div>';
      }
      el.innerHTML = h;
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-q')) { var q = +b.getAttribute('data-q'), v = +b.getAttribute('data-v'); R[q] = v; TE.dato('habitos', R); pinta(); var f = $('[data-q="' + q + '"][data-v="' + v + '"]', el); if (f) f.focus(); }
      else if (b.hasAttribute('data-ver')) { ver = true; TE.logro(id); pinta(); var s = $('.te-sec', el); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      else if (b.hasAttribute('data-pdf')) {
        TE.pdf('Mis hábitos de concentración', function (d) {
          d.h1('Mis hábitos de concentración');
          d.tabla([['Hábito', 'Respuesta']].concat(HAB.map(function (q, i) { return [q[0], ESC[R[i]]]; })), { cabecera: true });
          var mejora = HAB.map(function (q, i) { return { q: q, v: R[i] }; }).filter(function (x) { return x.v <= 1; }).sort(function (a, b) { return a.v - b.v; });   // los mismos que en pantalla
          if (mejora.length) { d.h3('Cambios que voy a probar'); d.lista(mejora.slice(0, 3).map(function (x) { return x.q[1]; })); }
        }, 'mis-habitos-de-concentracion.pdf');
      }
    });
    pinta();
  };
})();
