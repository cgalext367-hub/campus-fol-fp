/* M1 · Brújula profesional: diagnóstico del perfil en cinco pasos → piezas 1 (perfil) y 2 (objetivo). */
(function () {
  'use strict';
  var B = window.BAE, esc = B.esc, ic = B.ic;
  var INTERESES = ['Trabajar con personas y ayudarlas', 'Trabajar con las manos y con herramientas', 'Resolver problemas técnicos', 'Trabajar con datos, números y documentos',
    'Crear cosas nuevas o diseñar', 'Usar ordenadores y tecnología', 'Organizar y coordinar a otras personas', 'Vender, convencer o negociar',
    'Cuidar de la salud o el bienestar de otros', 'Trabajar al aire libre o moviéndome', 'Investigar y aprender cosas nuevas', 'Seguir procedimientos precisos y con calidad'];
  var MOTIVOS = ['Estabilidad', 'Aprender y crecer', 'Ayudar a otras personas', 'Un buen sueldo', 'Autonomía para decidir', 'Buen ambiente de trabajo', 'Reconocimiento', 'Conciliar con mi vida personal'];
  var EXPECT = ['Horario de mañana', 'Cerca de casa', 'Contrato estable', 'Teletrabajo', 'Posibilidad de formación', 'Trabajar en equipo', 'Jornada completa', 'Jornada parcial (para seguir estudiando)', 'Trabajar fuera de España'];
  var PERSONALES = ['Comunicación', 'Trabajo en equipo', 'Organización y planificación', 'Resolución de problemas', 'Atención al cliente o al paciente', 'Adaptación a los cambios',
    'Aprendizaje rápido', 'Iniciativa', 'Gestión del estrés', 'Atención al detalle', 'Liderazgo', 'Responsabilidad'];
  var PASOS = ['Intereses', 'Competencias', 'Mapa', 'Objetivo', 'Perfil'];

  B.act.brujula = function (z, cfg, ctx) {
    var s = B.estado('brujula', { paso: 0, int: {}, mot: {}, exp: [], ciclo: '', tec: ['', '', ''], per: {}, mapa: {}, obj: {}, perfil: '' });
    function guarda() { B.guarda(); }
    function cab() {
      return '<div class="act-h"><h3>Brújula profesional</h3><p>Tu diagnóstico personal. Todo se guarda en este navegador mientras avanzas.</p></div>' +
        '<div class="steps" aria-label="Pasos">' + PASOS.map(function (p, i) { return '<span class="' + (i === s.paso ? 'on' : (i < s.paso ? 'ok' : '')) + '">' + (i + 1) + ' ' + p + '</span>'; }).join('') + '</div>';
    }
    function nav(prevOk, sigTxt) {
      return '<div class="navstep">' + (s.paso > 0 ? '<button type="button" class="btn ghost" data-ir="' + (s.paso - 1) + '">' + ic('arrowl', 18) + 'Paso anterior</button>' : '<span></span>') +
        '<button type="button" class="btn" data-sig>' + esc(sigTxt || 'Siguiente paso') + ic('arrow', 18) + '</button></div><div class="fbz" aria-live="polite"></div>';
    }
    function seg(nombre, i, val) {
      return '<span class="seg" role="group" aria-label="Cuánto">' + ['Mucho', 'Algo', 'Poco'].map(function (o, v) { return '<button type="button" data-' + nombre + '="' + i + '" data-v="' + v + '" aria-pressed="' + (val === v) + '">' + o + '</button>'; }).join('') + '</span>';
    }
    var P = [];
    P[0] = function () {
      return '<div class="card pad stack"><h4 style="font-size:1.1rem">¿Cuánto te atrae cada actividad?</h4><div class="auto">' + INTERESES.map(function (t, i) { return '<div class="it"><span>' + esc(t) + '</span>' + seg('int', i, s.int[i]) + '</div>'; }).join('') + '</div></div>' +
        '<div class="card pad stack"><h4 style="font-size:1.1rem">¿Cuánto pesa cada motivación?</h4><div class="auto">' + MOTIVOS.map(function (t, i) { return '<div class="it"><span>' + esc(t) + '</span>' + seg('mot', i, s.mot[i]) + '</div>'; }).join('') + '</div></div>' +
        '<div class="card pad stack"><h4 style="font-size:1.1rem">Elige hasta dos condiciones innegociables</h4><p class="small muted">Lo que no estás dispuesto a ceder ahora mismo. Menos es más: si todo es innegociable, nada lo es.</p><div class="row" style="gap:8px">' +
        EXPECT.map(function (t, i) { return '<button type="button" class="btn sm ' + (s.exp.indexOf(i) >= 0 ? 'dark' : 'ghost') + '" data-exp="' + i + '" aria-pressed="' + (s.exp.indexOf(i) >= 0) + '">' + esc(t) + '</button>'; }).join('') + '</div></div>' + nav();
    };
    P[1] = function () {
      return '<div class="card pad stack"><h4 style="font-size:1.1rem">Tus competencias técnicas</h4>' + B.campo('b-ciclo', 'Tu ciclo formativo', s.ciclo, { ph: 'Por ejemplo: Técnico Superior en Imagen para el Diagnóstico' }) +
        '<p class="small muted">Escribe tres cosas que sabes hacer de tu profesión. Empieza con un verbo y sé concreto: «Programar formularios web accesibles», no «Informática».</p>' +
        s.tec.map(function (t, i) { return B.campo('b-tec' + i, 'Competencia técnica ' + (i + 1), t, { ph: ['Por ejemplo: Preparar y colocar al paciente para radiografías simples', 'Por ejemplo: Registrar facturas y conciliar cuentas con un programa contable', 'Por ejemplo: Diagnosticar averías con equipos de diagnosis'][i] }); }).join('') + '</div>' +
        '<div class="card pad stack"><h4 style="font-size:1.1rem">Tus competencias personales, con prueba</h4><p class="small muted">Elige tres y escribe una situación real que lo demuestre: de tus prácticas, de clase, de un trabajo, del voluntariado o de tu vida.</p><div class="row" style="gap:8px">' +
        PERSONALES.map(function (t, i) { var on = s.per[i] !== undefined; return '<button type="button" class="btn sm ' + (on ? 'dark' : 'ghost') + '" data-per="' + i + '" aria-pressed="' + on + '">' + esc(t) + '</button>'; }).join('') + '</div>' +
        Object.keys(s.per).map(function (i) { return B.campo('b-per' + i, 'Prueba de «' + PERSONALES[i] + '»', s.per[i], { area: true, rows: 2, ph: 'Situación concreta + lo que hiciste + resultado' }); }).join('') + '</div>' + nav();
    };
    P[2] = function () {
      var m = s.mapa;
      return '<p>Rellena los cuatro cuadros con frases cortas. En «Aspectos que mejorar», añade qué vas a hacer.</p><div class="cols2">' +
        [['fort', 'Fortalezas', 'Lo que haces bien y puedes demostrar', '#E3F2E9'], ['mej', 'Aspectos que mejorar (con plan)', 'Lo que te falta y cómo lo vas a conseguir', '#FBEAE2'], ['opo', 'Oportunidades', 'Lo que tu entorno te ofrece: sectores, bolsas, contactos', '#E6EEFB'], ['dif', 'Dificultades', 'Lo que te lo pone difícil: poca oferta, competencia, distancia', '#FDF3D3']].map(function (c) {
          return '<div class="card pad stack" style="background:' + c[3] + '">' + B.campo('b-' + c[0], c[1], m[c[0]], { area: true, rows: 4, help: c[2] }) + '</div>';
        }).join('') + '</div>' + nav();
    };
    P[3] = function () {
      var o = s.obj;
      return '<div class="side"><div class="main card pad stack">' + B.campo('b-opu', '¿Qué puesto o puestos?', o.pu, { ph: 'Técnico/a de…, auxiliar de…, desarrollador/a…' }) + B.campo('b-ose', '¿En qué sector o tipo de empresa?', o.se, { ph: 'Clínicas privadas, talleres oficiales, agencias digitales…' }) +
        B.campo('b-ozo', '¿Dónde? (zona, desplazamiento, teletrabajo)', o.zo, { ph: 'En la provincia, a menos de 30 km, en teletrabajo…' }) + B.campo('b-opl', '¿En qué plazo?', o.pl, { ph: 'En los próximos tres meses' }) +
        B.campo('b-oco', '¿Con qué condiciones mínimas?', o.co, { ph: 'Jornada completa, horario de mañana…' }) + B.campo('b-ob', 'Plan B: un puesto alternativo que también te acerque', o.b, { ph: 'Mientras tanto, recepcionista en una clínica…' }) + '</div>' +
        '<div class="aside"><div class="card pad stack"><b>Tu objetivo, en una frase</b><p id="b-frase" style="font-size:1.05rem;line-height:1.55"></p><div id="b-ock"></div></div></div></div>' + nav();
    };
    P[4] = function () {
      var o = s.obj, top = INTERESES.filter(function (t, i) { return s.int[i] === 0; }).slice(0, 3);
      var per = Object.keys(s.per).map(function (i) { return PERSONALES[i].toLowerCase(); });
      return '<div class="side"><div class="main card pad stack"><p>Ahora, tu perfil profesional en tres a cinco líneas. Usa este esquema: <b>quién eres</b> (tu título), <b>qué sabes hacer</b> (dos o tres competencias con prueba) y <b>qué buscas o aportas</b>.</p>' +
        B.campo('b-perfil', 'Mi perfil profesional', s.perfil, { area: true, rows: 6, max: 900, ph: 'Técnica en… con formación en empresa en…, donde… Busco…' }) + '<p class="counter" id="b-cnt"></p>' +
        '<div class="row"><button type="button" class="btn" data-guarda>' + ic('doc', 18) + 'Guardar perfil y objetivo en mi dossier</button></div><div class="fbz" aria-live="polite"></div></div>' +
        '<div class="aside"><div class="card pad stack"><b>Tus materiales</b><span class="small"><b>Ciclo:</b> ' + esc(s.ciclo || '—') + '</span>' +
        '<span class="small"><b>Técnicas:</b> ' + esc(s.tec.filter(Boolean).join('; ') || '—') + '</span><span class="small"><b>Personales:</b> ' + esc(per.join(', ') || '—') + '</span>' +
        '<span class="small"><b>Te atrae:</b> ' + esc(top.join('; ').toLowerCase() || '—') + '</span><span class="small"><b>Objetivo:</b> ' + esc(o.pu || '—') + '</span></div><div class="card pad" id="b-pck"></div></div></div>' +
        '<div class="navstep"><button type="button" class="btn ghost" data-ir="3">' + ic('arrowl', 18) + 'Paso anterior</button></div>';
    };
    function frase() {
      var o = s.obj, t = '';
      if (o.pu) t += esc(o.pu); if (o.se) t += ' en ' + esc(o.se); if (o.zo) t += ', ' + esc(o.zo); if (o.pl) t += ', ' + esc(o.pl); if (o.co) t += ', con ' + esc(o.co);
      if (t) t = t.charAt(0).toUpperCase() + t.slice(1) + '.'; if (o.b) t += ' Alternativa: ' + esc(o.b) + '.';
      return t || '<span class="muted">Rellena los campos y aquí aparecerá tu objetivo.</span>';
    }
    function ckObj() {
      var o = s.obj;
      return [{ ok: !!(o.pu && o.pu.length > 4), t: 'Puesto concreto' }, { ok: !!o.se, t: 'Sector o tipo de empresa' }, { ok: !!o.zo, t: 'Zona o modalidad' }, { ok: !!o.pl, t: 'Plazo' }, { ok: !!o.co, t: 'Condiciones mínimas' }, { ok: !!o.b, t: 'Plan B' }];
    }
    function ckPerfil() {
      var t = s.perfil || '', w = B.palabras(t), ciclo = B.norm(s.ciclo).split(/\s+/).filter(function (x) { return x.length > 5; });
      var vac = B.vacias(t);
      return [
        { ok: w >= 30 && w <= 110, t: w < 30 ? 'Es demasiado corto (' + w + ' palabras). Apunta a entre 40 y 90.' : (w > 110 ? 'Es largo (' + w + ' palabras). Recórtalo a lo esencial.' : 'Longitud adecuada (' + w + ' palabras).') },
        { ok: /tecnic|titulad|grado|ciclo|formacion/.test(B.norm(t)) || ciclo.some(function (x) { return B.norm(t).indexOf(x) >= 0; }), t: 'Dice quién eres profesionalmente (tu título o tu formación).' },
        { ok: /practicas|formacion en empresa|proyecto|voluntari|verano|trabaje|colabore|realice|coordine|atendi|organice|desarrolle|repare|prepare|gestione|ayude|apoye/.test(B.norm(t)), t: 'Incluye al menos una prueba (algo que hiciste: prácticas, proyecto, trabajo…).' },
        { ok: /busco|me gustaria|quiero|aportar|incorporarme|mi objetivo|interesad/.test(B.norm(t)), t: 'Dice qué buscas o qué aportas.' },
        { ok: vac.length === 0, t: vac.length ? 'Cambia por hechos: ' + vac.join(', ') + '.' : 'Sin frases vacías.' }];
    }
    function render() {
      B.repinta(z, cab() + '<div class="stack fade-in">' + P[s.paso]() + '</div>');
      if (s.paso === 3) actObj();
      if (s.paso === 4) actPerfil();
    }
    function actObj() { var f = B.$('#b-frase', z); if (f) f.innerHTML = frase(); var c = B.$('#b-ock', z); if (c) c.innerHTML = B.checks(ckObj()); }
    function actPerfil() { var c = B.$('#b-pck', z); if (c) c.innerHTML = '<b>Revisión automática</b>' + B.checks(ckPerfil()); var n = B.$('#b-cnt', z); if (n) n.textContent = B.palabras(s.perfil) + ' palabras'; }
    function valida() {
      if (s.paso === 0) {
        var n = Object.keys(s.int).length + Object.keys(s.mot).length;
        if (n < INTERESES.length + MOTIVOS.length) return 'Valora todas las actividades y motivaciones (te faltan ' + (INTERESES.length + MOTIVOS.length - n) + ').';
        if (!Object.keys(s.int).some(function (k) { return s.int[k] === 0; })) return 'Marca al menos una actividad con «Mucho»: necesitamos saber qué te atrae de verdad.';
      }
      if (s.paso === 1) {
        if (!s.ciclo || s.tec.filter(function (t) { return B.palabras(t) >= 3; }).length < 2) return 'Escribe tu ciclo y al menos dos competencias técnicas concretas (tres palabras o más).';
        var ks = Object.keys(s.per);
        if (ks.length < 3) return 'Elige tres competencias personales.';
        var flojas = ks.filter(function (k) { return B.palabras(s.per[k]) < 8; });
        if (flojas.length) return 'Desarrolla la prueba de «' + PERSONALES[flojas[0]] + '»: cuenta una situación concreta (8 palabras o más).';
      }
      if (s.paso === 2) {
        var m = s.mapa;
        if (!m.fort || !m.mej || !m.opo || !m.dif) return 'Rellena los cuatro cuadros.';
        if (!/voy a|estoy|curso|practic|plan|mejorar|aprender|apunt|empez|mes/.test(B.norm(m.mej))) return 'En «Aspectos que mejorar», añade qué vas a hacer para mejorar (un curso, practicar, un plazo…).';
      }
      if (s.paso === 3 && ckObj().filter(function (c) { return !c.ok; }).length > 1) return 'Completa tu objetivo: te faltan ' + ckObj().filter(function (c) { return !c.ok; }).map(function (c) { return c.t.toLowerCase(); }).join(', ') + '.';
      return '';
    }
    z.oninput = function (e) {
      var id = e.target.id || '';
      if (id === 'b-ciclo') s.ciclo = e.target.value;
      else if (/^b-tec\d$/.test(id)) s.tec[+id.slice(5)] = e.target.value;
      else if (/^b-per\d+$/.test(id)) s.per[id.slice(5)] = e.target.value;
      else if (/^b-(fort|mej|opo|dif)$/.test(id)) s.mapa[id.slice(2)] = e.target.value;
      else if (/^b-o/.test(id)) { s.obj[id.slice(3)] = e.target.value; actObj(); }
      else if (id === 'b-perfil') { s.perfil = e.target.value; actPerfil(); }
      guarda();
    };
    z.onclick = function (e) {
      var b;
      if ((b = e.target.closest('[data-int],[data-mot]'))) {
        var k = b.hasAttribute('data-int') ? 'int' : 'mot', i = b.getAttribute('data-' + k);
        s[k][i] = +b.getAttribute('data-v'); guarda();
        B.$$('[data-' + k + '="' + i + '"]', z).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      } else if ((b = e.target.closest('[data-exp]'))) {
        var x = +b.getAttribute('data-exp'), p = s.exp.indexOf(x);
        if (p >= 0) s.exp.splice(p, 1); else if (s.exp.length < 2) s.exp.push(x); else { B.toast('Solo dos: quita una antes de elegir otra'); return; }
        guarda(); render(); var nb = B.$('[data-exp="' + x + '"]', z); if (nb) nb.focus();
      } else if ((b = e.target.closest('[data-per]'))) {
        var j = b.getAttribute('data-per');
        if (s.per[j] !== undefined) delete s.per[j]; else if (Object.keys(s.per).length < 3) s.per[j] = ''; else { B.toast('Elige solo tres'); return; }
        guarda(); render(); var nb2 = B.$('[data-per="' + j + '"]', z); if (nb2) nb2.focus();
      } else if ((b = e.target.closest('[data-ir]'))) {
        s.paso = +b.getAttribute('data-ir'); guarda(); render(); B.irA(z);
      } else if (e.target.closest('[data-sig]')) {
        var err = valida();
        if (err) { B.$('.fbz', z).innerHTML = B.fb('mid', 'Antes de seguir', esc(err)); return; }
        if (s.paso === 3) B.pieza(2, { pu: s.obj.pu, se: s.obj.se, zo: s.obj.zo, pl: s.obj.pl, co: s.obj.co, b: s.obj.b, exp: s.exp.map(function (i) { return EXPECT[i]; }), final: ckObj().every(function (c) { return c.ok; }) });
        s.paso++; guarda(); render(); B.irA(z);
      } else if (e.target.closest('[data-guarda]')) {
        var cks = ckPerfil(), fallos = cks.filter(function (c) { return !c.ok; });
        var top = INTERESES.filter(function (t, i) { return s.int[i] === 0; });
        B.pieza(1, { ciclo: s.ciclo, texto: s.perfil, tec: s.tec.filter(Boolean), per: Object.keys(s.per).map(function (i) { return { c: PERSONALES[i], p: s.per[i] }; }), intereses: top, mapa: s.mapa, final: fallos.length <= 1 });
        var p2 = B.pieza(2); if (!p2) B.pieza(2, { pu: s.obj.pu, se: s.obj.se, zo: s.obj.zo, pl: s.obj.pl, co: s.obj.co, b: s.obj.b, exp: s.exp.map(function (i) { return EXPECT[i]; }), final: false });
        B.$('.fbz', z).innerHTML = fallos.length <= 1 ? B.hecho('Tu perfil y tu objetivo ya están en tu dossier (piezas 1 y 2).' + (fallos.length ? ' Revisa el aviso pendiente para mejorarlo.' : '')) :
          B.fb('mid', 'Guardado como borrador.', 'Se ha guardado, pero mejóralo: ' + fallos.map(function (c) { return c.t; }).join(' '));
        if (fallos.length <= 1) ctx.hecho();
        B.pintaBarra();
      }
    };
    render();
  };

  B.vistaPieza = B.vistaPieza || {};
  B.vistaPieza[1] = function (d) {
    return '<div class="stack" style="gap:10px"><p style="font-size:1.05rem;line-height:1.6">' + esc(d.texto || '') + '</p>' +
      (d.tec && d.tec.length ? '<p><b>Competencias técnicas:</b> ' + esc(d.tec.join('; ')) + '.</p>' : '') +
      (d.per && d.per.length ? '<div><b>Competencias personales con prueba:</b><ul>' + d.per.map(function (x) { return '<li><b>' + esc(x.c) + ':</b> ' + esc(x.p) + '</li>'; }).join('') + '</ul></div>' : '') +
      (d.mapa ? '<div class="tbl"><table><tbody><tr><td><b>Fortalezas</b><br>' + esc(d.mapa.fort || '') + '</td><td><b>Aspectos que mejorar</b><br>' + esc(d.mapa.mej || '') + '</td></tr><tr><td><b>Oportunidades</b><br>' + esc(d.mapa.opo || '') + '</td><td><b>Dificultades</b><br>' + esc(d.mapa.dif || '') + '</td></tr></tbody></table></div>' : '') + '</div>';
  };
  B.vistaPieza[2] = function (d) {
    var t = [d.pu, d.se ? 'en ' + d.se : '', d.zo, d.pl, d.co ? 'con ' + d.co : ''].filter(Boolean).join(', ');
    return '<div class="stack" style="gap:8px"><p style="font-size:1.1rem;line-height:1.55"><b>' + esc(t.charAt(0).toUpperCase() + t.slice(1)) + '.</b></p>' + (d.b ? '<p><b>Plan B:</b> ' + esc(d.b) + '.</p>' : '') +
      (d.exp && d.exp.length ? '<p><b>Innegociable ahora mismo:</b> ' + esc(d.exp.join(' y ').toLowerCase()) + '.</p>' : '') + '</div>';
  };
})();
