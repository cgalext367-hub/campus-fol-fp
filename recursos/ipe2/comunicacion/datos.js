/* Taller de comunicación profesional · IPE II · UD 2 «Competencias personales y sociales»
   RA 2, CE c. Válido para 2.º Imagen para el Diagnóstico y Medicina Nuclear (IDI) y 2.º Administración y Finanzas (AFA):
   los casos y ejemplos cambian según el ciclo que elige el alumno o alumna. */
window.CDATOS = {
  id: 'comunicacion',
  modulo: { k: 'ipe2', nombre: 'IPE II', largo: 'Itinerario personal para la empleabilidad II', color: '#B8401A', dark: '#8F3013', t: '#FBEAE2', t2: '#F5D5C7' },
  ud: { n: 2, t: 'Competencias personales y sociales', tab: 'practica' },
  titulo: 'Taller de comunicación profesional',
  tipo: 'Taller interactivo',
  icono: 'chat',
  lema: 'Habla en público con seguridad, escribe correos que se entienden a la primera y cuida a las personas con las que te comunicas. Practicarás con situaciones reales de tu sector.',
  hilo: { t: 'La comunicación es una soft skill', x: 'En tu profesión necesitas <b>hard skills</b>, las habilidades técnicas de tu título, y <b>soft skills</b>, las habilidades personales y sociales. La comunicación es una de las soft skills más importantes y está presente en casi todas las demás: trabajar en equipo, resolver un conflicto o atender a un paciente o a un cliente exige comunicarse bien. En este taller la vas a entrenar como se entrena una hard skill: con técnicas, práctica y evaluación.' },
  perfiles: [
    { k: 'idi', t: 'Imagen para el Diagnóstico y Medicina Nuclear', corto: 'IDI' },
    { k: 'afa', t: 'Administración y Finanzas', corto: 'AFA' }
  ],
  ra: { n: 2, x: 'Aplica estrategias relacionadas con las competencias personales, sociales y emocionales para el empleo en búsqueda de la mejora de su empleabilidad.' },
  ce: [
    { l: 'c', x: 'Se han incorporado al propio proceso de aprendizaje las técnicas y recursos de presentación y comunicación, tanto orales como escritos, adecuados para una comunicación efectiva y afectiva siendo capaz de adaptarlos a cada situación y circunstancias, valorando las oportunidades y dificultades que ofrece cada una de ellas.' }
  ],
  entrega: {
    t: 'Tu PDF, tu grabación y las rúbricas',
    x: 'Descarga «Mi cuaderno» en PDF: incluye tu autodiagnóstico, el guion de tu charla, tus correos, tu informe y las rúbricas de autoevaluación y coevaluación. Entrega también la grabación de tu charla de tres minutos como te indique tu profesora.'
  },
  privacidad: 'En los correos y en el informe usa datos inventados: nunca datos reales de pacientes, clientes o compañeros.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'claves', t: 'Comunicar bien en el trabajo', d: 'Hard skills y soft skills; comunicación efectiva y afectiva; verbal, no verbal y paraverbal. Tu punto de partida.', ce: ['c'], tiempo: '1 sesión',
      intro: 'En tu profesión comunicas todo el tiempo: con compañeros, con responsables y con las personas a las que atiendes. Comunicar bien no es hablar mucho: es conseguir que te entiendan y que la relación salga reforzada.',
      bloques: [
        { t: 'h', x: 'Hard skills y soft skills' },
        { t: 'skills', hardT: { idi: 'Ejemplos en Imagen para el Diagnóstico', afa: 'Ejemplos en Administración y Finanzas' }, hard: {
          idi: ['Realizar estudios de radiología, TC o resonancia siguiendo el protocolo', 'Aplicar la protección radiológica', 'Manejar los equipos de imagen y de medicina nuclear', 'Procesar y archivar las imágenes en el sistema informático', 'Un idioma acreditado'],
          afa: ['Llevar la contabilidad con un programa informático', 'Gestionar nóminas y seguros sociales', 'Emitir y registrar facturas', 'Preparar declaraciones de impuestos', 'Manejar hojas de cálculo con fórmulas', 'Un idioma acreditado'] },
          x: { idi: 'Las ofertas de tu sector piden las dos. Las hard skills de tu título te permiten optar al puesto; las soft skills se notan en cómo tratas a cada paciente y cómo trabajas con tu equipo.', afa: 'Las ofertas de tu sector piden las dos. Las hard skills de tu título te permiten optar al puesto; las soft skills se notan en cómo atiendes a cada cliente y cómo trabajas con tu equipo.' } },
        { t: 'act', id: 'hardsoft', h: '¿Hard skill o soft skill?', modo: 'Individual · 5 min',
          campos: [
            { k: 'clas0', t: 'clas', cats: ['Hard skill', 'Soft skill'], items: [
              { x: { idi: 'Realizar una resonancia magnética siguiendo el protocolo.', afa: 'Contabilizar una factura en el programa de contabilidad.' }, ok: 0, fb: 'Es una hard skill: técnica, se aprende con formación y se puede medir.' },
              { x: 'Explicar algo complejo con palabras sencillas.', ok: 1, fb: 'Es una soft skill: comunicación.' },
              { x: { idi: 'Aplicar la protección radiológica al paciente y a ti.', afa: 'Calcular una nómina con sus retenciones.' }, ok: 0, fb: 'Es una hard skill propia de tu título.' },
              { x: 'Escuchar sin interrumpir a una persona enfadada.', ok: 1, fb: 'Es una soft skill: escucha activa e inteligencia emocional.' },
              { x: 'Ponerte de acuerdo con tu equipo para repartir el trabajo.', ok: 1, fb: 'Es una soft skill: trabajo en equipo.' },
              { x: 'Manejar una hoja de cálculo con fórmulas.', ok: 0, fb: 'Es una hard skill: una herramienta que se aprende y se puede acreditar.' }
            ] }
          ] },
        { t: 'h', x: 'Las claves de la comunicación' },
        { t: 'claves', items: [
          { ic: 'target', b: 'Comunicación efectiva', p: 'Consigue su objetivo: el mensaje llega claro, completo y a tiempo, y la otra persona sabe qué hacer.' },
          { ic: 'heart', b: 'Comunicación afectiva', p: 'Cuida la relación: respeto, empatía y un tono que tiene en cuenta cómo se siente la otra persona.' },
          { ic: 'chat', b: 'Verbal', p: 'Las palabras que eliges: claras, sin tecnicismos innecesarios y adaptadas a quien te escucha o te lee.' },
          { ic: 'user', b: 'No verbal', p: 'Mirada, expresión de la cara, postura, gestos y distancia. A menudo pesa más que las palabras.' },
          { ic: 'mic', b: 'Paraverbal', p: 'Cómo suena tu voz: volumen, tono, ritmo, pausas y vocalización.' },
          { ic: 'warn', b: 'Barreras', p: 'Ruido, prisas, jerga técnica, prejuicios, no escuchar o elegir un canal que no encaja con el mensaje.' }
        ] },
        { t: 'ej', s: { idi: 'Ejemplo: el mismo mensaje, dos maneras (Imagen para el Diagnóstico)', afa: 'Ejemplo: el mismo mensaje, dos maneras (Administración y Finanzas)' }, x: {
          idi: '<p><b>Poco efectivo y poco afectivo:</b> «Quítese todo lo metálico y túmbese. No se mueva, que si no hay que repetir».</p><p><b>Efectivo y afectivo:</b> «Buenos días, soy Carlos, el técnico que le va a hacer la prueba. Antes de empezar, ¿lleva algo metálico, como pendientes o un reloj? … Gracias. Ahora le ayudo a tumbarse. La prueba dura unos minutos; lo más importante es que intente no moverse. Si en algún momento se siente mal, avíseme y paro».</p>',
          afa: '<p><b>Poco efectivo y poco afectivo:</b> «Su factura está bien. Si no está de acuerdo, ponga una reclamación».</p><p><b>Efectivo y afectivo:</b> «Entiendo que le preocupe ver un importe distinto del habitual. Voy a revisar la factura con usted ahora mismo… Tiene razón en que el concepto no está claro: se trata de la revisión anual. Le envío hoy por correo el detalle desglosado y, si detectamos un error, emitimos una factura rectificativa».</p>' } },
        { t: 'act', id: 'tipos', h: '¿Qué tipo de comunicación es?', ce: ['c'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas1', t: 'clas', cats: ['Verbal', 'No verbal', 'Paraverbal', 'Barrera'], items: [
              { x: 'Hablar muy deprisa al explicar algo importante.', ok: 2, fb: 'El ritmo es un elemento paraverbal.' },
              { x: 'Mirar el móvil mientras alguien te cuenta un problema.', ok: 1, fb: 'La mirada y la atención se comunican sin palabras.' },
              { x: { idi: 'Usar la palabra «contraste yodado» con un paciente sin explicarla.', afa: 'Decir «se ha generado un asiento de regularización» a un cliente sin explicarlo.' }, ok: 3, fb: 'La jerga técnica sin explicar impide que el mensaje llegue.' },
              { x: 'Elegir «¿Cómo se encuentra?» en lugar de «¿Está nervioso?».', ok: 0, fb: 'Es la elección de las palabras: una pregunta abierta y respetuosa.' },
              { x: 'Bajar el volumen y hacer una pausa antes de dar una mala noticia.', ok: 2, fb: 'Volumen y pausas son elementos paraverbales.' },
              { x: 'Mantener una distancia cómoda y ponerte a la altura de la persona sentada.', ok: 1, fb: 'Distancia y postura forman parte de la comunicación no verbal.' }
            ] }
          ] },
        { t: 'act', id: 'diagnostico', h: 'Mi autodiagnóstico como comunicador o comunicadora', ce: ['c'], modo: 'Individual · 15 min',
          campos: [
            { k: 'auto1', t: 'escala', l: '¿Cómo te ves?', niv: ['Me cuesta mucho', 'Me cuesta', 'Lo hago bien', 'Es mi fuerte'], items: [
              'Hablo en público con seguridad', 'Controlo los nervios cuando me evalúan', 'Escucho sin interrumpir', 'Adapto mis palabras a quien me escucha',
              'Escribo correos claros y correctos', 'Expreso desacuerdo sin agresividad', 'Me doy cuenta de cómo se siente la otra persona', 'Uso bien la mirada, la postura y los gestos'] },
            { k: 'fuerte', t: 'area', l: 'Mi punto fuerte al comunicarme, con un ejemplo', min: 25, rows: 3 },
            { k: 'mejora', t: 'area', l: 'Lo que más quiero mejorar en este taller y por qué', min: 25, rows: 3 }
          ] }
      ]
    },

    /* ---------------- PASO 2 ---------------- */
    {
      id: 'escucha', t: 'Escucha activa, asertividad y empatía', d: 'Las técnicas de la comunicación afectiva aplicadas a un caso de tu sector.', ce: ['c'], tiempo: '1 sesión',
      intro: 'La comunicación afectiva se entrena. Tres técnicas marcan la diferencia: escuchar de verdad, decir lo que piensas sin herir y ponerte en el lugar del otro.',
      bloques: [
        { t: 'claves', items: [
          { ic: 'users', b: 'Escucha activa', p: 'Atiendes con todo el cuerpo, dejas terminar, preguntas para entender, <b>parafraseas</b> («Si le he entendido bien…») y resumes antes de responder.' },
          { ic: 'scale', b: 'Asertividad', p: 'Defiendes lo que piensas con respeto, sin pasividad ni agresividad. Usa mensajes en primera persona: «Me preocupa… y te propongo…».' },
          { ic: 'heart', b: 'Empatía', p: 'Reconoces la emoción del otro aunque no compartas su punto de vista: «Entiendo que esto le inquiete».' }
        ] },
        { t: 'tabla', cab: ['Estilo', 'Cómo suena', 'Efecto'], filas: [
          ['Pasivo', '«Bueno, vale, como quieras…» (aunque no estés de acuerdo)', 'Evitas el conflicto ahora, pero el problema sigue y tú te frustras.'],
          ['Agresivo', '«Eso es una tontería, así no se hace»', 'Impones tu idea, pero dañas la relación y la otra persona se cierra.'],
          ['Asertivo', '«Entiendo tu propuesta. A mí me preocupa X; ¿qué te parece si probamos Y?»', 'Dices lo que piensas, respetas al otro y buscas una solución.']
        ] },
        { t: 'act', id: 'respuestas', h: { idi: 'Caso: un paciente con miedo antes de una resonancia', afa: 'Caso: un cliente molesto por un error en su factura' }, ce: ['c'], modo: 'Individual · 10 min',
          x: { idi: '<p>Rafael, de 58 años, llega a la unidad para una resonancia magnética. Está pálido y dice: «Yo ahí dentro no me meto. La última vez lo pasé fatal, me ahogaba». ¿Qué responderías en cada momento?</p>',
            afa: '<p>Marisa, clienta de la empresa desde hace años, llama muy enfadada: «¡Me habéis cobrado dos veces el mismo servicio! Esto es una vergüenza, siempre igual». ¿Qué responderías en cada momento?</p>' },
          campos: [
            { k: 'test1', t: 'test', items: [
              { q: 'Primera respuesta. ¿Cuál es la mejor?', ops: [
                { idi: '«Tranquilo, que no pasa nada, es solo un ratito».', afa: '«Cálmese, por favor, así no podemos hablar».' },
                { idi: '«Entiendo que lo pasara mal la última vez. Cuénteme qué fue lo que más le agobió».', afa: '«Entiendo que le moleste ver un cobro duplicado. Vamos a revisarlo juntos ahora mismo».' },
                { idi: '«Si no se hace la prueba, tendrá que hablar con su médico».', afa: '«Eso lo tiene que reclamar por escrito en la web».' }], ok: 1, fb: 'Reconoce la emoción (empatía) y abre la conversación (escucha activa). Quitar importancia o mandar calmarse suele aumentar el malestar.' },
              { q: 'Para comprobar que has entendido el problema, dirías…', ops: [
                { idi: '«O sea, que lo que más le preocupa es la sensación de estar encerrado y el ruido, ¿es así?»', afa: '«Entonces, en la factura de este mes aparece dos veces el mismo servicio de mantenimiento, ¿es así?»' },
                { idi: '«Ya, eso le pasa a mucha gente».', afa: '«Ya, eso pasa a veces».' },
                { idi: '«Vale, pues vamos a empezar».', afa: '«Vale, le paso con otro departamento».' }], ok: 0, fb: 'Parafrasear demuestra que escuchas y evita malentendidos.' },
              { q: 'Tienes que mantener un límite profesional. ¿Qué respuesta es asertiva?', ops: [
                { idi: '«Si no colabora, no hay prueba, usted verá».', afa: '«Si sigue gritando, le cuelgo».' },
                { idi: '«Bueno, si no quiere, no pasa nada, lo dejamos».', afa: '«Vale, le devuelvo el dinero de todo el mes, como quiera».' },
                { idi: '«Quiero que esté lo más cómodo posible. Le propongo explicarle cada paso, darle el timbre de aviso y que me diga si necesita parar. ¿Lo intentamos?»', afa: '«Quiero resolverlo hoy. Para eso necesito comprobar los dos cargos; le propongo revisarlos ahora y enviarle por correo la corrección. ¿Le parece bien?»' }], ok: 2, fb: 'Respeta a la persona, mantiene el objetivo y propone una solución concreta.' }
            ] }
          ] },
        { t: 'act', id: 'roleplay', h: 'Role-playing en trío', ce: ['c'], modo: 'En grupos de tres · 25 min',
          x: { idi: '<p>Por turnos: una persona hace de <b>paciente</b> (con miedo, prisa o enfado), otra de <b>técnico o técnica</b> y la tercera <b>observa</b> con la lista de abajo. Cada ronda dura tres minutos. Antes, escribe tu guion.</p>',
            afa: '<p>Por turnos: una persona hace de <b>cliente</b> (enfadado, confundido o con prisa), otra de <b>administrativo o administrativa</b> y la tercera <b>observa</b> con la lista de abajo. Cada ronda dura tres minutos. Antes, escribe tu guion.</p>' },
          campos: [
            { k: 'guion', t: 'area', l: 'Mi guion como profesional: cómo abro, qué pregunto, cómo parafraseo y qué propongo', min: 50, rows: 5 },
            { t: 'crono', id: 'roleplay', min: 3, l: 'Tres minutos por ronda.' },
            { k: 'observado', t: 'chk', l: 'Lo que observó quien me miraba (marca lo que te dijo que hiciste bien)', ops: ['Saludo y me presento', 'Miro a la persona y mantengo una postura abierta', 'Dejo hablar sin interrumpir', 'Parafraseo o resumo', 'Reconozco la emoción', 'Uso un lenguaje claro, sin jerga', 'Propongo una solución concreta', 'Mantengo un tono calmado'] },
            { k: 'aprendi', t: 'area', l: '¿Qué te ha resultado más difícil y qué harías distinto la próxima vez?', min: 30, rows: 3 }
          ] }
      ]
    },

    /* ---------------- PASO 3 ---------------- */
    {
      id: 'oral', t: 'Tu charla de tres minutos', d: 'Estructura, voz, lenguaje no verbal y apoyo visual. Ensayo y grabación.', ce: ['c'], tiempo: '1 o 2 sesiones',
      intro: 'Vas a preparar y grabar una charla de tres minutos sobre un tema de tu sector, con apoyo visual. Tres minutos obligan a elegir: solo lo importante, bien contado.',
      bloques: [
        { t: 'claves', items: [
          { ic: 'flag', b: 'Estructura', p: '<b>Apertura</b> que enganche (una pregunta, un dato con fuente, una situación), <b>tres ideas</b> como máximo y un <b>cierre</b> con un mensaje que se recuerde.' },
          { ic: 'mic', b: 'Voz', p: 'Volumen para la última fila, ritmo tranquilo, pausas después de cada idea y buena vocalización. Las pausas no son silencios incómodos: ayudan a entender.' },
          { ic: 'user', b: 'Lenguaje no verbal', p: 'Postura estable, mirada repartida al público, manos visibles y gestos que acompañan. Evita leer.' },
          { ic: 'board', b: 'Apoyo visual', p: 'Pocas palabras y una idea por diapositiva, letra grande y buen contraste. Usa imágenes propias o con licencia, y cita las fuentes.' },
          { ic: 'clock', b: 'Tiempo', p: 'Tres minutos son unas 350–400 palabras habladas. Ensaya con cronómetro y recorta lo que sobre.' },
          { ic: 'heart', b: 'Nervios', p: 'Son normales. Prepárate bien, ensaya en voz alta, respira despacio antes de empezar y piensa en ayudar al público, no en ti.' }
        ] },
        { t: 'lista', x: 'Ideas de tema (puedes proponer otro a tu profesora):', items: [
          { idi: 'Cómo preparar a un paciente para una prueba con contraste', afa: 'Cómo leer una factura y comprobar que es correcta' },
          { idi: 'Protección radiológica: qué debe saber un paciente', afa: 'La factura electrónica: qué cambia para una pequeña empresa' },
          { idi: 'Cómo cambia la imagen médica con la inteligencia artificial', afa: 'Cómo cambia la gestión administrativa con la automatización' },
          { idi: 'Trato humano en una unidad de diagnóstico por imagen', afa: 'Atención al cliente en un departamento de administración' }
        ] },
        { t: 'act', id: 'charla', h: 'El guion de mi charla', ce: ['c'], modo: 'Individual · 30 min',
          campos: [
            { k: 'tema', t: 'texto', l: 'Tema de mi charla' },
            { k: 'publico', t: 'area', l: '¿Quién es mi público y qué quiero que recuerde al terminar?', rows: 2 },
            { k: 'apertura', t: 'area', l: 'Apertura (unos 30 segundos)', rows: 2 },
            { k: 'ideas', t: 'area', l: 'Mis tres ideas, con un ejemplo cada una (unos 2 minutos)', rows: 5 },
            { k: 'cierre', t: 'area', l: 'Cierre con un mensaje (unos 30 segundos)', rows: 2 },
            { k: 'diapos', t: 'filas', l: 'Mi apoyo visual', help: 'Entre tres y cinco diapositivas. Escribe el título y qué imagen o gráfico llevará.', item: 'Diapositiva', min: 3, max: 5, cols: [
              { k: 't', l: 'Título' }, { k: 'img', l: 'Imagen o gráfico (y su fuente o licencia)' } ] },
            { k: 'adaptar', t: 'area', l: { idi: '¿Cómo cambiarías la charla si en lugar de a la clase se la dieras a pacientes en una sala de espera?', afa: '¿Cómo cambiarías la charla si en lugar de a la clase se la dieras a los clientes de una pequeña empresa?' }, min: 30, rows: 3 }
          ] },
        { t: 'act', id: 'ensayo', h: 'Ensaya y grábate', ce: ['c'], modo: 'Individual · 20 min',
          x: '<p>Ensaya al menos dos veces con el cronómetro. Después <b>grábate</b> con el móvil o con la cámara del ordenador y entrega la grabación como te indique tu profesora. Si no quieres salir en imagen, graba tu voz con las diapositivas en pantalla.</p><p class="small muted">Este recurso no graba ni guarda vídeo: la grabación queda en tu dispositivo hasta que la entregas.</p>',
          campos: [
            { t: 'crono', id: 'charla', min: 3, l: 'Tu charla debe durar tres minutos (treinta segundos arriba o abajo).' },
            { k: 'grab', t: 'texto', l: 'Nombre del archivo o enlace de tu grabación', ph: 'Ej.: charla-comunicacion.mp4', opc: true },
            { k: 'rub_auto', t: 'rub', l: 'Mírate en la grabación y valórate', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], cierre: 'Fíjate en el criterio más bajo antes de la coevaluación.', crit: [
              { c: 'Estructura', d: ['No se distinguen apertura, ideas y cierre', 'Hay estructura, pero la apertura o el cierre son débiles', 'Apertura que engancha, tres ideas claras y cierre con mensaje', 'Además, las ideas están conectadas y se recuerdan con facilidad'] },
              { c: 'Voz', d: ['Se oye poco o voy muy deprisa', 'Volumen correcto, pero sin pausas', 'Volumen, ritmo y pausas adecuados', 'Además, uso la voz para destacar lo importante'] },
              { c: 'Lenguaje no verbal', d: ['Leo o no miro a la cámara o al público', 'Miro a ratos y mi postura es poco estable', 'Mirada repartida, postura estable y gestos naturales', 'Además, mis gestos refuerzan el mensaje'] },
              { c: 'Apoyo visual', d: ['Diapositivas con mucho texto o sin relación', 'Diapositivas correctas pero recargadas', 'Una idea por diapositiva, legibles y con fuentes', 'Además, las imágenes ayudan a entender y recordar'] },
              { c: 'Tiempo y adaptación al público', d: ['Me paso o me quedo corto en más de un minuto', 'Me desvío entre treinta segundos y un minuto', 'Tres minutos, con un lenguaje adaptado al público', 'Además, conecto con el público con preguntas o ejemplos cercanos'] }
            ] }
          ] }
      ]
    },

    /* ---------------- PASO 4 ---------------- */
    {
      id: 'escrita', t: 'Correos, mensajes e informes', d: 'Tres correos profesionales para tres situaciones y un informe breve.', ce: ['c'], tiempo: '1 o 2 sesiones',
      intro: 'Por escrito no hay gestos ni tono de voz que ayuden: todo depende de las palabras, la estructura y el canal que elijas.',
      bloques: [
        { t: 'claves', items: [
          { ic: 'mail', b: 'Correo profesional', p: '<b>Asunto</b> claro y concreto · <b>saludo</b> adecuado · <b>cuerpo</b> con contexto, petición y detalles · <b>cierre</b> y <b>firma</b> con tu nombre y puesto.' },
          { ic: 'chat', b: 'Mensajería del trabajo', p: 'Para avisos breves y urgentes. Respeta los horarios, no mezcles temas y no la uses para asuntos delicados o que deban quedar registrados.' },
          { ic: 'doc', b: 'Informe breve', p: 'Título, destinatario y fecha · objetivo · hechos ordenados · conclusiones · propuesta. Frases cortas y sin opiniones sin datos.' },
          { ic: 'shield', b: 'Protección de datos', p: { idi: 'Nunca envíes datos clínicos ni imágenes de pacientes por correo personal o mensajería: usa solo los canales y sistemas del centro.', afa: 'No envíes datos personales o bancarios de clientes sin protección; usa los canales de la empresa y la copia oculta cuando escribas a varios destinatarios.' } }
        ] },
        { t: 'tabla', cab: ['Situación', 'Tono', 'Ejemplo de saludo y cierre'], filas: [
          ['Superior o persona que no conoces', 'Formal, de usted', '«Estimada Sra. López:» … «Un cordial saludo,»'],
          ['Compañero o compañera de equipo', 'Cordial y directo', '«Hola, Marta:» … «Gracias. Un saludo,»'],
          ['Paciente, cliente o usuario', 'Formal y cercano, con empatía', '«Buenos días, Sr. Pérez:» … «Quedamos a su disposición. Atentamente,»']
        ] },
        { t: 'act', id: 'correos', h: 'Mis tres correos profesionales', ce: ['c'], modo: 'Individual · 40 min',
          x: { idi: '<ol><li><b>Correo 1 (superior, formal):</b> escribe a tu tutora de la empresa para confirmar la hora y el lugar de tu primer día de formación y preguntar qué debes llevar.</li><li><b>Correo 2 (equipo, interno):</b> avisa a la coordinadora de técnicos de que un equipo de radiología muestra un mensaje de error intermitente, describe lo que has observado y propone revisarlo.</li><li><b>Correo 3 (usuario, afectivo):</b> responde a una persona que se queja por escrito de la espera para su cita. Muestra empatía, explica sin dar datos clínicos y ofrece una vía de contacto.</li></ol>',
            afa: '<ol><li><b>Correo 1 (cliente, formal):</b> recuerda con cortesía a un cliente que tiene una factura vencida y ofrécele formas de pago.</li><li><b>Correo 2 (responsable, interno):</b> informa a tu responsable de que has detectado una diferencia en una conciliación bancaria, explica qué has comprobado y propone una solución.</li><li><b>Correo 3 (cliente, afectivo):</b> responde a una clienta que se queja de un cobro duplicado. Muestra empatía, explica qué vais a hacer y en qué plazo.</li></ol>' },
          campos: [
            { k: 'c1', t: 'filas', l: 'Correo 1', item: 'Correo', min: 1, max: 1, cols: [ { k: 'para', l: 'Para (puesto o rol, sin datos reales)' }, { k: 'asunto', l: 'Asunto' }, { k: 'cuerpo', l: 'Texto completo: saludo, cuerpo, cierre y firma', t: 'area', rows: 8, ancho: true } ] },
            { k: 'c2', t: 'filas', l: 'Correo 2', item: 'Correo', min: 1, max: 1, cols: [ { k: 'para', l: 'Para (puesto o rol, sin datos reales)' }, { k: 'asunto', l: 'Asunto' }, { k: 'cuerpo', l: 'Texto completo: saludo, cuerpo, cierre y firma', t: 'area', rows: 8, ancho: true } ] },
            { k: 'c3', t: 'filas', l: 'Correo 3', item: 'Correo', min: 1, max: 1, cols: [ { k: 'para', l: 'Para (puesto o rol, sin datos reales)' }, { k: 'asunto', l: 'Asunto' }, { k: 'cuerpo', l: 'Texto completo: saludo, cuerpo, cierre y firma', t: 'area', rows: 8, ancho: true } ] },
            { k: 'repaso', t: 'chk', l: 'Antes de «enviar», repasa tus tres correos', ops: ['El asunto dice de qué trata el correo', 'El saludo y el cierre encajan con el destinatario', 'La petición o la información principal se entiende en las dos primeras líneas', 'No hay faltas de ortografía ni frases en mayúsculas', 'No incluyo datos personales reales', 'El correo 3 reconoce cómo se siente la otra persona'] }
          ] },
        { t: 'act', id: 'mensaje', h: 'Del correo al mensaje', ce: ['c'], modo: 'Individual · 10 min',
          x: { idi: '<p>La coordinadora te pide por la mensajería interna un aviso rápido para el equipo de tarde sobre el equipo que falla. Resume tu correo 2 en un mensaje de dos o tres líneas.</p>', afa: '<p>Tu responsable te pide por la mensajería interna un aviso rápido para el equipo sobre la diferencia en la conciliación. Resume tu correo 2 en un mensaje de dos o tres líneas.</p>' },
          campos: [
            { k: 'msg', t: 'area', l: 'Mi mensaje breve', rows: 3 },
            { k: 'msg_por', t: 'area', l: '¿Qué has quitado y por qué? ¿Qué no enviarías nunca por mensajería?', rows: 3 }
          ] },
        { t: 'act', id: 'informe-afa', solo: 'afa', h: 'Un informe breve con formato corporativo', ce: ['c'], modo: 'Individual · 25 min',
          x: '<p>Tu responsable te pide un informe breve (una página) sobre la diferencia detectada en la conciliación bancaria: qué ha pasado, qué has comprobado y qué propones.</p>',
          campos: [
            { k: 'inf_cab', t: 'texto', l: 'Título y destinatario', ph: 'Ej.: Informe sobre la conciliación bancaria · Para: Dirección financiera' },
            { k: 'inf_obj', t: 'area', l: 'Objetivo del informe', rows: 2 },
            { k: 'inf_hechos', t: 'area', l: 'Hechos, en orden', rows: 4 },
            { k: 'inf_conc', t: 'area', l: 'Conclusiones y propuesta', rows: 3 }
          ] },
        { t: 'act', id: 'informe-idi', solo: 'idi', h: 'Un parte de incidencia breve', ce: ['c'], modo: 'Individual · 25 min',
          x: '<p>En las unidades de imagen las incidencias de los equipos se comunican por escrito para que quede constancia. Redacta un parte breve sobre el equipo que muestra el mensaje de error, sin datos de pacientes.</p>',
          campos: [
            { k: 'inf_cab', t: 'texto', l: 'Título y destinatario', ph: 'Ej.: Incidencia en sala 2 · Para: Coordinación de técnicos' },
            { k: 'inf_obj', t: 'area', l: 'Objetivo del parte', rows: 2 },
            { k: 'inf_hechos', t: 'area', l: 'Hechos observados, en orden', rows: 4 },
            { k: 'inf_conc', t: 'area', l: 'Medidas tomadas y propuesta', rows: 3 }
          ] }
      ]
    },

    /* ---------------- PASO 5 ---------------- */
    {
      id: 'valora', t: 'Coevaluación y mejora', d: 'Rúbricas, oportunidades y dificultades de cada canal y tu plan de mejora.', ce: ['c'], tiempo: '1 sesión',
      intro: 'Cerrar el ciclo es la parte que más enseña: recibir la mirada de un compañero, valorar qué canal sirve para qué y decidir qué vas a mejorar.',
      bloques: [
        { t: 'act', id: 'coev', h: 'Coevaluación de tu charla', ce: ['c'], modo: 'En pareja · 15 min',
          x: '<p>Un compañero o compañera ve tu grabación o tu charla en directo y la valora aquí, en tu dispositivo, con la misma rúbrica que usaste tú. Después comparad las dos valoraciones.</p>',
          campos: [
            { k: 'rub_co', t: 'rub', l: 'Valoración de mi compañero o compañera', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], cierre: 'Compárala con tu autoevaluación del paso 3.', crit: [
              { c: 'Estructura', d: ['No se distinguen apertura, ideas y cierre', 'Hay estructura, pero la apertura o el cierre son débiles', 'Apertura que engancha, tres ideas claras y cierre con mensaje', 'Además, las ideas están conectadas y se recuerdan con facilidad'] },
              { c: 'Voz', d: ['Se oye poco o va muy deprisa', 'Volumen correcto, pero sin pausas', 'Volumen, ritmo y pausas adecuados', 'Además, usa la voz para destacar lo importante'] },
              { c: 'Lenguaje no verbal', d: ['Lee o no mira al público', 'Mira a ratos y su postura es poco estable', 'Mirada repartida, postura estable y gestos naturales', 'Además, sus gestos refuerzan el mensaje'] },
              { c: 'Apoyo visual', d: ['Diapositivas con mucho texto o sin relación', 'Diapositivas correctas pero recargadas', 'Una idea por diapositiva, legibles y con fuentes', 'Además, las imágenes ayudan a entender y recordar'] },
              { c: 'Tiempo y adaptación al público', d: ['Se pasa o se queda corto en más de un minuto', 'Se desvía entre treinta segundos y un minuto', 'Tres minutos, con un lenguaje adaptado al público', 'Además, conecta con el público con preguntas o ejemplos cercanos'] }
            ] },
            { k: 'co_consejo', t: 'area', l: 'El consejo de mi compañero o compañera', rows: 2 }
          ] },
        { t: 'act', id: 'rubcorreos', h: 'Autoevaluación de tus correos', ce: ['c'], modo: 'Individual · 10 min',
          campos: [
            { k: 'rub_esc', t: 'rub', l: 'Mis textos escritos', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], cierre: 'Reescribe el correo que peor valoras.', crit: [
              { c: 'Estructura', d: ['Falta el asunto, el saludo o el cierre', 'Tiene las partes, pero el cuerpo está desordenado', 'Asunto concreto y cuerpo con contexto, petición y detalles', 'Además, la idea principal está en las dos primeras líneas'] },
              { c: 'Tono adaptado al destinatario', d: ['El mismo tono para todos', 'Adapto el tono en algunos correos', 'Tono formal, cordial o cercano según el destinatario', 'Además, el correo 3 muestra empatía sin perder profesionalidad'] },
              { c: 'Claridad y corrección', d: ['Frases largas y varias faltas', 'Se entiende, con alguna falta', 'Frases claras y sin faltas', 'Además, son textos breves y fáciles de leer'] },
              { c: 'Canal y protección de datos', d: ['Uso un canal inadecuado o incluyo datos personales', 'Canal correcto, con algún dato innecesario', 'Canal adecuado y sin datos personales', 'Además, explico qué nunca enviaría por mensajería'] }
            ] }
          ] },
        { t: 'act', id: 'canales', h: 'Oportunidades y dificultades de cada canal', ce: ['c'], modo: 'Individual · 15 min',
          x: '<p>Después de practicar, valora qué te ofrece cada canal y qué dificultades tiene en tu trabajo.</p>',
          campos: [
            { k: 'can_pres', t: 'area', l: 'Cara a cara', rows: 2, ph: 'Oportunidades… / Dificultades…' },
            { k: 'can_tel', t: 'area', l: 'Teléfono o videollamada', rows: 2, ph: 'Oportunidades… / Dificultades…' },
            { k: 'can_mail', t: 'area', l: 'Correo electrónico', rows: 2, ph: 'Oportunidades… / Dificultades…' },
            { k: 'can_msg', t: 'area', l: 'Mensajería instantánea', rows: 2, ph: 'Oportunidades… / Dificultades…' },
            { k: 'can_inf', t: 'area', l: 'Informe o documento escrito', rows: 2, ph: 'Oportunidades… / Dificultades…' },
            { k: 'can_pub', t: 'area', l: 'Presentación oral ante un grupo', rows: 2, ph: 'Oportunidades… / Dificultades…' }
          ] },
        { t: 'act', id: 'test', h: 'Comprueba lo que sabes', ce: ['c'], modo: 'Individual · 10 min',
          campos: [
            { k: 'test2', t: 'test', items: [
              { q: 'La comunicación afectiva consiste en…', ops: ['Hablar de sentimientos en el trabajo', 'Transmitir el mensaje cuidando la relación y las emociones de la otra persona', 'Ser siempre simpático aunque no se entienda el mensaje', 'Evitar los temas difíciles'], ok: 1, fb: 'Efectiva y afectiva van juntas: que el mensaje llegue y que la relación salga reforzada.' },
              { q: '«Si le he entendido bien, lo que le preocupa es…» es un ejemplo de…', ops: ['Asertividad', 'Parafraseo dentro de la escucha activa', 'Comunicación agresiva', 'Lenguaje paraverbal'], ok: 1, fb: 'Parafrasear demuestra que escuchas y evita malentendidos.' },
              { q: 'El volumen, el ritmo y las pausas forman parte de la comunicación…', ops: ['Verbal', 'No verbal', 'Paraverbal', 'Escrita'], ok: 2, fb: 'Es cómo suena lo que dices.' },
              { q: 'En una presentación de tres minutos con diapositivas, lo más recomendable es…', ops: ['Leer las diapositivas para no olvidar nada', 'Una idea por diapositiva, pocas palabras y letra grande', 'Poner todo el texto por si el público no escucha', 'Usar muchas animaciones'], ok: 1, fb: 'El apoyo visual acompaña; quien comunica eres tú.' },
              { q: '¿Qué canal es más adecuado para comunicar una incidencia que debe quedar registrada?', ops: ['Un comentario en el pasillo', 'Un mensaje de voz', 'Un correo o un parte escrito por el canal del centro o la empresa', 'Una publicación en una red social'], ok: 2, fb: 'Lo escrito por el canal oficial deja constancia y llega a quien debe.' },
              { q: '«Entiendo que quiera terminar hoy. Yo necesito comprobar los datos; le propongo enviárselo mañana a primera hora». Esta respuesta es…', ops: ['Pasiva', 'Agresiva', 'Asertiva', 'Evasiva'], ok: 2, fb: 'Reconoce al otro, expresa la propia necesidad y propone una solución.' }
            ] }
          ] },
        { t: 'act', id: 'plan', h: 'Mi plan de mejora', ce: ['c'], modo: 'Individual · 10 min',
          campos: [
            { k: 'plan1', t: 'area', l: 'Lo que he incorporado a mi forma de comunicar gracias a este taller', min: 40, rows: 3 },
            { k: 'plan_soft', t: 'area', l: '¿Cómo contarías en una entrevista de trabajo que la comunicación es una de tus soft skills?', help: 'Usa un ejemplo concreto de este taller o de tu formación en empresa: la situación, lo que hiciste y el resultado.', min: 40, rows: 4 },
            { k: 'plan2', t: 'area', l: 'Dos compromisos concretos para seguir mejorando (qué haré y cuándo)', min: 30, rows: 3 }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.aepd.es/guias-y-herramientas/guias', x: 'Agencia Española de Protección de Datos: guías', d: 'para el uso responsable de datos personales en las comunicaciones' }
  ],

  docente:
    '<p><b>Módulo y unidad:</b> IPE II, UD 2 «Competencias personales y sociales». RA 2, CE c. Sirve para 2.º de Imagen para el Diagnóstico y Medicina Nuclear y para 2.º de Administración y Finanzas: el alumnado elige su ciclo y los casos cambian.</p>' +
    '<p><b>Hard skills y soft skills:</b> el paso 1 abre con la diferencia entre hard skills y soft skills, uno de los objetivos de la UD 2 en la programación, y presenta la comunicación como soft skill. El plan de mejora del paso 5 termina con cómo demostrarla en una entrevista.</p>' +
    '<p><b>Evidencias que genera:</b> grabación de la charla de tres minutos con apoyo visual, tres correos profesionales para situaciones distintas, un mensaje breve, un informe o parte breve, y las rúbricas de autoevaluación y coevaluación. La tabla de oportunidades y dificultades de cada canal recoge la última parte del criterio.</p>' +
    '<p><b>Relación con la programación:</b> desarrolla el role-playing de escucha activa y asertividad (paciente ansioso antes de una resonancia, en IDI; cliente insatisfecho por un error en su factura, en AFA), la redacción del correo profesional (y del informe breve con formato corporativo, en AFA) y la presentación oral de tres minutos con apoyo visual.</p>' +
    '<p><b>Instrumentos sugeridos:</b> las rúbricas de los pasos 3, 4 y 5 y el PDF como pieza del portfolio. La grabación no se guarda en el recurso: el alumnado la entrega por Classroom.</p>'
};
