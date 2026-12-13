/* M9 · Preparación de la entrevista (pieza 7) y simulador de entrevista.
   El simulador no usa inteligencia artificial ni graba la voz: revisa la estructura de las respuestas escritas con reglas sencillas,
   muestra qué buscaba cada pregunta y pide una autoevaluación. Las respuestas no se guardan; solo un resumen de cada sesión. */
(function () {
  'use strict';
  var B = window.BAE, esc = B.esc, ic = B.ic, st = B.st;

  /* ================= Pieza 7: preparación ================= */
  var C7 = [
    ['emp', 'Empresa y puesto', false, 'La empresa de tu oferta del módulo 4 u otra real que te interese, y el puesto.'],
    ['inv', 'Lo que he investigado de la empresa', true, 'A qué se dedica, sus clientes o pacientes, su tamaño, sus valores y algún dato reciente. Indica de dónde lo has sacado.'],
    ['pres', 'Mi presentación de un minuto («Háblame de ti»)', true, 'Quién eres profesionalmente, dos competencias con una prueba y por qué te interesa este puesto.'],
    ['ej1', 'Ejemplo 1: situación, acción y resultado', true, 'Una situación real: trabajo en equipo, un problema resuelto, un error del que aprendiste…'],
    ['ej2', 'Ejemplo 2: situación, acción y resultado', true, 'Otra competencia distinta, a ser posible relacionada con el puesto.'],
    ['ej3', 'Ejemplo 3: situación, acción y resultado', true, 'Una tercera situación que te sirva para varias preguntas.'],
    ['dif', 'Mi respuesta a una pregunta difícil', true, 'Elige una: tu mayor defecto, por qué deberían elegirte o qué respondes si te preguntan por experiencia que no tienes.'],
    ['imp', 'Cómo responderé si me hacen una pregunta improcedente', true, 'La frase con la que llevarías la conversación de vuelta a lo profesional.'],
    ['preg', 'Mis preguntas para la empresa', true, 'Dos o tres preguntas, una por línea.'],
    ['log', 'Logística', true, 'Dirección o plataforma, cómo llegarás y a qué hora, qué llevarás y tu plan B si surge un imprevisto.'],
    ['nv', 'Presentación y comunicación no verbal', true, 'Qué te pondrás según el sector y qué cuidarás: mirada, postura, ritmo, nervios.']];
  var RES = /consegu|logr|result|termin|aprend|acab|mejor|resolv|funcion|al final|desde entonces|se sigue|ahorr|redu|aument|me (pidio|pidieron|felicit|encarg)|nos (felicit|pidieron)/;
  function cks7(d) {
    var n = function (k) { return B.palabras(d[k]); }, N = function (k) { return B.norm(d[k]); };
    var ejOk = function (k) { return n(k) >= 25 && RES.test(N(k)); };
    var preg = String(d.preg || '').split(/\n|\?/).filter(function (x) { return x.replace(/[¿\s]/g, '').length > 8; }).length;
    var vac = B.vacias(d.pres || '');
    return [
      { ok: n('emp') >= 2, t: 'Empresa y puesto.' },
      { ok: n('inv') >= 20, t: 'Investigación con datos concretos (unas 20 palabras o más).' },
      { ok: n('pres') >= 40 && n('pres') <= 220 && !vac.length, t: 'Presentación de un minuto' + (vac.length ? ' sin frases vacías (' + vac.join(', ') + ')' : ' (entre 40 y 220 palabras)') + '.' },
      { ok: ejOk('ej1') && ejOk('ej2') && ejOk('ej3'), t: 'Tres ejemplos completos, cada uno con su resultado.' },
      { ok: n('dif') >= 20, t: 'Respuesta preparada a una pregunta difícil.' },
      { ok: n('imp') >= 10, t: 'Frase para redirigir una pregunta improcedente.' },
      { ok: preg >= 2, t: 'Al menos dos preguntas para la empresa.' },
      { ok: n('log') >= 15 && /hora|llegar|llevar|plan b|bateria|conexion|direccion|autobus|coche|camara|movil|antes|tren|andando/.test(N('log')), t: 'Logística resuelta, con plan B.' },
      { ok: n('nv') >= 10, t: 'Presentación y comunicación no verbal previstas.' }];
  }
  B.act.preparacion = function (z, cfg, ctx) {
    var d = B.pieza(7);
    if (!d) {
      d = {}; var p5 = B.pieza(5), p1 = B.pieza(1);
      if (p5 && p5.puesto) d.emp = p5.puesto;
      if (p1 && p1.texto) d.pres = p1.texto;
    }
    var crono = null, t0 = 0;
    function pinta() {
      B.repinta(z, '<div class="act-h"><h3>Prepara tu entrevista · pieza 7 del dossier</h3><p>Imagina que te llaman mañana para la oferta que analizaste. Prepara lo que dirás y cómo lo harás. ' +
        (d.pres && !B.pieza(7) ? 'Hemos puesto como punto de partida tu perfil del módulo 1: conviértelo en algo que se pueda decir en voz alta.' : '') + '</p></div>' +
        '<div class="side"><div class="main card pad stack">' + C7.map(function (c) {
          var campo = B.campo('e7-' + c[0], c[1], d[c[0]], { area: c[2], rows: c[0] === 'pres' || c[0].indexOf('ej') === 0 ? 5 : 3, help: c[3] });
          if (c[0] === 'pres') campo += '<div class="row"><button type="button" class="btn ghost sm" data-cr>' + ic('clock', 16) + '<span>Cronometra tu presentación en voz alta</span></button><span class="small muted" id="e7-cr" aria-live="polite"></span></div>';
          return campo;
        }).join('') +
        '<div class="row"><button type="button" class="btn" data-ok7>' + ic('doc', 18) + 'Guardar en mi dossier</button></div><div class="fbz" aria-live="polite"></div></div>' +
        '<div class="aside"><div class="card pad" id="e7-ck"></div><div class="note t">' + ic('bulb', 18) + ' Para los ejemplos, usa el método de la tarjeta 5: <b>situación</b> (dónde y cuándo), <b>acción</b> (lo que hiciste tú) y <b>resultado</b> (qué pasó y qué aprendiste).</div></div></div>');
      B.$('#e7-ck', z).innerHTML = '<b>Revisión</b>' + B.checks(cks7(d));
    }
    z.oninput = function (e) {
      var id = e.target.id || ''; if (id.indexOf('e7-') !== 0) return;
      d[id.slice(3)] = e.target.value; d.final = false; B.pieza(7, d);
      B.$('#e7-ck', z).innerHTML = '<b>Revisión</b>' + B.checks(cks7(d));
    };
    z.onclick = function (e) {
      if (e.target.closest('[data-cr]')) {
        var out = B.$('#e7-cr', z), btn = e.target.closest('[data-cr]');
        if (!crono) {
          t0 = Date.now(); btn.lastChild.textContent = 'Parar';
          crono = setInterval(function () { if (!document.body.contains(out)) { clearInterval(crono); crono = null; return; } out.textContent = Math.round((Date.now() - t0) / 1000) + ' s'; }, 500);
        } else {
          clearInterval(crono); crono = null; btn.lastChild.textContent = 'Cronometra tu presentación en voz alta';
          var sg = Math.round((Date.now() - t0) / 1000);
          out.textContent = sg + ' s: ' + (sg < 40 ? 'algo corta; añade una prueba o por qué te interesa el puesto.' : (sg > 100 ? 'algo larga; quédate con lo esencial.' : 'buena duración.'));
        }
        return;
      }
      if (!e.target.closest('[data-ok7]')) return;
      var mal = cks7(d).filter(function (c) { return !c.ok; });
      d.final = mal.length === 0; B.pieza(7, d); B.pintaBarra();
      B.$('.fbz', z).innerHTML = d.final ? B.hecho('Pieza 7 guardada en tu dossier. Ahora pon a prueba tu preparación en el simulador.') : B.fb('mid', 'Guardado como borrador.', 'Te falta: ' + mal.map(function (c) { return c.t.toLowerCase(); }).join(' '));
      if (d.final) ctx.hecho();
    };
    pinta();
  };
  B.vistaPieza = B.vistaPieza || {};
  B.vistaPieza[7] = function (d) {
    return '<div class="stack" style="gap:8px">' + C7.map(function (c) { return d[c[0]] ? '<div><b>' + esc(c[1]) + '</b><br>' + esc(d[c[0]]).replace(/\n/g, '<br>') + '</div>' : ''; }).join('') + '</div>';
  };

  /* ================= Simulador ================= */
  var ENT = {
    cercano: { quien: 'rrhh', nom: 'Elena', rol: 'Técnica de selección', estilo: 'Cercana y tranquila. Te tutea y te deja tiempo para pensar.',
      hola: '¡Hola! Soy Elena, de selección. Ponte cómodo, esto es una conversación: vamos a hablar de ti y del puesto.', adios: 'Muchas gracias por venir. Te escribiremos en unos días para contarte los siguientes pasos.',
      plan: ['ape', 'mot', 'com', 'sin', 'com', 'sit', 'mot', 'cie'], rep: .3 },
    tecnico: { quien: 'e1', nom: 'Rocío', rol: 'Responsable del equipo técnico', estilo: 'Directa y práctica: quiere saber si sabes hacer el trabajo.',
      hola: 'Buenos días. Soy Rocío, la responsable del equipo en el que trabajarías. Me interesa sobre todo cómo trabajas. Empezamos.', adios: 'Bien, ya tengo lo que necesitaba. Gracias. Selección te llamará con lo que decidamos.',
      plan: ['ape', 'tec', 'tec', 'com', 'tec', 'sit', 'cie'], rep: .5 },
    exigente: { quien: 'e2', nom: 'Tomás', rol: 'Gerente', estilo: 'Exigente y con prisa. Repregunta si la respuesta es vaga y puede hacer alguna pregunta fuera de lugar.',
      hola: 'Buenas. Soy Tomás, el gerente. Tengo poco tiempo, así que vamos al grano.', adios: 'De acuerdo. Ya te diremos algo.',
      plan: ['ape', 'dif', 'com', 'mot', 'imp', 'dif', 'com', 'cie'], rep: .6, insiste: true },
    tribunal: { quien: 'e3', nom: 'Tribunal de selección', rol: 'Presidenta, vocal técnico y vocal de recursos humanos', estilo: 'Formal: le hablan de usted y cada miembro pregunta sobre su ámbito.',
      hola: 'Buenos días. Somos el tribunal de selección. Le haremos unas preguntas por turnos; puede tomarse un momento antes de responder.', adios: 'Muchas gracias. El tribunal publicará el resultado por los cauces indicados en la convocatoria.',
      plan: ['ape', 'mot', 'com', 'tec', 'sit', 'com', 'cie'], rep: .3, formal: true,
      miembros: { ape: ['e3', 'Presidenta'], cie: ['e3', 'Presidenta'], mot: ['e5', 'Vocal de RR. HH.'], com: ['e5', 'Vocal de RR. HH.'], dif: ['e5', 'Vocal de RR. HH.'], sin: ['e4', 'Vocal técnico'], tec: ['e4', 'Vocal técnico'], sit: ['e4', 'Vocal técnico'], imp: ['e5', 'Vocal de RR. HH.'] } },
    video: { quien: 'e6', nom: 'Pilar', rol: 'Selección, por videollamada', estilo: 'Entrevista en línea. Antes revisas tu equipo y durante la llamada puede surgir algún imprevisto.',
      hola: 'Hola, ¿me oyes bien? Perfecto. Soy Pilar, de selección. Gracias por conectarte a tiempo.', adios: 'Gracias por tu tiempo. Te escribo por correo en cuanto tengamos novedades.',
      plan: ['ape', 'mot', 'sin', 'com', 'sit', 'dif', 'cie'], rep: .4, video: true }
  };
  var ORDEN = ['cercano', 'tecnico', 'exigente', 'tribunal', 'video'];
  var SECT = [['san', 'Imagen y pruebas sanitarias'], ['cui', 'Cuidados a personas'], ['adm', 'Administración y gestión'], ['mec', 'Mecánica y mantenimiento'], ['inf', 'Informática y desarrollo'], ['hos', 'Hostelería y cocina'], ['gen', 'Otro sector']];
  var TIPO = { ape: 'Apertura', mot: 'Motivación', com: 'Competencias', tec: 'Técnica', sin: 'Sin experiencia', sit: 'Situación hipotética', dif: 'Pregunta difícil', imp: 'Pregunta improcedente', cie: 'Cierre' };
  var MODOS = [['escrito', 'Escribo mis respuestas'], ['oral', 'Respondo en voz alta'], ['pareja', 'En pareja: una persona entrevista']];
  var PRECHECK = ['He probado la plataforma, la cámara y el micrófono.', 'Tengo luz de frente y un fondo neutro.', 'Estoy en un lugar tranquilo y he avisado a quien vive conmigo.', 'Mi nombre de usuario es profesional.', 'Tengo el móvil cargado como plan B y en silencio.', 'Tengo a mano mi CV y mis notas.'];
  var INCID = [
    { t: 'Se congela la imagen de Pilar y deja de oírse.', o: [['Espero unos segundos; si sigue, salgo y vuelvo a entrar, y si no puedo, aviso enseguida por correo o teléfono.', 1, 'Calma y solución: es justo lo que se valora ante un imprevisto.'], ['Sigo hablando como si nada.', 0, 'Puede que no te esté oyendo: comprueba primero la conexión.'], ['Cierro y espero a que me vuelvan a llamar.', 0, 'Toma tú la iniciativa: reconecta o avisa.']] },
    { t: 'Empieza a sonar tu móvil en mitad de una respuesta.', o: [['Lo silencio sin mirarlo, pido disculpas brevemente y sigo.', 1, 'Una disculpa breve y continuar: el imprevisto pasa casi desapercibido.'], ['Lo cojo un momento, por si es importante.', 0, 'Transmite que la entrevista no es tu prioridad.'], ['Lo dejo sonar para no interrumpir.', 0, 'El ruido distrae más que silenciarlo.']] },
    { t: 'Alguien entra en la habitación detrás de ti.', o: [['Pido un segundo, le indico con un gesto que estoy en una entrevista y continúo.', 1, 'Natural y resolutivo. Por eso conviene avisar antes en casa.'], ['Le hablo un rato para que se vaya.', 0, 'La entrevista se interrumpe demasiado.'], ['Hago como si no pasara nada aunque se oiga todo.', 0, 'Mejor resolverlo en un momento.']] },
    { t: 'Pilar te dice que no te oye bien.', o: [['Compruebo el micrófono o los auriculares, me acerco y, si sigue igual, propongo reconectar.', 1, 'Buscas la causa y propones una solución.'], ['Hablo mucho más alto.', 0, 'Si el problema es el micrófono, gritar no lo arregla.'], ['Sigo igual; ya se acostumbrará.', 0, 'Si no te oye, no puede valorarte.']] }];
  var IMP_OPC = [
    ['Respondo con todo detalle, para que no parezca que oculto algo.', 0, 'No tienes obligación de dar esa información, y darla puede perjudicarte de forma injusta.'],
    ['Redirijo con educación hacia lo profesional.', 1, 'Mantienes la calma y el control sin entrar en tu vida privada.'],
    ['Pregunto con calma qué relación tiene con el puesto.', 1, 'También es válido: invita a que reformulen o retiren la pregunta.'],
    ['Respondo de malas formas.', 0, 'Es comprensible que moleste, pero pierdes la ocasión de mostrar tu profesionalidad. Puedes no responder con firmeza y educación.']];
  var NEG = /desastre|odio|no soporto|me aburr|culpa (de|del|suya)|ni idea|lo que sea|me da igual|no se que decir|un rollo|un pesado|una pesada|eran unos/;
  var EXC = ['aquí', 'allí', 'ahí', 'así', 'jabalí', 'esquí', 'rubí', 'café', 'bebé', 'menú', 'qué', 'porqué', 'sofá', 'maní', 'sí', 'mí'];

  function sector() {
    var p1 = B.pieza(1), c = B.norm((p1 && p1.ciclo) || '');
    if (/imagen|radio|diagn|laborator|sanitar|farmac|dietet|anatom/.test(c)) return 'san';
    if (/cuidados|tcae|enfermer|dependencia|social|infantil/.test(c)) return 'cui';
    if (/administr|finanz|gestion|comercio|marketing|contab|secretar/.test(c)) return 'adm';
    if (/mecan|electromec|automo|vehicul|mantenim|electric|instalac|carrocer/.test(c)) return 'mec';
    if (/informat|desarrollo|web|multiplataforma|sistemas|redes|microinformat/.test(c)) return 'inf';
    if (/cocina|hosteler|restaur|turism|panader|alojamiento|gastronom/.test(c)) return 'hos';
    return '';
  }
  function yoPasado(txt, n) {
    if (/\b(hice|puse|tuve|estuve|dije|propuse|supe|pude|vine|fui|traje|conduje|me encargue|decidi|aprendi)\b/.test(n)) return true;
    return (String(txt).match(/[a-záéíóúñ]{3,}[éí](?![a-záéíóúñ])/gi) || []).some(function (w) { return EXC.indexOf(w.toLowerCase()) < 0; });
  }
  function elige(cfg, sec) {
    var L = B.datos.preguntas, usados = {};
    st.ent = st.ent || { seen: [], ses: [] }; st.ent.seen = st.ent.seen || [];
    return cfg.plan.map(function (tipo) {
      var pool = L.filter(function (q) { return q.t === tipo && !usados[q.id] && (tipo !== 'tec' || q.s === sec || q.s === 'gen'); });
      if (tipo === 'tec' && sec !== 'gen') { var esp = pool.filter(function (q) { return q.s === sec; }); if (esp.length) pool = esp.concat(pool.filter(function (q) { return q.s === 'gen'; }).slice(0, 2)); }
      if (cfg.formal) { var f = pool.filter(function (q) { return q.u; }); if (f.length) pool = f; }
      var nuevas = pool.filter(function (q) { return st.ent.seen.indexOf(q.id) < 0; });
      /* en las técnicas, primero las del propio sector; las generales, solo si ya han salido todas */
      if (tipo === 'tec' && sec !== 'gen') { var propias = nuevas.filter(function (q) { return q.s === sec; }); if (propias.length) nuevas = propias; }
      if (!nuevas.length) { st.ent.seen = st.ent.seen.filter(function (id) { return !pool.some(function (q) { return q.id === id; }); }); nuevas = pool; }
      var q = nuevas[Math.floor(Math.random() * nuevas.length)];
      if (q) usados[q.id] = 1;
      return q;
    }).filter(Boolean);
  }
  /* Revisión de la estructura de una respuesta escrita (reglas, no IA) */
  function analiza(txt, q) {
    var n = B.norm(txt), w = B.palabras(txt), out = [];
    var ej = B.EVIDENCIA.test(n) || /una vez|un dia|en una ocasion|recuerdo/.test(n), yo = yoPasado(txt, n), res = RES.test(n);
    out.push(w < 20 ? { ok: false, k: 'corta', t: 'Muy breve: desarrolla un poco más. Una respuesta de un minuto en voz alta son unas 120 palabras.' } :
      (w > 230 ? { ok: false, k: 'larga', t: 'Muy larga: en una entrevista conviene no pasar de dos minutos por respuesta.' } : { ok: true, t: 'Longitud adecuada (' + w + ' palabras).' }));
    var T = q.t;
    if (T === 'ape') {
      out.push({ ok: /ciclo|tecnic|grado|titulo|formacion|estudi|especialid/.test(n), t: 'Dices tu formación o especialidad.' });
      out.push({ ok: /puesto|busco|me interesa|quiero|objetivo|me gustaria|me encanta/.test(n), t: 'Dices qué buscas o qué te interesa.' });
      out.push({ ok: ej, k: 'ejemplo', t: 'Aportas alguna prueba concreta (prácticas, proyecto, dato).' });
    } else if (T === 'mot') {
      out.push({ ok: /empresa|vuestr|su (empresa|centro|taller|clinica|equipo|cocina)|he visto|he leido|me llamo la atencion|conozco|trabajais|trabajan|ofreceis|ofrecen|clientes|pacientes|servicio/.test(n), t: 'Muestras que conoces la empresa o el puesto.' });
      out.push({ ok: /me gusta|me interesa|disfrut|encaj|quiero|aprend|me motiva|me llena/.test(n), t: 'Lo conectas con tus intereses.' });
    } else if (T === 'com') {
      out.push({ ok: ej, k: 'ejemplo', t: 'Situación: describes un caso real y concreto.' });
      out.push({ ok: yo, k: 'yo', t: 'Acción: cuentas lo que hiciste tú, en primera persona.' });
      out.push({ ok: res, k: 'res', t: 'Resultado: dices cómo terminó o qué aprendiste.' });
    } else if (T === 'tec') {
      out.push({ ok: /primero|despues|luego|antes|por ultimo|finalmente|a continuacion|\d\.|compruebo|reviso|siempre/.test(n), t: 'Explicas el procedimiento por pasos.' });
      out.push({ ok: ej, k: 'ejemplo', t: 'Lo sitúas en tu experiencia (prácticas, proyecto, taller del centro).' });
    } else if (T === 'sin') {
      if (/experiencia/.test(B.norm(q.q))) out.push({ ok: /todavia|aun no|no he trabajado|con contrato|experiencia laboral|de momento/.test(n), t: 'Reconoces la situación con naturalidad.' });
      out.push({ ok: /practicas|formacion en empresa|proyecto|voluntari|ciclo|verano|taller/.test(n), t: 'Tiendes un puente con lo que sí has hecho.' });
      out.push({ ok: /aprend|aprendo|me form|curso|rapid/.test(n), t: 'Muestras capacidad de aprender.' });
    } else if (T === 'sit') {
      out.push({ ok: /haria|primero|intentaria|hablaria|comprobaria|ofreceria|pediria|dejaria|revisaria|buscaria|me pondria/.test(n), t: 'Explicas qué harías, paso a paso.' });
      out.push({ ok: /avis|comunic|pregunt|consult|explic|inform|protocolo|responsable|supervis|segur/.test(n), t: 'Muestras criterio: comunicas, consultas o sigues el protocolo.' });
    } else if (T === 'dif') {
      var qn = B.norm(q.q);
      if (/defecto|fracaso/.test(qn)) {
        out.push({ ok: !/perfeccionista|no tengo defectos|ninguno/.test(n), t: 'Eliges algo real, no un «falso defecto».' });
        out.push({ ok: /mejor|ahora|estoy|para ello|trabaj(o|ando)|he aprendido|aprendi|desde entonces|uso|utilizo/.test(n), t: 'Explicas qué haces para mejorar.' });
      } else if (/salario/.test(qn)) {
        out.push({ ok: /convenio|banda|rango|mercado|segun|informad|referencia|puestos parecidos/.test(n), t: 'Te apoyas en referencias (convenio, puestos parecidos).' });
      } else out.push({ ok: ej, k: 'ejemplo', t: 'Lo apoyas con un ejemplo o un dato.' });
    } else if (T === 'cie') {
      if (/pregunta/.test(B.norm(q.q))) out.push({ ok: /\?|¿/.test(txt), t: 'Haces al menos una pregunta.' });
      else out.push({ ok: /gracias|interes|encantad|me gustaria|disponib/.test(n), t: 'Cierras mostrando interés.' });
    }
    var vac = B.vacias(txt); if (vac.length) out.push({ ok: false, t: 'Frases vacías: ' + vac.join(', ') + '. Cámbialas por un ejemplo.' });
    if (NEG.test(n)) out.push({ ok: false, t: 'Evita hablar mal de otras personas o mostrar desinterés.' });
    return out;
  }
  function repreguntaGenerica(cks, formal) {
    var falta = function (k) { return cks.some(function (c) { return c.k === k && !c.ok; }); };
    if (falta('larga')) return formal ? 'Resúmanoslo en una frase, por favor.' : 'Resúmemelo en una frase.';
    if (falta('ejemplo') || falta('corta')) return formal ? '¿Podría ponernos un ejemplo concreto?' : '¿Puedes ponerme un ejemplo concreto?';
    if (falta('yo')) return formal ? '¿Y qué hizo usted exactamente?' : '¿Y qué hiciste tú exactamente?';
    if (falta('res')) return formal ? '¿Y cómo terminó aquello?' : '¿Y cómo terminó aquello?';
    return null;
  }

  B.act.entrevista = function (z, cfg, ctx) {
    var s = B.estado('ent', { e: 'cercano', sec: sector(), modo: 'escrito' });
    var S = null; /* sesión en curso (solo en memoria) */
    var crono = null;
    function quien(q) { var E = ENT[S.e]; if (E.miembros && q) { var m = E.miembros[q.t] || ['e3', 'Presidenta']; return { av: m[0], nom: m[1] }; } return { av: E.quien, nom: E.nom }; }
    function texto(q) { return ENT[S.e].formal && q.u ? q.u : q.q; }
    function burbuja(av, nom, txt, yo) {
      return '<div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:10px' + (yo ? ';justify-content:flex-end' : '') + '">' + (yo ? '' : '<span style="flex:0 0 auto">' + B.ilus.avatar(av, 48) + '</span>') +
        '<div class="bub' + (yo ? ' me' : '') + '"><span class="who">' + esc(nom) + '</span>' + txt + '</div>' + (yo ? '<span style="flex:0 0 auto">' + B.ilus.avatar('tu', 48) + '</span>' : '') + '</div>';
    }
    function voz(txt) { return B.hayVoz ? ' <button type="button" class="iconbtn" data-voz="' + esc(txt) + '" aria-label="Escuchar la pregunta" title="Escuchar">' + ic('vol', 18) + '</button>' : ''; }

    /* ---------- elegir entrevistador ---------- */
    function inicio() {
      var ses = (st.ent && st.ent.ses) || [];
      B.repinta(z, '<div class="act-h">' + (cfg.suelto ? '' : '<h3>Simulador de entrevista</h3>') + '<p>Elige con quién te entrevistas, tu sector y cómo quieres practicar. Cada sesión saca preguntas distintas y no repite las que ya te han hecho hasta agotar el banco.</p></div>' +
        '<div class="note info">' + ic('info', 18) + ' Este simulador <b>no usa inteligencia artificial ni graba tu voz</b>. Revisa la estructura de tus respuestas escritas con reglas sencillas (si hay ejemplo, acción, resultado, frases vacías…), te enseña qué buscaba cada pregunta y te pide que te valores. Tus respuestas no se guardan.</div>' +
        '<h4 style="margin:6px 0 0">1. Quién te entrevista</h4><div class="grid" style="--min:200px">' + ORDEN.map(function (k) {
          var E = ENT[k], sel = s.e === k;
          return '<button type="button" class="card pad stack lift" data-ent="' + k + '" aria-pressed="' + sel + '" aria-label="' + esc(E.nom + ', ' + E.rol + '. ' + E.estilo) + '" style="text-align:left;cursor:pointer;gap:6px;' + (sel ? 'box-shadow:inset 0 0 0 2.5px var(--ink0)' : '') + '">' +
            '<span class="row" style="gap:4px">' + (E.miembros ? B.ilus.avatar('e3', 44) + B.ilus.avatar('e4', 44) + B.ilus.avatar('e5', 44) : B.ilus.avatar(E.quien, 56)) + '</span>' +
            '<b>' + esc(E.nom) + '</b><span class="small muted">' + esc(E.rol) + '</span><span class="small">' + esc(E.estilo) + '</span></button>';
        }).join('') + '</div>' +
        '<div class="cols2"><div class="field"><label for="ent-sec">2. Tu sector (para las preguntas técnicas)</label><select id="ent-sec">' + '<option value="">Elige…</option>' + SECT.map(function (x) { return '<option value="' + x[0] + '"' + (s.sec === x[0] ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><span class="lbl" style="font-weight:700">3. Cómo practicas</span><span class="seg" role="group" aria-label="Modo de práctica">' + MODOS.map(function (m) { return '<button type="button" data-modo="' + m[0] + '" aria-pressed="' + (s.modo === m[0]) + '">' + esc(m[1]) + '</button>'; }).join('') + '</span>' +
        '<span class="help small muted">' + (s.modo === 'escrito' ? 'Escribes cada respuesta y el simulador revisa su estructura.' : (s.modo === 'oral' ? 'Respondes en voz alta con cronómetro y después repasas una lista de comprobación.' : 'Una persona lee las preguntas (y ve lo que buscan) y la otra responde. Quien entrevista marca la lista de observación.')) + '</span></div></div>' +
        '<div class="row"><button type="button" class="btn" data-go>' + ic('play', 18) + 'Empezar la entrevista</button>' + (ses.length ? '<span class="small muted">Sesiones completadas en este navegador: ' + ses.length + '</span>' : '') + '</div>');
    }
    function empieza() {
      if (!s.sec) { B.toast('Elige tu sector'); var sl = B.$('#ent-sec', z); if (sl) sl.focus(); return; }
      var E = ENT[s.e];
      S = { e: s.e, modo: s.modo, qs: elige(E, s.sec), i: 0, fase: E.video ? 'pre' : 'hola', r: [], pistas: 0, incid: null, incidAt: -1 };
      if (E.video) { S.incid = INCID[Math.floor(Math.random() * INCID.length)]; S.incidAt = 2 + Math.floor(Math.random() * Math.max(1, S.qs.length - 3)); }
      B.guarda(); pinta(); B.irA(z);
    }

    /* ---------- pantalla de la sesión ---------- */
    function cabecera() {
      var E = ENT[S.e];
      return '<div class="card pad row between" style="gap:10px"><span class="row" style="gap:10px;flex-wrap:nowrap">' + (E.miembros ? B.ilus.avatar('e3', 40) + B.ilus.avatar('e4', 40) + B.ilus.avatar('e5', 40) : B.ilus.avatar(E.quien, 44)) +
        '<span><b>' + esc(E.nom) + '</b><br><span class="small muted">' + esc(E.rol) + (E.video ? ' · ' + ic('phone', 14) + ' videollamada' : '') + '</span></span></span>' +
        '<span class="row" style="gap:8px"><span class="chip">' + (S.i < S.qs.length ? 'Pregunta ' + (S.i + 1) + ' de ' + S.qs.length : 'Terminada') + '</span>' + B.medidor(Math.min(1, S.i / S.qs.length)) +
        '<button type="button" class="btn ghost sm" data-salir>' + ic('x', 16) + 'Salir</button></span></div>';
    }
    function pinta() {
      if (crono) { clearInterval(crono); crono = null; }
      var E = ENT[S.e], h = cabecera(), q = S.qs[S.i], who = q ? quien(q) : null;
      if (S.fase === 'pre') {
        h += '<div class="card pad stack"><b>Antes de conectarte</b><p class="small">En una videollamada, la mitad del éxito es técnica. Marca lo que tendrías listo.</p>' +
          PRECHECK.map(function (c, k) { return '<label class="row" style="flex-wrap:nowrap;gap:10px"><input type="checkbox" data-pc="' + k + '"> <span>' + esc(c) + '</span></label>'; }).join('') +
          '<div class="row"><button type="button" class="btn" data-conecta>' + ic('phone', 18) + 'Conectarme</button></div><div class="fbz" aria-live="polite"></div></div>';
      } else if (S.fase === 'hola') {
        h += '<div class="chat">' + burbuja(E.miembros ? 'e3' : E.quien, E.miembros ? 'Presidenta' : E.nom, esc(E.hola) + voz(E.hola)) + '</div>' +
          '<div class="row"><button type="button" class="btn" data-sig>' + (E.formal ? 'Buenos días, gracias' : 'Saludar y empezar') + ic('arrow', 18) + '</button></div>';
        B.voz(E.hola);
      } else if (S.fase === 'incid') {
        h += '<div class="note warn">' + ic('warn', 18) + ' <b>Imprevisto:</b> ' + esc(S.incid.t) + '</div><div class="pick">' + S.incid.o.map(function (o, k) { return '<button type="button" class="opt" data-inc="' + k + '"><span class="l">' + B.letra(k) + '</span><span>' + esc(o[0]) + '</span></button>'; }).join('') + '</div><div class="fbz" aria-live="polite"></div>';
      } else if (S.fase === 'preg') {
        var tq = texto(q);
        h += '<div class="chat">' + burbuja(who.av, who.nom, esc(tq) + voz(tq)) + '</div>';
        if (S.modo === 'pareja') h += '<div class="note t">' + ic('eye', 18) + ' <b>Para quien entrevista:</b> lee la pregunta en voz alta. Esta pregunta busca: ' + esc(q.b) + '</div>';
        if (q.t === 'imp') {
          h += '<div class="card pad stack"><b>¿Cómo respondes?</b><div class="pick">' + IMP_OPC.map(function (o, k) { return '<button type="button" class="opt" data-imp="' + k + '"><span class="l">' + B.letra(k) + '</span><span>' + esc(o[0]) + '</span></button>'; }).join('') + '</div><div class="fbz" aria-live="polite"></div></div>';
        } else if (S.modo === 'escrito') {
          h += '<div class="card pad stack"><div class="field"><label for="ent-r">Tu respuesta</label><textarea id="ent-r" rows="6" placeholder="Escribe lo que dirías, como si hablaras."></textarea></div>' +
            '<div class="row"><button type="button" class="btn" data-resp>' + ic('chat', 18) + 'Responder</button><button type="button" class="btn ghost sm" data-pista>' + ic('bulb', 16) + 'Ver pista</button></div><div id="ent-pista" aria-live="polite"></div></div>';
        } else {
          h += '<div class="card pad stack"><p class="small">' + (S.modo === 'pareja' ? 'Quien responde contesta en voz alta. Pulsad «Empezar» al comenzar la respuesta.' : 'Responde en voz alta, como si tuvieras delante a quien te entrevista. Pulsa «Empezar» cuando arranques.') + '</p>' +
            '<div class="row"><button type="button" class="btn" data-oral>' + ic('mic', 18) + '<span>Empezar</span></button><span class="chip" id="ent-t" aria-live="off">0 s</span>' + (S.modo === 'oral' ? '<button type="button" class="btn ghost sm" data-pista>' + ic('bulb', 16) + 'Ver pista</button>' : '') + '</div><div id="ent-pista" aria-live="polite"></div></div>';
        }
        B.voz(tq);
      } else if (S.fase === 'rev') {
        var R = S.r[S.i];
        h += '<div class="chat">' + burbuja(who.av, who.nom, esc(texto(q))) + (R.txt ? burbuja('tu', 'Tú', esc(R.txt).replace(/\n/g, '<br>'), true) : '') + (R.rep ? burbuja(who.av, who.nom, esc(R.rep)) + (R.txt2 ? burbuja('tu', 'Tú', esc(R.txt2).replace(/\n/g, '<br>'), true) : '') : '') + '</div>';
        if (R.rep && R.txt2 === undefined && S.modo === 'escrito') {
          h += '<div class="card pad stack"><span class="small muted">' + esc(ENT[S.e].insiste ? 'Te repregunta porque quiere algo más concreto.' : 'Una repregunta para profundizar.') + '</span><div class="field"><label for="ent-r2">Tu respuesta a la repregunta</label><textarea id="ent-r2" rows="3"></textarea></div><div class="row"><button type="button" class="btn" data-resp2>Responder</button></div></div>';
        } else {
          h += '<div class="card pad stack">' + (R.cks ? '<b>Estructura de tu respuesta</b>' + B.checks(R.cks) : '') + (R.obs ? '<b>' + (S.modo === 'pareja' ? 'Observación de tu pareja' : 'Tu repaso') + '</b>' + B.checks(R.obs) : '') +
            '<div class="note t"><b>Qué buscaba la pregunta:</b> ' + esc(q.b) + '<br><b>Pista para responder:</b> ' + esc(q.p) + '</div>' +
            (R.rep && S.modo !== 'escrito' ? '<div class="note info">' + ic('chat', 18) + ' <b>Repregunta:</b> «' + esc(R.rep) + '» Respóndela en voz alta antes de seguir.</div>' : '') +
            '<div class="row"><span class="small"><b>¿Cómo te ha salido?</b></span><span class="seg" role="group" aria-label="Autoevaluación">' + [['2', 'Bien'], ['1', 'Mejorable'], ['0', 'Tengo que prepararla']].map(function (x) { return '<button type="button" data-auto="' + x[0] + '" aria-pressed="' + (String(R.auto) === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</span></div>' +
            '<div class="row"><button type="button" class="btn" data-sig' + (R.auto === undefined ? ' disabled' : '') + '>' + (S.i + 1 < S.qs.length ? 'Siguiente pregunta' : 'Terminar la entrevista') + ic('arrow', 18) + '</button></div></div>';
        }
      } else if (S.fase === 'fin') h += resumen();
      B.repinta(z, '<div class="stack">' + h + '</div>');
      var ta = B.$('#ent-r', z) || B.$('#ent-r2', z); if (ta) ta.focus({ preventScroll: true });
    }
    function siguiente() {
      if (S.fase === 'hola') S.fase = 'preg';
      else { S.i++; S.fase = S.i >= S.qs.length ? 'fin' : 'preg'; }
      if (S.fase === 'preg' && S.incid && S.i === S.incidAt && !S.incidHecho) S.fase = 'incid';
      if (S.fase === 'preg') { var id = S.qs[S.i].id; if (st.ent.seen.indexOf(id) < 0) { st.ent.seen.push(id); if (st.ent.seen.length > 400) st.ent.seen.shift(); } B.guarda(); }
      if (S.fase === 'fin') cierra();
      pinta(); B.irA(z);
    }
    function decideRep(q, cks) {
      var E = ENT[S.e], gen = cks ? repreguntaGenerica(cks, E.formal) : null;
      if (E.insiste && gen) return gen;
      if (q.r && Math.random() < E.rep) return E.formal ? null : q.r;
      if (gen && Math.random() < E.rep) return gen;
      return null;
    }
    function cierra() {
      var r = S.r.filter(Boolean);
      var auto = r.length ? r.reduce(function (a, x) { return a + (+x.auto || 0); }, 0) / (2 * r.length) : 0;
      var ck = 0, ckm = 0; r.forEach(function (x) { (x.cks || x.obs || []).forEach(function (c) { ckm++; if (c.ok) ck++; }); });
      st.ent.ses = st.ent.ses || [];
      st.ent.ses.push({ e: S.e, sec: s.sec, modo: S.modo, n: S.qs.length, auto: Math.round(auto * 100), est: ckm ? Math.round(ck / ckm * 100) : null });
      if (st.ent.ses.length > 30) st.ent.ses.shift();
      B.guarda();
      S.est = ckm ? ck / ckm : null; S.auto = auto;
      if (!cfg.suelto) ctx.hecho();
    }
    function resumen() {
      var E = ENT[S.e];
      var filas = S.qs.map(function (q, k) {
        var R = S.r[k] || {}, l = R.cks || R.obs || [], ok = l.filter(function (c) { return c.ok; }).length;
        return '<tr><td><span class="small muted">' + esc(TIPO[q.t]) + '</span><br>' + esc(texto(q)) + '</td><td>' + (q.t === 'imp' ? (R.impOk ? 'Bien gestionada' : 'Revisa la explicación') : (l.length ? ok + ' de ' + l.length : '—')) + '</td><td>' + esc(['Tengo que prepararla', 'Mejorable', 'Bien'][+R.auto] || '—') + '</td></tr>';
      }).join('');
      var flojas = S.qs.filter(function (q, k) { return S.r[k] && +S.r[k].auto < 2; });
      return '<div class="chat">' + burbuja(E.miembros ? 'e3' : E.quien, E.miembros ? 'Presidenta' : E.nom, esc(E.adios)) + '</div>' +
        '<section class="card pad stack pop"><h4 style="margin:0">Resumen de tu entrevista</h4>' +
        '<div class="row" style="gap:18px"><span><b>Tu valoración media</b><br>' + B.medidor(S.auto, S.auto >= .75 ? 'ok' : '') + ' ' + Math.round(S.auto * 100) + ' %</span>' +
        (S.est !== null ? '<span><b>' + (S.modo === 'escrito' ? 'Estructura de las respuestas' : 'Lista de comprobación') + '</b><br>' + B.medidor(S.est, S.est >= .75 ? 'ok' : '') + ' ' + Math.round(S.est * 100) + ' %</span>' : '') +
        (S.pistas ? '<span><b>Pistas consultadas</b><br>' + S.pistas + '</span>' : '') + '</div>' +
        '<div class="tbl"><table><thead><tr><th>Pregunta</th><th>Revisión</th><th>Tu valoración</th></tr></thead><tbody>' + filas + '</tbody></table></div>' +
        (flojas.length ? '<div class="note t"><b>Para preparar antes de tu próxima entrevista:</b><ul>' + flojas.map(function (q) { return '<li>' + esc(texto(q)) + ' <span class="small muted">— ' + esc(q.p) + '</span></li>'; }).join('') + '</ul></div>' : '<div class="note t">Te has valorado bien en todas. Prueba ahora con un entrevistador más exigente.</div>') +
        '<div class="note info">' + ic('mail', 18) + ' <b>Y después de una entrevista real:</b> anota lo que te preguntaron, envía un breve agradecimiento si encaja con la empresa y registra la candidatura en tu tablero del módulo 10.</div>' +
        '<p class="small muted">Tus respuestas no se han guardado. Si quieres conservar alguna, cópiala en tu pieza 7.</p>' +
        '<div class="row"><button type="button" class="btn" data-otra>' + ic('refresh', 18) + 'Otra sesión con preguntas nuevas</button><button type="button" class="btn ghost" data-salir>Cambiar de entrevistador</button></div></section>';
    }

    z.onchange = function (e) { if (e.target.id === 'ent-sec') { s.sec = e.target.value; B.guarda(); } };
    z.onclick = function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.hasAttribute('data-voz')) { B.voz(b.getAttribute('data-voz'), true); return; }
      if (!S) {
        if (b.hasAttribute('data-ent')) { s.e = b.getAttribute('data-ent'); B.guarda(); inicio(); }
        else if (b.hasAttribute('data-modo')) { s.modo = b.getAttribute('data-modo'); B.guarda(); inicio(); }
        else if (b.hasAttribute('data-go')) empieza();
        return;
      }
      var q = S.qs[S.i];
      if (b.hasAttribute('data-salir')) { B.callaVoz(); S = null; inicio(); B.irA(z); return; }
      if (b.hasAttribute('data-otra')) { empieza(); return; }
      if (b.hasAttribute('data-conecta')) {
        var faltan = B.$$('[data-pc]', z).filter(function (x) { return !x.checked; }).length;
        if (faltan && !S.avisado) { S.avisado = true; B.$('.fbz', z).innerHTML = B.fb('mid', 'Te faltan ' + faltan + ' comprobaciones.', 'En una entrevista real, revísalas antes de conectarte. Pulsa otra vez para entrar igualmente.'); return; }
        S.fase = 'hola'; pinta(); return;
      }
      if (b.hasAttribute('data-sig')) { siguiente(); return; }
      if (b.hasAttribute('data-inc')) {
        var o = S.incid.o[+b.getAttribute('data-inc')]; b.classList.add(o[1] ? 'ok' : 'ko'); b.disabled = true;
        B.$('.fbz', z).innerHTML = B.fb(o[1] ? 'ok' : 'ko', o[1] ? 'Bien resuelto.' : 'Hay una opción mejor.', esc(o[2])) + (o[1] ? '<div class="row"><button type="button" class="btn" data-sigi>Seguir con la entrevista' + ic('arrow', 18) + '</button></div>' : '');
        return;
      }
      if (b.hasAttribute('data-sigi')) { S.incidHecho = true; S.fase = 'preg'; var id = q.id; if (st.ent.seen.indexOf(id) < 0) st.ent.seen.push(id); B.guarda(); pinta(); return; }
      if (b.hasAttribute('data-pista')) { S.pistas++; B.$('#ent-pista', z).innerHTML = '<div class="note t fade-in">' + ic('bulb', 18) + ' ' + esc(q.p) + '</div>'; b.disabled = true; return; }
      if (b.hasAttribute('data-imp')) {
        var op = IMP_OPC[+b.getAttribute('data-imp')]; b.classList.add(op[1] ? 'ok' : 'ko'); b.disabled = true;
        S.r[S.i] = S.r[S.i] || { impOk: !!op[1] }; if (op[1] && S.r[S.i].intentos === undefined) S.r[S.i].intentos = 1;
        B.$('.fbz', z).innerHTML = B.fb(op[1] ? 'ok' : 'ko', op[1] ? 'Buena forma de gestionarla.' : 'Hay una forma mejor.', esc(op[2])) +
          (op[1] ? '<div class="note t"><b>Por qué es improcedente:</b> ' + esc(q.b) + '<br><b>Una forma de decirlo:</b> ' + esc(q.p) + '<br>Si en un proceso de selección te discriminan, puedes informarte y presentar una denuncia ante la Inspección de Trabajo y Seguridad Social.</div><div class="row"><span class="small"><b>¿Cómo te ha salido?</b></span><span class="seg" role="group" aria-label="Autoevaluación"><button type="button" data-auto="2">Bien</button><button type="button" data-auto="1">Mejorable</button><button type="button" data-auto="0">Tengo que prepararla</button></span></div><div class="row"><button type="button" class="btn" data-sig disabled>' + (S.i + 1 < S.qs.length ? 'Siguiente pregunta' : 'Terminar la entrevista') + ic('arrow', 18) + '</button></div>' : '');
        if (op[1]) B.$$('[data-imp]', z).forEach(function (x) { x.disabled = true; });
        return;
      }
      if (b.hasAttribute('data-auto')) {
        var R = S.r[S.i] = S.r[S.i] || {}; R.auto = +b.getAttribute('data-auto');
        B.$$('[data-auto]', z).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        var sg = B.$('[data-sig]', z); if (sg) sg.disabled = false;
        return;
      }
      if (b.hasAttribute('data-resp')) {
        var txt = B.$('#ent-r', z).value.trim();
        if (B.palabras(txt) < 3) { B.toast('Escribe tu respuesta antes de seguir'); return; }
        var cks = analiza(txt, q);
        S.r[S.i] = { txt: txt, cks: cks, rep: decideRep(q, cks) };
        S.fase = 'rev'; B.callaVoz(); pinta(); if (S.r[S.i].rep) B.voz(S.r[S.i].rep);
        return;
      }
      if (b.hasAttribute('data-resp2')) {
        var t2 = B.$('#ent-r2', z).value.trim(); if (B.palabras(t2) < 3) { B.toast('Responde a la repregunta'); return; }
        var R2 = S.r[S.i]; R2.txt2 = t2;
        /* la longitud se juzga en la primera respuesta; el resto, con las dos juntas */
        R2.cks = [R2.cks[0]].concat(analiza(R2.txt + ' ' + t2, q).slice(1));
        pinta(); return;
      }
      if (b.hasAttribute('data-oral')) {
        var out = B.$('#ent-t', z);
        if (!S.t0) {
          S.t0 = Date.now(); b.lastChild.textContent = 'He terminado'; b.classList.add('ko');
          crono = setInterval(function () { if (!document.body.contains(out)) { clearInterval(crono); crono = null; return; } out.textContent = Math.round((Date.now() - S.t0) / 1000) + ' s'; }, 500);
        } else {
          var seg = Math.round((Date.now() - S.t0) / 1000); S.t0 = 0; clearInterval(crono); crono = null;
          var obsL = [['He respondido a lo que me preguntaban.', 'pareja' === S.modo ? 'Ha respondido a lo que se preguntaba.' : null], ['He dado un ejemplo real o un dato concreto.', 'Ha dado un ejemplo real o un dato concreto.'], ['He contado lo que hice yo y el resultado.', 'Ha contado lo que hizo y el resultado.'], ['He hablado con calma y mirando a quien pregunta (o a la cámara).', 'Ha hablado con calma y mirando a quien pregunta.']];
          B.$('#ent-pista', z).innerHTML = '<div class="stack fade-in"><b>' + (S.modo === 'pareja' ? 'Quien entrevista marca lo que ha observado:' : 'Repasa tu respuesta:') + '</b>' + obsL.map(function (o, k) { return '<label class="row" style="flex-wrap:nowrap;gap:10px"><input type="checkbox" data-ob="' + k + '"> <span>' + esc(S.modo === 'pareja' ? (o[1] || o[0]) : o[0]) + '</span></label>'; }).join('') +
            '<p class="small">Duración: <b>' + seg + ' s</b>. ' + (seg < 20 ? 'Muy breve: desarrolla más.' : (seg > 120 ? 'Larga: intenta no pasar de dos minutos.' : 'Buena duración.')) + '</p><div class="row"><button type="button" class="btn" data-obs data-seg="' + seg + '">Ver qué buscaba la pregunta' + ic('arrow', 18) + '</button></div></div>';
          b.disabled = true;
        }
        return;
      }
      if (b.hasAttribute('data-obs')) {
        var sgs = +b.getAttribute('data-seg');
        var obs = B.$$('[data-ob]', z).map(function (x) { return { ok: x.checked, t: x.parentNode.textContent.trim() }; });
        obs.push({ ok: sgs >= 20 && sgs <= 120, t: 'Duración entre 20 segundos y 2 minutos (' + sgs + ' s).' });
        var obsCks = obs.map(function (c) { return { ok: c.ok, t: c.t }; });
        S.r[S.i] = { obs: obsCks, rep: decideRep(q, obs[1] && !obs[1].ok ? [{ k: 'ejemplo', ok: false }] : null) };
        S.fase = 'rev'; pinta(); if (S.r[S.i].rep) B.voz(S.r[S.i].rep);
        return;
      }
    };
    inicio();
  };
})();
