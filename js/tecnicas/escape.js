/* Campus FOL FP · TÉCNICAS DE ESTUDIO · Escape room isométrico «La sala de estudio»
   Seis retos (de fácil a difícil) escondidos en objetos de la sala. Cada reto da una cifra del candado. */
(function () {
  'use strict';
  var TE = window.TE, esc = TE.esc, ic = TE.ic, $ = TE.$, $$ = TE.$$;

  var RETOS = [
    { obj: 'calendario', n: 1, t: 'El calendario', tec: 'Planificar', cifra: 3, tipo: 'num', sol: 3,
      txt: 'En el calendario hay una nota: «Examen el viernes». Hoy es lunes y todavía no has empezado. Reservas el jueves para un repaso ligero. ¿Cuántos días de estudio repartido te quedan, contando hoy?',
      pista: 'Cuenta los días desde hoy hasta el día anterior al repaso ligero.', exp: 'Lunes, martes y miércoles: 3 días. Repartir el estudio en varios días hace que recuerdes más que estudiarlo todo de golpe.' },
    { obj: 'estanteria', n: 2, t: 'La estantería', tec: 'Organizar la información', cifra: 8, tipo: 'rel',
      txt: 'Los libros de la estantería están descolocados. Relaciona cada forma de organizar la información con su uso para que aparezca la cifra.',
      pares: [{ a: 'Esquema', b: 'Apartados y subapartados de un tema' }, { a: 'Mapa conceptual', b: 'Relaciones entre conceptos con palabras de enlace' }, { a: 'Cuadro comparativo', b: 'Comparar opciones con los mismos criterios' }, { a: 'Línea del tiempo', b: 'Hechos ordenados por fechas' }],
      pista: 'Piensa en qué tiene cada contenido: ¿jerarquía, relaciones, comparación o fechas?', exp: 'Cada contenido tiene su forma. Elegir bien te ahorra tiempo y te ayuda a entender.' },
    { obj: 'movil', n: 3, t: 'El móvil', tec: 'Concentración', cifra: 1, tipo: 'cla',
      txt: 'El móvil no para de vibrar. Para desbloquearlo, clasifica cada cosa: ¿te ayuda a concentrarte o te distrae?',
      cats: [{ t: 'Me ayuda a concentrarme' }, { t: 'Me distrae' }],
      items: [{ x: 'Notificaciones activadas', c: 1 }, { x: 'Móvil en otra habitación', c: 0 }, { x: 'Tele encendida de fondo', c: 1 }, { x: 'La meta de la sesión escrita', c: 0 }, { x: 'Veinte pestañas abiertas', c: 1 }, { x: 'Agua a mano', c: 0 }],
      pista: 'Todo lo que compite por tu atención, distrae. Lo que te evita levantarte o te recuerda qué hacer, ayuda.', exp: 'Preparar el entorno antes de empezar hace que concentrarse cueste menos.' },
    { obj: 'reloj', n: 4, t: 'El reloj', tec: 'Bloques de estudio', cifra: 4, tipo: 'num', sol: 4,
      txt: 'El reloj marca que tienes 2 horas por delante. Estudias en bloques de 25 minutos, cada uno seguido de un descanso de 5. Si empiezas estudiando, ¿cuántos bloques completos de estudio caben?',
      pista: 'Cada bloque con su descanso dura 30 minutos. ¿Cuántas veces caben 30 minutos en 120?', exp: '4 bloques de 25 minutos con sus descansos: 4 × 30 = 120 minutos. Los descansos cortos ayudan a mantener la atención.' },
    { obj: 'tarjetas', n: 5, t: 'Las tarjetas', tec: 'Repaso espaciado', cifra: 7, tipo: 'num', sol: 7,
      txt: 'Las tarjetas tienen un plan de repaso. Estudiaste el día 0. Haces el primer repaso al día siguiente (día 1) y después, cada vez, dejas el doble de días entre repasos: 2 días, luego 4… ¿Qué día haces el tercer repaso?',
      pista: 'Primer repaso: día 1. Segundo: día 1 + 2. Tercero: el segundo + 4.', exp: 'Día 1, día 3 y día 7. Separar cada vez más los repasos hace que el recuerdo dure más.' },
    { obj: 'portatil', n: 6, t: 'El portátil', tec: 'Mitos del estudio', cifra: 6, tipo: 'vf',
      txt: 'El portátil pide una contraseña: acierta las cuatro afirmaciones. Si fallas alguna, puedes volver a intentarlo.',
      vf: [['Releer el tema muchas veces es la mejor forma de prepararlo.', false], ['Intentar recordar sin mirar ayuda a fijar lo aprendido.', true], ['Aprendemos mejor si estudiamos según nuestro estilo visual, auditivo o kinestésico.', false], ['Dormir bien antes del examen ayuda a rendir mejor.', true]],
      pista: 'Las técnicas que funcionan suelen costar un poco más: recordar sin mirar, repartir, descansar y dormir.', exp: 'Releer y los «estilos de aprendizaje» son mitos; recordar sin mirar y dormir bien, no.' }
  ];
  var CODIGO = RETOS.map(function (r) { return r.cifra; }).join('');

  TE.tools.escape = function (el, cfg, id) {
    var E, timer;
    function nuevo() { E = { fase: 'intro', hechos: {}, pistas: 0, fallos: 0, t0: 0, tfin: 0, panel: null, vf: {} }; }
    nuevo();
    function seg() { return Math.floor(((E.tfin || Date.now()) - E.t0) / 1000); }
    function mmss(s) { return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
    function cifras() { return RETOS.map(function (r) { return '<span>' + (E.hechos[r.obj] ? r.cifra : '·') + '</span>'; }).join(''); }
    function escena() {
      var hot = { puerta: 'Puerta con candado de seis cifras' }, hechos = {}, marcas = {};
      RETOS.forEach(function (r) { hot[r.obj] = 'Reto ' + r.n + ': ' + r.t; marcas[r.obj] = r.n; if (E.hechos[r.obj]) hechos[r.obj] = true; });
      if (E.fase !== 'fin') marcas.puerta = '🔒';
      return TE.iso.habitacion({ hot: hot, hechos: hechos, marcas: marcas, puerta: E.fase === 'fin' ? 'abierta' : 'candado', movil: 'aviso', portatil: 'estudio', agua: true, plan: true, persona: E.fase !== 'fin', alt: 'Sala de estudio con seis objetos marcados y una puerta con candado' });
    }
    function hud() {
      var n = Object.keys(E.hechos).length;
      return '<div class="te-hud2"><div class="te-mision"><b>' + (E.fase === 'fin' ? '¡Has escapado!' : 'Misión: sal de la sala de estudio') + '</b>' + (E.fase === 'fin' ? 'Has abierto el candado.' : 'Resuelve los retos 1 a 6. Cada uno da una cifra del candado, en su posición.') + '</div>' +
        '<div class="te-ind"><span id="te-esc-t" role="timer">' + ic('clock', 16) + mmss(seg()) + '</span><span>' + ic('key', 16) + n + '/6</span><span>' + ic('bulb', 16) + 'Pistas: ' + E.pistas + '</span></div></div>';
    }
    function pinta(foco) {
      var h = '<div class="te-juego">' + hud() + '<div class="te-escena">' + escena() + '</div>' +
        '<div class="te-juego-pie"><div class="te-pistas" aria-label="Cifras conseguidas">' + cifras() + '</div><button type="button" class="btn sm ghost" data-reini>' + ic('refresh', 16) + 'Reiniciar</button></div>';
      if (E.fase === 'intro') h += '<div class="te-intro"><div><h3>Escape room: la sala de estudio</h3><p>Te has quedado estudiando hasta tarde en la sala de estudio del instituto. Al ir a salir, descubres que la puerta tiene un <b>candado de seis cifras</b>.</p><p>Seis objetos de la sala, marcados con un número, esconden un reto sobre técnicas de estudio. Cada reto resuelto te da la cifra de su posición. Empiezan fáciles y se van complicando.</p><p class="small">Toca los objetos de la escena o usa la lista de retos que hay debajo.</p>' + (TE.dato('escape-mejor') ? '<p class="small">Tu mejor tiempo: ' + mmss(TE.dato('escape-mejor')) + '</p>' : '') + '<button type="button" class="btn" data-empezar>' + ic('play', 18) + 'Empezar</button></div></div>';
      if (E.fase === 'fin') h += '<div class="te-intro"><div><h3>¡Has escapado!</h3><p>Tiempo: <b>' + mmss(seg()) + '</b> · Pistas usadas: <b>' + E.pistas + '</b> · Fallos: <b>' + E.fallos + '</b></p><p>' + '★'.repeat(E.pistas + E.fallos <= 1 ? 3 : E.pistas + E.fallos <= 4 ? 2 : 1) + '</p><p>Por el camino has repasado seis técnicas: planificar, organizar la información, concentración, bloques de estudio, repaso espaciado y los mitos del estudio.</p><div class="te-row"><button type="button" class="btn" data-reini>' + ic('refresh', 18) + 'Jugar otra vez</button><a class="btn ghost" href="#/tecnicas/juegos">Más juegos</a></div></div></div>';
      if (E.panel) h += '<div class="te-panel" role="dialog" aria-modal="false" aria-labelledby="te-esc-h"><button type="button" class="te-ib cerrar" data-cerrar aria-label="Volver a la sala">' + ic('x', 18) + '</button><div id="te-esc-p"></div></div>';
      h += '</div><details style="margin-top:10px"' + (E.fase === 'juego' ? ' open' : '') + '><summary style="cursor:pointer;font-weight:700">Lista de retos (alternativa a la escena)</summary><div class="te-row" style="margin-top:8px">' + RETOS.map(function (r) { return '<button type="button" class="te-chipbtn" data-abre="' + r.obj + '"' + (E.fase !== 'juego' ? ' disabled' : '') + '>' + r.n + '. ' + esc(r.t) + (E.hechos[r.obj] ? ' ✓' : '') + '</button>'; }).join('') + '<button type="button" class="te-chipbtn" data-abre="puerta"' + (E.fase !== 'juego' ? ' disabled' : '') + '>' + ic('lock', 14) + 'Puerta</button></div></details>';
      el.innerHTML = h;
      if (E.panel) pintaPanel();
      if (foco) { var f = $(foco, el); if (f) f.focus(); }
    }
    function reto(obj) { return RETOS.filter(function (r) { return r.obj === obj; })[0]; }
    function resuelto(R) {
      if (!E.hechos[R.obj]) { E.hechos[R.obj] = 1; }
      var p = $('#te-esc-r', el);
      if (p) p.innerHTML = '<div class="te-fbox bien"><b>¡Reto resuelto! Cifra n.º ' + R.n + ': <span style="font-family:var(--sora);font-size:26px">' + R.cifra + '</span></b><p>' + esc(R.exp) + '</p></div><button type="button" class="btn" data-cerrar>Volver a la sala' + ic('arrow', 18) + '</button>';
      var hd = $('.te-hud2', el); if (hd) hd.outerHTML = hud();
      var pi = $('.te-juego-pie .te-pistas', el); if (pi) pi.innerHTML = cifras();
      var bt = $('#te-esc-r [data-cerrar]', el); if (bt) bt.focus();
    }
    function pintaPanel() {
      var P = $('#te-esc-p', el), obj = E.panel;
      if (obj === 'puerta') {
        P.innerHTML = '<h3 id="te-esc-h">' + ic('lock', 20) + 'El candado</h3><p>Escribe las seis cifras en orden. Las que has conseguido están abajo, en la barra de la sala.</p><div class="te-pistas">' + RETOS.map(function (r) { return '<span>' + (E.hechos[r.obj] ? r.cifra : '?') + '</span>'; }).join('') + '</div>' +
          '<div class="te-codigo">' + RETOS.map(function (r, k) { return '<input type="text" inputmode="numeric" maxlength="1" data-dig="' + k + '" aria-label="Cifra ' + (k + 1) + '">'; }).join('') + '</div><div class="te-row" style="justify-content:center"><button type="button" class="btn" data-abrir>' + ic('key', 18) + 'Abrir</button></div><div id="te-esc-r" aria-live="polite"></div>';
        var d0 = $('[data-dig="0"]', el); if (d0) d0.focus();
        return;
      }
      var R = reto(obj), h = '<span class="te-k">Reto ' + R.n + ' de 6 · ' + esc(R.tec) + '</span><h3 id="te-esc-h">' + esc(R.t) + '</h3><p>' + esc(R.txt) + '</p>';
      if (E.hechos[obj]) { P.innerHTML = h + '<div id="te-esc-r"></div>'; resuelto(R); return; }
      if (R.tipo === 'num') h += '<div class="te-row"><label style="flex-direction:row;align-items:center;gap:8px">Respuesta<input type="number" id="te-esc-n" min="0" max="99" style="width:110px"></label><button type="button" class="btn" data-num>' + ic('check', 18) + 'Comprobar</button></div>';
      else if (R.tipo === 'vf') h += '<div class="te-q-list">' + R.vf.map(function (v, k) { return '<div class="te-q"><p class="te-qq"><span class="n">' + (k + 1) + '</span>' + esc(v[0]) + '</p><div class="te-ops">' + ['Verdadero', 'Falso'].map(function (o, j) { var on = E.vf[k] === (j === 0); return '<button type="button" class="te-op' + (on ? ' sel' : '') + '" data-vf="' + k + ':' + j + '" aria-pressed="' + on + '">' + o + '</button>'; }).join('') + '</div></div>'; }).join('') + '</div><div><button type="button" class="btn" data-vfok>' + ic('check', 18) + 'Comprobar</button></div>';
      else h += '<div id="te-esc-eng"></div>';
      h += '<div><button type="button" class="btn sm ghost" data-pista>' + ic('bulb', 16) + 'Pista</button></div><div id="te-esc-r" aria-live="polite"></div>';
      P.innerHTML = h;
      var eng = $('#te-esc-eng', el);
      if (R.tipo === 'rel') TE.relacionar(eng, { pares: R.pares, instr: 'Toca una forma y después su uso.' }, function (b, t) { if (b === t) resuelto(R); else E.fallos++; });
      if (R.tipo === 'cla') TE.clasificar(eng, { cats: R.cats, items: R.items, instr: 'Toca cada tarjeta y después su caja. Tienen que estar todas bien.' }, function (b, t) { if (b === t) resuelto(R); else E.fallos++; });
      var f = $('#te-esc-p input, #te-esc-p .te-panel button, #te-esc-eng button', el); if (f) f.focus();
    }
    function abre(obj) { if (E.fase !== 'juego') return; if (obj !== 'puerta' && !reto(obj)) return; E.panel = obj; pinta(); }
    function arranca() {
      E.fase = 'juego'; E.t0 = Date.now(); clearInterval(timer);
      timer = setInterval(function () { if (!document.body.contains(el)) { clearInterval(timer); return; } var t = $('#te-esc-t', el); if (t && E.fase === 'juego') t.innerHTML = ic('clock', 16) + mmss(seg()); }, 1000);
    }
    TE.iso.activar(el, abre);
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-empezar')) { arranca(); pinta('.iso-hot'); }
      else if (b.hasAttribute('data-reini')) { clearInterval(timer); nuevo(); pinta('[data-empezar]'); }
      else if (b.hasAttribute('data-abre')) abre(b.getAttribute('data-abre'));
      else if (b.hasAttribute('data-cerrar')) { var o = E.panel; E.panel = null; pinta('[data-hot="' + o + '"]'); }
      else if (b.hasAttribute('data-pista')) { E.pistas++; var R = reto(E.panel); var r = $('#te-esc-r', el); r.innerHTML = '<div class="te-cuando">' + ic('bulb', 18) + '<span>' + esc(R.pista) + '</span></div>'; var hd = $('.te-hud2', el); if (hd) hd.outerHTML = hud(); }
      else if (b.hasAttribute('data-num')) {
        var R2 = reto(E.panel), v = +$('#te-esc-n', el).value;
        if ($('#te-esc-n', el).value === '') { TE.toast('Escribe un número.'); return; }
        if (v === R2.sol) resuelto(R2); else { E.fallos++; $('#te-esc-r', el).innerHTML = '<p class="te-fb mal">No es correcto. Vuelve a leer el enunciado con calma o pide una pista.</p>'; $('#te-esc-n', el).select(); }
      }
      else if (b.hasAttribute('data-vf')) { var p = b.getAttribute('data-vf').split(':'); E.vf[+p[0]] = p[1] === '0'; pintaPanel(); var x = $('[data-vf="' + p.join(':') + '"]', el); if (x) x.focus(); }
      else if (b.hasAttribute('data-vfok')) {
        var R3 = reto(E.panel), ok = R3.vf.every(function (v, k) { return E.vf[k] === v[1]; }), resp = R3.vf.filter(function (v, k) { return E.vf[k] != null; }).length;
        if (resp < R3.vf.length) { TE.toast('Responde las cuatro afirmaciones.'); return; }
        if (ok) resuelto(R3); else { E.fallos++; var malas = R3.vf.filter(function (v, k) { return E.vf[k] !== v[1]; }).length; $('#te-esc-r', el).innerHTML = '<p class="te-fb mal">Contraseña incorrecta: tienes ' + malas + ' respuesta' + (malas > 1 ? 's' : '') + ' mal. Cambia lo que creas y vuelve a probar.</p>'; }
      }
      else if (b.hasAttribute('data-abrir')) {
        var cod = $$('[data-dig]', el).map(function (i) { return i.value.trim(); }).join('');
        if (cod === CODIGO) {
          E.tfin = Date.now(); E.fase = 'fin'; E.panel = null; clearInterval(timer);
          var mejor = TE.dato('escape-mejor'); if (!mejor || seg() < mejor) TE.dato('escape-mejor', seg());
          TE.logro('escape'); pinta('[data-reini]');
        } else { E.fallos++; $('#te-esc-r', el).innerHTML = '<p class="te-fb mal">El candado no se abre. ' + (Object.keys(E.hechos).length < 6 ? 'Te faltan retos por resolver.' : 'Revisa el orden: cada cifra va en la posición de su reto.') + '</p>'; }
      }
    });
    el.addEventListener('input', function (e) {
      var d = e.target.getAttribute('data-dig'); if (d == null) return;
      e.target.value = e.target.value.replace(/\D/g, '').slice(0, 1);
      if (e.target.value) { var n = $('[data-dig="' + (+d + 1) + '"]', el); if (n) n.focus(); else { var a = $('[data-abrir]', el); if (a) a.focus(); } }
    });
    el.addEventListener('keydown', function (e) {
      var d = e.target.getAttribute && e.target.getAttribute('data-dig');
      if (d != null && e.key === 'Backspace' && !e.target.value) { var p = $('[data-dig="' + (+d - 1) + '"]', el); if (p) p.focus(); }
      if (e.target.id === 'te-esc-n' && e.key === 'Enter') { e.preventDefault(); var b = $('[data-num]', el); if (b) b.click(); }
      if (e.key === 'Escape' && E.panel) { var o = E.panel; E.panel = null; pinta('[data-hot="' + o + '"]'); }
    });
    pinta();
  };
})();
