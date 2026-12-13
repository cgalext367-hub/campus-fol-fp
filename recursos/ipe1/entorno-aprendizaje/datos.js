/* Taller: tu entorno personal de aprendizaje · IPE I · UD 9 «Empleabilidad y entorno personal de aprendizaje»
   RA 5, CE d, f, i. Contenidos y actividades alineados con la programación didáctica de IPE I (1.º Imagen para el Diagnóstico y Medicina Nuclear).
   Los CE d y f están dualizados (FFEOE): este taller sirve también como actividad sustitutoria. */
window.CDATOS = {
  id: 'entorno-aprendizaje',
  modulo: { k: 'ipe1', nombre: 'IPE I', largo: 'Itinerario personal para la empleabilidad I', color: '#1F5BC4', dark: '#17479B', t: '#E6EEFB', t2: '#D3E1F8' },
  ud: { n: 9, t: 'Empleabilidad y entorno personal de aprendizaje', tab: 'practica' },
  titulo: 'Taller: tu entorno personal de aprendizaje',
  tipo: 'Taller interactivo',
  icono: 'layers',
  lema: 'Monta con herramientas reales tu propio sistema para aprender por tu cuenta, justifica por qué te hace más empleable y conviértelo en el motor de tu plan de desarrollo individual.',
  hilo: { t: 'Tu entorno de aprendizaje entrena hard skills y soft skills', x: 'Con tu entorno personal de aprendizaje aprendes las <b>hard skills</b> que pide tu profesión —protocolos, técnicas, programas— y entrenas <b>soft skills</b> como aprender por tu cuenta, organizarte, pensar con espíritu crítico y colaborar con otras personas. Tu plan de desarrollo individual incluirá las dos.' },
  ra: { n: 5, x: 'Aplica las estrategias para el aprendizaje autónomo reconociendo su valor profesionalizador, diseñando y optimizando su propio entorno de aprendizaje haciendo uso de las tecnologías digitales como herramientas de aprendizaje autónomo, siendo coherente con su identidad digital y sus propios objetivos profesionales planteados en su plan de desarrollo individual.' },
  ce: [
    { l: 'd', x: 'Se ha puesto en práctica la competencia digital para configurar un entorno personal de aprendizaje para la empleabilidad.', ffeoe: true },
    { l: 'f', x: 'Se ha justificado el diseño de su entorno de aprendizaje basado en cómo este mejora la empleabilidad.', ffeoe: true },
    { l: 'i', x: 'Se ha diseñado el entorno de aprendizaje que permite alcanzar el plan de desarrollo individual.' }
  ],
  notaCe: 'Los CE d y f son criterios dualizados: se desarrollan en la fase de formación en empresa. Este taller los trabaja también en el centro y sirve como actividad sustitutoria para quien, por cualquier circunstancia, no haya podido incorporarse a la empresa.',
  entrega: {
    t: 'Tu PDF y tus capturas',
    x: 'Descarga «Mi cuaderno» en PDF: incluye el mapa de tu entorno, la justificación y tu plan de desarrollo individual. Súbelo a Classroom junto con un documento con las capturas de pantalla de las herramientas que has configurado.'
  },
  privacidad: 'No hagas capturas en las que se vean contraseñas, correos privados ni datos de otras personas.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'que-es', t: 'Qué es un entorno personal de aprendizaje', d: 'Sus partes, la competencia digital y tu punto de partida.', ce: ['d'], tiempo: '1 sesión',
      intro: 'En tu profesión los equipos, las técnicas y los protocolos cambian. Quien sabe aprender por su cuenta se adapta mejor y es más empleable. Tu entorno personal de aprendizaje es la herramienta para conseguirlo.',
      bloques: [
        { t: 'p', x: 'Un <b>entorno personal de aprendizaje</b> (en inglés, PLE) es el conjunto de <b>fuentes, herramientas, personas y hábitos</b> que usas para aprender de forma autónoma. No es una aplicación concreta: es tu propio sistema, y cada persona lo diseña a su medida.' },
        { t: 'claves', items: [
          { ic: 'search', b: '1. Buscar e informarme', p: 'Dónde encuentro información fiable de mi sector: webs oficiales, boletines, revistas, alertas de noticias, canales de vídeo de calidad.' },
          { ic: 'list', b: '2. Organizar y guardar', p: 'Cómo guardo y clasifico lo que encuentro: marcadores por carpetas, notas, una carpeta en la nube, un calendario.' },
          { ic: 'pencil', b: '3. Crear y reflexionar', p: 'Dónde convierto lo que aprendo en algo mío: apuntes, esquemas, un portfolio, un diario de aprendizaje.' },
          { ic: 'link', b: '4. Compartir y conectar', p: 'Dónde comparto y pregunto: un perfil profesional, una comunidad del sector, foros, grupos de clase.' },
          { ic: 'users', b: '5. Mi red de personas', p: 'De quién aprendo: profesorado, tutores de prácticas, compañeros, profesionales que sigo. Es tu red personal de aprendizaje.' },
          { ic: 'shield', b: 'Seguridad e identidad digital', p: 'Todo tu entorno debe ser seguro (contraseñas, doble factor, privacidad) y coherente con la imagen profesional que quieres dar.' }
        ] },
        { t: 'h', x: 'La competencia digital: cinco áreas' },
        { t: 'p', x: 'El marco europeo de competencia digital para la ciudadanía (DigComp) la organiza en cinco áreas. Configurar tu entorno pone en práctica todas.' },
        { t: 'tabla', cab: ['Área', 'Qué significa en tu entorno de aprendizaje'], filas: [
          ['Búsqueda y gestión de información', 'Encontrar fuentes fiables, filtrarlas y guardarlas ordenadas.'],
          ['Comunicación y colaboración', 'Participar en comunidades, compartir y cuidar tu identidad digital.'],
          ['Creación de contenidos', 'Hacer tus propios apuntes, esquemas o presentaciones, respetando la autoría.'],
          ['Seguridad', 'Proteger tus cuentas, tus dispositivos y tus datos personales.'],
          ['Resolución de problemas', 'Elegir la herramienta adecuada y seguir aprendiendo cuando algo cambia.']
        ] },
        { t: 'act', id: 'partes', h: '¿A qué parte del entorno pertenece?', ce: ['d'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas1', t: 'clas', cats: ['Buscar e informarme', 'Organizar y guardar', 'Crear y reflexionar', 'Compartir y conectar', 'Mi red de personas'], items: [
              { x: 'Una alerta de noticias con las palabras «resonancia magnética» y «técnico superior».', ok: 0, fb: 'Te trae información nueva sin tener que buscarla cada día.' },
              { x: 'Una carpeta en la nube con subcarpetas por módulo y por tema.', ok: 1, fb: 'Sirve para guardar y encontrar después lo que ya tienes.' },
              { x: 'Un diario de aprendizaje donde escribes qué has aprendido cada semana.', ok: 2, fb: 'Conviertes la información en conocimiento propio.' },
              { x: 'Un perfil profesional en una red de empleo, con tus proyectos de clase.', ok: 3, fb: 'Te conecta con el sector y muestra lo que sabes.' },
              { x: 'Tu tutor o tutora de prácticas, a quien consultas dudas técnicas.', ok: 4, fb: 'Las personas son una parte esencial de tu entorno.' },
              { x: 'La web oficial del organismo regulador de la protección radiológica.', ok: 0, fb: 'Es una fuente oficial y fiable de tu sector.' },
              { x: 'Un gestor de marcadores con etiquetas.', ok: 1, fb: 'Organiza los enlaces para encontrarlos rápido.' }
            ] }
          ] },
        { t: 'act', id: 'diagnostico', h: 'Mi punto de partida en competencia digital', ce: ['d'], modo: 'Individual · 20 min',
          x: '<p>Valora tu nivel en cada área. Si quieres un diagnóstico más completo, haz el test gratuito de Europass y anota tu resultado.</p>',
          campos: [
            { k: 'nivel', t: 'escala', l: '¿Cómo te ves en cada área?', niv: ['Básico', 'Intermedio', 'Avanzado'], items: ['Búsqueda y gestión de información', 'Comunicación y colaboración', 'Creación de contenidos', 'Seguridad', 'Resolución de problemas'] },
            { k: 'europass', t: 'area', l: 'Resultado del test de Europass, si lo has hecho', rows: 2, opc: true },
            { k: 'brecha', t: 'area', l: '¿En qué área necesitas mejorar más para aprender por tu cuenta? ¿Por qué?', min: 30, rows: 3 }
          ] },
        { t: 'links', b: 'Para saber más', items: [
          { u: 'https://europa.eu/europass/digitalskills/screen/home', x: 'Europass: test de competencias digitales', d: 'Autoevaluación gratuita basada en DigComp.' },
          { u: 'https://joint-research-centre.ec.europa.eu/scientific-activities/key-competences-lifelong-learning/digital-competence-framework-digcomp_en', x: 'DigComp: marco europeo de competencia digital', d: 'Página oficial del Centro Común de Investigación de la Comisión Europea (en inglés).' }
        ] }
      ]
    },

    /* ---------------- PASO 2 ---------------- */
    {
      id: 'configura', t: 'Configura tu entorno', d: 'Monta tu entorno con herramientas reales y protégelo.', ce: ['d'], tiempo: '1 o 2 sesiones',
      intro: 'Ahora toca pasar a la práctica: vas a montar tu entorno con herramientas reales, configuradas de verdad, y a guardar capturas como prueba.',
      bloques: [
        { t: 'ej', s: 'Ejemplo: el entorno de Lucía (personaje ficticio)', x:
          '<div class="mapa"><div class="centro"><b>Mi entorno personal de aprendizaje</b>Objetivo: especializarme en resonancia magnética</div>' +
          '<div class="zona"><b>Buscar e informarme</b><ul><li>Web del Consejo de Seguridad Nuclear</li><li>Alerta de noticias sobre resonancia</li><li>Canal de vídeo de una sociedad científica</li></ul></div>' +
          '<div class="zona"><b>Organizar y guardar</b><ul><li>Carpeta en la nube por módulos</li><li>Marcadores con etiquetas</li></ul></div>' +
          '<div class="zona"><b>Crear y reflexionar</b><ul><li>Esquemas de cada técnica</li><li>Diario de aprendizaje semanal</li></ul></div>' +
          '<div class="zona"><b>Compartir y conectar</b><ul><li>Perfil profesional con sus proyectos</li><li>Grupo de estudio de clase</li></ul></div>' +
          '<div class="zona" style="grid-column:1/-1"><b>Mi red de personas</b><ul><li>Su tutora de prácticas · dos técnicos que conoció en una jornada · el profesorado del ciclo</li></ul></div></div>' },
        { t: 'h', x: 'Qué tienes que configurar' },
        { t: 'lista', ord: true, items: [
          '<b>Fuentes del sector:</b> al menos tres fuentes fiables y actualizadas (organismos oficiales, sociedades científicas, revistas o boletines). Suscríbete o crea una alerta.',
          '<b>Un sistema para organizar:</b> un gestor de marcadores o una carpeta en la nube con una estructura clara de carpetas o etiquetas.',
          '<b>Un espacio para crear:</b> un documento, cuaderno digital o portfolio donde guardes tus apuntes y reflexiones.',
          '<b>Un perfil o espacio profesional:</b> puede ser un perfil en una red profesional o tu currículum Europass. Revisa que sea coherente con la imagen que quieres dar.',
          '<b>Una comunidad o red:</b> un grupo, foro o comunidad del sector, y las personas de las que aprendes.'
        ] },
        { t: 'nota', tipo: 'info', b: 'Capturas de pantalla.', x: 'Haz una captura de cada herramienta ya configurada (tus carpetas, tu alerta, tu perfil…) y pégalas en un documento. Ese documento se entrega con el PDF del taller. Antes de capturar, tapa contraseñas, correos privados y datos de otras personas.' },
        { t: 'act', id: 'herramientas', h: 'Mi entorno, pieza a pieza', ce: ['d'], modo: 'Individual · 40 min',
          x: '<p>Anota cada herramienta, fuente o persona de tu entorno. Necesitas al menos seis y que estén representadas las cinco partes. El mapa de abajo se dibuja solo.</p>',
          campos: [
            { k: 'objetivo', t: 'texto', l: 'Mi objetivo profesional (para qué quiero aprender)', ph: 'Ej.: trabajar en una unidad de medicina nuclear' },
            { k: 'piezas', t: 'filas', l: 'Las piezas de mi entorno', item: 'Pieza', min: 6, max: 12, cols: [
              { k: 'zona', l: 'Parte del entorno', t: 'sel', ops: ['Buscar e informarme', 'Organizar y guardar', 'Crear y reflexionar', 'Compartir y conectar', 'Mi red de personas'] },
              { k: 'nombre', l: 'Herramienta, fuente o persona', ph: 'Ej.: Web del Consejo de Seguridad Nuclear' },
              { k: 'uso', l: 'Para qué la uso', t: 'area', ph: 'Ej.: consultar la normativa y las guías de protección radiológica', ancho: true },
              { k: 'captura', l: '¿Hecha la captura?', t: 'sel', ops: ['Sí', 'No hace falta (es una persona)', 'Todavía no'] }
            ] }
          ] },
        { t: 'vista', v: 'ple', doc: true },
        { t: 'act', id: 'seguridad', h: 'Seguridad, privacidad e identidad digital', ce: ['d'], modo: 'Individual · 15 min',
          x: '<p>Un entorno que te expone o que se puede robar no te hace más empleable. Marca lo que ya has hecho de verdad.</p>',
          campos: [
            { k: 'seg', t: 'chk', l: 'Lo que ya he hecho', ops: ['Uso contraseñas largas y distintas en cada servicio, o un gestor de contraseñas', 'He activado la verificación en dos pasos en mis cuentas principales', 'He revisado la privacidad de mis redes sociales personales', 'He buscado mi nombre en un buscador para ver mi huella digital', 'Mi perfil profesional usa una foto, un nombre y un correo adecuados', 'No publico datos de pacientes ni imágenes del centro de prácticas', 'Mantengo actualizados el sistema y las aplicaciones de mis dispositivos'] },
            { k: 'huella', t: 'area', l: '¿Qué has encontrado al buscar tu nombre? ¿Qué vas a mejorar de tu identidad digital?', min: 30, rows: 3 }
          ] },
        { t: 'links', b: 'Fuentes oficiales sobre seguridad y privacidad', items: [
          { u: 'https://www.incibe.es/ciudadania', x: 'INCIBE: ciberseguridad para la ciudadanía', d: 'Guías y consejos para proteger cuentas y dispositivos.' },
          { u: 'https://www.incibe.es/ciudadania/tematicas/configuraciones-dispositivos', x: 'INCIBE: configura tus dispositivos de forma segura' },
          { u: 'https://www.aepd.es/guias-y-herramientas/guias', x: 'Agencia Española de Protección de Datos: guías', d: 'Privacidad y protección de datos personales.' }
        ] }
      ]
    },

    /* ---------------- PASO 3 ---------------- */
    {
      id: 'justifica', t: 'Justifica tu diseño', d: 'Fiabilidad, actualidad y utilidad: por qué tu entorno te hace más empleable.', ce: ['f'], tiempo: '1 sesión',
      intro: 'No vale cualquier fuente ni cualquier herramienta. Tienes que poder explicar por qué has elegido cada pieza y cómo mejora tu empleabilidad.',
      bloques: [
        { t: 'claves', items: [
          { ic: 'shield', b: 'Fiabilidad', p: '¿Quién lo publica? ¿Es un organismo oficial, una sociedad científica, una revista con revisión, o una persona anónima? ¿Cita sus fuentes?' },
          { ic: 'clock', b: 'Actualidad', p: '¿Tiene fecha? ¿Se actualiza? En sanidad, una técnica o una norma puede cambiar en pocos años.' },
          { ic: 'target', b: 'Utilidad', p: '¿Me sirve para mi objetivo profesional? ¿Me acerca a las competencias que piden las ofertas de empleo?' },
          { ic: 'trend', b: 'Empleabilidad', p: 'Tu entorno mejora tu empleabilidad si te ayuda a actualizarte, a demostrar lo que sabes y a conectar con el sector.' }
        ] },
        { t: 'act', id: 'fiable', h: '¿Te fiarías?', ce: ['f'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas2', t: 'clas', cats: ['Fiable y útil', 'Útil, pero contrástalo', 'Poco fiable'], items: [
              { x: 'La guía de un organismo oficial sobre protección radiológica, revisada recientemente.', ok: 0, fb: 'Fuente oficial, identificada y actualizada.' },
              { x: 'Un vídeo viral sin autor que explica un «truco» para repetir menos radiografías.', ok: 2, fb: 'Sin autoría ni fuentes; en sanidad puede ser peligroso.' },
              { x: 'El blog personal de un técnico con experiencia que explica cómo prepara a los pacientes.', ok: 1, fb: 'Puede ser útil por su experiencia, pero compáralo con protocolos oficiales.' },
              { x: 'Un artículo de una revista científica de radiología.', ok: 0, fb: 'Publicación especializada con revisión.' },
              { x: 'La respuesta de un chat de inteligencia artificial sin fuentes citadas.', ok: 1, fb: 'Puede orientarte, pero comprueba siempre los datos en una fuente fiable.' },
              { x: 'Un foro donde alguien asegura que «ya no hace falta» un requisito de una oferta pública.', ok: 2, fb: 'Los requisitos de una convocatoria se comprueban en la convocatoria oficial.' }
            ] }
          ] },
        { t: 'act', id: 'evalua', h: 'Evalúa tres piezas de tu entorno', ce: ['f'], modo: 'Individual · 15 min',
          campos: [
            { k: 'eval', t: 'filas', l: 'Mis piezas evaluadas', item: 'Pieza', min: 3, max: 5, cols: [
              { k: 'pieza', l: 'Pieza (fuente o herramienta)' },
              { k: 'fia', l: 'Fiabilidad', t: 'sel', ops: ['Alta', 'Media', 'Baja'] },
              { k: 'act', l: 'Actualidad', t: 'sel', ops: ['Alta', 'Media', 'Baja'] },
              { k: 'uti', l: 'Utilidad para mi objetivo', t: 'sel', ops: ['Alta', 'Media', 'Baja'] },
              { k: 'por', l: 'Por qué la mantengo, la cambio o la quito', t: 'area', ancho: true }
            ] }
          ] },
        { t: 'act', id: 'justificacion', h: 'Mi justificación (una página)', ce: ['f'], modo: 'Individual · 30 min',
          x: '<p>Escribe un texto de unas 250 palabras que responda, en este orden, a cuatro preguntas:</p><ol><li>¿Cuál es tu objetivo profesional?</li><li>¿Por qué has elegido las piezas de cada parte del entorno?</li><li>¿Cómo mejora tu entorno tu empleabilidad? Da al menos dos ejemplos concretos.</li><li>¿Qué has dejado fuera y por qué?</li></ol>',
          campos: [
            { k: 'just', t: 'area', l: 'Justificación de mi entorno personal de aprendizaje', min: 200, rows: 12 }
          ] }
      ]
    },

    /* ---------------- PASO 4 ---------------- */
    {
      id: 'pdi', t: 'Mi plan de desarrollo individual', d: 'Qué aprender, con qué parte de tu entorno, cuándo y cómo comprobarlo.', ce: ['i'], tiempo: '1 sesión',
      intro: 'Tu entorno de aprendizaje tiene sentido si te lleva a algún sitio. El plan de desarrollo individual (PDI) marca ese destino y tu entorno es el vehículo.',
      bloques: [
        { t: 'p', x: 'Un <b>plan de desarrollo individual</b> recoge tu objetivo profesional, las hard skills y soft skills que necesitas desarrollar, las acciones para conseguirlo y cuándo vas a revisar tu avance. Debe ser <b>realista</b> y <b>revisable</b>: lo ajustarás a medida que aprendas.' },
        { t: 'ej', s: 'Ejemplo: una acción bien planteada', x: '<p><b>Qué aprendo:</b> los protocolos de preparación del paciente en medicina nuclear.<br><b>Con qué parte de mi entorno:</b> guías de la web oficial (buscar), mi carpeta de protocolos (organizar), un esquema propio (crear) y las dudas que le planteo a mi tutora (red).<br><b>Cuándo:</b> durante las cuatro semanas anteriores a la formación en empresa.<br><b>Cómo lo compruebo:</b> explico el protocolo a un compañero sin mirar los apuntes y lo comparo con la guía.</p>' },
        { t: 'act', id: 'plan', h: 'Mi PDI conectado con mi entorno', ce: ['i'], modo: 'Individual · 35 min',
          campos: [
            { k: 'pdi_obj', t: 'area', l: 'Mi objetivo profesional SMART', help: 'Específico, medible, alcanzable, relevante y con plazo.', rows: 2 },
            { k: 'pdi_hard', t: 'area', l: 'Hard skills que necesito desarrollar', help: 'Las habilidades técnicas: técnicas, protocolos, programas, idiomas… Mira las ofertas de empleo de tu sector y tu autodiagnóstico digital del paso 1.', rows: 2 },
            { k: 'pdi_soft', t: 'area', l: 'Soft skills que necesito desarrollar', help: 'Las habilidades personales y sociales: comunicación, trabajo en equipo, inteligencia emocional, pensamiento crítico, resolución de problemas, creatividad…', rows: 2 },
            { k: 'pdi_acc', t: 'filas', l: 'Acciones de aprendizaje', item: 'Acción', min: 3, max: 6, cols: [
              { k: 'que', l: 'Qué aprendo', ph: 'Ej.: Protección radiológica operacional' },
              { k: 'sk', l: 'Qué trabaja', t: 'sel', ops: ['Una hard skill', 'Una soft skill', 'Las dos'] },
              { k: 'con', l: 'Con qué parte de mi entorno', ph: 'Fuente, herramienta o persona' },
              { k: 'cuando', l: 'Cuándo', ph: 'Ej.: Antes de empezar la formación en empresa' },
              { k: 'compruebo', l: 'Cómo compruebo que lo he aprendido', t: 'area', ancho: true }
            ] },
            { k: 'pdi_rev', t: 'filas', l: 'Calendario de revisión', help: 'Cuándo vas a revisar tu plan y tu entorno, y qué mirarás en cada revisión.', item: 'Revisión', min: 3, max: 6, cols: [
              { k: 'cuando', l: 'Momento de revisión', ph: 'Ej.: Al terminar cada evaluación' },
              { k: 'que', l: 'Qué reviso', ph: 'Ej.: Si las fuentes siguen al día y qué acciones he cumplido', ancho: true }
            ] },
            { k: 'pdi_ajuste', t: 'area', l: '¿Qué cambiarías de tu entorno para que sirva mejor a tu plan?', min: 40, rows: 3 }
          ] }
      ]
    },

    /* ---------------- PASO 5 ---------------- */
    {
      id: 'cierre', t: 'Comprueba y autoevalúa', d: 'Preguntas de repaso y rúbrica del taller.', ce: ['d', 'f', 'i'], tiempo: '20 min',
      intro: 'Repasa las ideas clave y valora tu trabajo antes de descargar el PDF.',
      bloques: [
        { t: 'act', id: 'test', h: 'Comprueba lo que sabes', ce: ['d', 'f', 'i'], modo: 'Individual · 10 min',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: 'Un entorno personal de aprendizaje es…', ops: ['Una aplicación concreta que instala el centro', 'El conjunto de fuentes, herramientas, personas y hábitos que usas para aprender por tu cuenta', 'La plataforma de clase donde se entregan las tareas', 'Una lista de páginas web favoritas'], ok: 1, fb: 'Es tu propio sistema y lo diseñas a tu medida.' },
              { q: '¿Qué parte del entorno cubre un gestor de marcadores con etiquetas?', ops: ['Buscar e informarme', 'Organizar y guardar', 'Compartir y conectar', 'Mi red de personas'], ok: 1, fb: 'Sirve para guardar y encontrar lo que ya has localizado.' },
              { q: 'Para valorar una fuente de tu sector, lo primero es comprobar…', ops: ['Cuántas visitas tiene', 'Si el diseño es moderno', 'Quién la publica, si tiene fecha y si cita sus fuentes', 'Si aparece la primera en el buscador'], ok: 2, fb: 'Fiabilidad y actualidad: autoría, fecha y fuentes.' },
              { q: 'Activar la verificación en dos pasos pertenece al área de…', ops: ['Creación de contenidos', 'Seguridad', 'Comunicación y colaboración', 'Resolución de problemas'], ok: 1, fb: 'Protege tus cuentas aunque alguien conozca tu contraseña.' },
              { q: 'Tu entorno de aprendizaje mejora tu empleabilidad cuando…', ops: ['Tiene muchas aplicaciones', 'Te ayuda a actualizarte, a demostrar lo que sabes y a conectar con el sector', 'Es igual que el de tus compañeros', 'Solo lo usas antes de los exámenes'], ok: 1, fb: 'Lo importante es para qué te sirve, no cuántas herramientas tiene.' },
              { q: 'En un plan de desarrollo individual, el calendario de revisión sirve para…', ops: ['Fijar las fechas de los exámenes', 'Comprobar tu avance y ajustar el plan y el entorno', 'Repartir tareas al equipo', 'Justificar las faltas de asistencia'], ok: 1, fb: 'Un buen plan es revisable: se ajusta a medida que aprendes.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['d', 'f', 'i'], modo: 'Individual · 10 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del taller', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], cierre: 'Añade a tu plan una acción para mejorar el criterio con menos puntuación.', crit: [
              { c: 'Configuración del entorno con competencia digital (CE d)', d: ['Nombro herramientas, pero no las he configurado', 'He configurado algunas piezas y faltan partes del entorno', 'He configurado al menos seis piezas de las cinco partes, con capturas y medidas de seguridad', 'Además, mi entorno es coherente con mi identidad digital profesional'] },
              { c: 'Justificación del diseño (CE f)', d: ['No explico por qué elegí las piezas', 'Explico algunas piezas sin relacionarlas con la empleabilidad', 'Justifico las piezas con fiabilidad, actualidad y utilidad, y explico cómo mejoran mi empleabilidad', 'Además, aporto ejemplos concretos y explico qué he descartado'] },
              { c: 'Entorno al servicio del plan de desarrollo individual (CE i)', d: ['Mi plan no tiene relación con mi entorno', 'Algunas acciones usan piezas de mi entorno', 'Cada acción indica qué parte del entorno uso, cuándo y cómo lo compruebo, con calendario de revisión', 'Además, propongo cambios del entorno para alcanzar mejor el plan'] }
            ] }
          ] }
      ]
    }
  ],

  vistas: {
    ple: function (R, C) {
      var zonas = ['Buscar e informarme', 'Organizar y guardar', 'Crear y reflexionar', 'Compartir y conectar', 'Mi red de personas'];
      var ps = (R.piezas || []).filter(function (p) { return p && (p.nombre || '').trim(); });
      if (!ps.length) return '<div class="note t">El mapa de tu entorno aparecerá aquí cuando anotes tus piezas.</div>';
      var faltan = zonas.filter(function (z) { return !ps.some(function (p) { return p.zona === z; }); });
      var sinZona = ps.filter(function (p) { return zonas.indexOf(p.zona) < 0; });
      return '<div class="card pad stack"><b style="font-family:var(--sora)">Mapa de mi entorno personal de aprendizaje</b><div class="mapa"><div class="centro"><b>Mi entorno personal de aprendizaje</b>' + (R.objetivo ? 'Objetivo: ' + C.esc(R.objetivo) : 'Escribe tu objetivo profesional') + '</div>' +
        zonas.map(function (z, i) {
          var its = ps.filter(function (p) { return p.zona === z; });
          return '<div class="zona"' + (i === 4 ? ' style="grid-column:1/-1"' : '') + '><b>' + C.esc(z) + '</b>' + (its.length ? '<ul>' + its.map(function (p) { return '<li>' + C.esc(p.nombre) + (p.uso ? ' <span class="muted">— ' + C.esc(p.uso) + '</span>' : '') + '</li>'; }).join('') + '</ul>' : '<span class="small muted">Sin piezas todavía</span>') + '</div>';
        }).join('') + '</div>' +
        (sinZona.length ? '<span class="small muted">Piezas sin parte asignada: ' + sinZona.map(function (p) { return C.esc(p.nombre); }).join(', ') + '.</span>' : '') +
        (faltan.length ? '<div class="note warn no-print">Te falta alguna pieza en: ' + faltan.map(C.esc).join(', ') + '.</div>' : '<div class="note ok no-print">Tu entorno cubre las cinco partes.</div>') + '</div>';
    }
  },

  fuentes: [
    { u: 'https://europa.eu/europass/digitalskills/screen/home', x: 'Europass: test de competencias digitales' },
    { u: 'https://joint-research-centre.ec.europa.eu/scientific-activities/key-competences-lifelong-learning/digital-competence-framework-digcomp_en', x: 'Comisión Europea, Centro Común de Investigación: marco DigComp', d: 'en inglés' },
    { u: 'https://www.incibe.es/ciudadania', x: 'INCIBE: ciberseguridad para la ciudadanía' },
    { u: 'https://www.aepd.es/guias-y-herramientas/guias', x: 'Agencia Española de Protección de Datos: guías' },
    { u: 'https://www.csn.es', x: 'Consejo de Seguridad Nuclear', d: 'organismo regulador de la seguridad nuclear y la protección radiológica, citado como ejemplo de fuente oficial del sector' }
  ],

  docente:
    '<p><b>Módulo y unidad:</b> IPE I, UD 9 «Empleabilidad y entorno personal de aprendizaje». RA 5, CE d, f e i.</p>' +
    '<p><b>Hard skills y soft skills:</b> el plan de desarrollo individual del paso 4 separa las hard skills y las soft skills que el alumno o alumna necesita desarrollar, y cada acción indica cuál trabaja.</p>' +
    '<p><b>Criterios dualizados:</b> los CE d y f se desarrollan en la fase de formación en empresa y se valoran con el informe del tutor o tutora dual. Según la programación, en el centro se trabajan con todo el alumnado y estas actividades sirven como sustitutorias para quien no haya podido incorporarse a la empresa.</p>' +
    '<p><b>Evidencias que genera:</b> mapa del entorno y capturas de las herramientas configuradas (CE d); justificación de una página con criterios de fiabilidad, actualidad y utilidad (CE f); plan de desarrollo individual con su entorno y su calendario de revisión (CE i, y refuerza el CE g).</p>' +
    '<p><b>Relación con la programación:</b> desarrolla el test de autodiagnóstico de Europass, el diseño del entorno personal de aprendizaje (que también puede dibujarse en Canva) y la elaboración del plan de desarrollo individual con objetivo, acciones y cronograma.</p>' +
    '<p><b>Instrumentos sugeridos:</b> la rúbrica del paso 5, el PDF y el documento de capturas como piezas del portfolio.</p>'
};
