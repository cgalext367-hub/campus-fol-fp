/* Tema interactivo · IPE I · UD 8 «Autoconocimiento profesional y plan de acción»
   RA 4, CE a, b, c, d, e, f, j, k. Contenidos de la programación didáctica de IPE I.
   Complementa, sin repetirlo, el «Cuaderno de autoorientación» de la misma unidad (pestaña Practica), que trabaja el inventario
   de hard y soft skills, el IKIGAI, la línea de vida, el DAFO y el CAME personales, los itinerarios y la hoja de ruta.
   Textos, casos y actividades originales. Personas ficticias.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
window.CDATOS = {
  id: 'autoconocimiento',
  modulo: { k: 'ipe1', nombre: 'IPE I', largo: 'Itinerario personal para la empleabilidad I', color: '#1F5BC4', dark: '#17479B', t: '#E6EEFB', t2: '#D3E1F8' },
  ud: { n: 8, t: 'Autoconocimiento profesional y plan de acción', tab: 'aprende' },
  titulo: 'Tema interactivo: conócete, cuida tu autoestima y traza tu plan',
  tipo: 'Tema interactivo',
  icono: 'target',
  lema: 'Qué te interesa y qué te mueve, qué competencias tuyas valen para el empleo y cómo demostrarlas, por qué importa la autoestima al buscar trabajo, y cómo pasar del DAFO a metas SMART y a un plan de acción.',
  ra: { n: 4, x: 'Analiza y evalúa su potencial profesional y sus intereses para guiarse en el proceso de autoorientación y elabora una hoja de ruta para la inserción profesional en base al análisis de las competencias, intereses y destrezas personales.' },
  ce: [
    { l: 'a', x: 'Se han evaluado los propios intereses, motivaciones, habilidades y destrezas en el marco de un proceso de autoconocimiento.' },
    { l: 'b', x: 'Se han analizado las cualidades y competencias personales afines a la actividad profesional relacionada con el perfil del título.' },
    { l: 'c', x: 'Se han determinado las competencias personales y sociales con valor para el empleo.' },
    { l: 'd', x: 'Se han señalado las preferencias profesionales, intereses y metas en el marco de un proyecto profesional.' },
    { l: 'e', x: 'Se ha valorado el concepto de autoestima en el proceso de búsqueda de empleo.' },
    { l: 'f', x: 'Se han identificado las fortalezas, debilidades, amenazas y oportunidades propias para la inserción profesional.' },
    { l: 'j', x: 'Se han formulado objetivos profesionales y se ha determinado metas personales y profesionales para la mejora de la empleabilidad y las condiciones de inserción laboral.' },
    { l: 'k', x: 'Se ha trazado un plan de acción para desarrollar las áreas de mejora y potenciar las fortalezas personales con valor para el empleo.' }
  ],
  entrega: {
    t: 'Tu tema en PDF',
    x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Reúne tu evaluación de intereses y motivaciones, tus competencias demostradas con el método STAR, tu reflexión sobre la autoestima, tu DAFO resumido, tus objetivos SMART y tu plan de acción.'
  },
  privacidad: 'Habla de ti solo lo que quieras compartir con tu profesorado. No escribas datos de salud ni de otras personas.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'conocerse', t: 'Intereses, motivaciones y destrezas', d: 'Qué te atrae, qué te mueve y en qué se diferencian aptitud, habilidad y destreza.', ce: ['a'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'El <b>autoconocimiento</b> es el primer paso de la orientación profesional: no puedes elegir bien un camino si no sabes qué te interesa, qué te mueve y qué se te da bien. No es un examen: es un inventario honesto que irás actualizando.' },
        { t: 'h', x: 'Intereses' },
        { t: 'p', x: 'Son las actividades y temas que te atraen. Uno de los modelos más usados en orientación agrupa los intereses en seis tipos. Casi todo el mundo combina dos o tres:' },
        { t: 'tabla', cab: ['Tipo', 'Le atrae…', 'En tu sector'], filas: [
          ['Realista', 'Manejar equipos y trabajar con las manos.', 'Colocar al paciente, ajustar el equipo.'],
          ['Investigador', 'Analizar, comprender cómo funcionan las cosas.', 'Entender la física de la imagen, mejorar protocolos.'],
          ['Artístico', 'Crear, diseñar, expresarse.', 'Reconstrucciones 3D, presentación de imágenes.'],
          ['Social', 'Ayudar, enseñar, cuidar.', 'Atender y tranquilizar al paciente.'],
          ['Emprendedor', 'Convencer, dirigir, asumir retos.', 'Coordinar un equipo, trabajar como delegado comercial.'],
          ['Convencional', 'Ordenar, seguir procedimientos, registrar.', 'Control de calidad, gestión del PACS, archivo.']
        ] },
        { t: 'h', x: 'Motivaciones' },
        { t: 'claves', items: [
          { ic: 'heart', b: 'Motivación intrínseca', p: 'Viene de la propia tarea: disfrutar aprendiendo, sentir que ayudas, el reto de una buena imagen.' },
          { ic: 'star', b: 'Motivación extrínseca', p: 'Viene de fuera: el salario, la estabilidad, el reconocimiento, el horario.' }
        ] },
        { t: 'p', x: 'Las dos son legítimas. Conocer cuáles pesan más en ti te ayuda a elegir entre ofertas y a mantener el ánimo en los días difíciles.' },
        { t: 'h', x: 'Aptitud, habilidad y destreza' },
        { t: 'tabla', cab: ['Concepto', 'Qué es', 'Ejemplo'], filas: [
          ['Aptitud', 'Capacidad o facilidad potencial para aprender algo.', 'Buena visión espacial.'],
          ['Habilidad', 'Capacidad ya desarrollada con la práctica para hacer algo bien (puede ser técnica o social).', 'Explicar una prueba con claridad.'],
          ['Destreza', 'Habilidad física o manual, de precisión y rapidez.', 'Centrar con rapidez el haz de rayos X.']
        ] },
        { t: 'act', id: 'distingue', h: 'Distingue los conceptos', ce: ['a'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_adh', t: 'clas', cats: ['Aptitud', 'Habilidad', 'Destreza', 'Motivación intrínseca', 'Motivación extrínseca'], items: [
              { x: 'Tengo facilidad para imaginar objetos en tres dimensiones.', ok: 0, fb: 'Es una facilidad potencial: aptitud.' },
              { x: 'Coloco con rapidez y precisión el chasis del equipo portátil.', ok: 2, fb: 'Habilidad manual de precisión: destreza.' },
              { x: 'Sé calmar a pacientes nerviosos.', ok: 1, fb: 'Habilidad social desarrollada.' },
              { x: 'Me motiva entender por qué una imagen sale mal y corregirla.', ok: 3, fb: 'La recompensa está en la propia tarea.' },
              { x: 'Busco un trabajo con buen sueldo y contrato estable.', ok: 4, fb: 'Recompensas externas a la tarea.' },
              { x: 'Organizo bien mi tiempo cuando tengo muchas tareas.', ok: 1, fb: 'Habilidad de organización.' }
            ] },
            { k: 'motiv', t: 'escala', l: '¿Cuánto te motiva cada aspecto de un trabajo?', niv: ['Nada', 'Poco', 'Bastante', 'Mucho'], items: ['Ayudar a las personas', 'Aprender cosas nuevas', 'Manejar tecnología', 'Un buen salario', 'La estabilidad', 'Un horario compatible con mi vida', 'El reconocimiento', 'Trabajar en equipo'] },
            { k: 'intereses_tipo', t: 'chk', l: '¿Qué dos o tres tipos de intereses te describen mejor?', ops: ['Realista', 'Investigador', 'Artístico', 'Social', 'Emprendedor', 'Convencional'] },
            { k: 'eval_a', t: 'area', l: 'Resume tu evaluación: qué te interesa, qué te motiva más y qué habilidades y destrezas tienes ya. ¿Encaja con tu título?', rows: 5, min: 60 }
          ] }
      ]
    },
    /* ---------------- PASO 2 ---------------- */
    {
      id: 'competencias', t: 'Competencias con valor para el empleo', d: 'Las cualidades afines a tu perfil y cómo demostrarlas con el método STAR.', ce: ['b', 'c'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Las empresas no contratan solo un título: contratan a una persona que lo aplica con unas <b>cualidades</b> (rasgos como la paciencia, la meticulosidad o la serenidad) y unas <b>competencias personales y sociales</b> (comportamientos que se pueden observar y mejorar).' },
        { t: 'h', x: 'Cualidades afines a tu perfil' },
        { t: 'claves', items: [
          { ic: 'heart', b: 'Empatía y trato humano', p: 'Atiendes a personas enfermas, asustadas o con dolor.' },
          { ic: 'check', b: 'Meticulosidad', p: 'Identificar bien al paciente, la proyección y la dosis evita errores graves.' },
          { ic: 'shield', b: 'Responsabilidad', p: 'Trabajas con radiaciones: tu cuidado protege al paciente, al equipo y a ti.' },
          { ic: 'clock', b: 'Serenidad bajo presión', p: 'Urgencias, quirófano, pacientes críticos.' },
          { ic: 'cpu', b: 'Curiosidad tecnológica', p: 'Los equipos y el software cambian constantemente.' }
        ] },
        { t: 'h', x: 'Competencias personales y sociales que más valoran las empresas' },
        { t: 'lista', items: ['Comunicación (con pacientes, con el equipo, por escrito).', 'Trabajo en equipo y cooperación.', 'Responsabilidad y compromiso.', 'Adaptación al cambio y aprendizaje continuo.', 'Resolución de problemas e iniciativa.', 'Organización y gestión del tiempo.', 'Gestión emocional y del estrés.', 'Ética y confidencialidad.'] },
        { t: 'h', x: 'Demuéstralo: el método STAR' },
        { t: 'p', x: 'Decir «soy responsable» no convence. Cuenta una experiencia breve con cuatro partes: <b>S</b>ituación (dónde y cuándo), <b>T</b>area (qué tenías que hacer), <b>A</b>cción (qué hiciste tú) y <b>R</b>esultado (qué pasó y qué aprendiste). Te servirá en el currículum y en las entrevistas.' },
        { t: 'ej', s: 'Ejemplo STAR de trabajo en equipo', x: '<p><b>S:</b> En las prácticas de Anatomía, nuestro grupo tenía que presentar un trabajo y un compañero estaba de baja. <b>T:</b> Repartir su parte sin perder calidad. <b>A:</b> Propuse un reparto por fortalezas y un calendario con dos revisiones. <b>R:</b> Entregamos a tiempo, sacamos un 8 y el compañero pudo incorporarse a la exposición.</p>' },
        { t: 'act', id: 'star', h: 'Tus competencias, demostradas', ce: ['b', 'c'], modo: 'Individual · 30 min',
          campos: [
            { k: 'test_comp', t: 'test', items: [
              { q: '«Revisé dos veces la pulsera y la petición antes de hacer la prueba» demuestra sobre todo…', ops: ['Creatividad', 'Meticulosidad y responsabilidad', 'Liderazgo', 'Idiomas'], ok: 1, fb: 'Comprobar la identificación evita errores graves.' },
              { q: '¿Cuál de estas frases convence más en una entrevista?', ops: ['Soy muy trabajadora', 'Me adapto a todo', 'Cuando cambiaron el programa de citas, aprendí a usarlo en una tarde y enseñé a dos compañeros', 'Tengo don de gentes'], ok: 2, fb: 'Es una evidencia concreta: situación, acción y resultado.' }
            ] },
            { k: 'star', t: 'filas', l: 'Tres competencias tuyas con valor para el empleo', item: 'Competencia', min: 3, max: 5,
              help: 'Elige competencias afines a tu perfil. Las experiencias pueden ser del ciclo, de un trabajo, del deporte, del voluntariado o de tu familia.',
              cols: [
                { k: 'comp', l: 'Competencia', t: 'sel', ops: ['Comunicación', 'Trabajo en equipo', 'Responsabilidad', 'Adaptación al cambio', 'Resolución de problemas', 'Organización', 'Gestión del estrés', 'Empatía', 'Meticulosidad', 'Otra'] },
                { k: 's', l: 'Situación y tarea', ph: 'Dónde estabas y qué había que hacer' },
                { k: 'a', l: 'Acción', ph: 'Qué hiciste tú' },
                { k: 'r', l: 'Resultado', ph: 'Qué pasó y qué aprendiste' }
              ] }
          ] }
      ]
    },
    /* ---------------- PASO 3 ---------------- */
    {
      id: 'autoestima', t: 'La autoestima al buscar empleo', d: 'Qué es, por qué importa y cómo cuidarla cuando llegan los «no».', ce: ['e'], tiempo: '1 sesión',
      bloques: [
        { t: 'claves', items: [
          { ic: 'user', b: 'Autoconcepto', p: 'Lo que piensas de ti: «soy buena con la gente», «se me dan mal los idiomas».' },
          { ic: 'heart', b: 'Autoestima', p: 'Cómo te valoras: el aprecio y el respeto que sientes por ti.' },
          { ic: 'trend', b: 'Autoeficacia', p: 'La confianza en que puedes conseguir algo concreto si te esfuerzas: «puedo aprobar esta oposición».' }
        ] },
        { t: 'p', x: 'Buscar empleo pone a prueba la autoestima: envías currículos que nadie contesta, haces entrevistas que no salen y compites con otras personas. Una autoestima sana no significa creerse perfecto: significa <b>reconocer lo que vales y lo que te falta</b>, sin hundirte por un rechazo.' },
        { t: 'tabla', cab: ['Con autoestima baja', 'Con autoestima sana'], filas: [
          ['«Si no me han llamado es porque no valgo.»', '«No me han llamado; voy a revisar si mi currículum encaja con la oferta.»'],
          ['No te presentas a ofertas por miedo a no cumplir todos los requisitos.', 'Te presentas si cumples lo esencial y explicas cómo cubrirás lo demás.'],
          ['En la entrevista hablas poco, no miras, te disculpas.', 'Hablas de tus logros con naturalidad y reconoces lo que quieres mejorar.'],
          ['Aceptas condiciones injustas porque «no me merezco más».', 'Conoces tus derechos y negocias con respeto.']
        ] },
        { t: 'h', x: 'Cómo cuidarla' },
        { t: 'lista', items: ['Lleva un registro de logros: cada práctica bien hecha, cada nota, cada elogio de un paciente.', 'Reformula los pensamientos negativos en frases realistas y útiles.', 'Separa el rechazo de tu valor: una empresa dice «no» a una candidatura, no a una persona.', 'Prepárate: la preparación (ensayar la entrevista, conocer la empresa) aumenta la autoeficacia.', 'Apóyate en tu red: familia, compañeros, profesorado, orientación.', 'Cuida lo básico: descanso, ejercicio y tiempo para lo que te gusta.', 'Si el malestar dura y te bloquea, pide ayuda profesional.'] },
        { t: 'act', id: 'reformula', h: 'Reformula', ce: ['e'], modo: 'Individual · 20 min',
          campos: [
            { k: 'test_ae', t: 'test', items: [
              { q: 'Tras tres entrevistas sin éxito, ¿qué pensamiento ayuda más?', ops: ['No sirvo para esto', 'Voy a pedir que me digan qué puedo mejorar y a ensayar las preguntas difíciles', 'Las empresas están contra mí', 'Mejor dejo de buscar'], ok: 1, fb: 'Convierte el rechazo en aprendizaje.' },
              { q: 'Una autoestima sana significa…', ops: ['Creer que eres mejor que nadie', 'Reconocer lo que vales y lo que te falta sin hundirte', 'No tener nunca dudas', 'No pedir ayuda'], ok: 1, fb: 'Es una valoración realista y respetuosa de ti.' }
            ] },
            { k: 'pensamientos', t: 'filas', l: 'Del pensamiento que bloquea al que ayuda', item: 'Pensamiento', min: 3, max: 5,
              help: 'Escribe pensamientos que podrías tener buscando empleo y reformúlalos de forma realista.',
              cols: [
                { k: 'neg', l: 'Pensamiento que me bloquea', ph: 'Ej.: Nunca me van a coger sin experiencia' },
                { k: 'pos', l: 'Pensamiento realista y útil', ph: 'Ej.: Tengo la formación en empresa y puedo empezar por sustituciones' },
                { k: 'acc', l: 'Qué voy a hacer', ph: 'Una acción concreta' }
              ] },
            { k: 'valora_ae', t: 'area', l: '¿Por qué crees que la autoestima influye en el resultado de una búsqueda de empleo? Pon un ejemplo.', rows: 4, min: 40 }
          ] }
      ]
    },
    /* ---------------- PASO 4 ---------------- */
    {
      id: 'dafo', t: 'Tu DAFO para la inserción', d: 'Fortalezas, debilidades, amenazas y oportunidades, y cómo convertirlas en acciones con el CAME.', ce: ['f'], tiempo: '1 sesión',
      bloques: [
        { t: 'tabla', cab: ['', 'Favorable', 'Desfavorable'], filas: [
          ['<b>Interno</b> (depende de ti)', '<b>Fortalezas</b>: competencias, formación, experiencia, cualidades.', '<b>Debilidades</b>: carencias que puedes mejorar.'],
          ['<b>Externo</b> (el mercado y el entorno)', '<b>Oportunidades</b>: nuevas técnicas, plazas, bolsas abiertas, ayudas a la formación.', '<b>Amenazas</b>: competencia, precariedad, cambios tecnológicos, distancia.']
        ] },
        { t: 'p', x: 'El <b>CAME</b> convierte el DAFO en acciones: <b>C</b>orregir las debilidades, <b>A</b>frontar las amenazas, <b>M</b>antener las fortalezas y <b>E</b>xplotar las oportunidades.' },
        { t: 'nota', tipo: 'info', b: 'Tu DAFO completo.', x: 'En el «Cuaderno de autoorientación» de esta unidad (pestaña Practica) haces tu DAFO y tu CAME completos. Aquí practicas con un caso y resumes lo esencial del tuyo.' },
        { t: 'act', id: 'carla', h: 'El DAFO de Carla', ce: ['f'], modo: 'Individual · 10 min',
          x: '<p>Carla termina 1.º de Imagen para el Diagnóstico. Clasifica cada elemento de su análisis.</p>',
          campos: [
            { k: 'clas_dafo', t: 'clas', cats: ['Fortaleza', 'Debilidad', 'Oportunidad', 'Amenaza'], items: [
              { x: 'Tiene el carné de conducir y coche.', ok: 0, fb: 'Interno y favorable: puede aceptar sustituciones en otros pueblos.' },
              { x: 'Le cuesta hablar en público.', ok: 1, fb: 'Interno y desfavorable: se puede entrenar.' },
              { x: 'El hospital de su comarca va a instalar una resonancia nueva.', ok: 2, fb: 'Externo y favorable.' },
              { x: 'Muchas personas tituladas se inscriben en la bolsa cada año.', ok: 3, fb: 'Externo y desfavorable: más competencia.' },
              { x: 'Ha trabajado los veranos en atención al público.', ok: 0, fb: 'Experiencia en trato con personas: fortaleza.' },
              { x: 'Su nivel de inglés es básico.', ok: 1, fb: 'Interno y mejorable.' },
              { x: 'Hay programas europeos para hacer prácticas en otro país.', ok: 2, fb: 'Externo y favorable.' }
            ] },
            { k: 'mi_dafo', t: 'area', l: 'Tu DAFO resumido: escribe tu fortaleza y tu debilidad más importantes y la oportunidad y la amenaza que más te afectan para encontrar empleo.', rows: 5, min: 60 },
            { k: 'came_breve', t: 'area', l: 'Para cada una, una acción del CAME.', rows: 4, min: 40 }
          ] }
      ]
    },
    /* ---------------- PASO 5 ---------------- */
    {
      id: 'metas', t: 'Proyecto, metas SMART y plan de acción', d: 'Del deseo al objetivo, y del objetivo a un plan con acciones, plazos e indicadores.', ce: ['d', 'j', 'k'], tiempo: '1 o 2 sesiones',
      bloques: [
        { t: 'p', x: 'Tu <b>proyecto profesional</b> reúne lo que has descubierto (intereses, preferencias, competencias, DAFO) y lo orienta a un futuro concreto. Incluye <b>metas personales</b> (vivir cerca de tu familia, conciliar, independizarte) y <b>metas profesionales</b> (especializarte en resonancia, entrar en la bolsa, trabajar en Europa). Las dos deben encajar.' },
        { t: 'h', x: 'De la meta al objetivo SMART' },
        { t: 'tabla', cab: ['Letra', 'Significa', 'Pregunta'], filas: [
          ['S', 'Específico (specific)', '¿Qué quiero conseguir exactamente?'],
          ['M', 'Medible (measurable)', '¿Cómo sabré que lo he logrado?'],
          ['A', 'Alcanzable (achievable)', '¿Es realista con mis recursos?'],
          ['R', 'Relevante (relevant)', '¿Me acerca a mi proyecto profesional?'],
          ['T', 'Con plazo (time-bound)', '¿Para cuándo?']
        ] },
        { t: 'h', x: 'El plan de acción' },
        { t: 'flujo', rutas: [
          { b: 'Cómo se construye', pasos: ['Parte de tu DAFO y del CAME', 'Elige 2 o 3 áreas de mejora y 1 o 2 fortalezas que potenciar', 'Para cada una, una o varias acciones concretas', 'Asigna recursos, plazo e indicador de logro', 'Revísalo cada trimestre y ajústalo'] }
        ] },
        { t: 'act', id: 'smart', h: '¿Es SMART?', ce: ['j'], modo: 'Individual · 10 min',
          campos: [
            { k: 'test_smart', t: 'test', items: [
              { q: '«Quiero mejorar mi inglés.» ¿Qué le falta?', ops: ['Nada', 'Ser específico, medible y tener plazo', 'Ser relevante', 'Ser alcanzable'], ok: 1, fb: 'Mejor: «Aprobar el B1 de inglés en junio, estudiando 3 horas a la semana».' },
              { q: '«Ser jefe de servicio el año que viene.»', ops: ['Es SMART', 'No es alcanzable', 'No es medible', 'No tiene plazo'], ok: 1, fb: 'No es realista para alguien que acaba de titularse.' },
              { q: '«Hacer un curso de protección radiológica de 30 horas antes de empezar la formación en empresa.»', ops: ['Es SMART', 'No es específico', 'No tiene plazo', 'No es relevante'], ok: 0, fb: 'Es concreto, medible, realista, relevante y tiene plazo.' }
            ] },
            { k: 'proyecto', t: 'area', l: 'Tu proyecto profesional en 5 líneas: qué te gustaría hacer, dónde, con qué preferencias (público o privado, técnica, lugar) y qué metas personales lo acompañan.', rows: 5, min: 60 },
            { k: 'objetivos', t: 'filas', l: 'Tus objetivos SMART', item: 'Objetivo', min: 3, max: 5,
              cols: [
                { k: 'obj', l: 'Objetivo', ph: 'Redactado en SMART' },
                { k: 'tipo', l: 'Tipo', t: 'sel', ops: ['Profesional', 'Personal', 'De formación'] },
                { k: 'plazo', l: 'Plazo', t: 'sel', ops: ['Corto (este curso)', 'Medio (1-2 años)', 'Largo (3-5 años)'] }
              ] },
            { k: 'plan', t: 'filas', l: 'Tu plan de acción', item: 'Acción', min: 4, max: 8,
              help: 'Incluye acciones para áreas de mejora y para fortalezas con valor para el empleo.',
              cols: [
                { k: 'area', l: 'Para qué', t: 'sel', ops: ['Corregir una debilidad', 'Potenciar una fortaleza', 'Afrontar una amenaza', 'Aprovechar una oportunidad'] },
                { k: 'acc', l: 'Acción concreta', ph: 'Qué haré' },
                { k: 'rec', l: 'Recursos y apoyos', ph: 'Con qué o con quién' },
                { k: 'plazo', l: 'Plazo', ph: 'Cuándo' },
                { k: 'ind', l: 'Indicador de logro', ph: 'Cómo sabré que lo he hecho' }
              ] }
          ] }
      ]
    },
    /* ---------------- PASO 6 ---------------- */
    {
      id: 'comprueba', t: 'Caso final y comprueba lo aprendido', d: 'Un caso que reúne todo el tema, diez preguntas y tu autoevaluación.', ce: ['a', 'b', 'c', 'd', 'e', 'f', 'j', 'k'], tiempo: '1 sesión',
      bloques: [
        { t: 'nota', tipo: 't', b: 'Caso ficticio.', x: 'La persona no existe.' },
        { t: 'p', x: '<b>Daniel</b> estudia Imagen para el Diagnóstico. Le encanta la tecnología y entender cómo funcionan los equipos, pero dice que «no vale para hablar con pacientes». Trabajó dos veranos de monitor en un campamento. Le gustaría vivir cerca de su familia, en un pueblo de Jaén. Ha enviado diez currículos a clínicas y no le ha contestado nadie: «seguro que es porque no soy bueno». Ha leído que en su provincia van a abrir un centro de diagnóstico con PET-TAC.' },
        { t: 'act', id: 'casofinal', h: 'Ayuda a Daniel', ce: ['a', 'b', 'c', 'd', 'e', 'f', 'j', 'k'], modo: 'En pareja · 30 min',
          campos: [
            { k: 'c1', t: 'area', l: '¿Qué intereses, motivaciones y competencias tiene Daniel? ¿Qué experiencia suya demuestra una competencia social, aunque él no lo vea? (CE a, b, c)', rows: 4, min: 40 },
            { k: 'c2', t: 'area', l: '¿Qué le dirías sobre su autoestima y su forma de interpretar el silencio de las clínicas? (CE e)', rows: 3, min: 30 },
            { k: 'c3', t: 'area', l: 'Haz su DAFO resumido. (CE f)', rows: 4, min: 40 },
            { k: 'c4', t: 'area', l: 'Propón su proyecto profesional, dos objetivos SMART y tres acciones de su plan. (CE d, j, k)', rows: 5, min: 60 }
          ] },
        { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['a', 'b', 'c', 'd', 'e', 'f', 'j', 'k'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: 'Una aptitud es…', ops: ['Una habilidad ya entrenada', 'Una facilidad potencial para aprender algo', 'Un título', 'Un valor'], ok: 1, fb: 'Se convierte en habilidad con la práctica.' },
              { q: 'Disfrutar resolviendo un problema técnico es una motivación…', ops: ['Intrínseca', 'Extrínseca', 'Económica', 'Externa'], ok: 0, fb: 'La recompensa está en la tarea.' },
              { q: 'El método STAR sirve para…', ops: ['Calcular la nómina', 'Demostrar una competencia con una experiencia concreta', 'Hacer un DAFO', 'Elegir un itinerario'], ok: 1, fb: 'Situación, Tarea, Acción y Resultado.' },
              { q: 'Para un técnico de imagen, la meticulosidad es importante porque…', ops: ['Queda bien en el currículum', 'Evita errores de identificación, de proyección y de dosis', 'Lo exige el convenio', 'No es importante'], ok: 1, fb: 'Protege al paciente.' },
              { q: 'La autoeficacia es…', ops: ['Lo que piensas de ti', 'La confianza en que puedes lograr algo concreto si te esfuerzas', 'Tu nota media', 'Tu salario'], ok: 1, fb: 'Aumenta con la preparación y los pequeños logros.' },
              { q: 'Ante un rechazo en un proceso de selección, lo más útil es…', ops: ['Pensar que no vales', 'Pedir información y mejorar lo que dependa de ti', 'Dejar de buscar', 'Culpar a la empresa'], ok: 1, fb: 'Separa el rechazo de tu valor.' },
              { q: 'En el DAFO, las debilidades son…', ops: ['Externas y desfavorables', 'Internas y desfavorables', 'Externas y favorables', 'Internas y favorables'], ok: 1, fb: 'Dependen de ti y puedes mejorarlas.' },
              { q: 'La «M» del CAME significa…', ops: ['Mejorar', 'Mantener las fortalezas', 'Medir', 'Motivar'], ok: 1, fb: 'Corregir, Afrontar, Mantener, Explotar.' },
              { q: 'Un objetivo SMART debe ser…', ops: ['Ambicioso y sin plazo', 'Específico, medible, alcanzable, relevante y con plazo', 'Secreto', 'Igual que el de tus compañeros'], ok: 1, fb: 'Las cinco características.' },
              { q: 'Un buen plan de acción incluye…', ops: ['Solo deseos', 'Acciones con recursos, plazos e indicadores de logro', 'Solo las debilidades', 'Solo objetivos a largo plazo'], ok: 1, fb: 'Y se revisa periódicamente.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['a', 'b', 'c', 'd', 'e', 'f', 'j', 'k'], modo: 'Individual · 5 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
              { c: 'Intereses, motivaciones y destrezas (CE a)', d: ['Los nombro', 'Los distingo', 'Los evalúo en mí con ejemplos', 'Además, los relaciono con mi título'] },
              { c: 'Competencias con valor para el empleo (CE b y c)', d: ['Las enumero', 'Identifico las de mi perfil', 'Las demuestro con el método STAR', 'Además, las adapto a ofertas concretas'] },
              { c: 'Autoestima (CE e)', d: ['Conozco el concepto', 'Explico su relación con la búsqueda de empleo', 'Reformulo pensamientos que bloquean', 'Además, propongo estrategias realistas para mí'] },
              { c: 'DAFO (CE f)', d: ['Conozco los cuatro cuadrantes', 'Clasifico elementos de un caso', 'Identifico mi DAFO', 'Además, lo convierto en acciones con el CAME'] },
              { c: 'Proyecto, objetivos y plan (CE d, j y k)', d: ['Expreso deseos generales', 'Formulo metas', 'Formulo objetivos SMART y un plan con acciones', 'Además, incluyo plazos, recursos e indicadores coherentes'] }
            ] }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.todofp.es/', x: 'TodoFP (Ministerio de Educación, Formación Profesional y Deportes)', d: 'orientación profesional' },
    { u: 'https://www.boe.es/eli/es/rd/2014/09/12/770', x: 'Real Decreto 770/2014: título de Técnico Superior en Imagen para el Diagnóstico y Medicina Nuclear (BOE)', d: 'competencias personales y sociales del título' },
    { u: 'https://www.juntadeandalucia.es/servicioandaluzdeempleo/', x: 'Servicio Andaluz de Empleo', d: 'orientación para el empleo' }
  ],
  docente: '<p>Tema interactivo para los CE a, b, c, d, e, f, j y k del RA 4 (UD 8). Sigue los contenidos de la programación: intereses, motivaciones y valores, IKIGAI (trabajado en el cuaderno), aptitudes, habilidades y destrezas, competencias del perfil, autoestima, metas, DAFO y CAME e itinerario.</p><p>No repite el «Cuaderno de autoorientación» (CE g, h, i): este tema aporta la teoría, el método STAR, la autoestima, los objetivos SMART y el plan de acción, y remite al cuaderno para el DAFO completo.</p><p>Evidencias: CE a, paso 1; CE b y c, paso 2; CE e, paso 3; CE f, paso 4; CE d, j y k, paso 5; y el caso final del paso 6 para todos.</p>'
};
