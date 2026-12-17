/* Tema interactivo · IPE I · UD 9 «Empleabilidad y entorno personal de aprendizaje»
   RA 5, CE a, b, c, e (CE de la fase de formación en empresa) y CE g, h. Contenidos de la programación didáctica de IPE I.
   Complementa, sin repetirlo, el «Taller: tu entorno personal de aprendizaje» de la misma unidad (pestaña Practica), donde el
   alumnado configura su entorno, lo justifica y elabora su plan de desarrollo individual (CE d, f, i).
   Textos, casos y actividades originales. Personas ficticias.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
window.CDATOS = {
  id: 'empleabilidad',
  modulo: { k: 'ipe1', nombre: 'IPE I', largo: 'Itinerario personal para la empleabilidad I', color: '#1F5BC4', dark: '#17479B', t: '#E6EEFB', t2: '#D3E1F8' },
  ud: { n: 9, t: 'Empleabilidad y entorno personal de aprendizaje', tab: 'aprende' },
  titulo: 'Tema interactivo: aprende siempre, cuida tu huella y planifica tu desarrollo',
  tipo: 'Tema interactivo',
  icono: 'trend',
  lema: 'Por qué tu profesión exige aprender toda la vida, qué es la empleabilidad, cómo elegir fuentes y herramientas fiables, cómo cuidar tu identidad digital, qué técnicas de aprendizaje autónomo funcionan y cómo mejorar tu plan de desarrollo individual.',
  ra: { n: 5, x: 'Aplica las estrategias para el aprendizaje autónomo reconociendo su valor profesionalizador, diseñando y optimizando su propio entorno de aprendizaje haciendo uso de las tecnologías digitales como herramientas de aprendizaje autónomo, siendo coherente con su identidad digital y sus propios objetivos profesionales planteados en su plan de desarrollo individual.' },
  ce: [
    { l: 'a', x: 'Se ha tomado conciencia de la responsabilidad individual en el desarrollo profesional valorando la actitud de aprendizaje permanente para el desarrollo de propias y nuevas competencias.' },
    { l: 'b', x: 'Se ha identificado la empleabilidad como capacidad de adaptación al entorno laboral.' },
    { l: 'c', x: 'Se han conocido y utilizado herramientas, fuentes de información, conexiones y actividades para la configuración de un entorno personal de aprendizaje para la empleabilidad.' },
    { l: 'e', x: 'Se ha analizado el concepto de identidad digital y su impacto en la empleabilidad.' },
    { l: 'g', x: 'Se ha elaborado su plan de desarrollo individual como herramienta para la mejora de la empleabilidad.' },
    { l: 'h', x: 'Se han aplicado las herramientas de aprendizaje autónomo para su desarrollo personal y profesional.' }
  ],
  entrega: {
    t: 'Tu tema en PDF',
    x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Reúne tu reflexión sobre el aprendizaje permanente, tu análisis de empleabilidad, la valoración de fuentes, la revisión de tu identidad digital, tu diario de aprendizaje de una semana y la revisión de tu plan de desarrollo individual.'
  },
  privacidad: 'No copies aquí enlaces a tus perfiles personales ni datos de otras personas. Describe lo que encuentras sin identificar a nadie.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'aprender-siempre', t: 'Aprender toda la vida', d: 'Por qué el aprendizaje permanente es responsabilidad tuya y cómo se hace.', ce: ['a'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'El <b>aprendizaje permanente</b> es la actitud y la práctica de seguir formándote durante toda tu vida laboral. En tu sector no es opcional: el real decreto de tu título ya prevé la generalización de la imagen digital y en red, las técnicas híbridas, las imágenes en 3D y 4D y más intervencionismo. Lo que aprendas en el ciclo será la base, no el final.' },
        { t: 'claves', items: [
          { ic: 'user', b: 'Responsabilidad individual', p: 'La empresa debe formarte en lo que exige tu puesto, pero tu desarrollo profesional depende sobre todo de ti: de lo que decides aprender y de cuándo.' },
          { ic: 'refresh', b: 'Competencias propias y nuevas', p: 'Actualizas las que tienes (protocolos que cambian) y adquieres otras nuevas (un equipo, un idioma, una técnica).' },
          { ic: 'star', b: 'Actitud', p: 'Curiosidad, humildad para reconocer lo que no sabes y constancia.' }
        ] },
        { t: 'h', x: 'Vías para seguir aprendiendo' },
        { t: 'tabla', cab: ['Vía', 'Ejemplos'], filas: [
          ['Formación reglada', 'Otro ciclo de grado superior, cursos de especialización de FP, un grado universitario.'],
          ['Formación para el empleo', 'Cursos de la empresa, del servicio de salud o de los servicios públicos de empleo, a menudo gratuitos.'],
          ['Acreditación de competencias', 'Reconocer oficialmente lo que has aprendido trabajando.'],
          ['Aprendizaje no formal e informal', 'Cursos en línea, webinarios, congresos y jornadas, comunidades profesionales, lectura de guías y artículos, aprender de compañeros.']
        ] },
        { t: 'act', id: 'actitud', h: 'Tu actitud ante el aprendizaje', ce: ['a'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test_ap', t: 'test', items: [
              { q: 'Tu servicio instala un equipo de resonancia nuevo. ¿Qué actitud refleja aprendizaje permanente?', ops: ['Esperar a que alguien te obligue a formarte', 'Apuntarte a la formación del fabricante y estudiar el manual', 'Pedir no trabajar con él', 'Usarlo como el anterior'], ok: 1, fb: 'Tomas la iniciativa para adquirir una competencia nueva.' },
              { q: '¿Quién es el principal responsable de tu desarrollo profesional?', ops: ['La empresa', 'El Estado', 'Tú', 'Tu tutor del ciclo'], ok: 2, fb: 'Los demás ayudan; la decisión y el esfuerzo son tuyos.' }
            ] },
            { k: 'aprendo', t: 'area', l: 'Piensa en algo que aprendiste por tu cuenta (dentro o fuera del ciclo). ¿Cómo lo hiciste y qué te dice eso sobre ti como aprendiz?', rows: 4, min: 40 },
            { k: 'compromiso', t: 'area', l: 'Escribe dos competencias, una propia que quieras actualizar y una nueva que quieras adquirir, y por qué.', rows: 3, min: 30 }
          ] }
      ]
    },
    /* ---------------- PASO 2 ---------------- */
    {
      id: 'empleabilidad', t: 'La empleabilidad', d: 'Qué es, de qué depende y por qué es sobre todo capacidad de adaptación.', ce: ['b'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'La <b>empleabilidad</b> es la capacidad de una persona para conseguir un empleo, mantenerlo, mejorarlo y encontrar otro si lo pierde. Más que un título, es la <b>capacidad de adaptarse</b> a un entorno laboral que cambia: nuevas tecnologías, nuevos puestos, cambios de turno, de centro o de país.' },
        { t: 'claves', items: [
          { ic: 'tool', b: 'Competencias técnicas', p: 'Tu título y las técnicas que dominas (hard skills).' },
          { ic: 'users', b: 'Competencias personales y sociales', p: 'Comunicación, equipo, adaptación (soft skills).' },
          { ic: 'cpu', b: 'Competencia digital', p: 'Manejar sistemas, aprender herramientas nuevas, cuidar tu identidad digital.' },
          { ic: 'link', b: 'Red de contactos', p: 'Las personas que te conocen y pueden recomendarte.' },
          { ic: 'search', b: 'Conocimiento del mercado', p: 'Saber dónde y cómo se contrata en tu sector.' },
          { ic: 'route', b: 'Disponibilidad y movilidad', p: 'Turnos, desplazamientos, idiomas.' }
        ] },
        { t: 'act', id: 'adapta', h: '¿Suma o resta empleabilidad?', ce: ['b'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_emp', t: 'clas', cats: ['Suma empleabilidad', 'Resta empleabilidad'], items: [
              { x: 'Aprender el programa de reconstrucción 3D que acaba de llegar.', ok: 0, fb: 'Adaptación tecnológica.' },
              { x: 'Rechazar cualquier turno que no sea de mañana.', ok: 1, fb: 'Reduce mucho las oportunidades en sanidad, aunque puede ser una decisión personal legítima.' },
              { x: 'Mantener el contacto con tu tutor de la formación en empresa.', ok: 0, fb: 'Red de contactos.' },
              { x: 'No actualizar el currículum desde que terminaste el ciclo.', ok: 1, fb: 'Pierdes oportunidades.' },
              { x: 'Hacer un curso de inglés sanitario.', ok: 0, fb: 'Movilidad y comunicación.' },
              { x: 'Pensar que con el título ya no necesitas aprender más.', ok: 1, fb: 'El sector cambia constantemente.' }
            ] },
            { k: 'cambios', t: 'area', l: 'Describe dos cambios que pueden ocurrir en tu trabajo dentro de cinco años y cómo te adaptarías a cada uno.', rows: 4, min: 50 }
          ] }
      ]
    },
    /* ---------------- PASO 3 ---------------- */
    {
      id: 'fuentes', t: 'Fuentes, herramientas y conexiones', d: 'Cómo elegir fuentes fiables y qué herramientas, conexiones y actividades forman tu entorno de aprendizaje.', ce: ['c'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Tu entorno personal de aprendizaje tiene cuatro ingredientes. En el <b>Taller: tu entorno personal de aprendizaje</b> (pestaña Practica) lo configuras paso a paso; aquí aprendes a elegir bien cada ingrediente.' },
        { t: 'tabla', cab: ['Ingrediente', 'Ejemplos'], filas: [
          ['Fuentes de información', 'Organismos oficiales (Consejo de Seguridad Nuclear, Ministerio de Sanidad, servicios de salud), sociedades científicas y profesionales, guías clínicas, revistas, manuales de los fabricantes.'],
          ['Herramientas', 'Alertas de noticias, gestores de marcadores, carpetas en la nube, aplicaciones de notas, calendarios, plataformas de cursos en línea.'],
          ['Conexiones', 'Profesorado, tutores, compañeros, profesionales que sigues, comunidades y redes profesionales.'],
          ['Actividades', 'Cursos, webinarios, jornadas, congresos, simulaciones, voluntariado, proyectos.']
        ] },
        { t: 'h', x: '¿Es fiable esta fuente?' },
        { t: 'lista', ord: true, items: ['<b>Autoría</b>: ¿quién lo publica? ¿Un organismo, una sociedad científica, un profesional identificado?', '<b>Actualidad</b>: ¿cuándo se publicó o se revisó? En normativa y protocolos, lo antiguo puede estar mal.', '<b>Rigor</b>: ¿cita normas, estudios o guías? ¿Es coherente con otras fuentes fiables?', '<b>Intención</b>: ¿informa o vende? Cuidado con la publicidad disfrazada.'] },
        { t: 'act', id: 'fiable', h: 'Valora las fuentes', ce: ['c'], modo: 'Individual · 15 min',
          campos: [
            { k: 'clas_fu', t: 'clas', cats: ['Fiable', 'Dudosa: contrastar', 'No fiable'], items: [
              { x: 'Guía de protección radiológica publicada por el Consejo de Seguridad Nuclear.', ok: 0, fb: 'Organismo oficial y competente.' },
              { x: 'Vídeo de un influencer sin identificar que explica «trucos» para bajar la dosis.', ok: 2, fb: 'Sin autoría ni rigor comprobable.' },
              { x: 'Artículo de una sociedad científica de radiología revisado este año.', ok: 0, fb: 'Autoría experta y actual.' },
              { x: 'Blog de una empresa que vende cursos y dice que su certificado «es obligatorio para trabajar».', ok: 1, fb: 'Intención comercial: compruébalo en fuentes oficiales.' },
              { x: 'Protocolo de tu servicio aprobado por la supervisión.', ok: 0, fb: 'Es la referencia en tu puesto.' },
              { x: 'Apuntes de un foro sin fecha que citan una norma de hace veinte años.', ok: 1, fb: 'Puede estar desactualizado.' }
            ] },
            { k: 'mis_fuentes', t: 'filas', l: 'Tres fuentes y una conexión para tu entorno', item: 'Elemento', min: 4, max: 6,
              cols: [
                { k: 'tipo', l: 'Tipo', t: 'sel', ops: ['Fuente', 'Herramienta', 'Conexión', 'Actividad'] },
                { k: 'que', l: 'Cuál (sin datos personales)', ph: 'Nombre del organismo, herramienta o tipo de comunidad' },
                { k: 'porque', l: 'Por qué es fiable o útil', ph: 'Autoría, actualidad, rigor, intención' }
              ] }
          ] }
      ]
    },
    /* ---------------- PASO 4 ---------------- */
    {
      id: 'identidad', t: 'Identidad digital', d: 'Qué dice de ti internet y cómo influye en tu empleabilidad.', ce: ['e'], tiempo: '1 sesión',
      bloques: [
        { t: 'claves', items: [
          { ic: 'user', b: 'Identidad digital', p: 'Todo lo que se puede saber de ti en internet: perfiles, publicaciones, fotos, comentarios, lo que otros publican sobre ti.' },
          { ic: 'route', b: 'Huella digital', p: 'El rastro que dejas al navegar, publicar o comentar. Mucho de ello queda aunque lo borres.' },
          { ic: 'star', b: 'Reputación digital', p: 'La opinión que se forman los demás a partir de tu identidad digital.' }
        ] },
        { t: 'p', x: 'Muchas personas que seleccionan personal buscan en internet a los candidatos antes de una entrevista. Tu identidad digital puede <b>abrirte puertas</b> (un perfil profesional cuidado, proyectos, participación en comunidades del sector) o <b>cerrarlas</b> (comentarios ofensivos, fotos comprometidas, quejas públicas de antiguos trabajos).' },
        { t: 'nota', tipo: 'warn', b: 'Nunca publiques nada de un paciente.', x: 'Ni imágenes médicas, ni fotos en la sala, ni comentarios que permitan identificarlo, aunque tapes el nombre. Los datos de salud están especialmente protegidos por la ley y difundirlos puede costarte el empleo y una sanción.' },
        { t: 'h', x: 'Cuida tu identidad digital' },
        { t: 'lista', items: ['Busca tu nombre en internet cada cierto tiempo y mira qué aparece.', 'Revisa la privacidad de tus redes: separa lo personal de lo profesional.', 'Crea un perfil profesional coherente con tu currículum.', 'Piensa antes de publicar: ¿me importaría que lo viera quien me va a contratar?', 'Si aparecen datos tuyos que no quieres, puedes pedir su supresión a quien los publica y a los buscadores.', 'Protege tus cuentas con contraseñas seguras y doble factor.'] },
        { t: 'act', id: 'huella', h: '¿Te suma o te resta?', ce: ['e'], modo: 'Individual · 20 min',
          campos: [
            { k: 'clas_id', t: 'clas', cats: ['Suma', 'Resta', 'Inaceptable'], items: [
              { x: 'Un perfil profesional con tu título, tus prácticas y un curso de protección radiológica.', ok: 0, fb: 'Muestra tus competencias.' },
              { x: 'Un comentario público criticando con insultos a tu última empresa.', ok: 1, fb: 'Da una imagen poco profesional.' },
              { x: 'Una foto de una radiografía «curiosa» de un paciente en tus historias.', ok: 2, fb: 'Vulnera la confidencialidad del paciente.' },
              { x: 'Participar en un foro profesional respondiendo dudas con fuentes.', ok: 0, fb: 'Reputación de persona que sabe y ayuda.' },
              { x: 'Fotos de fiesta en un perfil público con tu nombre completo.', ok: 1, fb: 'Revisa la privacidad: separa lo personal de lo profesional.' },
              { x: 'Compartir un artículo de una sociedad científica con un comentario propio.', ok: 0, fb: 'Muestra interés por tu sector.' }
            ] },
            { k: 'busqueda', t: 'area', l: 'Busca tu nombre en internet (sin copiar aquí ningún enlace). ¿Qué aparece? ¿Qué impresión daría a quien te va a contratar? ¿Qué vas a cambiar?', rows: 5, min: 50 }
          ] }
      ]
    },
    /* ---------------- PASO 5 ---------------- */
    {
      id: 'autonomo', t: 'Herramientas de aprendizaje autónomo', d: 'Técnicas que funcionan y una semana para aplicarlas.', ce: ['h'], tiempo: '1 sesión y una semana de práctica',
      bloques: [
        { t: 'p', x: 'Aprender de forma autónoma es decidir qué aprender, planificarlo, hacerlo con técnicas eficaces y comprobar si funciona. Estas herramientas te servirán en el ciclo y en tu vida profesional:' },
        { t: 'claves', items: [
          { ic: 'cal', b: 'Planificación', p: 'Un calendario con bloques cortos y concretos: «repasar las proyecciones de rodilla, 25 minutos».' },
          { ic: 'refresh', b: 'Recuperación activa', p: 'Intentar recordar sin mirar (preguntas, tarjetas) fija más que releer.' },
          { ic: 'clock', b: 'Repaso espaciado', p: 'Repasar al día siguiente, a los tres días y a la semana.' },
          { ic: 'layers', b: 'Organizar la información', p: 'Esquemas, mapas y tablas comparativas.' },
          { ic: 'bulb', b: 'Metacognición', p: 'Antes: ¿qué sé ya? Durante: ¿lo entiendo? Después: ¿qué me ha funcionado?' },
          { ic: 'pencil', b: 'Diario de aprendizaje', p: 'Unas líneas al día sobre qué aprendiste y cómo.' }
        ] },
        { t: 'p', x: 'Tienes más técnicas, con juegos y retos, en la pestaña <a href="../../../index.html#/tecnicas">Técnicas de estudio</a> del campus.' },
        { t: 'act', id: 'semana', h: 'Una semana de aprendizaje autónomo', ce: ['h'], modo: 'Individual · 10 min al día durante una semana',
          x: '<p>Elige algo que quieras aprender para tu profesión (un tema del ciclo, un término en inglés cada día, el funcionamiento de un equipo…). Aplica al menos dos técnicas y anota cada día.</p>',
          campos: [
            { k: 'meta_sem', t: 'texto', l: 'Qué quiero aprender esta semana' },
            { k: 'diario', t: 'filas', l: 'Mi diario de aprendizaje', item: 'Día', min: 5, max: 7,
              cols: [
                { k: 'que', l: 'Qué he aprendido', ph: 'En una frase' },
                { k: 'tec', l: 'Técnica', t: 'sel', ops: ['Planificación', 'Recuperación activa', 'Repaso espaciado', 'Esquema o mapa', 'Metacognición', 'Otra'] },
                { k: 'fun', l: '¿Ha funcionado?', t: 'sel', ops: ['Mucho', 'Algo', 'Poco'] }
              ] },
            { k: 'balance', t: 'area', l: 'Balance: ¿qué técnica te ha funcionado mejor y cómo la usarás en tu desarrollo profesional?', rows: 4, min: 50 }
          ] }
      ]
    },
    /* ---------------- PASO 6 ---------------- */
    {
      id: 'pdi', t: 'Tu plan de desarrollo individual', d: 'Para qué sirve, qué debe tener y cómo mejorarlo.', ce: ['g'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'El <b>plan de desarrollo individual</b> (PDI) es tu hoja de ruta de aprendizaje: qué competencias vas a desarrollar, cómo, con qué recursos, cuándo y cómo lo comprobarás. Es una herramienta de empleabilidad porque convierte la intención de «formarme» en acciones que se ven en tu currículum.' },
        { t: 'tabla', cab: ['Parte del PDI', 'Pregunta que responde'], filas: [
          ['Diagnóstico', '¿Dónde estoy? (tu DAFO, tu mapa de competencias, las ofertas de tu sector)'],
          ['Objetivo profesional', '¿A dónde quiero llegar? (en formato SMART)'],
          ['Competencias a desarrollar', '¿Qué hard skills y soft skills necesito?'],
          ['Acciones de aprendizaje', '¿Qué haré, con qué parte de mi entorno de aprendizaje?'],
          ['Plazos e indicadores', '¿Cuándo y cómo sabré que lo he logrado?'],
          ['Revisión', '¿Cuándo lo revisaré y ajustaré?']
        ] },
        { t: 'nota', tipo: 'info', b: 'Tu PDI.', x: 'Lo elaboras en el paso 4 del <b>Taller: tu entorno personal de aprendizaje</b>. Aquí aprendes a revisarlo y lo mejoras.' },
        { t: 'act', id: 'revisa', h: 'Revisa el PDI de Leo', ce: ['g'], modo: 'Individual · 20 min',
          x: '<p>Leo ha escrito su PDI: «Objetivo: ser buen técnico. Competencias: muchas. Acciones: estudiar más y hacer cursos. Plazo: cuando pueda.»</p>',
          campos: [
            { k: 'test_pdi', t: 'test', items: [
              { q: '¿Qué falla en el objetivo de Leo?', ops: ['Nada', 'No es SMART: no es específico ni medible ni tiene plazo', 'Es demasiado concreto', 'Es irrelevante'], ok: 1, fb: 'Por ejemplo: «Trabajar en un servicio de TAC del SAS en dos años».' },
              { q: '¿Qué le falta a sus acciones?', ops: ['Nada', 'Concretar qué, con qué recurso, cuándo y cómo comprobarlo', 'Que sean más', 'Que sean secretas'], ok: 1, fb: 'Una acción debe poder cumplirse y comprobarse.' },
              { q: '¿Qué parte del PDI no aparece?', ops: ['El objetivo', 'El diagnóstico y la revisión', 'Las acciones', 'Las competencias'], ok: 1, fb: 'Sin diagnóstico no sabe de dónde parte; sin revisión, no ajusta.' }
            ] },
            { k: 'pdi_chk', t: 'chk', l: 'Revisa tu propio PDI del taller: ¿qué cumple?', ops: ['Parte de un diagnóstico', 'El objetivo es SMART', 'Incluye hard skills y soft skills', 'Cada acción dice con qué recurso', 'Cada acción tiene plazo', 'Cada acción tiene un indicador', 'Tiene fechas de revisión', 'Es coherente con mi identidad digital'] },
            { k: 'pdi_mejora', t: 'area', l: 'Reescribe aquí las dos partes de tu PDI que más necesitan mejorar.', rows: 5, min: 60 },
            { k: 'pdi_valor', t: 'area', l: '¿Por qué un PDI mejora tu empleabilidad? Explícalo con un ejemplo tuyo.', rows: 3, min: 30 }
          ] }
      ]
    },
    /* ---------------- PASO 7 ---------------- */
    {
      id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas y tu autoevaluación.', ce: ['a', 'b', 'c', 'e', 'g', 'h'], tiempo: '20 min',
      bloques: [
        { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['a', 'b', 'c', 'e', 'g', 'h'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: 'El aprendizaje permanente es…', ops: ['Estudiar solo mientras estás en el ciclo', 'Seguir formándote durante toda tu vida laboral', 'Repetir curso', 'Un título universitario'], ok: 1, fb: 'Es una actitud y una práctica continua.' },
              { q: 'La empleabilidad es sobre todo…', ops: ['Tener un título', 'La capacidad de conseguir, mantener y mejorar un empleo adaptándote a los cambios', 'Tener contactos', 'Cobrar más'], ok: 1, fb: 'Adaptación al entorno laboral.' },
              { q: 'Una fuente fiable sobre protección radiológica es…', ops: ['Un vídeo anónimo', 'El Consejo de Seguridad Nuclear', 'Un anuncio de un curso', 'Un comentario en una red'], ok: 1, fb: 'Organismo oficial y competente.' },
              { q: 'Para valorar una fuente miras…', ops: ['Solo el diseño', 'Autoría, actualidad, rigor e intención', 'El número de «me gusta»', 'Si es gratis'], ok: 1, fb: 'Cuatro criterios.' },
              { q: 'Tu huella digital…', ops: ['Desaparece al borrar una publicación', 'Es el rastro que dejas en internet y puede permanecer', 'Solo existe si tienes redes', 'No influye en el empleo'], ok: 1, fb: 'Puede quedar copiada o indexada.' },
              { q: 'Publicar una imagen médica de un paciente sin su nombre…', ops: ['Está permitido', 'Vulnera su confidencialidad y puede sancionarse', 'Es buena publicidad', 'Depende de las redes'], ok: 1, fb: 'Nunca se publica nada de un paciente.' },
              { q: 'La recuperación activa consiste en…', ops: ['Releer muchas veces', 'Intentar recordar sin mirar', 'Subrayar todo', 'Estudiar la noche antes'], ok: 1, fb: 'Es una de las técnicas más eficaces.' },
              { q: 'La metacognición es…', ops: ['Memorizar', 'Pensar sobre tu propio aprendizaje para mejorarlo', 'Estudiar en grupo', 'Un programa informático'], ok: 1, fb: 'Antes, durante y después.' },
              { q: 'Un PDI debe incluir…', ops: ['Solo el objetivo', 'Diagnóstico, objetivo, competencias, acciones, plazos, indicadores y revisión', 'Solo cursos', 'Solo tus notas'], ok: 1, fb: 'Todas sus partes.' },
              { q: 'Un PDI mejora tu empleabilidad porque…', ops: ['Lo pide la empresa', 'Convierte la intención de formarte en acciones concretas y comprobables', 'Sustituye al currículum', 'No la mejora'], ok: 1, fb: 'Y esas acciones se ven en tu currículum.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['a', 'b', 'c', 'e', 'g', 'h'], modo: 'Individual · 5 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
              { c: 'Aprendizaje permanente y empleabilidad (CE a y b)', d: ['Conozco los conceptos', 'Los explico', 'Los aplico a mi sector con ejemplos', 'Además, asumo compromisos concretos'] },
              { c: 'Fuentes y herramientas (CE c)', d: ['Nombro alguna', 'Distingo fuentes fiables', 'Elijo fuentes, herramientas y conexiones justificadas', 'Además, las integro en mi entorno de aprendizaje'] },
              { c: 'Identidad digital (CE e)', d: ['Conozco el concepto', 'Explico su impacto en el empleo', 'Reviso la mía y propongo cambios', 'Además, construyo una identidad profesional coherente'] },
              { c: 'Aprendizaje autónomo y PDI (CE g y h)', d: ['Conozco alguna técnica', 'Aplico técnicas con ayuda', 'Aplico técnicas una semana y mejoro mi PDI', 'Además, evalúo qué me funciona y ajusto mi plan'] }
            ] }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.boe.es/eli/es/rd/2014/09/12/770', x: 'Real Decreto 770/2014: título de Técnico Superior en Imagen para el Diagnóstico y Medicina Nuclear (BOE)', d: 'prospectiva del sector' },
    { u: 'https://www.todofp.es/', x: 'TodoFP (Ministerio de Educación, Formación Profesional y Deportes)', d: 'formación profesional y acreditación de competencias' },
    { u: 'https://europass.europa.eu/es', x: 'Europass (Comisión Europea)', d: 'aprendizaje permanente y competencias' },
    { u: 'https://www.aepd.es/', x: 'Agencia Española de Protección de Datos', d: 'privacidad e identidad digital' },
    { u: 'https://www.csn.es/', x: 'Consejo de Seguridad Nuclear (CSN)', d: 'fuente oficial del sector' }
  ],
  docente: '<p>Tema interactivo para los CE a, b, c, e (de la fase de formación en empresa) y g, h del RA 5 (UD 9). Sigue los contenidos de la programación: aprendizaje permanente, empleabilidad, entorno personal de aprendizaje, competencia digital, identidad digital y plan de desarrollo individual.</p><p>No repite el «Taller: tu entorno personal de aprendizaje» (CE d, f, i): este tema aporta la teoría y remite al taller para configurar el entorno y elaborar el PDI, que aquí se revisa y mejora. El paso 5 pide una semana de práctica; conviene fijar el día de entrega.</p><p>Evidencias: CE a, paso 1; CE b, paso 2; CE c, paso 3; CE e, paso 4; CE h, paso 5; CE g, paso 6 (junto con el paso 4 del taller).</p>'
};
