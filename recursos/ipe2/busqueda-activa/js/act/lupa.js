/* M4 · La lupa: 6 ofertas ficticias (marcar fragmentos, comparar con un perfil, decidir y justificar) y análisis de una oferta real (pieza 5). */
(function () {
  'use strict';
  var B = window.BAE, esc = B.esc, ic = B.ic;
  var T = [
    { id: 'ob', t: 'Obligatorio', bg: '#FBEAE2', fg: '#8E3014' }, { id: 'va', t: 'Valorable', bg: '#FDF3D3', fg: '#6B4500' },
    { id: 'te', t: 'Competencia técnica', bg: '#E6EEFB', fg: '#1A4A9E' }, { id: 'tr', t: 'Competencia transversal', bg: '#F6E6EC', fg: '#7A2343' },
    { id: 'co', t: 'Condición', bg: '#E3F2E9', fg: '#14532F' }, { id: 'al', t: 'Señal de alerta', bg: '#FBE4E4', fg: '#7A1E1A' }];
  var TT = {}; T.forEach(function (x) { TT[x.id] = x; });
  var DEC = ['Me presento tal cual', 'Me presento adaptando mi candidatura', 'Pido información antes de decidir', 'No me presento', 'No me presento y lo comunico'];
  var OF = [
    { quien: 'nadia', p: 'Técnico/a de radiodiagnóstico', e: 'Clínica Radiológica Alcorón', l: 'Jaén', intro: 'Buscamos una persona para el servicio de radiología convencional y TAC.',
      f: [['Título de Técnico Superior en Imagen para el Diagnóstico y Medicina Nuclear.', 'ob', 'Sin este título no se puede trabajar como técnico: es el mínimo que exige el puesto.'],
        ['Se valorará experiencia previa con TAC.', 'va', '«Se valorará» indica que suma, pero no te descarta.'],
        ['Manejo del sistema de archivo y comunicación de imágenes.', 'te', 'Es un conocimiento propio de la profesión.'],
        ['Trato cercano y tranquilizador con los pacientes.', 'tr', 'Es una competencia personal, muy importante en sanidad.'],
        ['Jornada completa en turnos rotativos de mañana y tarde.', 'co', 'Es una condición: jornada y horario.'],
        ['Contrato indefinido. Salario según convenio. Formación inicial a cargo de la empresa.', 'co', 'Son condiciones: contrato, salario y formación.']],
      cmp: { q: 'Nadia tiene el título, hizo su formación en empresa en radiología convencional (no en TAC) y prefiere estabilidad en su provincia. ¿Encaja?', ops: [['Sí: cumple lo obligatorio, y lo que le falta es solo valorable.', 1, 'Correcto. La experiencia con TAC es valorable, y la empresa ofrece formación inicial.'], ['No: le falta experiencia con TAC.', 0, 'Es valorable, no obligatoria.'], ['No se puede saber sin más datos.', 0, 'La oferta da información suficiente para valorarlo.']] },
      dec: { ok: [1, 0], fb: 'Lo mejor es presentarse adaptando la candidatura: destacar su formación en empresa en radiología y su trato con pacientes, y mencionar su interés por aprender TAC. Presentarse tal cual también sería válido, pero perdería la ocasión de destacar lo que piden.' },
      modelo: 'Me presento: cumplo el requisito obligatorio del título, el TAC es valorable y la clínica ofrece formación. Encaja con mi prioridad de estabilidad (contrato indefinido) y está en mi provincia. Destacaré mis prácticas en radiología y el trato con pacientes.' },
    { quien: 'ivan', p: 'Auxiliar administrativo/a', e: 'Gestoría Merlán y Ruiz', l: 'Linares', intro: 'Gestoría con veinte años de actividad incorpora a una persona para su departamento laboral y fiscal.',
      f: [['Formación Profesional de la familia de Administración y Gestión.', 'ob', 'Es la formación mínima que piden.'],
        ['Hoja de cálculo a nivel medio.', 'te', 'Herramienta técnica del puesto.'],
        ['Atención telefónica y presencial a clientes.', 'tr', 'Comunicación y orientación al cliente.'],
        ['Valorable experiencia en gestorías o asesorías.', 'va', '«Valorable»: no descarta a quien no la tiene.'],
        ['Jornada parcial de mañana, de lunes a viernes.', 'co', 'Condición de jornada y horario.'],
        ['Envía tu CV indicando la referencia AUX-25 al correo de la gestoría que figura en su web.', 'co', 'Es la forma de presentarse. Que el correo esté en su web da fiabilidad.']],
      cmp: { q: 'Iván es técnico superior en Administración y Finanzas, hizo su formación en empresa en una asesoría y busca jornada completa, aunque acepta parcial para empezar. ¿Encaja?', ops: [['Sí: cumple lo obligatorio y además tiene experiencia en asesoría.', 1, 'Su formación en empresa en una asesoría encaja con lo valorable.'], ['No: es jornada parcial.', 0, 'No es su preferencia, pero acepta parcial para empezar: no le descarta.'], ['No: pide Grado Medio y él tiene Grado Superior.', 0, 'Piden formación de la familia; un grado superior la cumple.']] },
      dec: { ok: [1], fb: 'Debería presentarse adaptando: indicar la referencia, destacar su formación en empresa en una asesoría y usar las palabras de la oferta.' },
      modelo: 'Me presento indicando la referencia AUX-25. Cumplo lo obligatorio y tengo lo valorable gracias a mis prácticas en una asesoría. Es parcial, pero me permite empezar en mi sector.' },
    { quien: 'lucia', p: 'Auxiliar de residencia', e: 'Residencia Tres Encinas', l: 'Úbeda', intro: 'Residencia de mayores necesita cubrir dos puestos.',
      f: [['Título de Técnico en Cuidados Auxiliares de Enfermería.', 'ob', 'Es el título propio del puesto.'],
        ['Requisitos: mujer, menor de 30 años y soltera.', 'al', 'Sexo, edad y estado civil no pueden ser requisitos: es una condición discriminatoria.'],
        ['Indica en tu candidatura si tienes alguna enfermedad.', 'al', 'Quien contrata no puede preguntar por las condiciones de salud de la persona aspirante.'],
        ['Apoyo en la higiene, la alimentación y la movilización de residentes.', 'te', 'Son tareas técnicas del puesto.'],
        ['Turnos rotativos, incluidos fines de semana.', 'co', 'Condición de horario, habitual en el sector.']],
      cmp: { q: 'Lucía tiene el título y le gustan las residencias. ¿Qué es lo más importante que debe ver en esta oferta?', ops: [['Que incluye requisitos y preguntas que la ley prohíbe.', 1, 'Correcto: la oferta discrimina y pide información de salud.'], ['Que trabaja fines de semana.', 0, 'Es una condición normal del sector; lo grave está en otra parte.'], ['Que no dice el salario.', 0, 'Falta, sí, pero hay algo más serio.']] },
      dec: { ok: [4, 3, 2], fb: 'Lo más coherente es no presentarse y comunicarlo: establecer condiciones discriminatorias en una oferta es una infracción que puede ponerse en conocimiento de la Inspección de Trabajo. Si decide informarse o presentarse, no tiene por qué responder a datos de salud ni estado civil.' },
      modelo: 'No me presento y lo comunico: la oferta excluye por sexo, edad y estado civil, y pide datos de salud, algo que la ley no permite. Una empresa que empieza así no me da confianza.' },
    { quien: 'samuel', p: 'Mecánico/a de mantenimiento', e: 'Talleres Hermanos Calvache', l: 'Bailén', intro: 'Taller familiar con tres generaciones busca reforzar su equipo.',
      f: [['Imprescindible título de Técnico en Electromecánica de Vehículos.', 'ob', '«Imprescindible»: obligatorio.'],
        ['Carné de conducir B.', 'ob', 'Necesario para mover y probar vehículos.'],
        ['Se valorará experiencia con vehículos híbridos.', 'va', 'Suma, pero no descarta.'],
        ['Diagnosis de averías electrónicas.', 'te', 'Competencia técnica del puesto.'],
        ['Buscamos a alguien con iniciativa y ganas de aprender oficio con nosotros.', 'tr', 'Competencias transversales: iniciativa y aprendizaje.'],
        ['Jornada completa de lunes a viernes y sábados alternos. Salario según convenio del metal.', 'co', 'Condiciones de jornada y salario.']],
      cmp: { q: 'Samuel tiene el título y el carné, y en su formación en empresa trabajó con un híbrido. Bailén está a 15 km de su pueblo. ¿Encaja?', ops: [['Sí, y además tiene parte de lo valorable.', 1, 'Cumple todo lo obligatorio y puede demostrar algo de experiencia con híbridos.'], ['No: le falta experiencia laboral.', 0, 'La experiencia no es obligatoria aquí, y tiene su formación en empresa.'], ['No: los sábados alternos no le encajan.', 0, 'No sabemos que eso sea un problema para él; es una condición habitual en talleres.']] },
      dec: { ok: [1, 0], fb: 'Presentarse destacando el trabajo con un vehículo híbrido en su formación en empresa le da ventaja. Presentarse tal cual también es válido.' },
      modelo: 'Me presento: cumplo los dos requisitos obligatorios, está cerca de casa y puedo demostrar experiencia con un híbrido en mi formación en empresa.' },
    { quien: 'malak', p: 'Desarrollador/a web', e: '«Importante empresa del sector»', l: 'Sin especificar', intro: 'Empresa en plena expansión busca talento para proyectos variados.',
      f: [['Conocimientos de desarrollo web.', 'te', 'Es técnica, pero muy genérica: no dice qué tecnologías.'],
        ['Incorporación inmediata.', 'co', 'Es una condición; en sí no es alerta, aunque unida a lo demás invita a investigar.'],
        ['Salario a convenir según valía.', 'al', 'No indica el salario: falta información.'],
        ['Envía tu CV a un correo gratuito, sin web de empresa.', 'al', 'La empresa no es identificable.'],
        ['Valorable experiencia en proyectos propios.', 'va', 'Suma si la tienes.']],
      cmp: { q: '¿Puede Malak saber si esta oferta encaja con su perfil?', ops: [['No del todo: faltan datos de la empresa, el lugar, el salario y el contrato.', 1, 'Correcto: es una oferta poco clara.'], ['Sí: pide desarrollo web y ella lo es.', 0, 'Coincide el perfil, pero no sabe nada de las condiciones ni de quién está detrás.'], ['No: es seguro que es un fraude.', 0, 'No hay señales claras de fraude (no piden dinero ni datos bancarios), sino falta de información.']] },
      dec: { ok: [2], fb: 'Lo prudente es pedir información antes: nombre de la empresa, web, ubicación o teletrabajo, tipo de contrato y salario de referencia. Si no responden con claridad, mejor descartarla.' },
      modelo: 'Pido información antes de enviar mis datos: no sé quién es la empresa, dónde se trabaja, qué contrato ofrecen ni el salario. Si me responden con claridad, decidiré.' },
    { quien: 'javier', p: 'Ayudante de cocina', e: 'Sin identificar', l: '«Tu zona»', intro: 'Mensaje recibido por mensajería de un número desconocido.',
      f: [['Ayudante de cocina, sin experiencia.', 'co', 'Puesto genérico: no es alerta por sí solo.'],
        ['Gana 2.000 € a la semana.', 'al', 'Sueldo desproporcionado para el puesto.'],
        ['Empiezas hoy mismo, sin entrevista.', 'al', 'La urgencia y la falta de selección son típicas de los fraudes.'],
        ['Solo tienes que pagar 50 € por el uniforme.', 'al', 'Nunca debes pagar para acceder a un empleo.'],
        ['Envíanos tu número de cuenta para ingresarte la nómina.', 'al', 'Pedir datos bancarios antes de cualquier contrato es una alerta.']],
      cmp: { q: '¿Qué tienen en común casi todos los fragmentos?', ops: [['Son señales de alerta de fraude.', 1, 'Cuatro de cinco son alertas claras.'], ['Son condiciones normales en hostelería.', 0, 'Ninguna empresa seria cobra el uniforme ni contrata sin selección por mensajería.'], ['Son requisitos valorables.', 0, 'No hay requisitos en esta «oferta».']] },
      dec: { ok: [4, 3], fb: 'No hay que responder, ni pagar, ni dar datos. Lo más útil es bloquear el número y comunicarlo (por ejemplo, consultando el 017 de INCIBE y denunciando).' },
      modelo: 'No me presento y lo comunico: piden dinero y datos bancarios, prometen un sueldo irreal y no hay empresa identificable. Lo bloqueo y lo consulto en el 017.' }];

  B.act.lupa = function (z, cfg, ctx) {
    var s = B.estado('lupa', { o: 0, a: {}, fin: false });
    function A() { return s.a[s.o] || (s.a[s.o] = { asg: {}, chk: false, tag: 'ob' }); }
    function render() {
      if (s.fin) return resumen();
      var O = OF[s.o], a = A(), paso = !a.chk ? 0 : (a.cmp === undefined ? 1 : 2);
      var html = '<div class="act-h"><h3>La lupa · oferta ' + (s.o + 1) + ' de ' + OF.length + '</h3></div><div class="steps">' + ['Marca la oferta', 'Compara con el perfil', 'Decide y justifica'].map(function (t, i) {
        return '<span class="' + (i === paso ? 'on' : (i < paso ? 'ok' : '')) + '">' + (i + 1) + ' ' + t + '</span>'; }).join('') + '</div>';
      var oferta = '<div class="offer"><div class="row between"><b style="font-size:1.15rem">' + esc(O.p) + '</b><span class="chip sand">Oferta ficticia</span></div><span class="small muted">' + esc(O.e) + ' · ' + esc(O.l) + '</span><p>' + esc(O.intro) + '</p>' +
        O.f.map(function (f, i) {
          var g = a.asg[i], tg = g ? TT[g] : null, cls = a.chk ? (g === f[1] ? ' ok' : ' ko') : '';
          return '<button type="button" class="frag' + cls + '" data-fr="' + i + '"' + (a.chk ? ' disabled' : '') + (tg ? ' style="background:' + tg.bg + '"' : '') + '><span>' + esc(f[0]) + '</span>' +
            (tg ? '<span class="tg" style="color:' + tg.fg + '">' + esc(tg.t) + '</span>' : '<span class="tg">Sin marcar</span>') +
            (a.chk ? '<span class="small">' + (g === f[1] ? '✓ ' : '✗ Era «' + esc(TT[f[1]].t) + '». ') + esc(f[2]) + '</span>' : '') + '</button>';
        }).join('') + '</div>';
      if (!a.chk) {
        html += '<div class="side"><div class="main">' + oferta + '</div><div class="aside"><div class="card pad stack"><b>1. Elige una etiqueta</b><div class="stack" style="gap:6px" role="group" aria-label="Etiquetas">' + T.map(function (t) {
          return '<button type="button" class="btn sm" data-tag="' + t.id + '" aria-pressed="' + (a.tag === t.id) + '" style="justify-content:flex-start;background:' + t.bg + ';color:' + t.fg + ';' + (a.tag === t.id ? 'box-shadow:inset 0 0 0 2.5px ' + t.fg : '') + '">' + esc(t.t) + '</button>';
        }).join('') + '</div><b>2. Toca el fragmento</b><span class="small muted">' + Object.keys(a.asg).length + ' de ' + O.f.length + ' marcados</span><button type="button" class="btn" data-chk>Comprobar</button></div></div></div>';
      } else {
        var bien = O.f.filter(function (f, i) { return a.asg[i] === f[1]; }).length;
        html += oferta + B.fb(bien === O.f.length ? 'ok' : (bien >= O.f.length - 2 ? 'mid' : 'ko'), bien + ' de ' + O.f.length + ' fragmentos bien marcados.', '');
        html += '<div class="card pad stack"><b>' + esc(O.cmp.q) + '</b><div class="pick">' + (O._oc || (O._oc = B.orden(O.cmp.ops.length))).map(function (k, j) {
          var op = O.cmp.ops[k], cls = a.cmp !== undefined ? (op[1] ? ' ok' : (a.cmp === k ? ' ko' : '')) : '';
          return '<button type="button" class="opt' + cls + '" data-cmp="' + k + '"' + (a.cmp !== undefined ? ' disabled' : '') + '><span class="l">' + B.letra(j) + '</span><span>' + esc(op[0]) + '</span></button>';
        }).join('') + '</div>' + (a.cmp !== undefined ? B.fb(O.cmp.ops[a.cmp][1] ? 'ok' : 'ko', O.cmp.ops[a.cmp][1] ? 'Bien.' : 'No exactamente.', esc(O.cmp.ops[a.cmp][2] + (O.cmp.ops[a.cmp][1] ? '' : ' La respuesta: ' + O.cmp.ops.filter(function (x) { return x[1]; })[0][0]))) : '') + '</div>';
        if (a.cmp !== undefined) {
          html += '<div class="card pad stack"><b>Ahora decide tú, como si fueras ' + esc(B.datos.gente[O.quien].nombre) + ':</b><div class="pick">' + DEC.map(function (d, k) {
            var cls = a.dec !== undefined ? (O.dec.ok[0] === k ? ' ok' : (a.dec === k && O.dec.ok.indexOf(k) < 0 ? ' ko' : '')) : '';
            return '<button type="button" class="opt' + cls + '" data-dec="' + k + '" aria-pressed="' + (a.dec === k) + '"' + (a.dec !== undefined ? ' disabled' : '') + '><span class="l">' + B.letra(k) + '</span><span>' + d + '</span></button>';
          }).join('') + '</div>' + B.campo('l-just', 'Justifica tu decisión con datos de la oferta (dos o tres frases)', a.just, { area: true, rows: 3 }) +
            (a.dec === undefined ? '<button type="button" class="btn" data-decok style="align-self:flex-start">Comprobar mi decisión</button>' :
              B.fb(a.dec === O.dec.ok[0] ? 'ok' : (O.dec.ok.indexOf(a.dec) >= 0 ? 'mid' : 'ko'), a.dec === O.dec.ok[0] ? 'Buena decisión.' : (O.dec.ok.indexOf(a.dec) >= 0 ? 'Decisión aceptable.' : 'Reconsidéralo.'), esc(O.dec.fb)) +
              '<div class="note t"><b>Una justificación modelo:</b> ' + esc(O.modelo) + '</div><div class="navstep"><span></span><button type="button" class="btn" data-sig>' + (s.o < OF.length - 1 ? 'Siguiente oferta' : 'Ver resultado') + ic('arrow', 18) + '</button></div>') + '</div>';
        }
      }
      B.repinta(z, html);
    }
    function resumen() {
      var tot = 0, ok = 0, dec = 0;
      OF.forEach(function (O, i) { var a = s.a[i] || { asg: {} }; tot += O.f.length; ok += O.f.filter(function (f, j) { return a.asg[j] === f[1]; }).length; if (a.dec !== undefined && O.dec.ok.indexOf(a.dec) >= 0) dec++; });
      B.repinta(z, '<div class="act-h"><h3>La lupa · resultado</h3></div>' + B.hecho('Fragmentos bien marcados: ' + ok + ' de ' + tot + '. Decisiones adecuadas: ' + dec + ' de ' + OF.length + '. Ahora aplica la lupa a una oferta real en la pestaña «Tu oferta real».') +
        '<button type="button" class="btn ghost sm" data-reset>' + ic('refresh', 16) + 'Repetir las seis ofertas</button>');
    }
    z.oninput = function (e) { if (e.target.id === 'l-just') { A().just = e.target.value; B.guarda(); } };
    z.onclick = function (e) {
      var b, a = s.fin ? null : A();
      if ((b = e.target.closest('[data-tag]'))) { a.tag = b.getAttribute('data-tag'); B.guarda(); render(); var nb = B.$('[data-tag="' + a.tag + '"]', z); if (nb) nb.focus(); }
      else if ((b = e.target.closest('[data-fr]'))) { var i = b.getAttribute('data-fr'); a.asg[i] = a.tag; B.guarda(); render(); var nf = B.$('[data-fr="' + i + '"]', z); if (nf) nf.focus(); }
      else if (e.target.closest('[data-chk]')) { if (Object.keys(a.asg).length < OF[s.o].f.length) { B.toast('Marca todos los fragmentos'); return; } a.chk = true; B.guarda(); render(); }
      else if ((b = e.target.closest('[data-cmp]'))) { a.cmp = +b.getAttribute('data-cmp'); B.guarda(); render(); }
      else if ((b = e.target.closest('[data-dec]'))) { B.$$('[data-dec]', z).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); a._sel = +b.getAttribute('data-dec'); }
      else if (e.target.closest('[data-decok]')) {
        if (a._sel === undefined) { B.toast('Elige una decisión'); return; }
        if (B.palabras(a.just) < 12) { B.toast('Justifica tu decisión con al menos una o dos frases'); return; }
        a.dec = a._sel; delete a._sel; B.guarda(); render();
      } else if (e.target.closest('[data-sig]')) {
        if (s.o < OF.length - 1) s.o++; else { s.fin = true; ctx.hecho(); }
        B.guarda(); render(); B.irA(z);
      } else if (e.target.closest('[data-reset]')) { s.o = 0; s.a = {}; s.fin = false; B.guarda(); render(); }
    };
    render();
  };

  /* Pieza 5: análisis de una oferta real */
  var C5 = [
    ['puesto', 'Puesto y empresa', false, 'Copia el título del puesto y el nombre de la empresa.'],
    ['fuente', 'Dónde la has encontrado', false, 'Portal, web de la empresa, servicio de empleo, boletín…'],
    ['ob', 'Requisitos obligatorios', true, 'Uno por línea.'],
    ['va', 'Requisitos valorables', true, 'Uno por línea.'],
    ['comp', 'Competencias técnicas y transversales que piden (también las implícitas)', true, ''],
    ['cond', 'Condiciones: jornada, horario, salario, contrato, lugar', true, 'Si falta alguna, escribe «no lo indica».'],
    ['alert', 'Señales de alerta o información que falta', true, 'Si no hay ninguna, explica por qué te parece fiable.'],
    ['cumplo', 'Comparación con mi perfil: qué cumplo y qué no', true, 'Requisito por requisito.'],
    ['dec', 'Decisión y justificación', true, '¿Te presentas? ¿Por qué?'],
    ['adapta', 'Si me presento, qué destacaré en mi CV y mi carta', true, 'Usa las palabras de la oferta.']];
  B.act.mioferta = function (z, cfg, ctx) {
    var d = B.pieza(5) || {};
    function cks() {
      var n = function (k) { return B.palabras(d[k]); };
      return [{ ok: n('puesto') >= 2 && n('fuente') >= 1, t: 'Puesto, empresa y fuente.' }, { ok: n('ob') >= 3, t: 'Requisitos obligatorios.' }, { ok: n('va') >= 2 || /ninguno|no indica|no hay/.test(B.norm(d.va)), t: 'Requisitos valorables (o «no indica»).' },
        { ok: n('comp') >= 4, t: 'Competencias.' }, { ok: n('cond') >= 6, t: 'Condiciones revisadas.' }, { ok: n('alert') >= 5, t: 'Alertas o motivo de confianza.' },
        { ok: n('cumplo') >= 10, t: 'Comparación con tu perfil.' }, { ok: n('dec') >= 10 && /porque|ya que|pues|dado que|por eso|cumplo|no cumplo/.test(B.norm(d.dec)), t: 'Decisión justificada.' }, { ok: n('adapta') >= 6 || /no me presento/.test(B.norm(d.dec)), t: 'Cómo adaptarás tu candidatura.' }];
    }
    function pinta() {
      B.repinta(z, '<div class="act-h"><h3>Tu oferta real · pieza 5 del dossier</h3><p>Busca una oferta real de tu sector que te interese (en un portal, en el servicio de empleo o en la web de una empresa) y analízala con la lupa.</p></div>' +
        '<div class="side"><div class="main card pad stack">' + C5.map(function (c) { return B.campo('o-' + c[0], c[1], d[c[0]], { area: c[2], rows: 3, help: c[3] }); }).join('') +
        '<div class="row"><button type="button" class="btn" data-ok5>' + ic('doc', 18) + 'Guardar en mi dossier</button></div><div class="fbz" aria-live="polite"></div></div><div class="aside"><div class="card pad" id="o-ck"></div></div></div>');
      B.$('#o-ck', z).innerHTML = '<b>Revisión</b>' + B.checks(cks());
    }
    z.oninput = function (e) { var id = e.target.id || ''; if (id.indexOf('o-') !== 0) return; d[id.slice(2)] = e.target.value; d.final = false; B.pieza(5, d); B.$('#o-ck', z).innerHTML = '<b>Revisión</b>' + B.checks(cks()); };
    z.onclick = function (e) {
      if (!e.target.closest('[data-ok5]')) return;
      var mal = cks().filter(function (c) { return !c.ok; });
      d.final = mal.length === 0; B.pieza(5, d); B.pintaBarra();
      B.$('.fbz', z).innerHTML = d.final ? B.hecho('Pieza 5 guardada en tu dossier.') : B.fb('mid', 'Guardado como borrador.', 'Completa: ' + mal.map(function (c) { return c.t.toLowerCase(); }).join(' '));
      if (d.final) ctx.hecho();
    };
    pinta();
  };
  B.vistaPieza = B.vistaPieza || {};
  B.vistaPieza[5] = function (d) {
    return '<div class="stack" style="gap:8px">' + C5.map(function (c) { return d[c[0]] ? '<div><b>' + esc(c[1]) + '</b><br>' + esc(d[c[0]]).replace(/\n/g, '<br>') + '</div>' : ''; }).join('') + '</div>';
  };
})();
