/* Tema interactivo · IPE I · UD 7 «Mi sector profesional»
   RA 1, CE a, b, c. Contenidos de la programación didáctica de IPE I, contrastados con la unidad equivalente del libro del módulo.
   El perfil del título (entorno profesional, ocupaciones, cualificación, competencias y prospectiva) se ha comprobado en el
   Real Decreto 770/2014 (BOE). Textos, casos y actividades originales. Personas ficticias.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
window.CDATOS = {
  id: 'sector-profesional',
  modulo: { k: 'ipe1', nombre: 'IPE I', largo: 'Itinerario personal para la empleabilidad I', color: '#1F5BC4', dark: '#17479B', t: '#E6EEFB', t2: '#D3E1F8' },
  ud: { n: 7, t: 'Mi sector profesional', tab: 'aprende' },
  titulo: 'Tema interactivo: tu sector, tus salidas y tus competencias',
  tipo: 'Tema interactivo',
  icono: 'compass',
  lema: 'Dónde trabaja un técnico superior en Imagen para el Diagnóstico y Medicina Nuclear, qué pide hoy el mercado, en qué se diferencia el empleo público del privado y qué habilidades duras y blandas necesitas desarrollar.',
  ra: { n: 1, x: 'Distingue las características del sector productivo y define los puestos de trabajo relacionándolos con las competencias profesionales expresadas en el título.' },
  ce: [
    { l: 'a', x: 'Se han analizado las principales oportunidades de empleo y de inserción laboral en el sector profesional, identificando las posibilidades de empleo y analizado sus requerimientos actuales para el perfil profesional.' },
    { l: 'b', x: 'Se ha comparado los diferentes requerimientos exigidos por el mercado laboral con las exigencias para el trabajo en la función pública relacionados con el sector privado.' },
    { l: 'c', x: 'Se ha reflexionado sobre las actitudes y aptitudes requeridas actualmente para la actividad profesional relacionadas con el título, así como las competencias personales y sociales más relevantes para el sector identificando nuestra zona de desarrollo próximo.' }
  ],
  entrega: {
    t: 'Tu tema en PDF',
    x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Reúne tu análisis de ofertas reales, la comparación entre empleo público y privado y tu mapa de competencias con tu zona de desarrollo próximo.'
  },
  privacidad: 'Cuando copies ofertas de empleo, no incluyas nombres ni teléfonos de personas de contacto.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'sector', t: 'Tu sector y tus salidas', d: 'Dónde se trabaja con tu título, en qué puestos y hacia dónde va el sector.', ce: ['a'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Tu título pertenece a la familia profesional de <b>Sanidad</b>. Su <b>competencia general</b> resume lo que sabrás hacer: obtener imágenes y registros del cuerpo humano con fines diagnósticos o terapéuticos, a partir de la prescripción médica, con equipos de diagnóstico por imagen y de medicina nuclear, atendiendo al paciente y aplicando protocolos de protección radiológica y de calidad.' },
        { t: 'h', x: 'Dónde se trabaja' },
        { t: 'claves', items: [
          { ic: 'heart', b: 'Sanidad pública y privada', p: 'Servicios de radiodiagnóstico y de medicina nuclear de hospitales, centros de especialidades, clínicas y mutuas.' },
          { ic: 'search', b: 'Investigación y medicina legal', p: 'Centros de investigación e institutos de medicina legal o anatómico-forenses.' },
          { ic: 'users', b: 'Veterinaria', p: 'Centros veterinarios y de experimentación animal.' },
          { ic: 'brief', b: 'Empresas del sector', p: 'Delegaciones comerciales de productos hospitalarios y farmacéuticos y técnicos de aplicaciones de equipos de electromedicina.' }
        ] },
        { t: 'p', x: 'Se trabaja bajo la supervisión del médico especialista y del supervisor de la instalación. Para trabajar con material radiactivo (medicina nuclear) hace falta además la <b>licencia de operador</b> que concede el Consejo de Seguridad Nuclear.' },
        { t: 'h', x: 'Puestos más relevantes' },
        { t: 'lista', items: ['Técnico/a superior en imagen para el diagnóstico.', 'Técnico/a especialista en radiodiagnóstico.', 'Técnico/a especialista en medicina nuclear.', 'Personal técnico en equipos de radioelectrología médica.', 'Personal técnico en protección radiológica.', 'Personal técnico en radiología de investigación y experimentación.', 'Delegado/a comercial de productos hospitalarios y farmacéuticos.'] },
        { t: 'h', x: 'Tu cualificación profesional' },
        { t: 'p', x: 'El título incluye completa la cualificación <b>Imagen para el diagnóstico</b> del Catálogo Nacional de Cualificaciones Profesionales. Cada una de sus <b>unidades de competencia</b> es un bloque de trabajo que puedes acreditar: gestionar el área técnica, preparar al paciente, obtener imágenes con radiología simple, con contraste e intervencionista, con TAC (y colaborar en ecografías), con resonancia magnética, con gammagrafía y SPECT, con PET, colaborar en tratamientos de medicina nuclear y aplicar la protección radiológica.' },
        { t: 'h', x: 'Hacia dónde va el sector' },
        { t: 'claves', items: [
          { ic: 'cpu', b: 'Imagen digital y en red', p: 'Sistemas de archivo y comunicación de imágenes (PACS), informes a distancia (telerradiología) e historia clínica digital.' },
          { ic: 'layers', b: 'Técnicas híbridas y 3D', p: 'Fusión de imágenes (PET-TAC, SPECT-TAC), reconstrucciones en 3D y 4D.' },
          { ic: 'target', b: 'Más intervencionismo y cribado', p: 'Más imagen en quirófano, biopsias guiadas y programas de diagnóstico precoz.' },
          { ic: 'bulb', b: 'Inteligencia artificial', p: 'Herramientas que ayudan a detectar hallazgos y a optimizar la dosis: el técnico debe saber usarlas con criterio.' }
        ] },
        { t: 'act', id: 'salidas', h: '¿Encaja con tu título?', ce: ['a'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_sal', t: 'clas', cats: ['Salida propia del título', 'Necesita otra titulación'], items: [
              { x: 'Técnico/a de TAC en un hospital comarcal.', ok: 0, fb: 'Obtener imágenes con TAC es una unidad de competencia del título.' },
              { x: 'Técnico/a de aplicaciones de una empresa de equipos de resonancia.', ok: 0, fb: 'Las empresas de electromedicina contratan técnicos de aplicaciones.' },
              { x: 'Médico/a radiólogo/a que firma los informes.', ok: 1, fb: 'Informar las pruebas es del médico especialista.' },
              { x: 'Técnico/a en un hospital veterinario con equipo de rayos X.', ok: 0, fb: 'El título incluye los centros veterinarios.' },
              { x: 'Enfermero/a de la unidad de hemodinámica.', ok: 1, fb: 'Es una profesión con titulación universitaria propia.' },
              { x: 'Técnico/a en un instituto de medicina legal.', ok: 0, fb: 'Es uno de los entornos del título.' },
              { x: 'Técnico/a de radioterapia que administra tratamientos.', ok: 1, fb: 'Es otro título de técnico superior (Radioterapia y Dosimetría), aunque comparte parte de la formación.' }
            ] }
          ] }
      ]
    },
    /* ---------------- PASO 2 ---------------- */
    {
      id: 'ofertas', t: 'Qué pide hoy el mercado', d: 'Analiza ofertas reales y descubre los requisitos actuales para tu perfil.', ce: ['a'], tiempo: '1 o 2 sesiones',
      bloques: [
        { t: 'p', x: 'Las ofertas de empleo te dicen qué se pide <b>ahora</b>. Fíjate en cuatro tipos de requisitos:' },
        { t: 'tabla', cab: ['Requisito', 'Ejemplos en tu sector'], filas: [
          ['Titulación y acreditaciones', 'Título de técnico superior; licencia de operador del CSN en medicina nuclear; colegiación, si la piden.'],
          ['Experiencia y técnicas', 'Experiencia en TAC, resonancia, mamografía, intervencionismo o PET; manejo de PACS y RIS; modelos concretos de equipos.'],
          ['Condiciones', 'Turnos de mañana, tarde y noche, guardias, fines de semana, sustituciones, desplazamiento entre centros.'],
          ['Competencias personales y sociales', 'Trato con pacientes, trabajo en equipo, responsabilidad, gestión del estrés, idiomas, aprendizaje continuo.']
        ] },
        { t: 'h', x: 'Dónde buscar' },
        { t: 'lista', items: ['Bolsas de empleo de los servicios públicos de salud (en Andalucía, la Bolsa Única del SAS) y ofertas de empleo público en los boletines oficiales.', 'Portales de empleo generales y especializados en sanidad.', 'Páginas de «trabaja con nosotros» de hospitales privados, grupos de diagnóstico y empresas de electromedicina.', 'Servicio Andaluz de Empleo y red EURES, si te interesa trabajar en Europa.', 'Tu centro de formación en empresa: muchas contrataciones empiezan ahí.'] },
        { t: 'act', id: 'analiza', h: 'Analiza tres ofertas reales', ce: ['a'], modo: 'Individual · 40 min',
          x: '<p>Busca tres ofertas actuales para tu perfil: al menos una pública y una privada. Copia solo los datos del puesto.</p>',
          campos: [
            { k: 'ofertas', t: 'filas', l: 'Tus ofertas', item: 'Oferta', min: 3, max: 5,
              cols: [
                { k: 'tipo', l: 'Tipo', t: 'sel', ops: ['Pública (bolsa u oposición)', 'Privada', 'Empresa del sector (no asistencial)', 'En otro país'] },
                { k: 'puesto', l: 'Puesto y lugar', ph: 'Ej.: técnico de resonancia, Jaén' },
                { k: 'req', l: 'Titulación y experiencia que pide', ph: 'Requisitos' },
                { k: 'tec', l: 'Técnicas o equipos', ph: 'TAC, RM, PACS…' },
                { k: 'soft', l: 'Competencias personales y sociales', ph: 'Las que menciona' },
                { k: 'cond', l: 'Condiciones', ph: 'Contrato, jornada, turnos' }
              ] },
            { k: 'conclusion', t: 'area', l: '¿Qué requisitos se repiten? ¿Cuáles ya cumples y cuáles no? ¿Qué te ha sorprendido?', rows: 5, min: 60 }
          ] }
      ]
    },
    /* ---------------- PASO 3 ---------------- */
    {
      id: 'publico-privado', t: 'Empleo público y empleo privado', d: 'Cómo se accede a cada uno y qué se exige en cada caso.', ce: ['b'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Una parte muy importante de tu sector es <b>pública</b>: los hospitales y centros del Servicio Andaluz de Salud y de los demás servicios de salud. Las reglas para entrar son muy distintas de las de una empresa privada.' },
        { t: 'h', x: 'Quién trabaja en la Administración' },
        { t: 'claves', items: [
          { ic: 'shield', b: 'Personal funcionario o estatutario fijo', p: 'Ha superado un proceso selectivo y tiene plaza en propiedad. En los servicios de salud se llama personal estatutario.' },
          { ic: 'clock', b: 'Personal interino o temporal', p: 'Cubre plazas vacantes o sustituciones. En sanidad se suele acceder desde las bolsas de empleo.' },
          { ic: 'doc', b: 'Personal laboral', p: 'Con contrato de trabajo, como en una empresa, pero seleccionado por un procedimiento público.' }
        ] },
        { t: 'h', x: 'Cómo se accede' },
        { t: 'tabla', cab: ['Sistema', 'En qué consiste'], filas: [
          ['Oposición', 'Superar pruebas (test, supuestos prácticos) que ordenan a los aspirantes por puntuación.'],
          ['Concurso', 'Valorar los méritos: experiencia, formación, otras titulaciones.'],
          ['Concurso-oposición', 'Las dos fases; la oposición suele ser eliminatoria. Es el sistema habitual en sanidad.'],
          ['Bolsa de empleo', 'Lista ordenada por méritos para contratos temporales. Se puntúa la experiencia, la formación y, a veces, las notas de las oposiciones.']
        ] },
        { t: 'p', x: 'Requisitos generales: nacionalidad española o de otro país de la Unión Europea (y otros casos que fija la ley), tener 16 años y no superar la edad de jubilación, la titulación exigida, la capacidad funcional para el puesto y no haber sido separado del servicio ni estar inhabilitado. La selección respeta los principios de <b>igualdad, mérito, capacidad y publicidad</b>.' },
        { t: 'h', x: 'Frente a frente' },
        { t: 'tabla', cab: ['', 'Empleo público', 'Empleo privado'], filas: [
          ['Cómo te seleccionan', 'Convocatoria pública, pruebas y baremo de méritos.', 'Currículum, entrevista, pruebas prácticas; libertad de la empresa.'],
          ['Qué cuenta más', 'Puntuación objetiva: nota de la oposición, experiencia y formación baremadas.', 'Experiencia, manejo de equipos concretos, actitud en la entrevista y recomendaciones.'],
          ['Tiempo hasta trabajar', 'Largo: convocatorias, exámenes y listas.', 'Rápido: puede ser en días.'],
          ['Estabilidad', 'Alta con plaza fija; variable en interinidades.', 'Depende del contrato y de la empresa.'],
          ['Movilidad y carrera', 'Concursos de traslado, carrera profesional reglada.', 'Ascensos según la empresa; cambiar de empresa es más fácil.'],
          ['Condiciones', 'Fijadas por normas y acuerdos públicos.', 'Fijadas por el convenio colectivo y el contrato.']
        ] },
        { t: 'act', id: 'compara', h: 'Compara los dos caminos', ce: ['b'], modo: 'Individual · 20 min',
          campos: [
            { k: 'test_pp', t: 'test', items: [
              { q: 'Alba quiere trabajar el mes que viene en un hospital público. ¿Qué vía es más realista?', ops: ['Aprobar una oposición', 'Inscribirse y estar bien situada en la bolsa de empleo', 'Enviar el currículum al director', 'Esperar a que la llamen sin inscribirse'], ok: 1, fb: 'Las sustituciones se cubren desde la bolsa; la oposición tarda más.' },
              { q: 'En el concurso-oposición, los méritos (experiencia, cursos)…', ops: ['No cuentan', 'Suman en la fase de concurso', 'Sustituyen al examen', 'Solo cuentan en la empresa privada'], ok: 1, fb: 'La fase de concurso valora los méritos.' },
              { q: 'Hugo entrega su currículum en una clínica privada. ¿Qué es lo que más puede marcar la diferencia?', ops: ['La nota de una oposición', 'Su experiencia con los equipos que usa la clínica y su actitud en la entrevista', 'Su edad', 'Su lugar de nacimiento'], ok: 1, fb: 'La empresa privada elige con libertad, valorando sobre todo experiencia y competencias.' },
              { q: '¿Qué principios rigen la selección en el empleo público?', ops: ['Confianza y recomendación', 'Igualdad, mérito, capacidad y publicidad', 'Antigüedad en la empresa', 'Sorteo'], ok: 1, fb: 'Son los principios de acceso al empleo público.' }
            ] },
            { k: 'eleccion', t: 'area', l: 'Hoy, ¿qué camino te atrae más y por qué? ¿Qué tendrías que hacer en los próximos dos años para tener opciones en ese camino y en el otro?', rows: 5, min: 60 }
          ] }
      ]
    },
    /* ---------------- PASO 4 ---------------- */
    {
      id: 'competencias', t: 'Habilidades duras y blandas', d: 'Aptitudes, actitudes y competencias personales y sociales que pide tu sector, y tu zona de desarrollo próximo.', ce: ['c'], tiempo: '1 o 2 sesiones',
      bloques: [
        { t: 'p', x: 'Para ser competente en un puesto no basta con saber (conocimientos) y saber hacer (destrezas): también hay que <b>saber ser y saber estar</b>. Por eso se distingue entre dos tipos de habilidades:' },
        { t: 'claves', items: [
          { ic: 'tool', b: 'Habilidades duras (hard skills)', p: 'Las competencias técnicas del título: colocar al paciente, elegir los parámetros, obtener una imagen de calidad, preparar un radiofármaco, aplicar la protección radiológica. Se aprenden en los módulos y se pueden medir.' },
          { ic: 'users', b: 'Habilidades blandas (soft skills)', p: 'Las competencias personales y sociales: comunicación con el paciente, empatía, trabajo en equipo, responsabilidad, autonomía, gestión del estrés, adaptación al cambio. Marcan la diferencia entre dos candidatos con la misma formación.' }
        ] },
        { t: 'p', x: 'Dos palabras que se confunden: una <b>aptitud</b> es una capacidad para hacer algo (destreza manual, visión espacial, memoria), que en parte traes y en parte se entrena. Una <b>actitud</b> es tu disposición ante las situaciones (puntualidad, respeto, iniciativa, ganas de aprender) y depende de ti.' },
        { t: 'h', x: 'Las competencias personales y sociales de tu título' },
        { t: 'p', x: 'Tu título enumera, junto a las técnicas, competencias como: adaptarse a nuevas situaciones y mantener actualizados los conocimientos; resolver problemas con iniciativa y autonomía; organizar y coordinar equipos; comunicarse de forma eficaz con iguales, superiores y pacientes; generar entornos seguros; aplicar procedimientos de calidad y accesibilidad; y actuar con responsabilidad y principios éticos.' },
        { t: 'h', x: 'Tu zona de desarrollo próximo' },
        { t: 'p', x: 'La <b>zona de desarrollo próximo</b> es la distancia entre lo que ya haces sola o solo y lo que puedes hacer con la ayuda de alguien con más experiencia (tu tutor de empresa, un compañero, tu profesorado). Es donde más aprendes: si te propones metas que ya dominas no avanzas, y si te propones metas imposibles te frustras.' },
        { t: 'flujo', rutas: [
          { b: 'Tres zonas', pasos: ['Lo que ya hago sin ayuda (zona dominada)', 'Lo que puedo hacer con apoyo: mi zona de desarrollo próximo', 'Lo que aún no puedo hacer ni con ayuda'] }
        ] },
        { t: 'act', id: 'duras-blandas', h: '¿Dura o blanda? ¿Aptitud o actitud?', ce: ['c'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_hs', t: 'clas', cats: ['Habilidad dura (técnica)', 'Habilidad blanda (personal o social)'], items: [
              { x: 'Elegir el protocolo de TAC adecuado a la petición médica.', ok: 0, fb: 'Es una competencia técnica del título.' },
              { x: 'Tranquilizar a un niño antes de una resonancia.', ok: 1, fb: 'Comunicación y empatía.' },
              { x: 'Calcular la actividad de una dosis de radiofármaco.', ok: 0, fb: 'Competencia técnica de medicina nuclear.' },
              { x: 'Avisar al equipo cuando detectas un error en la identificación de un paciente.', ok: 1, fb: 'Responsabilidad y trabajo en equipo.' },
              { x: 'Mantener la calma en una urgencia con varios pacientes esperando.', ok: 1, fb: 'Gestión del estrés.' },
              { x: 'Procesar y enviar las imágenes al PACS.', ok: 0, fb: 'Competencia técnica.' },
              { x: 'Aprender por tu cuenta el manejo de un equipo nuevo.', ok: 1, fb: 'Adaptación al cambio y aprendizaje continuo.' }
            ] }
          ] },
        { t: 'act', id: 'zdp', h: 'Tu mapa de competencias', ce: ['c'], modo: 'Individual · 30 min',
          campos: [
            { k: 'escala_soft', t: 'escala', l: 'Valora hoy tus habilidades blandas', niv: ['Me cuesta mucho', 'Me cuesta', 'Bien', 'Es mi punto fuerte'], items: ['Comunicación con pacientes', 'Trabajo en equipo', 'Responsabilidad y puntualidad', 'Gestión del estrés', 'Iniciativa y autonomía', 'Adaptación al cambio', 'Aprender por mi cuenta'] },
            { k: 'mapa', t: 'filas', l: 'Tu zona de desarrollo próximo', item: 'Competencia', min: 3, max: 6,
              help: 'Elige competencias duras y blandas. Para cada una, di en qué zona está hoy y quién o qué te puede ayudar a avanzar.',
              cols: [
                { k: 'comp', l: 'Competencia', ph: 'Ej.: colocar al paciente en una proyección lateral de columna' },
                { k: 'tipo', l: 'Tipo', t: 'sel', ops: ['Dura', 'Blanda'] },
                { k: 'zona', l: 'Zona hoy', t: 'sel', ops: ['Ya la domino', 'Con ayuda (zona de desarrollo próximo)', 'Aún no'] },
                { k: 'apoyo', l: 'Quién o qué me ayuda', ph: 'Tutor, prácticas, curso…' }
              ] },
            { k: 'reflexion', t: 'area', l: 'Compara tu mapa con las ofertas que analizaste. ¿Qué actitudes y aptitudes te pide el sector que aún debes trabajar? ¿Cuál será la primera?', rows: 5, min: 60 }
          ] }
      ]
    },
    /* ---------------- PASO 5 ---------------- */
    {
      id: 'comprueba', t: 'Caso final y comprueba lo aprendido', d: 'Un caso que reúne todo el tema, diez preguntas y tu autoevaluación.', ce: ['a', 'b', 'c'], tiempo: '1 sesión',
      bloques: [
        { t: 'nota', tipo: 't', b: 'Caso ficticio.', x: 'Las personas no existen.' },
        { t: 'p', x: '<b>Alba e Hizan</b> terminan el ciclo. Alba ha hecho la formación en empresa en un hospital público y le encanta el TAC, pero no sabe si apuntarse a la bolsa o preparar oposiciones. Hizan ha estado en una clínica privada con resonancia de última generación; técnicamente es muy bueno, pero su tutor le ha dicho que «tiene que mejorar el trato con los pacientes y avisar antes cuando no sabe algo». Los dos han visto una oferta de una empresa de electromedicina que busca técnicos de aplicaciones con inglés y disponibilidad para viajar.' },
        { t: 'act', id: 'casofinal', h: 'Analiza el caso', ce: ['a', 'b', 'c'], modo: 'En pareja · 30 min',
          campos: [
            { k: 'c1', t: 'area', l: '¿Qué oportunidades de empleo tienen Alba y Hizan en su sector y qué requisitos les pedirá cada una? (CE a)', rows: 4, min: 40 },
            { k: 'c2', t: 'area', l: 'Explica a Alba las diferencias entre la bolsa de empleo y la oposición y qué méritos le conviene sumar. Compáralo con cómo selecciona una clínica privada. (CE b)', rows: 4, min: 40 },
            { k: 'c3', t: 'area', l: '¿Qué habilidades blandas debe trabajar Hizan? Propón dos acciones concretas dentro de su zona de desarrollo próximo. (CE c)', rows: 4, min: 40 }
          ] },
        { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['a', 'b', 'c'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: 'Tu título pertenece a la familia profesional de…', ops: ['Imagen y Sonido', 'Sanidad', 'Electricidad y Electrónica', 'Servicios Socioculturales'], ok: 1, fb: 'Familia profesional de Sanidad.' },
              { q: '¿Cuál de estos entornos NO es propio de tu título?', ops: ['Un centro veterinario', 'Un instituto de medicina legal', 'Un laboratorio de análisis clínicos sin equipos de imagen', 'Una empresa de electromedicina'], ok: 2, fb: 'El análisis clínico es de otro título.' },
              { q: 'Para trabajar con material radiactivo en medicina nuclear se necesita además…', ops: ['Carné de conducir', 'La licencia de operador del Consejo de Seguridad Nuclear', 'Un máster', 'Nada más'], ok: 1, fb: 'La concede el CSN.' },
              { q: 'Los sistemas PACS sirven para…', ops: ['Calcular la nómina', 'Archivar y comunicar imágenes médicas', 'Medir la dosis del paciente', 'Programar turnos'], ok: 1, fb: 'Archivo y comunicación de imágenes.' },
              { q: 'El sistema de acceso más habitual en la sanidad pública es…', ops: ['La entrevista', 'El concurso-oposición', 'El sorteo', 'La recomendación'], ok: 1, fb: 'Combina pruebas y méritos.' },
              { q: 'Las bolsas de empleo público sirven para…', ops: ['Cubrir plazas temporales', 'Dar plazas fijas sin examen', 'Contratar a directivos', 'Elegir delegados'], ok: 0, fb: 'Interinidades y sustituciones.' },
              { q: 'En la empresa privada la selección…', ops: ['Es libre, con currículum, entrevista y pruebas', 'Exige siempre oposición', 'La hace el SEPE', 'Se publica en el BOE'], ok: 0, fb: 'La empresa elige con libertad, sin discriminar.' },
              { q: 'Calmar a un paciente con claustrofobia antes de una resonancia es una habilidad…', ops: ['Dura', 'Blanda', 'Física', 'Administrativa'], ok: 1, fb: 'Comunicación y empatía.' },
              { q: 'La puntualidad y las ganas de aprender son…', ops: ['Aptitudes', 'Actitudes', 'Titulaciones', 'Unidades de competencia'], ok: 1, fb: 'Son disposiciones que dependen de ti.' },
              { q: 'Tu zona de desarrollo próximo es…', ops: ['Lo que ya dominas', 'Lo que puedes hacer con la ayuda de alguien con más experiencia', 'Lo que nunca podrás hacer', 'Tu lugar de trabajo'], ok: 1, fb: 'Es donde más aprendes.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['a', 'b', 'c'], modo: 'Individual · 5 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
              { c: 'Oportunidades y requisitos del sector (CE a)', d: ['Nombro algún puesto', 'Identifico entornos y puestos del título', 'Analizo ofertas reales y sus requisitos', 'Además, relaciono los requisitos con la evolución del sector'] },
              { c: 'Empleo público y privado (CE b)', d: ['Sé que existen', 'Describo los sistemas de acceso', 'Comparo requisitos y procesos de los dos', 'Además, planifico cómo prepararme para ambos'] },
              { c: 'Actitudes, aptitudes y zona de desarrollo próximo (CE c)', d: ['Confundo los conceptos', 'Distingo habilidades duras y blandas', 'Identifico mis competencias y mi zona de desarrollo próximo', 'Además, propongo acciones concretas para avanzar'] }
            ] }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.boe.es/eli/es/rd/2014/09/12/770', x: 'Real Decreto 770/2014: título de Técnico Superior en Imagen para el Diagnóstico y Medicina Nuclear (BOE)', d: 'entorno profesional, ocupaciones, cualificación, competencias y prospectiva' },
    { u: 'https://www.todofp.es/', x: 'TodoFP (Ministerio de Educación, Formación Profesional y Deportes)', d: 'perfil de los títulos de FP' },
    { u: 'https://incual.educacion.gob.es/', x: 'Instituto Nacional de las Cualificaciones (INCUAL)', d: 'Catálogo Nacional de Cualificaciones Profesionales' },
    { u: 'https://www.sspa.juntadeandalucia.es/servicioandaluzdesalud/profesionales/ofertas-de-empleo', x: 'Servicio Andaluz de Salud: ofertas de empleo y bolsa', d: 'empleo público sanitario en Andalucía' },
    { u: 'https://www.csn.es/', x: 'Consejo de Seguridad Nuclear (CSN)', d: 'licencias de personal' }
  ],
  docente: '<p>Tema interactivo para los CE a, b y c del RA 1 (UD 7). Sigue los contenidos de la programación: el sector del título, sus cualificaciones, requisitos del mercado, empleo público y privado, competencias personales y sociales y autoanálisis aplicado al sector.</p><p>El perfil del título se ha tomado del Real Decreto 770/2014 (comprobado en el BOE). No se indica el grupo de clasificación del personal técnico en la sanidad pública porque depende de cada convocatoria y ha estado en revisión. El paso 2 pide analizar ofertas reales: conviene revisar con el grupo qué portales usar.</p><p>Evidencias: CE a, pasos 1 y 2; CE b, paso 3; CE c, paso 4; y el caso final del paso 5 para los tres.</p>'
};
