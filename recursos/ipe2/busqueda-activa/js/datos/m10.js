/* Módulo 10 · Plan personal de búsqueda de empleo */
BAE.mod({
  n: 10, bloque: 3, escena: 'm10', min: 70, ce: ['b'], piezas: [8],
  titulo: 'Plan personal de búsqueda de empleo', corto: 'Mi plan', lema: 'Tu búsqueda, con método.',
  desc: 'Objetivos, canales, calendario, registro de empresas y candidaturas, indicadores y mejora continua.', act: 'Reto de 4 semanas y Mi plan',
  arranque: {
    quien: 'javier', gesto: 'duda', capT: 'de buscar a ratos a buscar con método',
    html: '<p>Javier lleva un mes buscando trabajo de cocina. Cada noche mira portales en el móvil y se apunta a todo lo que ve. Ha enviado cuarenta candidaturas con el mismo currículum.</p><p>No le ha llamado nadie, y no sabe por qué. Tampoco recuerda a qué empresas ha escrito. Su conclusión: «Esto no funciona, no hay trabajo».</p>',
    q: '¿Es verdad que «no funciona»? ¿Qué está fallando en la búsqueda de Javier?',
    capsula: [
      { pic: 'esc:m10', t: 'Buscar empleo es un proyecto: tiene objetivos, tareas, un calendario y una forma de saber si avanzas.' },
      { pic: 'av:javier', t: 'Mucha actividad no siempre es buena búsqueda. Cuarenta candidaturas iguales pueden valer menos que cinco bien hechas.' },
      { pic: 'info:ciclo', t: 'Un buen plan es un ciclo: planificas, actúas, registras, revisas y ajustas.' },
      { pic: 'info:embudo', t: 'Los indicadores te dicen dónde está el atasco: si no te llaman, si no pasas la entrevista o si no encuentras ofertas.' },
      { pic: 'esc:m10', t: 'Primero vivirás cuatro semanas de búsqueda con Javier. Después harás tu propio plan: la pieza 8 de tu dossier.' }]
  },
  objetivos: [
    'Organizar la búsqueda de empleo como un proyecto personal con objetivos concretos.',
    'Seleccionar y combinar canales y distribuir el tiempo de forma equilibrada.',
    'Registrar empresas y candidaturas, y hacer un seguimiento ordenado.',
    'Medir los resultados con indicadores y ajustar la estrategia.',
    'Cuidar la motivación y saber dónde pedir apoyo.'],
  aprende: [
    { t: 'Buscar empleo es un proyecto', fig: 'info:ciclo', cap: 'Planificar, actuar, registrar, revisar y ajustar.',
      html: '<p>Buscar trabajo «cuando me acuerdo» suele dar pocos resultados y mucho desánimo. Si lo tratas como un <b>proyecto</b>, sabes qué haces cada semana y por qué.</p><p>Un plan de búsqueda tiene cinco partes:</p><ol><li><b>Objetivos:</b> qué buscas y qué quieres conseguir en las próximas semanas.</li><li><b>Canales y acciones:</b> por dónde vas a buscar y qué harás en cada canal.</li><li><b>Calendario:</b> cuándo lo harás.</li><li><b>Registro:</b> empresas y candidaturas, con su estado y el siguiente paso.</li><li><b>Indicadores y revisión:</b> cómo sabrás si funciona y qué cambiarás si no.</li></ol><p>Ya tienes casi todo: tu objetivo profesional (módulo 1), tus canales (módulo 3), tus documentos (módulos 5 a 7) y tu preparación de entrevista (módulo 9). El plan lo une.</p>' },
    { t: 'De tu objetivo profesional a objetivos de búsqueda',
      html: '<p>Tu <b>objetivo profesional</b> (módulo 1) dice qué puesto buscas, en qué sector y en qué zona. Los <b>objetivos de búsqueda</b> dicen qué vas a hacer para conseguirlo en un plazo concreto.</p><p>Un buen objetivo de búsqueda es:</p><ul><li><b>Concreto:</b> «Enviar candidaturas adaptadas a cocinas de hoteles y restaurantes de Linares y Úbeda».</li><li><b>Medible:</b> lleva un número: «tres por semana».</li><li><b>Con plazo:</b> «durante las próximas cuatro semanas».</li><li><b>Realista:</b> que puedas cumplirlo con el tiempo que tienes.</li><li><b>Tuyo:</b> depende de tus acciones, no de lo que decidan otros.</li></ul><p>Fíjate en lo último: «conseguir trabajo este mes» no depende solo de ti. «Contactar con diez empresas este mes», sí. Por eso los objetivos de búsqueda se formulan sobre <b>acciones</b>.</p>',
      piensa: { q: '¿Es un buen objetivo «buscar trabajo todos los días»?', a: 'No del todo: no es medible ni dice qué harás. Mejor: «De lunes a jueves, de 10 a 12, buscar y enviar al menos una candidatura adaptada al día».' } },
    { t: 'Elegir y combinar canales',
      html: '<p>En el módulo 3 elegiste tus canales principales. En el plan, decide <b>qué acción concreta</b> harás en cada uno y con qué frecuencia:</p><ul><li><b>Servicio público de empleo:</b> mantener la inscripción y la demanda al día, revisar sus ofertas y pedir orientación.</li><li><b>Portales:</b> configurar alertas con tus palabras clave y revisarlas en un horario fijo, no a todas horas.</li><li><b>Autocandidatura:</b> una lista de empresas a las que escribirás o visitarás.</li><li><b>Red de contactos:</b> a quién vas a escribir esta semana: tutor de prácticas, profesorado, antiguos compañeros.</li><li><b>Red profesional digital:</b> actualizar el perfil y escribir a personas del sector.</li></ul><p>La clave es <b>combinar</b> el mercado visible (ofertas publicadas) y el oculto (puestos que se cubren sin publicarse). Depender de un solo canal deja fuera muchas oportunidades.</p>' },
    { t: 'Registro de empresas',
      html: '<p>Haz una lista de <b>empresas objetivo</b>: las que podrían contratarte aunque ahora no tengan ofertas publicadas. Te servirá para las autocandidaturas, para la red de contactos y para preparar entrevistas.</p><p>Para cada empresa, anota:</p><ul><li>nombre, actividad y localidad;</li><li>web o redes y cómo contactar (correo de empleo, persona responsable, formulario);</li><li>por qué te interesa y qué podrías aportar;</li><li>si conoces a alguien que trabaje allí.</li></ul><p>¿Dónde encontrarlas? En tu formación en empresa, en guías y directorios de empresas de la zona, en polígonos industriales y centros comerciales, en los perfiles de las empresas en redes profesionales, en las ofertas de los portales (aunque no sean para tu puesto) y preguntando a tu red.</p>' },
    { t: 'Organizar las candidaturas',
      html: '<p>Cada candidatura es una pequeña historia que hay que poder seguir. Usa un <b>tablero</b> con columnas por estado:</p><ul><li><b>Por enviar:</b> ofertas o empresas que has localizado.</li><li><b>Enviada:</b> con la fecha y el canal.</li><li><b>En proceso:</b> te han respondido, tienes una prueba o te han pedido documentos.</li><li><b>Entrevista:</b> con la fecha, la hora y tu preparación.</li><li><b>Cerrada:</b> contratación, descarte o sin respuesta tras un tiempo razonable.</li></ul><p>Guarda también <b>qué versión</b> de tu CV y de tu carta enviaste a cada empresa y una copia de la oferta: las ofertas desaparecen de los portales y, si te llaman semanas después, necesitarás recordar qué pedían.</p>' },
    { t: 'Seguimiento de las solicitudes',
      html: '<p>Enviar una candidatura no es el final. El <b>seguimiento</b> te ayuda a no perder oportunidades y muestra interés:</p><ul><li>Anota en el tablero el <b>siguiente paso</b> de cada candidatura y su fecha: «llamar el lunes 12», «enviar el certificado que me pidieron».</li><li>Si la oferta indicaba un plazo, respétalo. Si no lo indicaba y pasa un tiempo prudencial sin respuesta, puedes escribir un mensaje breve y educado preguntando por el estado del proceso.</li><li>Si en una visita te dicen «vuelve dentro de dos semanas», apúntalo y hazlo.</li><li>Después de una entrevista, un breve mensaje de agradecimiento puede ayudar.</li></ul><p>Una buena práctica: no insistir más de una o dos veces. Si no hay respuesta, cierra la candidatura en tu tablero y sigue adelante.</p>',
      rig: { tipo: 'buena', x: 'Los plazos de seguimiento son una recomendación de buena práctica: no hay una norma que los fije.' } },
    { t: 'Gestionar el tiempo',
      html: '<p>Buscar empleo puede ocupar todo el día… o ninguno. Lo que funciona es una <b>rutina</b>:</p><ul><li>Decide cuántas horas a la semana dedicarás y resérvalas en tu calendario como si fueran un trabajo.</li><li>Asigna a cada bloque una tarea: buscar ofertas, adaptar documentos, contactar con empresas, red, formación, seguimiento, preparar entrevistas.</li><li>Empieza por lo <b>importante</b> (adaptar una candidatura que encaja) antes que por lo cómodo (mirar portales sin fin).</li><li>Revisa los portales en horario fijo, con alertas; no a todas horas.</li><li>Combina la búsqueda con <b>formación</b> y con descanso, deporte y vida social. La búsqueda es una carrera de fondo.</li></ul><p>Si estudias o trabajas a la vez, unas pocas horas bien usadas pueden rendir más que muchas sin método.</p>' },
    { t: 'Indicadores: ¿dónde está el atasco?', fig: 'info:embudo', cap: 'Cada fase del proceso tiene su indicador.',
      html: '<p>Los <b>indicadores</b> te dicen si el plan funciona y dónde está el problema. Lleva la cuenta cada semana de:</p><ul><li><b>Actividad:</b> candidaturas enviadas, cuántas adaptadas, empresas contactadas, contactos de tu red, horas de formación.</li><li><b>Respuesta:</b> respuestas recibidas, pruebas y entrevistas.</li></ul><p>Y léelos como un diagnóstico:</p><ul><li><b>Envías mucho y no te llaman:</b> revisa si tu CV y tu carta están adaptados y si de verdad cumples los requisitos de las ofertas.</li><li><b>Te llaman, pero no pasas las entrevistas:</b> prepárate más (módulo 9) y pide opinión.</li><li><b>No encuentras ofertas:</b> amplía canales, zona o puestos relacionados, y activa el mercado oculto.</li><li><b>No haces lo planificado:</b> tu plan quizá no es realista; ajusta el tiempo.</li></ul>' },
    { t: 'Evaluar y mejorar la estrategia',
      html: '<p>Fija una <b>fecha de revisión</b>, por ejemplo cada dos semanas. Ese día:</p><ol><li>Mira tus indicadores y tu tablero.</li><li>Pregúntate qué ha funcionado y qué no.</li><li>Busca la causa (con el diagnóstico de la tarjeta anterior).</li><li>Decide <b>un cambio concreto</b>: «adaptaré el resumen del CV a cada oferta», «escribiré a dos contactos por semana», «añadiré la zona de Úbeda».</li><li>Actualiza el plan y vuelve a empezar.</li></ol><p>Este ciclo de mejora continua es lo que convierte un plan en una estrategia. Pide también opinión: a tu tutor o tutora, a orientación o a personas del sector que puedan revisar tu CV o simular una entrevista contigo.</p>' },
    { t: 'Cuidar la motivación y pedir apoyo',
      html: '<p>Los rechazos y los silencios forman parte de cualquier búsqueda. No significan que no valgas: muchas veces hay más candidaturas que puestos o buscaban otro perfil.</p><ul><li>Celebra los avances de tu plan (lo que depende de ti), no solo los resultados.</li><li>Mantén una rutina, descanso y contacto con otras personas.</li><li>Comparte la búsqueda: buscar con compañeros, intercambiar ofertas y simular entrevistas ayuda.</li><li>Si te sientes atascado, pide <b>orientación profesional</b>.</li></ul><p>La Ley de Empleo reconoce a las personas demandantes de servicios de empleo unos <b>servicios garantizados</b>, entre ellos un perfil individualizado, tutorización y asesoramiento personalizados y un itinerario personalizado de búsqueda activa de empleo. Pregunta por ellos en tu servicio público de empleo.</p>',
      rig: { tipo: 'norma', x: 'Ley 3/2023, de Empleo: catálogo de servicios garantizados a las personas demandantes de servicios de empleo.', f: [{ t: 'Ley 3/2023 (BOE)', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2023-5365' }, { t: 'SEPE: encontrar trabajo', u: 'https://www.sepe.es/HomeSepe/encontrar-trabajo.html' }] } }],
  esquema: {
    t: 'Tu plan es un ciclo', info: 'ciclo',
    pie: 'Planifica, actúa, registra, revisa y ajusta. Cada vuelta, el plan es un poco mejor.',
    lectura: ['Planificar: objetivos medibles y con plazo, canales y calendario.', 'Actuar: buscar, adaptar, enviar, contactar, formarte y preparar entrevistas.', 'Registrar: empresas y candidaturas en un tablero, con el siguiente paso.', 'Revisar: indicadores de actividad y de respuesta.', 'Ajustar: un cambio concreto según el diagnóstico, y vuelta a empezar.']
  },
  ejemplos: [
    { quien: 'javier', t: 'El objetivo de Javier', html: '<p>Javier reescribe su objetivo para el próximo mes.</p>', ab: ['«Encontrar trabajo de lo que sea cuanto antes.»', '«Durante cuatro semanas: tres candidaturas adaptadas por semana a cocinas de Linares y Úbeda, visitar dos restaurantes cada viernes y escribir a mi tutor de prácticas y a dos compañeros del ciclo.»'] },
    { quien: 'malak', t: 'Malak lee sus indicadores', html: '<p>En tres semanas, Malak ha enviado veinte candidaturas y ha recibido una sola respuesta.</p>', ab: ['Piensa que es mala suerte y envía otras veinte iguales.', 'Revisa su CV: el resumen era genérico y no mencionaba su portafolio. Lo adapta a cada oferta y añade el enlace a sus proyectos. La semana siguiente envía menos candidaturas, pero mejor adaptadas.'] },
    { quien: 'lucia', t: 'El tablero de Lucía', html: '<p>Una residencia llama a Lucía tres semanas después de enviar su candidatura.</p>', ab: ['No recuerda qué residencia es ni qué pedía la oferta, y duda al teléfono.', 'Mira su tablero: tiene la oferta guardada, la fecha y la versión del CV que envió. Responde con seguridad y anota la fecha de la entrevista.'] }],
  practica: {
    intro: 'Tres retos para afinar el método antes de hacer tu plan.',
    items: [
      { tipo: 'detecta', q: 'Marca los objetivos de búsqueda mal formulados.', marco: 'Objetivos de Samuel para el próximo mes',
        frases: [
          { t: 'Buscar trabajo todos los días.', mal: true, fb: 'No es medible ni concreta qué hará.' },
          { t: 'Enviar cuatro candidaturas adaptadas por semana a talleres de la provincia.', fb: 'Concreto, medible y con plazo.' },
          { t: 'Que me contrate un concesionario este mes.', mal: true, fb: 'No depende solo de él: mejor formularlo sobre sus acciones.' },
          { t: 'Visitar los seis talleres del polígono antes del día 20 con mi CV.', fb: 'Acción concreta, medible y con fecha.' },
          { t: 'Mejorar mi perfil digital.', mal: true, fb: 'Demasiado vago: ¿qué cambiará y cuándo?' },
          { t: 'Terminar el curso en línea de diagnosis de vehículos híbridos en dos semanas.', fb: 'Objetivo de formación concreto y con plazo.' }] },
      { tipo: 'relaciona', q: 'Relaciona cada síntoma con el ajuste más adecuado.',
        pares: [
          ['Envío muchas candidaturas y casi nunca me responden.', 'Adaptar el CV y la carta, y revisar si cumplo los requisitos', 'El problema está al principio del proceso: tus documentos o tu elección de ofertas.'],
          ['Me llaman, pero no paso de la entrevista.', 'Preparar ejemplos, investigar la empresa y simular entrevistas', 'El atasco está en la entrevista: entrénala.'],
          ['No encuentro ofertas de lo mío.', 'Ampliar canales, zona o puestos relacionados', 'Quizá buscas solo en el mercado visible o en una zona muy pequeña.'],
          ['No cumplo lo que planifico.', 'Hacer un calendario más realista', 'Un plan imposible desanima; ajústalo a tu tiempo real.'],
          ['Me llaman y no recuerdo de qué empresa es.', 'Llevar un tablero de candidaturas', 'Registrar cada candidatura evita perder oportunidades.']] },
      { tipo: 'ordena', q: 'Ordena el ciclo de revisión de un plan de búsqueda.',
        pasos: ['Mirar los indicadores y el tablero de la semana.', 'Detectar qué ha funcionado y qué no.', 'Buscar la causa del atasco.', 'Decidir un cambio concreto.', 'Actualizar el plan y volver a actuar.'],
        cierre: 'Es el ciclo de mejora continua: cada revisión acaba con un cambio concreto, no solo con una impresión.' }]
  },
  actividad: {
    intro: 'Primero vivirás cuatro semanas de búsqueda con Javier, repartiendo su tiempo y viendo las consecuencias. Después elaborarás tu propio plan: objetivos, canales, calendario, empresas, tablero de candidaturas e indicadores.',
    partes: [{ tipo: 'reto4', t: 'Reto de 4 semanas' }, { tipo: 'miplan', t: 'Mi plan' }]
  },
  sintesis: {
    ideas: [
      { ic: 'target', t: '<b>Objetivos de búsqueda</b> concretos, medibles, con plazo y sobre tus acciones.' },
      { ic: 'compass', t: 'Combina canales del mercado <b>visible y oculto</b>, con acciones concretas en cada uno.' },
      { ic: 'cal', t: 'Un <b>calendario</b> semanal realista, con bloques para cada tarea y tiempo para formarte y descansar.' },
      { ic: 'list', t: 'Un <b>registro</b> de empresas y un tablero de candidaturas con el siguiente paso.' },
      { ic: 'chart', t: '<b>Indicadores</b> de actividad y de respuesta para localizar el atasco.' },
      { ic: 'refresh', t: 'Revisión periódica y un <b>cambio concreto</b> cada vez: mejora continua.' }],
    auto: ['He escrito objetivos de búsqueda medibles y con plazo.', 'Sé qué haré en cada canal y cuándo.', 'Tengo un tablero para registrar mis candidaturas.', 'Sé leer mis indicadores para decidir qué cambiar.']
  },
  comprueba: [
    { tipo: 'motivo', q: 'Iván tiene ocho horas a la semana para buscar empleo. ¿Cómo las reparte mejor?', repasa: 'Aprende · tarjeta 7',
      opciones: [
        { t: 'Dos para ofertas y candidaturas adaptadas, dos para contactar con empresas y su red, dos para formación y dos para seguimiento y entrevistas.', ok: true, fb: 'Reparto equilibrado entre mercado visible, oculto, formación y seguimiento.' },
        { t: 'Ocho horas en portales, para no perderse ninguna oferta.', fb: 'Mucha actividad, pero solo en el mercado visible y sin tiempo para adaptar.' },
        { t: 'Ocho horas en formación: cuando acabe, empezará a buscar.', fb: 'Formarse está bien, pero mientras tanto no busca.' }],
      motivos: [{ t: 'Combinar canales y tareas cubre más oportunidades y mejora la calidad de cada candidatura.', ok: true, fb: 'Exacto.' }, { t: 'Cuantas más candidaturas, mejor, sean como sean.', fb: 'La cantidad sin calidad rinde poco.' }, { t: 'Lo importante es estar ocupado todo el tiempo.', fb: 'Lo importante es que el tiempo sirva para avanzar.' }] },
    { tipo: 'vf', q: '¿Verdadero o falso?', repasa: 'Aprende · tarjetas 5, 6 y 8',
      items: [
        { t: 'Conviene guardar una copia de cada oferta a la que te presentas.', v: true, fb: 'Las ofertas desaparecen de los portales y te servirá si te llaman.' },
        { t: 'Si no te responden, lo profesional es escribir cada dos días hasta que contesten.', v: false, fb: 'Uno o dos mensajes de seguimiento, educados y espaciados, son suficientes.' },
        { t: 'Si envías muchas candidaturas y no te llaman, conviene revisar tu CV y tu carta.', v: true, fb: 'Es el primer sitio donde buscar el atasco.' },
        { t: '«Conseguir trabajo este mes» es un buen objetivo de búsqueda.', v: false, fb: 'No depende solo de ti: formula los objetivos sobre tus acciones.' }] },
    { tipo: 'clasifica', q: '¿Indicador de actividad o de respuesta?', cats: ['Actividad', 'Respuesta'], repasa: 'Aprende · tarjeta 8',
      items: [
        { t: 'Candidaturas adaptadas enviadas esta semana.', c: 0, fb: 'Depende de tu acción.' },
        { t: 'Entrevistas conseguidas.', c: 1, fb: 'Es la respuesta de las empresas.' },
        { t: 'Empresas visitadas con el CV.', c: 0, fb: 'Acción tuya.' },
        { t: 'Respuestas recibidas a tus candidaturas.', c: 1, fb: 'Respuesta de las empresas.' },
        { t: 'Contactos de tu red a los que has escrito.', c: 0, fb: 'Acción tuya.' }] },
    { tipo: 'escribe', q: 'Escribe dos objetivos de búsqueda para tu próximo mes: concretos, medibles y con plazo.', repasa: 'Aprende · tarjeta 2',
      checks: [{ re: '\\d|uno|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez', si: 'Incluyes cantidades medibles.', no: 'Añade un número: cuántas candidaturas, empresas o contactos.' }, { re: 'semana|mes|dia|quincena|antes de|hasta el|cada', si: 'Tienen plazo o frecuencia.', no: 'Indica un plazo o una frecuencia.' }],
      modelo: '«Enviar tres candidaturas adaptadas por semana a clínicas de imagen de Jaén durante cuatro semanas. Escribir antes del día 15 a mi tutora de prácticas y a dos técnicos que conocí en el hospital.»' }]
});
