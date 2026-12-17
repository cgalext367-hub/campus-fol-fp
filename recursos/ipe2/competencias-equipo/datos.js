/* Tema interactivo · IPE II · UD 2 «Competencias personales y sociales»
   RA 2, CE a, b, d, e, f, g. Contenidos de la programación didáctica de IPE II.
   El CE c (comunicación) tiene su propio recurso en la misma unidad: «Taller de comunicación profesional» (pestaña Practica).
   Válido para 2.º Imagen para el Diagnóstico y Medicina Nuclear (IDI) y 2.º Administración y Finanzas (AFA):
   algunos casos cambian según el ciclo que elige el alumno o alumna.
   Textos, casos y actividades originales. Personas ficticias.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
window.CDATOS = {
  id: 'competencias-equipo',
  modulo: { k: 'ipe2', nombre: 'IPE II', largo: 'Itinerario personal para la empleabilidad II', color: '#B8401A', dark: '#8F3013', t: '#FBEAE2', t2: '#F5D5C7' },
  ud: { n: 2, t: 'Competencias personales y sociales', tab: 'aprende' },
  titulo: 'Tema interactivo: equipo, tiempo, emociones y conflictos',
  tipo: 'Tema interactivo',
  icono: 'users',
  lema: 'Las competencias que deciden quién se queda con el puesto y quién progresa: trabajar en equipo, organizar tu tiempo, canalizar tus emociones y convertir un conflicto en una oportunidad.',
  perfiles: [
    { k: 'idi', t: 'Imagen para el Diagnóstico y Medicina Nuclear', corto: 'IDI' },
    { k: 'afa', t: 'Administración y Finanzas', corto: 'AFA' }
  ],
  ra: { n: 2, x: 'Aplica estrategias relacionadas con las competencias personales, sociales y emocionales para el empleo en búsqueda de la mejora de su empleabilidad.' },
  ce: [
    { l: 'a', x: 'Se ha valorado la importancia de las competencias personales y sociales en la empleabilidad en el sector de referencia.' },
    { l: 'b', x: 'Se ha participado activamente en el establecimiento de los objetivos del equipo y en la toma de decisiones del mismo y asumido la responsabilidad de las acciones y decisiones del grupo, participando activamente en el logro de unos objetivos compartidos cooperando con otras personas y compartiendo el liderazgo.' },
    { l: 'd', x: 'Se han aplicado técnicas y estrategias para la gestión del tiempo disponible para alcanzar los objetivos tanto individuales como del equipo y programado las actividades necesarias.' },
    { l: 'e', x: 'Se han aplicado estrategias para canalizar las emociones mostrando una actitud flexible en las relaciones con otras personas.' },
    { l: 'f', x: 'Se han desarrollado estrategias para la programación de actividades atendiendo a criterios de organización eficiente y previendo las posibles dificultades.' },
    { l: 'g', x: 'Se ha reaccionado de forma flexible y positiva ante conflictos y situaciones nuevas, aprovechando las oportunidades y gestionando las dificultades haciendo uso de estrategias relacionadas con la inteligencia emocional.' }
  ],
  entrega: {
    t: 'Tu tema en PDF',
    x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Reúne tu autodiagnóstico de competencias, el acuerdo de tu equipo, vuestra programación de actividades, tu plan para canalizar emociones y tu propuesta para resolver un conflicto.'
  },
  privacidad: 'Cuando hables de tu equipo, nombra a cada persona con una letra (A, B, C…). No escribas nombres ni datos de compañeros, pacientes o clientes.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'competencias', t: 'Competencias que dan empleo', d: 'Qué son las competencias personales y sociales y por qué pesan tanto como el título.', ce: ['a'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Tu título acredita tus <b>competencias técnicas</b> (hard skills). Pero las empresas contratan, mantienen y promocionan también por las <b>competencias personales y sociales</b> (soft skills): cómo te organizas, cómo tratas a la gente, cómo reaccionas cuando algo sale mal. Dos personas con el mismo título no son igual de empleables.' },
        { t: 'claves', items: [
          { ic: 'user', b: 'Personales', p: 'Tienen que ver contigo: responsabilidad, autonomía, iniciativa, organización, autocontrol, adaptación a los cambios, ganas de aprender.' },
          { ic: 'users', b: 'Sociales', p: 'Tienen que ver con los demás: comunicación, trabajo en equipo, empatía, negociación, liderazgo, resolución de conflictos.' },
          { ic: 'heart', b: 'Emocionales', p: 'Reconocer y canalizar tus emociones y entender las de otras personas. Están en la base de las dos anteriores.' }
        ] },
        { t: 'tabla', cab: ['Competencia', 'Cómo se nota en Imagen para el Diagnóstico', 'Cómo se nota en Administración y Finanzas'], filas: [
          ['Responsabilidad', 'Compruebas la identidad del paciente y el protocolo antes de cada estudio.', 'Revisas los datos antes de emitir una factura o una nómina.'],
          ['Trabajo en equipo', 'Te coordinas con radiología, enfermería y celadores en una urgencia.', 'Cierras el mes con contabilidad, compras y recursos humanos.'],
          ['Empatía', 'Tranquilizas a un paciente con miedo a la resonancia.', 'Atiendes con paciencia a un cliente que no entiende un recargo.'],
          ['Gestión del tiempo', 'Mantienes la agenda de citas sin retrasos acumulados.', 'Presentas los impuestos y los seguros sociales en plazo.'],
          ['Adaptación', 'Aprendes el nuevo sistema de archivo de imágenes.', 'Te adaptas a la factura electrónica o a un nuevo programa contable.'],
          ['Autocontrol', 'Mantienes la calma ante un familiar enfadado por la espera.', 'Respondes con serenidad a un proveedor que reclama un pago.']
        ] },
        { t: 'act', id: 'tipos', h: '¿Qué tipo de competencia es?', ce: ['a'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_tipo', t: 'clas', cats: ['Técnica', 'Personal', 'Social'], items: [
              { x: 'Calibrar un equipo de medicina nuclear.', ok: 0, fb: 'Es una destreza propia del título.' },
              { x: 'Cumplir lo que prometes y en plazo.', ok: 1, fb: 'Responsabilidad: depende de ti.' },
              { x: 'Mediar entre dos compañeros que discuten.', ok: 2, fb: 'Se ejerce con los demás.' },
              { x: 'Hacer una conciliación bancaria.', ok: 0, fb: 'Técnica contable.' },
              { x: 'Buscar por tu cuenta cómo resolver un problema nuevo.', ok: 1, fb: 'Iniciativa y autonomía.' },
              { x: 'Explicar una prueba a un paciente o un trámite a un cliente para que lo entienda.', ok: 2, fb: 'Comunicación.' },
              { x: 'Mantener la calma bajo presión.', ok: 1, fb: 'Autocontrol.' },
              { x: 'Ponerte de acuerdo con tu equipo sobre el reparto de tareas.', ok: 2, fb: 'Trabajo en equipo y negociación.' }
            ] },
            { k: 'diag', t: 'escala', l: 'Tu punto de partida', niv: ['Me cuesta mucho', 'Me cuesta', 'Bien', 'Es mi punto fuerte'], items: ['Responsabilidad', 'Iniciativa', 'Organización del tiempo', 'Autocontrol', 'Adaptación a los cambios', 'Trabajo en equipo', 'Empatía', 'Resolución de conflictos'] },
            { k: 'valor', t: 'area', l: 'Busca dos ofertas de empleo de tu sector. ¿Qué competencias personales y sociales piden? ¿Por qué crees que una empresa de tu sector las valora tanto? Pon un ejemplo de lo que pasa cuando faltan.', rows: 5, min: 60 }
          ] }
      ]
    },
    /* ---------------- PASO 2 ---------------- */
    {
      id: 'equipo', t: 'Trabajar en equipo', d: 'Objetivos compartidos, roles, decisiones, responsabilidad y liderazgo compartido.', ce: ['b'], tiempo: '2 sesiones',
      bloques: [
        { t: 'p', x: 'Un <b>grupo</b> es un conjunto de personas que coinciden; un <b>equipo</b> es un grupo que comparte un objetivo, se reparte el trabajo según lo que cada persona aporta y responde en común del resultado. En tu profesión trabajarás casi siempre en equipo.' },
        { t: 'claves', items: [
          { ic: 'target', b: 'Objetivo común', p: 'Concreto, aceptado por todos y medible.' },
          { ic: 'puzzle', b: 'Roles complementarios', p: 'Cada persona aporta algo distinto y necesario.' },
          { ic: 'link', b: 'Interdependencia', p: 'Si una parte falla, falla el resultado.' },
          { ic: 'chat', b: 'Comunicación y confianza', p: 'Se dice lo que pasa, se escucha y se cumple lo acordado.' },
          { ic: 'scale', b: 'Responsabilidad compartida', p: 'Los éxitos y los errores son del equipo. Nadie se esconde.' }
        ] },
        { t: 'h', x: 'Las fases de un equipo' },
        { t: 'tabla', cab: ['Fase', 'Qué pasa', 'Qué ayuda'], filas: [
          ['Formación', 'Las personas se conocen; hay prudencia y dudas.', 'Presentarse, aclarar el objetivo y las normas.'],
          ['Conflicto', 'Aparecen desacuerdos sobre cómo hacer las cosas y quién manda.', 'Escuchar, negociar, repartir roles.'],
          ['Normalización', 'Se aceptan las normas y los roles; crece la confianza.', 'Acordar cómo se decide y cómo se revisa.'],
          ['Rendimiento', 'El equipo trabaja con autonomía y eficacia.', 'Delegar, reconocer los logros.'],
          ['Cierre', 'Termina el proyecto.', 'Evaluar qué funcionó y despedirse bien.']
        ] },
        { t: 'h', x: 'Los roles de un equipo' },
        { t: 'p', x: 'El investigador Meredith Belbin observó que los equipos que mejor funcionan combinan nueve roles. Una persona puede desempeñar varios y conviene que ninguno falte.' },
        { t: 'tabla', cab: ['Tipo', 'Rol', 'Qué aporta', 'Riesgo si se exagera'], filas: [
          ['De acción', 'Impulsor', 'Energía para avanzar y superar obstáculos.', 'Presiona demasiado.'],
          ['De acción', 'Implementador', 'Convierte las ideas en tareas y planes.', 'Rigidez ante los cambios.'],
          ['De acción', 'Finalizador', 'Revisa los detalles y cumple los plazos.', 'Perfeccionismo, le cuesta delegar.'],
          ['Social', 'Coordinador', 'Aclara objetivos, reparte tareas y une al equipo.', 'Puede delegar en exceso.'],
          ['Social', 'Cohesionador', 'Cuida el clima, escucha y evita roces.', 'Le cuesta decidir en momentos tensos.'],
          ['Social', 'Investigador de recursos', 'Busca contactos, información y oportunidades fuera.', 'Pierde el interés pronto.'],
          ['Mental', 'Cerebro', 'Ideas creativas y soluciones nuevas.', 'Se despista de lo práctico.'],
          ['Mental', 'Monitor evaluador', 'Analiza las opciones con objetividad.', 'Puede parecer frío o crítico.'],
          ['Mental', 'Especialista', 'Conocimiento técnico profundo.', 'Solo mira su parcela.']
        ] },
        { t: 'h', x: 'Decidir en equipo' },
        { t: 'tabla', cab: ['Técnica', 'Cómo se hace', 'Cuándo conviene'], filas: [
          ['Lluvia de ideas', 'Todo el mundo propone sin juzgar; después se agrupan y se eligen.', 'Para generar opciones.'],
          ['Votación por puntos', 'Cada persona reparte tres puntos entre las opciones.', 'Para priorizar rápido.'],
          ['Matriz de decisión', 'Se puntúa cada opción según criterios acordados (coste, tiempo, impacto).', 'Para decisiones importantes y justificadas.'],
          ['Consenso', 'Se dialoga hasta que todos pueden aceptar la decisión.', 'Cuando hace falta el compromiso de todos.']
        ] },
        { t: 'nota', tipo: 'info', b: 'Liderazgo compartido.', x: 'No hace falta un jefe fijo. En cada momento lidera quien más sabe de esa tarea, y el coordinador puede rotar. Compartir el liderazgo es dar y aceptar la iniciativa, y responder de lo decidido aunque no fuera tu propuesta.' },
        { t: 'act', id: 'roles', h: '¿Qué rol está desempeñando?', ce: ['b'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_rol', t: 'clas', cats: ['Cerebro', 'Monitor evaluador', 'Coordinador', 'Cohesionador', 'Impulsor', 'Finalizador'], items: [
              { x: '«¿Y si probamos a hacer la presentación como un caso real paso a paso?»', ok: 0, fb: 'Propone una idea nueva.' },
              { x: '«Antes de elegir, comparemos el coste y el tiempo de cada opción.»', ok: 1, fb: 'Analiza con objetividad.' },
              { x: '«Recapitulo: el objetivo es entregar el viernes; A busca datos, B diseña y C redacta.»', ok: 2, fb: 'Aclara objetivos y reparte.' },
              { x: '«Noto que estás callado, ¿quieres contarnos tu idea?»', ok: 3, fb: 'Cuida que todos participen.' },
              { x: '«Venga, no nos quedemos atascados: decidamos ya y sigamos.»', ok: 4, fb: 'Empuja al equipo a avanzar.' },
              { x: '«He revisado el documento: faltan dos fuentes y hay una errata en la tabla.»', ok: 5, fb: 'Cuida los detalles y la calidad final.' }
            ] }
          ] },
        { t: 'act', id: 'acuerdo', h: 'El acuerdo de vuestro equipo', ce: ['b'], modo: 'En equipo de 3 o 4 · 30 min',
          x: '<p>Formad un equipo para el próximo trabajo de clase (o para el proyecto emprendedor del módulo). Antes de empezar, poneos de acuerdo en lo siguiente. Cada persona lo copia en su cuaderno.</p>',
          campos: [
            { k: 'obj_eq', t: 'area', l: 'Nuestro objetivo compartido (concreto, medible y con fecha)', rows: 2, min: 20 },
            { k: 'reparto', t: 'filas', l: 'Roles y responsabilidades', item: 'Persona', min: 3, max: 5,
              cols: [
                { k: 'quien', l: 'Persona (letra)', t: 'sel', ops: ['A', 'B', 'C', 'D', 'E'] },
                { k: 'rol', l: 'Rol principal', t: 'sel', ops: ['Impulsor', 'Implementador', 'Finalizador', 'Coordinador', 'Cohesionador', 'Investigador de recursos', 'Cerebro', 'Monitor evaluador', 'Especialista'] },
                { k: 'resp', l: 'De qué se responsabiliza', ph: 'Tarea o parte del trabajo' }
              ] },
            { k: 'decidir', t: 'sel', l: '¿Cómo tomaremos las decisiones importantes?', ops: ['Por consenso', 'Por votación por puntos', 'Con una matriz de decisión', 'Combinando lluvia de ideas y consenso'] },
            { k: 'lider', t: 'area', l: '¿Cómo compartiremos el liderazgo? (rotación del coordinador, quién lidera cada tarea)', rows: 2, min: 20 },
            { k: 'normas', t: 'area', l: 'Tres normas del equipo (puntualidad, avisos, cómo resolver desacuerdos…)', rows: 3, min: 30 }
          ] },
        { t: 'act', id: 'balance-eq', h: 'Después del trabajo: tu balance', ce: ['b'], modo: 'Individual · 15 min',
          campos: [
            { k: 'decision', t: 'area', l: 'Describe una decisión que tomasteis: cómo la tomasteis y qué aportaste tú.', rows: 3, min: 40 },
            { k: 'respons', t: 'area', l: '¿Qué responsabilidad asumiste? ¿Hubo algo que salió mal? ¿Cómo respondió el equipo?', rows: 3, min: 40 },
            { k: 'coop', t: 'chk', l: 'Marca lo que hiciste de verdad', ops: ['Propuse objetivos o ideas', 'Participé en las decisiones', 'Cumplí mis tareas en plazo', 'Ayudé a un compañero', 'Lideré alguna tarea', 'Acepté una decisión que no era la mía y trabajé por ella', 'Asumí un error del equipo sin culpar a nadie'] }
          ] }
      ]
    },
    /* ---------------- PASO 3 ---------------- */
    {
      id: 'tiempo', t: 'Gestionar el tiempo y programar', d: 'Priorizar, vencer a los ladrones del tiempo y programar un proyecto previendo dificultades.', ce: ['d', 'f'], tiempo: '2 sesiones',
      bloques: [
        { t: 'p', x: 'El tiempo no se puede ampliar: se puede <b>repartir mejor</b>. Gestionar el tiempo es decidir qué hacer primero, cuánto dedicarle y qué dejar de hacer, para cumplir tus objetivos y los del equipo.' },
        { t: 'h', x: 'Priorizar: urgente e importante' },
        { t: 'tabla', cab: ['', 'Urgente', 'No urgente'], filas: [
          ['<b>Importante</b>', '<b>1. Hazlo ya.</b> Crisis, plazos que vencen hoy.', '<b>2. Planifícalo.</b> Estudiar, preparar, prevenir. Aquí está el progreso.'],
          ['<b>No importante</b>', '<b>3. Delégalo o hazlo rápido.</b> Interrupciones, algunas llamadas.', '<b>4. Elimínalo.</b> Distracciones, redes sin propósito.']
        ] },
        { t: 'claves', items: [
          { ic: 'list', b: 'Lista de tareas', p: 'Todo lo pendiente por escrito, con la prioridad marcada.' },
          { ic: 'cal', b: 'Bloques de tiempo', p: 'Reserva en tu agenda un hueco para cada tarea importante, como si fuera una cita.' },
          { ic: 'clock', b: 'Pomodoro', p: '25 minutos de concentración total y 5 de descanso; cada cuatro, un descanso largo.' },
          { ic: 'tick', b: 'Regla de los dos minutos', p: 'Si algo se hace en menos de dos minutos, hazlo ya.' },
          { ic: 'star', b: 'Lo difícil primero', p: 'Empieza el día por la tarea que más te cuesta.' },
          { ic: 'shield', b: 'Tiempo colchón', p: 'Calcula un 20 % más de lo previsto: siempre hay imprevistos.' }
        ] },
        { t: 'lista', x: '<b>Ladrones del tiempo</b> más frecuentes:', items: ['El móvil y las notificaciones.', 'Las interrupciones constantes.', 'Reuniones sin orden del día.', 'No saber decir que no.', 'La multitarea: saltar de una cosa a otra.', 'El perfeccionismo.', 'Dejarlo todo para el final.'] },
        { t: 'act', id: 'prioriza', h: 'Ordena el día', ce: ['d'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_ei', t: 'clas', cats: ['1. Hazlo ya', '2. Planifícalo', '3. Delega o hazlo rápido', '4. Elimínalo'], items: [
              { x: 'El trabajo de grupo se entrega hoy a las 14:00 y falta tu parte.', ok: 0, fb: 'Urgente e importante.' },
              { x: 'Preparar el examen de dentro de dos semanas.', ok: 1, fb: 'Importante, aún no urgente: planifícalo.' },
              { x: 'Ver vídeos al azar en redes «un momento».', ok: 3, fb: 'Ni urgente ni importante.' },
              { x: 'Un compañero te pide que le reenvíes un archivo ahora.', ok: 2, fb: 'Urgente para otro, rápido para ti.' },
              { x: 'Actualizar tu currículum y tu perfil profesional.', ok: 1, fb: 'Importante para tu empleabilidad.' },
              { x: 'Tu tutor de empresa te pide hoy un documento para la firma del convenio.', ok: 0, fb: 'Urgente e importante.' },
              { x: 'Contestar un grupo de mensajes que no tiene que ver contigo.', ok: 3, fb: 'Puedes silenciarlo.' },
              { x: 'Repasar cada semana lo aprendido en la formación en empresa.', ok: 1, fb: 'Planificado, evita sorpresas.' }
            ] },
            { k: 'ladrones', t: 'chk', l: '¿Cuáles son tus ladrones del tiempo?', ops: ['El móvil y las notificaciones', 'Las interrupciones', 'No saber decir que no', 'La multitarea', 'El perfeccionismo', 'Dejarlo todo para el final', 'No tener las cosas organizadas'] },
            { k: 'plan_t', t: 'area', l: 'Elige dos técnicas y explica cómo las aplicarás esta semana a una tarea concreta.', rows: 3, min: 40 },
            { t: 'crono', id: 'pomodoro', min: 25, l: 'Pomodoro de 25 minutos: pruébalo con esa tarea.' }
          ] },
        { t: 'h', x: 'Programar un proyecto con eficiencia' },
        { t: 'lista', ord: true, items: ['<b>Define el resultado</b> y la fecha de entrega.', '<b>Divide</b> el proyecto en tareas pequeñas.', '<b>Ordena</b> las tareas: cuáles dependen de otras.', '<b>Estima</b> cuánto dura cada una (con colchón).', '<b>Asigna</b> un responsable a cada tarea.', '<b>Calendariza</b> en un cronograma (diagrama de Gantt).', '<b>Prevé dificultades</b>: qué puede fallar y cuál es tu plan B.', '<b>Revisa</b> el avance en fechas fijas (hitos) y ajusta.'] },
        { t: 'ej', s: { idi: 'Ejemplo: preparar una sesión informativa para pacientes', afa: 'Ejemplo: organizar el cierre trimestral de una pequeña empresa', todos: 'Ejemplo: programar un proyecto de equipo' }, x: {
          idi: '<p>Objetivo: sesión de 20 minutos sobre «Qué esperar en tu primera resonancia» en tres semanas.</p><div class="tw"><table class="escala"><thead><tr><th>Tarea</th><th>Resp.</th><th>S1</th><th>S2</th><th>S3</th><th>Dificultad prevista → plan B</th></tr></thead><tbody><tr><td>Recoger dudas frecuentes</td><td>A</td><td>■</td><td></td><td></td><td>Pocas respuestas → preguntar al tutor de empresa</td></tr><tr><td>Redactar el guion</td><td>B</td><td>■</td><td>■</td><td></td><td>Retraso → guion breve por puntos</td></tr><tr><td>Diseñar el apoyo visual</td><td>C</td><td></td><td>■</td><td></td><td>Falta de imágenes → usar esquemas propios</td></tr><tr><td>Ensayo y revisión</td><td>Todos</td><td></td><td></td><td>■</td><td>Alguien enferma → otra persona conoce su parte</td></tr></tbody></table></div>',
          afa: '<p>Objetivo: tener listos los documentos del trimestre en tres semanas.</p><div class="tw"><table class="escala"><thead><tr><th>Tarea</th><th>Resp.</th><th>S1</th><th>S2</th><th>S3</th><th>Dificultad prevista → plan B</th></tr></thead><tbody><tr><td>Registrar facturas pendientes</td><td>A</td><td>■</td><td></td><td></td><td>Facturas que faltan → reclamarlas el lunes</td></tr><tr><td>Conciliar bancos</td><td>B</td><td>■</td><td>■</td><td></td><td>Diferencias → revisar movimiento a movimiento</td></tr><tr><td>Preparar las declaraciones</td><td>C</td><td></td><td>■</td><td>■</td><td>Programa caído → empezar con margen</td></tr><tr><td>Revisión final</td><td>Todos</td><td></td><td></td><td>■</td><td>Error detectado → corregir antes del plazo</td></tr></tbody></table></div>',
          todos: '<p>Un cronograma indica, para cada tarea, quién la hace, en qué semana y qué plan B hay si algo falla. Elige tu ciclo arriba para ver un ejemplo.</p>' } },
        { t: 'act', id: 'programa', h: 'Programad vuestro proyecto', ce: ['d', 'f'], modo: 'En equipo · 30 min',
          x: '<p>Usad el trabajo de equipo del paso anterior. Cada persona lo copia en su cuaderno.</p>',
          campos: [
            { k: 'crono_eq', t: 'filas', l: 'Cronograma', item: 'Tarea', min: 5, max: 10,
              cols: [
                { k: 'tarea', l: 'Tarea', ph: 'Verbo + resultado' },
                { k: 'resp', l: 'Responsable', t: 'sel', ops: ['A', 'B', 'C', 'D', 'E', 'Todos'] },
                { k: 'sem', l: 'Semana', t: 'sel', ops: ['1', '2', '3', '4', '5', '6'] },
                { k: 'riesgo', l: 'Dificultad prevista y plan B', ph: 'Qué puede fallar → qué haréis' }
              ] },
            { k: 'hitos', t: 'area', l: '¿En qué fechas revisaréis el avance y qué haréis si vais con retraso?', rows: 2, min: 25 }
          ] }
      ]
    },
    /* ---------------- PASO 4 ---------------- */
    {
      id: 'emociones', t: 'Inteligencia emocional', d: 'Reconocer y canalizar tus emociones y relacionarte con flexibilidad.', ce: ['e'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Las emociones no son buenas ni malas: son <b>información</b>. El miedo te protege, el enfado señala que algo te parece injusto, la tristeza pide pausa. El problema aparece cuando la emoción decide por ti. La <b>inteligencia emocional</b> es la capacidad de reconocer tus emociones y las de los demás y gestionarlas para actuar bien. El psicólogo Daniel Goleman la popularizó y la describe en cinco componentes:' },
        { t: 'claves', items: [
          { ic: 'search', b: 'Autoconocimiento', p: 'Saber qué sientes y por qué.' },
          { ic: 'shield', b: 'Autorregulación', p: 'Canalizar lo que sientes sin dejar que te arrastre.' },
          { ic: 'flag', b: 'Motivación', p: 'Orientarte a tus metas aunque cueste.' },
          { ic: 'heart', b: 'Empatía', p: 'Entender lo que siente otra persona.' },
          { ic: 'users', b: 'Habilidades sociales', p: 'Relacionarte, cooperar, negociar.' }
        ] },
        { t: 'h', x: 'Estrategias para canalizar las emociones' },
        { t: 'tabla', cab: ['Estrategia', 'En qué consiste'], filas: [
          ['Ponerle nombre', '«Estoy frustrado», «estoy nerviosa». Nombrar la emoción reduce su intensidad.'],
          ['Técnica STOP', '<b>S</b>: para. <b>T</b>: toma aire. <b>O</b>: observa qué sientes y qué pasa. <b>P</b>: prosigue eligiendo cómo responder.'],
          ['Respiración lenta', 'Inspira en 4 tiempos, mantén 2 y espira en 6, varias veces.'],
          ['Reformular el pensamiento', 'De «me ha humillado» a «me ha corregido delante de otros; se lo diré en privado».'],
          ['Mensajes «yo»', '«Cuando…, me siento…, me gustaría…» en lugar de «tú siempre…».'],
          ['Aplazar la respuesta', 'Contestar un correo molesto al día siguiente.'],
          ['Autocuidado', 'Dormir, moverte y hablar con alguien de confianza.']
        ] },
        { t: 'p', x: 'La <b>flexibilidad</b> es aceptar que otras personas piensan distinto, cambiar de opinión ante buenos argumentos y adaptar tu plan cuando las circunstancias cambian, sin vivirlo como una derrota.' },
        { t: 'act', id: 'flexible', h: '¿Rígida o flexible?', ce: ['e'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_flex', t: 'clas', cats: ['Rígida', 'Flexible'], items: [
              { x: { idi: 'Cambian tu turno por una baja y respondes: «Vale, ¿puedo cambiarlo por el del jueves?»', afa: 'Cambian tu tarea por una baja y respondes: «Vale, ¿qué dejo para la semana que viene?»', todos: 'Te cambian el turno por una baja y propones una alternativa.' }, ok: 1, fb: 'Aceptas el cambio y negocias.' },
              { x: '«Siempre lo he hecho así y no voy a cambiar.»', ok: 0, fb: 'Cierra la puerta a mejorar.' },
              { x: 'Tu propuesta no sale elegida y colaboras con la que ganó.', ok: 1, fb: 'Responsabilidad compartida.' },
              { x: 'Contestas al momento un mensaje que te ha enfadado.', ok: 0, fb: 'La emoción decide por ti.' },
              { x: 'Pides que te expliquen el nuevo procedimiento antes de criticarlo.', ok: 1, fb: 'Curiosidad antes que juicio.' },
              { x: 'Te niegas a trabajar con una persona porque «no te cae bien».', ok: 0, fb: 'En el trabajo no eliges a tus compañeros.' }
            ] },
            { k: 'ie', t: 'escala', l: 'Tus componentes de inteligencia emocional', niv: ['Me cuesta mucho', 'Me cuesta', 'Bien', 'Es mi punto fuerte'], items: ['Autoconocimiento', 'Autorregulación', 'Motivación', 'Empatía', 'Habilidades sociales'] },
            { k: 'momento', t: 'area', l: 'Recuerda un momento (en clase, en prácticas o en un trabajo) en el que una emoción tomó el control. Sin nombres: ¿qué pasó, qué sentiste y qué hiciste?', rows: 4, min: 50 },
            { k: 'stop', t: 'area', l: 'Reescríbelo: ¿cómo lo habrías canalizado con STOP, un mensaje «yo» u otra estrategia?', rows: 4, min: 50 }
          ] }
      ]
    },
    /* ---------------- PASO 5 ---------------- */
    {
      id: 'conflictos', t: 'Conflictos y situaciones nuevas', d: 'Estilos ante el conflicto, negociación y mediación, y cómo convertir un cambio en una oportunidad.', ce: ['g'], tiempo: '2 sesiones',
      bloques: [
        { t: 'p', x: 'Un <b>conflicto</b> aparece cuando dos o más partes tienen intereses, opiniones o necesidades que parecen incompatibles. Es inevitable en cualquier equipo y no es negativo en sí: bien gestionado, mejora las decisiones y las relaciones.' },
        { t: 'tabla', cab: ['Tipo de conflicto', 'Ejemplo'], filas: [
          ['De intereses', 'Dos personas quieren las mismas vacaciones.'],
          ['De información', 'Cada uno tiene una versión distinta de la instrucción.'],
          ['De relación', 'Una mala experiencia previa contamina todo.'],
          ['De valores', 'Distinta idea de lo que es correcto o justo.'],
          ['De organización', 'Funciones mal definidas: nadie sabe a quién le toca.']
        ] },
        { t: 'h', x: 'Cinco estilos ante el conflicto' },
        { t: 'tabla', cab: ['Estilo', 'Qué hace', 'Cuándo puede servir'], filas: [
          ['Competir', 'Busca ganar, aunque el otro pierda.', 'Una emergencia o una cuestión de seguridad.'],
          ['Evitar', 'Aplaza o ignora el problema.', 'Asuntos triviales o cuando hace falta enfriar.'],
          ['Ceder', 'Da prioridad al otro.', 'Cuando el tema importa poco y la relación mucho.'],
          ['Transigir', 'Cada parte renuncia a algo.', 'Para llegar a un acuerdo rápido.'],
          ['Colaborar', 'Busca una solución en la que ganen todos.', 'Cuando el tema y la relación importan. Es el más eficaz a largo plazo.']
        ] },
        { t: 'h', x: 'Cómo se resuelve' },
        { t: 'claves', items: [
          { ic: 'chat', b: 'Negociación', p: 'Las partes hablan directamente y buscan un acuerdo.' },
          { ic: 'users', b: 'Mediación', p: 'Una persona neutral ayuda a dialogar, pero no decide: el acuerdo es de las partes.' },
          { ic: 'scale', b: 'Arbitraje', p: 'Una persona neutral escucha y decide, y las partes aceptan su decisión.' }
        ] },
        { t: 'lista', ord: true, x: '<b>Pasos para negociar colaborando:</b>', items: ['Calmaos antes de hablar (STOP).', 'Escuchad la versión del otro sin interrumpir.', 'Definid el problema, no a la persona.', 'Separad las <b>posiciones</b> («quiero el viernes») de los <b>intereses</b> («necesito llegar al tren»).', 'Proponed varias opciones.', 'Elegid la que mejor cubra los intereses de los dos.', 'Acordad cómo y cuándo se revisará.'] },
        { t: 'nota', tipo: 't', b: 'Situaciones nuevas.', x: 'Un cambio de servicio o de programa, una reorganización o un puesto nuevo generan incertidumbre. Reacciona con flexibilidad: pregunta, aprende lo nuevo, busca qué oportunidad te abre (una competencia nueva, más visibilidad) y gestiona la dificultad paso a paso. Esa capacidad de recuperarte y adaptarte se llama <b>resiliencia</b>.' },
        { t: 'act', id: 'estilos', h: 'Identifica el estilo', ce: ['g'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_est', t: 'clas', cats: ['Competir', 'Evitar', 'Ceder', 'Transigir', 'Colaborar'], items: [
              { x: '«Lo hacemos a mi manera y punto.»', ok: 0, fb: 'Solo cuenta ganar.' },
              { x: '«Mejor no digo nada, ya se arreglará.»', ok: 1, fb: 'Aplaza el problema.' },
              { x: '«Vale, como quieras tú.» (aunque te importa)', ok: 2, fb: 'Renuncias a tu interés.' },
              { x: '«Este mes elijo yo el turno y el próximo tú.»', ok: 3, fb: 'Cada uno cede algo.' },
              { x: '«¿Qué necesitas tú y qué necesito yo? Busquemos algo que nos sirva a los dos.»', ok: 4, fb: 'Ganar los dos.' }
            ] },
            { k: 'test_res', t: 'test', items: [
              { q: 'Dos compañeros piden a la coordinadora que les ayude a hablar, pero la decisión será de ellos. Es…', ops: ['Negociación', 'Mediación', 'Arbitraje', 'Evitación'], ok: 1, fb: 'El tercero facilita, no decide.' },
              { q: 'En «quiero salir a las 15:00», ¿qué es el interés?', ops: ['Salir a las 15:00', 'La razón por la que lo quiere, por ejemplo recoger a su hija', 'Ganar la discusión', 'No hay interés'], ok: 1, fb: 'El interés es la necesidad que hay detrás de la posición.' },
              { q: 'Ante un cambio de programa informático, la reacción más positiva es…', ops: ['Quejarse', 'Ignorarlo', 'Aprenderlo y ver qué te aporta', 'Pedir el antiguo'], ok: 2, fb: 'Flexibilidad y oportunidad.' }
            ] }
          ] },
        { t: 'act', id: 'caso-idi', solo: 'idi', h: 'Caso: las vacaciones del servicio', ce: ['e', 'g'], modo: 'Individual o en pareja · 25 min',
          x: '<p>En el servicio de radiología hay dos técnicos superiores, Iván y Sara. Los dos han pedido la primera quincena de agosto. Solo puede librar uno. Iván dice que «le toca porque el año pasado no pudo». Sara tiene su boda ese mes. La conversación se ha puesto tensa en el vestuario y el resto del equipo empieza a tomar partido.</p>',
          campos: [
            { k: 'c_tipo', t: 'sel', l: '¿Qué tipo de conflicto es?', ops: ['De intereses', 'De información', 'De valores', 'De organización'] },
            { k: 'c_intereses', t: 'area', l: 'Posiciones e intereses de cada uno', rows: 3, min: 30 },
            { k: 'c_emocion', t: 'area', l: '¿Qué emociones hay en juego y qué estrategia emocional recomendarías a cada uno antes de hablar?', rows: 3, min: 30 },
            { k: 'c_solucion', t: 'area', l: 'Propón el proceso (negociación o mediación) y al menos dos soluciones colaborativas.', rows: 4, min: 50 }
          ] },
        { t: 'act', id: 'caso-afa', solo: 'afa', h: 'Caso: el plazo de los impuestos', ce: ['e', 'g'], modo: 'Individual o en pareja · 25 min',
          x: '<p>En una gestoría, Lucas y Elena preparan las declaraciones trimestrales. Lucas no ha recibido a tiempo los datos que Elena debía pasarle y el plazo vence el viernes. Lucas se lo reprocha en voz alta delante de un cliente. Elena se defiende diciendo que nadie le dijo que esa tarea era suya.</p>',
          campos: [
            { k: 'c_tipo', t: 'sel', l: '¿Qué tipo de conflicto es?', ops: ['De intereses', 'De información', 'De valores', 'De organización'] },
            { k: 'c_intereses', t: 'area', l: 'Posiciones e intereses de cada uno', rows: 3, min: 30 },
            { k: 'c_emocion', t: 'area', l: '¿Qué emociones hay en juego y qué estrategia emocional recomendarías a cada uno antes de hablar?', rows: 3, min: 30 },
            { k: 'c_solucion', t: 'area', l: 'Propón el proceso (negociación o mediación), una solución para el plazo y una medida para que no vuelva a pasar.', rows: 4, min: 50 }
          ] },
        { t: 'act', id: 'cambio', h: 'Una situación nueva', ce: ['g'], modo: 'Individual · 10 min',
          campos: [
            { k: 'nuevo', t: 'area', l: 'Piensa en un cambio que vivirás pronto (empezar la formación en empresa, un trabajo, un equipo nuevo). ¿Qué dificultad prevés, qué oportunidad te abre y qué estrategia emocional usarás?', rows: 4, min: 50 }
          ] }
      ]
    },
    /* ---------------- PASO 6 ---------------- */
    {
      id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas y tu autoevaluación.', ce: ['a', 'b', 'd', 'e', 'f', 'g'], tiempo: '20 min',
      bloques: [
        { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['a', 'b', 'd', 'e', 'f', 'g'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: 'Las competencias personales y sociales…', ops: ['Solo importan en puestos de atención al público', 'Influyen en que te contraten, te mantengan y te promocionen', 'Las sustituye el título', 'No se pueden mejorar'], ok: 1, fb: 'Pesan tanto como las técnicas.' },
              { q: 'Lo que distingue un equipo de un grupo es…', ops: ['El número de personas', 'Un objetivo común, roles complementarios y responsabilidad compartida', 'Tener un jefe', 'Trabajar en la misma sala'], ok: 1, fb: 'Interdependencia y objetivo común.' },
              { q: 'El rol que revisa detalles y cuida los plazos es…', ops: ['Cerebro', 'Finalizador', 'Cohesionador', 'Investigador de recursos'], ok: 1, fb: 'Rol de acción.' },
              { q: 'Compartir el liderazgo significa…', ops: ['Que nadie decide', 'Que lidera en cada momento quien más aporta a esa tarea y todos responden de lo decidido', 'Votarlo todo', 'Cambiar de equipo'], ok: 1, fb: 'Iniciativa y responsabilidad repartidas.' },
              { q: 'Preparar con tiempo un examen de dentro de dos semanas está en el cuadrante…', ops: ['Urgente e importante', 'Importante y no urgente', 'Urgente y no importante', 'Ni urgente ni importante'], ok: 1, fb: 'Planifícalo.' },
              { q: 'Al programar un proyecto, prever dificultades consiste en…', ops: ['Ser pesimista', 'Identificar qué puede fallar y preparar un plan B', 'Añadir más tareas', 'No asignar responsables'], ok: 1, fb: 'Y fijar hitos de revisión.' },
              { q: 'La técnica STOP sirve para…', ops: ['Dejar de trabajar', 'Hacer una pausa y elegir cómo responder a una emoción', 'Cortar una conversación', 'Organizar tareas'], ok: 1, fb: 'Para, toma aire, observa, prosigue.' },
              { q: '«Cuando llego y no tengo los datos, me agobio; ¿podemos fijar una hora de entrega?» es…', ops: ['Un reproche', 'Un mensaje «yo»', 'Un estilo competitivo', 'Arbitraje'], ok: 1, fb: 'Expresa sin atacar.' },
              { q: 'En la mediación…', ops: ['El mediador decide', 'Las partes llegan a su propio acuerdo con ayuda de un tercero neutral', 'Gana quien tiene razón', 'Se evita el conflicto'], ok: 1, fb: 'En el arbitraje, en cambio, el tercero decide.' },
              { q: 'Ante una situación nueva, actuar con inteligencia emocional es…', ops: ['Resistirse al cambio', 'Reconocer la incertidumbre, aprender y buscar la oportunidad', 'Esperar a que pase', 'Quejarse en grupo'], ok: 1, fb: 'Flexibilidad y resiliencia.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['a', 'b', 'd', 'e', 'f', 'g'], modo: 'Individual · 5 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
              { c: 'Competencias y empleabilidad (CE a)', d: ['Las nombro', 'Explico por qué importan', 'Las relaciono con ofertas de mi sector', 'Además, me diagnostico y me propongo mejorar'] },
              { c: 'Trabajo en equipo (CE b)', d: ['Participo poco', 'Cumplo mi parte', 'Participo en objetivos y decisiones y asumo responsabilidades', 'Además, lidero cuando hace falta y ayudo al equipo'] },
              { c: 'Tiempo y programación (CE d y f)', d: ['Me organizo poco', 'Priorizo con ayuda', 'Priorizo y programo con cronograma', 'Además, prevengo dificultades y ajusto el plan'] },
              { c: 'Emociones y conflictos (CE e y g)', d: ['Me dejo llevar', 'Reconozco mis emociones', 'Aplico estrategias y propongo soluciones colaborativas', 'Además, convierto conflictos y cambios en oportunidades'] }
            ] }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.insst.es/', x: 'Instituto Nacional de Seguridad y Salud en el Trabajo (INSST)', d: 'factores psicosociales, organización del trabajo y gestión de conflictos' },
    { u: 'https://www.todofp.es/', x: 'TodoFP (Ministerio de Educación, Formación Profesional y Deportes)', d: 'competencias profesionales, personales y sociales de los títulos' },
    { u: 'https://europass.europa.eu/es', x: 'Europass (Comisión Europea)', d: 'competencias transversales y empleabilidad' }
  ],
  docente: '<p>Tema interactivo para los CE a, b, d, e, f y g del RA 2 (UD 2). El CE c tiene su propio recurso, el «Taller de comunicación profesional» de la misma unidad, y este tema no lo repite. Sirve para los dos ciclos: el alumnado elige su ciclo y cambian el ejemplo de cronograma y el caso de conflicto.</p><p>Los CE b, d y f piden participación real. El tema da las herramientas (acuerdo de equipo, cronograma, balance individual); la evaluación se completa con la observación del trabajo en equipo en clase. Las actividades de los pasos 2 y 3 pueden hacerse sobre el proyecto emprendedor del módulo.</p><p>Evidencias: CE a, paso 1; CE b, paso 2; CE d y f, paso 3; CE e, paso 4 y caso del paso 5; CE g, paso 5.</p>'
};
