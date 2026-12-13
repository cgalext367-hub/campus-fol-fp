/* Escape room «La última vacante»: seis salas encadenadas. Cada sala se resuelve con lo que hay en ella y da una letra.
   Con las seis letras se abre la puerta final. Pistas graduadas en tres niveles. */
(function () {
  'use strict';
  var B = window.BAE, esc = B.esc, ic = B.ic, st = B.st;
  var UMBRAL = .6;
  var HORAS = ['12:00', '12:20', '12:40', '13:00', '13:20', '13:40', '13:58'];
  var SALAS = [
    { t: 'Recepción', ic: 'door', letra: 'S',
      intro: 'El recepcionista no te deja pasar hasta comprobar que entiendes cómo llegan las candidaturas a esta empresa. En el tablón de la entrada hay una nota y un folleto.',
      doc: '<b>Tablón · Cómo incorpora personal Alcorón Servicios</b><ul><li>Publicamos las vacantes en nuestra web y en el servicio público de empleo.</li><li>Los picos de trabajo del verano los cubrimos con una empresa de trabajo temporal (ETT).</li><li>Muchas incorporaciones llegan por recomendación de nuestra plantilla.</li><li>Guardamos durante un año los currículums que nos llegan por correo aunque no haya oferta.</li><li>Cada primavera estamos en la feria de empleo de la comarca.</li></ul><b>Folleto de la ETT</b><p>«Te contratamos nosotros, te pagamos el salario y te cedemos a la empresa usuaria, donde tendrás las mismas condiciones esenciales que su plantilla. Nunca te cobraremos por seleccionarte, formarte o contratarte.»</p>',
      items: [
        { tipo: 'relaciona', q: 'En la sala de espera hay cinco personas que trabajan o han trabajado aquí. ¿Por qué canal llegó cada una?',
          pares: [
            ['Álex: «Mi vecina trabaja aquí y le habló de mí al encargado».', 'Red de contactos', 'Recomendación de la plantilla: mercado oculto.'],
            ['Inés: «Vi la vacante en la web del servicio público de empleo».', 'Oferta publicada', 'Mercado visible.'],
            ['Marcos: «Envié mi currículum hace seis meses, sin que hubiera oferta».', 'Autocandidatura', 'La empresa guarda los CV un año.'],
            ['Carla: «El verano pasado vine contratada por otra empresa».', 'Empresa de trabajo temporal', 'La ETT la contrató y la cedió.'],
            ['Pablo: «Conocí al jefe de personal en un estand en primavera».', 'Feria de empleo', 'Las ferias permiten un primer contacto directo.']] },
        { tipo: 'vf', q: 'Según el folleto de la ETT:',
          items: [
            { t: 'El salario de Carla se lo pagaba la ETT.', v: true, fb: 'La ETT es quien contrata y paga.' },
            { t: 'Carla tuvo que pagar a la ETT por su selección.', v: false, fb: 'No pueden cobrarle por seleccionarla, formarla o contratarla.' },
            { t: 'Carla tenía las mismas condiciones esenciales que la plantilla de Alcorón Servicios.', v: true, fb: 'Así lo indica el folleto, y así lo establece la ley de ETT.' }] }],
      pistas: ['Lee con calma el tablón: cada punto corresponde a un canal distinto.', 'Fíjate en las palabras clave: «recomendación», «sin oferta», «otra empresa», «estand».', 'Carla vino «contratada por otra empresa» en verano: es la ETT del tablón y del folleto.'] },
    { t: 'Archivo', ic: 'doc', letra: 'U',
      intro: 'En el archivo hay una carpeta con tres anuncios que han llegado esta semana. Uno es un fraude que circula por la zona. Hasta que no lo identifiques, la puerta siguiente no se abre.',
      doc: '<div class="stack" style="gap:10px"><div class="offer"><b>Anuncio A · Técnico/a de mantenimiento</b><br>Alcorón Servicios. Título de FP de la familia de Electricidad o de Instalación y Mantenimiento. Contrato y salario según convenio, jornada de mañana. Inscríbete en la oferta del servicio público de empleo.</div>' +
        '<div class="offer"><b>Anuncio B · ¡Trabaja desde casa!</b><br>Gana hasta 2.000 € a la semana sin experiencia y sin entrevistas. Solo tienes que comprar el kit de inicio (90 €). Escríbenos por mensajería; plazas limitadas, responde hoy. Envía también una foto de tu DNI y tu número de cuenta.</div>' +
        '<div class="offer"><b>Anuncio C · Recepcionista</b><br>Hotel de la comarca busca recepcionista con inglés. Salario a convenir. Envía tu CV al correo de empleo de la web del hotel.</div></div>',
      items: [
        { tipo: 'motivo', q: '¿Cuál es el anuncio fraudulento?',
          opciones: [{ t: 'El anuncio B.', ok: true, fb: 'Acumula señales de fraude.' }, { t: 'El anuncio C, porque no dice el salario.', fb: 'Le falta información, pero eso no lo convierte en un fraude: puedes preguntar.' }, { t: 'El anuncio A, porque te manda al servicio público de empleo.', fb: 'Es un canal oficial y gratuito.' }],
          motivos: [{ t: 'Te pide dinero y datos personales sensibles antes de cualquier selección.', ok: true, fb: 'Exacto: ninguna empresa seria te cobra por trabajar ni te pide el DNI y la cuenta por mensajería.' }, { t: 'Ofrece trabajar desde casa.', fb: 'El teletrabajo existe; el problema está en las demás señales.' }, { t: 'No pide experiencia.', fb: 'Muchas ofertas reales no la piden.' }] },
        { tipo: 'detecta', q: 'Marca todas las señales de alerta del anuncio B.', marco: 'Anuncio B',
          frases: [
            { t: 'Gana hasta 2.000 € a la semana sin experiencia y sin entrevistas.', mal: true, fb: 'Promesa desproporcionada y sin selección.' },
            { t: 'Solo tienes que comprar el kit de inicio (90 €).', mal: true, fb: 'Te piden dinero para empezar.' },
            { t: 'Escríbenos por mensajería.', mal: true, fb: 'No hay empresa identificada ni canal verificable.' },
            { t: 'Plazas limitadas, responde hoy.', mal: true, fb: 'Las prisas buscan que no lo compruebes.' },
            { t: 'Envía también una foto de tu DNI y tu número de cuenta.', mal: true, fb: 'Datos sensibles que pueden usarse para suplantarte.' }] }],
      pistas: ['Compara los tres anuncios: ¿cuál te pide algo a ti antes de conocerte?', 'Que falte el salario (anuncio C) es un dato incompleto, no una estafa.', 'Dinero, prisas, mensajería, datos del DNI y de la cuenta: todo está en el anuncio B.'] },
    { t: 'Recursos Humanos', ic: 'users', letra: 'P',
      intro: 'Elena, la técnica de selección, te pide ayuda: tiene que decidir si un currículum pasa la preselección, pero antes quiere saber qué le corregirías a esa persona. En su mesa hay una nota con lo que busca.',
      doc: '<b>Nota de Elena · Vacante de atención al cliente</b><ul><li>Título de FP de grado medio o superior.</li><li>Experiencia o formación en atención al cliente.</li><li>Manejo de herramientas digitales.</li><li>Disponibilidad de mañana.</li></ul>',
      items: [
        { tipo: 'detecta', q: 'Marca lo que el candidato debería corregir en su currículum.', marco: 'CV de Dani Robledo',
          frases: [
            { t: 'Correo: elreydelpartido@…', mal: true, fb: 'Correo poco profesional: mejor uno con su nombre.' },
            { t: 'Objetivo: trabajar de lo que sea.', mal: true, fb: 'No dice qué busca ni qué aporta.' },
            { t: 'Técnico en Gestión Administrativa.', fb: 'Cumple el requisito del título.' },
            { t: 'Formación en empresa en una oficina de atención al cliente: atendía llamadas y registraba incidencias.', fb: 'Experiencia formativa concreta y muy relacionada.' },
            { t: 'Competencias: «Soy muy proactivo».', mal: true, fb: 'Afirmación sin prueba.' },
            { t: 'Datos: fecha de nacimiento, estado civil y número del DNI.', mal: true, fb: 'Son datos que no hacen falta en un CV.' }] },
        { tipo: 'elige', q: 'Con la nota de Elena, ¿pasa Dani la preselección?',
          opciones: [
            { t: 'Sí: cumple el título y tiene atención al cliente y manejo digital. Conviene que corrija el correo y el objetivo.', ok: true, fb: 'Los requisitos se cumplen; los fallos de forma restan, pero no le descartan.' },
            { t: 'No: con ese correo, ni se mira el resto.', fb: 'Resta, pero Elena valora primero los requisitos.' },
            { t: 'No se puede saber sin una entrevista.', fb: 'La preselección se hace precisamente con el CV y los requisitos.' }] }],
      pistas: ['Piensa en lo que una persona de selección ve en los primeros segundos.', 'Hay cuatro cosas que corregir: dos de forma, una frase vacía y unos datos innecesarios.', 'Para decidir, compara el CV con cada punto de la nota de Elena: ¿cumple los cuatro?'] },
    { t: 'Sala de pruebas', ic: 'puzzle', letra: 'O',
      intro: 'En la sala de pruebas te esperan cuatro ejercicios psicotécnicos. No hace falta haber estudiado nada: solo razonar con calma.',
      doc: '<b>Instrucciones</b><p>Lee cada enunciado completo antes de responder. En una prueba real tendrías un tiempo limitado; aquí, tómate el que necesites.</p>',
      items: [
        { tipo: 'elige', etq: 'Numérico', q: 'Continúa la serie: 4, 9, 19, 39, …', opciones: [{ t: '79', ok: true, fb: 'Cada número es el doble del anterior más uno.' }, { t: '59', fb: 'Las diferencias no son constantes: mira la relación entre cada número y el anterior.' }, { t: '78', fb: 'Casi: después de duplicar, se suma uno.' }, { t: '69', fb: 'Prueba a multiplicar.' }] },
        { tipo: 'elige', etq: 'Lógico', q: 'Ana, Bea y Carla optan a tres puestos: recepción, almacén y contabilidad. Ana no irá a almacén. Bea no irá ni a recepción ni a almacén. ¿Qué puesto será el de Carla?', opciones: [{ t: 'Almacén', ok: true, fb: 'Bea solo puede ir a contabilidad; entonces Ana va a recepción y a Carla le queda almacén.' }, { t: 'Recepción', fb: 'Empieza por Bea: solo le queda un puesto posible.' }, { t: 'Contabilidad', fb: 'Ese puesto es de Bea.' }, { t: 'No se puede saber.', fb: 'Sí se puede: empieza por quien tiene más restricciones.' }] },
        { tipo: 'elige', etq: 'Atención', q: '¿Cuántas veces aparece exactamente el código <code>7B</code>?<br><code>7B · 1B · 7D · 7B · B7 · 7B · 78 · 7B</code>', opciones: [{ t: '4', ok: true, fb: 'Posiciones 1, 4, 6 y 8. «B7» y «78» no cuentan.' }, { t: '3', fb: 'Revisa la última posición.' }, { t: '5', fb: '«B7» no es el mismo código.' }, { t: '6', fb: 'Cuenta solo los idénticos.' }] },
        { tipo: 'elige', etq: 'Mecánico', q: 'Tres engranajes están en fila, cada uno engranado con el siguiente. El primero gira en el sentido de las agujas del reloj. ¿Hacia dónde gira el tercero?', opciones: [{ t: 'En el sentido de las agujas del reloj.', ok: true, fb: 'Cada engranaje invierte el giro: el segundo gira al revés y el tercero, como el primero.' }, { t: 'En sentido contrario a las agujas del reloj.', fb: 'Ese es el giro del segundo.' }, { t: 'No gira.', fb: 'Si están engranados en fila, giran todos.' }] }],
      pistas: ['Si te atascas, pasa al siguiente y vuelve después: en una prueba real también conviene.', 'En la serie, prueba a multiplicar; en el lógico, empieza por Bea.', 'Serie: 4×2+1 = 9. Engranajes: cada uno gira al revés que el anterior.'] },
    { t: 'Entrevista', ic: 'chat', letra: 'T',
      intro: 'La responsable del servicio te recibe en su despacho. Sobre la mesa ves su ficha de entrevista.',
      doc: '<b>Ficha de entrevista</b><p>«Buscamos a alguien que resuelva problemas y trate bien a los clientes. Valorar ejemplos concretos, comunicación y preguntas de la persona candidata.»</p>',
      items: [
        { tipo: 'motivo', q: '«Cuéntame una vez que resolviste un problema con un cliente.» ¿Qué respondes?',
          opciones: [
            { t: '«En mis prácticas, un cliente llamó enfadado porque su pedido no llegaba. Le escuché, comprobé el envío y vi que la dirección estaba mal. La corregí, le di un plazo y le llamé al día siguiente. Al final nos dio las gracias.»', ok: true, fb: 'Situación, acción y resultado, y justo lo que pide la ficha.' },
            { t: '«Se me da muy bien la gente, nunca tengo problemas con los clientes.»', fb: 'No responde a la pregunta y no demuestra nada.' },
            { t: '«Normalmente avisaba a mi tutor para que lo resolviera él.»', fb: 'Pedir ayuda está bien, pero aquí querían saber qué haces tú.' }],
          motivos: [{ t: 'Porque es un ejemplo real con lo que hice yo y cómo terminó.', ok: true, fb: 'Exacto: el método de situación, acción y resultado.' }, { t: 'Porque es la respuesta más larga.', fb: 'La longitud no importa tanto como la estructura.' }, { t: 'Porque evita hablar de problemas.', fb: 'La pregunta pide precisamente un problema.' }] },
        { tipo: 'elige', q: 'De pronto te pregunta: «¿Tienes pensado casarte pronto?». ¿Qué haces?',
          opciones: [
            { t: 'Respondo con calma: «Prefiero centrarme en lo profesional. Tengo disponibilidad de mañana, que es lo que pide el puesto».', ok: true, fb: 'No tienes que responder a una pregunta sobre tu vida privada; reconduces sin perder la calma.' },
            { t: 'Le cuento mis planes con detalle para caerle bien.', fb: 'No tienes obligación y puede perjudicarte de forma injusta.' },
            { t: 'Me enfado y le digo que es una pregunta absurda.', fb: 'Tienes razón en que sobra, pero hay formas más profesionales de no responder.' }] },
        { tipo: 'vf', q: '¿Verdadero o falso?',
          items: [
            { t: 'En una entrevista por videollamada conviene mirar a la cámara al hablar.', v: true, fb: 'Así la otra persona siente que la miras.' },
            { t: 'Si no entiendes una pregunta, es mejor responder cualquier cosa que pedir que la repitan.', v: false, fb: 'Pedir que te la repitan es normal y profesional.' },
            { t: 'Preguntar al final por los siguientes pasos del proceso muestra interés.', v: true, fb: 'Y te da información útil.' }] }],
      pistas: ['Vuelve a leer la ficha: ¿qué quiere ver la entrevistadora?', 'Busca la respuesta que cuenta una situación, lo que hiciste y el resultado.', 'Las preguntas sobre la vida privada no tienes por qué responderlas: reconduce a lo profesional.'] },
    { t: 'Salida', ic: 'flag', letra: 'E',
      intro: 'Junto a la puerta de salida está Iker, otro candidato, revisando su diario de búsqueda. Te pide ayuda para decidir qué hacer la próxima semana.',
      doc: '<b>Diario de búsqueda de Iker</b><div class="tbl"><table><thead><tr><th>Semana</th><th>Qué hizo</th><th>Resultados</th></tr></thead><tbody><tr><td>1</td><td>15 candidaturas con el mismo CV</td><td>Ninguna respuesta</td></tr><tr><td>2</td><td>18 candidaturas con el mismo CV</td><td>Ninguna respuesta</td></tr><tr><td>3</td><td>4 candidaturas adaptadas y 2 mensajes a antiguos compañeros</td><td>2 respuestas y 1 entrevista</td></tr></tbody></table></div>',
      items: [
        { tipo: 'elige', q: '¿Qué conclusión saca Iker de su diario?',
          opciones: [
            { t: 'Adaptar las candidaturas y usar su red le funciona mejor que enviar muchas iguales.', ok: true, fb: 'Con menos envíos, la semana 3 dio más resultados.' },
            { t: 'Que debe enviar todavía más candidaturas iguales.', fb: 'Las semanas 1 y 2 muestran que no funciona.' },
            { t: 'Que la semana 3 fue cuestión de suerte.', fb: 'Hubo un cambio claro en lo que hizo.' }] },
        { tipo: 'escribe', q: 'Escribe un objetivo de búsqueda para la semana 4 de Iker: concreto, medible y con plazo.',
          checks: [{ re: '\\d|una |dos |tres |cuatro |cinco |seis ', si: 'Es medible.', no: 'Añade un número.' }, { re: 'adapt|red|contact|compañer|empresa', si: 'Mantiene lo que le ha funcionado.', no: 'Incluye lo que le funcionó: adaptar o usar su red.' }, { re: 'semana|dia|viernes|lunes|antes de|hasta', si: 'Tiene plazo.', no: 'Indica el plazo.' }],
          modelo: '«Esta semana, enviar cinco candidaturas adaptadas y escribir a tres contactos de mi red antes del viernes.»' }],
      pistas: ['Compara las semanas 1 y 2 con la 3: ¿qué cambió?', 'Un buen objetivo lleva un número, una acción y un plazo.', 'Por ejemplo: «cinco candidaturas adaptadas antes del viernes».'] }];

  B.act.escape = function (z) {
    if (!st.esc) st.esc = { hechas: [], fin: false, pistas: 0, sala: 0, pv: {} };
    var E = st.esc; E.pv = E.pv || {}; E.hechas = E.hechas || [];
    if (E.sala === undefined) E.sala = Math.min(E.hechas.length, 5);
    function codigo() {
      return '<div class="code" aria-label="Letras conseguidas">' + SALAS.map(function (s, i) { var on = E.hechas.indexOf(i) >= 0; return '<span class="' + (on ? 'on' : '') + '" aria-label="Sala ' + (i + 1) + ': ' + (on ? s.letra : 'sin resolver') + '">' + (on ? s.letra : '?') + '</span>'; }).join('') + '</div>';
    }
    function mapa() {
      return '<div class="row" style="gap:8px">' + SALAS.map(function (s, i) {
        var hecha = E.hechas.indexOf(i) >= 0, abierta = i <= E.hechas.length, act = i === E.sala && !E.puerta;
        return '<button type="button" class="btn sm' + (act ? ' gold' : ' ghost') + '" data-sala="' + i + '"' + (abierta ? '' : ' disabled') + ' style="' + (act ? '' : 'color:#fff;box-shadow:inset 0 0 0 1.5px #8A92A8') + '" aria-current="' + (act ? 'step' : 'false') + '">' + ic(hecha ? 'tick' : (abierta ? s.ic : 'lock'), 16) + (i + 1) + '. ' + esc(s.t) + '</button>';
      }).join('') + (E.hechas.length >= 6 ? '<button type="button" class="btn sm' + (E.puerta ? ' gold' : ' ghost') + '" data-puerta style="' + (E.puerta ? '' : 'color:#fff;box-shadow:inset 0 0 0 1.5px #8A92A8') + '">' + ic('key', 16) + 'Puerta final</button>' : '') + '</div>';
    }
    function sala(i) {
      var S = SALAS[i], hecha = E.hechas.indexOf(i) >= 0, pv = E.pv[i] || 0;
      return '<div class="card pad stack"><div class="row between"><h3 style="margin:0">' + ic(S.ic, 22) + ' Sala ' + (i + 1) + ' · ' + esc(S.t) + '</h3><span class="chip">' + HORAS[i] + '</span></div>' +
        '<p>' + esc(S.intro) + '</p><div class="note t">' + S.doc + '</div>' +
        (hecha ? '<div class="note ok">' + ic('tick', 18) + ' Sala resuelta: conseguiste la letra <b>' + S.letra + '</b>. Puedes volver a jugarla si quieres.</div>' : '') +
        '<div id="esc-q"></div>' +
        '<div class="card pad stack" style="background:var(--bg)"><div class="row between"><b>' + ic('bulb', 18) + ' Pistas</b><button type="button" class="btn ghost sm" data-pista' + (pv >= 3 ? ' disabled' : '') + '>' + (pv >= 3 ? 'No quedan pistas' : 'Pedir pista ' + (pv + 1) + ' de 3') + '</button></div>' +
        (pv ? '<ol class="small" style="margin:0">' + S.pistas.slice(0, pv).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>' : '<span class="small muted">Las pistas van de más general a más concreta. Úsalas si te atascas.</span>') + '</div>' +
        '<div id="esc-res" aria-live="polite"></div></div>';
    }
    function puerta() {
      return '<div class="card pad stack"><h3 style="margin:0">' + ic('key', 22) + ' La puerta del despacho de dirección</h3><p>Son las 13:40. La puerta tiene un teclado de seis letras. Una nota dice: <i>«La clave es lo que has venido a conseguir. Ordena las letras que has reunido.»</i></p>' +
        '<div class="field"><label for="esc-cod">Escribe la palabra</label><input id="esc-cod" maxlength="6" autocomplete="off" style="text-transform:uppercase;letter-spacing:.3em;font-weight:800;font-size:1.3rem;max-width:240px"></div>' +
        '<div class="row"><button type="button" class="btn" data-abre>' + ic('key', 18) + 'Abrir</button></div><div id="esc-res" aria-live="polite"></div></div>';
    }
    function final() {
      return '<div class="card pad stack pop"><h3 style="margin:0">' + ic('star', 22) + ' ¡Lo has conseguido!</h3><p>Son las 13:58. Entregas tu candidatura completa en el despacho de dirección, dos minutos antes del cierre. La directora sonríe: «Has demostrado que sabes buscar, elegir, presentarte y organizarte. Te llamaremos el lunes».</p>' +
        '<p class="small">Pistas usadas: <b>' + E.pistas + '</b>. ' + (E.pistas === 0 ? '¡Sin ninguna pista!' : (E.pistas <= 6 ? 'Buen trabajo.' : 'Repasa los módulos de las salas en las que más pistas necesitaste.')) + '</p>' +
        '<div class="row"><a class="btn" href="#/final">' + ic('flag', 18) + 'Ir al caso final</a><a class="btn ghost" href="#/dossier">' + ic('doc', 18) + 'Revisar mi dossier</a><button type="button" class="btn ghost" data-reinicia>' + ic('refresh', 18) + 'Jugar de nuevo</button></div></div>';
    }
    function pinta() {
      var h = '<div class="esc"><div class="row" style="gap:20px;align-items:center"><div class="map" style="flex:0 1 300px">' + B.ilus.escena('escape', E.hechas) + '</div>' +
        '<div class="stack" style="flex:1 1 320px"><span class="chip sand" style="align-self:flex-start">Escape room</span><h2 style="margin:0">La última vacante</h2><p>Alcorón Servicios cierra hoy a las 14:00 su proceso de selección: es la última vacante del año. Llegas a las 12:00. Recorre las seis salas; en cada una conseguirás una letra. Con las seis abrirás el despacho de dirección.</p>' + codigo() + '</div></div>' +
        mapa() + '<div id="esc-z">' + (E.fin ? final() : (E.puerta ? puerta() : sala(E.sala))) + '</div></div>';
      B.repinta(z, h);
      if (!E.fin && !E.puerta) monta(E.sala);
    }
    function monta(i) {
      var S = SALAS[i];
      B.quiz.render(B.$('#esc-q', z), S.items, {
        onFin: function (p, m) {
          var ok = m ? p / m >= UMBRAL : true, res = B.$('#esc-res', z);
          if (ok) {
            if (E.hechas.indexOf(i) < 0) E.hechas.push(i);
            B.guarda();
            res.innerHTML = '<div class="done-banner pop"><span class="ico">' + ic('key', 24, 2.4) + '</span><div><b>¡Puerta abierta!</b><br><span>Consigues la letra <b style="font-size:1.3rem">' + S.letra + '</b>.</span></div></div><div class="row"><button type="button" class="btn" data-sigsala>' + (E.hechas.length >= 6 ? 'Ir a la puerta final' : 'Siguiente sala') + ic('arrow', 18) + '</button></div>';
            var code = B.$('.code', z); if (code) code.outerHTML = codigo();
            var mp = B.$('.map', z); if (mp) mp.innerHTML = B.ilus.escena('escape', E.hechas);
          } else {
            res.innerHTML = B.fb('ko', 'La puerta sigue cerrada.', 'Necesitas acertar más. Vuelve a leer el documento de la sala, pide una pista si la necesitas y pulsa «Repetir».');
          }
        }
      });
    }
    z.onclick = function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.hasAttribute('data-sala')) { E.sala = +b.getAttribute('data-sala'); E.puerta = false; B.guarda(); pinta(); B.irA(B.$('#esc-z', z)); }
      else if (b.hasAttribute('data-puerta')) { E.puerta = true; B.guarda(); pinta(); B.irA(B.$('#esc-z', z)); }
      else if (b.hasAttribute('data-pista')) {
        var i = E.sala; E.pv[i] = Math.min(3, (E.pv[i] || 0) + 1); E.pistas++; B.guarda();
        var cont = b.closest('.card'); var pv = E.pv[i];
        cont.innerHTML = '<div class="row between"><b>' + ic('bulb', 18) + ' Pistas</b><button type="button" class="btn ghost sm" data-pista' + (pv >= 3 ? ' disabled' : '') + '>' + (pv >= 3 ? 'No quedan pistas' : 'Pedir pista ' + (pv + 1) + ' de 3') + '</button></div><ol class="small" style="margin:0">' + SALAS[i].pistas.slice(0, pv).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>';
      }
      else if (b.hasAttribute('data-sigsala')) {
        if (E.hechas.length >= 6) E.puerta = true;
        else { for (var k = 0; k < 6; k++) if (E.hechas.indexOf(k) < 0) { E.sala = k; break; } }
        B.guarda(); pinta(); B.irA(B.$('#esc-z', z));
      }
      else if (b.hasAttribute('data-abre')) {
        var v = B.norm(B.$('#esc-cod', z).value).replace(/[^a-z]/g, ''), res = B.$('#esc-res', z);
        if (v === 'puesto') { E.fin = true; E.puerta = false; B.guarda(); pinta(); B.irA(B.$('#esc-z', z)); B.toast('¡Escape room completada!'); }
        else res.innerHTML = B.fb('ko', 'No se abre.', v.length === 6 ? 'Tienes las letras S, U, P, O, T y E. ¿Qué palabra forman que tenga que ver con lo que buscas?' : 'La clave tiene seis letras.');
      }
      else if (b.hasAttribute('data-reinicia')) { st.esc = E = { hechas: [], fin: false, pistas: 0, sala: 0, pv: {} }; B.guarda(); pinta(); B.irA(z); }
    };
    z.onkeydown = function (e) { if (e.key === 'Enter' && e.target.id === 'esc-cod') { var b = B.$('[data-abre]', z); if (b) b.click(); } };
    pinta();
  };
})();
