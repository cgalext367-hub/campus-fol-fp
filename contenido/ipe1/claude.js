/* IPE I · Contenidos nuevos «Creado por Claude» para cada unidad.
   Están hechos a partir de la programación del módulo (RA y CE de cada unidad).
   En las unidades de derecho laboral no se dan cifras, plazos ni números de artículo:
   el Estatuto de los Trabajadores cambió en noviembre de 2026 y esos datos se consultan en la norma vigente. */
CAMPUS.claude.ipe1 = {
  1: {
    icono: 'shield',
    lema: 'Trabajar con salud empieza por saber qué puede dañarte.',
    situacion: 'Primer día de prácticas en un servicio de radiología. En la puerta de la sala hay un cartel amarillo con un trébol y un compañero entra sin su dosímetro. ¿Es un descuido sin importancia?',
    gancho: 'En esta unidad descubrirás qué es la cultura preventiva y por qué la salud laboral es cosa de todos.',
    ideas: [
      { t: 'Salud laboral', x: 'La salud es bienestar físico, mental y social, no solo ausencia de enfermedad. El trabajo puede mejorarla o dañarla.' },
      { t: 'Riesgo laboral', x: 'Es la posibilidad de sufrir un daño por el trabajo. Se valora por la probabilidad de que ocurra y por la gravedad del daño.' },
      { t: 'Accidente o enfermedad', x: 'El accidente de trabajo es una lesión repentina; la enfermedad profesional aparece poco a poco por exposición a un agente recogido en la lista oficial.' },
      { t: 'Primero prevenir', x: 'Se actúa en el origen del riesgo; si no basta, protección colectiva y, en último lugar, equipos de protección individual (EPI).' }
    ],
    caso: {
      titulo: 'La sala 3',
      historia: 'Lucía, técnica en prácticas, ayuda a colocar a un paciente en la sala de rayos X. La puerta plomada no cierra bien, hay cables por el suelo y su compañero dice que el dosímetro «molesta». Al final de la mañana, Lucía tropieza con un cable y se tuerce el tobillo.',
      preguntas: ['¿Qué factores de riesgo identificas en la sala?', 'La lesión de Lucía, ¿es accidente de trabajo o enfermedad profesional? ¿Por qué?', 'Propón una medida de prevención y otra de protección para la sala.'],
      pistas: ['Piensa en condiciones de seguridad (cables, puerta) y en agentes físicos (radiación).', 'Fíjate en si el daño es repentino o aparece poco a poco.', 'Prevenir es actuar en el origen (recoger cables, reparar la puerta); proteger es interponer algo entre el riesgo y la persona (delantal plomado, mampara).']
    },
    autoeval: [
      { ce: 'CE a', p: '¿Qué es la cultura preventiva?', o: ['Cumplir las normas solo cuando hay inspección', 'Que toda la organización integre la seguridad y la salud en su trabajo diario', 'Que la prevención sea tarea exclusiva del técnico de prevención'], ok: 1, si: 'Exacto: la prevención se integra en todas las actividades y en todos los niveles.', no: 'La cultura preventiva implica a toda la organización, cada día, no solo a unas personas o en momentos concretos.' },
      { ce: 'CE a', p: 'Tras años en contacto con un producto incluido en la lista oficial, una técnica desarrolla una dermatitis. Es…', o: ['Un accidente de trabajo', 'Una enfermedad profesional', 'Un incidente sin daño'], ok: 1, si: 'Bien: aparece poco a poco, por exposición a un agente de la lista oficial.', no: 'Es enfermedad profesional: el daño aparece de forma lenta por la exposición a un agente recogido en la lista oficial.' },
      { ce: 'CE a', p: 'Un riesgo laboral se valora según…', o: ['La probabilidad de que ocurra el daño y su gravedad', 'El número de personas de la plantilla', 'El precio de los equipos'], ok: 0, si: 'Correcto: probabilidad y gravedad (severidad) del daño.', no: 'Para valorar un riesgo se combinan la probabilidad de que se produzca el daño y su gravedad.' },
      { ce: 'CE a', p: '¿Cuál de estas medidas actúa en el origen del riesgo?', o: ['Usar guantes', 'Sustituir un producto peligroso por otro que no lo es', 'Poner una tirita después del corte'], ok: 1, si: 'Sí: eliminar o sustituir el peligro es prevención en el origen.', no: 'Los guantes son protección individual y la tirita es una cura. Sustituir el producto elimina el peligro en su origen.' },
      { ce: 'CE a', p: 'La radiación ionizante de una sala de rayos X es un factor de riesgo…', o: ['De las condiciones de seguridad', 'Físico del medio ambiente de trabajo', 'De la organización del trabajo'], ok: 1, si: 'Bien: las radiaciones, el ruido o la temperatura son agentes físicos.', no: 'Las radiaciones son agentes físicos del medio ambiente de trabajo, como el ruido o las vibraciones.' }
    ],
    juego: {
      titulo: 'Tu primera semana en radiología', rol: 'Técnico/a en prácticas', indicador: 'Cultura preventiva',
      intro: 'Empiezas tus prácticas en un servicio de radiología. Cada decisión cuenta para tu salud y la de tu equipo.',
      pasos: [
        { quien: 'Compañero veterano', texto: '«El dosímetro déjalo en la taquilla, que total no pasa nada».', opciones: [
          { t: 'Le hago caso: tiene más experiencia', v: 0, fb: 'La experiencia no elimina el riesgo. Sin dosímetro nadie sabrá cuánta radiación recibes.' },
          { t: 'Me lo pongo y le explico por qué lo uso', v: 2, fb: '¡Eso es cultura preventiva! Te proteges y ayudas a que el equipo lo valore.' },
          { t: 'Me lo pongo, pero no digo nada', v: 1, fb: 'Te proteges, bien. Hablar de seguridad con el equipo también forma parte de la prevención.' }] },
        { quien: 'Sala 3', texto: 'Ves cables cruzando el suelo junto a la camilla.', opciones: [
          { t: 'Paso con cuidado: no es asunto mío', v: 0, fb: 'Los tropiezos son accidentes muy frecuentes. Lo que no comunicas sigue ahí para el siguiente.' },
          { t: 'Pongo un cartel de «cuidado»', v: 1, fb: 'Señalizar ayuda, pero es mejor eliminar el peligro cuando se puede.' },
          { t: 'Los recojo y aviso para que se instale una canaleta', v: 2, fb: 'Eliminas el peligro y lo comunicas para que no se repita: prevención en el origen.' }] },
        { quien: 'Tu tutora', texto: '«¿Sabes por qué la puerta de la sala lleva plomo?».', opciones: [
          { t: 'Para que la sala esté más silenciosa', v: 0, fb: 'No: el plomo frena la radiación ionizante, que es un agente físico.' },
          { t: 'Para proteger de la radiación a quien está fuera: es protección colectiva', v: 2, fb: 'Exacto. Protege a todas las personas a la vez; por eso va antes que el EPI.' },
          { t: 'Para que la puerta sea más resistente', v: 0, fb: 'No es por resistencia: es una barrera frente a la radiación.' }] },
        { quien: 'Lucía', texto: 'Tu compañera de prácticas se ha torcido el tobillo al tropezar en la sala.', opciones: [
          { t: 'Le digo que no lo cuente para no tener problemas', v: 0, fb: 'Todo accidente debe comunicarse: protege a Lucía y permite investigar la causa.' },
          { t: 'La ayudo a sentarse y sigo trabajando', v: 1, fb: 'Ayudar está bien, pero falta comunicarlo para investigar y evitar que se repita.' },
          { t: 'La atiendo, aviso a la responsable y se comunica el accidente', v: 2, fb: 'Bien: atención, comunicación e investigación para que no vuelva a ocurrir.' }] }
      ],
      finales: { alto: 'Has demostrado cultura preventiva: proteges tu salud y la de tu equipo.', medio: 'Vas por buen camino, pero algunas decisiones dejaban riesgos sin resolver.', bajo: 'Repasa los conceptos básicos: riesgo, daño, prevención y protección.' }
    }
  },
  2: {
    icono: 'warn',
    lema: 'Detecta el peligro antes de que se convierta en daño.',
    situacion: 'En el almacén del servicio hay cajas apiladas hasta el techo, el suelo está mojado y la persona de turno lleva diez horas seguidas trabajando. ¿Cuántos factores de riesgo ves?',
    gancho: 'Aprenderás a clasificar los factores de riesgo, relacionarlos con sus daños y a entender cómo se evalúan.',
    ideas: [
      { t: 'Condiciones de seguridad', x: 'Lugares, máquinas, herramientas, electricidad e incendios: pueden causar caídas, golpes, cortes o quemaduras.' },
      { t: 'Medio ambiente de trabajo', x: 'Agentes físicos (ruido, radiaciones, temperatura), químicos (productos) y biológicos (virus, bacterias).' },
      { t: 'Carga y organización', x: 'La carga física (posturas, pesos) y mental, los turnos, el ritmo o el clima laboral también dañan la salud.' },
      { t: 'Evaluar para decidir', x: 'La evaluación de riesgos identifica peligros, estima cada riesgo y decide las medidas de prevención y protección.' }
    ],
    caso: {
      titulo: 'Turno de noche',
      historia: 'Marcos trabaja de noche en un servicio de diagnóstico por imagen. Mueve pacientes sin ayuda, usa un desinfectante que le irrita la piel y, por la falta de personal, encadena turnos. Últimamente duerme mal y le duele la espalda.',
      preguntas: ['Clasifica los factores de riesgo de Marcos por tipos.', '¿Qué daños puede estar sufriendo?', '¿Qué técnica de prevención o protección propondrías para cada uno?'],
      pistas: ['Busca uno de carga física, uno químico y uno de organización.', 'Piensa en lesiones musculoesqueléticas, dermatitis y fatiga o estrés.', 'Grúas o ayuda para movilizar, cambiar de producto o usar guantes, y reorganizar turnos y descansos.']
    },
    autoeval: [
      { ce: 'CE b', p: 'Una lumbalgia por mover pacientes de forma repetida está relacionada con…', o: ['La carga física de trabajo', 'Los agentes biológicos', 'Las condiciones de seguridad eléctrica'], ok: 0, si: 'Bien: posturas forzadas y manipulación de cargas son carga física.', no: 'Mover pacientes es manipulación de cargas: es un factor de carga física.' },
      { ce: 'CE b', p: '¿Qué factor de riesgo es biológico?', o: ['El ruido de una resonancia', 'Un pinchazo con una aguja usada', 'Un suelo resbaladizo'], ok: 1, si: 'Exacto: la aguja usada puede transmitir microorganismos.', no: 'Los agentes biológicos son microorganismos; el riesgo aparece, por ejemplo, con un pinchazo con material usado.' },
      { ce: 'CE c', p: '¿Cuál es el primer paso de una evaluación de riesgos?', o: ['Comprar EPI para todos', 'Identificar los peligros del puesto', 'Sancionar a quien no cumpla'], ok: 1, si: 'Correcto: primero se identifican los peligros; luego se estima y valora cada riesgo.', no: 'Antes de decidir medidas hay que identificar los peligros del puesto de trabajo.' },
      { ce: 'CE c', p: 'Una mampara plomada en la sala de control es…', o: ['Protección colectiva', 'Protección individual', 'Una medida de vigilancia de la salud'], ok: 0, si: 'Bien: protege a todas las personas que están detrás.', no: 'La mampara protege a todo el que está detrás: es protección colectiva.' },
      { ce: 'CE c', p: '¿Cuándo se recurre a los equipos de protección individual?', o: ['Siempre, antes que cualquier otra medida', 'Cuando el riesgo no se puede evitar o limitar lo suficiente con otras medidas', 'Solo si lo pide la persona trabajadora'], ok: 1, si: 'Así es: el EPI es el último recurso.', no: 'El EPI se usa cuando el riesgo no se puede evitar ni limitar lo suficiente con medidas en el origen o colectivas.' }
    ],
    juego: {
      titulo: 'Detective de riesgos', rol: 'Delegado/a de prevención', indicador: 'Riesgos controlados',
      intro: 'Recorres el servicio para preparar la evaluación de riesgos. Decide qué hacer con lo que encuentras.',
      pasos: [
        { quien: 'Almacén', texto: 'Cajas pesadas apiladas en estanterías altas, sin escalera.', opciones: [
          { t: 'Proponer bajar lo pesado a baldas bajas y poner una escalera segura', v: 2, fb: 'Reduces el riesgo de caída de objetos y de sobreesfuerzo en el origen.' },
          { t: 'Pedir que nadie entre al almacén', v: 0, fb: 'El almacén se necesita. Hay que reorganizarlo, no evitarlo.' },
          { t: 'Recordar que se coja con cuidado', v: 1, fb: 'Avisar ayuda poco si el peligro sigue ahí.' }] },
        { quien: 'Sala de lavado', texto: 'Un desinfectante sin etiqueta en una botella de agua.', opciones: [
          { t: 'Etiquetarlo a mano y seguir', v: 1, fb: 'Mejor que nada, pero el producto debe estar en su envase con la etiqueta y la ficha de seguridad.' },
          { t: 'Retirarlo, pedir el envase original y su ficha de seguridad', v: 2, fb: 'Correcto: sin etiqueta no se conocen sus peligros ni cómo actuar ante un accidente.' },
          { t: 'Usarlo, que huele a limpio', v: 0, fb: 'Un producto sin identificar es un riesgo químico serio.' }] },
        { quien: 'Supervisora', texto: '«Esta semana encadenamos turnos dobles, falta gente».', opciones: [
          { t: 'Anotarlo como factor de organización y proponer descansos y refuerzos', v: 2, fb: 'La organización del trabajo también se evalúa: la fatiga causa errores y daños.' },
          { t: 'No es un riesgo: no hay máquinas', v: 0, fb: 'Turnos y ritmo de trabajo son factores de riesgo psicosocial.' },
          { t: 'Recomendar café', v: 0, fb: 'El café no soluciona la fatiga ni el estrés.' }] },
        { quien: 'Informe', texto: '¿Qué pones primero en tu propuesta de medidas?', opciones: [
          { t: 'Comprar guantes y mascarillas para todo', v: 1, fb: 'Los EPI son necesarios a veces, pero van después de las medidas en el origen.' },
          { t: 'Eliminar o reducir los riesgos en su origen y después la protección colectiva', v: 2, fb: 'Ese es el orden correcto de la acción preventiva.' },
          { t: 'Poner carteles de peligro en todas las puertas', v: 0, fb: 'La señalización complementa, pero no sustituye a las medidas.' }] }
      ],
      finales: { alto: 'Evaluación de diez: identificas, valoras y priorizas como un profesional.', medio: 'Detectas los riesgos, pero revisa el orden de las medidas.', bajo: 'Repasa los tipos de factores de riesgo y la jerarquía de medidas.' }
    }
  },
  3: {
    icono: 'aid',
    lema: 'Saber organizarse y saber actuar: en una emergencia, cada segundo cuenta.',
    situacion: 'Suena la alarma de incendio mientras atiendes a un paciente en una camilla. Nadie te ha explicado el plan de emergencia. ¿Qué haces?',
    gancho: 'Conocerás cómo se organiza la prevención en la empresa, tus derechos y deberes, y cómo actuar en primeros auxilios.',
    ideas: [
      { t: 'Organización preventiva', x: 'La empresa puede asumir la prevención, designar a trabajadores o contar con un servicio de prevención propio o ajeno.' },
      { t: 'Derechos y deberes', x: 'Tienes derecho a una protección eficaz, a información y formación; y el deber de usar bien los equipos y avisar de los riesgos.' },
      { t: 'Plan de emergencia', x: 'Dice quién hace qué ante un incendio, una evacuación o un accidente. Se practica con simulacros.' },
      { t: 'PAS', x: 'Ante un accidente: Proteger el lugar, Avisar al 112 y Socorrer a la víctima.' }
    ],
    caso: {
      titulo: 'Simulacro sorpresa',
      historia: 'Durante un simulacro de evacuación en una clínica, varias personas no saben cuál es la salida de emergencia y un paciente en silla de ruedas se queda atrás. Después, una trabajadora pregunta si tiene derecho a hacerse revisiones médicas por su exposición a radiaciones.',
      preguntas: ['¿Qué fallos del plan de emergencia aparecen?', '¿Quién debería organizar y mejorar la prevención en la clínica?', '¿Qué es la vigilancia de la salud y cuándo es obligatoria?'],
      pistas: ['Piensa en la señalización, la formación y la asignación de tareas en la evacuación.', 'Recuerda las modalidades de organización preventiva y el papel de los delegados de prevención.', 'Por regla general es voluntaria, pero hay excepciones cuando la salud de la persona o de terceros está en juego o lo exige una norma.']
    },
    autoeval: [
      { ce: 'CE d', p: '¿Qué significan las siglas PAS en primeros auxilios?', o: ['Prevenir, Analizar, Sanar', 'Proteger, Avisar, Socorrer', 'Parar, Atender, Salir'], ok: 1, si: 'Correcto: Proteger, Avisar y Socorrer, en ese orden.', no: 'PAS significa Proteger el lugar, Avisar a los servicios de emergencia y Socorrer.' },
      { ce: 'CE e', p: '¿Cuál es un deber de la persona trabajadora en prevención?', o: ['Elegir si usa o no los EPI', 'Usar correctamente los equipos y medios de protección', 'Organizar el servicio de prevención'], ok: 1, si: 'Bien: usar bien los medios de protección es un deber.', no: 'Entre los deberes está usar correctamente máquinas, equipos y medios de protección.' },
      { ce: 'CE f', p: 'Un servicio de prevención ajeno es…', o: ['Una entidad especializada que la empresa contrata', 'Un grupo de trabajadores voluntarios', 'La Inspección de Trabajo'], ok: 0, si: 'Exacto: es una entidad externa especializada.', no: 'Es una entidad especializada externa con la que la empresa concierta la actividad preventiva.' },
      { ce: 'CE h', p: 'La vigilancia de la salud, por regla general…', o: ['Es obligatoria para todos', 'Es voluntaria, con algunas excepciones', 'Solo se hace al jubilarse'], ok: 1, si: 'Correcto: es voluntaria salvo en los supuestos que marca la ley.', no: 'Por regla general es voluntaria; es obligatoria solo en supuestos concretos.' },
      { ce: 'CE i', p: 'Encuentras a una persona inconsciente que no respira con normalidad. Tras avisar al 112…', o: ['Le das agua', 'Inicias la reanimación cardiopulmonar', 'Esperas sin tocarla'], ok: 1, si: 'Bien: si no respira con normalidad, se inicia la RCP.', no: 'Ante una persona inconsciente que no respira con normalidad, tras avisar se inicia la RCP.' }
    ],
    juego: {
      titulo: 'Alarma en la clínica', rol: 'Técnico/a de guardia', indicador: 'Actuación segura',
      intro: 'Una mañana tranquila se complica. Aplica el plan de emergencia y los primeros auxilios.',
      pasos: [
        { quien: 'Alarma', texto: 'Suena la alarma de incendio en la planta.', opciones: [
          { t: 'Sigo el plan: ayudo a evacuar a mi paciente por la salida señalizada', v: 2, fb: 'Así se actúa: conoces tu función y la vía de evacuación.' },
          { t: 'Bajo en ascensor, que es más rápido', v: 0, fb: 'En un incendio nunca se usa el ascensor.' },
          { t: 'Espero a ver si es un simulacro', v: 0, fb: 'Toda alarma se trata como real.' }] },
        { quien: 'Pasillo', texto: 'Un compañero se ha desmayado y no responde.', opciones: [
          { t: 'Le muevo enseguida para sentarle', v: 0, fb: 'Primero, protege y comprueba: mover sin valorar puede agravar lesiones.' },
          { t: 'Compruebo que la zona es segura, aviso al 112 y valoro si respira', v: 2, fb: 'Perfecto: Proteger, Avisar, Socorrer.' },
          { t: 'Le echo agua en la cara', v: 0, fb: 'No sirve y puede ser peligroso. Sigue la secuencia PAS.' }] },
        { quien: 'Valoración', texto: 'No respira con normalidad.', opciones: [
          { t: 'Inicio la RCP y pido que traigan el desfibrilador', v: 2, fb: 'Correcto: compresiones de calidad y DEA lo antes posible.' },
          { t: 'Le coloco en posición lateral de seguridad', v: 1, fb: 'La posición lateral es para quien está inconsciente pero respira.' },
          { t: 'Espero a la ambulancia', v: 0, fb: 'Cada minuto sin RCP reduce las posibilidades de supervivencia.' }] },
        { quien: 'Después', texto: 'La dirección pregunta cómo mejorar.', opciones: [
          { t: 'Formar a la plantilla y repetir simulacros', v: 2, fb: 'La formación y la práctica hacen que el plan funcione.' },
          { t: 'Nada: todo salió más o menos bien', v: 0, fb: 'Toda emergencia deja lecciones para mejorar el plan.' },
          { t: 'Colgar el plan en el tablón', v: 1, fb: 'Informar ayuda, pero sin formación ni simulacros el plan se olvida.' }] }
      ],
      finales: { alto: 'Actuación de manual: proteges, avisas y socorres con cabeza.', medio: 'Sabes reaccionar, pero repasa algún paso del protocolo.', bajo: 'Repasa el plan de emergencia y la secuencia PAS.' }
    }
  },
  4: {
    icono: 'scales',
    lema: 'Conocer tus derechos y deberes te hace un profesional libre y responsable.',
    situacion: 'Tu primer empleo en una clínica: te piden quedarte más tiempo sin avisar, y el convenio colectivo está en un cajón que nadie abre. ¿Dónde se dice qué puedes exigir y qué te pueden exigir?',
    gancho: 'Descubrirás de dónde salen tus derechos laborales, qué es un convenio colectivo y hasta dónde llega el poder de dirección.',
    ideas: [
      { t: 'Relación laboral', x: 'Hay relación laboral cuando trabajas de forma voluntaria, por cuenta ajena, bajo la dirección de otra persona y a cambio de un salario.' },
      { t: 'Fuentes del derecho laboral', x: 'La Constitución, las normas europeas, las leyes como el Estatuto de los Trabajadores, los convenios colectivos y el contrato. La norma superior prevalece.' },
      { t: 'El convenio colectivo', x: 'Lo negocian representantes de trabajadores y empresas. Mejora o concreta la ley: salario, jornada, descansos, permisos.' },
      { t: 'Poder de dirección', x: 'La empresa organiza y controla el trabajo, pero siempre respetando la dignidad y los derechos de la persona trabajadora.' }
    ],
    caso: {
      titulo: 'El cajón del convenio',
      historia: 'Sara trabaja como técnica en una clínica privada. Su responsable le cambia el horario cada semana por mensaje, le pide revisar el correo en vacaciones y le dice que el convenio «no aplica porque es nueva». Sara no sabe dónde consultar sus condiciones.',
      preguntas: ['¿Qué fuentes del derecho debe consultar Sara y en qué orden?', '¿Qué derechos individuales pueden estar en juego?', '¿Qué límites tiene el poder de dirección de la empresa en este caso?'],
      pistas: ['Piensa en la jerarquía: Constitución, leyes, convenio y contrato.', 'Jornada y descansos, intimidad y desconexión digital, información sobre sus condiciones.', 'La empresa organiza el trabajo, pero no puede vulnerar la dignidad ni los derechos reconocidos.']
    },
    autoeval: [
      { ce: 'CE a', p: '¿Cuál de estas notas NO es propia de la relación laboral?', o: ['Voluntariedad', 'Trabajo por cuenta propia', 'Retribución'], ok: 1, si: 'Bien: la relación laboral es por cuenta ajena.', no: 'La relación laboral es voluntaria, retribuida, dependiente y por cuenta ajena; el trabajo por cuenta propia es autónomo.' },
      { ce: 'CE a', p: 'Un convenio colectivo…', o: ['Lo firma cada trabajador con su empresa', 'Lo negocian los representantes de trabajadores y empresas', 'Lo aprueba el Parlamento'], ok: 1, si: 'Correcto: es fruto de la negociación colectiva.', no: 'El convenio lo negocian los representantes de las personas trabajadoras y de las empresas.' },
      { ce: 'CE a', p: 'Si el contrato establece una condición peor que la del convenio aplicable…', o: ['Se aplica el contrato porque es más reciente', 'Se aplica lo más favorable del convenio, porque el contrato no puede empeorarlo', 'Decide la empresa'], ok: 1, si: 'Exacto: el contrato no puede fijar condiciones inferiores a las de la ley o el convenio.', no: 'El contrato puede mejorar, pero no empeorar, lo que fijan la ley y el convenio.' },
      { ce: 'CE a', p: '¿Cuál es un deber laboral básico?', o: ['Cumplir las órdenes e instrucciones del empresario en el ejercicio regular de su poder de dirección', 'Aceptar cualquier orden, aunque vulnere tus derechos', 'Trabajar sin límite de horario'], ok: 0, si: 'Bien: se obedecen las órdenes regulares, no las que vulneran derechos.', no: 'El deber de obediencia se refiere al ejercicio regular del poder de dirección, siempre dentro de la ley.' },
      { ce: 'CE a', p: '¿Dónde comprobarías primero el salario y la jornada concretos de tu sector?', o: ['En el convenio colectivo aplicable', 'En una red social', 'En el contrato de un compañero'], ok: 0, si: 'Correcto: el convenio concreta salario, jornada y otras condiciones del sector.', no: 'Las condiciones concretas del sector las fija el convenio colectivo aplicable.' }
    ]
  },
  5: {
    icono: 'contract',
    lema: 'Antes de firmar, entiende qué firmas.',
    situacion: 'Te ofrecen un puesto en un hospital privado. El contrato tiene varias páginas, una casilla que dice «periodo de prueba» y una cláusula de teletrabajo parcial. ¿Firmas sin leer?',
    gancho: 'Aprenderás a reconocer las modalidades de contratación, las nuevas formas de organizar el trabajo y qué hacer si surgen problemas.',
    ideas: [
      { t: 'Elementos del contrato', x: 'Consentimiento de las partes, objeto (el trabajo) y causa (trabajo a cambio de salario). Puede ser verbal o escrito, aunque muchos deben ir por escrito.' },
      { t: 'Modalidades', x: 'El contrato indefinido es la regla general. Los temporales y formativos solo caben en los supuestos que marca la ley. Los modelos oficiales están en la web del SEPE.' },
      { t: 'Nuevas formas de trabajo', x: 'Teletrabajo, trabajo a distancia o plataformas digitales: tienen derechos propios, como la desconexión digital y la compensación de gastos.' },
      { t: 'Si algo cambia', x: 'El contrato puede modificarse, suspenderse o extinguirse. Ante una decisión injusta existen vías de reclamación: conciliación y demanda.' }
    ],
    caso: {
      titulo: 'Contrato con letra pequeña',
      historia: 'Daniel firma un contrato temporal en un centro de diagnóstico, pero lleva ya mucho tiempo encadenando contratos para el mismo puesto. La empresa le propone pasar a teletrabajar parte de la semana para informes, sin acuerdo escrito, y después le comunica un cambio de turno que no le encaja.',
      preguntas: ['¿Qué modalidad de contrato debería tener Daniel según su situación? Consulta los modelos oficiales.', '¿Qué derechos tiene si pasa a teletrabajar?', '¿Qué recursos tiene si no está de acuerdo con el cambio de turno?'],
      pistas: ['Recuerda que la contratación indefinida es la regla general y la temporalidad tiene causas tasadas.', 'El trabajo a distancia exige acuerdo por escrito y reconoce derechos como la desconexión digital.', 'Busca la diferencia entre modificación sustancial y cambio ordinario, y las vías de reclamación.']
    },
    autoeval: [
      { ce: 'CE b', p: '¿Cuál es la modalidad de contratación que la ley considera la regla general?', o: ['El contrato temporal', 'El contrato indefinido', 'El contrato verbal'], ok: 1, si: 'Correcto: la contratación indefinida es la regla general.', no: 'La ley parte de la contratación indefinida; la temporal solo cabe en supuestos concretos.' },
      { ce: 'CE b', p: '¿Dónde se localizan los modelos oficiales de contrato?', o: ['En la web del SEPE', 'En el convenio de cualquier sector', 'En la Seguridad Social, solo en papel'], ok: 0, si: 'Bien: el SEPE publica los modelos oficiales de contrato.', no: 'Los modelos oficiales están disponibles en la web del SEPE.' },
      { ce: 'CE c', p: 'En el trabajo a distancia, el acuerdo entre empresa y persona trabajadora…', o: ['Puede ser solo verbal', 'Debe hacerse por escrito', 'No es necesario'], ok: 1, si: 'Exacto: el acuerdo de trabajo a distancia debe formalizarse por escrito.', no: 'El trabajo a distancia exige un acuerdo por escrito.' },
      { ce: 'CE c', p: 'El derecho a la desconexión digital significa…', o: ['No responder mensajes de trabajo fuera de tu horario', 'No usar el ordenador en el trabajo', 'Trabajar siempre desde casa'], ok: 0, si: 'Correcto: protege tu descanso y tu intimidad.', no: 'Es el derecho a no atender comunicaciones de trabajo fuera del tiempo de trabajo.' },
      { ce: 'CE e', p: 'No estás de acuerdo con una decisión de la empresa sobre tu contrato. ¿Qué vía existe?', o: ['Ninguna, hay que aceptarla', 'Reclamar: conciliación previa y, si no hay acuerdo, demanda judicial', 'Dejar de ir a trabajar'], ok: 1, si: 'Bien: existen vías de reclamación y los plazos se consultan en la norma vigente.', no: 'Puedes reclamar, normalmente con conciliación previa y, si no hay acuerdo, ante el juzgado. Consulta los plazos en la norma vigente.' }
    ]
  },
  6: {
    icono: 'euro',
    lema: 'Tu nómina cuenta una historia: aprende a leerla.',
    situacion: 'Cobras tu primera nómina y el importe es menor de lo que esperabas. Aparecen palabras como «devengos», «deducciones» y «líquido». ¿Dónde ha ido la diferencia?',
    gancho: 'Aprenderás a leer un recibo de salario y a valorar la Seguridad Social, que te protege cuando no puedes trabajar.',
    ideas: [
      { t: 'Devengos', x: 'Todo lo que ganas: salario base, complementos, pagas extraordinarias y percepciones no salariales, como dietas o plus de transporte.' },
      { t: 'Deducciones', x: 'Lo que se descuenta: tus cotizaciones a la Seguridad Social y la retención del IRPF a cuenta de tus impuestos.' },
      { t: 'Líquido a percibir', x: 'Es lo que recibes: total devengado menos total a deducir. Compruébalo siempre.' },
      { t: 'Seguridad Social', x: 'Protege con prestaciones ante la enfermedad, el accidente, el nacimiento de un hijo, el desempleo o la jubilación.' }
    ],
    caso: {
      titulo: 'La nómina de Irene',
      historia: 'Irene revisa su nómina: tiene salario base, un plus de nocturnidad, la parte de paga extra y un plus de transporte. Le descuentan Seguridad Social e IRPF. Un mes después se pone enferma y no puede trabajar durante varias semanas.',
      preguntas: ['Clasifica cada concepto de su nómina en devengo salarial, no salarial o deducción.', '¿Cómo se calcula el líquido a percibir?', '¿Qué prestación puede recibir Irene mientras está enferma y quién la paga?'],
      pistas: ['El plus de transporte suele ser una percepción no salarial.', 'Líquido = total devengado − total a deducir.', 'Busca la incapacidad temporal; los requisitos y cuantías vigentes se consultan en la web de la Seguridad Social.']
    },
    autoeval: [
      { ce: 'CE d', p: 'El salario base y los complementos aparecen en la nómina como…', o: ['Deducciones', 'Devengos salariales', 'Bases de cotización'], ok: 1, si: 'Bien: son percepciones salariales.', no: 'Salario base y complementos son devengos salariales.' },
      { ce: 'CE d', p: 'La retención del IRPF es…', o: ['Un pago a cuenta de tus impuestos', 'Una aportación a tu plan de pensiones', 'Un complemento salarial'], ok: 0, si: 'Correcto: se descuenta a cuenta del impuesto sobre la renta.', no: 'La retención del IRPF es un adelanto de tu impuesto sobre la renta.' },
      { ce: 'CE d', p: 'El líquido a percibir es…', o: ['El total devengado', 'El total devengado menos el total a deducir', 'La suma de las bases de cotización'], ok: 1, si: 'Exacto: es lo que realmente cobras.', no: 'Líquido a percibir = total devengado − total a deducir.' },
      { ce: 'CE f', p: '¿Por qué decimos que la Seguridad Social es un pilar del Estado del bienestar?', o: ['Porque protege a las personas ante situaciones de necesidad', 'Porque solo atiende a quien tiene seguro privado', 'Porque fija los salarios'], ok: 0, si: 'Bien: garantiza protección ante enfermedad, desempleo o jubilación.', no: 'La Seguridad Social protege a la ciudadanía ante situaciones de necesidad.' },
      { ce: 'CE g', p: 'Si pierdes tu empleo sin quererlo y cumples los requisitos, puedes cobrar…', o: ['La prestación por desempleo', 'La jubilación', 'La incapacidad permanente'], ok: 0, si: 'Correcto: protege la pérdida involuntaria del empleo.', no: 'La prestación por desempleo protege a quien pierde su empleo de forma involuntaria.' }
    ],
    juego: {
      titulo: 'Revisa tu nómina', rol: 'Técnico/a recién contratado/a', indicador: 'Control de tu salario',
      intro: 'Llega tu primera nómina. Revísala bien y toma decisiones informadas.',
      pasos: [
        { quien: 'Nómina', texto: 'Ves un plus de nocturnidad, pero este mes no has hecho noches.', opciones: [
          { t: 'Lo cobro y no digo nada', v: 0, fb: 'Un error a tu favor puede descontarse después. Mejor aclararlo.' },
          { t: 'Lo consulto con el departamento de personal', v: 2, fb: 'Correcto: revisar y preguntar evita problemas.' },
          { t: 'Pienso que será un regalo de la empresa', v: 0, fb: 'Los complementos responden a circunstancias concretas del trabajo.' }] },
        { quien: 'Deducciones', texto: '«¿Por qué me quitan dinero para la Seguridad Social?».', opciones: [
          { t: 'Porque así cotizo y tengo derecho a prestaciones', v: 2, fb: 'Exacto: tus cotizaciones te protegen ante la enfermedad, el desempleo o la jubilación.' },
          { t: 'Es un impuesto que no sirve de nada', v: 0, fb: 'Cotizar te da acceso a prestaciones cuando las necesitas.' },
          { t: 'Es una multa por ser nuevo', v: 0, fb: 'No: todas las personas trabajadoras cotizan.' }] },
        { quien: 'Finiquito de un compañero', texto: 'Un compañero deja la empresa y te pregunta qué es el finiquito.', opciones: [
          { t: 'Es lo que se le debe al terminar: salario pendiente, vacaciones no disfrutadas y pagas', v: 2, fb: 'Bien: es la liquidación de lo que se le debe al acabar la relación.' },
          { t: 'Es siempre una indemnización por despido', v: 1, fb: 'La indemnización solo existe en algunos casos; el finiquito es la liquidación de lo debido.' },
          { t: 'Es un regalo de despedida', v: 0, fb: 'No es un regalo: son cantidades que se le deben.' }] },
        { quien: 'Baja médica', texto: 'Te pones enfermo y no puedes trabajar unas semanas.', opciones: [
          { t: 'Voy a trabajar igual para no perder dinero', v: 0, fb: 'Trabajar enfermo pone en riesgo tu salud y la de los pacientes.' },
          { t: 'Pido la baja y me informo de la prestación de incapacidad temporal', v: 2, fb: 'Correcto: la Seguridad Social te protege; consulta los requisitos vigentes.' },
          { t: 'Pido días de vacaciones', v: 1, fb: 'Las vacaciones son para descansar, no para cubrir una enfermedad.' }] }
      ],
      finales: { alto: 'Controlas tu nómina y conoces la protección de la Seguridad Social.', medio: 'Entiendes lo básico, pero repasa algún concepto de la nómina.', bajo: 'Repasa devengos, deducciones y prestaciones de la Seguridad Social.' }
    }
  },
  7: {
    icono: 'compass',
    lema: 'Conoce tu sector y descubre todo lo que puedes llegar a ser.',
    situacion: 'Terminas el ciclo de Imagen para el Diagnóstico. ¿Hospital público, clínica privada, empresa de equipos médicos u oposiciones? ¿Qué te piden en cada caso?',
    gancho: 'Analizarás las oportunidades de empleo de tu sector, la diferencia entre empleo público y privado y las competencias que más se valoran.',
    ideas: [
      { t: 'Tu título, tus salidas', x: 'Tu perfil profesional y las cualificaciones del título indican en qué puestos puedes trabajar. Consúltalos en TodoFP y en el INCUAL.' },
      { t: 'Empleo público', x: 'Se accede por oposición o por bolsas de empleo, con requisitos de titulación y procedimientos públicos de selección.' },
      { t: 'Empleo privado', x: 'Clínicas, mutuas o empresas del sector seleccionan con currículum, entrevistas y pruebas prácticas.' },
      { t: 'Competencias clave', x: 'Además de saber hacer, se valora la empatía con el paciente, el trabajo en equipo, la responsabilidad y la adaptación a la tecnología.' }
    ],
    caso: {
      titulo: 'Dos caminos',
      historia: 'Nerea y Pablo terminan el ciclo. Nerea quiere entrar en un hospital público y Pablo prefiere una clínica privada que usa equipos muy nuevos. Ninguno sabe qué requisitos le van a pedir ni qué competencias debe reforzar.',
      preguntas: ['¿Qué vías de acceso tiene Nerea al empleo público?', '¿Qué suele valorar una clínica privada en un proceso de selección?', '¿Qué competencias personales y sociales comparten ambos caminos?'],
      pistas: ['Piensa en oposiciones y bolsas de empleo del servicio público de salud.', 'Currículum, entrevista, experiencia en prácticas y manejo de equipos.', 'Trato al paciente, trabajo en equipo, responsabilidad, aprendizaje continuo.']
    },
    autoeval: [
      { ce: 'CE a', p: '¿Dónde puedes consultar el perfil profesional y las salidas de tu título?', o: ['En TodoFP', 'En el convenio colectivo', 'En la nómina'], ok: 0, si: 'Bien: TodoFP recoge el perfil, las ocupaciones y la formación relacionada.', no: 'El portal TodoFP recoge el perfil profesional, las salidas y los estudios relacionados.' },
      { ce: 'CE b', p: 'El acceso al empleo público se caracteriza por…', o: ['La libre elección de la empresa', 'Procedimientos de selección públicos basados en igualdad, mérito y capacidad', 'Una entrevista informal'], ok: 1, si: 'Correcto: igualdad, mérito y capacidad.', no: 'El empleo público se rige por los principios de igualdad, mérito y capacidad.' },
      { ce: 'CE b', p: '¿Cuál es una vía habitual de acceso temporal al empleo público sanitario?', o: ['Las bolsas de empleo', 'Las redes sociales', 'Las prácticas sin título'], ok: 0, si: 'Exacto: las bolsas permiten trabajar mientras se convoca la oposición.', no: 'Las bolsas de empleo permiten acceder de forma temporal a puestos públicos.' },
      { ce: 'CE c', p: '¿Qué es una competencia personal y social?', o: ['Saber manejar un equipo de resonancia', 'Saber comunicarte, trabajar en equipo y adaptarte', 'Tener el carné de conducir'], ok: 1, si: 'Bien: son habilidades para relacionarte y trabajar con otras personas.', no: 'Son habilidades como la comunicación, el trabajo en equipo o la adaptación.' },
      { ce: 'CE c', p: '¿Por qué es importante la actitud de aprendizaje continuo en tu sector?', o: ['Porque la tecnología y los protocolos cambian constantemente', 'Porque lo exige la nómina', 'No es importante'], ok: 0, si: 'Correcto: los equipos y técnicas evolucionan sin parar.', no: 'La tecnología sanitaria y los protocolos cambian; hay que seguir aprendiendo.' }
    ],
    juego: {
      titulo: 'El mapa de tu sector', rol: 'Recién titulado/a', indicador: 'Empleabilidad',
      intro: 'Acabas el ciclo. Toma decisiones para orientarte en el mercado laboral de tu sector.',
      pasos: [
        { quien: 'Primer paso', texto: '¿Por dónde empiezas a informarte?', opciones: [
          { t: 'Por el perfil del título en TodoFP y las ofertas reales del sector', v: 2, fb: 'Fuentes fiables y ofertas reales: así conoces tu sector.' },
          { t: 'Por lo que dicen en redes sociales', v: 0, fb: 'Las redes ayudan, pero contrasta con fuentes oficiales.' },
          { t: 'Espero a que me llamen', v: 0, fb: 'La empleabilidad se construye con iniciativa.' }] },
        { quien: 'Oposición', texto: 'Sale una convocatoria del servicio público de salud.', opciones: [
          { t: 'Leo las bases: requisitos, temario y plazos', v: 2, fb: 'Las bases son la norma de cada convocatoria.' },
          { t: 'Me presento sin leer nada', v: 0, fb: 'Sin conocer los requisitos te puedes quedar fuera.' },
          { t: 'Me apunto también a la bolsa de empleo', v: 1, fb: 'Buena idea, pero primero revisa bien las bases.' }] },
        { quien: 'Clínica privada', texto: 'Te llaman para una entrevista en una clínica con equipos nuevos.', opciones: [
          { t: 'Preparo ejemplos de mis prácticas y de cómo trato a los pacientes', v: 2, fb: 'Demuestras competencias técnicas y personales.' },
          { t: 'Voy sin preparar nada', v: 0, fb: 'La preparación marca la diferencia.' },
          { t: 'Solo hablo de mis notas', v: 1, fb: 'Las notas cuentan, pero también tus competencias.' }] },
        { quien: 'Futuro', texto: '¿Cómo sigues mejorando?', opciones: [
          { t: 'Formación continua y especialización', v: 2, fb: 'El aprendizaje permanente es clave en sanidad.' },
          { t: 'Con el título ya está todo hecho', v: 0, fb: 'La tecnología cambia: hay que seguir aprendiendo.' },
          { t: 'Leo de vez en cuando', v: 1, fb: 'Bien, pero mejor con un plan de formación.' }] }
      ],
      finales: { alto: 'Te orientas como un profesional: conoces tu sector y sus caminos.', medio: 'Tienes una idea del sector; amplía tu información.', bajo: 'Repasa las salidas del título y las vías de acceso al empleo.' }
    }
  },
  8: {
    icono: 'target',
    lema: 'Conocerte es el primer paso para decidir hacia dónde vas.',
    situacion: 'Te preguntan en una entrevista: «¿Cuáles son tus puntos fuertes y en qué quieres mejorar?». Te quedas en blanco. ¿Te conoces de verdad?',
    gancho: 'Explorarás tus intereses, competencias y autoestima, harás tu DAFO personal y trazarás tu plan de acción.',
    ideas: [
      { t: 'Autoconocimiento', x: 'Saber qué te interesa, qué te motiva, qué valoras y qué se te da bien te ayuda a elegir mejor tu camino profesional.' },
      { t: 'Ikigai', x: 'Busca el punto donde se cruzan lo que te gusta, lo que se te da bien, lo que el mundo necesita y aquello por lo que te pueden pagar.' },
      { t: 'DAFO y CAME', x: 'Analizas tus debilidades, amenazas, fortalezas y oportunidades, y decides cómo corregir, afrontar, mantener y explotar cada una.' },
      { t: 'Objetivos SMART', x: 'Específicos, medibles, alcanzables, relevantes y con fecha: así un deseo se convierte en un plan de acción.' }
    ],
    caso: {
      titulo: 'El plan de Alba',
      historia: 'Alba es responsable y se le da bien tratar con pacientes, pero le cuesta hablar en público y duda de sí misma. Le interesa la medicina nuclear y ha visto que hay pocas plazas en su provincia, aunque una nueva clínica va a abrir el año próximo.',
      preguntas: ['Completa el DAFO personal de Alba.', 'Propón una acción CAME para cada cuadrante.', 'Escribe un objetivo SMART para Alba.'],
      pistas: ['Fortaleza: trato con pacientes. Debilidad: hablar en público. Amenaza: pocas plazas. Oportunidad: la nueva clínica.', 'Corregir la debilidad, afrontar la amenaza, mantener la fortaleza y explotar la oportunidad.', 'Ejemplo: «Antes de fin de curso haré tres presentaciones orales en clase para ganar seguridad».']
    },
    autoeval: [
      { ce: 'CE a', p: 'El autoconocimiento profesional consiste en…', o: ['Conocer tus intereses, motivaciones, valores y habilidades', 'Memorizar el temario', 'Copiar el plan de un compañero'], ok: 0, si: 'Bien: es la base para orientarte.', no: 'Es conocer tus intereses, motivaciones, valores y habilidades.' },
      { ce: 'CE e', p: 'Una autoestima equilibrada en la búsqueda de empleo te ayuda a…', o: ['Rendirte ante el primer «no»', 'Afrontar los procesos de selección con confianza y aprender de los errores', 'Creer que no necesitas mejorar'], ok: 1, si: 'Correcto: confianza realista y capacidad de aprender.', no: 'La autoestima equilibrada da confianza para afrontar procesos y aprender de los fallos.' },
      { ce: 'CE f', p: 'En un DAFO personal, «pocas plazas en mi zona» es…', o: ['Una fortaleza', 'Una debilidad', 'Una amenaza'], ok: 2, si: 'Exacto: es un factor externo negativo.', no: 'Es un factor externo y negativo: una amenaza.' },
      { ce: 'CE j', p: '¿Qué objetivo es SMART?', o: ['«Quiero mejorar»', '«Antes de junio haré un curso de protección radiológica de 30 horas»', '«Algún día trabajaré en un hospital»'], ok: 1, si: 'Bien: es específico, medible, alcanzable, relevante y con fecha.', no: 'Un objetivo SMART es concreto, medible y tiene fecha.' },
      { ce: 'CE k', p: 'En el CAME, ante una debilidad hay que…', o: ['Corregirla', 'Explotarla', 'Ignorarla'], ok: 0, si: 'Correcto: las debilidades se corrigen.', no: 'CAME: Corregir debilidades, Afrontar amenazas, Mantener fortalezas y Explotar oportunidades.' }
    ],
    juego: {
      titulo: 'Tu hoja de ruta', rol: 'Tú mismo/a', indicador: 'Claridad de tu plan',
      intro: 'Construye tu plan profesional decisión a decisión.',
      pasos: [
        { quien: 'Espejo', texto: '¿Por dónde empiezas tu plan?', opciones: [
          { t: 'Analizo mis intereses, valores y lo que se me da bien', v: 2, fb: 'El autoconocimiento es la base de cualquier plan.' },
          { t: 'Elijo lo que hacen mis amigos', v: 0, fb: 'Tu camino debe partir de ti.' },
          { t: 'Elijo lo que más paga, sin pensar más', v: 1, fb: 'El salario importa, pero no es lo único.' }] },
        { quien: 'DAFO', texto: 'Te cuesta hablar en público.', opciones: [
          { t: 'Lo anoto como debilidad y busco cómo corregirla', v: 2, fb: 'Reconocerlo y actuar es la clave del CAME.' },
          { t: 'Lo oculto: nadie tiene por qué saberlo', v: 0, fb: 'Lo que no reconoces no lo puedes mejorar.' },
          { t: 'Lo anoto, pero no hago nada', v: 1, fb: 'Detectarlo está bien; ahora falta actuar.' }] },
        { quien: 'Objetivo', texto: 'Formula tu meta.', opciones: [
          { t: '«Quiero ser buen profesional»', v: 1, fb: 'Es una buena intención, pero no es medible ni tiene fecha.' },
          { t: '«Este trimestre haré un curso y dos prácticas de presentación oral»', v: 2, fb: 'Objetivo SMART: concreto, medible y con fecha.' },
          { t: '«Ya veré»', v: 0, fb: 'Sin meta no hay plan.' }] },
        { quien: 'Seguimiento', texto: 'Pasa un mes. ¿Qué haces con tu plan?', opciones: [
          { t: 'Reviso qué he cumplido y lo ajusto', v: 2, fb: 'Un plan vivo se revisa y mejora.' },
          { t: 'Lo olvido en una carpeta', v: 0, fb: 'Un plan que no se revisa no sirve.' },
          { t: 'Lo cambio entero cada semana', v: 1, fb: 'Ajustar sí, pero con constancia.' }] }
      ],
      finales: { alto: 'Tienes un plan claro, realista y en marcha.', medio: 'Tu plan va tomando forma; concreta más tus objetivos.', bajo: 'Vuelve al autoconocimiento y al DAFO para construir tu plan.' }
    }
  },
  9: {
    icono: 'book',
    lema: 'Tu empleabilidad crece cada vez que decides aprender.',
    situacion: 'Una empresa busca a alguien que use un nuevo software de imagen médica. Tú no lo conoces, pero tienes una semana. ¿Cómo lo aprendes por tu cuenta?',
    gancho: 'Diseñarás tu entorno personal de aprendizaje, cuidarás tu identidad digital y elaborarás tu plan de desarrollo individual.',
    ideas: [
      { t: 'Empleabilidad', x: 'Es tu capacidad de encontrar empleo, mantenerlo y adaptarte a los cambios del mercado laboral.' },
      { t: 'Entorno personal de aprendizaje', x: 'Las herramientas, fuentes, personas y actividades que usas para aprender por tu cuenta: tu PLE.' },
      { t: 'Identidad digital', x: 'Lo que publicas y lo que otros publican sobre ti forma tu huella digital. Las empresas la consultan.' },
      { t: 'Plan de desarrollo individual', x: 'Un objetivo, unas acciones y un calendario para mejorar tu empleabilidad, con revisión periódica.' }
    ],
    caso: {
      titulo: 'La huella de Hugo',
      historia: 'Hugo busca trabajo. Su perfil profesional está desactualizado, sus redes son públicas y tienen fotos poco profesionales, y no sigue ninguna fuente de su sector. Quiere aprender sobre inteligencia artificial aplicada a la imagen médica, pero no sabe por dónde empezar.',
      preguntas: ['¿Qué riesgos tiene la identidad digital de Hugo?', 'Diseña un PLE para Hugo: herramientas, fuentes y personas.', 'Escribe un plan de desarrollo con un objetivo, tres acciones y un plazo.'],
      pistas: ['Piensa en lo que vería una empresa al buscar su nombre.', 'Cursos en línea, revistas y sociedades científicas, redes profesionales, foros.', 'Recuerda los objetivos SMART y la revisión periódica.']
    },
    autoeval: [
      { ce: 'CE b', p: 'La empleabilidad es…', o: ['Tener un contrato indefinido', 'La capacidad de encontrar empleo, mantenerlo y adaptarse a los cambios', 'El número de cursos realizados'], ok: 1, si: 'Correcto: incluye la adaptación al entorno laboral.', no: 'Es la capacidad de acceder al empleo, mantenerlo y adaptarse a los cambios.' },
      { ce: 'CE c', p: 'Un entorno personal de aprendizaje (PLE) incluye…', o: ['Solo los libros de texto', 'Herramientas, fuentes, conexiones y actividades para aprender', 'Solo las redes sociales'], ok: 1, si: 'Bien: es tu ecosistema de aprendizaje.', no: 'Un PLE reúne herramientas, fuentes de información, personas y actividades.' },
      { ce: 'CE e', p: '¿Qué acción mejora tu identidad digital profesional?', o: ['Revisar la privacidad de tus redes y mantener actualizado un perfil profesional', 'Publicar todo sin filtro', 'No tener ninguna presencia en internet'], ok: 0, si: 'Exacto: cuida lo que muestras y destaca tu perfil profesional.', no: 'Cuida tu privacidad y mantén un perfil profesional actualizado.' },
      { ce: 'CE g', p: 'Un plan de desarrollo individual debe incluir…', o: ['Un objetivo, acciones y un calendario', 'Solo una lista de deseos', 'La opinión de tus amigos'], ok: 0, si: 'Correcto: objetivo, acciones, plazos y revisión.', no: 'Incluye un objetivo, las acciones para lograrlo y un calendario.' },
      { ce: 'CE a', p: 'El aprendizaje permanente significa…', o: ['Aprender solo mientras estudias', 'Seguir formándote a lo largo de toda la vida profesional', 'Repetir el mismo curso'], ok: 1, si: 'Bien: la formación no termina con el título.', no: 'Es seguir aprendiendo durante toda la vida profesional.' }
    ],
    juego: {
      titulo: 'Una semana para aprender', rol: 'Candidato/a', indicador: 'Aprendizaje autónomo',
      intro: 'Te piden manejar un software nuevo en una semana. Organiza tu aprendizaje.',
      pasos: [
        { quien: 'Día 1', texto: '¿Dónde buscas información?', opciones: [
          { t: 'Documentación oficial, tutoriales y foros profesionales', v: 2, fb: 'Fuentes fiables y variadas: buen PLE.' },
          { t: 'El primer vídeo que aparece', v: 1, fb: 'Puede ayudar, pero contrasta la fiabilidad.' },
          { t: 'No busco: improvisaré', v: 0, fb: 'Sin preparación no hay aprendizaje.' }] },
        { quien: 'Día 3', texto: 'Te atascas con una función.', opciones: [
          { t: 'Pregunto en una comunidad profesional o a un contacto', v: 2, fb: 'Las conexiones forman parte de tu PLE.' },
          { t: 'Lo dejo', v: 0, fb: 'La constancia es parte del aprendizaje autónomo.' },
          { t: 'Pruebo hasta que funcione, sin apuntar nada', v: 1, fb: 'Bien la iniciativa, pero registra lo aprendido.' }] },
        { quien: 'Día 5', texto: 'La empresa buscará tu nombre en internet.', opciones: [
          { t: 'Reviso mis redes y actualizo mi perfil profesional', v: 2, fb: 'Cuidas tu identidad digital.' },
          { t: 'No hago nada', v: 0, fb: 'Tu huella digital habla de ti.' },
          { t: 'Borro todas mis redes', v: 1, fb: 'Mejor cuidarlas que desaparecer.' }] },
        { quien: 'Día 7', texto: 'Has aprendido lo básico. ¿Y ahora?', opciones: [
          { t: 'Lo añado a mi plan de desarrollo con el siguiente objetivo', v: 2, fb: 'Aprendizaje continuo con plan.' },
          { t: 'Ya está, no necesito más', v: 0, fb: 'La tecnología cambia: sigue aprendiendo.' },
          { t: 'Lo comento con mi familia', v: 1, fb: 'Compartir está bien; planificar es mejor.' }] }
      ],
      finales: { alto: 'Aprendes por tu cuenta con método: eso es empleabilidad.', medio: 'Buen camino; organiza mejor tu entorno de aprendizaje.', bajo: 'Repasa qué es un PLE y cómo cuidar tu identidad digital.' }
    }
  }
};
