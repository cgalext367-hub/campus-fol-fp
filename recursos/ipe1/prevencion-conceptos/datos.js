/* Tema interactivo · IPE I · UD 1 «La prevención de riesgos: conceptos básicos»
   RA 2, CE a. Contenidos de la programación didáctica de IPE I (1.º Imagen para el Diagnóstico y Medicina Nuclear),
   contrastados con la unidad equivalente del libro del módulo. Textos, casos y actividades originales.
   Normas citadas por su nombre y comprobadas en el BOE (diciembre de 2026).
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
window.CDATOS = {
  id: 'prevencion-conceptos',
  modulo: { k: 'ipe1', nombre: 'IPE I', largo: 'Itinerario personal para la empleabilidad I', color: '#1F5BC4', dark: '#17479B', t: '#E6EEFB', t2: '#D3E1F8' },
  ud: { n: 1, t: 'La prevención de riesgos: conceptos básicos', tab: 'aprende' },
  titulo: 'Tema interactivo: trabajar con salud',
  tipo: 'Tema interactivo',
  icono: 'shield',
  lema: 'Qué es la salud laboral, qué puede dañarla en un servicio de imagen para el diagnóstico y por qué la prevención es cosa de todo el equipo.',
  ra: { n: 2, x: 'Adquiere las competencias necesarias para el desempeño de las funciones de nivel básico en Prevención de Riesgos Laborales.' },
  ce: [
    { l: 'a', x: 'Se ha valorado la importancia de la cultura preventiva en todos los ámbitos actividades de la empresa u organismo equiparado relacionado las condiciones laborales con la salud de la persona trabajadora identificando y clasificando los factores de riesgo en la actividad y los daños derivados de los mismos, especialmente las situaciones de riesgo más habituales en los entornos de trabajo del sector profesional relacionado con el título.' }
  ],
  entrega: {
    t: 'Tu tema en PDF',
    x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Reúne tus clasificaciones de factores de riesgo y de daños, tu análisis del caso «Turno de tarde en el TAC» y tu decálogo de cultura preventiva para un servicio de imagen.'
  },
  privacidad: 'No escribas datos de salud tuyos ni de otras personas.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'salud', t: 'Salud, trabajo y cultura preventiva', d: 'Qué es la salud laboral, cómo influyen las condiciones de trabajo y qué significa tener cultura preventiva.', ce: ['a'], tiempo: '1 sesión',
      bloques: [
        { t: 'h', x: 'La salud no es solo «no estar enfermo»' },
        { t: 'p', x: 'La Organización Mundial de la Salud define la salud como un <b>estado de completo bienestar físico, mental y social</b>, y no solamente la ausencia de enfermedad. El trabajo influye en las tres dimensiones: puede dañarlas, pero también mejorarlas, porque da ingresos, relaciones, reconocimiento y sentido a lo que hacemos.' },
        { t: 'claves', items: [
          { ic: 'heart', b: 'Bienestar físico', p: 'Que el cuerpo funcione sin lesiones ni enfermedades. Se pierde, por ejemplo, con una lumbalgia por mover pacientes sin ayuda.' },
          { ic: 'bulb', b: 'Bienestar mental', p: 'Equilibrio emocional y capacidad para afrontar las exigencias. Se pierde, por ejemplo, con ansiedad por una presión asistencial constante.' },
          { ic: 'users', b: 'Bienestar social', p: 'Buenas relaciones, reconocimiento y expectativas de futuro. Se pierde, por ejemplo, con un mal ambiente en el equipo o con agresiones de usuarios.' }
        ] },
        { t: 'h', x: 'Cuatro conceptos que vas a usar en todo el bloque' },
        { t: 'tabla', cab: ['Concepto', 'Qué significa', 'Ejemplo en un servicio de imagen'], filas: [
          ['Condición de trabajo', 'Cualquier característica del trabajo que puede influir en la seguridad y la salud: locales, instalaciones, equipos, agentes físicos, químicos y biológicos, procedimientos y organización.', 'La sala de radiología, el equipo de TC, el horario de turnos o la forma de repartir las pruebas.'],
          ['Riesgo laboral', 'La posibilidad de que una persona trabajadora sufra un daño derivado del trabajo. Su gravedad se valora combinando la <b>probabilidad</b> de que ocurra y la <b>severidad</b> del daño.', 'Recibir dosis de radiación si la puerta plomada no cierra o si se permanece en la sala durante el disparo.'],
          ['Daño derivado del trabajo', 'Enfermedades, patologías o lesiones sufridas con motivo u ocasión del trabajo.', 'Un pinchazo con una aguja al retirar una vía de contraste.'],
          ['Prevención', 'El conjunto de actividades o medidas adoptadas o previstas en todas las fases de la actividad de la empresa para evitar o disminuir los riesgos derivados del trabajo.', 'Revisar los equipos, formar al personal, señalizar las zonas y planificar las tareas.']
        ] },
        { t: 'nota', tipo: 'info', b: 'De dónde salen estas definiciones.', x: 'La Ley 31/1995, de Prevención de Riesgos Laborales, define el riesgo laboral, los daños derivados del trabajo, la prevención y la condición de trabajo. Es la norma básica de todo el bloque de prevención y está publicada en el BOE.' },
        { t: 'h', x: 'Cultura preventiva: la prevención como forma de trabajar' },
        { t: 'p', x: 'Una empresa tiene <b>cultura preventiva</b> cuando la seguridad y la salud forman parte de su manera habitual de trabajar, en todas sus actividades y en todos sus niveles: desde la dirección que decide qué equipos compra hasta la técnica que prepara la sala antes de cada prueba. La ley exige que la prevención se <b>integre</b> en el sistema de gestión de la empresa; no basta con tener papeles ni con un técnico de prevención que «se encarga de eso».' },
        { t: 'tabla', cab: ['Cultura reactiva', 'Cultura preventiva'], filas: [
          ['Se actúa después del accidente.', 'Se anticipan los riesgos antes de que causen daños.'],
          ['La seguridad es cosa del técnico de prevención.', 'La seguridad es responsabilidad de todo el equipo, cada uno en su nivel.'],
          ['Los incidentes sin lesión se olvidan.', 'Los incidentes se comunican y se analizan para aprender de ellos.'],
          ['Las normas se cumplen cuando hay inspección.', 'Las normas se entienden y se cumplen porque protegen a las personas.'],
          ['El EPI «molesta» y se quita.', 'Se usa el EPI adecuado y se busca antes una medida colectiva que lo haga menos necesario.']
        ] },
        { t: 'p', x: 'Un estudio clásico sobre accidentes industriales, el de Frank Bird, mostró que por cada accidente grave se producen muchos accidentes leves y cientos de <b>incidentes</b> sin lesión. Si los incidentes se comunican y se corrigen, se cortan las causas antes de que alguien resulte herido. Esa es la idea de la cultura preventiva.' },
        { t: 'claves', items: [
          { ic: 'users', b: 'Para las personas', p: 'Evita sufrimiento, lesiones y enfermedades que pueden acompañar a alguien toda la vida.' },
          { ic: 'scale', b: 'Para la empresa', p: 'Evita sanciones y responsabilidades legales, bajas, sustituciones y pérdida de prestigio.' },
          { ic: 'globe', b: 'Para la sociedad', p: 'Reduce el gasto sanitario y en prestaciones y mejora la calidad de los servicios, también la atención a los pacientes.' }
        ] },
        { t: 'act', id: 'cultura', h: '¿Cultura preventiva o cultura reactiva?', ce: ['a'], modo: 'Individual · 10 min',
          x: '<p>Lee lo que ocurre en el servicio de radiodiagnóstico de un hospital ficticio y decide qué tipo de cultura refleja cada situación.</p>',
          campos: [
            { k: 'clas_cultura', t: 'clas', cats: ['Cultura preventiva', 'Cultura reactiva'], items: [
              { x: 'La supervisora pide que cada técnico anote los «casi accidentes» en un registro y los comenta en la reunión semanal.', ok: 0, fb: 'Comunicar y analizar los incidentes permite corregir las causas antes de que haya lesiones.' },
              { x: 'Solo se revisa el estado de los delantales plomados cuando alguien encuentra uno roto.', ok: 1, fb: 'Se actúa después del problema. La cultura preventiva programa revisiones periódicas.' },
              { x: 'Antes de comprar un equipo nuevo, la dirección consulta al servicio de prevención y a los delegados de prevención.', ok: 0, fb: 'Integrar la prevención en las compras es un ejemplo de prevención en todos los ámbitos de la empresa.' },
              { x: 'Un técnico dice: «el dosímetro no hace falta, yo siempre salgo de la sala».', ok: 1, fb: 'Confía en su costumbre en lugar de controlar la exposición. La dosimetría permite detectar exposiciones que no se notan.' },
              { x: 'Las personas en prácticas reciben formación sobre las zonas señalizadas el primer día, antes de entrar en las salas.', ok: 0, fb: 'Formar antes de exponerse al riesgo es una obligación y una muestra de cultura preventiva.' },
              { x: 'Tras una lumbalgia de un compañero, se compra una grúa de traslado, pero nadie explica cómo usarla.', ok: 1, fb: 'Se reacciona tarde y sin formación: la medida pierde eficacia. Habría que formar y comprobar que se usa.' }
            ] },
            { k: 'refl_cultura', t: 'area', l: 'Piensa en un lugar que conozcas (tu centro, un trabajo, un deporte). ¿Qué hábito muestra cultura preventiva y cuál muestra cultura reactiva? Explícalo con un ejemplo.', rows: 4, min: 40 }
          ] }
      ]
    },
    /* ---------------- PASO 2 ---------------- */
    {
      id: 'factores', t: 'Los factores de riesgo', d: 'Los cuatro grupos de factores de riesgo y los más habituales en un servicio de imagen para el diagnóstico y medicina nuclear.', ce: ['a'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Un <b>factor de riesgo</b> es una condición de trabajo que puede provocar un daño. Para analizarlos de forma ordenada, se agrupan en cuatro familias. En la UD 2 los estudiarás uno a uno; aquí aprenderás a reconocerlos y a clasificarlos.' },
        { t: 'claves', items: [
          { ic: 'warn', b: '1. Condiciones de seguridad', p: 'Lugares de trabajo, equipos e instalaciones: suelos, escaleras, cables, máquinas, electricidad, incendios. Suelen causar <b>accidentes</b>.' },
          { ic: 'globe', b: '2. Condiciones medioambientales', p: 'Agentes <b>físicos</b> (radiaciones, ruido, temperatura, iluminación, campos magnéticos), <b>químicos</b> (sustancias y productos) y <b>biológicos</b> (virus, bacterias, hongos). Suelen causar <b>enfermedades</b>.' },
          { ic: 'layers', b: '3. Carga de trabajo', p: '<b>Física</b> (esfuerzos, posturas, movilización de pacientes) y <b>mental</b> (cantidad de información, atención, rapidez en las decisiones). Causan fatiga y trastornos musculoesqueléticos.' },
          { ic: 'clock', b: '4. Organización del trabajo', p: 'Turnos y noches, ritmo, autonomía, relaciones, trato con usuarios, conciliación. Son los <b>factores psicosociales</b>: estrés, insatisfacción, agotamiento.' }
        ] },
        { t: 'h', x: 'Tu sector: los riesgos más habituales' },
        { t: 'tabla', cab: ['Dónde', 'Factor de riesgo', 'Grupo'], filas: [
          ['Radiología convencional, TC, mamografía, radiología intervencionista', 'Radiaciones ionizantes (irradiación externa).', 'Medioambiental · agente físico'],
          ['Medicina nuclear', 'Radiofármacos: irradiación externa y <b>contaminación</b> radiactiva al prepararlos, administrarlos o manipular residuos y excretas.', 'Medioambiental · agente físico'],
          ['Resonancia magnética', 'Campo magnético intenso (objetos metálicos que salen despedidos, implantes), ruido elevado y gases criogénicos.', 'Medioambiental · agente físico y condiciones de seguridad'],
          ['Todas las salas', 'Contacto con pacientes, sangre y fluidos; pinchazos al canalizar vías para contrastes.', 'Medioambiental · agente biológico'],
          ['Salas de contraste y limpieza', 'Contrastes, desinfectantes y productos de limpieza.', 'Medioambiental · agente químico'],
          ['Traslado y colocación de pacientes', 'Movilización de personas, posturas forzadas, peso del delantal plomado.', 'Carga de trabajo · física'],
          ['Puesto de informes y posprocesado', 'Trabajo con pantallas, atención sostenida, errores con consecuencias.', 'Carga de trabajo · mental'],
          ['Urgencias y guardias', 'Turnos, noches, presión asistencial, posibles agresiones de usuarios.', 'Organización del trabajo'],
          ['Equipos y salas', 'Cables por el suelo, equipos de alta tensión, mesas y brazos móviles que pueden atrapar.', 'Condiciones de seguridad']
        ] },
        { t: 'nota', tipo: 'warn', b: 'Las radiaciones no se ven ni se sienten.', x: 'Por eso la protección radiológica se apoya en tres reglas: <b>tiempo</b> (estar expuesto el menor tiempo posible), <b>distancia</b> (alejarse de la fuente) y <b>blindaje</b> (interponer barreras: paredes y puertas plomadas, mamparas, delantales). Además, las zonas se señalizan con un trébol y se controla la dosis de cada persona con dosímetros.' },
        { t: 'tabla', cab: ['Señal (trébol sobre fondo blanco)', 'Tipo de zona'], filas: [
          ['Trébol gris azulado', 'Zona vigilada'],
          ['Trébol verde', 'Zona controlada'],
          ['Trébol amarillo', 'Zona controlada de permanencia limitada'],
          ['Trébol naranja', 'Zona controlada de permanencia reglamentada'],
          ['Trébol rojo', 'Zona controlada de acceso prohibido']
        ] },
        { t: 'p', x: '<span class="small muted">Colores según el Reglamento sobre protección de la salud contra los riesgos derivados de la exposición a las radiaciones ionizantes (Real Decreto 1029/2022). Lo estudiarás a fondo en los módulos técnicos de tu ciclo.</span>' },
        { t: 'act', id: 'clasifica', h: 'Clasifica los factores de riesgo de un servicio de imagen', ce: ['a'], modo: 'Individual · 15 min',
          x: '<p>Durante una mañana en el servicio de imagen de un hospital ficticio se observan estas situaciones. Indica a qué grupo pertenece cada factor de riesgo.</p>',
          campos: [
            { k: 'clas_fact', t: 'clas', cats: ['Condiciones de seguridad', 'Condiciones medioambientales', 'Carga de trabajo', 'Organización del trabajo'], items: [
              { x: 'Un alargador cruza el pasillo de la sala de ecografía.', ok: 0, fb: 'Es una condición del lugar de trabajo que puede causar caídas: condiciones de seguridad.' },
              { x: 'La técnica permanece junto al paciente durante una radiografía portátil en la UCI.', ok: 1, fb: 'Se expone a radiación ionizante, un agente físico: condiciones medioambientales.' },
              { x: 'Hay que pasar a un paciente de 110 kg de la camilla a la mesa del TC.', ok: 2, fb: 'Es un esfuerzo físico al movilizar a una persona: carga física de trabajo.' },
              { x: 'Se canaliza una vía para administrar contraste y la aguja queda sin capuchón en la bandeja.', ok: 1, fb: 'El riesgo es el contacto con sangre (agente biológico): condiciones medioambientales. La aguja suelta es, además, un fallo de orden.' },
              { x: 'Esta semana hay tres turnos de noche seguidos y la plantilla está incompleta.', ok: 3, fb: 'Turnos, noches y falta de personal son factores de la organización del trabajo.' },
              { x: 'El técnico de posprocesado revisa cientos de imágenes seguidas con plazos muy ajustados.', ok: 2, fb: 'Atención sostenida y presión de tiempo: carga mental de trabajo.' },
              { x: 'Un acompañante entra en la sala de resonancia con unas llaves en el bolsillo.', ok: 1, fb: 'El campo magnético es un agente físico. El objeto puede salir despedido: el daño sería un accidente.' },
              { x: 'Un familiar insulta y amenaza al personal por la espera.', ok: 3, fb: 'El trato con usuarios y la violencia de terceros se analizan como factores psicosociales de la organización.' },
              { x: 'Se limpian las superficies con un desinfectante concentrado sin ventilar la sala.', ok: 1, fb: 'Es un agente químico: condiciones medioambientales.' },
              { x: 'La mesa motorizada del angiógrafo se mueve mientras alguien tiene la mano debajo.', ok: 0, fb: 'Es un riesgo de atrapamiento por un equipo de trabajo: condiciones de seguridad.' }
            ] },
            { k: 'factor_propio', t: 'area', l: 'Elige una sala de tu sector (radiología convencional, TC, resonancia, medicina nuclear o mamografía) y describe tres factores de riesgo de grupos distintos que encontrarías en ella.', rows: 4, min: 40 }
          ] }
      ]
    },
    /* ---------------- PASO 3 ---------------- */
    {
      id: 'danos', t: 'Los daños derivados del trabajo', d: 'Accidente de trabajo, enfermedad profesional y otras patologías: cómo distinguirlos y por qué importa.', ce: ['a'], tiempo: '1 o 2 sesiones',
      bloques: [
        { t: 'p', x: 'Cuando la prevención falla, aparecen los <b>daños derivados del trabajo</b>. Se distinguen las <b>patologías específicas</b>, que la ley reconoce de forma expresa (el accidente de trabajo y la enfermedad profesional), y las <b>patologías inespecíficas</b>, que pueden tener su origen en el trabajo pero también en otras causas (fatiga, estrés, insatisfacción, envejecimiento prematuro).' },
        { t: 'h', x: 'El accidente de trabajo' },
        { t: 'p', x: 'La Ley General de la Seguridad Social lo define como <b>toda lesión corporal que la persona trabajadora sufra con ocasión o por consecuencia del trabajo que ejecute por cuenta ajena</b>. Las personas trabajadoras autónomas también tienen protección por accidente de trabajo en su régimen. Hacen falta tres elementos: una <b>lesión</b>, un <b>trabajo</b> y una <b>relación</b> entre los dos.' },
        { t: 'lista', x: 'La ley considera también accidente de trabajo, entre otros:', items: [
          '<b>El accidente «in itinere»</b>: el que se sufre al ir al trabajo o al volver de él, por el recorrido habitual y sin interrupciones por motivos personales.',
          '<b>El accidente en misión</b>: el que ocurre en un desplazamiento por orden de la empresa (por ejemplo, ir a otro centro para cubrir una guardia).',
          'El que se sufre al desempeñar <b>cargos sindicales</b> electivos, y al ir o volver del lugar donde se ejercen.',
          'El que ocurre haciendo <b>tareas distintas</b> de las propias, por orden de la empresa o por iniciativa propia en interés del buen funcionamiento del servicio.',
          'El ocurrido en <b>actos de salvamento</b> relacionados con el trabajo.',
          'Las <b>enfermedades no incluidas en el cuadro</b> de enfermedades profesionales que se contraigan por la realización del trabajo, si se prueba que este fue su causa exclusiva.',
          'Las enfermedades que ya se tenían y que <b>se agravan</b> por la lesión del accidente, y las <b>complicaciones</b> derivadas del accidente o de su tratamiento.'
        ] },
        { t: 'nota', tipo: 'info', b: 'La presunción a favor de la persona trabajadora.', x: 'Salvo prueba en contrario, son accidente de trabajo las lesiones que se sufren <b>durante el tiempo y en el lugar de trabajo</b>. Por eso, por ejemplo, un infarto en plena jornada se presume accidente de trabajo, salvo que se demuestre que no tuvo relación con el trabajo.' },
        { t: 'tabla', cab: ['No es accidente de trabajo', 'Sí es accidente de trabajo aunque haya un fallo'], filas: [
          ['El causado por <b>fuerza mayor extraña al trabajo</b> (algo imprevisible y ajeno a la tarea, como un terremoto). La insolación, el rayo y fenómenos parecidos no se consideran fuerza mayor.', 'La <b>imprudencia profesional</b>: el descuido que nace de la confianza al repetir una tarea habitual (colocar al paciente sin mirar el cable de siempre).'],
          ['El causado por <b>dolo</b> (provocarse la lesión a propósito) o por <b>imprudencia temeraria</b> (asumir sin necesidad un peligro evidente, desobedeciendo órdenes claras).', 'La <b>culpa de la empresa, de un compañero o de un tercero</b>, siempre que el hecho tenga relación con el trabajo.']
        ] },
        { t: 'h', x: 'La enfermedad profesional' },
        { t: 'p', x: 'Es la contraída <b>a consecuencia del trabajo por cuenta ajena</b> en las <b>actividades</b> que señala el <b>cuadro oficial de enfermedades profesionales</b> y provocada por los <b>agentes</b> que ese cuadro indica para cada enfermedad (Real Decreto 1299/2006). Si la enfermedad, la actividad y el agente están en el cuadro, no hace falta probar que el trabajo la causó.' },
        { t: 'claves', items: [
          { ic: 'layers', b: 'Seis grupos', p: 'El cuadro agrupa las enfermedades por su causa: agentes químicos; agentes físicos; agentes biológicos; inhalación de sustancias; enfermedades de la piel; y agentes cancerígenos.' },
          { ic: 'clock', b: 'Aparece poco a poco', p: 'A diferencia del accidente, la enfermedad profesional se desarrolla por exposición repetida y puede manifestarse años después.' },
          { ic: 'shield', b: 'En tu sector', p: 'El cuadro recoge las enfermedades provocadas por <b>radiaciones ionizantes</b> (en los grupos de agentes físicos y de cancerígenos, citando expresamente la radiología y la medicina nuclear) y las <b>infecciones</b> del personal de asistencia sanitaria (agentes biológicos).' }
        ] },
        { t: 'tabla', cab: ['', 'Accidente de trabajo', 'Enfermedad profesional'], filas: [
          ['Cómo aparece', 'De forma repentina.', 'De forma lenta y progresiva.'],
          ['Causa', 'Un hecho concreto: caída, golpe, pinchazo, atrapamiento.', 'La exposición mantenida a un agente del cuadro.'],
          ['Prueba', 'Hay que demostrar la relación con el trabajo, salvo la presunción de tiempo y lugar.', 'Si está en el cuadro, la relación se presume.'],
          ['Ejemplo en tu sector', 'Torcedura de tobillo al tropezar con un cable en la sala.', 'Infección contraída por exposición continuada a agentes biológicos en el trabajo asistencial.']
        ] },
        { t: 'h', x: 'Otras patologías del trabajo' },
        { t: 'claves', items: [
          { ic: 'clock', b: 'Fatiga', p: 'Disminución de la capacidad física o mental tras un esfuerzo. Si no se recupera con el descanso, se vuelve crónica y facilita los errores y los accidentes.' },
          { ic: 'chat', b: 'Insatisfacción y estrés', p: 'Aparecen cuando las exigencias superan los recursos de la persona o cuando el trabajo no se valora. Pueden llevar al agotamiento profesional («burnout»).' },
          { ic: 'trend', b: 'Envejecimiento prematuro', p: 'Desgaste acelerado por condiciones duras durante muchos años: turnos, noches, posturas, presión.' }
        ] },
        { t: 'nota', tipo: 'info', b: 'Y el incidente.', x: 'Un <b>incidente</b> es un suceso que pudo causar un daño pero no lo causó (la llave que sale despedida en la resonancia y no golpea a nadie). No es un daño, pero es una señal de aviso: hay que comunicarlo.' },
        { t: 'act', id: 'califica', h: '¿Qué tipo de daño es?', ce: ['a'], modo: 'Individual o en pareja · 15 min',
          x: '<p>Todas las situaciones son ficticias. Califica cada una según lo que has estudiado y lee la explicación.</p>',
          campos: [
            { k: 'clas_dano', t: 'clas', cats: ['Accidente de trabajo', 'Enfermedad profesional', 'No es accidente de trabajo', 'Incidente (sin daño)'], items: [
              { x: 'Raúl, técnico de radiología, se pincha con una aguja al retirar una vía de contraste.', ok: 0, fb: 'Lesión repentina durante el trabajo: accidente de trabajo. Además, se activa el protocolo de exposición biológica.' },
              { x: 'Inés sufre un golpe con el coche cuando iba directamente de casa al hospital por su camino habitual.', ok: 0, fb: 'Es un accidente «in itinere»: al ir al trabajo, por el recorrido habitual y sin desvíos personales.' },
              { x: 'Tras años de trabajo asistencial, a un técnico se le diagnostica una infección incluida en el cuadro para el personal sanitario.', ok: 1, fb: 'Aparece por exposición continuada a un agente biológico recogido en el cuadro para esa actividad: enfermedad profesional.' },
              { x: 'Durante la jornada, una técnica se cae al patinar con un monopatín por el pasillo para divertirse, pese a la prohibición expresa.', ok: 2, fb: 'Asume un peligro evidente e innecesario desobedeciendo una orden clara: imprudencia temeraria. No es accidente de trabajo.' },
              { x: 'Un celador se lesiona la espalda al ayudar, sin que se lo pidan, a mover un equipo para que la sala pueda funcionar.', ok: 0, fb: 'Tareas distintas de las suyas, por iniciativa propia en interés del servicio: sigue siendo accidente de trabajo.' },
              { x: 'Una llave sale despedida hacia el imán de la resonancia y se queda pegada al equipo sin golpear a nadie.', ok: 3, fb: 'No hay lesión, pero pudo haberla: es un incidente que hay que comunicar y analizar.' },
              { x: 'Lola se tuerce un tobillo el sábado jugando al pádel con amigos.', ok: 2, fb: 'No tiene relación con el trabajo: es un accidente no laboral.' },
              { x: 'Un técnico sufre un infarto mientras realiza un TC de urgencia.', ok: 0, fb: 'Se presume accidente de trabajo porque ocurre en tiempo y lugar de trabajo, salvo que se demuestre que no tuvo relación con él.' }
            ] }
          ] }
      ]
    },
    /* ---------------- PASO 4 ---------------- */
    {
      id: 'medidas', t: 'Prevenir y proteger', d: 'Los principios de la acción preventiva, las técnicas preventivas y la diferencia entre prevención, protección colectiva y EPI.', ce: ['a'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Una vez identificados los factores de riesgo, la empresa tiene que actuar siguiendo un orden. La Ley de Prevención de Riesgos Laborales fija los <b>principios de la acción preventiva</b>:' },
        { t: 'lista', ord: true, items: [
          '<b>Evitar</b> los riesgos.',
          '<b>Evaluar</b> los riesgos que no se puedan evitar.',
          '<b>Combatir</b> los riesgos en su origen.',
          '<b>Adaptar el trabajo a la persona</b>: diseño de puestos, equipos y métodos, para reducir el trabajo monótono y repetitivo.',
          'Tener en cuenta la <b>evolución de la técnica</b>.',
          '<b>Sustituir</b> lo peligroso por lo que entrañe poco o ningún peligro.',
          '<b>Planificar</b> la prevención, integrando técnica, organización, condiciones de trabajo, relaciones sociales y factores ambientales.',
          'Dar <b>prioridad a la protección colectiva</b> sobre la individual.',
          'Dar las debidas <b>instrucciones</b> a las personas trabajadoras.'
        ] },
        { t: 'h', x: 'Prevención y protección no son lo mismo' },
        { t: 'claves', items: [
          { ic: 'target', b: 'Prevención', p: 'Actúa sobre el <b>origen</b> del riesgo para que el daño no llegue a producirse: recoger los cables, reparar la puerta plomada, programar las citas para evitar picos de trabajo.' },
          { ic: 'shield', b: 'Protección colectiva', p: 'Pone una barrera entre el riesgo y <b>todas</b> las personas expuestas: mampara plomada, puesto de control blindado, barandillas, ventilación, contenedores para agujas.' },
          { ic: 'user', b: 'Protección individual (EPI)', p: 'Equipos que lleva <b>cada persona</b>: delantal y protector de tiroides plomados, gafas plomadas, guantes. Es el último recurso, cuando lo anterior no basta.' }
        ] },
        { t: 'h', x: 'Las técnicas preventivas' },
        { t: 'tabla', cab: ['Técnica', 'Qué hace', 'Ejemplo en tu sector'], filas: [
          ['Seguridad en el trabajo', 'Evita los accidentes actuando sobre lugares, equipos e instalaciones.', 'Revisar los frenos de las camillas y los enclavamientos de las puertas.'],
          ['Higiene industrial', 'Evita las enfermedades profesionales controlando los agentes físicos, químicos y biológicos.', 'Dosimetría, control de la contaminación en medicina nuclear, ventilación.'],
          ['Ergonomía', 'Adapta el trabajo a la persona.', 'Grúas y tablas de transferencia, altura regulable de mesas y monitores.'],
          ['Psicosociología aplicada', 'Mejora la organización y las relaciones para evitar estrés y agotamiento.', 'Rotación de tareas, pausas, protocolos ante agresiones.'],
          ['Vigilancia de la salud', 'Detecta a tiempo los efectos del trabajo en la salud.', 'Reconocimientos médicos específicos para el personal expuesto a radiaciones.'],
          ['Formación e información', 'Hace que cada persona conozca los riesgos y sepa protegerse.', 'Formación en protección radiológica y en el plan de emergencia.']
        ] },
        { t: 'ej', s: 'Ejemplo resuelto: el delantal que pesa', x: '<p><b>Situación.</b> En radiología intervencionista, el equipo pasa horas con delantales plomados pesados. Varias técnicas tienen dolor de espalda.</p><p><b>Factores de riesgo.</b> Radiación ionizante dispersa (agente físico) y carga física por el peso y la postura (carga de trabajo).</p><p><b>Medidas, por orden.</b> 1) Combatir en el origen: optimizar el procedimiento y el tiempo de escopia. 2) Protección colectiva: mamparas suspendidas y faldones plomados en la mesa, que reducen la radiación que llega a todo el equipo. 3) Ergonomía: delantales de dos piezas que reparten el peso en la cadera y pausas para quitárselos fuera de la sala. 4) EPI: delantal, protector de tiroides y gafas, revisados periódicamente. 5) Vigilancia de la salud y dosimetría.</p>' },
        { t: 'act', id: 'orden', h: 'Prevención, protección colectiva o EPI', ce: ['a'], modo: 'Individual · 10 min',
          x: '<p>Clasifica cada medida.</p>',
          campos: [
            { k: 'clas_med', t: 'clas', cats: ['Prevención en el origen', 'Protección colectiva', 'Protección individual (EPI)', 'Medida organizativa o de formación'], items: [
              { x: 'Colocar canaletas para que los cables no crucen el suelo de la sala.', ok: 0, fb: 'Elimina el riesgo de tropiezo en su origen.' },
              { x: 'Instalar una mampara plomada en el puesto de control.', ok: 1, fb: 'Protege a todas las personas que están en el puesto.' },
              { x: 'Usar protector de tiroides durante la escopia.', ok: 2, fb: 'Lo lleva cada persona: es un EPI.' },
              { x: 'Formar al personal nuevo en las normas de acceso a la sala de resonancia.', ok: 3, fb: 'Es formación: sin ella, las demás medidas pierden eficacia.' },
              { x: 'Poner contenedores rígidos para agujas al lado de cada camilla.', ok: 1, fb: 'Es una protección colectiva frente al pinchazo, al alcance de todo el equipo.' },
              { x: 'Sustituir un desinfectante muy irritante por otro igual de eficaz y menos peligroso.', ok: 0, fb: 'Sustituir lo peligroso por lo que entrañe menos peligro es combatir el riesgo en su origen.' },
              { x: 'Repartir las guardias para que nadie haga más de dos noches seguidas.', ok: 3, fb: 'Actúa sobre la organización del trabajo.' },
              { x: 'Usar guantes al canalizar una vía.', ok: 2, fb: 'Es un EPI frente al riesgo biológico.' }
            ] }
          ] }
      ]
    },
    /* ---------------- PASO 5 ---------------- */
    {
      id: 'caso', t: 'Caso práctico: turno de tarde en el TAC', d: 'Aplica todo lo aprendido a un caso del sector y elabora un decálogo de cultura preventiva.', ce: ['a'], tiempo: '1 o 2 sesiones',
      bloques: [
        { t: 'nota', tipo: 't', b: 'Caso ficticio.', x: 'Las personas y el hospital del caso no existen.' },
        { t: 'p', x: '<b>Turno de tarde en el TAC del Hospital Comarcal del Valle.</b> Daniela empieza sus prácticas de Imagen para el Diagnóstico en la sala de TC. La plantilla está incompleta y hay muchas urgencias. A las cinco de la tarde llega un paciente con movilidad reducida: Daniela y un compañero lo pasan a la mesa sin la tabla de transferencia, que «está en otra sala». Para ganar tiempo, el compañero canaliza la vía de contraste y deja la aguja en la bandeja. Durante la prueba, un familiar entra en la sala para acompañar al paciente y nadie le detiene. A las ocho, Daniela tropieza con el cable del inyector de contraste y se golpea la rodilla. Su tutor le dice: «No hace falta que lo apuntes, aquí estas cosas pasan siempre».' },
        { t: 'act', id: 'analisis', h: 'Analiza el caso', ce: ['a'], modo: 'En pareja · 25 min',
          x: '<p>Responde con frases completas y usa el vocabulario del tema.</p>',
          campos: [
            { k: 'tabla_caso', t: 'filas', l: 'Factores de riesgo del caso', item: 'Factor', min: 4, max: 8,
              help: 'Escribe al menos cuatro, de al menos tres grupos distintos.',
              cols: [
                { k: 'f', l: 'Factor de riesgo', ph: 'Ej.: Cable del inyector en el suelo' },
                { k: 'g', l: 'Grupo', t: 'sel', ops: ['Condiciones de seguridad', 'Condiciones medioambientales', 'Carga de trabajo', 'Organización del trabajo'] },
                { k: 'd', l: 'Daño que puede causar', ph: 'Ej.: Caída, golpe' }
              ] },
            { k: 'dano_caso', t: 'area', l: 'El golpe en la rodilla de Daniela, ¿es accidente de trabajo? Justifícalo. ¿Qué opinas de lo que le dice su tutor?', rows: 4, min: 40 },
            { k: 'medidas_caso', t: 'area', l: 'Propón una medida de prevención en el origen, una de protección colectiva, una de protección individual y una organizativa para este servicio.', rows: 5, min: 50 },
            { k: 'cultura_caso', t: 'area', l: '¿Qué muestra este caso sobre la cultura preventiva del servicio? Explica qué cambiarías en la dirección, en los mandos y en el propio equipo.', rows: 4, min: 40 }
          ] },
        { t: 'act', id: 'decalogo', h: 'Producto final: decálogo de cultura preventiva', ce: ['a'], modo: 'En equipo · 20 min',
          x: '<p>Elaborad un decálogo para el personal de un servicio de imagen. Cada norma debe nombrar un riesgo real del sector y una conducta concreta (por ejemplo: «Antes de entrar en la sala de resonancia, retiro y pido que retiren todos los objetos metálicos»).</p>',
          campos: [
            { k: 'decalogo', t: 'filas', l: 'Nuestro decálogo', item: 'Norma', min: 6, max: 10,
              cols: [
                { k: 'n', l: 'Norma', ph: 'Una conducta concreta' },
                { k: 'r', l: 'Riesgo que evita', ph: 'Ej.: Radiación dispersa' }
              ] }
          ] }
      ]
    },
    /* ---------------- PASO 6 ---------------- */
    {
      id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas con explicación y tu autoevaluación.', ce: ['a'], tiempo: '20 min',
      bloques: [
        { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['a'], modo: 'Individual · 15 min',
          x: '<p>Elige una respuesta. Al contestar verás si es correcta y por qué.</p>',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: 'Según la OMS, la salud es…', ops: ['La ausencia de enfermedad', 'Un estado de completo bienestar físico, mental y social', 'Estar en buena forma física', 'No tener bajas laborales'], ok: 1, fb: 'La definición incluye las tres dimensiones del bienestar, no solo la ausencia de enfermedad.' },
              { q: 'El riesgo laboral se valora combinando…', ops: ['La edad y la experiencia de la persona', 'La probabilidad del daño y su severidad', 'El coste de las medidas y el presupuesto', 'El número de trabajadores y el horario'], ok: 1, fb: 'Cuanto más probable y más grave sea el daño, mayor es el riesgo.' },
              { q: '¿Qué caracteriza a una empresa con cultura preventiva?', ops: ['Que tiene un técnico de prevención', 'Que integra la seguridad y la salud en todas sus actividades y niveles', 'Que no ha tenido accidentes este año', 'Que entrega EPI a todo el personal'], ok: 1, fb: 'La prevención forma parte de la forma de trabajar de todo el mundo, desde la dirección hasta cada puesto.' },
              { q: 'La radiación ionizante en una sala de rayos X es un factor de riesgo…', ops: ['De condiciones de seguridad', 'Medioambiental (agente físico)', 'De carga mental', 'De organización del trabajo'], ok: 1, fb: 'Las radiaciones son agentes físicos del ambiente de trabajo.' },
              { q: 'Las tres reglas básicas de la protección radiológica son…', ops: ['Tiempo, distancia y blindaje', 'Guantes, gafas y mascarilla', 'Evaluar, planificar y formar', 'Orden, limpieza y señalización'], ok: 0, fb: 'Menos tiempo de exposición, más distancia a la fuente y barreras que absorban la radiación.' },
              { q: 'Un trébol verde sobre fondo blanco señaliza…', ops: ['Una zona vigilada', 'Una zona controlada', 'Una zona de acceso prohibido', 'Una salida de emergencia'], ok: 1, fb: 'Verde: zona controlada. Gris azulado: vigilada. Rojo: acceso prohibido.' },
              { q: 'Un accidente al volver a casa del trabajo por el camino habitual es…', ops: ['Un accidente no laboral', 'Un accidente «in itinere», que es accidente de trabajo', 'Una enfermedad profesional', 'Un incidente'], ok: 1, fb: 'La ley considera accidente de trabajo el que se sufre al ir o volver del trabajo.' },
              { q: '¿Cuál de estos casos NO es accidente de trabajo?', ops: ['El que se produce por imprudencia profesional', 'El causado por imprudencia temeraria de la persona trabajadora', 'El sufrido en un acto de salvamento relacionado con el trabajo', 'El que ocurre haciendo una tarea distinta de la propia en interés del servicio'], ok: 1, fb: 'La imprudencia temeraria (asumir un peligro evidente e innecesario) excluye el accidente de trabajo; la profesional, no.' },
              { q: 'Para que una enfermedad sea profesional debe…', ops: ['Aparecer de forma repentina', 'Estar en el cuadro oficial, junto con la actividad y el agente que la provocan', 'Haber causado una baja de más de un mes', 'Ser contagiosa'], ok: 1, fb: 'El cuadro de enfermedades profesionales relaciona la enfermedad con la actividad y el agente.' },
              { q: 'Según los principios de la acción preventiva, el EPI…', ops: ['Es la primera medida que hay que adoptar', 'Se usa cuando las medidas en el origen y la protección colectiva no bastan', 'Sustituye a la formación', 'Solo es obligatorio en medicina nuclear'], ok: 1, fb: 'La protección colectiva tiene prioridad sobre la individual, y antes hay que evitar y combatir el riesgo en su origen.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['a'], modo: 'Individual · 5 min',
          x: '<p>Valora tu trabajo con sinceridad. Tu profesora puede usar esta misma rúbrica.</p>',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
              { c: 'Cultura preventiva', d: ['La confundo con cumplir normas', 'Distingo cultura preventiva y reactiva', 'Explico por qué es importante para personas, empresa y sociedad', 'Además, propongo cambios concretos en todos los niveles de la empresa'] },
              { c: 'Factores de riesgo', d: ['Nombro algún factor sin clasificarlo', 'Clasifico la mayoría en su grupo', 'Clasifico los factores de mi sector y explico el daño que causan', 'Además, los relaciono con medidas de prevención y protección'] },
              { c: 'Daños derivados del trabajo', d: ['Confundo accidente y enfermedad', 'Distingo accidente de trabajo y enfermedad profesional', 'Califico casos, incluidos «in itinere» y exclusiones, y lo justifico', 'Además, explico la presunción y las otras patologías del trabajo'] },
              { c: 'Medidas', d: ['Propongo medidas sin orden', 'Distingo prevención, protección colectiva y EPI', 'Aplico los principios de la acción preventiva en orden', 'Además, incluyo medidas organizativas, de formación y de vigilancia de la salud'] }
            ] }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1995-24292', x: 'Ley 31/1995, de Prevención de Riesgos Laborales (BOE, texto consolidado)', d: 'definiciones y principios de la acción preventiva' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11724', x: 'Ley General de la Seguridad Social (BOE, texto consolidado)', d: 'accidente de trabajo y enfermedad profesional' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2006-22169', x: 'Real Decreto 1299/2006, cuadro de enfermedades profesionales (BOE)' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-21682', x: 'Real Decreto 1029/2022, protección de la salud contra las radiaciones ionizantes (BOE)', d: 'señalización de zonas' },
    { u: 'https://www.insst.es/', x: 'Instituto Nacional de Seguridad y Salud en el Trabajo (INSST)' },
    { u: 'https://www.csn.es/', x: 'Consejo de Seguridad Nuclear (CSN)', d: 'protección radiológica' }
  ],
  docente: '<p>Tema interactivo para el CE a del RA 2 (UD 1). Desarrolla los contenidos de la programación (cultura preventiva y salud laboral, conceptos básicos, factores de riesgo, daños y medidas) con ejemplos de Imagen para el Diagnóstico y Medicina Nuclear.</p><p>Evidencias para evaluar el CE a: clasificaciones de los pasos 1 a 4 (con autocorrección), análisis del caso del paso 5 y decálogo de equipo. La rúbrica del paso 6 sirve para la autoevaluación y la heteroevaluación.</p><p>No se dan cifras de siniestralidad: si quieres trabajarlas, consulta las estadísticas oficiales del año en curso.</p>'
};
