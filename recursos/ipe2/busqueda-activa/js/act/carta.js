/* M6 · Carta a medida (bloques con detector de frases vacías → pieza 4) y Bandeja de salida (envío simulado de correos). */
(function () {
  'use strict';
  var B = window.BAE, esc = B.esc, ic = B.ic;
  var FORMULAS = [[/por medio de la presente|por la presente/, '«Por medio de la presente»: fórmula vacía'], [/a quien corresponda|muy senores mios|estimados senores/, 'Saludo impersonal: busca un nombre o un departamento'],
    [/me dirijo a (usted|ustedes) para/, '«Me dirijo a ustedes para…»: empieza por lo importante'], [/espero que me (den|de) una oportunidad|aunque no tengo (mucha )?experiencia/, 'Súplica o carencia en primer plano'],
    [/empresa lider|lider del sector/, 'Elogio vacío: di algo concreto de la empresa']];
  var BLOQ = [
    { k: 'saludo', t: 'Saludo', rows: 1, ayuda: 'Mejor con el nombre de la persona o del departamento.', ideas: ['Estimada Sra. [Apellido]:', 'Estimado equipo de selección de [Empresa]:'] },
    { k: 'gancho', t: 'Gancho: por qué escribes', rows: 3, ayuda: 'Con oferta: el puesto, la referencia y dónde la viste. Autocandidatura: por qué esa empresa.', ideas: ['He visto su oferta de [puesto] (ref. [ref.]) en [canal] y…', 'Desde que [experiencia concreta con la empresa], me gustaría…', 'Mi tutor/a de prácticas, [nombre], me comentó que…'] },
    { k: 'aporto', t: 'Lo que aportas, con pruebas', rows: 5, ayuda: 'Dos o tres competencias que pide el puesto. Cada una con una prueba concreta.', ideas: ['En mi formación en empresa en [lugar], [verbo + tarea + resultado], por lo que…', 'En el proyecto [nombre], [qué hice], lo que me permitiría…'] },
    { k: 'porque', t: 'Por qué esta empresa', rows: 3, ayuda: 'Un dato concreto de la empresa y cómo conecta contigo.', ideas: ['Me atrae especialmente [dato concreto de la empresa], porque…'] },
    { k: 'cierre', t: 'Cierre y despedida', rows: 3, ayuda: 'Propón una entrevista, indica tu disponibilidad y agradece. Firma con tu nombre y teléfono.', ideas: ['Me gustaría ampliar esta información en una entrevista. Estoy disponible [cuándo]. Gracias por su atención. Un saludo cordial, [Nombre] · [Teléfono]'] }];

  function texto(d) { return BLOQ.map(function (b) { return d.b[b.k] || ''; }).join(' '); }
  function revisa(d) {
    var t = texto(d), n = B.norm(t), w = B.palabras(t), emp = B.norm(d.emp || '').split(/\s+/).filter(function (x) { return x.length > 3; });
    var form = FORMULAS.filter(function (f) { return f[0].test(n); }).map(function (f) { return f[1]; });
    var vac = B.vacias(t);
    var mencion = emp.length && emp.some(function (x) { return B.norm(d.b.gancho + ' ' + d.b.porque).indexOf(x) >= 0; });
    return [
      { ok: !!(d.emp && d.puesto), t: 'Empresa y puesto definidos.' },
      { ok: /estimad|hola/.test(B.norm(d.b.saludo)) && !/a quien corresponda|muy senores/.test(B.norm(d.b.saludo)), t: 'Saludo personalizado.' },
      { ok: !!mencion, t: 'Nombras la empresa o algo suyo en el gancho o en el porqué.' },
      { ok: d.tipo === 'auto' || !d.ref || B.norm(d.b.gancho).indexOf(B.norm(d.ref)) >= 0 || /oferta|anuncio|referencia|ref\./.test(B.norm(d.b.gancho)), t: d.tipo === 'auto' ? 'Autocandidatura: explicas por qué te diriges a ellos.' : 'El gancho cita la oferta.' },
      { ok: B.EVIDENCIA.test(B.norm(d.b.aporto)) && B.palabras(d.b.aporto) >= 30, t: 'Lo que aportas tiene pruebas concretas (al menos 30 palabras).' },
      { ok: B.palabras(d.b.porque) >= 12, t: 'Justificas el interés por la empresa.' },
      { ok: /entrevista|reunion|conocer|ampliar|hablar/.test(B.norm(d.b.cierre)) && /gracias|agradec/.test(B.norm(d.b.cierre)), t: 'El cierre propone una entrevista y agradece.' },
      { ok: form.length === 0 && vac.length === 0, t: form.length || vac.length ? 'Cambia: ' + form.concat(vac).join('; ') + '.' : 'Sin fórmulas ni frases vacías.' },
      { ok: !/\[[^\]]*\]/.test(t.replace(/\[(tu |nombre|telefono|teléfono)[^\]]*\]/gi, '')), t: 'Has sustituido los corchetes de las ideas.' },
      { ok: w >= 150 && w <= 380, t: 'Extensión de una página o menos (' + w + ' palabras; entre 150 y 380).' }];
  }
  function cartaHTML(d) {
    return '<div class="doc" style="font-size:.98rem;line-height:1.65"><p class="small muted" style="text-align:right">' + esc(d.emp || '[Empresa]') + (d.puesto ? '<br>' + (d.tipo === 'auto' ? 'Autocandidatura: ' : 'Puesto: ') + esc(d.puesto) + (d.ref ? ' · Ref. ' + esc(d.ref) : '') : '') + '</p>' +
      BLOQ.map(function (b) { return d.b[b.k] ? '<p>' + esc(d.b[b.k]).replace(/\n/g, '<br>') + '</p>' : ''; }).join('') + '</div>';
  }
  B.act.carta = function (z, cfg, ctx) {
    var d = B.pieza(4);
    if (!d) {
      var p5 = B.pieza(5) || {}, cv = B.pieza(3) || {};
      d = { tipo: p5.puesto ? 'oferta' : 'auto', emp: '', puesto: (B.pieza(2) || {}).pu || '', ref: '', b: { saludo: '', gancho: '', aporto: '', porque: '', cierre: '' } };
      if (p5.puesto) { d.emp = ''; d.nota = p5.puesto; }
      B.pieza(4, d);
    }
    function pinta() {
      B.repinta(z, '<div class="act-h"><h3>Carta a medida · pieza 4</h3><p>Escribe para una empresa concreta: la de tu oferta real del módulo 4 o una empresa de tu zona para una autocandidatura.</p></div>' +
        '<div class="side"><div class="main stack" style="flex:1 1 400px"><div class="card pad stack"><div class="row" style="gap:8px" role="group" aria-label="Tipo de carta">' +
        [['oferta', 'Respuesta a una oferta'], ['auto', 'Autocandidatura']].map(function (t) { return '<button type="button" class="btn sm ' + (d.tipo === t[0] ? 'dark' : 'ghost') + '" data-tipo="' + t[0] + '" aria-pressed="' + (d.tipo === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>' +
        (d.nota ? '<span class="small muted">Tu oferta del módulo 4: ' + esc(d.nota) + '</span>' : '') +
        '<div class="cols2">' + B.campo('c-emp', 'Empresa', d.emp) + B.campo('c-puesto', d.tipo === 'auto' ? 'Tipo de puesto que te interesa' : 'Puesto', d.puesto) + '</div>' + (d.tipo === 'oferta' ? B.campo('c-ref', 'Referencia de la oferta (si tiene)', d.ref) : '') + '</div>' +
        BLOQ.map(function (b) {
          return '<div class="card pad stack" style="gap:8px">' + B.campo('c-' + b.k, b.t, d.b[b.k], { area: true, rows: b.rows, help: b.ayuda }) +
            '<div class="row" style="gap:6px"><span class="small muted">Ideas para empezar:</span>' + b.ideas.map(function (x, i) { return '<button type="button" class="btn sm soft" data-idea="' + b.k + '.' + i + '">' + esc(x.length > 46 ? x.slice(0, 44) + '…' : x) + '</button>'; }).join('') + '</div><div class="small" data-vac="' + b.k + '"></div></div>';
        }).join('') + '</div>' +
        '<div class="aside" style="flex:1 1 380px;position:sticky;top:76px;align-self:flex-start"><div id="c-prev">' + cartaHTML(d) + '</div><div class="card pad stack"><b>Revisión automática</b><div id="c-ck"></div>' +
        '<div class="row"><button type="button" class="btn" data-fin>' + ic('doc', 18) + 'Guardar en el dossier</button></div><div class="fbz" aria-live="polite"></div></div></div></div>');
      actualiza();
    }
    function actualiza() {
      B.$('#c-prev', z).innerHTML = cartaHTML(d); B.$('#c-ck', z).innerHTML = B.checks(revisa(d));
      BLOQ.forEach(function (b) {
        var n = B.norm(d.b[b.k]), m = FORMULAS.filter(function (f) { return f[0].test(n); }).map(function (f) { return f[1]; }).concat(B.vacias(d.b[b.k]));
        var el = B.$('[data-vac="' + b.k + '"]', z); if (el) el.innerHTML = m.length ? '<span style="color:#8A1F1A">' + ic('warn', 14) + ' ' + esc(m.join(' · ')) + '</span>' : '';
      });
    }
    z.oninput = function (e) {
      var id = e.target.id || ''; if (id.indexOf('c-') !== 0) return; var k = id.slice(2);
      if (k === 'emp' || k === 'puesto' || k === 'ref') d[k] = e.target.value; else d.b[k] = e.target.value;
      d.final = false; B.pieza(4, d); actualiza();
    };
    z.onclick = function (e) {
      var b;
      if ((b = e.target.closest('[data-tipo]'))) { d.tipo = b.getAttribute('data-tipo'); B.pieza(4, d); pinta(); }
      else if ((b = e.target.closest('[data-idea]'))) {
        var q = b.getAttribute('data-idea').split('.'), blo = BLOQ.filter(function (x) { return x.k === q[0]; })[0], ta = B.$('#c-' + q[0], z);
        var txt = blo.ideas[+q[1]]; d.b[q[0]] = (d.b[q[0]] ? d.b[q[0]].replace(/\s*$/, ' ') : '') + txt; ta.value = d.b[q[0]]; B.pieza(4, d); actualiza(); ta.focus();
        var i = ta.value.indexOf('['); if (i >= 0) ta.setSelectionRange(i, ta.value.indexOf(']', i) + 1);
      } else if (e.target.closest('[data-fin]')) {
        var mal = revisa(d).filter(function (c) { return !c.ok; });
        d.final = mal.length <= 1; B.pieza(4, d); B.pintaBarra();
        B.$('.fbz', z).innerHTML = d.final ? B.hecho('Tu carta está en el dossier (pieza 4).') : B.fb('mid', 'Guardada como borrador.', 'Revisa los avisos antes de darla por terminada.');
        if (d.final) ctx.hecho();
      }
    };
    pinta();
  };
  B.vistaPieza = B.vistaPieza || {};
  B.vistaPieza[4] = function (d) { return cartaHTML(d); };

  /* ---------- Bandeja de salida ---------- */
  var ADJ = [['CV_Ivan_Herrera_AuxiliarAdministrativo.pdf', 1, 'CV en PDF con nombre profesional.'], ['curriculum definitivo bueno.docx', 0, 'Formato editable y nombre poco profesional.'],
    ['Carta_Ivan_Herrera_AUX-25.pdf', 1, 'Carta en PDF, identificada con la referencia.'], ['DNI_ambas_caras.jpg', 0, 'No se pide en esta fase: no compartas tu documento de identidad.'],
    ['foto_verano.jpg', 0, 'Una foto personal no aporta a la candidatura.'], ['vida_laboral.pdf', 0, 'No se pide: compártela solo si te la solicitan.']];
  var ESC = [
    { t: 'Envía la candidatura de Iván', quien: 'ivan', ctx: 'La Gestoría Merlán y Ruiz pide enviar el CV a <b>seleccion@merlanyruiz.example</b> indicando la referencia <b>AUX-25</b>. Escribe el correo como si fueras Iván.',
      de: ['ivanelcrack99@correo.es', 'ivan.herrera.gomez@correo.es'], deOk: 1, para: 'seleccion@merlanyruiz.example', adj: true,
      checks: function (m) {
        var a = B.norm(m.asunto), c = B.norm(m.cuerpo), sel = m.adj || [];
        return [
          { ok: m.de === 1, t: 'Envías desde un correo profesional.' },
          { ok: B.norm(m.para).trim() === 'seleccion@merlanyruiz.example', t: 'La dirección de destino es la de la oferta.' },
          { ok: /aux-?25/.test(a) && /auxiliar|administrativ|candidatura/.test(a), t: 'El asunto incluye el puesto y la referencia.' },
          { ok: /estimad|buenos dias|buenas tardes|hola/.test(c), t: 'Saludo.' },
          { ok: /adjunt/.test(c), t: 'Mencionas lo que adjuntas.' },
          { ok: /asesoria|formacion en empresa|practicas|contab|factura/.test(c), t: 'Destacas algo de tu perfil relacionado con el puesto.' },
          { ok: /iván|ivan/.test(c) && /\d{3}/.test(m.cuerpo), t: 'Firmas con tu nombre y teléfono.' },
          { ok: B.palabras(m.cuerpo) >= 40 && B.palabras(m.cuerpo) <= 200, t: 'Mensaje breve (entre 40 y 200 palabras).' },
          { ok: sel.length && ADJ.every(function (x, i) { return (sel.indexOf(i) >= 0) === !!x[1]; }), t: 'Adjuntas el CV y la carta en PDF, y nada más.' }];
      },
      modelo: 'Asunto: Candidatura auxiliar administrativo · Ref. AUX-25 · Iván Herrera\n\nEstimado equipo de selección:\n\nLes escribo para presentar mi candidatura a la oferta de auxiliar administrativo (ref. AUX-25). Soy técnico superior en Administración y Finanzas y en mi formación en empresa en una asesoría registré facturas y concilié cuentas cada semana.\n\nAdjunto mi currículum y mi carta de presentación. Quedo a su disposición para una entrevista.\n\nUn saludo cordial,\nIván Herrera Gómez · 600 000 000' },
    { t: 'Responde a una convocatoria de entrevista', quien: 'tu', ctx: 'Has recibido este correo de <b>rrhh@clinicaalcoron.example</b>, asunto «Entrevista · Técnico/a de radiodiagnóstico»: <i>«Buenos días: Nos gustaría conocerle en una entrevista por videollamada el jueves a las 10:30. Por favor, confírmenos su asistencia. Un saludo, Elena Prieto, Selección.»</i> Responde.',
      de: ['tu.nombre.apellido@correo.es', 'superestrella2007@correo.es'], deOk: 0, para: 'rrhh@clinicaalcoron.example', adj: false, asuntoIni: 'RE: Entrevista · Técnico/a de radiodiagnóstico',
      checks: function (m) {
        var a = B.norm(m.asunto), c = B.norm(m.cuerpo);
        return [
          { ok: m.de === 0, t: 'Respondes desde un correo profesional.' },
          { ok: B.norm(m.para).trim() === 'rrhh@clinicaalcoron.example', t: 'Respondes a quien te escribió.' },
          { ok: /^re:/.test(a) && /entrevista/.test(a), t: 'Mantienes el asunto de la conversación (RE: …).' },
          { ok: /elena|estimad|buenos dias|hola/.test(c), t: 'Saludo, mejor con su nombre.' },
          { ok: /confirm|alli estare|asistire|alli estare/.test(c) && /jueves/.test(c) && /10[:.,]30|diez y media/.test(c), t: 'Confirmas el día y la hora.' },
          { ok: /enlace|plataforma|aplicacion|programa|videollamada/.test(c), t: 'Preguntas o confirmas cómo será la videollamada.' },
          { ok: /gracias|agradec/.test(c), t: 'Agradeces.' },
          { ok: B.palabras(m.cuerpo) >= 25 && B.palabras(m.cuerpo) <= 120, t: 'Respuesta breve (25 a 120 palabras).' },
          { ok: /\[?tu nombre\]?|[a-záéíóúñ]+ [a-záéíóúñ]+\s*$/i.test(m.cuerpo.trim()) || /saludo/.test(c), t: 'Te despides y firmas.' }];
      },
      modelo: 'Asunto: RE: Entrevista · Técnico/a de radiodiagnóstico\n\nBuenos días, Elena:\n\nMuchas gracias por la invitación. Confirmo mi asistencia a la entrevista por videollamada el jueves a las 10:30. ¿Podrían indicarme el enlace o la plataforma que usarán?\n\nUn saludo cordial,\n[Tu nombre] · [Tu teléfono]' }];
  B.act.bandeja = function (z, cfg, ctx) {
    var s = B.estado('bandeja', { i: 0, m: {}, ok: {} });
    function M() { var E = ESC[s.i]; return s.m[s.i] || (s.m[s.i] = { de: -1, para: '', asunto: E.asuntoIni || '', cuerpo: '', adj: [] }); }
    function render() {
      var E = ESC[s.i], m = M(), env = s.ok[s.i];
      B.repinta(z, '<div class="act-h"><h3>Bandeja de salida · ' + (s.i + 1) + ' de ' + ESC.length + ': ' + esc(E.t) + '</h3></div><div class="note info">' + E.ctx + '</div>' +
        '<div class="card pad stack" style="max-width:820px"><div class="row between"><b>' + ic('mail', 18) + ' Nuevo mensaje</b><span class="small muted">Simulación: no se envía nada</span></div>' +
        '<div class="field"><label for="b-de">De</label><select id="b-de"><option value="-1">Elige tu dirección…</option>' + E.de.map(function (x, i) { return '<option value="' + i + '"' + (m.de === i ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select></div>' +
        B.campo('b-para', 'Para', m.para, { type: 'email' }) + B.campo('b-asunto', 'Asunto', m.asunto) + B.campo('b-cuerpo', 'Mensaje', m.cuerpo, { area: true, rows: 9 }) +
        (E.adj ? '<fieldset class="stack" style="border:0;padding:0;margin:0;gap:6px"><legend style="font-weight:700;margin-bottom:6px">' + ic('link', 16) + ' Adjuntar archivos de tu carpeta</legend>' + ADJ.map(function (a, i) {
          return '<label class="row" style="gap:8px;min-height:40px;flex-wrap:nowrap"><input type="checkbox" data-adj="' + i + '"' + (m.adj.indexOf(i) >= 0 ? ' checked' : '') + ' style="width:20px;height:20px;accent-color:#B8401A"><span>' + ic('doc', 16) + ' ' + esc(a[0]) + '</span></label>';
        }).join('') + '</fieldset>' : '') +
        '<div class="row"><button type="button" class="btn" data-env>' + ic('arrow', 18) + 'Enviar</button></div><div class="fbz" aria-live="polite"></div></div>' +
        (env ? '<div class="navstep"><span></span><button type="button" class="btn" data-sig>' + (s.i < ESC.length - 1 ? 'Siguiente correo' : 'Repetir la bandeja') + ic('arrow', 18) + '</button></div>' : ''));
    }
    z.oninput = function (e) {
      var m = M(), id = e.target.id;
      if (id === 'b-de') m.de = +e.target.value; else if (id === 'b-para') m.para = e.target.value; else if (id === 'b-asunto') m.asunto = e.target.value; else if (id === 'b-cuerpo') m.cuerpo = e.target.value;
      else if (e.target.hasAttribute('data-adj')) { var i = +e.target.getAttribute('data-adj'), p = m.adj.indexOf(i); if (e.target.checked && p < 0) m.adj.push(i); if (!e.target.checked && p >= 0) m.adj.splice(p, 1); }
      B.guarda();
    };
    z.onchange = z.oninput;
    z.onclick = function (e) {
      if (e.target.closest('[data-env]')) {
        var E = ESC[s.i], m = M(), cks = E.checks(m), mal = cks.filter(function (c) { return !c.ok; });
        var adjFb = E.adj ? '<ul class="small">' + m.adj.map(function (i) { return '<li>' + esc(ADJ[i][0]) + ': ' + esc(ADJ[i][2]) + '</li>'; }).join('') + '</ul>' : '';
        if (mal.length === 0) { s.ok[s.i] = true; B.guarda(); render(); B.$('.fbz', z).innerHTML = B.hecho('Mensaje enviado (simulación). Ahora anótalo en tu registro de candidaturas: lo harás en el módulo 10.') + '<details class="note t"><summary>Ver un modelo</summary><pre style="white-space:pre-wrap;font:inherit">' + esc(E.modelo) + '</pre></details>';
          if (Object.keys(s.ok).length === ESC.length) ctx.hecho(); return; }
        B.$('.fbz', z).innerHTML = B.fb('ko', 'Antes de enviar, revisa:', '') + B.checks(cks) + adjFb + (s.intentos = (s.intentos || 0) + 1, s.intentos >= 2 ? '<details class="note t"><summary>Ver un modelo</summary><pre style="white-space:pre-wrap;font:inherit">' + esc(E.modelo) + '</pre></details>' : '');
      } else if (e.target.closest('[data-sig]')) { s.i = (s.i + 1) % ESC.length; s.intentos = 0; if (s.i === 0) { s.m = {}; s.ok = {}; } B.guarda(); render(); B.irA(z); }
    };
    render();
  };
})();
