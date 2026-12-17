/* Tema interactivo · IPE I · UD 2 «Factores de riesgo y su prevención»
   RA 2, CE b y c. Contenidos de la programación didáctica de IPE I (1.º Imagen para el Diagnóstico y Medicina Nuclear),
   contrastados con la unidad equivalente del libro del módulo. Textos, casos y actividades originales.
   Normas citadas por su nombre y comprobadas en el BOE (diciembre de 2026).
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
window.CDATOS = {
  id: 'factores-riesgo',
  modulo: { k: 'ipe1', nombre: 'IPE I', largo: 'Itinerario personal para la empleabilidad I', color: '#1F5BC4', dark: '#17479B', t: '#E6EEFB', t2: '#D3E1F8' },
  ud: { n: 2, t: 'Factores de riesgo y su prevención', tab: 'aprende' },
  titulo: 'Tema interactivo: riesgos, daños y evaluación',
  tipo: 'Tema interactivo',
  icono: 'search',
  lema: 'Los factores de riesgo de tu sector uno a uno, los daños que pueden causar y cómo se evalúan y se controlan en una empresa.',
  ra: { n: 2, x: 'Adquiere las competencias necesarias para el desempeño de las funciones de nivel básico en Prevención de Riesgos Laborales.' },
  ce: [
    { l: 'b', x: 'Se han clasificado y descrito los tipos de daños profesionales, con especial referencia a accidentes de trabajo y enfermedades profesionales, relacionados con el perfil profesional del título.' },
    { l: 'c', x: 'Se ha determinado la evaluación de riesgos en la empresa u organismo equiparado y definido las técnicas de prevención y de protección que deben aplicarse para evitar los daños en su origen y minimizar sus consecuencias.' }
  ],
  entrega: {
    t: 'Tu tema en PDF',
    x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Reúne tu mapa de daños del perfil profesional, la evaluación de riesgos de la sala de medicina nuclear con su planificación y tus respuestas a las actividades de cada factor de riesgo.'
  },
  privacidad: 'No escribas datos de salud tuyos ni de otras personas.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'danos', t: 'Los daños profesionales de tu perfil', d: 'Cómo se clasifican los daños y cuáles son los más habituales en Imagen para el Diagnóstico y Medicina Nuclear.', ce: ['b'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'En la UD 1 viste que los daños derivados del trabajo pueden ser <b>accidentes de trabajo</b>, <b>enfermedades profesionales</b> u <b>otras patologías</b> (fatiga, estrés, insatisfacción). Ahora vas a describirlos con más detalle y a relacionarlos con los riesgos de tu futuro puesto.' },
        { t: 'tabla', cab: ['Tipo de daño', 'Cómo se produce', 'Ejemplos en tu perfil'], filas: [
          ['Accidente de trabajo: lesión por un suceso repentino', 'Caídas, golpes, cortes, pinchazos, atrapamientos, contactos eléctricos, quemaduras, proyección de objetos.', 'Pinchazo con aguja al canalizar una vía; golpe con el brazo del equipo; atrapamiento de la mano con la mesa motorizada; proyectil metálico en la resonancia.'],
          ['Enfermedad profesional: daño progresivo por exposición a un agente del cuadro oficial', 'Exposición repetida a agentes físicos, químicos o biológicos y a cancerígenos.', 'Efectos de las radiaciones ionizantes; infecciones adquiridas en la asistencia; dermatitis por productos de limpieza o guantes.'],
          ['Trastornos musculoesqueléticos', 'Movilización de pacientes, posturas forzadas, peso de los delantales, movimientos repetitivos.', 'Lumbalgia, cervicalgia, tendinitis de hombro o muñeca.'],
          ['Daños de origen psicosocial', 'Turnos, noches, presión asistencial, falta de autonomía, conflictos, agresiones.', 'Estrés, trastornos del sueño, agotamiento profesional («burnout»), ansiedad.'],
          ['Fatiga visual y mental', 'Trabajo prolongado con pantallas y atención sostenida.', 'Ojos secos, dolor de cabeza, errores por cansancio.']
        ] },
        { t: 'h', x: 'Los efectos de las radiaciones ionizantes' },
        { t: 'claves', items: [
          { ic: 'warn', b: 'Efectos deterministas (reacciones tisulares)', p: 'Aparecen a partir de un <b>umbral</b> de dosis y su gravedad aumenta con la dosis: quemaduras en la piel, caída del pelo, cataratas en el cristalino. Con una buena protección no deben llegar a producirse.' },
          { ic: 'chart', b: 'Efectos estocásticos (probabilísticos)', p: 'No tienen umbral: cuanta más dosis, más <b>probabilidad</b> de que aparezcan, aunque no más gravedad. Son el cáncer y los efectos hereditarios. Por eso las dosis se mantienen tan bajas como sea razonablemente posible.' },
          { ic: 'shield', b: 'Embarazo', p: 'La persona trabajadora embarazada debe comunicarlo para que se adapten sus condiciones: el feto es especialmente sensible a la radiación.' }
        ] },
        { t: 'nota', tipo: 'info', b: 'Por qué distinguir los daños.', x: 'Clasificar bien un daño permite elegir la medida preventiva adecuada (un accidente se evita con seguridad; una enfermedad, con higiene y vigilancia de la salud) y determina la protección de la Seguridad Social, que lo estudiarás en la UD 6.' },
        { t: 'act', id: 'mapa', h: 'Relaciona cada riesgo con su daño típico', ce: ['b'], modo: 'Individual · 15 min',
          x: '<p>Elige el daño más probable para cada situación de tu sector.</p>',
          campos: [
            { k: 'clas_mapa', t: 'clas', cats: ['Lesión por accidente', 'Enfermedad profesional', 'Trastorno musculoesquelético', 'Daño psicosocial'], items: [
              { x: 'Exposición continuada a radiación dispersa sin protección durante años.', ok: 1, fb: 'Las radiaciones ionizantes figuran en el cuadro de enfermedades profesionales.' },
              { x: 'Una bombona metálica se cuela en la sala de resonancia y sale despedida.', ok: 0, fb: 'Suceso repentino: puede causar un golpe grave. Es un accidente.' },
              { x: 'Pasar a muchos pacientes al día de la camilla a la mesa sin ayudas mecánicas.', ok: 2, fb: 'El esfuerzo repetido daña la espalda: lumbalgia.' },
              { x: 'Guardias de fin de semana encadenadas y presión por las listas de espera.', ok: 3, fb: 'La organización del trabajo puede causar estrés y agotamiento.' },
              { x: 'Contacto diario con pacientes con enfermedades transmisibles sin seguir las precauciones estándar.', ok: 1, fb: 'Las infecciones del personal sanitario aparecen en el cuadro (agentes biológicos).' },
              { x: 'Introducir los dedos entre la mesa del TC y el gantry mientras se mueve.', ok: 0, fb: 'Atrapamiento por un equipo: accidente.' },
              { x: 'Usar durante horas un delantal plomado de una sola pieza.', ok: 2, fb: 'El peso sobre los hombros favorece los trastornos musculoesqueléticos.' },
              { x: 'Recibir insultos y amenazas frecuentes en la sala de espera.', ok: 3, fb: 'La violencia de terceros es un riesgo psicosocial.' }
            ] },
            { k: 'deter', t: 'area', l: 'Explica con tus palabras la diferencia entre un efecto determinista y uno estocástico de la radiación, y por qué ninguno de los dos se nota en el momento de la exposición.', rows: 4, min: 40 }
          ] }
      ]
    },
    /* ---------------- PASO 2 ---------------- */
    {
      id: 'seguridad', t: 'Condiciones de seguridad', d: 'Lugares de trabajo, equipos, riesgo eléctrico e incendios, con sus medidas.', ce: ['b', 'c'], tiempo: '1 sesión',
      bloques: [
        { t: 'tabla', cab: ['Factor', 'Riesgos', 'Medidas de prevención y protección'], filas: [
          ['Lugares de trabajo', 'Caídas al mismo nivel (suelos mojados, cables), golpes contra objetos, caídas de objetos.', 'Orden y limpieza, canaletas para cables, iluminación suficiente, señalizar el suelo mojado, almacenamiento estable.'],
          ['Equipos de trabajo y herramientas', 'Atrapamientos, golpes, cortes, proyecciones.', 'Equipos con marcado CE y manual en castellano, resguardos y paradas de emergencia, mantenimiento, formación en su uso, no anular dispositivos de seguridad.'],
          ['Riesgo eléctrico', 'Electrocución por contacto directo (con una parte en tensión) o indirecto (con una parte que se ha puesto en tensión por un fallo), quemaduras, incendios.', 'Aislamiento, toma de tierra, interruptores diferenciales, no manipular equipos averiados, avisar al servicio técnico.'],
          ['Incendio', 'Quemaduras, intoxicación por humo, daños materiales. Hacen falta combustible, comburente (oxígeno), calor y reacción en cadena.', 'Evitar fuentes de calor, orden, detectores, extintores adecuados, vías de evacuación despejadas y plan de emergencia.']
        ] },
        { t: 'tabla', cab: ['Clase de fuego', 'Material que arde', 'Agente extintor adecuado'], filas: [
          ['A', 'Sólidos: papel, madera, tejidos.', 'Agua, espuma, polvo ABC.'],
          ['B', 'Líquidos y sólidos que se licúan: gasolina, alcohol, ceras.', 'Espuma, polvo, CO<sub>2</sub>.'],
          ['C', 'Gases: butano, propano, gas natural.', 'Polvo ABC (y cortar el suministro).'],
          ['D', 'Metales combustibles.', 'Polvos especiales.'],
          ['F', 'Aceites y grasas de cocina.', 'Extintores específicos para la clase F.']
        ] },
        { t: 'nota', tipo: 'warn', b: 'Fuego en un equipo eléctrico.', x: 'En una sala de imagen, los equipos están conectados a la red: <b>nunca agua</b>. Se usa un extintor de CO<sub>2</sub>, que no conduce la electricidad ni deja residuos sobre los equipos. En la sala de resonancia, solo material compatible con el campo magnético.' },
        { t: 'act', id: 'seg', h: 'Seguridad en la sala', ce: ['b', 'c'], modo: 'Individual · 10 min',
          campos: [
            { k: 'test_seg', t: 'test', items: [
              { q: 'Un monitor de la sala de control empieza a arder. ¿Qué extintor usas?', ops: ['Agua', 'CO2', 'Espuma', 'Cualquiera'], ok: 1, fb: 'El CO2 no conduce la electricidad y no daña los equipos.' },
              { q: 'Tocar la carcasa de un equipo que se ha puesto en tensión por un fallo de aislamiento es un contacto…', ops: ['Directo', 'Indirecto', 'Térmico', 'Estático'], ok: 1, fb: 'Indirecto: la parte no debería estar en tensión. La toma de tierra y el diferencial protegen frente a él.' },
              { q: '¿Cuál es una medida de prevención en el origen frente a las caídas al mismo nivel?', ops: ['Usar calzado de seguridad', 'Pasar los cables por canaletas', 'Tener un botiquín', 'Contratar un seguro'], ok: 1, fb: 'Elimina el obstáculo. El calzado sería protección individual.' },
              { q: 'Un compañero desactiva el sensor de la mesa para que «no se pare tanto». ¿Qué riesgo aumenta?', ops: ['Atrapamiento', 'Ruido', 'Radiación', 'Agente biológico'], ok: 0, fb: 'Anular un dispositivo de seguridad de un equipo está prohibido y aumenta el riesgo de atrapamiento.' }
            ] }
          ] }
      ]
    },
    /* ---------------- PASO 3 ---------------- */
    {
      id: 'ambiente', t: 'Condiciones medioambientales', d: 'Agentes físicos, químicos y biológicos: efectos y medidas.', ce: ['b', 'c'], tiempo: '1 o 2 sesiones',
      bloques: [
        { t: 'h', x: 'Agentes físicos' },
        { t: 'tabla', cab: ['Agente', 'Efectos', 'Medidas'], filas: [
          ['Radiaciones ionizantes', 'Efectos deterministas y estocásticos.', 'Justificar y optimizar cada exposición; tiempo, distancia y blindaje; señalización de zonas; dosimetría; formación; vigilancia de la salud.'],
          ['Campos magnéticos y radiofrecuencia (resonancia)', 'Proyección de objetos ferromagnéticos, interferencia con implantes, calentamiento.', 'Control de accesos, cuestionario de seguridad a cada persona que entra, material compatible, formación del personal.'],
          ['Ruido', 'Pérdida de audición (hipoacusia), cansancio, estrés. La norma sobre ruido fija valores de exposición que obligan a actuar a partir de 80 dB(A).', 'Reducir en el origen, aislar, limitar el tiempo, protectores auditivos (también para el paciente en resonancia).'],
          ['Temperatura y humedad', 'Disconfort, fatiga, golpe de calor.', 'Climatización. En trabajos sedentarios, la norma de lugares de trabajo fija entre 17 y 27 °C.'],
          ['Iluminación', 'Fatiga visual, errores, caídas.', 'Luz suficiente y regulable, sin reflejos en las pantallas.']
        ] },
        { t: 'h', x: 'Agentes químicos' },
        { t: 'p', x: 'Entran en el cuerpo por <b>inhalación</b> (la vía más frecuente), contacto con la <b>piel</b> y mucosas, <b>ingestión</b> o <b>vía parenteral</b> (heridas). Sus efectos pueden ser irritantes, corrosivos, sensibilizantes (alergias), tóxicos o cancerígenos. Antes de usar un producto hay que leer su <b>etiqueta</b>, con pictogramas de peligro, y su <b>ficha de datos de seguridad</b>.' },
        { t: 'p', x: 'En tu sector: contrastes (que también pueden causar reacciones al paciente), desinfectantes de superficies y de sondas, productos de limpieza. Medidas: sustituir por productos menos peligrosos, ventilar, envases cerrados y etiquetados, guantes adecuados, no mezclar productos.' },
        { t: 'h', x: 'Agentes biológicos' },
        { t: 'p', x: 'Virus, bacterias, hongos y parásitos. La norma sobre agentes biológicos los clasifica en <b>cuatro grupos de riesgo</b>, del 1 (poco probable que cause enfermedad) al 4 (enfermedad grave, propagación probable y sin tratamiento eficaz). Se transmiten por contacto, por gotas y aerosoles o por sangre (pinchazos y cortes).' },
        { t: 'claves', items: [
          { ic: 'shield', b: 'Precauciones estándar', p: 'Higiene de manos antes y después de cada paciente, guantes cuando hay contacto con fluidos, mascarilla y protección ocular si hay salpicaduras.' },
          { ic: 'warn', b: 'Material cortante y punzante', p: 'Dispositivos con mecanismo de seguridad, no reencapuchar, contenedores rígidos cerca del punto de uso.' },
          { ic: 'heart', b: 'Vacunación y protocolo', p: 'Vacunas ofrecidas por la empresa (como la de la hepatitis B) y protocolo inmediato tras un pinchazo: lavar, comunicar y acudir al servicio de prevención.' }
        ] },
        { t: 'act', id: 'amb', h: 'Elige la medida', ce: ['c'], modo: 'Individual · 15 min',
          x: '<p>Para cada situación, elige la medida que actúa antes según los principios de la acción preventiva.</p>',
          campos: [
            { k: 'test_amb', t: 'test', items: [
              { q: 'El personal de la sala de medicina nuclear prepara las dosis de radiofármaco en una mesa normal.', ops: ['Darles guantes dobles', 'Preparar las dosis en una celda o recinto blindado con ventilación', 'Reducir sus vacaciones', 'Colocar un cartel'], ok: 1, fb: 'Es protección colectiva sobre la fuente: blinda y evita la contaminación. Los guantes se usan además, no en su lugar.' },
              { q: 'Un desinfectante de sondas provoca irritación de ojos a todo el equipo.', ops: ['Gafas para todos', 'Sustituirlo por otro eficaz y menos peligroso, y ventilar', 'Usarlo solo por la tarde', 'Pedir que se acostumbren'], ok: 1, fb: 'Sustituir lo peligroso combate el riesgo en su origen.' },
              { q: 'En la resonancia, el ruido de las secuencias es muy alto.', ops: ['Ofrecer protectores auditivos al paciente y al personal que permanece en la sala', 'Subir la música', 'Acelerar la prueba', 'No hacer nada: es normal'], ok: 0, fb: 'Cuando no se puede reducir en el origen, se protege a las personas expuestas.' },
              { q: 'Tras retirar una vía, hay que desechar la aguja.', ops: ['Reencapucharla con las dos manos', 'Echarla en el contenedor rígido que está junto a la camilla', 'Dejarla en la bandeja para después', 'Tirarla a la papelera'], ok: 1, fb: 'Nunca se reencapucha. El contenedor debe estar cerca del punto de uso.' }
            ] }
          ] }
      ]
    },
    /* ---------------- PASO 4 ---------------- */
    {
      id: 'carga', t: 'Carga de trabajo y organización', d: 'Carga física y mental, pantallas y factores psicosociales.', ce: ['b', 'c'], tiempo: '1 sesión',
      bloques: [
        { t: 'tabla', cab: ['Factor', 'Riesgos y daños', 'Medidas'], filas: [
          ['Manipulación de cargas y movilización de pacientes', 'Lesiones de espalda, hombros y muñecas.', 'Ayudas mecánicas (grúas, tablas y sábanas de transferencia), trabajar en pareja, técnica correcta: espalda recta, piernas flexionadas, carga pegada al cuerpo, sin giros del tronco. La norma sobre manipulación manual de cargas obliga a evitarla o reducirla.'],
          ['Posturas forzadas y estáticas', 'Dolor cervical y lumbar.', 'Mesas y sillas regulables, alternar tareas, pausas.'],
          ['Trabajo con pantallas', 'Fatiga visual, dolor cervical.', 'Monitor a la altura de los ojos y a un brazo de distancia, sin reflejos, pausas; vigilancia de la salud específica.'],
          ['Carga mental', 'Fatiga, errores, estrés.', 'Ordenar la información, protocolos claros, pausas, no interrumpir tareas críticas.'],
          ['Turnos y trabajo nocturno', 'Alteración del sueño y de la alimentación, problemas sociales y familiares.', 'Rotación hacia delante (mañana, tarde, noche), limitar las noches seguidas, conocer el calendario con antelación.'],
          ['Factores psicosociales', 'Estrés, agotamiento profesional, conflictos, acoso, violencia de terceros.', 'Plantilla suficiente, autonomía y participación, apoyo del equipo, protocolos frente al acoso y las agresiones.']
        ] },
        { t: 'ej', s: 'Ejemplo resuelto: mover a un paciente sin lesionarte', x: '<p><b>Situación.</b> Hay que pasar a un paciente que no colabora de la camilla a la mesa de rayos.</p><p><b>Antes:</b> pedir ayuda, explicar al paciente lo que vais a hacer, igualar la altura de camilla y mesa y frenarlas. <b>Durante:</b> usar la tabla o sábana de transferencia, deslizar en lugar de levantar, espalda recta y movimiento coordinado con una cuenta («a la de tres»). <b>Después:</b> comprobar que el paciente está seguro y colocar la protección que necesite.</p>' },
        { t: 'act', id: 'psico', h: 'Detecta los factores de carga y organización', ce: ['b', 'c'], modo: 'Individual · 15 min',
          x: '<p>Clasifica cada situación del servicio ficticio de radiodiagnóstico.</p>',
          campos: [
            { k: 'clas_carga', t: 'clas', cats: ['Carga física', 'Carga mental', 'Organización del trabajo'], items: [
              { x: 'Mantener el brazo extendido sujetando la sonda durante muchas ecografías.', ok: 0, fb: 'Postura forzada y mantenida: carga física.' },
              { x: 'Controlar a la vez la inyección de contraste, el paciente y los parámetros de la prueba.', ok: 1, fb: 'Mucha información simultánea y decisiones rápidas: carga mental.' },
              { x: 'Conocer el cuadrante de turnos solo dos días antes.', ok: 2, fb: 'La planificación de turnos es un factor organizativo.' },
              { x: 'No poder decidir el orden de las pruebas ni proponer mejoras.', ok: 2, fb: 'La falta de autonomía y de participación es un factor psicosocial.' },
              { x: 'Levantar a un paciente del suelo tras una caída.', ok: 0, fb: 'Esfuerzo físico importante: carga física.' },
              { x: 'Revisar con atención muchas imágenes para detectar artefactos.', ok: 1, fb: 'Atención sostenida: carga mental.' }
            ] },
            { k: 'carga_medidas', t: 'area', l: 'Elige dos de las situaciones anteriores y propón para cada una una medida que actúe sobre el origen.', rows: 4, min: 40 }
          ] }
      ]
    },
    /* ---------------- PASO 5 ---------------- */
    {
      id: 'evaluacion', t: 'La evaluación de riesgos', d: 'Qué es, quién la hace, cómo se estima el nivel de riesgo y qué se hace después.', ce: ['c'], tiempo: '1 o 2 sesiones',
      bloques: [
        { t: 'p', x: 'La <b>evaluación de riesgos</b> es el proceso para estimar la magnitud de los riesgos que no se han podido evitar, de modo que la empresa tenga la información necesaria para decidir qué medidas preventivas adoptar y con qué prioridad. Es la base de toda la prevención en la empresa: <b>sin evaluación no hay planificación</b>.' },
        { t: 'claves', items: [
          { ic: 'user', b: 'Quién la hace', p: 'La organización preventiva de la empresa (servicio de prevención propio o ajeno, persona designada…), consultando a las personas trabajadoras o a sus representantes.' },
          { ic: 'cal', b: 'Cuándo', p: 'Al inicio, para cada puesto; cuando cambian los equipos, los productos o las condiciones; cuando se incorpora una persona especialmente sensible; tras daños a la salud; y de forma periódica.' },
          { ic: 'doc', b: 'Qué queda', p: 'Un documento por escrito, a disposición de la autoridad laboral, con los riesgos de cada puesto, su valoración y las medidas.' }
        ] },
        { t: 'flujo', rutas: [
          { b: 'Fases', pasos: ['Identificar peligros', 'Identificar quién está expuesto', 'Estimar el riesgo (probabilidad × consecuencias)', 'Valorar si es tolerable', 'Planificar medidas', 'Revisar'] }
        ] },
        { t: 'h', x: 'Estimar el nivel de riesgo' },
        { t: 'p', x: 'Uno de los métodos más usados, divulgado por el Instituto Nacional de Seguridad y Salud en el Trabajo, cruza la <b>probabilidad</b> de que ocurra el daño (baja, media o alta) con sus <b>consecuencias</b> (ligeramente dañino, dañino o extremadamente dañino):' },
        { t: 'tabla', cab: ['Probabilidad ↓ / Consecuencias →', 'Ligeramente dañino', 'Dañino', 'Extremadamente dañino'], filas: [
          ['Baja', 'Trivial', 'Tolerable', 'Moderado'],
          ['Media', 'Tolerable', 'Moderado', 'Importante'],
          ['Alta', 'Moderado', 'Importante', 'Intolerable']
        ] },
        { t: 'tabla', cab: ['Nivel de riesgo', 'Qué hay que hacer'], filas: [
          ['Trivial', 'No requiere acción específica.'],
          ['Tolerable', 'No hace falta mejorar la acción preventiva, pero se comprueba periódicamente que las medidas funcionan.'],
          ['Moderado', 'Hay que reducir el riesgo en un plazo determinado.'],
          ['Importante', 'No se empieza el trabajo hasta reducir el riesgo; si ya se está haciendo, se corrige con urgencia.'],
          ['Intolerable', 'No se empieza ni se continúa el trabajo hasta reducir el riesgo. Si no es posible, se prohíbe.']
        ] },
        { t: 'h', x: 'Después de evaluar: planificar' },
        { t: 'p', x: 'La empresa recoge en la <b>planificación de la actividad preventiva</b> cada medida, su responsable, su plazo y los recursos, empezando por los riesgos más graves. Las medidas siguen el orden que ya conoces: eliminar o sustituir, protección colectiva, medidas organizativas y formación, EPI y vigilancia de la salud. La <b>señalización</b> complementa a las demás medidas, pero nunca las sustituye.' },
        { t: 'tabla', cab: ['Señal (norma de señalización)', 'Forma y color', 'Ejemplo'], filas: [
          ['Prohibición', 'Redonda, borde y banda rojos, pictograma negro sobre blanco.', 'Prohibido el paso a personas con marcapasos (resonancia).'],
          ['Advertencia', 'Triangular, fondo amarillo y borde negro.', 'Riesgo eléctrico; campo magnético intenso.'],
          ['Obligación', 'Redonda, fondo azul y pictograma blanco.', 'Protección obligatoria de las manos.'],
          ['Salvamento o socorro', 'Rectangular o cuadrada, fondo verde.', 'Salida de emergencia, botiquín.'],
          ['Lucha contra incendios', 'Rectangular o cuadrada, fondo rojo.', 'Extintor, pulsador de alarma.']
        ] },
        { t: 'act', id: 'estima', h: 'Estima el nivel de riesgo', ce: ['c'], modo: 'Individual · 10 min',
          x: '<p>Usa la tabla de probabilidad y consecuencias.</p>',
          campos: [
            { k: 'clas_niv', t: 'clas', cats: ['Trivial', 'Tolerable', 'Moderado', 'Importante', 'Intolerable'], items: [
              { x: 'Probabilidad baja y consecuencias ligeramente dañinas (un papel en el suelo de la sala de espera).', ok: 0, fb: 'Baja × ligeramente dañino = trivial.' },
              { x: 'Probabilidad media y consecuencias dañinas (lumbalgia por movilizar pacientes con ayudas que no siempre se usan).', ok: 2, fb: 'Media × dañino = moderado: hay que reducirlo en un plazo determinado.' },
              { x: 'Probabilidad alta y consecuencias extremadamente dañinas (acceso libre a la resonancia de personas sin control de metales).', ok: 4, fb: 'Alta × extremadamente dañino = intolerable: no se puede continuar así.' },
              { x: 'Probabilidad media y consecuencias extremadamente dañinas (pinchazos con agujas sin mecanismo de seguridad).', ok: 3, fb: 'Media × extremadamente dañino = importante.' },
              { x: 'Probabilidad baja y consecuencias dañinas (corte con el borde de un chasis).', ok: 1, fb: 'Baja × dañino = tolerable.' }
            ] }
          ] }
      ]
    },
    /* ---------------- PASO 6 ---------------- */
    {
      id: 'caso', t: 'Caso práctico: evalúa la sala de medicina nuclear', d: 'Elabora una evaluación de riesgos sencilla y su planificación.', ce: ['b', 'c'], tiempo: '2 sesiones',
      bloques: [
        { t: 'nota', tipo: 't', b: 'Caso ficticio.', x: 'El centro y las personas no existen. Los datos son simplificados para practicar el método.' },
        { t: 'p', x: '<b>Servicio de Medicina Nuclear del Hospital Comarcal del Valle.</b> En la gammateca hay una zona de preparación de dosis, una sala de administración y dos salas de exploración con gammacámara. Se observa: la mesa de preparación no tiene blindaje suficiente; los residuos con restos de radiofármaco se dejan en una bolsa abierta junto a la puerta; el contenedor de agujas está lejos de la camilla de administración; el personal traslada a pacientes encamados desde planta sin grúa; el pasillo tiene cajas de material apiladas; el dosímetro de solo una persona de cinco está actualizado; y se trabaja con muchas interrupciones por llamadas.' },
        { t: 'act', id: 'eval', h: 'Tu evaluación de riesgos', ce: ['b', 'c'], modo: 'En equipo · 40 min',
          x: '<p>Completa al menos cinco filas. Para cada peligro, estima la probabilidad y las consecuencias y deduce el nivel de riesgo con la tabla.</p>',
          campos: [
            { k: 'evaluacion', t: 'filas', l: 'Evaluación de riesgos de la gammateca', item: 'Riesgo', min: 5, max: 8,
              cols: [
                { k: 'peligro', l: 'Peligro o factor de riesgo', ph: 'Ej.: Mesa de preparación sin blindaje' },
                { k: 'dano', l: 'Daño que puede causar', ph: 'Ej.: Irradiación y contaminación' },
                { k: 'p', l: 'Probabilidad', t: 'sel', ops: ['Baja', 'Media', 'Alta'] },
                { k: 'c', l: 'Consecuencias', t: 'sel', ops: ['Ligeramente dañino', 'Dañino', 'Extremadamente dañino'] },
                { k: 'n', l: 'Nivel de riesgo', t: 'sel', ops: ['Trivial', 'Tolerable', 'Moderado', 'Importante', 'Intolerable'] }
              ] },
            { k: 'plan', t: 'filas', l: 'Planificación de la actividad preventiva', item: 'Medida', min: 4, max: 8,
              help: 'Empieza por los riesgos de mayor nivel.',
              cols: [
                { k: 'medida', l: 'Medida', ph: 'Ej.: Celda blindada para preparar dosis' },
                { k: 'tipo', l: 'Tipo', t: 'sel', ops: ['Eliminar o sustituir', 'Protección colectiva', 'Organizativa o formación', 'EPI', 'Vigilancia de la salud', 'Señalización'] },
                { k: 'resp', l: 'Responsable', ph: 'Ej.: Dirección del servicio' },
                { k: 'plazo', l: 'Plazo', t: 'sel', ops: ['Inmediato', 'Menos de 1 mes', 'Menos de 6 meses', 'Revisión periódica'] }
              ] },
            { k: 'justifica', t: 'area', l: 'Justifica el orden de tu planificación y explica qué daños profesionales (accidentes, enfermedades profesionales u otros) evitarás con ella.', rows: 5, min: 60 }
          ] }
      ]
    },
    /* ---------------- PASO 7 ---------------- */
    {
      id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas con explicación y tu autoevaluación.', ce: ['b', 'c'], tiempo: '20 min',
      bloques: [
        { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['b', 'c'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: 'Las cataratas por exposición a radiación son un efecto…', ops: ['Estocástico', 'Determinista', 'Psicosocial', 'Químico'], ok: 1, fb: 'Aparecen a partir de un umbral de dosis: efecto determinista o reacción tisular.' },
              { q: 'El cáncer inducido por radiación es un efecto estocástico porque…', ops: ['Siempre aparece', 'Su probabilidad aumenta con la dosis, sin umbral', 'Solo aparece por encima de un umbral', 'Desaparece con el tiempo'], ok: 1, fb: 'No tiene umbral: más dosis, más probabilidad.' },
              { q: 'Una tendinitis por movimientos repetitivos es…', ops: ['Un trastorno musculoesquelético', 'Un daño psicosocial', 'Un efecto de la radiación', 'Un incidente'], ok: 0, fb: 'Afecta a músculos y tendones por la carga física.' },
              { q: 'La vía de entrada más frecuente de los agentes químicos es…', ops: ['La digestiva', 'La inhalatoria', 'La parenteral', 'La auditiva'], ok: 1, fb: 'Se respiran vapores, gases y aerosoles.' },
              { q: '¿Qué agente extintor NO debes usar sobre un equipo eléctrico en tensión?', ops: ['CO2', 'Polvo', 'Agua a chorro', 'Ninguno es peligroso'], ok: 2, fb: 'El agua conduce la electricidad.' },
              { q: 'La evaluación de riesgos sirve para…', ops: ['Sancionar a las personas trabajadoras', 'Estimar los riesgos que no se han podido evitar y decidir las medidas', 'Sustituir la formación', 'Calcular el salario'], ok: 1, fb: 'Es la base de la planificación de la prevención.' },
              { q: 'Probabilidad alta y consecuencias dañinas dan un riesgo…', ops: ['Tolerable', 'Moderado', 'Importante', 'Trivial'], ok: 2, fb: 'Alta × dañino = importante: no se empieza el trabajo hasta reducirlo.' },
              { q: 'Hay que revisar la evaluación de riesgos cuando…', ops: ['Cambia el logotipo de la empresa', 'Se introduce un equipo nuevo o se detectan daños a la salud', 'Llega el verano', 'Nunca: se hace una vez'], ok: 1, fb: 'Cualquier cambio en las condiciones o un daño obligan a revisarla.' },
              { q: 'Una señal redonda de fondo azul indica…', ops: ['Prohibición', 'Advertencia', 'Obligación', 'Salvamento'], ok: 2, fb: 'Azul y redonda: obligación.' },
              { q: 'Según el orden de las medidas, ¿qué va primero?', ops: ['Repartir delantales plomados', 'Blindar la fuente o instalar mamparas', 'Poner un cartel', 'Hacer reconocimientos médicos'], ok: 1, fb: 'La protección colectiva va antes que la individual; la señalización y la vigilancia de la salud complementan.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['b', 'c'], modo: 'Individual · 5 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
              { c: 'Daños profesionales del perfil (CE b)', d: ['Nombro algún daño', 'Clasifico los daños en accidente, enfermedad profesional y otros', 'Describo los daños de mi perfil y su causa, incluidos los efectos de la radiación', 'Además, relaciono cada daño con su medida preventiva'] },
              { c: 'Factores de riesgo y medidas (CE c)', d: ['Propongo medidas sueltas', 'Propongo medidas para cada factor', 'Ordeno las medidas según los principios de la acción preventiva', 'Además, distingo prevención en el origen, protección colectiva, EPI y vigilancia'] },
              { c: 'Evaluación de riesgos (CE c)', d: ['Confundo peligro y riesgo', 'Identifico peligros y daños', 'Estimo el nivel de riesgo con el método y lo justifico', 'Además, planifico medidas con responsable, plazo y prioridad'] }
            ] }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1995-24292', x: 'Ley 31/1995, de Prevención de Riesgos Laborales (BOE)', d: 'evaluación de riesgos y principios de la acción preventiva' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1997-1853', x: 'Real Decreto 39/1997, Reglamento de los Servicios de Prevención (BOE)', d: 'evaluación y planificación' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1997-8668', x: 'Real Decreto 485/1997, señalización de seguridad y salud en el trabajo (BOE)' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1997-8669', x: 'Real Decreto 486/1997, lugares de trabajo (BOE)' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1997-8670', x: 'Real Decreto 487/1997, manipulación manual de cargas (BOE)' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1997-8671', x: 'Real Decreto 488/1997, pantallas de visualización (BOE)' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1997-11144', x: 'Real Decreto 664/1997, agentes biológicos (BOE)' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2001-8436', x: 'Real Decreto 374/2001, agentes químicos (BOE)' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2006-4414', x: 'Real Decreto 286/2006, exposición al ruido (BOE)' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-21682', x: 'Real Decreto 1029/2022, protección contra las radiaciones ionizantes (BOE)' },
    { u: 'https://www.insst.es/', x: 'Instituto Nacional de Seguridad y Salud en el Trabajo (INSST)', d: 'guías y métodos de evaluación' }
  ],
  docente: '<p>Tema interactivo para los CE b y c del RA 2 (UD 2). Sigue los contenidos de la programación: los cuatro grupos de factores de riesgo y la evaluación de riesgos, con ejemplos de Imagen para el Diagnóstico y Medicina Nuclear.</p><p>Evidencias: CE b, actividad del paso 1 y justificación del paso 6; CE c, actividades de los pasos 2 a 5 y la evaluación y planificación del paso 6. La matriz de estimación es la del método general divulgado por el INSST.</p>'
};
