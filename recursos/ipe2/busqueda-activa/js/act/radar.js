/* M2 · Radar de oportunidades (casos por perfil) y ficha de investigación del propio sector. */
(function () {
  'use strict';
  var B = window.BAE, esc = B.esc, ic = B.ic;
  var CAT = ['Encaja ya', 'Encaja con un paso más', 'No encaja ahora'];
  var PERFILES = [
    { quien: 'nadia', prio: 'Quiere estabilidad y prefiere quedarse en su provincia.', ops: [
      { t: 'Técnica de rayos en una clínica privada de traumatología de su ciudad. Jornada completa.', c: 0, fb: 'Su título es justo el que se pide, y está en su zona.' },
      { t: 'Bolsa de empleo temporal del servicio de salud para técnicos superiores en imagen para el diagnóstico.', c: 0, fb: 'Puede inscribirse si cumple las bases de la convocatoria. Es compatible con trabajar en el sector privado y encaja con su deseo de estabilidad a medio plazo.' },
      { t: 'Comercial técnica de equipos de radiología para una empresa distribuidora. Se pide carné de conducir y disponibilidad para viajar.', c: 1, fb: 'Es una salida menos conocida de su título: su conocimiento técnico es un valor para asesorar a clínicas. Le faltaría el carné, y tendría que valorar si le compensan los viajes.' },
      { t: 'Técnica de radioterapia en un hospital. Requisito: título de Técnico Superior en Radioterapia y Dosimetría.', c: 2, fb: 'Pide otro título de la misma familia. No encaja ahora, aunque podría ser una especialización futura.' },
      { t: 'Técnica de imagen en un hospital de Alemania, con curso de alemán pagado antes de incorporarse. Publicada en EURES.', c: 1, fb: 'Encaja con su título, pero exige aprender el idioma e irse fuera, algo que choca con su prioridad de quedarse en la provincia.' }], mejor: [0, 1],
      prioFb: 'La clínica de su ciudad le da experiencia ya, y la bolsa pública trabaja su objetivo de estabilidad. Las dos son compatibles.' },
    { quien: 'ivan', prio: 'Necesita su primer empleo de lo suyo pronto; acepta cualquier horario.', ops: [
      { t: 'Auxiliar administrativo en una gestoría. Se valora experiencia, pero se ofrece formación en el puesto.', c: 0, fb: 'La experiencia es valorable, no obligatoria, y además ofrecen formación. Es una buena puerta de entrada.' },
      { t: 'Técnico de nóminas. Requisito obligatorio: tres años de experiencia en un puesto similar.', c: 2, fb: 'No cumple un requisito obligatorio. Mejor apuntarlo como meta a medio plazo que gastar energía ahora.' },
      { t: 'Administrativo en las oficinas regionales de la cadena de supermercados donde trabajó tres veranos. No hay oferta publicada.', c: 0, fb: 'Conoce la empresa y tiene contactos dentro: es el mercado oculto. Una autocandidatura bien dirigida tiene muchas posibilidades.' },
      { t: 'Oposición a auxiliar administrativo de un ayuntamiento cercano. Plazo de solicitudes abierto; el examen será en unos meses.', c: 1, fb: 'Su título le permite presentarse si cumple los requisitos de las bases, pero necesita preparar el temario. Es compatible con trabajar mientras tanto.' },
      { t: 'Teleoperador de ventas desde casa. Solo comisiones, sin sueldo fijo; «ingresos ilimitados».', c: 2, fb: 'No tiene relación con su objetivo y las condiciones son poco claras. En el módulo 4 aprenderás a detectar estas señales.' }], mejor: [0, 2],
      prioFb: 'La gestoría y la autocandidatura en la empresa que ya le conoce son las vías más rápidas hacia su primer empleo de lo suyo. La oposición puede ir en paralelo.' },
    { quien: 'lucia', prio: 'Sin experiencia. Le gustan las personas mayores y no le importa trabajar a turnos.', ops: [
      { t: 'Técnica en cuidados en una residencia de mayores. Turnos rotativos, incluidos algunos fines de semana.', c: 0, fb: 'Su título es el requerido y acepta turnos, que son lo normal en el sector.' },
      { t: 'Técnica en cuidados en un centro de día. Se valora un curso de atención a personas con alzhéimer.', c: 0, fb: 'Cumple lo obligatorio. Lo valorable es un extra: puede presentarse ya y anotar ese curso en su plan de formación.' },
      { t: 'Enfermera de planta en un hospital.', c: 2, fb: 'Exige el grado universitario en Enfermería. La técnica en cuidados colabora con el equipo de enfermería, pero no la sustituye.' },
      { t: 'Bolsa de empleo del servicio de salud para técnicos en cuidados auxiliares de enfermería.', c: 0, fb: 'Puede inscribirse si cumple las bases. Es compatible con trabajar en una residencia mientras espera un llamamiento.' },
      { t: 'Técnica en cuidados en una residencia de Francia, con contrato estable. Se pide francés de nivel intermedio.', c: 1, fb: 'Encaja con su perfil, pero necesita un nivel de idioma que ahora no tiene.' }], mejor: [0, 3],
      prioFb: 'La residencia le da experiencia inmediata y la bolsa pública abre un camino a medio plazo. El centro de día también es una buena opción.' },
    { quien: 'malak', prio: 'Prefiere teletrabajo y le atrae trabajar en Europa. Tiene inglés de nivel B1.', ops: [
      { t: 'Desarrolladora front-end júnior en remoto para una agencia digital de Valencia.', c: 0, fb: 'Puesto júnior, de su perfil y en teletrabajo: encaja con sus prioridades.' },
      { t: 'Desarrolladora web en una empresa de los Países Bajos, en inglés. Se pide nivel B2. Publicada en EURES.', c: 1, fb: 'Encaja con su perfil y con su deseo de trabajar en Europa, pero le falta subir un nivel de inglés.' },
      { t: 'Ingeniera de datos sénior. Cinco años de experiencia obligatorios.', c: 2, fb: 'Es otro perfil y otro nivel de experiencia. No le conviene ahora.' },
      { t: 'Hacer la web de la tienda de una vecina, cobrando por el trabajo.', c: 0, fb: 'Le da portfolio y experiencia real por cuenta propia. Si empieza a hacerlo de forma habitual, tendrá que informarse sobre el alta como autónoma.' },
      { t: 'Técnica de soporte informático en un hospital de su ciudad, presencial.', c: 1, fb: 'Es de su familia profesional, aunque no de desarrollo, y es presencial. Puede ser un buen plan B si cede en el teletrabajo.' }], mejor: [0, 3],
      prioFb: 'El puesto júnior en remoto encaja con todo lo que busca, y la web para la vecina le da un proyecto real que enseñar. Mientras, puede subir su inglés para la oferta europea.' }];

  B.act.radar = function (z, cfg, ctx) {
    var s = B.estado('radar', { p: 0, r: {}, pr: {}, pts: 0, fin: false });
    function render() {
      if (s.fin) return resumen();
      var P = PERFILES[s.p], G = B.datos.gente[P.quien], r = s.r[s.p] || {};
      var hechas = Object.keys(r).length;
      B.repinta(z, '<div class="act-h"><h3>Radar de oportunidades · perfil ' + (s.p + 1) + ' de ' + PERFILES.length + '</h3><p>¿Encaja cada oportunidad con este perfil? Después, elige las dos que recomendarías primero.</p></div>' +
        '<div class="card pad row" style="flex-wrap:nowrap;gap:16px">' + B.ilus.avatar(P.quien, 84) + '<div class="stack" style="gap:4px"><b>' + esc(G.nombre) + ', ' + G.edad + ' años · ' + esc(G.ciclo) + '</b><span class="small">' + esc(G.sit) + '</span><span class="small"><b>Prioridades:</b> ' + esc(P.prio) + '</span></div></div>' +
        '<div class="stack">' + P.ops.map(function (o, i) {
          var v = r[i];
          return '<div class="card pad stack" style="gap:10px"><span>' + esc(o.t) + '</span><span class="seg" role="group" aria-label="¿Encaja?">' + CAT.map(function (c, k) {
            return '<button type="button" data-op="' + i + '" data-c="' + k + '" aria-pressed="' + (v === k) + '"' + (v !== undefined ? ' disabled' : '') + ' class="' + (v !== undefined && k === o.c ? 'ok' : (v === k ? 'ko' : '')) + '">' + c + '</button>';
          }).join('') + '</span>' + (v !== undefined ? B.fb(v === o.c ? 'ok' : 'ko', v === o.c ? 'Bien visto.' : 'Mejor: «' + CAT[o.c] + '».', esc(o.fb)) : '') + '</div>';
        }).join('') + '</div>' +
        (hechas === P.ops.length ? prioriza(P) : '<p class="small muted">' + hechas + ' de ' + P.ops.length + ' valoradas.</p>'));
    }
    function prioriza(P) {
      var pr = s.pr[s.p];
      return '<div class="card pad stack fade-in"><b>¿Qué dos oportunidades le recomendarías a ' + esc(B.datos.gente[P.quien].nombre) + ' que moviera primero?</b><div class="pick">' + P.ops.map(function (o, i) {
        var sel = pr ? pr.indexOf(i) >= 0 : false, cls = pr ? (P.mejor.indexOf(i) >= 0 ? ' ok' : (sel ? ' ko' : '')) : '';
        return '<button type="button" class="opt' + cls + '" data-pr="' + i + '" aria-pressed="' + sel + '"' + (pr ? ' disabled' : '') + '><span class="l">' + (i + 1) + '</span><span>' + esc(o.t) + '</span></button>';
      }).join('') + '</div>' + (pr ? B.fb(P.mejor.every(function (m) { return pr.indexOf(m) >= 0; }) ? 'ok' : 'mid', 'Una propuesta razonable:', esc(P.prioFb)) +
        '<div class="row"><button type="button" class="btn" data-sigp>' + (s.p < PERFILES.length - 1 ? 'Siguiente perfil' : 'Ver resultado') + ic('arrow', 18) + '</button></div>'
        : '<div class="row"><button type="button" class="btn sm" data-okpr>Comprobar mi elección</button></div>') + '</div>';
    }
    function resumen() {
      var total = PERFILES.reduce(function (a, P) { return a + P.ops.length; }, 0);
      B.repinta(z, '<div class="act-h"><h3>Radar de oportunidades</h3></div>' + B.hecho('Has valorado ' + total + ' oportunidades para cuatro perfiles. Acertaste ' + s.pts + ' de ' + total + '.') +
        '<div class="card pad stack"><b>Lo que te llevas</b><ul><li>Un requisito <b>obligatorio</b> que no cumples suele descartar; uno <b>valorable</b>, no.</li><li>Las oportunidades <b>no publicadas</b> también cuentan: empresas que ya te conocen, autocandidaturas.</li><li>Empleo <b>público y privado</b> se pueden combinar.</li><li>Lo que «encaja con un paso más» es una pista para tu <b>plan de formación</b>.</li></ul>' +
        '<div class="row"><button type="button" class="btn ghost sm" data-reset>' + ic('refresh', 16) + 'Repetir</button></div></div>');
    }
    z.onclick = function (e) {
      var b;
      if ((b = e.target.closest('[data-op]'))) {
        var i = +b.getAttribute('data-op'), k = +b.getAttribute('data-c'); s.r[s.p] = s.r[s.p] || {};
        if (s.r[s.p][i] !== undefined) return;
        s.r[s.p][i] = k; if (k === PERFILES[s.p].ops[i].c) s.pts++; B.guarda(); render();
        var nb = B.$('[data-op="' + i + '"][data-c="' + k + '"]', z); if (nb) nb.closest('.card').scrollIntoView({ block: 'nearest' });
      } else if ((b = e.target.closest('[data-pr]'))) {
        b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
        var sel = B.$$('[data-pr][aria-pressed="true"]', z);
        if (sel.length > 2) { b.setAttribute('aria-pressed', 'false'); B.toast('Elige solo dos'); }
      } else if (e.target.closest('[data-okpr]')) {
        var el = B.$$('[data-pr][aria-pressed="true"]', z).map(function (x) { return +x.getAttribute('data-pr'); });
        if (el.length !== 2) { B.toast('Elige dos oportunidades'); return; }
        s.pr[s.p] = el; B.guarda(); render();
      } else if (e.target.closest('[data-sigp]')) {
        if (s.p < PERFILES.length - 1) s.p++; else { s.fin = true; ctx.hecho(); }
        B.guarda(); render(); B.irA(z);
      } else if (e.target.closest('[data-reset]')) {
        s.p = 0; s.r = {}; s.pr = {}; s.pts = 0; s.fin = false; B.guarda(); render();
      }
    };
    render();
  };

  /* Ficha de investigación del propio sector, con fuentes reales */
  var CAMPOS = [
    ['tit', 'Mi título', 'Por ejemplo: Técnico en Cuidados Auxiliares de Enfermería', false],
    ['ocu', 'Ocupaciones o puestos a los que me abre mi título (al menos 4, separados por comas)', 'Búscalos en la ficha de tu título en TodoFP.', true],
    ['emp', 'Empresas u organismos de mi zona donde podría trabajar (al menos 5)', 'Nombres reales de tu entorno: clínicas, talleres, ayuntamientos, hoteles…', true],
    ['can', '¿Dónde publican sus ofertas o cómo seleccionan?', 'Su web, un portal, el servicio de empleo, una ETT, el boletín oficial, por contactos…', true],
    ['req', 'Requisitos que más se repiten en cinco ofertas reales de mi sector', 'Lee cinco ofertas y anota lo que se repite: formación, idiomas, carné, programas, competencias…', true],
    ['ten', 'Un cambio o tendencia de mi sector, con su fuente y su fecha', 'Por ejemplo, de un informe del servicio público de empleo. Escribe quién lo dice y de cuándo es.', true],
    ['for', 'Formación que me convendría añadir', 'Lo que piden las ofertas y aún no tienes.', true],
    ['fue', 'Fuentes que he consultado (nombre o enlace)', '', true]];
  var LINKS = [
    { t: 'TodoFP: tu título y sus salidas', u: 'https://www.todofp.es/orientacion-profesional.html' },
    { t: 'SEPE: informes del mercado de trabajo', u: 'https://www.sepe.es/HomeSepe/que-es-el-sepe/comunicacion-institucional/publicaciones/publicaciones-oficiales/listado-pub-mercado-trabajo.html' },
    { t: 'INE: Encuesta de Población Activa', u: 'https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736176918&menu=ultiDatos&idp=1254735976595' },
    { t: 'Servicio Andaluz de Empleo', u: 'https://www.juntadeandalucia.es/organismos/sae.html' },
    { t: 'Empléate (portal público de ofertas)', u: 'https://www.empleate.gob.es' }];
  function lista(t) { return String(t || '').split(/[,;\n]+/).map(function (x) { return x.trim(); }).filter(function (x) { return x.length > 2; }).length; }
  B.act.ficha = function (z, cfg, ctx) {
    var s = B.estado('ficha', {});
    var br = B.estado('brujula', {});
    if (!s.tit && br.ciclo) s.tit = br.ciclo;
    function cks() {
      return [
        { ok: !!s.tit && B.palabras(s.tit) >= 2, t: 'Indicas tu título.' },
        { ok: lista(s.ocu) >= 4, t: 'Al menos cuatro ocupaciones (llevas ' + lista(s.ocu) + ').' },
        { ok: lista(s.emp) >= 5, t: 'Al menos cinco empresas u organismos (llevas ' + lista(s.emp) + ').' },
        { ok: B.palabras(s.can) >= 5, t: 'Explicas dónde publican o cómo seleccionan.' },
        { ok: lista(s.req) >= 3, t: 'Al menos tres requisitos que se repiten.' },
        { ok: /20\d\d|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre/.test(B.norm(s.ten)) && /sepe|ine|servicio|ministerio|informe|observatorio|junta|camara|colegio|asociacion|http/.test(B.norm(s.ten)), t: 'La tendencia tiene fuente y fecha.' },
        { ok: B.palabras(s.for) >= 3, t: 'Propones formación concreta.' },
        { ok: /http|www|\.es|\.gob|sepe|ine|todofp|junta|eures|empleate/.test(B.norm(s.fue)), t: 'Citas fuentes reales.' }];
    }
    function pinta() {
      B.repinta(z, '<div class="act-h"><h3>Investiga tu sector</h3><p>Usa fuentes reales. No inventes datos: si no encuentras algo, escribe «no lo he encontrado» y dónde has buscado.</p></div>' +
        '<div class="side"><div class="main card pad stack">' + CAMPOS.map(function (c) { return B.campo('f-' + c[0], c[1], s[c[0]], { area: c[3], rows: 3, help: c[2] }); }).join('') +
        '<div class="row"><button type="button" class="btn" data-fok>' + ic('check', 18) + 'Revisar mi ficha</button></div><div class="fbz" aria-live="polite"></div></div>' +
        '<div class="aside"><div class="card pad stack"><b>Fuentes para empezar</b>' + LINKS.map(function (l) { return '<a class="small" href="' + l.u + '" target="_blank" rel="noopener">' + ic('link', 14) + ' ' + esc(l.t) + '<span class="sr"> (se abre en otra pestaña)</span></a>'; }).join('') +
        '<span class="small muted">Las webs oficiales cambian a menudo. Si un enlace falla, busca la página desde la portada del organismo.</span></div><div class="card pad" id="f-ck"></div></div></div>');
      B.$('#f-ck', z).innerHTML = '<b>Tu ficha</b>' + B.checks(cks());
    }
    z.oninput = function (e) {
      var id = e.target.id || ''; if (id.indexOf('f-') !== 0) return;
      s[id.slice(2)] = e.target.value; B.guarda(); B.$('#f-ck', z).innerHTML = '<b>Tu ficha</b>' + B.checks(cks());
    };
    z.onclick = function (e) {
      if (!e.target.closest('[data-fok]')) return;
      var c = cks(), mal = c.filter(function (x) { return !x.ok; });
      B.$('.fbz', z).innerHTML = mal.length === 0 ? B.hecho('Ficha completa. La usarás en el módulo 3 para elegir tus canales y en el 10 para tu plan.') :
        B.fb(mal.length <= 2 ? 'mid' : 'ko', 'Te falta poco.', 'Completa: ' + mal.map(function (x) { return x.t.toLowerCase(); }).join('; ') + '.');
      if (mal.length === 0) ctx.hecho();
    };
    pinta();
  };
})();
