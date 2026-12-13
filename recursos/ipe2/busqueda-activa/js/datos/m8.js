/* Módulo 8 · Procesos de selección */
BAE.mod({
  n: 8, bloque: 3, escena: 'm8', min: 60, ce: ['a', 'c'], piezas: [],
  titulo: 'Procesos de selección', corto: 'Selección', lema: 'Entender el juego para jugarlo bien.',
  desc: 'Fases de la selección, pruebas profesionales y psicotécnicas, dinámicas de grupo y lo que se evalúa.', act: 'Un día en Recursos Humanos',
  arranque: {
    quien: 'rrhh', capT: 'del otro lado de la mesa',
    html: '<p>Elena tiene que cubrir una plaza de técnico de mantenimiento. Han llegado 60 candidaturas. Con un filtro de requisitos se quedan 18; tras revisar los currículums, 8; tras una llamada breve, 5 pasan a una prueba práctica; 3 a la entrevista final. Solo una persona firmará el contrato.</p><p>Cada fase busca algo distinto, y en cada una se queda gente por motivos que a veces no tienen nada que ver con lo técnico.</p>',
    q: '¿En qué fase crees que se queda fuera más gente? ¿Por qué?',
    capsula: [
      { pic: 'esc:m8', t: 'Un proceso de selección es el camino que sigue una empresa para elegir, entre varias candidaturas, a la persona más adecuada para un puesto.' },
      { pic: 'info:embudo', t: 'Funciona como un embudo: reclutamiento, preselección, pruebas, entrevistas y decisión. En cada fase quedan menos personas.' },
      { pic: 'av:rrhh', t: 'En cada fase se evalúa algo distinto: requisitos, competencias técnicas, aptitudes, actitudes y encaje con el equipo.' },
      { pic: 'av:nadia', t: 'En el empleo público, el proceso lo marcan las bases de la convocatoria, con pruebas iguales para todos.' },
      { pic: 'esc:m8', t: 'En este módulo vivirás un día en Recursos Humanos: primero seleccionando y después como candidato.' }]
  },
  objetivos: [
    'Describir las fases habituales de un proceso de selección y qué se busca en cada una.',
    'Conocer las pruebas profesionales, psicotécnicas y de conocimientos, y cómo prepararlas.',
    'Saber cómo funcionan las dinámicas de grupo y qué se observa en ellas.',
    'Identificar las competencias que se evalúan y cómo demostrarlas.',
    'Diferenciar la selección en el sector privado y en el empleo público.'],
  aprende: [
    { t: 'Qué es un proceso de selección', fig: 'info:embudo', cap: 'Cada fase deja pasar a menos personas.',
      html: '<p>Un proceso de selección es el conjunto de pasos que sigue una organización para elegir a la persona más adecuada para un puesto. «Más adecuada» no siempre significa «con más títulos»: significa la que mejor encaja con las tareas, el equipo y la forma de trabajar.</p><p>Las fases más habituales son <b>reclutamiento</b>, <b>preselección</b>, <b>pruebas</b>, <b>entrevistas</b> y <b>decisión</b>. Una pequeña empresa puede resolverlo todo en una conversación; una grande, en varias semanas y con varias pruebas.</p><p>Conocer las fases te da ventaja: sabes qué se espera de ti en cada momento y puedes prepararte. Y te ayuda a no tomarte un «no» como algo personal: a menudo depende de cuántas personas había y de qué buscaba exactamente la empresa.</p>' },
    { t: 'Reclutamiento y preselección',
      html: '<p>El <b>reclutamiento</b> es atraer candidaturas. Puede ser <b>interno</b> (personas que ya trabajan en la empresa) o <b>externo</b>: ofertas publicadas, servicios de empleo, ETT y agencias, centros de formación, red de contactos o candidaturas espontáneas recibidas.</p><p>La <b>preselección</b> reduce la lista. Se revisan los requisitos obligatorios, se leen los currículums y las cartas, y a veces se hace una <b>llamada breve</b> para comprobar el interés, la disponibilidad o algún dato. Muchas empresas usan programas que filtran por palabras clave.</p><p>Aquí es donde más gente se queda fuera, por eso es tan importante lo que aprendiste en los módulos 4, 5 y 6: cumplir lo obligatorio, adaptar el CV y dejar claro lo que aportas. Ten el teléfono operativo y contesta con profesionalidad: esa llamada ya forma parte del proceso.</p>' },
    { t: 'Pruebas profesionales y de conocimientos',
      html: '<p>Las <b>pruebas profesionales</b> comprueban que sabes hacer el trabajo: preparar una receta, diagnosticar una avería, colocar a un paciente en un maniquí, resolver un caso contable, maquetar una página. A veces son una jornada de prueba o un pequeño encargo.</p><p>Las pruebas de <b>conocimientos</b> son exámenes sobre la materia del puesto, la normativa o los procedimientos. Y hay pruebas de <b>idiomas</b> o de herramientas digitales.</p><p>Cómo prepararlas:</p><ul><li>Repasa las tareas que aparecen en la oferta: son pistas de lo que te pueden pedir.</li><li>Practica con casos reales de tu ciclo.</li><li>Pregunta, si no te lo dicen, qué tipo de prueba es y cuánto dura.</li><li>Durante la prueba, explica lo que haces y por qué: el razonamiento también se valora.</li><li>Cuida la seguridad y la higiene: en una prueba práctica se observan desde el primer minuto.</li></ul>' },
    { t: 'Pruebas psicotécnicas',
      html: '<p>Las pruebas psicotécnicas miden capacidades y rasgos de forma estandarizada. Hay dos grandes grupos:</p><ul><li><b>De aptitudes:</b> razonamiento verbal (relaciones entre palabras), numérico (series, cálculos), abstracto (figuras y patrones), espacial, atención y memoria. Suelen tener tiempo limitado.</li><li><b>De personalidad o de competencias:</b> cuestionarios sobre cómo sueles actuar. No hay respuestas «buenas» o «malas»: buscan saber si tu forma de trabajar encaja con el puesto.</li></ul><p>Consejos: practica con ejercicios de cada tipo para familiarizarte con el formato; lee bien las instrucciones; gestiona el tiempo y no te bloquees en una pregunta; en los cuestionarios de personalidad, responde con sinceridad y coherencia (las respuestas forzadas para «quedar bien» suelen detectarse).</p><p>También se usan en muchas oposiciones de determinados cuerpos, según indiquen sus bases.</p>' },
    { t: 'Dinámicas de grupo',
      html: '<p>En una dinámica de grupo, varias personas candidatas resuelven juntas un caso, debaten un tema o completan una tarea mientras quienes seleccionan observan. No se busca quién «gana», sino <b>cómo se comporta cada persona</b> en un grupo.</p><p>Se observa, por ejemplo: si escuchas y respetas los turnos; si aportas ideas y las argumentas; si ayudas al grupo a organizarse y a cumplir el tiempo; si integras a quien no participa; cómo gestionas el desacuerdo; si eres capaz de llegar a una conclusión.</p><p>Lo que resta: monopolizar la conversación, interrumpir, descalificar a otros, no participar nada o intentar «liderar» sin escuchar. Un buen papel es aportar, escuchar, resumir lo que se ha dicho y proponer cómo avanzar.</p>',
      piensa: { q: 'Si en una dinámica alguien no ha hablado nada, ¿qué puedes hacer tú?', a: 'Invitarle a participar sin ponerle en evidencia: «Lucía, ¿tú qué opinas de la segunda opción?». Integrar a otros es una competencia muy valorada.' } },
    { t: 'Las competencias que se evalúan',
      html: '<p>Además de los requisitos, las empresas evalúan <b>competencias</b>: técnicas (saber hacer el trabajo) y transversales. Las transversales más buscadas en perfiles que empiezan suelen ser:</p><ul><li><b>Comunicación</b> clara y respetuosa.</li><li><b>Trabajo en equipo</b> y cooperación.</li><li><b>Responsabilidad</b> y fiabilidad: puntualidad, cumplir lo que dices.</li><li><b>Capacidad de aprendizaje</b> y adaptación.</li><li><b>Orientación al cliente o al paciente.</b></li><li><b>Resolución de problemas</b> e iniciativa.</li></ul><p>Las <b>actitudes</b> se observan en todo el proceso: cómo contestas al teléfono, si llegas puntual, cómo tratas a la persona de recepción, cómo reaccionas ante una pregunta difícil. Las <b>aptitudes</b>, en las pruebas. Las dos cuentan.</p>' },
    { t: 'Decisión, comunicación e incorporación',
      html: '<p>Al final, quien selecciona compara a las personas finalistas, a veces pide <b>referencias</b> (con tu permiso) y toma una decisión. Puede haber una última entrevista con la persona responsable del equipo.</p><p>Si te eligen, recibirás una <b>propuesta</b>: puesto, condiciones, fecha de incorporación. Antes de aceptar, asegúrate de entender las condiciones y pregunta lo que no esté claro. El contrato puede incluir un <b>periodo de prueba</b>, cuyas reglas fija la normativa laboral y el convenio, que estudias en otras unidades.</p><p>Si no te eligen, puedes agradecer la oportunidad y pedir, con educación, algún comentario para mejorar. Muchas empresas guardan candidaturas para futuras vacantes: un buen cierre deja la puerta abierta.</p>',
      rig: { tipo: 'buena', x: 'Pide por escrito las condiciones de la propuesta antes de aceptarla.' } },
    { t: 'Selección en el sector público',
      html: '<p>En el empleo público, el proceso está regulado y es igual para todas las personas aspirantes. Se rige por los principios de <b>igualdad, mérito, capacidad y publicidad</b>, y lo detallan las <b>bases</b> de cada convocatoria: requisitos, temario, tipo de pruebas, puntuación y plazos.</p><p>Las pruebas pueden incluir exámenes de conocimientos, casos prácticos, pruebas psicotécnicas, entrevistas, cursos o periodos de prácticas, y reconocimientos médicos cuando el puesto lo requiere. En el concurso-oposición se suman los méritos (formación, experiencia).</p><p>Diferencias con la empresa privada: hay menos margen para la improvisación y más para la preparación. La constancia, la organización del estudio y la gestión de la presión el día del examen son competencias clave. Y conviene revisar con cuidado las listas provisionales y los plazos para reclamar.</p>',
      rig: { tipo: 'norma', x: 'EBEP: principios de acceso y tipos de pruebas selectivas.', f: [{ t: 'EBEP (BOE)', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11719' }] } }],
  esquema: {
    t: 'El embudo de la selección', info: 'embudo',
    pie: 'En cada fase se evalúa algo distinto. Prepararte para cada una multiplica tus posibilidades de llegar al final.',
    lectura: ['Reclutamiento: atraer candidaturas (internas y externas).', 'Preselección: requisitos, currículum, carta y llamada breve.', 'Pruebas: profesionales, de conocimientos, psicotécnicas, dinámicas de grupo.', 'Entrevistas: individuales, en panel o por videollamada.', 'Decisión: comparación, referencias, propuesta e incorporación.']
  },
  ejemplos: [
    { quien: 'samuel', t: 'La prueba práctica de Samuel', html: '<p>En el taller le pidieron diagnosticar una avería en un coche. Samuel se puso los guantes, explicó en voz alta cada comprobación y, cuando no supo algo, lo dijo y propuso cómo averiguarlo. No encontró la avería a tiempo, pero le contrataron: valoraron su método, su seguridad y su honestidad.</p>' },
    { quien: 'ivan', t: 'Iván en una dinámica', html: '<p>En una dinámica de grupo, Iván notó que dos personas discutían sin avanzar. Resumió las dos posturas, propuso combinar lo mejor de cada una y recordó al grupo que quedaban diez minutos. No habló más que nadie, pero fue quien hizo avanzar al grupo.</p>' },
    { quien: 'nadia', t: 'Nadia y las bases', html: '<p>Nadia se presentó a la bolsa del servicio de salud. Leyó las bases, preparó la documentación de sus méritos y apuntó las fechas en su calendario. Cuando salió la lista provisional, comprobó que una de sus formaciones no estaba valorada y presentó una alegación dentro de plazo.</p>' }],
  practica: {
    intro: 'Ponte en situación.',
    items: [
      { tipo: 'ordena', q: 'Ordena las fases de un proceso de selección habitual.',
        pasos: ['Reclutamiento: se publica la oferta y llegan candidaturas.', 'Preselección: revisión de requisitos y currículums, y llamada breve.', 'Pruebas profesionales o psicotécnicas.', 'Entrevista con selección y con la persona responsable del equipo.', 'Decisión, propuesta e incorporación.'] },
      { tipo: 'clasifica', q: 'En una dinámica de grupo, ¿estas conductas suman o restan?', cats: ['Suman', 'Restan'],
        items: [
          { t: 'Resumir lo que se ha dicho para que el grupo avance.', c: 0, fb: 'Facilita el trabajo del grupo.' },
          { t: 'Interrumpir para imponer tu idea.', c: 1, fb: 'Muestra poca escucha.' },
          { t: 'Invitar a hablar a quien no ha participado.', c: 0, fb: 'Integra al grupo.' },
          { t: 'No decir nada para no equivocarte.', c: 1, fb: 'Sin participar no se puede valorar nada de ti.' },
          { t: 'Recordar el tiempo que queda y proponer una conclusión.', c: 0, fb: 'Orientación al resultado.' },
          { t: 'Descalificar la propuesta de otra persona.', c: 1, fb: 'Puedes discrepar con argumentos, sin descalificar.' }] },
      { tipo: 'elige', q: 'Te llaman para una «breve entrevista telefónica» mientras vas en el autobús con mucho ruido. ¿Qué haces?',
        opciones: [
          { t: 'Agradeces la llamada, explicas que estás en un lugar con ruido y propones devolverla en diez minutos.', ok: true, fb: 'Muestras interés y profesionalidad, y te aseguras de hacer bien la entrevista.' },
          { t: 'Contestas como puedas: no quieres perder la oportunidad.', fb: 'Te arriesgas a no oír bien y a dar respuestas pobres.' },
          { t: 'No coges el teléfono y esperas a que vuelvan a llamar.', fb: 'Puede que no vuelvan a llamar.' },
          { t: 'Dices que ya no te interesa para no complicarte.', fb: 'Perderías una oportunidad por un problema que tiene solución.' }] }]
  },
  actividad: {
    intro: 'Primero te sientas en la silla de selección: preseleccionas candidaturas y observas una dinámica. Después cambias de lado: prueba profesional, psicotécnicos y una dinámica como candidato.',
    partes: [{ tipo: 'rrhh', t: 'Seleccionas tú', lado: 'sel' }, { tipo: 'rrhh', t: 'Eres candidato', lado: 'cand' }]
  },
  sintesis: {
    ideas: [
      { ic: 'filter', t: 'La selección es un <b>embudo</b>: reclutamiento, preselección, pruebas, entrevistas y decisión.' },
      { ic: 'doc', t: 'En la <b>preselección</b> se queda más gente: requisitos, CV adaptado y teléfono operativo.' },
      { ic: 'brief', t: 'Pruebas <b>profesionales</b>: explica lo que haces y cuida la seguridad desde el primer minuto.' },
      { ic: 'puzzle', t: '<b>Psicotécnicos</b>: practica el formato, gestiona el tiempo y responde con sinceridad a los de personalidad.' },
      { ic: 'users', t: '<b>Dinámicas</b>: aportar, escuchar, integrar y ayudar a concluir.' },
      { ic: 'building', t: 'Empleo público: <b>bases</b>, pruebas iguales para todos, plazos y listas.' }],
    auto: ['Sé qué se evalúa en cada fase de un proceso de selección.', 'He practicado pruebas psicotécnicas de varios tipos.', 'Sé cómo comportarme en una dinámica de grupo.', 'Sé qué hacer si me llaman por teléfono en mal momento.']
  },
  comprueba: [
    { tipo: 'relaciona', q: 'Relaciona cada prueba con lo que evalúa.', repasa: 'Aprende · tarjetas 3 a 5',
      pares: [
        ['Prueba profesional', 'Que sabes hacer las tareas del puesto', 'Es una muestra real del trabajo.'],
        ['Psicotécnico de aptitudes', 'Capacidades como el razonamiento o la atención', 'Con tiempo limitado y formato estandarizado.'],
        ['Cuestionario de personalidad', 'Cómo sueles actuar en el trabajo', 'No hay respuestas correctas: se busca encaje.'],
        ['Dinámica de grupo', 'Cómo te comportas con otras personas', 'Comunicación, cooperación, liderazgo, gestión del desacuerdo.']] },
    { tipo: 'motivo', q: 'En un cuestionario de personalidad aparece: «Prefiero terminar una tarea antes de empezar otra». ¿Cómo respondes?', repasa: 'Aprende · tarjeta 4',
      opciones: [
        { t: 'Con sinceridad, según cómo sueles trabajar.', ok: true, fb: 'Las respuestas forzadas suelen detectarse por incoherencias.' },
        { t: 'Lo que crees que quiere oír la empresa.', fb: 'Es arriesgado: puedes caer en contradicciones y, si encajas a la fuerza, quizá el puesto no te convenga.' },
        { t: 'Siempre la opción intermedia, para no mojarte.', fb: 'Un perfil plano no ayuda a nadie a conocerte.' }],
      motivos: [
        { t: 'Estos cuestionarios buscan el encaje, no respuestas correctas, y detectan incoherencias.', ok: true, fb: 'Exacto.' },
        { t: 'Porque se puntúan como un examen.', fb: 'No: no hay respuestas buenas o malas.' },
        { t: 'Porque son obligatorios por ley.', fb: 'No es una cuestión legal.' }] },
    { tipo: 'vf', q: '¿Verdadero o falso?', repasa: 'Aprende · tarjetas 2, 7 y 8',
      items: [
        { t: 'Las actitudes se observan durante todo el proceso, desde la primera llamada.', v: true, fb: 'Puntualidad, trato, forma de comunicarte: todo cuenta.' },
        { t: 'En el empleo público, cada tribunal decide libremente qué pruebas hacer, sin bases.', v: false, fb: 'Las pruebas y criterios están en las bases de la convocatoria.' },
        { t: 'Si no te eligen, puedes pedir con educación algún comentario para mejorar.', v: true, fb: 'Y dejar la puerta abierta para futuras vacantes.' },
        { t: 'Antes de aceptar una propuesta, conviene tener claras las condiciones.', v: true, fb: 'Pídelas por escrito y pregunta lo que no entiendas.' }] },
    { tipo: 'escribe', q: 'En una dinámica, dos compañeros discuten sin avanzar y quedan diez minutos. ¿Qué dirías?', repasa: 'Aprende · tarjeta 5',
      checks: [{ re: 'resum|las dos|ambas|los dos|propon|combinar|votar|decid', si: 'Ayudas al grupo a avanzar.', no: 'Propón una forma de avanzar (resumir, combinar, decidir).' }, { re: 'minut|tiempo|queda', si: 'Tienes en cuenta el tiempo.', no: 'Recuerda el tiempo disponible.' }],
      modelo: '«Si os parece, resumo: Ana propone empezar por la publicidad y Luis por el presupuesto. Podemos fijar primero el presupuesto en dos minutos y repartirlo después. Nos quedan diez minutos para concluir.»' }]
});
