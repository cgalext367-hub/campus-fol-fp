/* Tema interactivo · IPE I · UD 3 «Gestión de la prevención y primeros auxilios»
   RA 2, CE d, e, f, g, h, i. Contenidos de la programación didáctica de IPE I (1.º Imagen para el Diagnóstico y Medicina Nuclear),
   contrastados con la unidad equivalente del libro del módulo. Textos, casos y actividades originales.
   Normas comprobadas en el BOE en diciembre de 2026: la Norma Básica de Autoprotección de 2007 ya no se aplica;
   la sustituye la Directriz Básica de Planificación de Protección Civil de autoprotección (Orden INT/1068/2026).
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
window.CDATOS = {
  id: 'gestion-prevencion',
  modulo: { k: 'ipe1', nombre: 'IPE I', largo: 'Itinerario personal para la empleabilidad I', color: '#1F5BC4', dark: '#17479B', t: '#E6EEFB', t2: '#D3E1F8' },
  ud: { n: 3, t: 'Gestión de la prevención y primeros auxilios', tab: 'aprende' },
  titulo: 'Tema interactivo: gestionar la prevención y actuar en una emergencia',
  tipo: 'Tema interactivo',
  icono: 'heart',
  lema: 'Tus derechos y deberes, quién organiza la prevención en la empresa, qué hacer en una emergencia, para qué sirve la vigilancia de la salud y cómo prestar los primeros auxilios.',
  ra: { n: 2, x: 'Adquiere las competencias necesarias para el desempeño de las funciones de nivel básico en Prevención de Riesgos Laborales.' },
  ce: [
    { l: 'd', x: 'Se han analizado los protocolos de actuación en caso de emergencia.' },
    { l: 'e', x: 'Se han determinado los principales derechos y deberes en materia de prevención de riesgos laborales.' },
    { l: 'f', x: 'Se han clasificado las distintas formas de gestión de la prevención en la empresa u organismo equiparado, en función de los distintos criterios establecidos en la normativa sobre prevención de riesgos laborales y determinado las formas de representación de las personas trabajadoras en la empresa u organismo equiparado en materia de prevención de riesgos.' },
    { l: 'g', x: 'Se ha valorado la importancia de la existencia de un plan preventivo en la empresa u organismo equiparado que incluya la secuenciación de actuaciones a realizar en caso de emergencia y reflexionado sobre el contenido del mismo.' },
    { l: 'h', x: 'Se han determinado los requisitos y condiciones para la vigilancia de la salud de la persona trabajadora y su importancia como medida de prevención.' },
    { l: 'i', x: 'Se han identificado las técnicas básicas de primeros auxilios que han de ser aplicadas en el lugar del accidente ante distintos tipos de daños y la composición y uso del botiquín.' }
  ],
  entrega: {
    t: 'Tu tema en PDF',
    x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Reúne tus respuestas sobre derechos y deberes, la organización preventiva de tres empresas, la secuencia de actuación del plan de emergencia, los casos de vigilancia de la salud, tus fichas de primeros auxilios y el botiquín.'
  },
  privacidad: 'No escribas datos de salud tuyos ni de otras personas.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'derechos', t: 'Normas, derechos y deberes', d: 'Qué normas regulan la prevención, qué obligaciones tiene la empresa y qué derechos y deberes tienes tú.', ce: ['e'], tiempo: '1 sesión',
      bloques: [
        { t: 'h', x: 'Las normas de la prevención' },
        { t: 'flujo', rutas: [
          { b: 'De lo general a lo concreto', pasos: ['Constitución Española (los poderes públicos velan por la seguridad e higiene en el trabajo)', 'Directivas de la Unión Europea', 'Ley 31/1995, de Prevención de Riesgos Laborales', 'Reglamento de los Servicios de Prevención y reglamentos específicos (señalización, cargas, pantallas, EPI, agentes biológicos, radiaciones…)', 'Convenio colectivo'] }
        ] },
        { t: 'p', x: 'Velan por su cumplimiento la <b>Inspección de Trabajo y Seguridad Social</b> (vigila, asesora y propone sanciones), el <b>Instituto Nacional de Seguridad y Salud en el Trabajo</b> (estudia, asesora y forma) y, en Andalucía, el Instituto Andaluz de Prevención de Riesgos Laborales y los centros de prevención de la Junta.' },
        { t: 'h', x: 'Tu derecho básico: una protección eficaz' },
        { t: 'p', x: 'La ley reconoce a las personas trabajadoras el <b>derecho a una protección eficaz en materia de seguridad y salud</b>, que se corresponde con el <b>deber de la empresa</b> de protegerlas. De ese derecho general derivan otros:' },
        { t: 'claves', items: [
          { ic: 'info', b: 'Información', p: 'Sobre los riesgos de tu puesto, las medidas de protección y las medidas de emergencia.' },
          { ic: 'book', b: 'Formación', p: 'Teórica y práctica, suficiente y adecuada, al empezar y cuando cambian las funciones o los equipos. Dentro de la jornada o descontando el tiempo, y <b>nunca a tu costa</b>.' },
          { ic: 'chat', b: 'Consulta y participación', p: 'La empresa debe consultar a la plantilla o a sus representantes las decisiones que afectan a la seguridad y la salud.' },
          { ic: 'warn', b: 'Interrumpir la actividad', p: 'Ante un <b>riesgo grave e inminente</b>, puedes interrumpir tu actividad y abandonar el lugar de trabajo, sin sufrir perjuicio, salvo mala fe o negligencia grave.' },
          { ic: 'heart', b: 'Vigilancia de la salud', p: 'En función de los riesgos de tu puesto (lo verás en el paso 4).' },
          { ic: 'shield', b: 'Protección especial', p: 'Para personas especialmente sensibles, embarazo y lactancia, menores y personal temporal o de empresas de trabajo temporal.' }
        ] },
        { t: 'h', x: 'Las obligaciones de la empresa' },
        { t: 'p', x: 'Garantizar la seguridad y la salud en todos los aspectos relacionados con el trabajo: integrar la prevención en su gestión, <b>evaluar</b> los riesgos y <b>planificar</b> las medidas, dar <b>equipos de trabajo y EPI</b> adecuados (gratis), <b>informar, formar y consultar</b>, organizar las <b>medidas de emergencia</b>, garantizar la <b>vigilancia de la salud</b>, documentarlo todo y <b>coordinarse</b> con otras empresas que trabajen en el mismo centro (por ejemplo, la empresa de limpieza del hospital).' },
        { t: 'nota', tipo: 'warn', b: 'Si la empresa incumple.', x: 'Puede tener responsabilidad <b>administrativa</b> (multas), <b>civil</b> (indemnizar los daños), <b>penal</b> (en los casos graves) y en materia de <b>Seguridad Social</b>: un recargo en las prestaciones que cobre la persona accidentada cuando el daño se debe a la falta de medidas de seguridad.' },
        { t: 'h', x: 'Tus deberes' },
        { t: 'p', x: 'Cada persona trabajadora debe velar, según sus posibilidades, por su propia seguridad y por la de quienes puedan verse afectados por su trabajo. En particular, debe:' },
        { t: 'lista', items: [
          'Usar adecuadamente las máquinas, aparatos, herramientas, sustancias peligrosas y demás medios de trabajo.',
          'Utilizar correctamente los equipos de protección que le facilite la empresa.',
          'No poner fuera de funcionamiento los dispositivos de seguridad y usarlos correctamente.',
          'Informar de inmediato a su superior y a las personas responsables de prevención de cualquier situación que considere un riesgo.',
          'Contribuir al cumplimiento de las obligaciones que fije la autoridad competente.',
          'Cooperar con la empresa para que las condiciones de trabajo sean seguras.'
        ] },
        { t: 'p', x: 'Incumplir estos deberes es un <b>incumplimiento laboral</b> y puede ser sancionado por la empresa.' },
        { t: 'act', id: 'dd', h: '¿Derecho, deber u obligación de la empresa?', ce: ['e'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_dd', t: 'clas', cats: ['Derecho de la persona trabajadora', 'Deber de la persona trabajadora', 'Obligación de la empresa'], items: [
              { x: 'Recibir formación en protección radiológica antes de entrar en la sala.', ok: 0, fb: 'Es un derecho; para la empresa, la obligación correspondiente es darla.' },
              { x: 'Llevar el dosímetro siempre que se trabaja en zona controlada.', ok: 1, fb: 'Es usar correctamente los medios de protección y control: un deber.' },
              { x: 'Facilitar gratuitamente los delantales y protectores de tiroides.', ok: 2, fb: 'La empresa entrega los EPI sin coste.' },
              { x: 'Avisar al supervisor de que el enclavamiento de la puerta no funciona.', ok: 1, fb: 'Informar de inmediato de un riesgo es un deber.' },
              { x: 'Salir de la sala si se detecta un riesgo grave e inminente que no se puede controlar.', ok: 0, fb: 'Es el derecho a interrumpir la actividad.' },
              { x: 'Coordinarse con la empresa de limpieza que trabaja en el servicio.', ok: 2, fb: 'Es la coordinación de actividades empresariales.' },
              { x: 'No desactivar el sensor de colisión del equipo.', ok: 1, fb: 'No poner fuera de funcionamiento los dispositivos de seguridad.' },
              { x: 'Ser consultada sobre la compra de un nuevo equipo de rayos.', ok: 0, fb: 'Es el derecho de consulta y participación (normalmente, a través de los representantes).' }
            ] },
            { k: 'rgi', t: 'area', l: 'Explica con un ejemplo de tu sector qué es un riesgo grave e inminente y qué puedes hacer ante él.', rows: 3, min: 30 }
          ] }
      ]
    },
    /* ---------------- PASO 2 ---------------- */
    {
      id: 'organizacion', t: 'Organización y representación', d: 'Las modalidades de organización preventiva y los delegados de prevención y el comité de seguridad y salud.', ce: ['f'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Toda empresa debe organizar sus recursos para la prevención con alguna de las <b>modalidades</b> que fija el Reglamento de los Servicios de Prevención. El criterio principal es el <b>tamaño</b> de la empresa y la <b>peligrosidad</b> de su actividad (hay un anexo de actividades especialmente peligrosas, entre ellas las que exponen a radiaciones ionizantes en zonas controladas).' },
        { t: 'tabla', cab: ['Modalidad', 'Cuándo se puede o se debe usar'], filas: [
          ['Asunción personal por el empresario', 'Empresas de hasta 10 personas trabajadoras, o de hasta 25 con un único centro de trabajo, si la actividad no es especialmente peligrosa, el empresario trabaja habitualmente en el centro y tiene la formación necesaria. La vigilancia de la salud nunca puede asumirla.'],
          ['Designación de uno o varios trabajadores', 'La empresa designa a personas de la plantilla con formación en prevención para que se ocupen de ella.'],
          ['Servicio de prevención propio', 'Obligatorio en empresas de más de 500 personas trabajadoras, en las de 250 a 500 con actividades especialmente peligrosas y cuando lo decida la autoridad laboral. Muchos hospitales públicos tienen el suyo.'],
          ['Servicio de prevención ajeno', 'Una entidad especializada y acreditada con la que la empresa firma un concierto. Es lo más habitual en las pymes, por ejemplo en una clínica privada de diagnóstico por imagen.'],
          ['Servicio de prevención mancomunado', 'Lo comparten empresas que trabajan en un mismo centro, edificio o centro comercial, o del mismo sector, grupo o polígono.']
        ] },
        { t: 'h', x: 'La representación en prevención' },
        { t: 'claves', items: [
          { ic: 'user', b: 'Delegados de prevención', p: 'Representantes del personal con funciones específicas en prevención. Se designan por y entre los representantes del personal. En empresas de hasta 30 personas, lo es el delegado de personal; de 31 a 49, hay uno elegido entre los delegados de personal; desde 50, su número aumenta con la plantilla (2 de 50 a 100, 3 de 101 a 500…).' },
          { ic: 'users', b: 'Comité de Seguridad y Salud', p: 'Órgano <b>paritario</b> de consulta en empresas o centros con <b>50 o más</b> personas trabajadoras: los delegados de prevención y el mismo número de representantes de la empresa. Se reúne al menos cada trimestre.' },
          { ic: 'search', b: 'Qué pueden hacer', p: 'Los delegados colaboran con la empresa, promueven la prevención, son consultados, vigilan el cumplimiento, acompañan a los técnicos y a la Inspección, acceden a la información y pueden proponer medidas.' }
        ] },
        { t: 'act', id: 'modal', h: 'Elige la modalidad', ce: ['f'], modo: 'Individual · 15 min',
          x: '<p>Las empresas son ficticias. Decide qué modalidad de organización preventiva corresponde o es más adecuada.</p>',
          campos: [
            { k: 'test_mod', t: 'test', items: [
              { q: 'Un hospital privado con 620 personas en plantilla.', ops: ['Asunción personal por el empresario', 'Servicio de prevención propio obligatorio', 'No necesita organización preventiva', 'Solo designar a un trabajador'], ok: 1, fb: 'Más de 500 personas trabajadoras: servicio de prevención propio obligatorio.' },
              { q: 'Una clínica de ecografía con 7 personas, un solo centro, y la propietaria trabaja allí a diario y tiene la formación necesaria.', ops: ['Puede asumir personalmente la prevención, salvo la vigilancia de la salud', 'Debe tener servicio propio', 'Debe crear un comité de seguridad y salud', 'No puede asumir nada'], ok: 0, fb: 'Cumple los requisitos de tamaño y presencia y no realiza una actividad especialmente peligrosa. La vigilancia de la salud la contratará fuera.' },
              { q: 'Un centro de diagnóstico con 40 personas y salas de rayos con zonas controladas.', ops: ['Asunción personal por el empresario', 'Lo habitual: concierto con un servicio de prevención ajeno', 'Servicio de prevención propio obligatorio', 'Comité de seguridad y salud en lugar de servicio'], ok: 1, fb: 'Supera el tamaño para la asunción personal y no llega a los umbrales del servicio propio obligatorio: lo más común es un servicio ajeno (o designar trabajadores y concertar el resto).' },
              { q: 'Ese mismo centro de 40 personas, ¿tiene que constituir un comité de seguridad y salud?', ops: ['Sí, siempre', 'No: el comité es obligatorio desde 50 personas trabajadoras', 'Solo si lo pide la Inspección', 'Sí, si tiene servicio ajeno'], ok: 1, fb: 'Desde 50. Con 40 personas tendrá un delegado de prevención elegido entre los delegados de personal.' }
            ] }
          ] }
      ]
    },
    /* ---------------- PASO 3 ---------------- */
    {
      id: 'plan', t: 'El plan de prevención y la emergencia', d: 'Para qué sirve el plan de prevención y cómo se actúa, paso a paso, ante una emergencia.', ce: ['d', 'g'], tiempo: '1 o 2 sesiones',
      bloques: [
        { t: 'p', x: 'El <b>plan de prevención de riesgos laborales</b> es la herramienta con la que la empresa integra la prevención en su gestión. Recoge su estructura organizativa, las responsabilidades y funciones, los procedimientos y los recursos. Lo aprueba la dirección y se da a conocer a toda la plantilla. Sus instrumentos son la <b>evaluación de riesgos</b> y la <b>planificación de la actividad preventiva</b> que viste en la UD 2.' },
        { t: 'p', x: 'Dentro de la prevención, la empresa debe analizar las posibles <b>situaciones de emergencia</b> y adoptar medidas de <b>primeros auxilios, lucha contra incendios y evacuación</b>, designar y formar al personal que las aplicará, comprobar periódicamente que funcionan y organizar la relación con los servicios externos (112, bomberos, emergencias sanitarias). Los hospitales, además, deben tener un <b>plan de autoprotección</b> según la nueva Directriz Básica de autoprotección aprobada en octubre de 2026.' },
        { t: 'tabla', cab: ['Nivel de emergencia', 'Qué es', 'Ejemplo'], filas: [
          ['Conato de emergencia', 'Se puede controlar de forma rápida y sencilla con los medios del lugar.', 'Una papelera que empieza a arder y se apaga con un extintor.'],
          ['Emergencia parcial', 'Necesita equipos especiales y afecta a una zona; puede requerir evacuar ese sector.', 'Fuego en el almacén del servicio de radiología.'],
          ['Emergencia general', 'Necesita todos los equipos y la ayuda exterior; puede requerir evacuar el edificio.', 'Incendio extendido a varias plantas.']
        ] },
        { t: 'claves', items: [
          { ic: 'flag', b: 'Jefatura de emergencia e intervención', p: 'Dirigen la actuación y se coordinan con las ayudas exteriores.' },
          { ic: 'warn', b: 'Equipos de alarma y evacuación', p: 'Dan la alarma, guían la evacuación, comprueban que no queda nadie.' },
          { ic: 'shield', b: 'Equipos de intervención', p: 'Primera intervención con extintores; segunda intervención cuando la emergencia es mayor.' },
          { ic: 'heart', b: 'Equipo de primeros auxilios', p: 'Atiende a las personas heridas hasta que llega la ayuda sanitaria.' }
        ] },
        { t: 'nota', tipo: 'info', b: 'En un hospital, primero en horizontal.', x: 'Con pacientes encamados o conectados a equipos, la evacuación suele ser <b>horizontal</b>: se les traslada al sector de incendio contiguo de la misma planta, separado por puertas cortafuegos. Solo si es necesario se evacua en vertical, por las escaleras, <b>nunca en ascensor</b>.' },
        { t: 'act', id: 'secuencia', h: 'Ordena la secuencia de actuación', ce: ['d', 'g'], modo: 'Individual · 15 min',
          x: '<p>Fuego en la sala de espera de Radiología. Indica en qué momento de la secuencia va cada acción.</p>',
          campos: [
            { k: 'clas_sec', t: 'clas', cats: ['1. Detectar y dar la alarma', '2. Primera intervención', '3. Evacuar', '4. Recibir ayuda y comprobar'], items: [
              { x: 'Pulsar el pulsador de alarma más cercano y avisar al centro de control.', ok: 0, fb: 'Lo primero es alertar para que se active el plan.' },
              { x: 'Si el fuego es pequeño y es seguro, usar el extintor adecuado sin dejar el fuego entre tú y la salida.', ok: 1, fb: 'Solo si estás formada y no te pones en peligro.' },
              { x: 'Detener la prueba en curso y acompañar al paciente al sector contiguo.', ok: 2, fb: 'Evacuación horizontal de los pacientes a tu cargo.' },
              { x: 'Cerrar puertas al salir, sin echar la llave.', ok: 2, fb: 'Cerrar retrasa la propagación del humo.' },
              { x: 'Ir al punto de reunión y comprobar que no falta nadie.', ok: 3, fb: 'El recuento permite saber si hay que buscar a alguien.' },
              { x: 'Informar a los bomberos de lo ocurrido y de si queda alguien dentro.', ok: 3, fb: 'La información a la ayuda exterior es parte del plan.' }
            ] },
            { k: 'valora_plan', t: 'area', l: '¿Por qué es importante que el plan de prevención incluya la secuencia de actuaciones en caso de emergencia y que se practique con simulacros? Reflexiona sobre qué ocurriría si no existiera.', rows: 4, min: 50 },
            { k: 'contenido_plan', t: 'area', l: 'Si revisaras el plan de emergencia de tu centro educativo o de un servicio de imagen, ¿qué cinco cosas comprobarías? (vías de evacuación, punto de reunión, equipos, teléfonos…)', rows: 4, min: 40 }
          ] }
      ]
    },
    /* ---------------- PASO 4 ---------------- */
    {
      id: 'vigilancia', t: 'La vigilancia de la salud', d: 'Requisitos, condiciones y por qué es una medida de prevención.', ce: ['h'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'La empresa debe garantizar la <b>vigilancia periódica del estado de salud</b> de su plantilla en función de los riesgos de cada puesto. No es un «reconocimiento general»: sirve para detectar a tiempo los efectos del trabajo en la salud, comprobar si las medidas preventivas funcionan y proteger a las personas especialmente sensibles.' },
        { t: 'h', x: 'Requisitos y condiciones' },
        { t: 'tabla', cab: ['Requisito', 'Qué significa'], filas: [
          ['Voluntaria, por regla general', 'Hace falta tu consentimiento.'],
          ['Obligatoria en tres casos, previo informe de los representantes', '1) Cuando es imprescindible para evaluar los efectos de las condiciones de trabajo en la salud. 2) Para comprobar si tu estado de salud puede ser un peligro para ti, para otras personas trabajadoras o para terceros. 3) Cuando lo establece una norma para riesgos específicos. Es el caso del personal expuesto a radiaciones ionizantes de categoría A, que tiene reconocimiento médico previo y periódico.'],
          ['Proporcionada', 'Se eligen las pruebas que menos molestias causen y que sean proporcionales al riesgo.'],
          ['Intimidad, dignidad y confidencialidad', 'Los resultados se te comunican a ti. La empresa solo recibe las conclusiones sobre tu aptitud para el puesto y las medidas que haya que adoptar, no tu información médica.'],
          ['Sin discriminación', 'Los datos no pueden usarse en tu perjuicio.'],
          ['Por personal sanitario competente', 'La realiza personal sanitario con la formación adecuada (medicina y enfermería del trabajo).'],
          ['Gratuita', 'Su coste no recae en ti.'],
          ['Puede continuar tras el contrato', 'Cuando la naturaleza de los riesgos lo hace necesario, como en algunas exposiciones a radiaciones.']
        ] },
        { t: 'claves', items: [
          { ic: 'flag', b: 'Inicial', p: 'Al incorporarte o al asignarte tareas con nuevos riesgos.' },
          { ic: 'cal', b: 'Periódica', p: 'Con la frecuencia que fijan los protocolos de cada riesgo.' },
          { ic: 'refresh', b: 'Tras una ausencia prolongada', p: 'Por motivos de salud, para comprobar si el puesto te afecta y adaptar lo necesario.' }
        ] },
        { t: 'act', id: 'vs', h: 'Casos de vigilancia de la salud', ce: ['h'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test_vs', t: 'test', items: [
              { q: 'Marcos, técnico administrativo de la clínica sin exposición a riesgos especiales, no quiere hacerse el reconocimiento. ¿Puede negarse?', ops: ['Sí: por regla general es voluntario', 'No: siempre es obligatorio', 'Solo si paga una multa', 'Solo con permiso de la Inspección'], ok: 0, fb: 'Es voluntario salvo en los tres supuestos de excepción.' },
              { q: 'Sara, técnica de radiología intervencionista clasificada como trabajadora expuesta de categoría A, ¿puede negarse al reconocimiento?', ops: ['Sí, como todo el mundo', 'No: la norma de protección radiológica lo establece para su puesto', 'Solo una vez', 'Depende de su jefe'], ok: 1, fb: 'Es uno de los supuestos de obligatoriedad: lo exige una norma para un riesgo específico.' },
              { q: 'La gerente de la clínica pide ver los análisis de sangre de una técnica.', ops: ['Tiene derecho a verlos', 'No: solo puede conocer la conclusión sobre su aptitud y las medidas necesarias', 'Puede si la técnica está de baja', 'Puede si paga el reconocimiento'], ok: 1, fb: 'La información médica es confidencial.' },
              { q: 'Tras el reconocimiento, una técnica embarazada es declarada «apta con restricciones». ¿Qué debe hacer la empresa?', ops: ['Despedirla', 'Adaptar sus condiciones o cambiarla de puesto para evitar la exposición', 'Ignorarlo', 'Reducirle el salario'], ok: 1, fb: 'La vigilancia de la salud sirve para adoptar medidas de protección, nunca para perjudicar.' }
            ] },
            { k: 'importancia_vs', t: 'area', l: 'Explica por qué la vigilancia de la salud es una medida de prevención y no solo una prueba médica. Pon un ejemplo de tu sector.', rows: 4, min: 40 }
          ] }
      ]
    },
    /* ---------------- PASO 5 ---------------- */
    {
      id: 'auxilios', t: 'Primeros auxilios y botiquín', d: 'La conducta PAS, el soporte vital básico, cómo actuar ante otros daños y qué lleva el botiquín.', ce: ['i'], tiempo: '2 sesiones',
      bloques: [
        { t: 'nota', tipo: 'warn', b: 'Esto no sustituye a la práctica.', x: 'Las técnicas de primeros auxilios se aprenden practicando con maniquíes y con personal formado. Aquí aprendes a reconocer qué hacer y en qué orden. En un hospital, además, se activa siempre el aviso interno de emergencias (por ejemplo, el código de parada).' },
        { t: 'h', x: 'La conducta PAS' },
        { t: 'claves', items: [
          { ic: 'shield', b: 'Proteger', p: 'Asegura el lugar para ti, para la víctima y para los demás: corta la corriente, aleja el peligro, señaliza. No te conviertas en otra víctima.' },
          { ic: 'mic', b: 'Avisar', p: 'Llama al <b>112</b> (o al aviso interno) y explica qué ha pasado, dónde, cuántas personas y cómo están. No cuelgues hasta que te lo digan.' },
          { ic: 'heart', b: 'Socorrer', p: 'Valora a la víctima y actúa según lo que encuentres, sin hacer más de lo que sabes.' }
        ] },
        { t: 'lista', x: 'Principios generales:', items: [
          'Mantén la calma y tranquiliza a la víctima.',
          'No muevas a una persona herida salvo que haya un peligro inmediato.',
          'No le des de comer, de beber ni medicamentos.',
          'Si hay varias víctimas, atiende primero a quien no respira o tiene una hemorragia grave. Quien grita está consciente y respira: no siempre es el más grave.'
        ] },
        { t: 'h', x: 'Soporte vital básico' },
        { t: 'flujo', rutas: [
          { b: 'Persona que no responde', pasos: ['Comprueba que el lugar es seguro', 'Háblale y sacúdele suavemente los hombros', 'Abre la vía aérea (frente atrás y mentón arriba)', 'Mira, escucha y siente si respira con normalidad (máximo 10 segundos)'] },
          { b: 'Si respira con normalidad', pasos: ['Posición lateral de seguridad', 'Avisa al 112', 'Vigila que siga respirando'] },
          { b: 'Si no respira o no lo hace con normalidad', pasos: ['Avisa al 112 y pide un desfibrilador (DEA)', '30 compresiones en el centro del pecho', '2 ventilaciones si sabes hacerlas (si no, solo compresiones)', 'Conecta el DEA en cuanto llegue y sigue sus instrucciones'] }
        ] },
        { t: 'p', x: 'Compresiones de calidad: manos entrelazadas en el centro del pecho, brazos rectos, unos 5 a 6 cm de profundidad y un ritmo de 100 a 120 por minuto, dejando que el pecho vuelva a su posición. No pares hasta que llegue la ayuda, la persona respire con normalidad o estés agotada.' },
        { t: 'h', x: 'Otros daños' },
        { t: 'tabla', cab: ['Daño', 'Qué hacer', 'Qué no hacer'], filas: [
          ['Hemorragia externa', 'Guantes, presión directa y firme sobre la herida con gasas o un paño limpio; si se empapa, añade más encima. En una hemorragia muy grave de un brazo o una pierna que no se controla, el personal formado puede usar un torniquete.', 'Quitar el apósito empapado; echar polvos o remedios caseros.'],
          ['Quemadura', 'Enfriar con agua corriente fría o templada unos 20 minutos, retirar anillos y relojes, cubrir con un apósito limpio. Química: lavar con mucha agua. Eléctrica: cortar antes la corriente.', 'Romper ampollas, aplicar hielo, pomadas o aceite, despegar la ropa pegada.'],
          ['Atragantamiento', 'Si tose con fuerza, anímale a seguir tosiendo. Si no puede toser, alterna 5 golpes entre los omóplatos y 5 compresiones abdominales. Si pierde el conocimiento, inicia el soporte vital básico.', 'Dar agua o meter los dedos a ciegas en la boca.'],
          ['Pérdida de conocimiento', 'Si respira, posición lateral de seguridad y vigilar. En un desmayo, tumbar a la persona y aflojar la ropa.', 'Darle de beber o intentar sentarla.'],
          ['Fractura', 'Inmovilizar la zona en la posición en que se encuentra; en una fractura abierta, cubrir la herida.', 'Intentar colocar el hueso o mover a la persona sin necesidad.'],
          ['Pinchazo con material usado', 'Dejar que la herida sangre sin exprimir, lavar con agua y jabón, desinfectar, cubrir y comunicarlo de inmediato al responsable y al servicio de prevención: algunas medidas deben empezar en pocas horas.', 'Frotar, aplicar lejía o esperar al final del turno para comunicarlo.']
        ] },
        { t: 'h', x: 'El botiquín' },
        { t: 'p', x: 'La norma de lugares de trabajo exige que todo lugar de trabajo disponga de material de primeros auxilios adecuado. El botiquín portátil contendrá, como mínimo, <b>desinfectantes y antisépticos autorizados, gasas estériles, algodón hidrófilo, venda, esparadrapo, apósitos adhesivos, tijeras, pinzas y guantes desechables</b>. Debe estar señalizado (señal verde), accesible y revisarse y reponerse periódicamente. Los centros de más de 50 personas trabajadoras deben tener además un local de primeros auxilios.' },
        { t: 'nota', tipo: 'info', b: 'Sin medicamentos.', x: 'El botiquín de empresa no lleva medicamentos de uso interno: solo un profesional sanitario puede indicarlos.' },
        { t: 'act', id: 'pa', h: '¿Qué haces?', ce: ['i'], modo: 'Individual · 20 min',
          campos: [
            { k: 'test_pa', t: 'test', items: [
              { q: 'Encuentras a un compañero en el suelo junto a un equipo con un cable pelado. ¿Qué haces primero?', ops: ['Tocarle para ver si responde', 'Cortar la corriente o asegurarte de que no hay tensión', 'Darle agua', 'Llamar a su familia'], ok: 1, fb: 'Proteger: si le tocas mientras hay tensión, puedes electrocutarte.' },
              { q: 'Una persona no responde y no respira con normalidad.', ops: ['Posición lateral de seguridad', 'Avisar al 112, pedir un DEA y empezar compresiones', 'Esperar a ver si se recupera', 'Darle golpes en la espalda'], ok: 1, fb: 'Cada minuto sin compresiones reduce la supervivencia.' },
              { q: 'Una persona inconsciente respira con normalidad.', ops: ['Empezar compresiones', 'Ponerla en posición lateral de seguridad y vigilar', 'Sentarla', 'Darle azúcar'], ok: 1, fb: 'La posición lateral mantiene abierta la vía aérea.' },
              { q: 'Una compañera se quema la mano con agua hirviendo en la sala de descanso.', ops: ['Hielo directo', 'Agua corriente fría o templada unos 20 minutos', 'Pasta de dientes', 'Pinchar las ampollas'], ok: 1, fb: 'Enfriar con agua reduce el daño y el dolor.' },
              { q: 'Un paciente se atraganta y no puede toser ni hablar.', ops: ['Darle agua', 'Alternar 5 golpes en la espalda y 5 compresiones abdominales', 'Esperar', 'Tumbarle boca arriba'], ok: 1, fb: 'Si la tos no es eficaz, golpes interescapulares y compresiones abdominales.' },
              { q: '¿Qué NO debe haber en el botiquín de la empresa?', ops: ['Gasas estériles', 'Guantes desechables', 'Medicamentos de uso interno', 'Antisépticos'], ok: 2, fb: 'Los medicamentos los indica un profesional sanitario.' }
            ] },
            { k: 'fichas', t: 'filas', l: 'Tus fichas rápidas de primeros auxilios', item: 'Ficha', min: 3, max: 6,
              help: 'Elige tres daños y resume en tus palabras qué harías y qué no.',
              cols: [
                { k: 'dano', l: 'Daño', t: 'sel', ops: ['Parada cardiorrespiratoria', 'Hemorragia', 'Quemadura', 'Atragantamiento', 'Pérdida de conocimiento', 'Fractura', 'Pinchazo con material usado'] },
                { k: 'si', l: 'Qué hago', ph: 'Pasos en orden' },
                { k: 'no', l: 'Qué no hago', ph: 'Errores que evitar' }
              ] },
            { k: 'botiquin', t: 'chk', l: 'Revisa un botiquín: marca lo que debe contener como mínimo', ops: ['Desinfectantes y antisépticos', 'Gasas estériles', 'Algodón hidrófilo', 'Venda', 'Esparadrapo', 'Apósitos adhesivos', 'Tijeras', 'Pinzas', 'Guantes desechables', 'Analgésicos', 'Antibióticos', 'Pomada para quemaduras'] }
          ] }
      ]
    },
    /* ---------------- PASO 6 ---------------- */
    {
      id: 'comprueba', t: 'Caso final y comprueba lo aprendido', d: 'Un caso que reúne todo el tema, diez preguntas y tu autoevaluación.', ce: ['d', 'e', 'f', 'g', 'h', 'i'], tiempo: '1 sesión',
      bloques: [
        { t: 'nota', tipo: 't', b: 'Caso ficticio.', x: 'La clínica y las personas no existen.' },
        { t: 'p', x: '<b>Clínica Imagen Sur</b> tiene 45 personas en plantilla en un solo centro y concierta la prevención con un servicio ajeno. Un martes, durante una resonancia, salta la alarma de incendio por humo en el almacén. Andrés, técnico en su primera semana, no sabe a qué punto de reunión ir porque nadie le explicó el plan. En la evacuación, una paciente se marea, cae y se golpea la cabeza: está inconsciente pero respira. El botiquín de la planta está vacío. Al día siguiente, la gerente pide al servicio de prevención los resultados de los reconocimientos médicos del personal «para saber quién está más débil».' },
        { t: 'act', id: 'casofinal', h: 'Analiza el caso', ce: ['d', 'e', 'f', 'g', 'h', 'i'], modo: 'En pareja · 30 min',
          campos: [
            { k: 'c1', t: 'area', l: '¿Qué derecho de Andrés se ha incumplido y qué deber tenía él al detectar el humo? (CE e)', rows: 3, min: 30 },
            { k: 'c2', t: 'area', l: '¿Es correcta la modalidad de organización preventiva? ¿Debe tener comité de seguridad y salud? ¿Quién representa a la plantilla en prevención? (CE f)', rows: 3, min: 30 },
            { k: 'c3', t: 'area', l: 'Describe la secuencia de actuación que debió seguirse y qué falló en el plan. (CE d y g)', rows: 4, min: 40 },
            { k: 'c4', t: 'area', l: '¿Cómo atenderías a la paciente que se ha golpeado y qué debería contener el botiquín? (CE i)', rows: 4, min: 40 },
            { k: 'c5', t: 'area', l: '¿Puede la gerente conocer los resultados de los reconocimientos? Justifícalo. (CE h)', rows: 3, min: 30 }
          ] },
        { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['d', 'e', 'f', 'g', 'h', 'i'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: 'La formación en prevención…', ops: ['La paga la persona trabajadora', 'Es a cargo de la empresa y dentro de la jornada o descontando el tiempo', 'Es voluntaria para la empresa', 'Solo se da a quien la pide'], ok: 1, fb: 'Su coste nunca recae en la persona trabajadora.' },
              { q: 'Ante un riesgo grave e inminente, la persona trabajadora…', ops: ['Debe seguir trabajando hasta que lo diga su jefe', 'Puede interrumpir la actividad y abandonar el lugar', 'Pierde su salario', 'Debe llamar a un abogado'], ok: 1, fb: 'Es un derecho reconocido por la ley.' },
              { q: 'Desactivar un dispositivo de seguridad de un equipo es…', ops: ['Un derecho', 'Un incumplimiento de los deberes de la persona trabajadora', 'Una obligación del empresario', 'Indiferente'], ok: 1, fb: 'Puede sancionarse como incumplimiento laboral.' },
              { q: 'El servicio de prevención propio es obligatorio en empresas…', ops: ['De más de 10 personas', 'De más de 500, o de 250 a 500 con actividades especialmente peligrosas', 'De más de 50', 'Nunca'], ok: 1, fb: 'Además, puede exigirlo la autoridad laboral.' },
              { q: 'El comité de seguridad y salud…', ops: ['Existe en todas las empresas', 'Es paritario y obligatorio desde 50 personas trabajadoras', 'Lo forman solo técnicos', 'Sustituye a la evaluación de riesgos'], ok: 1, fb: 'Delegados de prevención y representantes de la empresa a partes iguales.' },
              { q: 'Un conato de emergencia es…', ops: ['Una emergencia que obliga a evacuar el edificio', 'Una situación que se controla rápido con los medios del lugar', 'Un simulacro', 'Una emergencia sanitaria'], ok: 1, fb: 'Es el nivel más leve.' },
              { q: 'En un incendio en un hospital, la evacuación de pacientes encamados suele empezar…', ops: ['Por los ascensores', 'En horizontal, al sector contiguo de la misma planta', 'Por las ventanas', 'Esperando a los bomberos'], ok: 1, fb: 'Evacuación horizontal; nunca ascensores.' },
              { q: 'La vigilancia de la salud, por regla general, es…', ops: ['Obligatoria', 'Voluntaria, con tres excepciones', 'Solo para mayores de 50 años', 'A cargo de la persona trabajadora'], ok: 1, fb: 'Se exceptúan los tres supuestos previstos en la ley, previo informe de los representantes.' },
              { q: 'PAS significa…', ops: ['Prevenir, Actuar, Salir', 'Proteger, Avisar, Socorrer', 'Parar, Avisar, Sanar', 'Pedir, Atender, Seguir'], ok: 1, fb: 'Proteger, Avisar al 112 y Socorrer.' },
              { q: 'Ritmo de las compresiones torácicas en el adulto:', ops: ['30 por minuto', '60 por minuto', 'De 100 a 120 por minuto', '200 por minuto'], ok: 2, fb: 'Entre 100 y 120 por minuto, unos 5 a 6 cm de profundidad.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['d', 'e', 'f', 'g', 'h', 'i'], modo: 'Individual · 5 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
              { c: 'Derechos y deberes (CE e)', d: ['Nombro alguno', 'Distingo derechos y deberes', 'Los aplico a casos de mi sector', 'Además, relaciono cada derecho con la obligación de la empresa'] },
              { c: 'Organización y representación (CE f)', d: ['Nombro alguna modalidad', 'Describo las modalidades', 'Elijo la modalidad según el tamaño y la actividad y conozco la representación', 'Además, justifico con los criterios de la norma'] },
              { c: 'Plan y emergencias (CE d y g)', d: ['Sé que existe un plan', 'Conozco los niveles de emergencia y los equipos', 'Ordeno la secuencia de actuación y valoro el plan', 'Además, propongo mejoras concretas para un centro real'] },
              { c: 'Vigilancia de la salud (CE h)', d: ['La confundo con un reconocimiento general', 'Sé que es voluntaria con excepciones', 'Aplico requisitos y condiciones a casos', 'Además, explico por qué es una medida preventiva'] },
              { c: 'Primeros auxilios (CE i)', d: ['Conozco el 112', 'Aplico la conducta PAS', 'Sé qué hacer y qué no ante varios daños y qué lleva el botiquín', 'Además, explico el soporte vital básico en orden'] }
            ] }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1995-24292', x: 'Ley 31/1995, de Prevención de Riesgos Laborales (BOE)', d: 'derechos, obligaciones, emergencias, vigilancia de la salud, representación' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1997-1853', x: 'Real Decreto 39/1997, Reglamento de los Servicios de Prevención (BOE)', d: 'modalidades de organización' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1997-8669', x: 'Real Decreto 486/1997, lugares de trabajo (BOE)', d: 'material y locales de primeros auxilios' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-21682', x: 'Real Decreto 1029/2022, protección contra las radiaciones ionizantes (BOE)', d: 'vigilancia sanitaria del personal expuesto' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-21144', x: 'Orden INT/1068/2026: Directriz Básica de Planificación de Protección Civil de autoprotección (BOE)', d: 'sustituye a la Norma Básica de Autoprotección de 2007' },
    { u: 'https://www.insst.es/', x: 'Instituto Nacional de Seguridad y Salud en el Trabajo (INSST)' }
  ],
  docente: '<p>Tema interactivo para los CE d a i del RA 2 (UD 3). Sigue los contenidos de la programación: legislación, organización preventiva, representación, primeros auxilios, soporte vital básico y otras emergencias.</p><p>Comprobado en el BOE en diciembre de 2026: la Ley de Prevención se modificó en abril de 2026 en artículos que no afectan a este tema; la Norma Básica de Autoprotección de 2007 ya no se aplica desde octubre de 2026 (Orden INT/1068/2026). Las pautas de soporte vital básico siguen las recomendaciones europeas de reanimación; contrasta con la versión vigente antes de usarlas en una práctica.</p><p>Evidencias: CE e, paso 1; CE f, paso 2; CE d y g, paso 3; CE h, paso 4; CE i, paso 5; y el caso final del paso 6 para todos.</p>'
};
