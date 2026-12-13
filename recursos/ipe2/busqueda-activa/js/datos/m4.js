/* Módulo 4 · Análisis de ofertas de empleo */
BAE.mod({
  n: 4, bloque: 2, escena: 'm4', min: 60, ce: ['b'], piezas: [5],
  titulo: 'Análisis de ofertas de empleo', corto: 'Ofertas', lema: 'Lee la letra pequeña antes de pulsar «Inscribirme».',
  desc: 'Requisitos, competencias y condiciones; ofertas poco claras y fraudes; decidir con criterio.', act: 'La lupa',
  arranque: {
    quien: 'javier', gesto: 'duda', capT: 'leer una oferta',
    html: '<p>A Javier le llega por mensajería una oferta: «Ayudante de cocina. 2.000 € a la semana. Sin experiencia. Empiezas hoy. Solo tienes que pagar 50 € por el uniforme». Le parece un sueño.</p><p>El mismo día ve en el portal del servicio de empleo otra oferta de ayudante de cocina en un hotel: jornada completa, salario según convenio, contrato de temporada, se valora formación en cocina. Mucho menos espectacular.</p>',
    q: '¿Cuál de las dos ofertas te genera más dudas? ¿Por qué?',
    capsula: [
      { pic: 'esc:m4', t: 'Una oferta de empleo es un mensaje que hay que saber leer: qué piden, qué ofrecen y qué no dicen.' },
      { pic: 'info:oferta', t: 'Toda oferta tiene partes: el puesto, la empresa, los requisitos obligatorios, los valorables, las competencias y las condiciones.' },
      { pic: 'av:ivan', t: 'Un requisito obligatorio que no cumples suele descartarte. Uno valorable, no: suma, pero no resta.' },
      { pic: 'av:javier', t: 'Cuidado con las ofertas demasiado buenas: pedirte dinero, tus datos bancarios o empezar sin entrevista son señales de alerta.' },
      { pic: 'esc:m4', t: 'En este módulo analizarás seis ofertas con lupa y después una oferta real que te interese: la pieza 5 de tu dossier.' }]
  },
  objetivos: [
    'Identificar las partes de una oferta y distinguir los requisitos obligatorios de los valorables.',
    'Reconocer las competencias técnicas y transversales que se piden, también las que no se dicen.',
    'Interpretar las condiciones: jornada, salario, tipo de contrato y lugar de trabajo.',
    'Detectar ofertas poco claras, discriminatorias o fraudulentas, y saber qué hacer.',
    'Decidir si te presentas a una oferta comparándola con tu perfil, y justificarlo.'],
  aprende: [
    { t: 'Anatomía de una oferta', fig: 'info:oferta', cap: 'Las partes que conviene localizar en cualquier oferta.',
      html: '<p>Las ofertas tienen formatos muy distintos, pero casi todas contienen las mismas piezas:</p><ul><li><b>El puesto</b> y, a veces, una descripción de las tareas.</li><li><b>La empresa:</b> quién es, a qué se dedica, dónde está. Si no se identifica, toma nota.</li><li><b>Los requisitos:</b> formación, experiencia, idiomas, carnés, conocimientos técnicos.</li><li><b>Las competencias:</b> cómo quieren que trabajes (en equipo, con autonomía, de cara al público…).</li><li><b>Las condiciones:</b> jornada, horario, salario, tipo de contrato, lugar, fecha de incorporación.</li><li><b>Cómo presentarte:</b> por el portal, por correo, en persona, con qué documentos y en qué plazo.</li></ul><p>Antes de decidir, lee la oferta entera dos veces: la primera para hacerte una idea; la segunda, con lupa, subrayando cada parte.</p>' },
    { t: 'Obligatorio o valorable',
      html: '<p>Es la distinción más importante al leer una oferta.</p><ul><li><b>Requisitos obligatorios</b> (o imprescindibles): sin ellos, normalmente quedas fuera del proceso. Fíjate en expresiones como «requisito», «imprescindible», «necesario», «se exige».</li><li><b>Requisitos valorables</b> (o deseables): suman puntos, pero no te descartan. Expresiones como «se valorará», «deseable», «preferiblemente», «será un plus».</li></ul><p>Muchas personas jóvenes no se presentan a ofertas porque no cumplen todo lo valorable. Es un error: si cumples lo obligatorio, preséntate y destaca lo que sí tienes.</p><p>Y al revés: si no cumples un requisito obligatorio, como un título concreto o un carné que se necesita para el trabajo diario, no pierdas el tiempo con esa oferta; apúntalo en tu plan de formación.</p>',
      piensa: { q: 'Una oferta dice: «Imprescindible carné de conducir. Se valorará experiencia de un año». Tienes el carné, pero no la experiencia. ¿Te presentas?', a: 'Sí. Cumples lo obligatorio, y lo valorable lo puedes compensar con tu formación en empresa y tus proyectos.' } },
    { t: 'Formación, experiencia y competencias',
      html: '<p><b>Formación:</b> fíjate en si piden un título concreto («Técnico en Cuidados Auxiliares de Enfermería») o algo más abierto («FP de la rama sanitaria»). En algunas profesiones el título es obligatorio por ley para ejercer; en otras, es la empresa quien decide qué pide.</p><p><b>Experiencia:</b> «Experiencia mínima de dos años» es un requisito; «se valorará experiencia» no lo es. Si no tienes experiencia laboral, recuerda que la formación en empresa, los proyectos y el voluntariado también cuentan.</p><p><b>Competencias:</b> las <b>técnicas</b> son propias del puesto (manejar un programa, una máquina, una técnica). Las <b>transversales</b> aparecen como «capacidad de trabajo en equipo», «orientación al cliente», «organización». Hay además competencias <b>implícitas</b>: un puesto de recepción en un hotel internacional pide idiomas aunque no lo diga; un turno de noche pide autonomía.</p><p>Las palabras de la oferta son tu guion: úsalas después en tu CV y en tu carta.</p>' },
    { t: 'Las condiciones de trabajo',
      html: '<p>Lee con atención lo que te ofrecen:</p><ul><li><b>Jornada:</b> completa o parcial, y el horario (mañana, tarde, partido, turnos rotativos, fines de semana).</li><li><b>Salario:</b> distingue <b>bruto</b> (lo que figura antes de descontar cotizaciones e impuestos) y <b>neto</b> (lo que recibes). Comprueba si la cifra es anual o mensual y en cuántas pagas. Si dice «según convenio», la referencia es el convenio colectivo del sector, que puedes consultar.</li><li><b>Tipo de contrato:</b> indefinido o temporal, a jornada completa o parcial.</li><li><b>Lugar:</b> presencial, híbrido o en remoto; ¿hay desplazamientos?</li><li><b>Otros:</b> formación a cargo de la empresa, incorporación, posibilidades de crecer.</li></ul><p>Las modalidades de contrato y sus condiciones las regula la normativa laboral, que cambia: las estudias a fondo en las unidades de relaciones laborales. Aquí te basta con saber identificarlas y preguntar lo que falte.</p>',
      rig: { tipo: 'buena', x: 'Si una oferta no indica las condiciones básicas, pregúntalas antes de comprometerte.' } },
    { t: 'Ofertas poco claras',
      html: '<p>No toda oferta incompleta es un fraude, pero sí te obliga a investigar. Señales de que falta información:</p><ul><li>La empresa no se identifica: «importante empresa del sector».</li><li>No se dice el salario ni el tipo de contrato: «a convenir», «según valía».</li><li>Las tareas son vagas: «proyectos variados», «funciones diversas».</li><li>Te ofrecen trabajar «como autónomo» o «como colaborador» pero con horario fijo, en sus instalaciones y siguiendo sus órdenes, igual que el resto de la plantilla. Pregunta: podría tratarse de una relación laboral que debería tener contrato.</li></ul><p>¿Qué hacer? Busca la empresa en internet y en su web, mira si tiene opiniones o noticias, y pregunta por escrito lo que falte antes de dar tus datos o desplazarte.</p>' },
    { t: 'Ofertas fraudulentas: señales de alerta',
      html: '<p>Algunas «ofertas» buscan tu dinero o tus datos. Desconfía si:</p><ul><li>Te piden <b>pagar</b> algo para acceder al puesto (material, formación, uniforme, «gastos de gestión»).</li><li>Te piden <b>datos bancarios, copia del DNI o claves</b> antes de cualquier entrevista o contrato.</li><li>El sueldo es <b>desproporcionado</b> para el puesto y la experiencia.</li><li>Te contratan <b>sin entrevista</b> y con urgencia («empieza hoy»).</li><li>El contacto es solo por <b>mensajería o un correo gratuito</b>, sin web ni dirección.</li><li>Te piden recibir dinero en tu cuenta y <b>reenviarlo</b> a otra: es una forma de usarte para blanquear dinero, y tú quedarías implicado.</li></ul><p>Si dudas, no respondas ni pagues. Puedes consultar a la línea gratuita de ayuda en ciberseguridad de INCIBE (017) y denunciarlo.</p>',
      rig: { tipo: 'recom', x: 'INCIBE ofrece una línea gratuita y confidencial de ayuda en ciberseguridad, el 017.', f: [{ t: 'INCIBE · Tu Ayuda en Ciberseguridad', u: 'https://www.incibe.es/linea-de-ayuda-en-ciberseguridad' }] } },
    { t: 'Ofertas discriminatorias',
      html: '<p>Una oferta no puede excluir a candidatos por razones que no tienen que ver con el trabajo. La ley prohíbe la discriminación en el acceso al empleo por motivos como el sexo, la edad, el origen, la religión, la discapacidad, la orientación sexual o el estado de salud, entre otros.</p><p>Por eso son señales de una oferta discriminatoria frases como «se busca chica», «menores de 30 años», «buena presencia» o pedir el estado civil. Y la ley establece expresamente que quien contrata <b>no puede preguntar por las condiciones de salud</b> de la persona aspirante.</p><p>Establecer condiciones discriminatorias en las ofertas es una infracción que puede comunicarse a la Inspección de Trabajo. Si te encuentras con una, puedes decidir no participar y denunciarla.</p>',
      rig: { tipo: 'norma', x: 'Ley 15/2022 de igualdad de trato (incluida la prohibición de preguntar por la salud del aspirante), Ley Orgánica 3/2007 de igualdad y Ley sobre Infracciones y Sanciones en el Orden Social.', f: [{ t: 'Ley 15/2022 (BOE)', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-11589' }, { t: 'LO 3/2007 (BOE)', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-6115' }, { t: 'LISOS (BOE)', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2000-15060' }] } },
    { t: '¿Me presento? Decidir con criterio',
      html: '<p>Con la oferta analizada, compárala con tu perfil en cuatro preguntas:</p><ol><li><b>¿Cumplo los requisitos obligatorios?</b> Si no, descártala o apúntala como meta.</li><li><b>¿Qué valorables tengo y cuáles no?</b> Lo que tengas, destácalo; lo que no, compénsalo con otras pruebas.</li><li><b>¿Las condiciones encajan con mis prioridades?</b> Las que definiste en el módulo 1.</li><li><b>¿Hay alguna señal de alerta?</b> Si es fraude, ni respondas. Si falta información, pregunta.</li></ol><p>Si decides presentarte, <b>adapta tu candidatura</b>: usa las palabras de la oferta en tu CV y en tu carta, y pon delante lo que más piden. Una candidatura genérica a una buena oferta es una oportunidad perdida.</p>' }],
  esquema: {
    t: 'Cómo leer una oferta', info: 'oferta',
    pie: 'Cuando localizas cada parte, la decisión se vuelve más sencilla: cumplir lo obligatorio, valorar las condiciones y descartar lo sospechoso.',
    lectura: ['Puesto y empresa: qué y quién. Si la empresa no se identifica, investiga.', 'Requisitos obligatorios: deciden si entras en el proceso.', 'Requisitos valorables: suman; no descartan.', 'Competencias técnicas y transversales: las palabras que usarás en tu CV.', 'Condiciones: jornada, salario, contrato, lugar.', 'Señales de alerta: pagos, datos bancarios, sueldos irreales, discriminación.']
  },
  ejemplos: [
    { quien: 'ivan', t: 'Iván casi no se presenta', html: '<p>Iván iba a descartar una oferta porque pedía «inglés alto, deseable». Al releerla vio que era valorable y que cumplía todo lo obligatorio. Se presentó destacando su formación en empresa en una asesoría, y le llamaron.</p>',
      ab: ['«Piden inglés alto y yo tengo básico: no me presento.»', '«El inglés es valorable. Cumplo lo obligatorio: me presento y destaco mis prácticas en una asesoría.»'] },
    { quien: 'javier', t: 'Javier no pagó', html: '<p>Javier escribió a la «empresa» de la oferta de 2.000 euros semanales para preguntar el nombre del restaurante y la dirección. Le respondieron que primero debía pagar el uniforme. No pagó, bloqueó el número y lo comunicó en el 017 de INCIBE.</p>' },
    { quien: 'lucia', t: 'Lucía pregunta lo que falta', html: '<p>Una residencia publicó una oferta sin salario ni horario. Lucía, antes de desplazarse a la entrevista, escribió preguntando el horario, el tipo de contrato y el salario de referencia. Le contestaron con todo detallado y se presentó sabiendo lo que había.</p>' }],
  practica: {
    intro: 'Tres fragmentos de ofertas para afinar la vista.',
    items: [
      { tipo: 'clasifica', q: 'Clasifica cada fragmento de una oferta para un taller.', cats: ['Obligatorio', 'Valorable', 'Condición'],
        items: [
          { t: 'Imprescindible título de Técnico en Electromecánica de Vehículos Automóviles.', c: 0, fb: '«Imprescindible» marca un requisito obligatorio.' },
          { t: 'Se valorará experiencia con vehículos híbridos.', c: 1, fb: '«Se valorará»: suma, pero no descarta.' },
          { t: 'Jornada completa de lunes a viernes, sábados alternos por la mañana.', c: 2, fb: 'Es una condición de trabajo: la jornada y el horario.' },
          { t: 'Carné de conducir B necesario para mover vehículos.', c: 0, fb: '«Necesario» y justificado por la tarea: obligatorio.' },
          { t: 'Salario según convenio colectivo del sector.', c: 2, fb: 'Es una condición: la referencia salarial es el convenio.' },
          { t: 'Deseable conocimiento de programas de diagnosis.', c: 1, fb: '«Deseable» indica valorable.' }] },
      { tipo: 'detecta', q: 'Marca las señales de alerta de esta oferta.', marco: 'Oferta recibida por mensajería',
        frases: [
          { t: 'Gestor/a de pagos desde casa, sin experiencia.', fb: 'En sí no es una alerta, aunque es un puesto poco concreto.' },
          { t: 'Gana hasta 600 € a la semana dedicando una hora al día.', mal: true, fb: 'Sueldo desproporcionado para el tiempo y la experiencia.' },
          { t: 'Solo necesitas una cuenta bancaria para recibir transferencias y reenviarlas.', mal: true, fb: 'Es el esquema de las «mulas de dinero»: te usan para blanquear dinero.' },
          { t: 'Envíanos foto de tu DNI por las dos caras para darte de alta hoy.', mal: true, fb: 'Pedir documentos de identidad antes de cualquier entrevista o contrato es una señal de alerta.' },
          { t: 'Contacto: solo por mensajería, al número indicado.', mal: true, fb: 'Sin web, ni dirección, ni empresa identificable.' }] },
      { tipo: 'motivo', q: 'Lucía lee: «Se busca auxiliar de residencia. Requisitos: mujer, menor de 30 años y soltera». ¿Qué debería saber?',
        opciones: [
          { t: 'Que esos requisitos son discriminatorios y no son legales en una oferta.', ok: true, fb: 'Sexo, edad y estado civil no pueden ser requisitos de acceso a este puesto.' },
          { t: 'Que la empresa puede pedir lo que quiera porque es privada.', fb: 'Las empresas privadas también deben respetar la prohibición de discriminar.' },
          { t: 'Que solo es ilegal si la oferta la publica una Administración.', fb: 'La prohibición alcanza también al empleo privado.' }],
        motivos: [
          { t: 'La ley prohíbe excluir a candidatos por motivos ajenos al trabajo, como el sexo, la edad o el estado civil.', ok: true, fb: 'Y establecer condiciones discriminatorias en una oferta es una infracción que puede comunicarse a la Inspección de Trabajo.' },
          { t: 'Porque las residencias no pueden contratar a mujeres jóvenes.', fb: 'No: el problema es excluir a las demás personas.' },
          { t: 'Porque toda oferta debe indicar el salario.', fb: 'No es el motivo en este caso.' }] }]
  },
  actividad: {
    intro: 'Seis ofertas ficticias con lupa: marcas sus partes, la comparas con un perfil, decides y justificas. Después analizas una oferta real que te interese (pieza 5 de tu dossier).',
    partes: [{ tipo: 'lupa', t: 'La lupa: seis ofertas' }, { tipo: 'mioferta', t: 'Tu oferta real' }]
  },
  sintesis: {
    ideas: [
      { ic: 'search', t: 'Lee la oferta <b>dos veces</b>: una para entenderla y otra con lupa.' },
      { ic: 'check', t: '<b>Obligatorio</b> decide si entras; <b>valorable</b> suma pero no descarta.' },
      { ic: 'list', t: 'Las palabras de la oferta (competencias técnicas y transversales) son <b>tu guion</b> para el CV y la carta.' },
      { ic: 'cal', t: 'Condiciones: jornada, salario <b>bruto o neto</b>, contrato y lugar. Pregunta lo que falte.' },
      { ic: 'warn', t: 'Pagar, dar datos bancarios, sueldos irreales o «empieza hoy sin entrevista»: <b>señales de fraude</b>.' },
      { ic: 'shield', t: 'Sexo, edad, estado civil o salud no son requisitos válidos: es <b>discriminación</b>.' }],
    auto: ['Distingo los requisitos obligatorios de los valorables.', 'Sé interpretar las condiciones de una oferta y qué preguntar si faltan.', 'Reconozco al menos cuatro señales de oferta fraudulenta.', 'He analizado una oferta real y decidido si me presento.']
  },
  comprueba: [
    { tipo: 'elige', q: 'Una oferta dice: «Requisito: Grado Superior en Administración y Finanzas. Se valorará inglés B2 y experiencia en contabilidad». Iván tiene el título, inglés A2 y su formación en empresa fue en una asesoría contable. ¿Qué hace?', repasa: 'Aprende · tarjetas 2 y 8',
      opciones: [
        { t: 'Se presenta y destaca su formación en empresa en contabilidad.', ok: true, fb: 'Cumple lo obligatorio y tiene parte de lo valorable.' },
        { t: 'No se presenta porque no tiene inglés B2.', fb: 'El inglés es valorable, no obligatorio.' },
        { t: 'Se presenta diciendo que tiene inglés B2 para no quedarse fuera.', fb: 'Mentir en una candidatura se descubre y te descalifica.' },
        { t: 'Espera a tener un B2 para presentarse.', fb: 'Perdería una oferta para la que cumple lo imprescindible.' }] },
    { tipo: 'clasifica', q: '¿Oferta fiable, poco clara o fraudulenta?', cats: ['Fiable', 'Poco clara', 'Fraudulenta'], repasa: 'Aprende · tarjetas 5 y 6',
      items: [
        { t: 'Clínica identificada, puesto, requisitos, jornada, salario según convenio y correo corporativo.', c: 0, fb: 'Tiene todos los elementos y la empresa es identificable.' },
        { t: '«Importante empresa» busca perfil técnico. Salario a convenir. Envía tu CV a un correo gratuito.', c: 1, fb: 'Falta información: investiga y pregunta antes de enviar datos.' },
        { t: 'Trabajo desde casa: 3.000 € al mes. Para empezar, abona 30 € de matrícula.', c: 2, fb: 'Pedir dinero y prometer sueldos irreales son señales de fraude.' },
        { t: 'Recibe transferencias en tu cuenta y reenvíalas; te quedas una comisión.', c: 2, fb: 'Es el esquema de las mulas de dinero, un delito en el que te implican.' },
        { t: 'Ayuntamiento: convocatoria publicada en el boletín oficial, con bases y plazo.', c: 0, fb: 'Es la vía oficial de publicación del empleo público.' }] },
    { tipo: 'vf', q: '¿Verdadero o falso?', repasa: 'Aprende · tarjetas 4 y 7',
      items: [
        { t: 'El salario neto es mayor que el bruto.', v: false, fb: 'Al revés: el neto es lo que queda tras descontar cotizaciones e impuestos.' },
        { t: 'Una empresa puede preguntarte en la selección por tus enfermedades.', v: false, fb: 'La Ley 15/2022 prohíbe al empleador preguntar por las condiciones de salud del aspirante.' },
        { t: '«Salario según convenio» remite al convenio colectivo del sector.', v: true, fb: 'Puedes consultarlo para saber la referencia salarial.' },
        { t: 'Si una oferta no indica el salario, es siempre un fraude.', v: false, fb: 'Puede ser una oferta poco clara: pregunta antes de decidir.' }] },
    { tipo: 'escribe', q: 'Malak ve una oferta de «desarrollador/a como colaborador autónomo, con horario fijo de 9 a 18 en nuestras oficinas». ¿Qué le aconsejas preguntar o comprobar?', repasa: 'Aprende · tarjeta 5',
      checks: [{ re: 'contrato|laboral|autonom|cuenta ajena|plantilla', si: 'Señalas el problema del falso autónomo o la relación laboral.', no: 'Fíjate en la contradicción entre «autónomo» y «horario fijo en la oficina».' },
        { re: 'pregunt|informa|aclar|salario|condicion', si: 'Propones pedir información.', no: 'Propón qué debería preguntar.' }],
      modelo: '«Que pregunte por qué no ofrecen contrato si va a trabajar con horario fijo, en sus oficinas y bajo sus órdenes, como el resto de la plantilla: podría ser una relación laboral encubierta. Y que pida el salario y las condiciones por escrito antes de decidir.»' }]
});
