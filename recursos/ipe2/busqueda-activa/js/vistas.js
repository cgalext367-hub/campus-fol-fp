/* Vistas del recurso: portada, módulos (9 pasos), dossier, informe, evaluación inicial y final, fuentes y guía docente. */
(function () {
  'use strict';
  var B = window.BAE, esc = B.esc, ic = B.ic, st = B.st, D = B.datos;

  function mod(n) { return B.mods[n]; }
  function pic(k) {
    if (!k) return '';
    if (k.indexOf('info:') === 0) return B.ilus.info(k.slice(5));
    if (k.indexOf('esc:') === 0) return B.ilus.escena(k.slice(4));
    if (k.indexOf('av:') === 0) return B.ilus.avatar(k.slice(3), 180);
    return k;
  }
  B.pic = pic;

  /* ---------- portada ---------- */
  function tarjetaMod(m) {
    var e = B.estadoMod(m.n), a = B.avance(m.n);
    var lbl = { hecho: '<span class="chip ok">Hecho</span>', curso: '<span class="chip">En curso</span>', no: '<span class="chip sand">Sin empezar</span>' }[e];
    return '<a class="card mcard lift ' + e + '" href="#/m/' + m.n + '"><span class="row between"><span class="num">M' + m.n + '</span>' + lbl + '</span>' +
      '<b class="t">' + esc(m.titulo) + '</b><span class="d">' + esc(m.desc) + '</span>' +
      '<span class="a">' + ic('game', 16) + esc(m.act) + '</span>' + B.medidor(a, e === 'hecho' ? 'ok' : '') +
      '<span class="sr">Avance: ' + Math.round(a * 100) + ' %</span></a>';
  }
  function bloques() {
    return D.bloques.map(function (b) {
      return '<section class="sec" aria-labelledby="bl' + b.n + '"><div class="sec-h"><span class="k">Bloque ' + b.n + '</span><h2 id="bl' + b.n + '">' + esc(b.t) + '</h2></div>' +
        '<div class="grid" style="--min:250px">' + b.mods.filter(mod).map(function (n) { return tarjetaMod(mod(n)); }).join('') + '</div></section>';
    }).join('');
  }
  function siguiente() {
    for (var n = 1; n <= 10; n++) if (B.estadoMod(n) !== 'hecho') return n;
    return 0;
  }
  B.ruta(/^#?\/?$/, function () {
    B.migas = [];
    var sig = siguiente(), cont = st.last && /^#\/m\//.test(st.last) ? st.last : (sig ? '#/m/' + sig : '#/dossier');
    var contTxt = st.last && /^#\/m\/(\d+)/.test(st.last) ? 'Continuar · M' + st.last.match(/^#\/m\/(\d+)/)[1] + ' ' + mod(+st.last.match(/^#\/m\/(\d+)/)[1]).corto : (sig ? 'Empezar por el módulo 1' : 'Ver mi dossier');
    var ini = st.inicio;
    var hechas = [1, 2, 3, 4, 5, 6, 7, 8].map(function (i) {
      var e = B.piezaEstado(i), c = e === 'hecho' ? 'ok' : (e === 'borrador' ? '' : 'sand');
      return '<span class="chip ' + c + '">' + i + ' ' + esc(D.piezas[i - 1].corto) + (e === 'borrador' ? ' · borrador' : '') + '</span>';
    }).join('');
    var inicioCard = ini ? '<div class="card pad row" style="gap:18px;flex-wrap:nowrap"><span class="ico ok">' + ic('check', 28) + '</span><div class="stack" style="gap:4px"><b>Punto de partida · hecho</b><span class="small">' +
      'Tus fuertes: ' + esc(ini.fuertes.join(', ') || 'aún por descubrir') + '. Te conviene reforzar: ' + esc(ini.flojos.join(', ') || 'nada en especial') + '.</span><a class="small" href="#/inicio">Ver o repetir</a></div></div>'
      : '<div class="card pad row" style="gap:18px;flex-wrap:nowrap"><span class="ico">' + ic('compass', 28) + '</span><div class="stack" style="gap:4px"><b>Empieza por el punto de partida</b><span class="small">Diez situaciones reales de búsqueda de empleo. No cuenta para nota: te dice por dónde empezar.</span><a class="btn sm" href="#/inicio" style="align-self:flex-start">Hacer el punto de partida</a></div></div>';
    return '<div class="wrap"><section class="hero"><div class="tx"><span class="chip" style="align-self:flex-start">Recurso principal · IPE II · UD 1</span>' +
      '<h1>Búsqueda activa de empleo</h1><p class="lead">Diez módulos para pasar de «no sé por dónde empezar» a tener tu currículum, tu carta y tu plan listos para usar de verdad.</p>' +
      '<div class="row"><a class="btn" href="' + cont + '">' + esc(contTxt) + ic('arrow', 18) + '</a><a class="btn ghost" href="#/inicio">' + (ini ? 'Repetir el punto de partida' : 'Punto de partida') + '</a></div>' +
      '<div class="row" style="gap:8px"><span class="chip sand">10 módulos</span><span class="chip sand">13 actividades interactivas</span><span class="chip sand">Simulador de entrevista</span><span class="chip sand">Escape room final</span><span class="chip sand">Tu dossier en PDF</span></div></div>' +
      '<div class="pic">' + B.ilus.escena('portada') + '</div></section>' +
      '<section class="status" aria-label="Tu situación">' + inicioCard +
      '<div class="card pad stack" style="gap:10px"><div class="row between"><b>Tu dossier de empleabilidad</b><a class="small" href="#/dossier">Ver dossier</a></div><div class="row" style="gap:6px">' + hechas + '</div></div></section>' +
      bloques() +
      '<section class="sec"><div class="dark-sec">' + '<div style="flex:0 1 260px">' + B.ilus.escena('escape', (st.esc && st.esc.hechas) || []) + '</div>' +
      '<div class="stack" style="flex:1 1 380px;gap:10px"><span class="chip gold" style="align-self:flex-start">Reto final</span><h2>Escape room «La última vacante»</h2>' +
      '<p>Una empresa cierra hoy su proceso de selección y tú estás dentro. Seis salas; cada una se abre aplicando lo aprendido. Después, el caso integrador «Tu primera semana buscando empleo».</p>' +
      '<div class="row"><a class="btn gold" href="#/escape">' + ic('key', 18) + (st.esc && st.esc.fin ? 'Volver a jugar' : 'Entrar en la escape room') + '</a><a class="btn outline-white" style="background:transparent;color:#fff;box-shadow:inset 0 0 0 1.5px #fff" href="#/final">Caso final</a></div>' +
      '<p class="small">Mejor después del módulo 9, pero puedes intentarlo cuando quieras.</p></div></div></section>' +
      '<section class="sec"><div class="grid" style="--min:280px">' +
      '<a class="card pad lift row" style="text-decoration:none;color:inherit;flex-wrap:nowrap" href="#/entrevista"><span class="ico">' + ic('chat', 24) + '</span><span><b>Simulador de entrevista</b><br><span class="small muted">Practica cuando quieras, con entrevistadores distintos.</span></span></a>' +
      '<a class="card pad lift row" style="text-decoration:none;color:inherit;flex-wrap:nowrap" href="#/informe"><span class="ico">' + ic('chart', 24) + '</span><span><b>Mi informe de progreso</b><br><span class="small muted">Para entregarlo en Classroom.</span></span></a>' +
      '<a class="card pad lift row" style="text-decoration:none;color:inherit;flex-wrap:nowrap" href="#/docente"><span class="ico">' + ic('book', 24) + '</span><span><b>Guía para el profesorado</b><br><span class="small muted">Ruta de 7 sesiones, criterios y rúbricas.</span></span></a></div></section></div>';
  });
  B.ruta(/^#\/modulos$/, function () {
    B.migas = [{ t: 'Módulos' }];
    return '<div class="wrap page"><h1>Los diez módulos</h1><p class="muted">Cada módulo funciona por separado. El orden recomendado es el de los bloques.</p>' + bloques() + '</div>';
  });

  /* ---------- cápsula animada ---------- */
  B.capsula = function (cont, frames, titulo) {
    var i = 0, play = !st.pref.quieto, t = null, DUR = 7000;
    function pinta() {
      var f = frames[i];
      cont.innerHTML = '<div class="caps" role="region" aria-label="' + esc(titulo || 'Cápsula') + '"><div class="fr fade-in"><div class="pic">' + pic(f.pic) + '</div><div class="tx" aria-live="polite">' + esc(f.t) + '</div></div>' +
        '<div class="ctl"><button type="button" class="btn sm gold" data-c="pp">' + ic(play ? 'pause' : 'play', 16) + (play ? 'Pausa' : 'Reproducir') + '</button>' +
        '<button type="button" class="btn sm" style="background:#2F3650" data-c="ant" aria-label="Anterior"' + (i === 0 ? ' disabled' : '') + '>' + ic('arrowl', 16) + '</button>' +
        '<button type="button" class="btn sm" style="background:#2F3650" data-c="sig" aria-label="Siguiente"' + (i === frames.length - 1 ? ' disabled' : '') + '>' + ic('arrow', 16) + '</button>' +
        '<span class="bars" aria-hidden="true">' + frames.map(function (x, k) { return '<span class="' + (k < i ? 'done' : '') + '"><i' + (k === i && play ? ' style="transition:width ' + DUR + 'ms linear"' : '') + '></i></span>'; }).join('') + '</span>' +
        '<span class="small" style="color:#C9CEDB">' + (i + 1) + ' / ' + frames.length + '</span></div></div>';
      B.voz(f.t);
      if (play) { var bar = cont.querySelectorAll('.bars span')[i].firstChild; requestAnimationFrame(function () { requestAnimationFrame(function () { bar.style.width = '100%'; }); }); }
      clearTimeout(t);
      if (play) t = setTimeout(function () { if (!document.body.contains(cont)) return; if (i < frames.length - 1) { i++; pinta(); } else { play = false; pinta(); } }, DUR);
    }
    cont.addEventListener('click', function (e) {
      var b = e.target.closest('[data-c]'); if (!b) return;
      var c = b.getAttribute('data-c');
      if (c === 'pp') { if (!play && i === frames.length - 1) i = 0; play = !play; }
      if (c === 'ant' && i > 0) { i--; }
      if (c === 'sig' && i < frames.length - 1) { i++; }
      pinta();
      var nb = cont.querySelector('[data-c="' + c + '"]'); if (nb && !nb.disabled) nb.focus();
    });
    pinta();
  };

  /* ---------- módulo ---------- */
  var PASO = {};
  PASO.arranque = function (m) {
    var a = m.arranque;
    return '<div class="card arr"><div style="flex:0 0 auto">' + (a.quien ? B.ilus.avatar(a.quien, 120) : '') + '</div><div class="txt">' + a.html + '<p class="q">' + esc(a.q) + '</p></div></div>' +
      '<div class="stack"><div class="row between"><h3 style="font-size:1.15rem">Cápsula: ' + esc(a.capT || 'en un minuto') + '</h3><span class="small muted">' + (B.hayVoz ? 'Activa el altavoz de arriba si quieres oírla.' : '') + '</span></div><div id="caps"></div></div>';
  };
  PASO.objetivos = function (m) {
    return '<p>Al terminar este módulo serás capaz de:</p><div class="obj">' + m.objetivos.map(function (o, i) { return '<div class="card"><span class="n">' + (i + 1) + '</span><span>' + esc(o) + '</span></div>'; }).join('') + '</div>' +
      '<div class="card pad stack" style="gap:8px"><b>Qué trabajas de tu programación</b><span class="small">RA 1 · ' + esc(D.RA) + '</span>' +
      m.ce.map(function (c) { return '<span class="small"><span class="chip">CE ' + c + '</span> ' + esc(D.CE[c]) + '</span>'; }).join('') + '</div>' +
      (m.piezas && m.piezas.length ? '<div class="note t">' + ic('doc', 18) + ' <b>Para tu dossier:</b> ' + m.piezas.map(function (p) { return 'pieza ' + p + ', ' + D.piezas[p - 1].t.toLowerCase(); }).join(' y ') + '.</div>' : '');
  };
  PASO.aprende = function (m) {
    var k = 'ap' + m.n, i = Math.min(st.act[k] || 0, m.aprende.length - 1), c = m.aprende[i];
    var vistas = st.act[k + 'v'] || {}; vistas[i] = 1; st.act[k + 'v'] = vistas; B.guarda();
    return '<div class="steph"><h2>Aprende · tarjeta ' + (i + 1) + ' de ' + m.aprende.length + '</h2><div class="pager" role="group" aria-label="Tarjetas">' + m.aprende.map(function (x, j) {
      return '<button type="button" data-card="' + j + '" class="' + (vistas[j] ? 'seen' : '') + '" aria-current="' + (j === i) + '" aria-label="Tarjeta ' + (j + 1) + ': ' + esc(x.t) + '">' + (j + 1) + '</button>';
    }).join('') + '</div></div>' +
      '<article class="card tcard fade-in"><div class="txt"><h3>' + esc(c.t) + '</h3>' + c.html + (c.rig ? B.rigor(c.rig) : '') +
      (c.piensa ? '<details class="piensa"><summary>Para pensar: ' + esc(c.piensa.q) + '</summary><p>' + c.piensa.a + '</p></details>' : '') + '</div>' +
      (c.fig ? '<figure>' + pic(c.fig) + (c.cap ? '<figcaption>' + esc(c.cap) + '</figcaption>' : '') + '</figure>' : '') + '</article>' +
      '<div class="navstep"><button type="button" class="btn ghost" data-card="' + (i - 1) + '"' + (i === 0 ? ' disabled' : '') + '>' + ic('arrowl', 18) + 'Tarjeta anterior</button>' +
      (i < m.aprende.length - 1 ? '<button type="button" class="btn" data-card="' + (i + 1) + '">Siguiente tarjeta' + ic('arrow', 18) + '</button>' : '<a class="btn" href="#/m/' + m.n + '/3">Ver el esquema' + ic('arrow', 18) + '</a>') + '</div>';
  };
  PASO.esquema = function (m) {
    var s = m.esquema;
    return '<div class="card pad stack"><h3 style="font-size:1.25rem">' + esc(s.t) + '</h3><figure style="margin:0">' + B.ilus.info(s.info) + '</figure><p>' + s.pie + '</p>' +
      '<details><summary style="cursor:pointer;font-weight:700;min-height:36px">Leer el esquema en texto</summary><ul>' + s.lectura.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul></details></div>';
  };
  PASO.ejemplos = function (m) {
    return m.ejemplos.map(function (e) {
      var p = D.gente[e.quien] || {};
      return '<article class="card ej"><div class="who">' + B.ilus.avatar(e.quien, 84, e.gesto) + '<b>' + esc(p.nombre || '') + '</b><span>' + esc(p.ciclo || '') + '</span></div><div class="body"><h3>' + esc(e.t) + '</h3>' + e.html +
        (e.ab ? '<div class="ab"><div class="antes"><b>Antes</b>' + e.ab[0] + '</div><div class="despues"><b>Después</b>' + e.ab[1] + '</div></div>' : '') + '</div></article>';
    }).join('');
  };
  PASO.practica = function (m) { return '<p>' + m.practica.intro + '</p><div id="prac"></div>'; };
  PASO.actividad = function (m) {
    var a = m.actividad, k = 'partes' + m.n, hechas = st.act[k] || {}, i = Math.min(st.act['parte' + m.n] || 0, a.partes.length - 1);
    var tabs = a.partes.length > 1 ? '<div class="tabs" role="tablist">' + a.partes.map(function (p, j) {
      return '<button type="button" role="tab" data-parte="' + j + '" aria-selected="' + (j === i) + '">' + (hechas[j] ? '<span class="chk">' + ic('tick', 16, 2.6) + '</span>' : '') + esc(p.t) + '</button>';
    }).join('') + '</div>' : '';
    return (a.intro ? '<p>' + a.intro + '</p>' : '') + (st.actDone['m' + m.n] ? B.hecho('Ya completaste esta actividad. Puedes repetirla o mejorar lo que hiciste.') : '') + tabs + '<div id="actz" class="act"></div>';
  };
  PASO.sintesis = function (m) {
    var s = m.sintesis, k = 'auto' + m.n, a = st.auto[k] || [];
    return '<div class="sint">' + s.ideas.map(function (x) { return '<div class="card"><span class="ico">' + ic(x.ic || 'bulb', 22) + '</span><span>' + x.t + '</span></div>'; }).join('') + '</div>' +
      '<div class="card pad stack"><h3 style="font-size:1.15rem">Autoevaluación</h3><p class="small muted">Sé sincero: es para ti. Se guarda en este navegador y aparece en tu informe.</p><div class="auto">' +
      s.auto.map(function (t, i) {
        return '<div class="it"><span>' + esc(t) + '</span><span class="seg" role="group" aria-label="' + esc(t) + '">' + ['Sí', 'Más o menos', 'Aún no'].map(function (o, v) {
          return '<button type="button" data-auto="' + i + '" data-v="' + v + '" aria-pressed="' + (a[i] === v) + '">' + o + '</button>';
        }).join('') + '</span></div>';
      }).join('') + '</div></div>';
  };
  PASO.comprueba = function (m) {
    var r = st.cmp['m' + m.n];
    return '<p>Situaciones nuevas para comprobar si sabes aplicar lo aprendido. Cada respuesta tiene su explicación.' + (r ? ' <b>Tu mejor resultado: ' + String(Math.round(r.best * 10) / 10).replace('.', ',') + ' de ' + r.m + '.</b>' : '') + '</p><div id="cmp"></div>';
  };

  function vistaModulo(mt, main) {
    var n = +mt[1], m = mod(n); if (!m) return '<div class="wrap page"><h1>Este módulo no existe</h1><p><a href="#/">Volver al inicio</a></p></div>';
    var k = mt[2] !== undefined ? Math.max(0, Math.min(8, +mt[2])) : (st.act['paso' + n] || 0);
    st.act['paso' + n] = k; B.visita(n, k);
    B.migas = [{ t: 'Módulo ' + n, h: '#/m/' + n }, { t: B.PASOS[k].k === 'actividad' ? m.act : B.PASOS[k].t }];
    var v = st.vis['m' + n] || {};
    var rail = '<nav class="card rail" aria-label="Ruta del módulo"><b class="h">Ruta del módulo</b>' + B.PASOS.map(function (p, i) {
      var done = i === 6 ? st.actDone['m' + n] : (i === 8 ? st.cmp['m' + n] : v[i]);
      return '<a href="#/m/' + n + '/' + i + '" class="' + (done ? 'done' : '') + '"' + (i === k ? ' aria-current="step"' : '') + '><span class="n">' + (done ? '✓' : i + 1) + '</span>' + esc(i === 6 ? m.act : p.t) + '</a>';
    }).join('') + '</nav>';
    var titulo = k === 6 ? m.act : B.PASOS[k].t;
    var sig = k < 8 ? '<a class="btn" href="#/m/' + n + '/' + (k + 1) + '">' + esc(k + 1 === 6 ? m.act : B.PASOS[k + 1].t) + ic('arrow', 18) + '</a>'
      : (n < 10 ? '<a class="btn" href="#/m/' + (n + 1) + '/0">Módulo ' + (n + 1) + ': ' + esc(mod(n + 1).corto) + ic('arrow', 18) + '</a>' : '<a class="btn" href="#/escape">Ir a la escape room' + ic('arrow', 18) + '</a>');
    var ant = k > 0 ? '<a class="btn ghost" href="#/m/' + n + '/' + (k - 1) + '">' + ic('arrowl', 18) + esc(k - 1 === 6 ? m.act : B.PASOS[k - 1].t) + '</a>' : '<a class="btn ghost" href="#/">' + ic('arrowl', 18) + 'Todos los módulos</a>';
    var cuerpo = PASO[B.PASOS[k].k](m);
    main.innerHTML = '<section class="mhero"><div class="wrap"><div class="tx"><span class="k">Módulo ' + n + ' · Bloque ' + m.bloque + '</span><h1>' + esc(m.titulo) + '</h1><p class="lema">' + esc(m.lema) + '</p>' +
      '<div class="row" style="gap:8px"><span class="chip">Unos ' + m.min + ' minutos</span>' + m.ce.map(function (c) { return '<span class="chip">CE ' + c + '</span>'; }).join('') +
      (m.piezas.length ? '<span class="chip">Dossier: pieza ' + m.piezas.join(' y ') + '</span>' : '') + '</div></div><div class="pic">' + B.ilus.escena(m.escena) + '</div></div></section>' +
      '<div class="wrap mbody">' + rail + '<div class="mmain">' + (k === 2 ? '' : '<h2>' + esc(titulo) + '</h2>') + cuerpo +
      (k === 2 ? '' : '<div class="navstep">' + ant + sig + '</div>') + '</div></div>';
    /* enlazar lo interactivo del paso */
    var mm = B.$('.mmain', main);
    if (k === 0) B.capsula(B.$('#caps', main), m.arranque.capsula, 'Cápsula del módulo ' + n);
    if (k === 2) mm.addEventListener('click', function (e) {
      var b = e.target.closest('[data-card]'); if (!b || b.disabled) return;
      st.act['ap' + n] = +b.getAttribute('data-card'); B.guarda(); B._noScroll = true;
      mm.innerHTML = '<span class="sr">.</span>' + PASO.aprende(m) + '<div class="navstep">' + ant + '<a class="btn soft" href="#/m/' + n + '/3">Saltar al esquema' + ic('arrow', 18) + '</a></div>';
      var h = mm.querySelector('h2'); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
      B.irA(mm);
    });
    if (k === 2) mm.insertAdjacentHTML('beforeend', '<div class="navstep">' + ant + '<a class="btn soft" href="#/m/' + n + '/3">Saltar al esquema' + ic('arrow', 18) + '</a></div>');
    if (k === 5) B.quiz.render(B.$('#prac', main), m.practica.items, { etiqueta: 'Caso', onFin: function () { st.act['prac' + n] = 1; B.guarda(); } });
    if (k === 6) montaActividad(m, main);
    if (k === 7) mm.addEventListener('click', function (e) {
      var b = e.target.closest('[data-auto]'); if (!b) return;
      var a = st.auto['auto' + n] = st.auto['auto' + n] || []; a[+b.getAttribute('data-auto')] = +b.getAttribute('data-v'); B.guarda();
      B.$$('[data-auto="' + b.getAttribute('data-auto') + '"]', mm).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    });
    if (k === 8) B.quiz.render(B.$('#cmp', main), m.comprueba, {
      etiqueta: 'Situación', onFin: function (p, mx) {
        var r = st.cmp['m' + n]; st.cmp['m' + n] = { best: Math.max(p, r ? r.best : 0), m: mx, ult: p }; B.guarda(); B.pintaBarra();
        var rl = B.$('.rail a:last-child', main); if (rl) { rl.classList.add('done'); rl.querySelector('.n').textContent = '✓'; }
      }
    });
  }
  function montaActividad(m, main) {
    var a = m.actividad, i = Math.min(st.act['parte' + m.n] || 0, a.partes.length - 1), z = B.$('#actz', main);
    var p = a.partes[i];
    if (!B.act[p.tipo]) { z.innerHTML = '<p>Actividad no disponible.</p>'; return; }
    B.act[p.tipo](z, p, {
      n: m.n, parte: i, mod: m,
      hecho: function () {
        var k = 'partes' + m.n; st.act[k] = st.act[k] || {}; st.act[k][i] = 1; B.guarda();
        var tab = B.$('[data-parte="' + i + '"]', main); if (tab && !tab.querySelector('.chk')) tab.insertAdjacentHTML('afterbegin', '<span class="chk">' + ic('tick', 16, 2.6) + '</span>');
        if (a.partes.every(function (x, j) { return st.act[k][j]; })) { B.marcaAct(m.n); var rl = B.$('.rail a:nth-of-type(7)', main); if (rl) { rl.classList.add('done'); rl.querySelector('.n').textContent = '✓'; } }
      }
    });
    B.$$('[data-parte]', main).forEach(function (t) {
      t.addEventListener('click', function () { st.act['parte' + m.n] = +t.getAttribute('data-parte'); B.guarda(); B._noScroll = true; B.render(); });
    });
  }
  B.ruta(/^#\/m\/(\d+)(?:\/(\d+))?$/, function (mt, main) { vistaModulo(mt, main); });

  /* ---------- punto de partida (evaluación inicial) ---------- */
  B.ruta(/^#\/inicio$/, function (mt, main) {
    B.migas = [{ t: 'Punto de partida' }];
    var E = D.inicial;
    main.innerHTML = '<div class="wrap page"><div class="stack" style="max-width:820px"><h1>Punto de partida</h1><p class="lead" style="font-size:1.1rem">' + E.intro + '</p>' +
      (st.inicio ? '<div class="note info">Ya lo hiciste. Si lo repites, se actualizará tu mapa.</div>' : '') + '</div><div id="qini" style="max-width:860px"></div><div id="mapa"></div></div>';
    B.quiz.render(B.$('#qini', main), E.items, {
      etiqueta: 'Situación', sinResumen: true, onFin: function (p, m, res) {
        var areas = {};
        res.forEach(function (r) { var a = r.it.area; areas[a] = areas[a] || { p: 0, m: 0 }; areas[a].p += r.p; areas[a].m += r.m; });
        var fuertes = [], flojos = [];
        Object.keys(areas).forEach(function (a) { var v = areas[a].p / areas[a].m; if (v >= .75) fuertes.push(D.areas[a].t); else if (v < .5) flojos.push(D.areas[a].t); });
        st.inicio = { p: p, m: m, areas: areas, fuertes: fuertes, flojos: flojos }; B.guarda();
        var mapa = B.$('#mapa', main);
        mapa.innerHTML = '<section class="card pad stack pop" style="max-width:860px"><h2 style="font-size:1.4rem">Tu mapa de partida</h2>' +
          '<div class="stack" style="gap:8px">' + Object.keys(D.areas).map(function (a) {
            var v = areas[a] ? areas[a].p / areas[a].m : 0, mod = D.areas[a].m;
            return '<div class="row" style="flex-wrap:nowrap"><span style="flex:0 0 190px;font-weight:600">' + esc(D.areas[a].t) + '</span>' + '<span class="meter' + (v >= .75 ? ' ok' : '') + '" style="flex:1 1 auto;width:auto;height:12px"><span style="width:' + Math.round(v * 100) + '%"></span></span>' +
              '<a class="small" style="flex:0 0 auto" href="#/m/' + mod + '">M' + mod + '</a></div>';
          }).join('') + '</div><p><b>Tus fuertes:</b> ' + esc(fuertes.join(', ') || 'todavía ninguno destacado; es normal al empezar') + '.</p><p><b>Por dónde empezar:</b> ' +
          (flojos.length ? 'presta especial atención a ' + esc(flojos.join(', ')) + '. Sigue el orden de los módulos y detente más en esos.' : 'sigue el orden de los módulos; vas con buena base.') + '</p>' +
          '<div class="row"><a class="btn" href="#/m/1/0">Empezar el módulo 1' + ic('arrow', 18) + '</a><a class="btn ghost" href="#/">Volver a la portada</a></div></section>';
        mapa.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---------- caso final ---------- */
  B.ruta(/^#\/final$/, function (mt, main) {
    B.migas = [{ t: 'Caso final' }];
    var F = D.casoFinal;
    main.innerHTML = '<div class="wrap page"><div class="stack" style="max-width:860px"><span class="chip" style="align-self:flex-start">Evaluación final</span><h1>' + esc(F.t) + '</h1><div class="card arr"><div>' + B.ilus.avatar(F.quien, 110) + '</div><div class="txt">' + F.intro + '</div></div>' +
      (st.final ? '<div class="note info">Tu último resultado: ' + String(Math.round(st.final.p * 10) / 10).replace('.', ',') + ' de ' + st.final.m + '.</div>' : '') + '</div><div id="qfin" style="max-width:860px"></div></div>';
    B.quiz.render(B.$('#qfin', main), F.items, {
      etiqueta: 'Día', onFin: function (p, m) { st.final = { p: p, m: m }; B.guarda(); }
    });
  });

  /* ---------- escape room y simulador sueltos ---------- */
  B.ruta(/^#\/escape$/, function (mt, main) { B.migas = [{ t: 'Escape room' }]; main.innerHTML = '<div class="wrap page" id="escz"></div>'; B.act.escape(B.$('#escz', main)); });
  B.ruta(/^#\/entrevista$/, function (mt, main) {
    B.migas = [{ t: 'Simulador de entrevista' }];
    main.innerHTML = '<div class="wrap page"><h1>Simulador de entrevista</h1><p class="muted">También está dentro del módulo 9, con la teoría para prepararte. Aquí puedes practicar cuantas veces quieras.</p><div id="entz" class="act"></div></div>';
    B.act.entrevista(B.$('#entz', main), { suelto: true }, { n: 9, hecho: function () { /* fuera del módulo no marca */ } });
  });

  /* ---------- dossier ---------- */
  B.ruta(/^#\/dossier(?:\/(\d))?$/, function (mt, main) {
    B.migas = [{ t: 'Mi dossier' }];
    var sel = +(mt[1] || st.act.dossSel || 1); st.act.dossSel = sel; B.guarda();
    var pz = D.piezas[sel - 1], data = st.doss['p' + sel];
    var lista = D.piezas.map(function (p) {
      var e = B.piezaEstado(p.n);
      return '<a class="card pz ' + e + '" href="#/dossier/' + p.n + '"' + (p.n === sel ? ' aria-current="true"' : '') + '><span class="n">' + p.n + '</span><span class="tx"><b>' + esc(p.t) + '</b><small>Módulo ' + p.mod + '</small></span>' +
        '<span class="chip ' + (e === 'hecho' ? 'ok' : (e === 'borrador' ? '' : 'sand')) + '">' + { hecho: 'Hecha', borrador: 'Borrador', no: 'Pendiente' }[e] + '</span></a>';
    }).join('');
    var prev = data && B.vistaPieza[sel] ? B.vistaPieza[sel](data) : '<div class="note">Todavía no has empezado esta pieza. Se hace en <a href="#/m/' + pz.mod + '/6">el módulo ' + pz.mod + ', actividad «' + esc(mod(pz.mod).act) + '»</a>.</div>';
    var r = st.rub['p' + sel] || [];
    var rub = '<div class="tbl"><table><caption class="sr">Rúbrica de la pieza ' + sel + '</caption><thead><tr><th>Criterio</th><th>1 Inicial</th><th>2 En desarrollo</th><th>3 Logrado</th><th>4 Excelente</th></tr></thead><tbody>' +
      pz.rub.map(function (c, i) {
        return '<tr><td><b>' + esc(c.c) + '</b><br><span class="small muted">CE ' + esc(c.ce) + '</span></td>' + c.n.map(function (t, lv) {
          return '<td><button type="button" class="cell" data-rub="' + i + '" data-lv="' + lv + '" aria-pressed="' + (r[i] === lv) + '">' + esc(t) + '</button></td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
    main.innerHTML = '<div class="wrap page"><div class="row between" style="align-items:flex-end"><div class="stack" style="gap:8px;flex:1 1 460px"><h1>Mi dossier de empleabilidad</h1><p class="muted">Las ocho piezas que preparas a lo largo del recurso. Al terminar, descárgalo en PDF y entrégalo en Classroom.</p></div>' +
      '<div class="row"><a class="btn" href="#/imprimir/dossier">' + ic('download', 18) + 'Descargar PDF</a><a class="btn ghost" href="#/informe">Informe de progreso</a></div></div>' +
      '<div class="side"><div class="aside" style="flex:1 1 320px">' + lista + '</div><div class="main">' +
      '<div class="card pad stack"><div class="row between"><h2 style="font-size:1.3rem">Pieza ' + sel + ' · ' + esc(pz.t) + '</h2><a class="btn sm soft" href="#/m/' + pz.mod + '/6">' + ic('pencil', 16) + (data ? 'Editar' : 'Hacerla') + ' en el módulo ' + pz.mod + '</a></div>' +
      '<div style="background:var(--line2);border-radius:14px;padding:18px">' + prev + '</div>' +
      (data ? '<div class="row"><label class="row" style="gap:8px;min-height:44px;font-weight:600"><input type="checkbox" id="pfinal" style="width:20px;height:20px;accent-color:#B8401A"' + (data.final ? ' checked' : '') + '>Doy esta pieza por terminada</label></div>' : '') + '</div>' +
      '<div class="card pad stack"><h2 style="font-size:1.15rem">Rúbrica de esta pieza</h2><p class="small muted">Toca el nivel que crees que has alcanzado en cada criterio. Es tu autoevaluación; tu profesora valora la versión que entregas.</p>' + rub + '</div>' +
      '</div></div>' + privacidadCaja() + '</div>';
    B.$$('[data-rub]', main).forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.getAttribute('data-rub'), lv = +b.getAttribute('data-lv'), a = st.rub['p' + sel] = st.rub['p' + sel] || []; a[i] = lv; B.guarda();
        B.$$('[data-rub="' + i + '"]', main).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      });
    });
    var pf = B.$('#pfinal', main);
    if (pf) pf.addEventListener('change', function () { data.final = pf.checked; B.guarda(); B._noScroll = true; B.render(); });
    enlazaBorrado(main);
  });
  function privacidadCaja() {
    return '<section class="card pad row" style="gap:18px"><span class="ico dark">' + ic('shield', 24) + '</span><div class="stack" style="flex:1 1 420px;gap:4px"><b>Tus datos se quedan en este dispositivo</b>' +
      '<span class="small muted">No hay cuentas ni servidor. Lo que escribes se guarda solo en este navegador. Si usas un ordenador compartido, borra tus datos al terminar o usa datos entre corchetes, como [Tu nombre].</span><a class="small" href="#/privacidad">Más información</a></div>' +
      '<button type="button" class="btn danger" data-borrar>' + ic('trash', 18) + 'Borrar todos mis datos</button></section>';
  }
  function enlazaBorrado(main) {
    var b = B.$('[data-borrar]', main); if (!b) return;
    b.addEventListener('click', function () {
      if (window.confirm('Se borrará todo lo que has hecho en este recurso en este navegador: progreso, respuestas y las piezas del dossier. No se puede deshacer. ¿Seguro?')) {
        B.borraTodo(); B.toast('Datos borrados'); B.ir('#/');
      }
    });
  }
  B.vistaPieza = B.vistaPieza || {};

  /* ---------- descarga directa en PDF (recursos/comun/pdf.js); si falla, queda «Imprimir» ---------- */
  B.descargaPDF = function (el, titulo, archivo, pie) {
    if (!window.CampusPDF) { B.toast('No se ha podido crear el PDF. Pulsa «Imprimir» y elige «Guardar como PDF».'); return; }
    try {
      var r = window.CampusPDF.desdeElemento(el, { titulo: titulo, archivo: archivo, pie: pie });
      B.toast('PDF descargado (' + r.paginas + (r.paginas === 1 ? ' página' : ' páginas') + '). Búscalo en tu carpeta de descargas.');
    } catch (e) { B.toast('No se ha podido crear el PDF. Pulsa «Imprimir» y elige «Guardar como PDF».'); }
  };

  /* ---------- versión para imprimir del dossier ---------- */
  B.ruta(/^#\/imprimir\/dossier$/, function (mt, main) {
    B.migas = [{ t: 'Mi dossier', h: '#/dossier' }, { t: 'Imprimir' }];
    var piezas = D.piezas.map(function (p) {
      var d = st.doss['p' + p.n], r = st.rub['p' + p.n] || [];
      return '<section class="pbreak stack" style="gap:12px"><h2 style="font-size:1.4rem">' + p.n + '. ' + esc(p.t) + '</h2>' + (d && B.vistaPieza[p.n] ? B.vistaPieza[p.n](d) : '<p class="muted">Pieza pendiente.</p>') +
        (r.length ? '<div class="avoid"><h3 style="font-size:1rem;margin-top:10px">Mi autoevaluación</h3><ul>' + p.rub.map(function (c, i) { return r[i] !== undefined ? '<li>' + esc(c.c) + ': ' + esc(['inicial', 'en desarrollo', 'logrado', 'excelente'][r[i]]) + '</li>' : ''; }).join('') + '</ul></div>' : '') + '</section>';
    }).join('');
    main.innerHTML = '<div class="wrap page"><div class="no-print card pad stack"><h1>Tu dossier listo para PDF</h1><p>Pulsa <b>Descargar PDF</b> y entrégalo por Classroom.</p>' +
      '<div class="field" style="max-width:420px"><label for="pnom">Nombre para la portada (opcional, no se guarda)</label><input type="text" id="pnom" autocomplete="off"></div>' +
      '<div class="row"><button type="button" class="btn" id="pimp">' + ic('download', 18) + 'Descargar PDF</button><button type="button" class="btn ghost" id="pimp2">' + ic('print', 18) + 'Imprimir</button><a class="btn ghost" href="#/dossier">Volver al dossier</a></div></div>' +
      '<section class="stack" style="gap:14px;padding:30px 0"><span class="chip" style="align-self:flex-start">Campus FOL FP · IPE II · UD 1</span><h1 style="font-size:2.4rem">Dossier personal de empleabilidad</h1><p style="font-size:1.2rem" id="pnomv"></p>' +
      '<div style="max-width:360px">' + B.ilus.escena('dossier') + '</div><h2 style="font-size:1.1rem">Índice</h2><ol>' + D.piezas.map(function (p) { return '<li>' + esc(p.t) + ' — ' + { hecho: 'terminada', borrador: 'borrador', no: 'pendiente' }[B.piezaEstado(p.n)] + '</li>'; }).join('') + '</ol></section>' + piezas + '</div>';
    B.$('#pnom', main).addEventListener('input', function (e) { B.$('#pnomv', main).textContent = e.target.value; });
    B.$('#pimp', main).addEventListener('click', function () { var n = B.$('#pnom', main).value.trim(); B.descargaPDF(main.firstElementChild, 'Dossier personal de empleabilidad', window.CampusPDF ? window.CampusPDF.nombreArchivo('Dossier de empleabilidad' + (n ? ' ' + n : '')) : ''); });
    B.$('#pimp2', main).addEventListener('click', function () { window.print(); });
  });

  /* ---------- informe de progreso ---------- */
  B.ruta(/^#\/informe$/, function (mt, main) {
    B.migas = [{ t: 'Informe de progreso' }];
    var filas = [];
    for (var n = 1; n <= 10; n++) {
      var m = mod(n), c = st.cmp['m' + n], a = st.auto['auto' + n] || [];
      var au = a.length ? a.filter(function (x) { return x === 0; }).length + ' sí · ' + a.filter(function (x) { return x === 1; }).length + ' más o menos · ' + a.filter(function (x) { return x === 2; }).length + ' aún no' : '—';
      filas.push('<tr><td><b>M' + n + '</b> ' + esc(m.corto) + '</td><td>' + Math.round(B.avance(n) * 100) + ' %</td><td>' + (st.actDone['m' + n] ? 'Hecha' : '—') + '</td><td>' + (c ? String(Math.round(c.best * 10) / 10).replace('.', ',') + ' / ' + c.m : '—') + '</td><td>' + au + '</td></tr>');
    }
    var ini = st.inicio ? String(Math.round(st.inicio.p * 10) / 10).replace('.', ',') + ' / ' + st.inicio.m : 'sin hacer';
    var fin = st.final ? String(Math.round(st.final.p * 10) / 10).replace('.', ',') + ' / ' + st.final.m : 'sin hacer';
    var escp = st.esc && st.esc.fin ? 'Completada (' + st.esc.pistas + ' pistas usadas)' : (st.esc && st.esc.hechas ? st.esc.hechas.length + ' de 6 salas' : 'sin empezar');
    var ent = st.ent && st.ent.ses ? st.ent.ses.length : 0;
    main.innerHTML = '<div class="wrap page"><div class="no-print row between"><h1>Mi informe de progreso</h1><div class="row"><button type="button" class="btn" id="iimp">' + ic('download', 18) + 'Descargar PDF</button><button type="button" class="btn ghost" id="iimp2">' + ic('print', 18) + 'Imprimir</button></div></div>' +
      '<h1 class="print-only">Informe de progreso · Búsqueda activa de empleo</h1>' +
      '<div class="field no-print" style="max-width:420px"><label for="inom">Nombre (opcional, no se guarda)</label><input type="text" id="inom" autocomplete="off"></div><p id="inomv" style="font-weight:700"></p>' +
      '<div class="grid" style="--min:200px"><div class="card pad"><b>Punto de partida</b><br>' + ini + '</div><div class="card pad"><b>Escape room</b><br>' + escp + '</div><div class="card pad"><b>Caso final</b><br>' + fin + '</div><div class="card pad"><b>Entrevistas simuladas</b><br>' + ent + '</div><div class="card pad"><b>Dossier</b><br>' + B.piezasHechas() + ' de 8 piezas terminadas</div></div>' +
      '<div class="card pad"><div class="tbl"><table><thead><tr><th>Módulo</th><th>Avance</th><th>Actividad</th><th>Comprueba (mejor)</th><th>Autoevaluación</th></tr></thead><tbody>' + filas.join('') + '</tbody></table></div></div>' +
      '<p class="small muted">Este informe se genera en tu navegador con lo que has hecho en este dispositivo. La web no envía ningún dato.</p></div>';
    B.$('#iimp', main).addEventListener('click', function () { var n = B.$('#inom', main).value.trim(); B.descargaPDF(main.firstElementChild, 'Informe de progreso · Búsqueda activa de empleo', window.CampusPDF ? window.CampusPDF.nombreArchivo('Informe de progreso busqueda activa' + (n ? ' ' + n : '')) : ''); });
    B.$('#iimp2', main).addEventListener('click', function () { window.print(); });
    B.$('#inom', main).addEventListener('input', function (e) { B.$('#inomv', main).textContent = e.target.value; });
  });

  /* ---------- fuentes y créditos ---------- */
  B.ruta(/^#\/fuentes$/, function () {
    B.migas = [{ t: 'Fuentes y créditos' }];
    return '<div class="wrap page"><h1>Fuentes y créditos</h1><div class="prose">' +
      '<p>La información de este recurso está contextualizada en el mercado laboral español y se ha contrastado con fuentes oficiales. Los enlaces se comprobaron en <b>' + B.REVISION + '</b>. Las normas cambian: si consultas este recurso más adelante, revisa siempre la versión vigente en el BOE.</p>' +
      '<p>En cada tarjeta con contenido legal verás una etiqueta: <span class="tag norma" style="padding:2px 9px;border-radius:99px">Norma vigente</span> si lo dice una ley o un reglamento, <span class="tag recom" style="padding:2px 9px;border-radius:99px">Recomendación</span> si lo aconseja un organismo oficial y <span class="tag buena" style="padding:2px 9px;border-radius:99px">Buena práctica</span> si es un consejo de orientación laboral.</p>' +
      '<p>Este recurso no incluye artículos ni cifras del Estatuto de los Trabajadores. Las modalidades de contrato, el salario y la jornada se estudian en las unidades de relaciones laborales con la normativa vigente.</p>' +
      D.fuentes.map(function (g) { return '<h2>' + esc(g.g) + '</h2><ul>' + g.l.map(function (f) { return '<li><a href="' + esc(f.u) + '" target="_blank" rel="noopener">' + esc(f.t) + '</a>' + (f.d ? ' — ' + esc(f.d) : '') + '</li>'; }).join('') + '</ul>'; }).join('') +
      '<h2>Plataformas privadas citadas</h2><p>Los portales privados aparecen solo como ejemplos de canales reales. Citarlos no supone recomendarlos ni tener relación con ellos.</p>' +
      '<h2>Propiedad intelectual</h2><ul><li>Textos, actividades, casos, ofertas, currículums y perfiles de ejemplo: originales, creados para este recurso. Las empresas y personas de los casos son ficticias.</li>' +
      '<li>Ilustraciones, personajes, infografías e iconos: dibujados con código para este recurso. No se usan imágenes, fotos, vídeos ni bibliotecas de terceros.</li>' +
      '<li>Tipografías Sora e Inter, con licencia SIL Open Font License 1.1, alojadas en el campus.</li>' +
      '<li>Este recurso no se publica con licencia Creative Commons.</li>' +
      '<li>Condiciones generales del campus: <a href="../../../index.html#/autoria">Autoría, propiedad intelectual y condiciones de uso</a>.</li></ul>' +
      '<h2>Créditos</h2><p><b>Campus FOL FP</b><br>Autora y responsable del diseño pedagógico: Carmen Gálvez Extremera.<br>Desarrollo técnico y elaboración de contenidos con asistencia de inteligencia artificial.</p>' +
      '<p class="small muted">La identificación de autoría no implica atribuir derechos exclusivos sobre los elementos generados íntegramente por inteligencia artificial.</p></div></div>';
  });
  B.ruta(/^#\/privacidad$/, function (mt, main) {
    B.migas = [{ t: 'Tus datos' }];
    main.innerHTML = '<div class="wrap page"><h1>Tus datos</h1><div class="prose">' +
      '<p>Este recurso funciona entero en tu navegador. <b>No hay cuentas, ni registro, ni servidor que reciba lo que escribes.</b></p>' +
      '<h2>Qué se guarda y dónde</h2><p>Tu avance, tus respuestas y las piezas de tu dossier se guardan en el almacenamiento local de este navegador (localStorage), en este dispositivo. Nadie más puede verlos desde otro ordenador, tampoco tu profesora: por eso entregas el PDF en Classroom.</p>' +
      '<h2>Consejos</h2><ul><li>En un ordenador compartido, borra tus datos al terminar.</li><li>Mientras practicas, puedes usar datos entre corchetes, como [Tu teléfono]. Pon los reales solo en la versión que vayas a enviar a una empresa.</li><li>No escribas datos de otras personas.</li><li>Si borras los datos del navegador o usas el modo privado, perderás lo guardado: descarga antes tus documentos.</li></ul>' +
      '<h2>Lectura en voz alta</h2><p>La función de voz usa la síntesis de voz de tu propio navegador. Este recurso no graba tu voz ni usa el micrófono.</p></div>' + privacidadCaja() + '</div>';
    enlazaBorrado(main);
  });

  /* ---------- guía para el profesorado ---------- */
  B.ruta(/^#\/docente$/, function () {
    B.migas = [{ t: 'Guía para el profesorado' }];
    var G = D.guia;
    return '<div class="wrap page"><h1>Guía para el profesorado</h1><div class="prose">' + G.intro +
      '<h2>Resultado de aprendizaje y criterios</h2><p><b>RA 1.</b> ' + esc(D.RA) + '</p><ul>' + Object.keys(D.CE).map(function (c) { return '<li><b>CE ' + c + '.</b> ' + esc(D.CE[c]) + ' <span class="muted">— ' + esc(G.ceMap[c]) + '</span></li>'; }).join('') + '</ul>' +
      '<h2>Ruta propuesta de 7 sesiones</h2><div class="tbl"><table><thead><tr><th>Sesión</th><th>Qué se hace</th><th>Producto</th></tr></thead><tbody>' + G.sesiones.map(function (s, i) { return '<tr><td><b>' + (i + 1) + '</b></td><td>' + esc(s[0]) + '</td><td>' + esc(s[1]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<p>Lo que no dé tiempo a terminar en clase puede hacerse como trabajo autónomo: cada módulo funciona por separado.</p>' +
      '<h2>Evaluación</h2>' + G.evaluacion +
      '<h2>Rúbricas del dossier</h2><p>Cada pieza tiene una rúbrica de 4 criterios y 4 niveles (inicial, en desarrollo, logrado, excelente), referida a los CE. El alumnado se autoevalúa en la sección «Mi dossier» y la rúbrica sale en el PDF.</p>' +
      D.piezas.map(function (p) { return '<details><summary style="cursor:pointer;font-weight:700;min-height:36px">Pieza ' + p.n + ': ' + esc(p.t) + '</summary><div class="tbl"><table><thead><tr><th>Criterio</th><th>Inicial</th><th>En desarrollo</th><th>Logrado</th><th>Excelente</th></tr></thead><tbody>' + p.rub.map(function (c) { return '<tr><td><b>' + esc(c.c) + '</b> (CE ' + esc(c.ce) + ')</td>' + c.n.map(function (t) { return '<td>' + esc(t) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></details>'; }).join('') +
      '<h2>Recogida de evidencias</h2>' + G.evidencias + '</div></div>';
  });
})();
