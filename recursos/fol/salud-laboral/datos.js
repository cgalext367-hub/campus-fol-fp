/* Tema interactivo · FOL (1.º Cuidados Auxiliares de Enfermería) · UD 7 «Seguridad y salud en el trabajo»
   CT 1, criterios 1.1 y 1.2. Contenidos de la programación didáctica de FOL.
   Conceptos comprobados en el BOE en diciembre de 2026: Ley 31/1995 de Prevención de Riesgos Laborales y Ley General de la Seguridad Social
   (accidente de trabajo y enfermedad profesional).
   Textos, casos y actividades originales. Personas y centros ficticios.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
window.CDATOS = {
  id: 'fol-salud-laboral',
  modulo: { k: 'fol', nombre: 'FOL', largo: 'Formación y Orientación Laboral', color: '#8C2A4E', dark: '#6B1F3B', t: '#F6E6EC', t2: '#EDD0DB' },
  ud: { n: 7, t: 'Seguridad y salud en el trabajo', tab: 'aprende' },
  titulo: 'Tema interactivo: cuidar sin dañarte, riesgos y daños en sanidad',
  tipo: 'Tema interactivo',
  icono: 'shield',
  lema: 'Quien cuida también se expone. Aprende a reconocer los factores de riesgo de una planta, una residencia o un domicilio, a relacionarlos con los daños que causan y a saber qué dice la ley y quién te protege.',
  ra: { n: 1, x: 'CT 1: Detectar las situaciones de riesgo más habituales en el ámbito laboral que puedan afectar a su salud y aplicar las medidas de protección y prevención correspondientes.' },
  ce: [
    { l: '1.1', x: 'Identificar, en situaciones de trabajo tipo, los factores de riesgo existentes.' },
    { l: '1.2', x: 'Describir los daños a la salud en función de los factores de riesgo que los generan.' }
  ],
  entrega: {
    t: 'Tu mapa de riesgos en PDF',
    x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Incluye los riesgos que has identificado en las situaciones de trabajo, su relación con los daños y los casos resueltos.'
  },
  privacidad: 'Si describes tu centro de prácticas, no escribas nombres de pacientes, residentes ni personal.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'salud', t: 'Trabajo y salud: los conceptos', d: 'Salud, riesgo, prevención y daño.', ce: ['1.1', '1.2'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'La Organización Mundial de la Salud define la <b>salud</b> como un estado de completo bienestar físico, mental y social, y no solo como la ausencia de enfermedad. El trabajo puede mejorarla (ingresos, relaciones, sentido) o dañarla, según sus <b>condiciones</b>.' },
        { t: 'tabla', cab: ['Concepto', 'Qué significa', 'Ejemplo en una residencia'], filas: [
          ['Condición de trabajo', 'Cualquier característica del trabajo que puede influir en los riesgos: locales, equipos, productos, organización.', 'Las camas sin regulación de altura.'],
          ['Factor de riesgo', 'La condición concreta que puede causar el daño.', 'Mover a residentes encamados sin ayudas mecánicas.'],
          ['Riesgo laboral', 'La posibilidad de sufrir un daño por el trabajo. Se valora por su probabilidad y su gravedad.', 'Sufrir una lesión de espalda.'],
          ['Daño derivado del trabajo', 'Enfermedades, patologías o lesiones sufridas con motivo u ocasión del trabajo.', 'Una lumbalgia.'],
          ['Prevención', 'Actividades y medidas para evitar o reducir los riesgos.', 'Grúas, formación en movilización, trabajar en pareja.'],
          ['Riesgo grave e inminente', 'Es probable que se materialice pronto y puede causar un daño grave.', 'Un escape de gas en la cocina.']
        ] },
        { t: 'act', id: 'conc', h: 'Pon nombre a cada cosa', ce: ['1.1', '1.2'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_c', t: 'clas', cats: ['Factor de riesgo', 'Daño', 'Medida preventiva'], items: [
              { x: 'Suelo mojado tras fregar la habitación.', ok: 0, fb: 'Puede causar una caída.' },
              { x: 'Pinchazo con una aguja usada.', ok: 1, fb: 'Es el accidente: el daño, o la vía hacia una infección.' },
              { x: 'Contenedor rígido para objetos cortantes junto al carro de curas.', ok: 2, fb: 'Evita reencapuchar y tirar agujas a la basura.' },
              { x: 'Turnos de noche seguidos sin descanso suficiente.', ok: 0, fb: 'Factor psicosocial y de organización.' },
              { x: 'Dermatitis en las manos.', ok: 1, fb: 'Por guantes de látex o lavado frecuente.' },
              { x: 'Señalizar el suelo mojado.', ok: 2, fb: 'Informa del peligro.' }
            ] }
          ] }
      ]
    },
    /* ---------------- PASO 2 ---------------- */
    {
      id: 'factores', t: 'Los factores de riesgo en sanidad', d: 'De seguridad, higiénicos, ergonómicos y psicosociales.', ce: ['1.1'], tiempo: '1 o 2 sesiones',
      bloques: [
        { t: 'tabla', cab: ['Tipo', 'Qué incluye', 'En el trabajo de una persona TCAE'], filas: [
          ['Condiciones de seguridad', 'Lugares, equipos, instalaciones eléctricas, incendios.', 'Caídas por suelos mojados o cables, golpes con carros y camas, cortes con material, contactos eléctricos en equipos dañados.'],
          ['Agentes físicos', 'Ruido, temperatura, iluminación, vibraciones, radiaciones.', 'Radiaciones ionizantes en radiografías portátiles en planta, calor en lavandería y cocina, poca luz en turnos de noche.'],
          ['Agentes químicos', 'Sustancias que se respiran, tocan o ingieren.', 'Desinfectantes y productos de limpieza, esterilizantes, látex, residuos de medicamentos peligrosos (citostáticos).'],
          ['Agentes biológicos', 'Virus, bacterias, hongos, parásitos.', 'Hepatitis B y C, VIH (sangre), tuberculosis, gripe y virus respiratorios (aire), sarna (contacto), infecciones de pacientes aislados.'],
          ['Ergonómicos (carga física)', 'Posturas, esfuerzos, movimientos repetidos.', 'Movilizar y levantar a pacientes, hacer camas, empujar sillas y camillas, estar mucho tiempo de pie.'],
          ['Psicosociales y de organización', 'Cómo se organiza el trabajo y las relaciones.', 'Turnos y noches, ritmo alto, falta de personal, contacto con el sufrimiento y la muerte, agresiones de pacientes o familiares, conflictos en el equipo.']
        ] },
        { t: 'act', id: 'detective', h: 'Detective de riesgos', ce: ['1.1'], modo: 'En pareja · 25 min',
          x: '<p>Lee las cuatro situaciones de trabajo y clasifica cada factor de riesgo.</p><p><b>A. Planta de medicina interna, turno de mañana:</b> 14 pacientes, dos de ellos con aislamiento respiratorio; aseos en cama de pacientes muy dependientes; el carro de lencería bloquea el pasillo.</p><p><b>B. Residencia, turno de noche:</b> una TCAE sola en una planta de 30 residentes; un residente con demencia se pone agresivo; luces apagadas en el pasillo.</p><p><b>C. Ayuda a domicilio:</b> cama baja sin barandillas en una casa pequeña; perro suelto; la persona usuaria fuma en la habitación.</p><p><b>D. Central de esterilización:</b> lavado manual de instrumental con bordes cortantes; productos químicos concentrados; calor de los autoclaves.</p>',
          campos: [
            { k: 'clas_f', t: 'clas', cats: ['Seguridad', 'Físico', 'Químico', 'Biológico', 'Ergonómico', 'Psicosocial'], items: [
              { x: 'A: pacientes con aislamiento respiratorio.', ok: 3, fb: 'Contagio por el aire.' },
              { x: 'A: aseos en cama de pacientes dependientes.', ok: 4, fb: 'Posturas forzadas y carga.' },
              { x: 'A: carro que bloquea el pasillo.', ok: 0, fb: 'Golpes y obstáculo en una evacuación.' },
              { x: 'B: trabajar sola con 30 residentes de noche.', ok: 5, fb: 'Carga de trabajo, aislamiento y nocturnidad.' },
              { x: 'B: residente agresivo.', ok: 5, fb: 'Violencia de terceros.' },
              { x: 'C: cama baja sin barandillas.', ok: 4, fb: 'Flexión de tronco mantenida.' },
              { x: 'C: la persona usuaria fuma en la habitación.', ok: 2, fb: 'Humo de tabaco y riesgo de incendio.' },
              { x: 'D: instrumental cortante.', ok: 0, fb: 'Cortes y pinchazos (que, si está contaminado, también es biológico).' },
              { x: 'D: productos químicos concentrados.', ok: 2, fb: 'Irritaciones y quemaduras.' },
              { x: 'D: calor de los autoclaves.', ok: 1, fb: 'Estrés térmico y quemaduras.' }
            ] },
            { k: 'propio', t: 'area', l: 'Describe una situación de tu centro de prácticas (o de un vídeo de una planta o residencia) e identifica al menos cinco factores de riesgo de tipos distintos.', rows: 6, min: 80 }
          ] }
      ]
    },
    /* ---------------- PASO 3 ---------------- */
    {
      id: 'danos', t: 'Los daños a la salud', d: 'Accidente de trabajo, enfermedad profesional y otros daños.', ce: ['1.2'], tiempo: '1 o 2 sesiones',
      bloques: [
        { t: 'claves', items: [
          { ic: 'warn', b: 'Accidente de trabajo', p: 'Toda lesión corporal que sufres con ocasión o por consecuencia de tu trabajo por cuenta ajena. Incluye el que ocurre al ir o volver del trabajo (in itinere), en tareas distintas a las tuyas por orden de la empresa o por iniciativa propia en su interés, en actos de salvamento ligados al trabajo, y las enfermedades causadas exclusivamente por el trabajo que no están en el cuadro de enfermedades profesionales. Se presume accidente de trabajo la lesión sufrida en el tiempo y lugar de trabajo.' },
          { ic: 'list', b: 'Enfermedad profesional', p: 'La contraída por el trabajo en las actividades y por los agentes que recoge el cuadro oficial de enfermedades profesionales. En sanidad: enfermedades infecciosas del personal que atiende a pacientes, dermatitis por látex o productos de limpieza, síndrome del túnel carpiano por movimientos repetidos.' },
          { ic: 'heart', b: 'Otros daños', p: 'Fatiga física y mental, estrés, síndrome de estar quemado (burnout), insatisfacción laboral, trastornos del sueño por los turnos. No siempre son accidentes ni enfermedades profesionales, pero también hay que prevenirlos.' }
        ] },
        { t: 'nota', tipo: 'info', b: 'No dejan de ser accidente de trabajo…', x: '…aunque haya imprudencia profesional por la confianza que da la costumbre, o aunque la culpa sea de la empresa, de un compañero o de un tercero. Sí lo excluyen la fuerza mayor ajena al trabajo (por ejemplo, un rayo) y el dolo o la imprudencia temeraria de la persona trabajadora.' },
        { t: 'act', id: 'relacion', h: 'Del factor al daño', ce: ['1.2'], modo: 'Individual · 20 min',
          campos: [
            { k: 'fd', t: 'filas', l: 'Relaciona cada factor de riesgo del paso 2 con los daños que puede causar', item: 'Factor', min: 5, max: 8,
              cols: [
                { k: 'factor', l: 'Factor de riesgo', ph: 'Ej.: movilizar pacientes sin ayudas' },
                { k: 'dano', l: 'Daño a la salud', ph: 'Ej.: lumbalgia, hernia discal' },
                { k: 'tipo', l: 'Tipo de daño', t: 'sel', ops: ['Accidente de trabajo', 'Enfermedad profesional', 'Fatiga o estrés', 'Puede ser varios'] }
              ] },
            { k: 'clas_d', t: 'clas', cats: ['Agente biológico', 'Ergonómico', 'Psicosocial', 'Químico'], items: [
              { x: 'Hepatitis B tras un pinchazo.', ok: 0, fb: 'Transmisión por sangre.' },
              { x: 'Lumbalgia.', ok: 1, fb: 'Carga física.' },
              { x: 'Burnout.', ok: 2, fb: 'Desgaste emocional mantenido.' },
              { x: 'Dermatitis de contacto.', ok: 3, fb: 'Productos o látex.' },
              { x: 'Insomnio por el trabajo nocturno.', ok: 2, fb: 'Organización del tiempo de trabajo.' }
            ] }
          ] },
        { t: 'act', id: 'at', h: '¿Es accidente de trabajo?', ce: ['1.2'], modo: 'En pareja · 15 min',
          campos: [
            { k: 'test_at', t: 'test', items: [
              { q: 'Lucía se tuerce el tobillo al bajar del autobús camino de la residencia.', ops: ['Accidente de trabajo (in itinere)', 'Accidente no laboral', 'Enfermedad profesional', 'No es nada'], ok: 0, fb: 'Al ir al trabajo por el trayecto habitual.' },
              { q: 'Pablo se corta al ayudar, por iniciativa propia, a la cocinera a mover una olla.', ops: ['No, porque no es su tarea', 'Sí: tarea distinta en interés de la empresa', 'Solo si se lo ordenaron', 'Es enfermedad común'], ok: 1, fb: 'También cuenta si es espontánea.' },
              { q: 'Ana, TCAE de quirófano, desarrolla una alergia al látex de los guantes.', ops: ['Accidente de trabajo', 'Enfermedad profesional', 'Enfermedad común', 'No es un daño'], ok: 1, fb: 'Está en el cuadro de enfermedades profesionales.' },
              { q: 'Una TCAE sufre un infarto mientras hace la cama de un residente.', ops: ['Nunca es accidente de trabajo', 'Se presume accidente de trabajo, salvo prueba en contrario', 'Siempre es enfermedad común', 'Es enfermedad profesional'], ok: 1, fb: 'Presunción por tiempo y lugar de trabajo.' }
            ] }
          ] }
      ]
    },
    /* ---------------- PASO 4 ---------------- */
    {
      id: 'marco', t: 'La ley y quién te protege', d: 'Ley de Prevención de Riesgos Laborales, organismos, derechos y deberes.', ce: ['1.1', '1.2'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'La <b>Ley 31/1995 de Prevención de Riesgos Laborales</b> obliga a la empresa a garantizar la seguridad y la salud de su plantilla en todo lo relacionado con el trabajo. Se completa con reglamentos sobre lugares de trabajo, señalización, equipos de protección individual, agentes biológicos, manipulación de cargas, pantallas, servicios de prevención…' },
        { t: 'tabla', cab: ['Organismo', 'Qué hace'], filas: [
          ['Organización Internacional del Trabajo (OIT)', 'Aprueba convenios internacionales sobre seguridad y salud.'],
          ['Agencia Europea para la Seguridad y la Salud en el Trabajo (EU-OSHA)', 'Recoge y difunde información y campañas en la Unión Europea.'],
          ['Instituto Nacional de Seguridad y Salud en el Trabajo (INSST)', 'Organismo técnico del Estado: estudios, guías técnicas, formación.'],
          ['Inspección de Trabajo y Seguridad Social', 'Vigila que se cumpla la normativa y propone sanciones; puede paralizar trabajos con riesgo grave e inminente.'],
          ['Instituto Andaluz de Prevención de Riesgos Laborales y centros de prevención de la Junta', 'Asesoramiento, estudios y formación en Andalucía.']
        ] },
        { t: 'tabla', cab: ['Tus derechos', 'Tus deberes'], filas: [
          ['Protección eficaz frente a los riesgos.', 'Usar bien los equipos, productos y medios de trabajo.'],
          ['Información sobre los riesgos de tu puesto y sus medidas.', 'Usar los equipos de protección individual y los dispositivos de seguridad.'],
          ['Formación en prevención, en horario de trabajo y gratis.', 'Informar de inmediato a tu responsable de cualquier situación de riesgo.'],
          ['Consulta y participación, a través de la representación.', 'Cooperar con la empresa para que las condiciones sean seguras.'],
          ['Vigilancia de tu salud, voluntaria salvo excepciones, y confidencial.', 'Cumplir las medidas de prevención. Incumplirlas puede ser falta laboral.'],
          ['Interrumpir el trabajo y abandonar el lugar ante un riesgo grave e inminente.', ''],
          ['Protección especial si estás embarazada, en lactancia, eres menor o especialmente sensible.', '']
        ] },
        { t: 'act', id: 'dd', h: 'Derechos, deberes y organismos', ce: ['1.1', '1.2'], modo: 'En pareja · 15 min',
          campos: [
            { k: 'test_dd', t: 'test', items: [
              { q: 'La residencia quiere que la formación sobre movilización se haga en sábado sin pagarla.', ops: ['Es legal', 'No: debe ser en horario de trabajo o compensada, y gratis', 'Solo si es voluntaria', 'Si lo dice el convenio'], ok: 1, fb: 'Es un derecho.' },
              { q: 'Una TCAE no usa la mascarilla FFP2 en la habitación de aislamiento «porque agobia».', ops: ['Es su decisión', 'Incumple un deber y se expone; puede ser sancionada', 'Solo es problema de la empresa', 'Da igual'], ok: 1, fb: 'Usar los EPI es un deber.' },
              { q: '¿Quién puede paralizar un trabajo con riesgo grave e inminente y proponer sanciones?', ops: ['El INSST', 'La Inspección de Trabajo', 'La OIT', 'La EU-OSHA'], ok: 1, fb: 'Y también las personas trabajadoras pueden interrumpir su actividad.' }
            ] }
          ] }
      ]
    },
    /* ---------------- PASO 5 ---------------- */
    {
      id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas y tu autoevaluación.', ce: ['1.1', '1.2'], tiempo: '20 min',
      bloques: [
        { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['1.1', '1.2'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: 'Según la OMS, la salud es…', ops: ['No estar enfermo', 'Bienestar físico, mental y social', 'Tener buena forma física', 'No tener accidentes'], ok: 1, fb: 'Completo bienestar.' },
              { q: 'El riesgo laboral se valora por…', ops: ['El salario', 'Su probabilidad y su gravedad', 'El número de trabajadores', 'La antigüedad'], ok: 1, fb: 'Dos dimensiones.' },
              { q: 'Movilizar pacientes sin ayudas mecánicas es un factor…', ops: ['Químico', 'Ergonómico', 'Biológico', 'Físico'], ok: 1, fb: 'Carga física.' },
              { q: 'La tuberculosis de un paciente es un agente…', ops: ['Químico', 'Biológico', 'Psicosocial', 'De seguridad'], ok: 1, fb: 'Bacteria.' },
              { q: 'Las agresiones de familiares son un factor…', ops: ['Ergonómico', 'Psicosocial', 'Físico', 'Químico'], ok: 1, fb: 'Violencia de terceros.' },
              { q: 'Un accidente al volver a casa desde el trabajo es…', ops: ['Accidente no laboral', 'Accidente de trabajo in itinere', 'Enfermedad profesional', 'Nada'], ok: 1, fb: 'Por el trayecto habitual.' },
              { q: 'La imprudencia profesional por confianza…', ops: ['Excluye el accidente de trabajo', 'No impide que sea accidente de trabajo', 'Lo convierte en enfermedad', 'Siempre se sanciona'], ok: 1, fb: 'La temeraria, sí lo excluye.' },
              { q: 'Para que una enfermedad sea profesional debe…', ops: ['Durar más de un mes', 'Estar en el cuadro oficial y causarse por sus agentes y actividades', 'Ser grave', 'Afectar a varias personas'], ok: 1, fb: 'Las demás causadas exclusivamente por el trabajo son accidente de trabajo.' },
              { q: 'La vigilancia de la salud es, en general…', ops: ['Obligatoria siempre', 'Voluntaria y confidencial, salvo excepciones', 'Solo para mayores de 50', 'Pagada por la persona'], ok: 1, fb: 'Obligatoria, por ejemplo, si tu estado puede ser un peligro para otras personas.' },
              { q: 'El organismo técnico estatal en prevención es…', ops: ['La OIT', 'El INSST', 'El SEPE', 'El INSS'], ok: 1, fb: 'Instituto Nacional de Seguridad y Salud en el Trabajo.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['1.1', '1.2'], modo: 'Individual · 5 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
              { c: 'Factores de riesgo (1.1)', d: ['Nombro algunos', 'Los clasifico por tipos', 'Los identifico en situaciones de trabajo', 'Además, los detecto en mi centro de prácticas'] },
              { c: 'Daños a la salud (1.2)', d: ['Nombro algunos', 'Distingo accidente y enfermedad profesional', 'Relaciono factores y daños', 'Además, califico casos dudosos con argumentos'] },
              { c: 'Marco legal y derechos', d: ['Conozco la ley', 'Distingo derechos y deberes', 'Sé a qué organismo acudir', 'Además, aplico mis derechos a casos'] }
            ] }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1995-24292', x: 'Ley 31/1995, de Prevención de Riesgos Laborales (BOE)', d: 'conceptos, derechos y deberes' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11724', x: 'Ley General de la Seguridad Social (BOE)', d: 'accidente de trabajo y enfermedad profesional' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2006-22169', x: 'Real Decreto 1299/2006, cuadro de enfermedades profesionales (BOE)', d: 'enfermedades profesionales' },
    { u: 'https://www.insst.es/', x: 'Instituto Nacional de Seguridad y Salud en el Trabajo (INSST)', d: 'guías técnicas y fichas por sector' },
    { u: 'https://osha.europa.eu/es', x: 'Agencia Europea para la Seguridad y la Salud en el Trabajo (EU-OSHA)', d: 'campañas e información' }
  ],
  docente: '<p>Tema interactivo de FOL (1.º Cuidados Auxiliares de Enfermería) para los criterios 1.1 y 1.2 en la UD 7. Sigue los contenidos de la programación: trabajo y salud, conceptos básicos, accidente de trabajo y enfermedad profesional, factores de riesgo del sector sanitario, Ley de Prevención de Riesgos Laborales, organismos y derechos y deberes.</p><p>Conceptos comprobados en el BOE en diciembre de 2026. Las medidas de prevención y protección (criterio 1.3) se trabajan en el tema de la UD 8.</p>'
};
