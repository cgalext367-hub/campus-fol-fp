/* Cuaderno de autoorientación · IPE I · UD 8 «Autoconocimiento profesional y plan de acción»
   RA 4, CE g, h, i. Contenidos y actividades alineados con la programación didáctica de IPE I (1.º Imagen para el Diagnóstico y Medicina Nuclear).
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
window.CDATOS = {
  id: 'autoorientacion',
  modulo: { k: 'ipe1', nombre: 'IPE I', largo: 'Itinerario personal para la empleabilidad I', color: '#1F5BC4', dark: '#17479B', t: '#E6EEFB', t2: '#D3E1F8' },
  ud: { n: 8, t: 'Autoconocimiento profesional y plan de acción', tab: 'practica' },
  titulo: 'Cuaderno de autoorientación',
  tipo: 'Cuaderno interactivo',
  icono: 'compass',
  lema: 'Descubre tus hard skills y soft skills, reconoce lo que ya has aprendido en tu vida y traza los caminos que puedes seguir con tu título.',
  hilo: { t: 'El hilo de este cuaderno: tus hard skills y soft skills', x: 'Todo el cuaderno gira en torno a dos preguntas: <b>¿qué sé hacer en mi profesión?</b> (tus hard skills, las habilidades técnicas) y <b>¿cómo me comunico, me relaciono, me organizo y afronto los problemas?</b> (tus soft skills, las habilidades personales y sociales). Las vas a identificar, a descubrir en tu propia vida, a comparar con lo que piden las ofertas y a mejorar con tu hoja de ruta.' },
  ra: { n: 4, x: 'Analiza y evalúa su potencial profesional y sus intereses para guiarse en el proceso de autoorientación y elabora una hoja de ruta para la inserción profesional en base al análisis de las competencias, intereses y destrezas personales.' },
  ce: [
    { l: 'g', x: 'Se han identificado expectativas de futuro para inserción profesional analizando competencias, intereses y destrezas personales.' },
    { l: 'h', x: 'Se han valorado hitos importantes en la trayectoria vital con valor profesionalizador.' },
    { l: 'i', x: 'Se han identificado los itinerarios formativos profesionales relacionados con el perfil profesional.' }
  ],
  entrega: {
    t: 'Tu cuaderno en PDF',
    x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Reúne tu inventario de hard skills y soft skills, tu línea de vida comentada, tu ficha de expectativas a 1, 3 y 5 años y tu mapa de itinerarios con dos opciones justificadas.'
  },
  privacidad: 'En la línea de vida, cuenta solo lo que quieras compartir.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'conocerme', t: 'Me conozco', d: 'Tus hard skills y soft skills, tus intereses y lo que valoras en un trabajo.', ce: ['g'], tiempo: '1 sesión',
      intro: 'Antes de imaginar tu futuro profesional necesitas un inventario sincero de lo que sabes hacer —tus hard skills y tus soft skills—, de lo que te atrae y de lo que es importante para ti en un trabajo.',
      bloques: [
        { t: 'h', x: 'Lo que sabes hacer: hard skills y soft skills' },
        { t: 'skills', hardT: 'Ejemplos en Imagen para el Diagnóstico', hard: ['Colocar al paciente según el protocolo de cada prueba', 'Manejar equipos de radiología, TC o resonancia', 'Aplicar la protección radiológica', 'Reconocer la anatomía en la imagen', 'Gestionar las imágenes en el sistema informático del hospital', 'Un idioma o un programa informático acreditados'],
          x: 'Las ofertas de tu sector piden las dos. Las hard skills de tu título te permiten optar al puesto; las soft skills se notan en cómo tratas a cada paciente y cómo trabajas con tu equipo. Atender con calma a un paciente nervioso (soft skill) y obtener una imagen de calidad (hard skill) es tu trabajo completo.' },
        { t: 'p', x: 'En el módulo verás también otras palabras. Las <b>destrezas</b> y los <b>conocimientos técnicos</b> son hard skills. Las <b>competencias personales y sociales</b> son soft skills. Una <b>competencia profesional</b> une las dos para resolver una situación real de trabajo.' },
        { t: 'h', x: 'Lo que te mueve' },
        { t: 'claves', items: [
          { ic: 'heart', b: 'Intereses', p: 'Lo que te atrae y te motiva: actividades, temas o entornos en los que te implicas sin esfuerzo.' },
          { ic: 'bulb', b: 'Aptitudes', p: 'Tu facilidad natural para aprender algo, como la visión espacial o la memoria visual. Son el punto de partida de muchas hard skills y soft skills.' },
          { ic: 'star', b: 'Valores', p: 'Lo que para ti es importante en un trabajo: ayudar, estabilidad, aprender, autonomía… Guían tus decisiones.' }
        ] },
        { t: 'nota', tipo: 'info', b: 'No confundas valores y soft skills.', x: 'Un <b>valor</b> es lo que te importa: «quiero ayudar a otras personas». Una <b>soft skill</b> es lo que sabes hacer con las personas: «sé escuchar y explicar las cosas con calma». En una entrevista te preguntarán por tus soft skills; tus valores te ayudan a elegir dónde quieres trabajar.' },
        { t: 'act', id: 'clasifica', h: 'Clasifica: ¿hard skill, soft skill, interés o valor?', ce: ['g'], modo: 'Individual · 10 min',
          x: '<p>Lee cada frase de Lucía, una estudiante ficticia de 1.º de Imagen para el Diagnóstico, y elige qué describe.</p>',
          campos: [
            { k: 'clas1', t: 'clas', cats: ['Hard skill', 'Soft skill', 'Interés', 'Valor'], items: [
              { x: 'Coloco con precisión a una persona para una radiografía de tórax siguiendo el protocolo.', ok: 0, fb: 'Es una hard skill: una destreza técnica que se aprende con formación y práctica, y se puede observar.' },
              { x: 'Sé explicar las cosas con calma porque he dado clases particulares.', ok: 1, fb: 'Es una soft skill: comunicación. Se demuestra con un ejemplo, como sus clases particulares.' },
              { x: 'Tengo el nivel B1 de inglés acreditado con un certificado.', ok: 0, fb: 'Un idioma acreditado es una hard skill: se mide y se demuestra con un certificado.' },
              { x: 'Cuando algo sale mal, mantengo la calma y busco una solución.', ok: 1, fb: 'Es una soft skill: inteligencia emocional y resolución de problemas.' },
              { x: 'Me atraen los equipos tecnológicos y entender cómo funcionan.', ok: 2, fb: 'Habla de lo que le atrae: es un interés.' },
              { x: 'Me coordino bien con mis compañeros y pido ayuda cuando la necesito.', ok: 1, fb: 'Es una soft skill: trabajo en equipo.' },
              { x: 'Para mí es importante sentir que ayudo a otras personas.', ok: 3, fb: 'Es un valor: dice lo que le importa, no lo que sabe hacer.' },
              { x: 'Prefiero un trabajo con horario estable.', ok: 3, fb: 'Es un valor: una preferencia sobre lo que quiere de un trabajo.' }
            ] }
          ] },
        { t: 'act', id: 'inventario', h: 'Mi inventario personal', ce: ['g'], modo: 'Individual · 25 min',
          x: '<p>Responde con sinceridad. No hay respuestas buenas ni malas: este inventario es la base de los pasos siguientes. Para cada habilidad di cómo la demostrarías: una prueba o un ejemplo hacen creíble lo que dices.</p>',
          campos: [
            { k: 'hard', t: 'filas', l: 'Mis hard skills', item: 'Hard skill', min: 3, max: 6,
              help: 'Escribe al menos tres. Piensa en lo que estás aprendiendo en el ciclo, en idiomas, informática, carné de conducir o cursos.',
              cols: [
                { k: 'c', l: 'Hard skill', ph: 'Ej.: Manejar una hoja de cálculo' },
                { k: 'nivel', l: 'Mi nivel', t: 'sel', ops: ['Estoy empezando', 'Me defiendo', 'La domino'] },
                { k: 'prueba', l: 'Cómo la demuestro', ph: 'Ej.: Certificado de un curso, un trabajo de clase, una prueba práctica…', ancho: true }
              ] },
            { k: 'soft', t: 'filas', l: 'Mis soft skills', item: 'Soft skill', min: 3, max: 6,
              help: 'Escribe al menos tres. Puedes partir de las seis de arriba: comunicación, trabajo en equipo, inteligencia emocional, pensamiento crítico, resolución de problemas y creatividad.',
              cols: [
                { k: 'c', l: 'Soft skill', ph: 'Ej.: Mantener la calma en situaciones de presión' },
                { k: 'nivel', l: 'Mi nivel', t: 'sel', ops: ['Estoy empezando', 'Me defiendo', 'La domino'] },
                { k: 'prueba', l: 'Un ejemplo de cuándo la he usado', ph: 'Ej.: Fui socorrista en una piscina dos veranos', ancho: true }
              ] },
            { k: 'intereses', t: 'escala', l: '¿Cuánto te atrae cada tipo de tarea?', niv: ['Nada', 'Poco', 'Bastante', 'Mucho'], items: [
              'Trato directo con pacientes y personas usuarias', 'Manejar equipos y tecnología', 'Investigar, analizar y resolver problemas', 'Organizar, registrar y gestionar información',
              'Trabajar en equipo con otros profesionales', 'Enseñar, explicar o divulgar', 'Crear, diseñar o mejorar cosas', 'Coordinar y tomar decisiones'] },
            { k: 'valores', t: 'chk', l: 'Mis valores: lo que me importa en un trabajo', help: 'Marca los tres o cuatro más importantes para ti.', ops: ['Ayudar a otras personas', 'Estabilidad', 'Aprender continuamente', 'Autonomía', 'Buen ambiente de trabajo', 'Buen salario', 'Conciliar con mi vida personal', 'Reconocimiento', 'Tecnología e innovación', 'Movilidad o trabajar fuera'] }
          ] },
        { t: 'vista', v: 'skills' },
        { t: 'h', x: 'El IKIGAI: dónde se cruzan tus respuestas' },
        { t: 'p', x: 'El IKIGAI es una forma visual de cruzar cuatro preguntas: <b>qué te gusta</b>, <b>qué se te da bien</b>, <b>qué necesita el mundo</b> y <b>por qué te pueden pagar</b>. Donde coinciden las cuatro hay una pista sobre tu propósito profesional. No es una ciencia exacta: úsalo para pensar, no para encasillarte.' },
        { t: 'act', id: 'ikigai', h: 'Mi IKIGAI profesional', ce: ['g'], modo: 'Individual · 15 min',
          campos: [
            { k: 'ik_gusta', t: 'area', l: 'Lo que me gusta', rows: 2, ph: 'Usa tu escala de intereses' },
            { k: 'ik_bien', t: 'area', l: 'Lo que se me da bien', rows: 2, ph: 'Usa tus hard skills y soft skills' },
            { k: 'ik_mundo', t: 'area', l: 'Lo que necesita el mundo (y la sanidad)', rows: 2, ph: 'Ej.: diagnósticos rápidos, atención humana…' },
            { k: 'ik_pagar', t: 'area', l: 'Por qué me pueden pagar', rows: 2, ph: 'Ej.: puestos que pide el mercado para mi título' },
            { k: 'ik_centro', t: 'area', l: '¿Qué tienen en común tus cuatro respuestas?', min: 30, rows: 3, ph: 'Escribe la pista que descubres sobre tu futuro profesional' }
          ] }
      ]
    },

    /* ---------------- PASO 2 ---------------- */
    {
      id: 'linea', t: 'Mi línea de vida', d: 'Los hitos de tu vida que ya te han dado hard skills y soft skills, y cómo demostrarlas.', ce: ['h'], tiempo: '1 sesión',
      intro: 'Tu trayectoria no empieza con el primer contrato. Muchos momentos de tu vida ya te han dado hard skills y soft skills que una empresa valora: se trata de reconocerlas y saber demostrarlas.',
      bloques: [
        { t: 'p', x: 'Un <b>hito con valor profesionalizador</b> es un momento o una experiencia que te ha hecho crecer y que puedes conectar con una hard skill o una soft skill útil para el trabajo. No tiene que ser un éxito: superar un fracaso también enseña.' },
        { t: 'claves', items: [
          { ic: 'book', b: 'Formación', p: 'Títulos, cursos, idiomas, carné de conducir, un proyecto de clase del que estés orgulloso u orgullosa.' },
          { ic: 'brief', b: 'Experiencia laboral', p: 'Trabajos de verano, prácticas, ayudar en un negocio, cualquier empleo aunque sea corto.' },
          { ic: 'users', b: 'Voluntariado y asociaciones', p: 'Recogidas de alimentos, monitor o monitora de tiempo libre, asociaciones juveniles o vecinales.' },
          { ic: 'star', b: 'Deporte, arte o aficiones', p: 'Constancia, trabajo en equipo, competir, entrenar a otros, tocar en un grupo…' },
          { ic: 'heart', b: 'Responsabilidades personales', p: 'Cuidar de alguien, organizar la casa, mudarte de ciudad. Solo si quieres contarlo.' },
          { ic: 'flag', b: 'Retos superados', p: 'Un suspenso que remontaste, una lesión de la que te recuperaste, un miedo que venciste.' }
        ] },
        { t: 'ej', s: 'Ejemplo: la línea de vida de Lucía (personaje ficticio)', x:
          '<ol class="linea" style="margin-top:6px">' +
          '<li><span class="y">15 años</span><b>Entrenadora de alevines en su club de baloncesto</b><div class="d">Soft skills: paciencia y comunicación con niños y familias · Prueba: carta del club y un ejemplo para la entrevista</div></li>' +
          '<li><span class="y">17 años</span><b>Curso de primeros auxilios de 20 horas</b><div class="d">Hard skill: primeros auxilios ante una emergencia · Prueba: certificado del curso</div></li>' +
          '<li class="alta"><span class="y">18 años</span><b>Trabajo de verano en una heladería</b><div class="d">Soft skills: atención al público y trabajo bajo presión · Prueba: informe de vida laboral y referencia de la encargada</div></li>' +
          '<li><span class="y">18 años</span><b>Suspendió Matemáticas y la recuperó con un plan de estudio</b><div class="d">Soft skills: constancia y planificación · Prueba: historia contada con el método STAR</div></li>' +
          '<li class="alta"><span class="y">19 años</span><b>Empezó el ciclo de Imagen para el Diagnóstico</b><div class="d">Hard skills: conocimientos técnicos y protección radiológica · Prueba: expediente y proyectos de clase</div></li>' +
          '<li><span class="y">19 años</span><b>Voluntaria en una recogida de alimentos</b><div class="d">Soft skills: organización y trabajo en equipo · Prueba: certificado de la entidad</div></li></ol>' +
          '<p>Fíjate en dos cosas: la formación le da sobre todo <b>hard skills</b>, y el deporte, el trabajo de verano o el voluntariado, <b>soft skills</b>. Y cada hito termina en una <b>prueba</b>: un documento o una historia concreta que puede contar en una entrevista.</p>' },
        { t: 'nota', tipo: 'warn', b: 'Tú decides qué cuentas.', x: 'Elige solo hitos que quieras compartir. No hace falta incluir nada privado (salud, familia, situaciones difíciles) si no quieres.' },
        { t: 'act', id: 'hitos', h: 'Mi línea de vida', ce: ['h'], modo: 'Individual · 30 min',
          x: '<p>Escribe entre seis y ocho hitos <b>en orden cronológico</b>. Para cada uno, piensa qué hard skill o soft skill te dio y cómo la demostrarías en un currículum o en una entrevista.</p>',
          campos: [
            { k: 'hitos', t: 'filas', l: 'Mis hitos', item: 'Hito', min: 6, max: 8, cols: [
              { k: 'edad', l: 'Edad o año', ph: 'Ej.: 16 años' },
              { k: 'hito', l: 'Hito', ph: 'Ej.: Monitora en un campamento de verano' },
              { k: 'tipo', l: 'Tipo', t: 'sel', ops: ['Formación', 'Experiencia laboral', 'Voluntariado o asociación', 'Deporte, arte o afición', 'Responsabilidad personal', 'Reto superado', 'Otro'] },
              { k: 'peso', l: 'Importancia', t: 'sel', ops: ['Muy importante', 'Importante'] },
              { k: 'sk', l: 'Qué me aportó', t: 'sel', ops: ['Hard skill', 'Soft skill', 'Las dos'] },
              { k: 'comp', l: 'La habilidad concreta', t: 'area', ph: 'Ej.: Organizar actividades para grupos (soft skill)', ancho: true },
              { k: 'prueba', l: 'Cómo lo demuestro en un CV o una entrevista', t: 'area', ph: 'Ej.: Certificado de monitora y un ejemplo concreto', ancho: true }
            ] }
          ] },
        { t: 'vista', v: 'linea', doc: true },
        { t: 'act', id: 'lectura', h: 'Lo que dice mi línea de vida', ce: ['h'], modo: 'Individual · 15 min',
          campos: [
            { k: 'repite', t: 'area', l: '¿Qué hard skills y qué soft skills se repiten o destacan en tu línea de vida?', min: 30, rows: 3 },
            { k: 'star', t: 'area', l: 'Elige el hito con más valor profesional y cuéntalo como en una entrevista', help: 'Método STAR: la <b>situación</b>, la <b>tarea</b> que tenías, la <b>acción</b> que hiciste tú y el <b>resultado</b>.', min: 60, rows: 5 },
            { k: 'nuevo', t: 'area', l: '¿Qué hito te gustaría añadir a tu línea de vida en los próximos dos años? ¿Por qué?', rows: 3 }
          ] }
      ]
    },

    /* ---------------- PASO 3 ---------------- */
    {
      id: 'futuro', t: 'Me veo dentro de 1, 3 y 5 años', d: 'DAFO personal, dos ofertas reales y tus expectativas de futuro justificadas.', ce: ['g'], tiempo: '1 o 2 sesiones',
      intro: 'Ya sabes de dónde vienes y qué se te da bien. Ahora toca imaginar a dónde quieres llegar y contrastarlo con lo que piden las empresas de verdad.',
      bloques: [
        { t: 'claves', items: [
          { ic: 'layers', b: 'DAFO personal', p: '<b>Debilidades</b> y <b>fortalezas</b> dependen de ti. <b>Amenazas</b> y <b>oportunidades</b> vienen de fuera: del mercado laboral y del sector.' },
          { ic: 'refresh', b: 'CAME', p: 'Convierte el DAFO en acciones: <b>Corregir</b> debilidades, <b>Afrontar</b> amenazas, <b>Mantener</b> fortalezas y <b>Explotar</b> oportunidades.' },
          { ic: 'target', b: 'Metas SMART', p: 'Una buena meta es <b>específica</b>, <b>medible</b>, <b>alcanzable</b>, <b>relevante</b> para ti y tiene un <b>tiempo</b> definido.' }
        ] },
        { t: 'ej', s: 'Ejemplo: de un deseo a una meta SMART', x: '<p><b>Deseo:</b> «Quiero mejorar mi inglés».</p><p><b>Meta SMART:</b> «Conseguir un certificado oficial de inglés de nivel B1 antes de terminar 2.º, estudiando tres horas a la semana con una plataforma y un intercambio de conversación».</p>' },
        { t: 'act', id: 'dafo', h: 'Mi DAFO y mi CAME', ce: ['g'], modo: 'Individual · 20 min',
          campos: [
            { k: 'd_deb', t: 'area', l: 'Debilidades (internas)', rows: 3, ph: 'Ej.: me cuesta hablar en público' },
            { k: 'd_fort', t: 'area', l: 'Fortalezas (internas)', rows: 3, ph: 'Ej.: soy constante y trato bien a la gente' },
            { k: 'd_amen', t: 'area', l: 'Amenazas (externas)', rows: 3, ph: 'Ej.: mucha competencia en mi zona' },
            { k: 'd_opor', t: 'area', l: 'Oportunidades (externas)', rows: 3, ph: 'Ej.: nuevas técnicas de imagen que necesitan personal formado' },
            { k: 'came', t: 'area', l: 'Mi CAME: una acción para cada cuadrante', min: 40, rows: 4, ph: 'Corregir… Afrontar… Mantener… Explotar…' }
          ] },
        { t: 'act', id: 'ofertas', h: 'Dos ofertas reales para mi perfil', ce: ['g'], modo: 'Individual · 25 min',
          x: '<p>Busca dos ofertas de empleo <b>reales y actuales</b> para un técnico o técnica superior en imagen para el diagnóstico: en la bolsa y las ofertas del Servicio Andaluz de Salud, en webs de hospitales y clínicas privadas, de empresas de equipos médicos o en portales de empleo. Compáralas con tu inventario del paso 1.</p>',
          campos: [
            { k: 'ofertas', t: 'filas', l: 'Las ofertas', item: 'Oferta', min: 2, max: 2, cols: [
              { k: 'puesto', l: 'Puesto y tipo de entidad', ph: 'Ej.: Técnico/a de resonancia en clínica privada' },
              { k: 'url', l: 'Dónde la encontré (enlace)', ph: 'https://…' },
              { k: 'hard', l: 'Hard skills que piden', t: 'area', ancho: true, ph: 'Título, técnicas, equipos, idiomas, informática…' },
              { k: 'soft', l: 'Soft skills que piden', t: 'area', ancho: true, ph: 'Búscalas en frases como «trato con el paciente» o «capacidad de trabajo en equipo»' },
              { k: 'si', l: 'Requisitos que ya cumplo', t: 'area', ancho: true },
              { k: 'no', l: 'Requisitos que todavía me faltan', t: 'area', ancho: true }
            ] },
            { k: 'ofertas_conc', t: 'area', l: '¿Qué conclusión sacas al comparar lo que piden las ofertas con tus hard skills y soft skills?', min: 40, rows: 3 }
          ] },
        { t: 'links', b: 'Dónde buscar', items: [
          { u: 'https://www.sspa.juntadeandalucia.es/servicioandaluzdesalud/profesionales/ofertas-de-empleo', x: 'Servicio Andaluz de Salud: ofertas de empleo', d: 'Bolsa y convocatorias del sistema sanitario público andaluz.' },
          { u: 'https://www.todofp.es/que-estudiar/familias-profesionales/sanidad/imagen-diagnostico-medicina-nuclear.html', x: 'TodoFP: tu título y sus salidas profesionales', d: 'Puestos de trabajo y sectores en los que puedes trabajar.' },
          { u: 'https://eures.europa.eu/index_es', x: 'EURES: empleo en Europa', d: 'Si te interesa trabajar en otro país.' }
        ] },
        { t: 'act', id: 'expectativas', h: 'Me veo dentro de 1, 3 y 5 años', ce: ['g'], modo: 'Individual · 25 min',
          x: '<p>Describe dónde te ves y qué estarás haciendo. Sé realista y concreto o concreta: usa tu inventario, tu DAFO y las ofertas que has analizado.</p>',
          campos: [
            { k: 'e1', t: 'area', l: 'Dentro de 1 año', rows: 3, ph: 'Dónde estaré, qué estaré haciendo y qué habré aprendido' },
            { k: 'e3', t: 'area', l: 'Dentro de 3 años', rows: 3 },
            { k: 'e5', t: 'area', l: 'Dentro de 5 años', rows: 3 },
            { k: 'e_por', t: 'area', l: '¿Por qué estas expectativas encajan contigo?', help: 'Justifícalas con tus hard skills, soft skills, intereses y valores del paso 1, y con lo que piden las ofertas.', min: 80, rows: 5 },
            { k: 'smart', t: 'texto', l: 'Mi meta profesional SMART', ph: 'Qué, cuánto, cómo y para cuándo' }
          ] },
        { t: 'act', id: 'pareja', h: 'Lo comparto en pareja', ce: ['g'], modo: 'En pareja · 15 min',
          x: '<p>Explica tu ficha a un compañero o compañera en tres minutos. Quien escucha responde a dos preguntas: <b>¿qué expectativa está mejor justificada?</b> y <b>¿qué le falta a tu plan?</b> Después cambiad los papeles.</p>',
          campos: [
            { t: 'crono', id: 'pareja', min: 3, l: 'Tres minutos para explicar tu ficha.' },
            { k: 'aporta', t: 'area', l: 'Lo que me ha aportado mi compañero o compañera', min: 25, rows: 3 },
            { k: 'cambio', t: 'area', l: 'Qué cambio en mi ficha después de escucharle', rows: 2, opc: true }
          ] }
      ]
    },

    /* ---------------- PASO 4 ---------------- */
    {
      id: 'itinerarios', t: 'Mis itinerarios formativos', d: 'Los caminos que abre tu título, una búsqueda guiada y dos itinerarios justificados.', ce: ['i'], tiempo: '1 o 2 sesiones',
      intro: 'Tu título de Técnico Superior no es una meta final: abre varios caminos. Conócelos antes de elegir.',
      bloques: [
        { t: 'p', x: 'Un <b>itinerario formativo profesional</b> es el camino de formación que puedes seguir para llegar a un objetivo profesional: especializarte, ampliar tu perfil, subir de nivel o conseguir que se reconozca lo que sabes.' },
        { t: 'claves', items: [
          { ic: 'brief', b: 'Trabajar y formarte de forma continua', p: 'Con el título puedes trabajar en la sanidad pública y privada: radiodiagnóstico, medicina nuclear, investigación… La formación continua te mantiene al día con los nuevos equipos y técnicas.' },
          { ic: 'star', b: 'Curso de especialización', p: 'Formación complementaria para quien ya tiene un título de FP, sobre todo en campos emergentes. Los de grado superior conducen al título de <b>Máster de Formación Profesional</b>. Cada curso exige unos títulos concretos para acceder.' },
          { ic: 'layers', b: 'Otro ciclo de grado superior', p: 'Puedes cursar otro ciclo de la familia de Sanidad o de otra familia y convalidar los módulos que ya tengas superados, según la normativa vigente.' },
          { ic: 'book', b: 'Grado universitario', p: 'El título de Técnico Superior da acceso a la universidad. Puedes subir tu nota de admisión con la parte voluntaria de la prueba de acceso, y la universidad puede reconocerte créditos de tu ciclo.' },
          { ic: 'check', b: 'Acreditación de competencias', p: 'Si adquieres competencias trabajando o por vías no formales, puedes pedir que se reconozcan oficialmente. En Andalucía, el procedimiento está abierto de forma permanente y lo informa el Instituto Andaluz de Cualificaciones Profesionales.' },
          { ic: 'globe', b: 'Formación en Europa', p: 'Con Erasmus+ puedes hacer formación o prácticas en otro país. Europass te ayuda a presentar tu título (con su suplemento en inglés), tu currículum y tus idiomas en toda Europa.' }
        ] },
        { t: 'h', x: 'Qué dice TodoFP de tu título' },
        { t: 'tabla', cab: ['Camino', 'Qué puedes estudiar', 'Qué consigues'], filas: [
          ['Curso de especialización', 'Cursos de especialización de FP a los que da acceso tu título', 'Máster de Formación Profesional (si es de grado superior)'],
          ['Otro ciclo de FP', 'Por ejemplo, otros ciclos de Sanidad: Radioterapia y Dosimetría, Laboratorio Clínico y Biomédico, Anatomía Patológica y Citodiagnóstico…', 'Otro título de Técnico Superior, con posibilidad de convalidar módulos'],
          ['Universidad', 'Ámbitos relacionados: Biología y genética, Bioquímica y biotecnología, Ciencias biomédicas, Ciencias medioambientales y ecología, Enfermería, Farmacia, Fisioterapia, podología, nutrición y dietética, terapia ocupacional, óptica y optometría y logopedia, Medicina y odontología, Veterinaria', 'Grado universitario, con posibilidad de reconocimiento de créditos'],
          ['Europa', 'Suplemento Europass de tu título en español e inglés', 'Tu título se entiende mejor en otros países']
        ] },
        { t: 'p', x: '<span class="small muted">Fuente: ficha del título de Técnico Superior en Imagen para el Diagnóstico y Medicina Nuclear en TodoFP (Ministerio de Educación, Formación Profesional y Deportes). Comprueba siempre la información vigente.</span>' },
        { t: 'h', x: 'Cuatro recorridos posibles (ejemplos)' },
        { t: 'flujo', rutas: [
          { b: 'Especializarse', pasos: ['1.º y 2.º del ciclo', 'Título de Técnico Superior', 'Curso de especialización de grado superior', 'Máster de FP'] },
          { b: 'Ampliar el perfil', pasos: ['Título de Técnico Superior', 'Ciclo de Radioterapia y Dosimetría, con convalidaciones', 'Dos títulos de Sanidad'] },
          { b: 'Ir a la universidad', pasos: ['Título de Técnico Superior', 'Parte voluntaria de la prueba de acceso (para subir nota)', 'Grado en Enfermería o en Ciencias Biomédicas, por ejemplo'] },
          { b: 'Trabajar y acreditar', pasos: ['Título de Técnico Superior', 'Empleo en una unidad de imagen', 'Formación continua', 'Nuevas competencias reconocidas'] }
        ] },
        { t: 'act', id: 'caminos', h: '¿Qué camino le conviene a cada persona?', ce: ['i'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas2', t: 'clas', cats: ['Formación continua', 'Curso de especialización', 'Otro ciclo de grado superior', 'Grado universitario', 'Acreditación de competencias', 'Formación en Europa'], items: [
              { x: 'Marta quiere profundizar en un campo emergente de su sector sin empezar otro ciclo completo.', ok: 1, fb: 'Los cursos de especialización son formación complementaria para quien ya tiene un título de FP.' },
              { x: 'Iván quiere ser enfermero.', ok: 3, fb: 'Enfermería es un grado universitario, y su título de Técnico Superior le da acceso.' },
              { x: 'Sara quiere trabajar también en radioterapia y aprovechar los módulos que ya tiene aprobados.', ok: 2, fb: 'Puede cursar Radioterapia y Dosimetría y convalidar módulos.' },
              { x: 'Ana lleva años trabajando en un laboratorio sin título y quiere que se reconozca lo que sabe.', ok: 4, fb: 'El procedimiento de acreditación reconoce las competencias adquiridas por la experiencia.' },
              { x: 'Diego quiere hacer parte de su formación en un hospital de otro país europeo.', ok: 5, fb: 'Erasmus+ financia formación y prácticas en otros países europeos.' },
              { x: 'Lola ya trabaja y tiene que ponerse al día con un equipo nuevo de resonancia.', ok: 0, fb: 'La formación continua le permite actualizarse sin dejar su trabajo.' }
            ] }
          ] },
        { t: 'links', b: 'Fuentes oficiales para tu búsqueda', items: [
          { u: 'https://www.todofp.es/que-estudiar/familias-profesionales/sanidad/imagen-diagnostico-medicina-nuclear.html', x: 'TodoFP: tu título', d: 'Requisitos, salidas, «Seguir estudiando» y suplemento Europass.' },
          { u: 'https://www.todofp.es/que-estudiar/grados-e/curso-especializacion.html', x: 'TodoFP: cursos de especialización', d: 'Qué cursos hay y qué título piden para entrar.' },
          { u: 'https://www.todofp.es/que-estudiar/familias-profesionales/sanidad.html', x: 'TodoFP: ciclos de la familia de Sanidad', d: 'Todos los ciclos de grado medio y superior de tu familia.' },
          { u: 'https://www.juntadeandalucia.es/educacion/portales/web/formacion-profesional-andaluza', x: 'FP andaluza (Junta de Andalucía)', d: 'Oferta de ciclos y cursos en Andalucía, centros y admisión.' },
          { u: 'https://www.juntadeandalucia.es/economiaconocimientoempresasyuniversidad/sguit/', x: 'Distrito Único Andaluz', d: 'Acceso y admisión a las universidades públicas andaluzas.' },
          { u: 'https://www.juntadeandalucia.es/educacion/portales/web/iacp', x: 'Instituto Andaluz de Cualificaciones Profesionales', d: 'Acreditación de competencias profesionales.' },
          { u: 'https://erasmus-plus.ec.europa.eu/es', x: 'Erasmus+', d: 'Formación y prácticas en otros países europeos.' },
          { u: 'https://europass.europa.eu/es', x: 'Europass', d: 'Currículum europeo, idiomas y suplemento al título.' }
        ] },
        { t: 'act', id: 'busqueda', h: 'Búsqueda guiada', ce: ['i'], modo: 'Individual o en pareja · 30 min',
          x: '<p>Usa las fuentes oficiales de arriba. Copia los datos con tus palabras y anota de dónde los has sacado.</p>',
          campos: [
            { k: 'b_seguir', t: 'area', l: 'Según TodoFP, ¿qué opciones tienes para seguir estudiando con tu título? Nombra al menos tres.', rows: 3 },
            { k: 'b_fp', t: 'area', l: 'Elige un curso de especialización o un ciclo de la familia que te interese: ¿qué requisitos de acceso tiene y dónde se imparte en Andalucía?', rows: 3 },
            { k: 'b_uni', t: 'area', l: 'Si te interesa la universidad: ¿qué grado y en qué universidad andaluza? ¿Cómo podrías mejorar tu nota de admisión? Si no te interesa, explica por qué.', rows: 3 },
            { k: 'b_fuentes', t: 'area', l: 'Fuentes que has consultado (enlaces)', rows: 2, ph: 'https://…' }
          ] },
        { t: 'act', id: 'itins', h: 'Mis dos itinerarios', ce: ['i'], modo: 'Individual · 25 min',
          x: '<p>Elige dos itinerarios que te interesen de verdad y descríbelos. Puedes añadir un tercero si dudas.</p>',
          campos: [
            { k: 'itins', t: 'filas', l: 'Mis itinerarios', item: 'Itinerario', min: 2, max: 3, cols: [
              { k: 'tipo', l: 'Camino', t: 'sel', ops: ['Trabajar y formarme de forma continua', 'Curso de especialización', 'Otro ciclo de grado superior', 'Grado universitario', 'Acreditación de competencias', 'Formación o prácticas en Europa', 'Otro'] },
              { k: 'que', l: 'Qué estudio o hago, y dónde', ph: 'Ej.: Grado en Enfermería en la Universidad de Jaén' },
              { k: 'pasos', l: 'Pasos para llegar', t: 'area', ancho: true },
              { k: 'req', l: 'Requisitos de acceso y duración', t: 'area', ancho: true },
              { k: 'por', l: 'Por qué encaja con mis competencias e intereses', t: 'area', ancho: true },
              { k: 'fuente', l: 'Fuente consultada', ph: 'https://…', ancho: true }
            ] }
          ] },
        { t: 'vista', v: 'mapaIt', doc: true },
        { t: 'act', id: 'eleccion', h: 'Mi elección de hoy', ce: ['i'], modo: 'Individual · 10 min',
          campos: [
            { k: 'eleccion', t: 'area', l: 'Si tuvieras que decidir hoy, ¿cuál de tus itinerarios elegirías y por qué?', help: 'Relaciónalo con tus expectativas del paso 3.', min: 50, rows: 4 }
          ] }
      ]
    },

    /* ---------------- PASO 5 ---------------- */
    {
      id: 'plan', t: 'Mi hoja de ruta', d: 'Acciones concretas, comprobación de lo aprendido y autoevaluación.', ce: ['g', 'h', 'i'], tiempo: '1 sesión',
      intro: 'El autoconocimiento sirve de poco si no termina en acciones. Convierte lo que has descubierto en una hoja de ruta y comprueba lo que has aprendido.',
      bloques: [
        { t: 'act', id: 'ruta', h: 'Mi hoja de ruta para la inserción profesional', ce: ['g', 'i'], modo: 'Individual · 20 min',
          x: '<p>Escribe entre tres y cinco acciones. Cada una debe acercarte a una de tus expectativas o a uno de tus itinerarios. Incluye al menos una para mejorar una <b>hard skill</b> y otra para una <b>soft skill</b>.</p>',
          campos: [
            { k: 'acciones', t: 'filas', l: 'Mis acciones', item: 'Acción', min: 3, max: 5, cols: [
              { k: 'que', l: 'Qué voy a hacer', ph: 'Ej.: Pedir información de un curso de especialización' },
              { k: 'sk', l: 'Qué mejora', t: 'sel', ops: ['Una hard skill', 'Una soft skill', 'Las dos', 'Otro objetivo'] },
              { k: 'meta', l: 'Para qué meta o itinerario', ph: 'Ej.: Especializarme' },
              { k: 'cuando', l: 'Plazo', ph: 'Ej.: Antes de terminar 1.º' },
              { k: 'como', l: 'Cómo sabré que lo he hecho', ph: 'Ej.: Tengo los requisitos y el centro anotados' }
            ] }
          ] },
        { t: 'act', id: 'test', h: 'Comprueba lo que sabes', ce: ['g', 'h', 'i'], modo: 'Individual · 10 min',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: 'Saber colocar con precisión a un paciente para una radiografía es…', ops: ['Una hard skill', 'Una soft skill', 'Un valor', 'Un interés'], ok: 0, fb: 'Es una hard skill: una destreza técnica que se aprende con formación y práctica, y se puede observar y medir.' },
              { q: 'Escuchar a un paciente asustado y explicarle la prueba con calma es…', ops: ['Una hard skill', 'Una soft skill', 'Un valor', 'Una aptitud'], ok: 1, fb: 'Es una soft skill: comunicación e inteligencia emocional. Se demuestra con ejemplos concretos.' },
              { q: '«Para mí es importante ayudar a otras personas» es…', ops: ['Una soft skill', 'Una hard skill', 'Un valor', 'Una destreza'], ok: 2, fb: 'Es un valor: dice lo que te importa, no lo que sabes hacer. La soft skill relacionada sería, por ejemplo, saber escuchar.' },
              { q: 'En un DAFO personal, «se abren puestos para una técnica de imagen nueva en mi provincia» sería…', ops: ['Una fortaleza', 'Una debilidad', 'Una oportunidad', 'Una amenaza'], ok: 2, fb: 'Es un factor externo y favorable: una oportunidad.' },
              { q: 'Un hito tiene valor profesionalizador cuando…', ops: ['Fue un éxito reconocido públicamente', 'Lo puedes conectar con una competencia útil para el trabajo y demostrarla', 'Ocurrió en un empleo con contrato', 'Aparece en tu expediente académico'], ok: 1, fb: 'Lo importante es la competencia que te aportó y que puedas demostrarla. Un fracaso superado también cuenta.' },
              { q: '¿Qué título obtienes al superar un curso de especialización de grado superior?', ops: ['Técnico Especialista', 'Máster de Formación Profesional', 'Grado universitario', 'Ninguno: es un curso libre'], ok: 1, fb: 'Según TodoFP, los de grado superior conducen al Máster de Formación Profesional; los de grado medio, al título de Técnico Especialista.' },
              { q: 'Con el título de Técnico Superior quieres estudiar un grado universitario. ¿Qué es cierto?', ops: ['Necesitas aprobar antes el Bachillerato', 'Puedes acceder con tu título y, si quieres, subir tu nota de admisión con la parte voluntaria de la prueba de acceso', 'Solo puedes acceder a grados de tu misma familia profesional', 'Tienes que hacer antes un curso de especialización'], ok: 1, fb: 'El título de Técnico Superior da acceso a la universidad. La parte voluntaria de la prueba sirve para mejorar la nota de admisión.' },
              { q: '¿Cuál de estas metas es SMART?', ops: ['Quiero ser un buen técnico', 'Quiero aprender mucho de resonancia', 'Terminar un curso de inglés sanitario de 40 horas antes de empezar la formación en empresa', 'Algún día trabajaré en Europa'], ok: 2, fb: 'Es específica, medible, alcanzable, relevante y tiene un plazo.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['g', 'h', 'i'], modo: 'Individual · 10 min',
          x: '<p>Valora tu cuaderno con sinceridad. Tu profesora puede usar esta misma rúbrica.</p>',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del cuaderno', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], cierre: 'Anota en tu hoja de ruta qué vas a mejorar.', crit: [
              { c: 'Hard skills y soft skills (CE g)', d: ['Nombro alguna habilidad sin distinguir su tipo', 'Distingo hard skills y soft skills, pero sin pruebas ni ejemplos', 'Identifico mis hard skills y soft skills con una prueba o un ejemplo de cada una', 'Además, las conecto con mis hitos, con las ofertas y con mi hoja de ruta'] },
              { c: 'Expectativas de futuro (CE g)', d: ['Digo dónde me veo, pero sin relacionarlo conmigo', 'Relaciono mis expectativas con alguna competencia o interés', 'Justifico mis expectativas a 1, 3 y 5 años con mis hard skills, soft skills, intereses y las ofertas analizadas', 'Además, las convierto en metas SMART y en acciones concretas'] },
              { c: 'Hitos de mi trayectoria (CE h)', d: ['Enumero hitos sin explicar qué me aportaron', 'Identifico la habilidad que me dieron algunos hitos', 'Cada hito tiene su hard skill o soft skill y cómo demostrarla', 'Además, cuento el hito clave con el método STAR'] },
              { c: 'Itinerarios formativos (CE i)', d: ['Nombro algún itinerario sin investigarlo', 'Describo dos itinerarios con información incompleta', 'Describo dos itinerarios con requisitos, pasos y fuentes oficiales', 'Además, justifico mi elección y la relaciono con mi perfil'] },
              { c: 'Reflexión y presentación', d: ['Respuestas muy breves o incompletas', 'Completo la mayoría de los apartados', 'Respuestas completas, claras y con ejemplos', 'Además, incorporo lo que me aportó la puesta en común'] }
            ] }
          ] }
      ]
    }
  ],

  /* ---------- vistas que se dibujan con las respuestas ---------- */
  vistas: {
    skills: function (R, C) {
      function lista(a, tipo) { return (a || []).filter(function (r) { return r && (r.c || '').trim(); }).map(function (r) { return { n: r.c, d: r.nivel, tipo: tipo }; }); }
      return C.mapaSkills(lista(R.hard, 'Hard').concat(lista(R.soft, 'Soft')), { t: 'Mi mapa de hard skills y soft skills', min: 3 });
    },
    linea: function (R, C) {
      var hs = (R.hitos || []).filter(function (h) { return h && (h.hito || '').trim(); });
      if (!hs.length) return '<div class="note t">Tu línea de vida aparecerá aquí cuando escribas tus hitos.</div>';
      return '<div class="card pad stack"><b style="font-family:var(--sora)">Mi línea de vida</b><ol class="linea">' + hs.map(function (h) {
        return '<li' + (h.peso === 'Muy importante' ? ' class="alta"' : '') + '><span class="y">' + C.esc(h.edad || '') + '</span><b>' + C.esc(h.hito) + '</b>' + (h.tipo ? ' <span class="chip sand">' + C.esc(h.tipo) + '</span>' : '') +
          '<div class="d">' + (h.comp ? C.esc(h.sk || 'Habilidad') + ': ' + C.esc(h.comp) : '') + (h.comp && h.prueba ? ' · ' : '') + (h.prueba ? 'Prueba: ' + C.esc(h.prueba) : '') + '</div></li>';
      }).join('') + '</ol><span class="small muted">Los puntos grandes son los hitos que has marcado como muy importantes.</span></div>';
    },
    mapaIt: function (R, C) {
      var its = (R.itins || []).filter(function (r) { return r && ((r.tipo || '').trim() || (r.que || '').trim()); });
      if (!its.length) return '<div class="note t">Tu mapa de itinerarios aparecerá aquí cuando describas tus opciones.</div>';
      return '<div class="card pad stack"><b style="font-family:var(--sora)">Mi mapa de itinerarios</b><div class="flujo">' + its.map(function (r, i) {
        return '<div class="ruta"><b>Opción ' + (i + 1) + (r.tipo ? ': ' + C.esc(r.tipo) : '') + '</b><span class="paso">Hoy: 1.º de Imagen para el Diagnóstico y Medicina Nuclear</span><span class="fl" aria-hidden="true">→</span><span class="paso">Título de Técnico Superior</span><span class="fl" aria-hidden="true">→</span><span class="paso meta">' + C.esc(r.que || r.tipo) + '</span>' +
          (r.por ? '<span class="small muted" style="flex:1 1 100%">Por qué: ' + C.esc(r.por) + '</span>' : '') + '</div>';
      }).join('') + '</div></div>';
    }
  },

  fuentes: [
    { u: 'https://www.todofp.es/que-estudiar/familias-profesionales/sanidad/imagen-diagnostico-medicina-nuclear.html', x: 'TodoFP: Técnico Superior en Imagen para el Diagnóstico y Medicina Nuclear', d: 'salidas profesionales, «Seguir estudiando» y suplemento Europass' },
    { u: 'https://www.todofp.es/que-estudiar/grados-e.html', x: 'TodoFP: Grados E, cursos de especialización', d: 'títulos de Técnico Especialista y Máster de Formación Profesional' },
    { u: 'https://www.todofp.es/que-estudiar/familias-profesionales/sanidad.html', x: 'TodoFP: familia profesional de Sanidad' },
    { u: 'https://www.juntadeandalucia.es/educacion/portales/web/formacion-profesional-andaluza', x: 'Junta de Andalucía: FP andaluza' },
    { u: 'https://www.juntadeandalucia.es/economiaconocimientoempresasyuniversidad/sguit/', x: 'Junta de Andalucía: Distrito Único Andaluz' },
    { u: 'https://www.juntadeandalucia.es/educacion/portales/web/iacp', x: 'Instituto Andaluz de Cualificaciones Profesionales', d: 'procedimiento permanente de acreditación de competencias' },
    { u: 'https://www.sspa.juntadeandalucia.es/servicioandaluzdesalud/profesionales/ofertas-de-empleo', x: 'Servicio Andaluz de Salud: ofertas de empleo' },
    { u: 'https://erasmus-plus.ec.europa.eu/es', x: 'Comisión Europea: Erasmus+' },
    { u: 'https://europass.europa.eu/es', x: 'Comisión Europea: Europass' },
    { u: 'https://eures.europa.eu/index_es', x: 'Comisión Europea: EURES' }
  ],

  docente:
    '<p><b>Módulo y unidad:</b> IPE I, UD 8 «Autoconocimiento profesional y plan de acción». RA 4, CE g, h e i.</p>' +
    '<p><b>Evidencias que genera:</b> inventario de hard skills y soft skills con pruebas; ficha de expectativas a 1, 3 y 5 años justificada con esas habilidades e intereses y contrastada con dos ofertas reales (CE g); línea de vida comentada con la tabla hito, competencia y prueba (CE h); mapa de itinerarios con dos opciones justificadas y sus fuentes (CE i).</p>' +
    '<p><b>Relación con la programación:</b> desarrolla la actividad «Línea de vida profesional» (CE h) y la búsqueda en TodoFP de la actividad 10 (CE i), y aplica los contenidos de intereses, IKIGAI, competencias, metas, DAFO y CAME e itinerario profesional.</p>' +
    '<p><b>Hard skills y soft skills:</b> son el hilo conductor del cuaderno. Se identifican en el paso 1, se buscan en la línea de vida y en las ofertas, y se trabajan en la hoja de ruta. El cuaderno equipara las hard skills con los conocimientos y destrezas técnicas, y las soft skills con las competencias personales y sociales, en línea con la programación: «trabajadores flexibles que combinen conocimientos técnicos y habilidades sociales». Los valores se tratan aparte, como lo que el alumno o alumna considera importante en un trabajo.</p>' +
    '<p><b>Instrumentos sugeridos:</b> la rúbrica del paso 5 (autoevaluación y heteroevaluación) y el PDF del cuaderno como pieza del portfolio.</p>' +
    '<p><b>Organización orientativa:</b> entre cuatro y seis sesiones. El paso 3 incluye una puesta en común en pareja.</p>' +
    '<p><b>Privacidad:</b> las respuestas solo se guardan en el navegador del alumno o alumna; la entrega es el PDF en Classroom.</p>'
};
