/* M10 · Reto de 4 semanas (repartir el tiempo y ver consecuencias razonadas, sin estadísticas) y Mi plan (pieza 8). */
(function () {
  'use strict';
  var B = window.BAE, esc = B.esc, ic = B.ic;

  /* ================= Reto de 4 semanas ================= */
  var HORAS = 10;
  var TAR = [
    ['por', 'Mirar portales y apuntarse a ofertas', 'search'],
    ['ada', 'Adaptar el CV y la carta a cada oferta', 'pencil'],
    ['dir', 'Contactar directamente con empresas', 'building'],
    ['red', 'Red de contactos', 'chat'],
    ['for', 'Formación breve para el puesto', 'book'],
    ['pre', 'Preparar entrevistas', 'mic'],
    ['seg', 'Registro y seguimiento', 'list']];
  function vacia() { var h = {}; TAR.forEach(function (t) { h[t[0]] = 0; }); return h; }
  function suma(h) { return TAR.reduce(function (a, t) { return a + (h[t[0]] || 0); }, 0); }
  /* Consecuencias de una semana: reglas explicadas, no probabilidades */
  function vive(k, h, F) {
    var out = [], ok = function (t) { out.push(['ok', t]); }, ko = function (t) { out.push(['ko', t]); }, mid = function (t) { out.push(['mid', t]); };
    F.acum = F.acum || vacia(); TAR.forEach(function (t) { F.acum[t[0]] += h[t[0]]; });
    /* mercado visible */
    if (h.por === 0) mid('No ha mirado ofertas publicadas: si esta semana salía una buena, se la ha perdido.');
    else if (h.ada >= Math.ceil(h.por / 2)) { F.calidad = (F.calidad || 0) + 1; ok('Ha enviado ' + h.por + (h.por === 1 ? ' candidatura adaptada' : ' candidaturas adaptadas') + ': en cada una explica por qué encaja en esa cocina.'); }
    else if (h.por >= 3) ko('Ha enviado ' + h.por + ' candidaturas con el mismo CV y sin carta. Cuando una oferta recibe muchas candidaturas, las genéricas pasan desapercibidas.');
    else mid('Ha enviado alguna candidatura, pero casi sin adaptarla.');
    if (h.por >= 7) ko('Casi todo su tiempo se le va en los portales: parece mucha actividad, pero deja fuera el mercado oculto.');
    /* mercado oculto */
    if (h.dir >= 2) { ok('Ha llevado su CV a restaurantes del barrio y ha pedido hablar con quien lleva la cocina. En uno le dicen: «Vuelve a llamar dentro de dos semanas».'); if (!F.pend) F.pend = k + 2; }
    else if (h.dir === 1) mid('Ha enviado dos autocandidaturas por correo. De momento, sin respuesta.');
    if (h.red >= 1) { F.red = true; ok('Ha escrito a su tutor de prácticas y a dos compañeros del ciclo para contarles qué busca.'); }
    if (k === 2) {
      if (F.red) { F.hotel = true; ok('Su tutor le avisa de que un hotel abrirá su cocina en primavera. Javier envía su candidatura antes de que publiquen la oferta.'); }
      else mid('Un hotel de la zona prepara la apertura de su cocina, pero Javier no se entera: nadie de su entorno sabe que está buscando.');
    }
    /* seguimiento */
    if (F.pend === k) {
      if (h.seg >= 1) { F.prueba = true; ok('Lo tenía anotado en su tablero: vuelve a llamar al restaurante y le ofrecen un día de prueba.'); }
      else { F.perdida = true; ko('Se le pasa llamar al restaurante que le dijo «vuelve dentro de dos semanas»: no lo tenía apuntado en ningún sitio.'); }
    }
    if (h.seg === 0 && F.acum.por + F.acum.dir >= 6 && !F.avisoSeg) { F.avisoSeg = true; mid('Ya no recuerda bien a qué empresas ha escrito ni cuándo. Si le llaman, le costará situarse.'); }
    /* formación */
    if (h.for >= 1) ok('Avanza en una formación breve sobre alérgenos y seguridad alimentaria.');
    if (k === 3) {
      if (F.acum['for'] >= 2) { F.alerg = true; ok('Sale una oferta que pide formación en alérgenos. Javier la ha completado y puede demostrarlo.'); }
      else mid('Sale una oferta que pide formación en alérgenos. Javier todavía no la tiene: se presenta, pero parte con desventaja.');
      if ((F.calidad || 0) >= 2 || F.hotel || F.alerg) { F.ent = true; ok('¡Le llaman para una entrevista la semana que viene!'); }
    }
    /* entrevista */
    if (k < 4 && h.pre >= 1 && !F.ent) mid('Prepara ejemplos y respuestas aunque aún no le hayan llamado: cuando llegue la entrevista, estará listo.');
    if (k === 4) {
      if (F.ent) {
        if (F.acum.pre >= 2) { F.exito = true; ok('En la entrevista tiene ejemplos preparados y sabe qué tipo de cocina hace el restaurante: pasa a la siguiente fase.'); }
        else { F.entMal = true; ko('Va a la entrevista sin prepararla: responde con generalidades y no sabe nada del restaurante. No le seleccionan.'); }
      }
      if (F.prueba) { if (F.acum.pre >= 1) { F.exito = true; ok('Hace el día de prueba con seguridad: había repasado cómo explicar lo que hacía en sus prácticas.'); } else mid('Hace el día de prueba, pero se pone nervioso cuando el jefe de cocina le pregunta por su experiencia.'); }
      if (!F.ent && !F.prueba) mid('Cuatro semanas y todavía ninguna entrevista. Toca revisar el plan, no rendirse.');
    }
    return out;
  }
  function lecciones(F) {
    var L = [];
    L.push((F.calidad || 0) >= 2 ? ['ok', 'Adaptar cada candidatura dio resultado: menos envíos, pero mejores.'] : ['ko', 'Las candidaturas sin adaptar apenas funcionan: dedica tiempo a adaptar el CV y la carta (tarjeta 3 y módulos 5 y 6).']);
    L.push(F.red ? ['ok', 'Activar la red de contactos le abrió el mercado oculto.'] : ['ko', 'Sin red de contactos, se perdió una oportunidad que nunca llegó a publicarse (módulo 3).']);
    if (F.perdida) L.push(['ko', 'Sin registro ni seguimiento, una oportunidad se escapó (tarjetas 5 y 6).']); else if (F.prueba) L.push(['ok', 'Anotar el siguiente paso de cada contacto le dio un día de prueba.']);
    if (F.entMal) L.push(['ko', 'Hay que preparar las entrevistas antes de que llamen (módulo 9).']); else if (F.exito) L.push(['ok', 'Llegar preparado a la entrevista o a la prueba marcó la diferencia.']);
    L.push(F.alerg ? ['ok', 'La formación breve le permitió cumplir un requisito.'] : ['mid', 'Reservar algo de tiempo a formación habría ampliado sus opciones.']);
    return L;
  }
  B.act.reto4 = function (z, cfg, ctx) {
    var s = B.estado('reto4', { sem: [], h: vacia(), fin: false, F: {} });
    function pinta() {
      var k = s.sem.length + 1, libre = HORAS - suma(s.h);
      var diario = s.sem.map(function (w, i) {
        return '<details class="card pad"' + (i === s.sem.length - 1 && !s.fin ? ' open' : '') + '><summary><b>Semana ' + (i + 1) + '</b> <span class="small muted">· ' + TAR.filter(function (t) { return w.h[t[0]]; }).map(function (t) { return t[1].split(' ')[0] + ' ' + w.h[t[0]] + ' h'; }).join(', ') + '</span></summary><ul class="stack" style="list-style:none;padding:0;margin:10px 0 0;gap:8px">' +
          w.r.map(function (r) { return '<li class="ck ' + (r[0] === 'ok' ? 'ok' : (r[0] === 'ko' ? 'bad' : 'ko')) + '" style="display:flex;gap:8px"><span class="m" aria-hidden="true">' + (r[0] === 'ok' ? '✓' : (r[0] === 'ko' ? '✗' : '·')) + '</span><span>' + esc(r[1]) + '</span></li>'; }).join('') + '</ul></details>';
      }).join('');
      var h = '<div class="act-h"><h3>Reto de 4 semanas</h3><p>Javier tiene <b>' + HORAS + ' horas a la semana</b> para buscar trabajo de cocina (por las tardes estudia inglés). Reparte su tiempo cada semana y mira qué pasa. Es una historia simplificada para razonar: los resultados reales varían, pero la lógica se mantiene.</p></div>' +
        '<div class="row" style="gap:10px;flex-wrap:nowrap">' + B.ilus.avatar('javier', 60) + '<div class="stack" style="gap:4px;flex:1"><b>Javier · Técnico en Cocina y Gastronomía</b><span class="small muted">Antes trabajó en la construcción. Busca su primer empleo en cocina en Linares o alrededores.</span></div></div>' +
        (diario ? '<div class="stack">' + diario + '</div>' : '');
      if (!s.fin) {
        h += '<div class="card pad stack"><div class="row between"><b>Semana ' + k + ' de 4 · reparte las horas</b><span class="chip' + (libre ? ' sand' : '') + '" aria-live="polite">' + (libre ? 'Te quedan ' + libre + ' h' : 'Las 10 h repartidas') + '</span></div>' +
          TAR.map(function (t) {
            return '<div class="row between" style="flex-wrap:nowrap;gap:10px;border-bottom:1px solid var(--line2);padding:6px 0"><span class="row" style="gap:8px;flex-wrap:nowrap">' + ic(t[2], 18) + '<span>' + esc(t[1]) + '</span></span>' +
              '<span class="stepper"><button type="button" class="iconbtn" data-menos="' + t[0] + '" aria-label="Quitar una hora a ' + esc(t[1]) + '"' + (s.h[t[0]] ? '' : ' disabled') + '>' + ic('minus', 16) + '</button><output aria-live="polite">' + s.h[t[0]] + '</output><button type="button" class="iconbtn" data-mas="' + t[0] + '" aria-label="Añadir una hora a ' + esc(t[1]) + '"' + (libre ? '' : ' disabled') + '>' + ic('plus', 16) + '</button></span></div>';
          }).join('') +
          '<div class="row"><button type="button" class="btn" data-vive' + (libre ? ' disabled' : '') + '>' + ic('play', 18) + 'Vivir la semana ' + k + '</button>' + (libre ? '<span class="small muted">Reparte las ' + HORAS + ' horas para continuar.</span>' : '') + '</div></div>';
      } else {
        var F = s.F;
        h += '<section class="card pad stack pop"><h4 style="margin:0">' + (F.exito ? 'Final: Javier avanza en un proceso de selección' : (F.ent || F.prueba ? 'Final: a Javier le llegaron oportunidades, pero no las aprovechó del todo' : 'Final: Javier aún no tiene una oportunidad clara')) + '</h4>' +
          '<p>' + (F.exito ? 'No es suerte: lo que ha hecho cada semana ha ido abriendo puertas.' : (F.ent || F.prueba ? 'Su búsqueda abrió puertas, pero llegó poco preparado al momento clave. Prueba otro reparto.' : 'No es que «no haya trabajo»: con otro reparto del tiempo, la historia habría sido distinta. Prueba de nuevo.')) + '</p>' +
          '<b>Lo que muestra tu reparto</b>' + B.checks(lecciones(F).map(function (l) { return { ok: l[0] === 'ok' ? true : (l[0] === 'ko' ? 'mal' : false), t: esc(l[1]) }; })) +
          '<div class="note t">' + ic('bulb', 18) + ' Ahora haz <b>tu</b> plan en la pestaña «Mi plan»: piensa qué reparto te conviene a ti.</div>' +
          '<div class="row"><button type="button" class="btn ghost" data-otra>' + ic('refresh', 18) + 'Repetir con otro reparto</button></div></section>';
      }
      B.repinta(z, '<div class="stack">' + h + '</div>');
    }
    z.onclick = function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.hasAttribute('data-mas')) { var k1 = b.getAttribute('data-mas'); if (suma(s.h) < HORAS) s.h[k1]++; B.guarda(); pinta(); var x = B.$('[data-mas="' + k1 + '"]', z); if (x && !x.disabled) x.focus(); else { var y = B.$('[data-menos="' + k1 + '"]', z); if (y) y.focus(); } }
      else if (b.hasAttribute('data-menos')) { var k2 = b.getAttribute('data-menos'); if (s.h[k2] > 0) s.h[k2]--; B.guarda(); pinta(); var x2 = B.$('[data-menos="' + k2 + '"]', z); if (x2 && !x2.disabled) x2.focus(); else { var y2 = B.$('[data-mas="' + k2 + '"]', z); if (y2) y2.focus(); } }
      else if (b.hasAttribute('data-vive')) {
        var k = s.sem.length + 1, hh = B.copia(s.h);
        s.sem.push({ h: hh, r: vive(k, hh, s.F) });
        if (k === 4) { s.fin = true; ctx.hecho(); }
        B.guarda(); pinta(); B.irA(B.$$('details', z).pop() || z);
      } else if (b.hasAttribute('data-otra')) { s.sem = []; s.h = vacia(); s.fin = false; s.F = {}; B.guarda(); pinta(); B.irA(z); }
    };
    pinta();
  };

  /* ================= Mi plan (pieza 8) ================= */
  var DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  var FRANJA = ['Mañana', 'Tarde'];
  var ACTS = ['Buscar y leer ofertas', 'Adaptar CV y carta', 'Enviar candidaturas', 'Contactar con empresas', 'Red de contactos', 'Red profesional digital', 'Formación', 'Preparar entrevistas', 'Registro y seguimiento', 'Servicio público de empleo'];
  var ESTADOS = ['Por enviar', 'Enviada', 'En proceso', 'Entrevista', 'Cerrada'];
  var OCULTO = ['red', 'rpd', 'auto', 'feria', 'fct'];
  var INDIC = ['Candidaturas enviadas', 'Candidaturas adaptadas', 'Empresas contactadas directamente', 'Contactos de mi red', 'Respuestas recibidas', 'Entrevistas y pruebas', 'Horas de formación'];
  function plan0() {
    var d = { obj: '', o1: '', o2: '', o3: '', can: [], acc: '', horas: '', cal: {}, emp: [{}, {}, {}], cand: [{}], ind: [], meta: '', rev: '', ajuste: '', mot: '' };
    var p2 = B.pieza(2), est = B.st.act.estratega;
    if (p2) d.obj = [p2.pu, p2.se && 'en ' + p2.se, p2.zo && '(' + p2.zo + ')'].filter(Boolean).join(' ');
    if (est && est.mios && est.mios.length) d.can = est.mios.slice();
    return d;
  }
  function cks8(d) {
    var N = B.norm, medible = function (t) { return /\d|una |dos |tres |cuatro |cinco |seis |siete |ocho |nueve |diez /.test(N(t) + ' ') && /semana|mes|dia|quincena|antes de|hasta el|cada|durante/.test(N(t)); };
    var objs = [d.o1, d.o2, d.o3].filter(function (o) { return B.palabras(o) >= 5 && medible(o); }).length;
    var celdas = Object.keys(d.cal).filter(function (k) { return d.cal[k]; }), dist = {}; celdas.forEach(function (k) { dist[d.cal[k]] = 1; });
    var emps = d.emp.filter(function (e) { return B.palabras(e.n) >= 1 && B.palabras(e.p) >= 3; }).length;
    var cands = d.cand.filter(function (c) { return B.palabras(c.e) >= 1 && B.palabras(c.s) >= 2; }).length;
    return [
      { ok: B.palabras(d.obj) >= 3, t: 'Objetivo profesional (puesto, sector y zona).' },
      { ok: objs >= 2, t: 'Al menos dos objetivos de búsqueda medibles y con plazo.' },
      { ok: d.can.length >= 2 && d.can.some(function (c) { return OCULTO.indexOf(c) >= 0; }) && B.palabras(d.acc) >= 10, t: 'Dos canales o más, alguno del mercado oculto, con acciones concretas.' },
      { ok: celdas.length >= 5 && Object.keys(dist).length >= 3, t: 'Calendario semanal con al menos cinco franjas y tres tareas distintas.' },
      { ok: emps >= 3, t: 'Tres empresas objetivo, con el motivo o cómo contactar.' },
      { ok: cands >= 1, t: 'Tablero con al menos una candidatura y su siguiente paso.' },
      { ok: d.ind.length >= 2 && /\d/.test(d.meta), t: 'Dos indicadores o más, con metas numéricas.' },
      { ok: B.palabras(d.rev) >= 2 && B.palabras(d.ajuste) >= 10, t: 'Cuándo revisarás el plan y qué cambiarás si no funciona.' },
      { ok: B.palabras(d.mot) >= 8, t: 'Cómo cuidarás tu motivación.' }];
  }
  B.act.miplan = function (z, cfg, ctx) {
    var d = B.pieza(8) || plan0(), CAN = B.CANALES || {};
    function guarda() { d.final = false; B.pieza(8, d); var c = B.$('#p8-ck', z); if (c) c.innerHTML = '<b>Revisión</b>' + B.checks(cks8(d)); }
    function tablero() {
      return '<div class="board">' + ESTADOS.map(function (e) {
        var cs = d.cand.filter(function (c) { return (c.st || 'Por enviar') === e && B.palabras(c.e) >= 1; });
        return '<div class="col"><h4>' + esc(e) + ' (' + cs.length + ')</h4>' + cs.map(function (c) { return '<div class="ap"><b>' + esc(c.e) + '</b><span class="small">' + esc(c.p || '') + (c.c ? ' · ' + esc(c.c) : '') + '</span>' + (c.s ? '<span class="small muted">' + ic('arrow', 14) + ' ' + esc(c.s) + '</span>' : '') + '</div>'; }).join('') + '</div>';
      }).join('') + '</div>';
    }
    function sec(n, t, html, ayuda) { return '<section class="card pad stack"><h4 style="margin:0">' + n + '. ' + esc(t) + '</h4>' + (ayuda ? '<p class="small muted" style="margin:0">' + ayuda + '</p>' : '') + html + '</section>'; }
    function pinta() {
      var h = '<div class="act-h"><h3>Mi plan de búsqueda · pieza 8 del dossier</h3><p>Une todo lo que has preparado en un plan para las próximas cuatro semanas. Los datos se quedan en este navegador; si quieres conservarlos, descarga tu dossier en PDF.</p></div><div class="side"><div class="main">';
      h += sec(1, 'Objetivos', B.campo('p8-obj', 'Mi objetivo profesional', d.obj, { help: 'Puesto, sector y zona (módulo 1).' }) +
        B.campo('p8-o1', 'Objetivo de búsqueda 1', d.o1, { ph: 'Ej.: enviar tres candidaturas adaptadas por semana a…' }) + B.campo('p8-o2', 'Objetivo de búsqueda 2', d.o2) + B.campo('p8-o3', 'Objetivo de búsqueda 3 (opcional)', d.o3), 'Concretos, medibles, con plazo y sobre tus acciones.');
      h += sec(2, 'Canales y acciones', '<div class="row" style="gap:6px">' + Object.keys(CAN).map(function (id) { var on = d.can.indexOf(id) >= 0; return '<button type="button" class="chip' + (on ? '' : ' sand') + '" data-can="' + id + '" aria-pressed="' + on + '" style="border:0;cursor:pointer">' + (on ? ic('tick', 14) + ' ' : '') + esc(CAN[id][0]) + '</button>'; }).join('') + '</div>' +
        B.campo('p8-acc', 'Qué haré en cada canal y con qué frecuencia', d.acc, { area: true, rows: 3 }), (B.st.act.estratega && B.st.act.estratega.mios && B.st.act.estratega.mios.length ? 'Hemos marcado los canales que elegiste en el módulo 3. ' : '') + 'Combina el mercado visible y el oculto.');
      h += sec(3, 'Calendario semanal', B.campo('p8-horas', 'Horas a la semana que dedicaré', d.horas, { type: 'number', ph: 'Ej.: 10' }) +
        '<div class="tbl"><table><thead><tr><th></th>' + FRANJA.map(function (f) { return '<th>' + f + '</th>'; }).join('') + '</tr></thead><tbody>' + DIAS.map(function (dd, i) {
          return '<tr><th scope="row">' + dd + '</th>' + FRANJA.map(function (f, j) { var k = i + '-' + j; return '<td><label class="sr" for="p8-cal-' + k + '">' + dd + ', ' + f.toLowerCase() + '</label><select id="p8-cal-' + k + '" data-cal="' + k + '"><option value="">—</option>' + ACTS.map(function (a) { return '<option' + (d.cal[k] === a ? ' selected' : '') + '>' + esc(a) + '</option>'; }).join('') + '</select></td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>', 'Elige una tarea para cada franja que vayas a dedicar a la búsqueda. Deja libres las demás.');
      h += sec(4, 'Empresas objetivo', d.emp.map(function (e, i) {
        return '<div class="cols2" style="align-items:end">' + B.campo('p8-en-' + i, 'Empresa ' + (i + 1), e.n, { ph: 'Nombre y localidad' }) + B.campo('p8-ep-' + i, 'Por qué me interesa y cómo contactar', e.p) + '</div>';
      }).join('') + '<div class="row"><button type="button" class="btn ghost sm" data-addemp>' + ic('plus', 16) + 'Añadir empresa</button></div>', 'Empresas que podrían contratarte aunque ahora no tengan ofertas publicadas.');
      h += sec(5, 'Tablero de candidaturas', d.cand.map(function (c, i) {
        return '<div class="card pad stack" style="background:var(--bg);gap:8px"><div class="cols2">' + B.campo('p8-ce-' + i, 'Empresa', c.e) + B.campo('p8-cp-' + i, 'Puesto', c.p) + '</div><div class="cols2">' + B.campo('p8-cc-' + i, 'Canal', c.c, { ph: 'Portal, autocandidatura, red…' }) + B.campo('p8-cf-' + i, 'Fecha de envío', c.f, { type: 'date' }) + '</div>' +
          '<div class="cols2"><div class="field"><label for="p8-cs-' + i + '">Estado</label><select id="p8-cs-' + i + '">' + ESTADOS.map(function (e) { return '<option' + ((c.st || 'Por enviar') === e ? ' selected' : '') + '>' + e + '</option>'; }).join('') + '</select></div>' + B.campo('p8-cn-' + i, 'Siguiente paso y fecha', c.s, { ph: 'Ej.: llamar el lunes para preguntar por el proceso' }) + '</div>' +
          (d.cand.length > 1 ? '<div class="row"><button type="button" class="btn ghost sm" data-delc="' + i + '">' + ic('trash', 16) + 'Quitar</button></div>' : '') + '</div>';
      }).join('') + '<div class="row"><button type="button" class="btn ghost sm" data-addc>' + ic('plus', 16) + 'Añadir candidatura</button></div><b>Vista de tablero</b><div id="p8-board">' + tablero() + '</div>', 'Registra cada candidatura con su estado y el siguiente paso. Si aún no has enviado ninguna, apunta las que vas a enviar.');
      h += sec(6, 'Indicadores y revisión', '<div class="row" style="gap:6px">' + INDIC.map(function (x) { var on = d.ind.indexOf(x) >= 0; return '<button type="button" class="chip' + (on ? '' : ' sand') + '" data-ind="' + esc(x) + '" aria-pressed="' + on + '" style="border:0;cursor:pointer">' + (on ? ic('tick', 14) + ' ' : '') + esc(x) + '</button>'; }).join('') + '</div>' +
        B.campo('p8-meta', 'Mis metas semanales para esos indicadores', d.meta, { area: true, rows: 2, ph: 'Ej.: 3 candidaturas adaptadas, 2 empresas visitadas, 2 contactos de mi red' }) +
        B.campo('p8-rev', 'Cuándo revisaré el plan', d.rev, { ph: 'Ej.: cada dos semanas, el viernes por la tarde' }) +
        B.campo('p8-ajuste', 'Qué cambiaré si no funciona', d.ajuste, { area: true, rows: 3, help: 'Usa el diagnóstico: si no me llaman…, si no paso entrevistas…, si no encuentro ofertas…' }), 'Elige qué medirás cada semana.');
      h += sec(7, 'Motivación y apoyo', B.campo('p8-mot', 'Qué haré para mantener la motivación y a quién pediré apoyo', d.mot, { area: true, rows: 3 }));
      h += '<div class="row"><button type="button" class="btn" data-ok8>' + ic('doc', 18) + 'Guardar en mi dossier</button></div><div class="fbz" aria-live="polite"></div></div><div class="aside"><div class="card pad" id="p8-ck"></div></div></div>';
      B.repinta(z, h);
      B.$('#p8-ck', z).innerHTML = '<b>Revisión</b>' + B.checks(cks8(d));
    }
    function campo(id, v) {
      var m;
      if ((m = id.match(/^p8-(obj|o1|o2|o3|acc|horas|meta|rev|ajuste|mot)$/))) d[m[1]] = v;
      else if ((m = id.match(/^p8-e([np])-(\d+)$/))) d.emp[+m[2]][m[1]] = v;
      else if ((m = id.match(/^p8-c([epcfsn])-(\d+)$/))) { var K = { e: 'e', p: 'p', c: 'c', f: 'f', s: 'st', n: 's' }; d.cand[+m[2]][K[m[1]]] = v; var bd = B.$('#p8-board', z); if (bd) bd.innerHTML = tablero(); }
      else if ((m = id.match(/^p8-cal-(\d-\d)$/))) d.cal[m[1]] = v;
      else return;
      guarda();
    }
    z.oninput = function (e) { if (e.target.id && e.target.tagName !== 'SELECT') campo(e.target.id, e.target.value); };
    z.onchange = function (e) { if (e.target.id && e.target.tagName === 'SELECT') campo(e.target.id, e.target.value); };
    z.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-can')) { var id = b.getAttribute('data-can'), p = d.can.indexOf(id); if (p >= 0) d.can.splice(p, 1); else d.can.push(id); guarda(); pinta(); var nb = B.$('[data-can="' + id + '"]', z); if (nb) nb.focus(); }
      else if (b.hasAttribute('data-ind')) { var x = b.getAttribute('data-ind'), q = d.ind.indexOf(x); if (q >= 0) d.ind.splice(q, 1); else d.ind.push(x); guarda(); pinta(); var ni = B.$('[data-ind="' + x + '"]', z); if (ni) ni.focus(); }
      else if (b.hasAttribute('data-addemp')) { if (d.emp.length < 10) d.emp.push({}); guarda(); pinta(); var ne = B.$('#p8-en-' + (d.emp.length - 1), z); if (ne) ne.focus(); }
      else if (b.hasAttribute('data-addc')) { if (d.cand.length < 15) d.cand.push({}); guarda(); pinta(); var nc = B.$('#p8-ce-' + (d.cand.length - 1), z); if (nc) nc.focus(); }
      else if (b.hasAttribute('data-delc')) { d.cand.splice(+b.getAttribute('data-delc'), 1); guarda(); pinta(); }
      else if (b.hasAttribute('data-ok8')) {
        var mal = cks8(d).filter(function (c) { return !c.ok; });
        d.final = mal.length === 0; B.pieza(8, d); B.pintaBarra();
        B.$('.fbz', z).innerHTML = d.final ? B.hecho('Pieza 8 guardada. Tu dossier de empleabilidad está casi listo: revísalo y descárgalo en PDF.') : B.fb('mid', 'Guardado como borrador.', 'Te falta: ' + mal.map(function (c) { return c.t.toLowerCase(); }).join(' '));
        if (d.final) ctx.hecho();
      }
    };
    pinta();
  };
  B.vistaPieza = B.vistaPieza || {};
  B.vistaPieza[8] = function (d) {
    var CAN = B.CANALES || {}, P = function (t, v) { return v ? '<div><b>' + esc(t) + '</b><br>' + esc(v).replace(/\n/g, '<br>') + '</div>' : ''; };
    var cal = DIAS.map(function (dd, i) { var c = FRANJA.map(function (f, j) { return d.cal && d.cal[i + '-' + j] ? f + ': ' + d.cal[i + '-' + j] : ''; }).filter(Boolean); return c.length ? '<li>' + dd + ' · ' + esc(c.join(' · ')) + '</li>' : ''; }).join('');
    var emp = (d.emp || []).filter(function (e) { return e.n; }).map(function (e) { return '<li><b>' + esc(e.n) + '</b>' + (e.p ? ': ' + esc(e.p) : '') + '</li>'; }).join('');
    var cand = (d.cand || []).filter(function (c) { return c.e; }).map(function (c) { return '<tr><td>' + esc(c.e) + '</td><td>' + esc(c.p || '') + '</td><td>' + esc(c.c || '') + '</td><td>' + esc(c.f ? c.f.split('-').reverse().join('/') : '') + '</td><td>' + esc(c.st || 'Por enviar') + '</td><td>' + esc(c.s || '') + '</td></tr>'; }).join('');
    return '<div class="stack" style="gap:8px">' + P('Objetivo profesional', d.obj) +
      ([d.o1, d.o2, d.o3].filter(Boolean).length ? '<div><b>Objetivos de búsqueda</b><ul>' + [d.o1, d.o2, d.o3].filter(Boolean).map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul></div>' : '') +
      ((d.can || []).length ? '<div><b>Canales</b><br>' + d.can.map(function (c) { return esc(CAN[c] ? CAN[c][0] : c); }).join(' · ') + '</div>' : '') + P('Acciones por canal', d.acc) +
      (cal ? '<div><b>Calendario semanal' + (d.horas ? ' (' + esc(d.horas) + ' h)' : '') + '</b><ul>' + cal + '</ul></div>' : '') +
      (emp ? '<div><b>Empresas objetivo</b><ul>' + emp + '</ul></div>' : '') +
      (cand ? '<div class="avoid"><b>Tablero de candidaturas</b><div class="tbl"><table><thead><tr><th>Empresa</th><th>Puesto</th><th>Canal</th><th>Fecha</th><th>Estado</th><th>Siguiente paso</th></tr></thead><tbody>' + cand + '</tbody></table></div></div>' : '') +
      ((d.ind || []).length ? '<div><b>Indicadores</b><br>' + d.ind.map(esc).join(' · ') + '</div>' : '') + P('Metas semanales', d.meta) + P('Revisión del plan', d.rev) + P('Qué cambiaré si no funciona', d.ajuste) + P('Motivación y apoyo', d.mot) + '</div>';
  };
})();
