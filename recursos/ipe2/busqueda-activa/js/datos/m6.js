/* Módulo 6 · Carta de presentación y autocandidatura */
BAE.mod({
  n: 6, bloque: 2, escena: 'm6', min: 60, ce: ['b', 'd'], piezas: [4],
  titulo: 'Carta de presentación y autocandidatura', corto: 'Carta', lema: 'Lo que el currículum no cuenta.',
  desc: 'Para qué sirve la carta, su estructura, cómo personalizarla y cómo enviar tu candidatura por correo.', act: 'Carta a medida y bandeja de salida',
  arranque: {
    quien: 'samuel', capT: 'la carta que abre puertas',
    html: '<p>Samuel quiere presentarse en el taller de los hermanos Calvache, que no tiene ninguna oferta publicada. Su primer borrador de carta empieza así: «Muy señores míos: Por la presente les adjunto mi currículum por si tienen alguna vacante. Soy una persona responsable y con ganas de aprender».</p><p>El dueño del taller recibe cartas así todas las semanas. Ninguna le dice por qué ese chico ha elegido su taller ni qué le puede aportar.</p>',
    q: '¿Qué tendría que contar la carta de Samuel para que el dueño quisiera conocerle?',
    capsula: [
      { pic: 'esc:m6', t: 'La carta de presentación acompaña al currículum. El CV cuenta lo que has hecho; la carta, por qué esta empresa y qué le aportas.' },
      { pic: 'info:carta', t: 'Una buena carta tiene cuatro partes: un gancho, lo que aportas con pruebas, por qué te interesa esa empresa y un cierre que propone conocerse.' },
      { pic: 'av:samuel', t: 'En una autocandidatura no hay oferta: la carta es la que explica por qué te diriges a esa empresa.' },
      { pic: 'esc:m6', t: 'Y hoy la mayoría de candidaturas se envían por correo: el asunto, el mensaje y los adjuntos también forman parte de tu imagen.' },
      { pic: 'esc:dossier', t: 'En este módulo escribirás tu carta a medida, la pieza 4 de tu dossier, y practicarás el envío en una bandeja de salida simulada.' }]
  },
  objetivos: [
    'Explicar para qué sirve la carta y en qué se diferencia una respuesta a una oferta de una autocandidatura.',
    'Estructurar una carta con gancho, desarrollo, interés por la empresa y cierre.',
    'Presentar tus competencias con pruebas conectadas con lo que pide la empresa.',
    'Evitar frases hechas y errores que restan.',
    'Enviar una candidatura por correo de forma profesional: asunto, mensaje, adjuntos y firma.'],
  aprende: [
    { t: 'Para qué sirve la carta',
      html: '<p>La carta de presentación es un texto breve que acompaña a tu currículum. No lo repite: lo <b>completa</b>. Sirve para tres cosas:</p><ul><li>Decir <b>a qué puesto</b> te presentas o <b>por qué</b> te diriges a esa empresa.</li><li>Destacar las dos o tres cosas de tu perfil que <b>más le interesan</b> a esa empresa, con pruebas.</li><li>Mostrar <b>interés real</b> y proponer el siguiente paso: una entrevista.</li></ul><p>No todas las empresas la piden ni todas la leen, pero cuando la leen, marca la diferencia entre candidaturas parecidas. Y en una autocandidatura es imprescindible: sin ella, tu CV llega sin contexto.</p><p>Hoy la «carta» suele ser el propio <b>cuerpo del correo</b> o un texto en el formulario de candidatura. La estructura es la misma; cambia la extensión.</p>' },
    { t: 'Respuesta a una oferta o autocandidatura',
      html: '<p><b>Respuesta a una oferta:</b> la empresa ya ha dicho qué busca. Tu carta debe citar el puesto y la referencia, y conectar tu perfil con los requisitos de esa oferta. Usa sus palabras.</p><p><b>Autocandidatura o candidatura espontánea:</b> no hay oferta. Tu carta debe explicar <b>por qué esa empresa</b> (qué sabes de ella, qué te atrae) y <b>qué tipo de puesto</b> podrías ocupar. Es más difícil, pero te pone por delante de la competencia: llegas antes de que exista la oferta.</p><p>En las dos, la clave es la misma: que se note que la carta está escrita <b>para esa empresa</b> y no para cualquiera.</p>',
      piensa: { q: '¿Cómo puedes saber algo de una empresa para personalizar una autocandidatura?', a: 'Su web y sus redes, noticias locales, la opinión de personas que trabajan allí, sus productos o servicios, incluso visitarla como cliente. Un solo dato concreto ya distingue tu carta.' } },
    { t: 'La estructura de una carta', fig: 'info:carta', cap: 'Cuatro bloques, cada uno con una función.',
      html: '<ol><li><b>Encabezado y saludo:</b> tus datos, los de la empresa y, si es posible, el nombre de la persona a quien te diriges. «Estimada Sra. García:» es mejor que «A quien corresponda».</li><li><b>Gancho:</b> el primer párrafo dice por qué escribes y engancha: el puesto y dónde lo viste, o por qué te diriges a esa empresa en concreto.</li><li><b>Desarrollo:</b> lo que aportas. Dos o tres competencias relacionadas con el puesto, cada una con una prueba. Y por qué te interesa esa empresa.</li><li><b>Cierre:</b> propón una entrevista, indica tu disponibilidad, agradece la atención y despídete con tu nombre.</li></ol><p>Extensión: no más de una página; en un correo, aún más breve. Mejor tres párrafos potentes que seis de relleno.</p>' },
    { t: 'Captar la atención desde la primera línea',
      html: '<p>La primera frase decide si se sigue leyendo. Evita los comienzos de fórmula («Por medio de la presente…», «Me dirijo a ustedes para…») y empieza con algo que solo pueda decir alguien que conoce el puesto o la empresa.</p><ul><li>Con oferta: «He leído su oferta de técnico de radiodiagnóstico (ref. RX-12) y cumplo el perfil que buscan: titulación, prácticas en radiología convencional y trato con pacientes.»</li><li>Autocandidatura: «Desde que llevé mi coche a su taller supe que me gustaría trabajar en un sitio donde se explica cada reparación al cliente.»</li><li>Con un contacto: «Mi tutora de prácticas, Marta López, me comentó que buscan reforzar el equipo de cocina para la temporada.» (Pide permiso antes de citar a alguien.)</li></ul>' },
    { t: 'Presentar tus competencias',
      html: '<p>El desarrollo es el corazón de la carta. No copies el CV: <b>elige</b> las dos o tres competencias que más pide el puesto y <b>demuéstralas</b>.</p><p>Una fórmula sencilla: <b>competencia + prueba + lo que aporta a la empresa</b>. Por ejemplo: «En mi formación en empresa en una asesoría registré facturas y concilié cuentas cada semana, así que podría incorporarme a su departamento contable sin un periodo largo de adaptación».</p><p>Si no tienes experiencia laboral, tus pruebas son la formación en empresa, los proyectos, el voluntariado o los trabajos ocasionales. Lo importante es que sean <b>concretas</b>.</p>' },
    { t: 'Justificar el interés y cerrar bien',
      html: '<p><b>¿Por qué esta empresa?</b> Una o dos frases que demuestren que la conoces: su especialidad, su forma de trabajar, un proyecto, su trayectoria en tu zona. Evita los elogios vacíos («es una empresa líder»): di algo concreto y conéctalo contigo.</p><p><b>El cierre</b> tiene que proponer el siguiente paso: «Me gustaría ampliar esta información en una entrevista. Estoy disponible cualquier mañana a partir de las 10.» Agradece la atención y despídete con una fórmula sencilla: «Un saludo cordial», seguido de tu nombre y tu teléfono.</p><p>No termines pidiendo perdón ni con fórmulas de súplica («espero que me den una oportunidad»). Termina con seguridad.</p>' },
    { t: 'Errores que deben evitarse',
      html: '<ul><li><b>Carta genérica:</b> que valga para cualquier empresa, o peor, con el nombre de <b>otra</b> empresa por copiar y pegar.</li><li><b>Repetir el CV</b> línea a línea.</li><li><b>Frases vacías:</b> «soy muy trabajador», «tengo don de gentes», «soy proactivo» sin pruebas.</li><li><b>Hablar solo de lo que quieres tú</b> («busco ganar experiencia») y no de lo que aportas.</li><li><b>Información negativa:</b> quejas sobre empleos anteriores o justificar carencias.</li><li><b>Faltas de ortografía</b> y errores en el nombre de la empresa o de la persona.</li><li>Ser <b>demasiado largo</b> o demasiado informal.</li></ul><p>Antes de enviarla, léela en voz alta y pídele a alguien que la revise.</p>' },
    { t: 'Enviar la candidatura por correo',
      html: '<p>El correo es tu primera impresión, antes incluso de que abran el CV:</p><ul><li><b>Desde</b> una dirección profesional, con tu nombre.</li><li><b>Para:</b> la dirección que indica la oferta. Si escribes a varias empresas, envía un correo a cada una; nunca a todas a la vez con las direcciones visibles.</li><li><b>Asunto:</b> claro y útil: «Candidatura auxiliar administrativo · Ref. AUX-25 · Iván Herrera».</li><li><b>Mensaje:</b> breve. Saludo, dos o tres frases con el gancho y lo que aportas (o la carta completa, si no la adjuntas), cierre y firma con tu teléfono.</li><li><b>Adjuntos:</b> el CV y la carta en PDF, con nombres profesionales. Nada que no te pidan: ni copias del DNI ni fotos personales.</li></ul><p>Después, anota la candidatura en tu registro (módulo 10) y, si no hay respuesta en una o dos semanas, puedes hacer un seguimiento breve y educado.</p>',
      rig: { tipo: 'buena', x: 'No envíes documentos de identidad ni otros datos que no se piden en esta fase.' } }],
  esquema: {
    t: 'La carta en cuatro bloques', info: 'carta',
    pie: 'Cada bloque responde a una pregunta de quien lee: ¿qué quiere?, ¿qué me aporta?, ¿por qué nosotros?, ¿qué hacemos ahora?',
    lectura: ['Gancho: por qué escribes (puesto y referencia, o motivo de la autocandidatura).', 'Lo que aportas: dos o tres competencias con pruebas, conectadas con el puesto.', 'Por qué esta empresa: un dato concreto que demuestre interés real.', 'Cierre: propuesta de entrevista, disponibilidad, agradecimiento y firma.']
  },
  ejemplos: [
    { quien: 'samuel', t: 'El gancho de Samuel', html: '<p>Samuel reescribió el arranque de su autocandidatura con algo que solo él podía decir.</p>',
      ab: ['«Muy señores míos: Por la presente les adjunto mi currículum por si tienen alguna vacante.»', '«Estimado Sr. Calvache: Hace dos años llevé la moto de mi padre a su taller y me llamó la atención cómo explicaban cada reparación. Acabo de terminar Electromecánica de Vehículos y me gustaría aprender el oficio con ustedes.»'] },
    { quien: 'nadia', t: 'Nadia demuestra, no declara', html: '<p>En el desarrollo, Nadia sustituyó adjetivos por una prueba conectada con lo que pedía la clínica.</p>',
      ab: ['«Soy una persona empática y con gran capacidad de trabajo.»', '«En mi formación en empresa en radiología atendí a pacientes de todas las edades, y aprendí a explicar cada prueba para que llegaran tranquilos. Ese trato cercano es el que ustedes destacan en su oferta.»'] },
    { quien: 'ivan', t: 'El cierre de Iván', html: '<p>Iván cambió un final de súplica por uno que propone el siguiente paso.</p>',
      ab: ['«Espero que me den una oportunidad, aunque no tengo mucha experiencia. Gracias.»', '«Me gustaría ampliar esta información en una entrevista. Estoy disponible cualquier día a partir de las 10. Gracias por su atención. Un saludo cordial, Iván Herrera · 600 000 000.»'] }],
  practica: {
    intro: 'Tres retos antes de escribir tu propia carta.',
    items: [
      { tipo: 'ordena', q: 'Ordena los párrafos de esta carta de Lucía.',
        pasos: ['Estimada Sra. Torres:', 'He visto su oferta de técnica en cuidados para el centro de día (ref. CD-04) y me gustaría formar parte de su equipo.', 'En mi formación en empresa en una residencia apoyé la higiene, la alimentación y la movilización de residentes, y aprendí a hacerlo respetando sus ritmos y su intimidad.', 'Me atrae especialmente su programa de estimulación cognitiva, porque en mi voluntariado acompañé a personas mayores en actividades de memoria.', 'Me encantaría ampliar esta información en una entrevista. Gracias por su atención. Un saludo cordial, Lucía Martín.'],
        cierre: 'Saludo, gancho, lo que aporta, por qué esa empresa y cierre con propuesta.' },
      { tipo: 'detecta', q: 'Marca las frases que restan en esta carta.', marco: 'Borrador de carta',
        frases: [
          { t: 'A quien corresponda:', mal: true, fb: 'Siempre que puedas, busca el nombre de la persona o del departamento.' },
          { t: 'Me dirijo a ustedes por medio de la presente para hacerles llegar mi currículum vítae.', mal: true, fb: 'Fórmula vacía: no dice nada que no se sepa.' },
          { t: 'En mi proyecto final desarrollé una web accesible para una asociación vecinal, que hoy usan más de cien socios.', fb: 'Prueba concreta con resultado.' },
          { t: 'Soy una persona proactiva, dinámica y con don de gentes.', mal: true, fb: 'Adjetivos sin pruebas.' },
          { t: 'Me interesa su empresa porque trabajan con administraciones públicas, donde la accesibilidad es obligatoria, y es mi especialidad.', fb: 'Interés concreto y conectado con su perfil.' },
          { t: 'Espero que, aunque no tengo experiencia, me den una oportunidad.', mal: true, fb: 'Cierre de súplica que destaca una carencia.' }] },
      { tipo: 'elige', q: '¿Qué asunto es el más adecuado para enviar la candidatura de Nadia a la oferta RX-12?',
        opciones: [
          { t: 'Candidatura técnica de radiodiagnóstico · Ref. RX-12 · Nadia Ruiz', ok: true, fb: 'Puesto, referencia y nombre: quien lo recibe sabe qué es sin abrirlo.' },
          { t: 'Hola', fb: 'No informa de nada y puede acabar en correo no deseado.' },
          { t: 'CV', fb: 'Demasiado genérico entre decenas de correos.' },
          { t: 'URGENTE: candidata ideal para su clínica', fb: 'Las mayúsculas y la exageración restan profesionalidad.' }] }]
  },
  actividad: {
    intro: 'Primero escribes tu carta bloque a bloque, con un detector de frases vacías (pieza 4). Después practicas el envío en una bandeja de salida simulada.',
    partes: [{ tipo: 'carta', t: 'Carta a medida' }, { tipo: 'bandeja', t: 'Bandeja de salida' }]
  },
  sintesis: {
    ideas: [
      { ic: 'mail', t: 'La carta <b>completa</b> el CV: por qué esta empresa y qué le aportas.' },
      { ic: 'target', t: 'Con oferta: cita el puesto y la referencia. <b>Autocandidatura</b>: explica por qué esa empresa.' },
      { ic: 'list', t: 'Cuatro bloques: <b>gancho, lo que aportas, por qué esta empresa y cierre</b>.' },
      { ic: 'star', t: 'Competencia + <b>prueba</b> + lo que aporta a la empresa.' },
      { ic: 'x', t: 'Fuera fórmulas vacías, adjetivos sin pruebas, súplicas y cartas genéricas.' },
      { ic: 'link', t: 'Correo: dirección profesional, <b>asunto claro</b>, mensaje breve, CV y carta en PDF.' }],
    auto: ['Mi carta solo sirve para la empresa a la que va dirigida.', 'Cada competencia que menciono tiene una prueba.', 'Mi cierre propone una entrevista sin súplicas.', 'Sé escribir un correo de candidatura con asunto y adjuntos correctos.']
  },
  comprueba: [
    { tipo: 'clasifica', q: '¿En qué bloque de la carta va cada frase?', cats: ['Gancho', 'Lo que aporto', 'Por qué esta empresa', 'Cierre'], repasa: 'Aprende · tarjeta 3',
      items: [
        { t: 'He visto en su web que buscan ayudantes de cocina para la temporada de verano.', c: 0, fb: 'Explica por qué escribe: es el gancho.' },
        { t: 'En mi formación en empresa preparé la partida de fríos para un menú de ochenta comensales.', c: 1, fb: 'Competencia con prueba.' },
        { t: 'Me atrae su cocina de producto de temporada, que conocí como cliente.', c: 2, fb: 'Interés concreto en la empresa.' },
        { t: 'Me gustaría conocerles en una entrevista. Estoy disponible por las mañanas.', c: 3, fb: 'Propone el siguiente paso.' }] },
    { tipo: 'motivo', q: 'Malak va a enviar la misma carta a diez empresas, cambiando solo el nombre. ¿Qué le dices?',
      opciones: [
        { t: 'Que personalice al menos el gancho y el porqué de cada empresa.', ok: true, fb: 'Con dos frases concretas por empresa, cada carta deja de ser genérica.' },
        { t: 'Que está bien: así ahorra tiempo.', fb: 'Ahorra tiempo, pero pierde eficacia: se nota que es genérica.' },
        { t: 'Que no envíe carta: nadie las lee.', fb: 'Muchas empresas sí las leen, y en candidaturas parecidas deciden.' }],
      motivos: [
        { t: 'Una carta que podría ir a cualquier empresa no convence a ninguna.', ok: true, fb: 'Exacto: la personalización es lo que da valor a la carta.' },
        { t: 'Está prohibido enviar cartas iguales.', fb: 'No está prohibido; es poco eficaz.' },
        { t: 'Las cartas deben tener al menos dos páginas.', fb: 'Al contrario: breves.' }], repasa: 'Aprende · tarjetas 2 y 7' },
    { tipo: 'vf', q: '¿Verdadero o falso?', repasa: 'Aprende · tarjeta 8',
      items: [
        { t: 'Para escribir a varias empresas a la vez puedes ponerlas todas en el campo «Para».', v: false, fb: 'Expone sus direcciones y muestra que es un envío masivo: un correo para cada una.' },
        { t: 'Conviene adjuntar el CV en PDF con un nombre profesional.', v: true, fb: 'Se ve igual en cualquier dispositivo y se identifica fácilmente.' },
        { t: 'Es buena idea adjuntar una copia del DNI para agilizar el proceso.', v: false, fb: 'No se pide en esta fase: no compartas datos que no son necesarios.' },
        { t: 'El asunto del correo debería incluir el puesto y, si la hay, la referencia.', v: true, fb: 'Facilita que tu candidatura llegue al proceso correcto.' }] },
    { tipo: 'escribe', q: 'Escribe el gancho de una autocandidatura para una empresa de tu zona que te gustaría.', repasa: 'Aprende · tarjeta 4',
      checks: [{ re: 'porque|me atrae|me interesa|conoc|vi |he visto|desde que|su |sus ', si: 'Explicas por qué esa empresa.', no: 'Di por qué te diriges precisamente a esa empresa.' },
        { re: 'tecnic|termin|ciclo|formacion|titul|estudi|grado', si: 'Dices quién eres profesionalmente.', no: 'Añade quién eres: tu título o tu formación.' }],
      modelo: '«Estimada Sra. Gómez: Su clínica es la única de la comarca con resonancia abierta, y en mis prácticas descubrí cuánto ayuda a pacientes con ansiedad. Acabo de terminar Imagen para el Diagnóstico y me gustaría formar parte de su equipo.»' }]
});
