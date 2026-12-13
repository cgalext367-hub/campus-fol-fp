/* M8 · Un día en Recursos Humanos: lado de selección (preselección y observación de una dinámica) y lado candidato (prueba profesional, psicotécnicos y dinámica). */
(function () {
  'use strict';
  var B = window.BAE, esc = B.esc, ic = B.ic;
  var DEC = ['Pasa a la prueba', 'En reserva', 'No pasa'];
  var VAC = { p: 'Técnico/a de mantenimiento de vehículos', ob: ['Título de Técnico en Electromecánica de Vehículos Automóviles', 'Carné de conducir B (para mover y probar vehículos)'], va: ['Experiencia con vehículos híbridos', 'Disponibilidad sábados alternos'] };
  var CANDS = [
    { n: 'Raúl M.', ini: 'RM', col: '#E6EEFB', d: ['Técnico en Electromecánica de Vehículos Automóviles.', 'Carné B.', 'Formación en empresa en un taller oficial: mantenimiento de híbridos.', 'CV adaptado a la oferta; carta genérica que no nombra el taller.'], ok: [0],
      fb: 'Cumple los dos requisitos obligatorios y tiene lo valorable. La carta genérica no le descarta: el CV ya muestra lo importante. En la entrevista se verá su interés real.' },
    { n: 'Daniela P.', ini: 'DP', col: '#F6E6EC', d: ['Técnica en Carrocería.', 'Carné B.', 'Dos años de experiencia en chapa y pintura.', 'Carta muy personalizada: conoce el taller y su clientela.'], ok: [2, 1],
      fb: 'Tiene experiencia y una carta excelente, pero no el título que se pide como obligatorio: es otro perfil profesional. Lo profesional es no pasarla a esta prueba; guardarla en reserva para una futura vacante de carrocería también es razonable.' },
    { n: 'Óscar L.', ini: 'OL', col: '#E3F2E9', d: ['Técnico en Electromecánica de Vehículos Automóviles.', 'Sin carné: tiene el examen práctico dentro de un mes.', 'Proyecto final sobre diagnosis de averías eléctricas, muy bien documentado.', 'Disponible sábados alternos.'], ok: [1],
      fb: 'Tiene un perfil técnico muy bueno, pero le falta un requisito obligatorio que necesitará desde el primer día. Lo razonable es dejarle en reserva y volver a contactar cuando tenga el carné.' }];
  var DINAMICA = {
    ctx: '<b>Dinámica de grupo observada.</b> Cuatro candidatos deben organizar en 20 minutos una jornada de puertas abiertas del taller con 300 € de presupuesto. Esto es lo que dicen.',
    items: [
      { tipo: 'clasifica', q: '¿Qué muestra cada intervención?', cats: ['Organiza y orienta al resultado', 'Escucha e integra', 'Aporta ideas', 'Bloquea o impone'],
        items: [
          { t: 'Marta: «Tenemos veinte minutos. Propongo diez para ideas, cinco para el presupuesto y cinco para cerrar.»', c: 0, fb: 'Estructura el trabajo y gestiona el tiempo.' },
          { t: 'Hugo: «Lo mejor es un sorteo de una revisión gratis. Ya está, no hace falta pensar más.»', c: 3, fb: 'Aporta una idea, pero cierra el debate sin escuchar.' },
          { t: 'Nerea: «Iker, no te hemos oído aún. ¿Qué harías tú?»', c: 1, fb: 'Integra a quien no participa.' },
          { t: 'Iker: «Podríamos hacer talleres de diez minutos: cómo revisar la presión de los neumáticos o qué luces del salpicadero son urgentes.»', c: 2, fb: 'Idea concreta y útil para el público.' },
          { t: 'Nerea: «Me gusta lo de Iker y el sorteo de Hugo: los talleres atraen y el sorteo recoge contactos.»', c: 1, fb: 'Escucha, combina propuestas y construye sobre ellas.' },
          { t: 'Hugo: «Eso de los talleres es una tontería, nadie va a venir.»', c: 3, fb: 'Descalifica sin argumentos.' }] },
      { tipo: 'elige', multi: true, q: 'Como observador, ¿a quiénes pasarías a la siguiente fase?', opciones: [
        { t: 'Marta', ok: true, fb: 'Organiza y orienta al grupo hacia el resultado.' },
        { t: 'Nerea', ok: true, fb: 'Escucha, integra y construye acuerdos.' },
        { t: 'Iker', ok: true, fb: 'Habló poco, pero cuando lo hizo aportó una idea concreta y valiosa.' },
        { t: 'Hugo', ok: false, fb: 'Tiene iniciativa, pero impone y descalifica: dos conductas que restan mucho en una dinámica.' }] }]
  };
  var BANDEJA = [
    { tipo: 'clasifica', etq: 'Prueba profesional', ctx: 'Es tu primer día como técnico/a en una empresa. Son las 8:00 y tienes estas tareas. Tu responsable vuelve a las 10:00.',
      q: 'Clasifica cada tarea: ¿la haces ya, la planificas para hoy o la consultas con tu responsable?', cats: ['Ya', 'Hoy, planificada', 'Consultar antes'],
      items: [
        { t: 'Un cliente o paciente espera en recepción con cita a las 8:00.', c: 0, fb: 'Una persona esperando con cita es la prioridad.' },
        { t: 'Hay un charco de aceite o de agua en el suelo de la zona de trabajo.', c: 0, fb: 'La seguridad va primero: señalízalo o límpialo de inmediato.' },
        { t: 'Revisar el correo de bienvenida con las normas internas.', c: 1, fb: 'Importante, pero puede esperar a un hueco de la mañana.' },
        { t: 'Un proveedor llama ofreciendo un descuento si se firma hoy un pedido.', c: 2, fb: 'No tienes autoridad para comprometer a la empresa: consulta.' },
        { t: 'Ordenar el material del puesto para la tarde.', c: 1, fb: 'Planificable.' },
        { t: 'Un compañero te pide que firmes un registro de una tarea que no has hecho tú.', c: 2, fb: 'No firmes lo que no has hecho; plantéalo a tu responsable.' }] },
    { tipo: 'escribe', etq: 'Prueba profesional', q: 'Tu responsable vuelve. Explícale en tres o cuatro líneas qué has hecho y qué necesitas que decida.',
      checks: [{ re: 'recepcion|cita|cliente|paciente|atendi', si: 'Informas de lo urgente que atendiste.', no: 'Cuenta lo que hiciste primero.' }, { re: 'proveedor|pedido|firm|registro|decid|consult', si: 'Le planteas lo que debe decidir.', no: 'Indica qué asuntos necesitan su decisión.' }],
      modelo: '«He atendido a la persona con cita de las 8:00 y he señalizado y limpiado el charco del taller. Quedan pendientes de tu decisión el descuento que ofrece el proveedor si firmamos hoy y un registro que me pidieron firmar de una tarea que no hice yo. Esta tarde ordeno el material y leo las normas.»' }];
  /* Figuras para el razonamiento abstracto */
  function caja(pos, extra) {
    var P = [[8, 8], [32, 8], [32, 32], [8, 32]], p = P[pos];
    return '<svg width="46" height="46" viewBox="0 0 40 40" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="4" fill="#fff" stroke="#1E2330" stroke-width="2"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#B8401A"/>' + (extra || '') + '</svg>';
  }
  function serieAbs() { return '<span class="row" style="gap:8px">' + caja(0) + caja(1) + caja(2) + '<b style="font-size:1.6rem">?</b></span>'; }
  var PSICO = [
    { tipo: 'elige', etq: 'Numérico', q: 'Continúa la serie: 3, 6, 11, 18, 27, …', opciones: [{ t: '38', ok: true, fb: 'Las diferencias son +3, +5, +7, +9: la siguiente es +11.' }, { t: '36', fb: 'Fíjate en la diferencia entre cada número y el anterior.' }, { t: '39', fb: 'Casi: la diferencia crece de dos en dos.' }, { t: '35', fb: 'Calcula las diferencias: 3, 5, 7, 9…' }] },
    { tipo: 'elige', etq: 'Numérico', q: 'Continúa la serie: 2, 6, 3, 9, 6, 18, …', opciones: [{ t: '15', ok: true, fb: 'Se alterna: ×3 y −3. Después de 18 toca restar 3.' }, { t: '54', fb: 'Multiplicar por 3 tocaba en el paso anterior; ahora se resta.' }, { t: '9', fb: 'Busca dos operaciones que se alternan.' }, { t: '21', fb: 'No se suma 3: se resta.' }] },
    { tipo: 'elige', etq: 'Verbal', q: '«Termómetro» es a «temperatura» como «báscula» es a…', opciones: [{ t: 'peso', ok: true, fb: 'Cada instrumento con la magnitud que mide.' }, { t: 'balanza', fb: 'Es otro instrumento, no lo que se mide.' }, { t: 'kilo', fb: 'Es una unidad, no la magnitud.' }, { t: 'farmacia', fb: 'Es un lugar donde puede haber báscula.' }] },
    { tipo: 'elige', etq: 'Lógico', q: 'Todas las personas del turno de mañana han hecho el curso de seguridad. Lola no ha hecho el curso. Por tanto…', opciones: [{ t: 'Lola no está en el turno de mañana.', ok: true, fb: 'Si estuviera, habría hecho el curso.' }, { t: 'Lola está en el turno de tarde.', fb: 'Solo sabemos que no está en el de mañana; podría tener otro turno.' }, { t: 'Lola hará el curso pronto.', fb: 'No se deduce de los datos.' }, { t: 'No se puede concluir nada.', fb: 'Sí se puede: no está en el turno de mañana.' }] },
    { tipo: 'elige', etq: 'Atención', q: '¿Cuántas parejas son idénticas?<br><code>AX-3471 · AX-3471</code><br><code>BT-8820 · BT-8802</code><br><code>KL-0093 · KL-0093</code><br><code>MR-5516 · MR-5561</code><br><code>ZQ-7704 · ZQ-7704</code>', opciones: [{ t: '3', ok: true, fb: 'Son distintas BT-8820/8802 y MR-5516/5561: hay tres idénticas.' }, { t: '2', fb: 'Revisa de nuevo la última pareja.' }, { t: '4', fb: 'Compara los dos últimos dígitos de cada pareja.' }, { t: '5', fb: 'Hay dos parejas con cifras cambiadas de orden.' }] },
    { tipo: 'elige', etq: 'Abstracto', q: '¿Qué figura sigue? ' + serieAbs(), opciones: [{ t: caja(3), ok: true, fb: 'El punto recorre las esquinas en el sentido de las agujas del reloj.' }, { t: caja(0), fb: 'Volvería al inicio sin pasar por la última esquina.' }, { t: caja(1), fb: 'Esa posición ya la ocupó.' }, { t: caja(2), fb: 'El punto no se queda quieto.' }] },
    { tipo: 'elige', etq: 'Numérico', q: 'Una pieza cuesta 12 €. Con un 25 % de descuento, ¿cuánto cuestan 3 piezas?', opciones: [{ t: '27 €', ok: true, fb: '12 € × 0,75 = 9 €; 9 € × 3 = 27 €.' }, { t: '33 €', fb: 'Parece que has descontado 1 € por pieza. El 25 % de 12 € son 3 €: cada pieza cuesta 9 €.' }, { t: '9 €', fb: 'Ese es el precio de una pieza.' }, { t: '24 €', fb: 'El descuento sería del 33 %.' }] },
    { tipo: 'elige', etq: 'Verbal', q: '¿Qué palabra no encaja con las demás?', opciones: [{ t: 'Destornillador', ok: true, fb: 'Las demás son instrumentos de medida; el destornillador no mide.' }, { t: 'Calibre', fb: 'Mide: es un instrumento de medida.' }, { t: 'Termómetro', fb: 'Mide la temperatura.' }, { t: 'Cronómetro', fb: 'Mide el tiempo.' }] }];
  var DIN_CAND = [
    { tipo: 'elige', etq: 'Dinámica', q: 'Empieza la dinámica y nadie toma la iniciativa. Hay un silencio incómodo.', opciones: [
      { t: 'Propones cómo organizaros: «¿Leemos el caso y damos un minuto de ideas a cada uno?»', ok: true, fb: 'Iniciativa al servicio del grupo, sin imponer contenido.' },
      { t: 'Esperas a que hable otro para no equivocarte.', fb: 'Si no participas, no te pueden valorar.' },
      { t: 'Expones tu solución completa y pides que la aprueben.', fb: 'Iniciativa, sí, pero sin dar espacio al grupo.' }] },
    { tipo: 'elige', etq: 'Dinámica', q: 'Un participante interrumpe a todo el mundo.', opciones: [
      { t: '«Perdona, Hugo, deja que Nerea termine y luego te escuchamos.»', ok: true, fb: 'Defiendes el turno de palabra con respeto.' },
      { t: 'Le interrumpes tú también, más alto.', fb: 'Entras en su juego: restáis los dos.' },
      { t: 'Te callas el resto de la dinámica.', fb: 'Desapareces y no muestras tus competencias.' }] },
    { tipo: 'motivo', etq: 'Dinámica', q: 'La mayoría apoya una propuesta que te parece poco realista por el presupuesto.', opciones: [
      { t: 'Expones tu duda con un dato y propones un ajuste.', ok: true, fb: 'Discrepar con argumentos y soluciones es muy valorado.' },
      { t: 'Te sumas a la mayoría para no crear conflicto.', fb: 'Evitas el conflicto, pero el grupo pierde tu análisis.' },
      { t: 'Dices que así no vas a participar.', fb: 'Bloquear al grupo resta mucho.' }],
      motivos: [{ t: 'Se valora gestionar el desacuerdo de forma constructiva.', ok: true, fb: 'Exacto.' }, { t: 'Gana quien consigue imponer su idea.', fb: 'No se trata de ganar.' }, { t: 'Discrepar siempre penaliza.', fb: 'Discrepar con respeto y argumentos suma.' }] }];

  B.act.rrhh = function (z, cfg, ctx) {
    var s = B.estado('rrhh_' + cfg.lado, { paso: 0, r: {}, hechos: {} });
    function fin(k) { s.hechos[k] = 1; B.guarda(); var need = cfg.lado === 'sel' ? ['pre', 'din'] : ['ban', 'psi', 'dc']; if (need.every(function (x) { return s.hechos[x]; })) ctx.hecho(); }
    var PASOS = cfg.lado === 'sel' ? ['Preselección', 'Observa la dinámica'] : ['Prueba profesional', 'Psicotécnicos', 'Dinámica'];
    function cab() {
      return '<div class="act-h"><h3>' + (cfg.lado === 'sel' ? 'Un día en Recursos Humanos · Seleccionas tú' : 'Un día en Recursos Humanos · Eres candidato') + '</h3></div><div class="tabs" role="tablist">' + PASOS.map(function (p, i) {
        return '<button type="button" role="tab" data-rt="' + i + '" aria-selected="' + (i === s.paso) + '">' + (s.hechos[['pre', 'din', 'ban', 'psi', 'dc'][(cfg.lado === 'sel' ? 0 : 2) + i]] ? '<span class="chk">' + ic('tick', 16, 2.6) + '</span>' : '') + esc(p) + '</button>'; }).join('') + '</div><div id="rz"></div>';
    }
    function pre(el) {
      el.innerHTML = '<div class="card pad stack"><b>Vacante: ' + esc(VAC.p) + '</b><div class="cols2"><div><span class="chip">Obligatorio</span><ul class="small">' + VAC.ob.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div><div><span class="chip sand">Valorable</span><ul class="small">' + VAC.va.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div></div>' +
        CANDS.map(function (c, i) {
          var v = s.r[i];
          return '<div class="card pad stack"><div class="row" style="flex-wrap:nowrap;gap:12px"><span style="width:52px;height:52px;border-radius:50%;background:' + c.col + ';display:grid;place-items:center;font-weight:800;flex:0 0 auto" aria-hidden="true">' + c.ini + '</span><b>Candidatura de ' + esc(c.n) + '</b></div><ul class="small">' + c.d.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
            '<div class="pick">' + DEC.map(function (d, j) { var cls = v !== undefined ? (c.ok[0] === j ? ' ok' : (v === j && c.ok.indexOf(j) < 0 ? ' ko' : '')) : ''; return '<button type="button" class="opt' + cls + '" data-rc="' + i + '.' + j + '"' + (v !== undefined ? ' disabled' : '') + '><span class="l">' + B.letra(j) + '</span><span>' + d + '</span></button>'; }).join('') + '</div>' +
            (v !== undefined ? B.fb(c.ok.indexOf(v) >= 0 ? 'ok' : 'ko', c.ok.indexOf(v) >= 0 ? 'Decisión profesional.' : 'Revisa los requisitos obligatorios.', esc(c.fb)) : '') + '</div>';
        }).join('') + (Object.keys(s.r).length === CANDS.length ? '<div class="note t">' + ic('info', 18) + ' En la preselección, lo primero son los <b>requisitos obligatorios</b>: por eso un buen currículum que no los cumple se queda fuera, y uno correcto que sí los cumple pasa. Ahora entiendes por qué conviene leer bien las ofertas.</div><div class="navstep"><span></span><button type="button" class="btn" data-rt="1">Observa la dinámica' + ic('arrow', 18) + '</button></div>' : '');
    }
    function render() {
      B.repinta(z, cab()); var el = B.$('#rz', z);
      if (cfg.lado === 'sel') {
        if (s.paso === 0) pre(el);
        else { el.innerHTML = '<div class="note info">' + DINAMICA.ctx + '</div><div id="rq"></div>'; B.quiz.render(B.$('#rq', el), DINAMICA.items, { onFin: function () { fin('din'); } }); }
      } else {
        el.innerHTML = s.paso === 1 ? '<div class="card pad row between"><span class="small">Ocho ejercicios originales de distintos tipos. En una prueba real tendrías poco tiempo: intenta resolverlos en cuatro minutos.</span><span class="chip" id="crono" aria-live="off">0:00</span></div><div id="rq"></div>' : '<div id="rq"></div>';
        var items = [BANDEJA, PSICO, DIN_CAND][s.paso], k = ['ban', 'psi', 'dc'][s.paso];
        B.quiz.render(B.$('#rq', el), items, { onFin: function () { fin(k); if (t0) { clearInterval(tm); } } });
        var t0 = 0, tm = null;
        if (s.paso === 1) { t0 = Date.now(); tm = setInterval(function () { var c = B.$('#crono', z); if (!c) { clearInterval(tm); return; } var sg = Math.floor((Date.now() - t0) / 1000); c.textContent = Math.floor(sg / 60) + ':' + ('0' + sg % 60).slice(-2); c.classList.toggle('ko', sg > 240); }, 1000); }
      }
    }
    z.onclick = function (e) {
      var b;
      if ((b = e.target.closest('[data-rc]'))) { var q = b.getAttribute('data-rc').split('.'); s.r[q[0]] = +q[1]; B.guarda(); if (Object.keys(s.r).length === CANDS.length) fin('pre'); render(); }
      else if ((b = e.target.closest('[data-rt]'))) { s.paso = +b.getAttribute('data-rt'); B.guarda(); render(); B.irA(z); }
    };
    render();
  };
})();
