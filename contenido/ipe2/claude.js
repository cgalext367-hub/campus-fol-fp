/* IPE II · Contenidos nuevos «Creado por Claude» para cada unidad.
   Hechos a partir de la programación del módulo (RA y CE de cada unidad), válidos para cualquier ciclo.
   Las unidades 4, 5 y 6 no llevan juego «Decide» porque ya tienen los juegos de la profesora. */
CAMPUS.claude.ipe2 = {
  1: {
    icono: 'search',
    lema: 'Buscar empleo también es un trabajo: hazlo con estrategia.',
    situacion: 'Envías tu currículum a veinte ofertas y no te llama nadie. Una compañera, con menos experiencia, consigue tres entrevistas. ¿Qué está haciendo diferente?',
    gancho: 'Aprenderás a buscar empleo con estrategia, preparar tu candidatura, superar un proceso de selección y construir tu marca personal.',
    ideas: [
      { t: 'Fuentes y canales', x: 'Portales de empleo, servicios públicos de empleo, empresas de selección, redes profesionales, autocandidatura y contactos.' },
      { t: 'Empleo público', x: 'Oposiciones y bolsas de empleo: se accede por procedimientos públicos basados en la igualdad, el mérito y la capacidad.' },
      { t: 'Tu candidatura', x: 'Un currículum adaptado a cada oferta, una carta de presentación breve y, si encaja, un videocurrículum.' },
      { t: 'Marca personal', x: 'Es cómo te perciben profesionalmente: lo que sabes hacer, cómo lo comunicas y qué valor aportas.' }
    ],
    caso: {
      titulo: 'Veinte currículums',
      historia: 'Iván manda el mismo currículum a todas las ofertas, sin carta de presentación. Su perfil profesional en internet está vacío y en la última entrevista no supo explicar por qué quería ese puesto.',
      preguntas: ['¿Qué errores comete Iván en su búsqueda de empleo?', '¿Cómo adaptaría su currículum y su carta a una oferta concreta?', '¿Qué podría hacer para construir su marca personal?'],
      pistas: ['Piensa en la personalización de la candidatura y en los canales que usa.', 'Lee la oferta y destaca lo que piden: competencias, experiencia, formación.', 'Perfil profesional actualizado, contenidos de su sector, red de contactos.']
    },
    autoeval: [
      { ce: 'CE a', p: '¿Qué técnica de selección pone a varias personas candidatas a resolver una tarea en grupo?', o: ['La entrevista individual', 'La dinámica de grupo', 'El test psicotécnico'], ok: 1, si: 'Bien: la dinámica de grupo observa cómo te relacionas y trabajas en equipo.', no: 'En la dinámica de grupo se observa cómo interactúas, lideras o colaboras.' },
      { ce: 'CE b', p: 'Enviar tu candidatura a una empresa que no ha publicado ninguna oferta es…', o: ['Una autocandidatura', 'Una oposición', 'Un error siempre'], ok: 0, si: 'Correcto: la autocandidatura te adelanta a las vacantes.', no: 'Se llama autocandidatura y permite acceder al mercado oculto de trabajo.' },
      { ce: 'CE b', p: 'Un buen currículum…', o: ['Es igual para todas las ofertas', 'Se adapta a cada oferta destacando lo que pide', 'Tiene cuantas más páginas, mejor'], ok: 1, si: 'Bien: adaptar el currículum multiplica tus opciones.', no: 'El currículum se adapta a cada oferta y destaca lo relevante.' },
      { ce: 'CE c', p: 'En una entrevista, ante la pregunta «¿cuál es tu mayor defecto?», lo más adecuado es…', o: ['Decir que no tienes ninguno', 'Reconocer uno real y explicar cómo lo estás mejorando', 'Cambiar de tema'], ok: 1, si: 'Exacto: honestidad y actitud de mejora.', no: 'Lo mejor es reconocer un aspecto de mejora y explicar qué haces para superarlo.' },
      { ce: 'CE d', p: 'La marca personal es…', o: ['Tu logotipo', 'La imagen profesional que proyectas y el valor que aportas', 'Tu número de seguidores'], ok: 1, si: 'Correcto: lo que te hace reconocible como profesional.', no: 'Es la imagen profesional que transmites y el valor que aportas.' }
    ],
    juego: {
      titulo: 'Operación primer empleo', rol: 'Candidato/a', indicador: 'Posibilidades de contratación',
      intro: 'Has terminado el ciclo y quieres trabajar en tu sector. Cada decisión acerca o aleja tu primer contrato.',
      pasos: [
        { quien: 'Oferta', texto: 'Encuentras una oferta que encaja contigo.', opciones: [
          { t: 'Envío mi currículum de siempre', v: 1, fb: 'Puede servir, pero adaptarlo a la oferta multiplica tus opciones.' },
          { t: 'Adapto el currículum y escribo una carta breve para esa empresa', v: 2, fb: 'Así demuestras interés y encaje con el puesto.' },
          { t: 'No me presento: seguro que hay alguien mejor', v: 0, fb: 'Si no te presentas, la respuesta ya es no.' }] },
        { quien: 'Red profesional', texto: 'Un antiguo tutor de prácticas comparte una vacante.', opciones: [
          { t: 'Le escribo para agradecerle y pedir consejo', v: 2, fb: 'Los contactos son un canal de empleo muy eficaz.' },
          { t: 'Lo ignoro', v: 0, fb: 'Tu red profesional puede abrirte puertas.' },
          { t: 'Le doy «me gusta» y ya está', v: 1, fb: 'Está bien, pero un mensaje personal vale más.' }] },
        { quien: 'Entrevista', texto: '«Háblame de ti».', opciones: [
          { t: 'Cuento mi vida desde la infancia', v: 0, fb: 'Céntrate en lo profesional y relevante.' },
          { t: 'Resumo mi formación, mis prácticas y qué puedo aportar al puesto', v: 2, fb: 'Respuesta clara y orientada a la empresa.' },
          { t: 'Leo mi currículum', v: 1, fb: 'Ya lo tienen: aporta algo más.' }] },
        { quien: 'Después', texto: 'Pasan unos días sin noticias.', opciones: [
          { t: 'Envío un mensaje cordial de seguimiento', v: 2, fb: 'Muestra interés y profesionalidad.' },
          { t: 'Llamo cada día', v: 0, fb: 'Insistir demasiado da mala imagen.' },
          { t: 'Espero sin hacer nada más', v: 1, fb: 'Sigue buscando otras ofertas mientras esperas.' }] }
      ],
      finales: { alto: '¡Contrato a la vista! Buscas empleo con estrategia.', medio: 'Vas bien; personaliza más tus candidaturas.', bajo: 'Repasa los canales de búsqueda y cómo preparar una entrevista.' }
    }
  },
  2: {
    icono: 'users',
    lema: 'Lo que sabes te abre la puerta; cómo te relacionas te hace quedarte.',
    situacion: 'Tu equipo tiene que entregar un proyecto el viernes. Una persona no responde, otra quiere hacerlo todo y tú estás agobiado. ¿Cómo lo sacáis adelante?',
    gancho: 'Trabajarás el trabajo en equipo, la comunicación, la gestión del tiempo, las emociones y la resolución de conflictos.',
    ideas: [
      { t: 'Competencias personales y sociales', x: 'Comunicación, trabajo en equipo, gestión emocional y del tiempo: las empresas las valoran tanto como los conocimientos.' },
      { t: 'Equipos que funcionan', x: 'Objetivos comunes, roles claros, liderazgo compartido y responsabilidad de cada persona en su parte.' },
      { t: 'Gestión del tiempo', x: 'Prioriza lo importante, planifica con plazos realistas y prevé dificultades: la matriz urgente/importante ayuda.' },
      { t: 'Conflictos', x: 'Son normales. Se resuelven escuchando, buscando intereses comunes, negociando o con la ayuda de una mediación.' }
    ],
    caso: {
      titulo: 'El equipo del viernes',
      historia: 'Laura, Óscar, Nadia y Samuel preparan una presentación. Óscar decide todo sin consultar, Nadia no contesta a los mensajes y Laura se enfada en público. Queda un día y la mitad del trabajo está sin hacer.',
      preguntas: ['¿Qué problemas de equipo aparecen?', '¿Cómo podrían repartir roles y organizar el tiempo que queda?', 'Propón cómo resolver el conflicto entre Laura y Óscar.'],
      pistas: ['Liderazgo impuesto, falta de comunicación y gestión emocional.', 'Lista de tareas, responsables y horas; prioriza lo imprescindible.', 'Escucha activa, mensajes en primera persona («yo me siento…») y acuerdo concreto.']
    },
    autoeval: [
      { ce: 'CE a', p: '¿Por qué las empresas valoran las competencias personales y sociales?', o: ['Porque sustituyen a los conocimientos técnicos', 'Porque permiten trabajar bien con otras personas y adaptarse', 'No las valoran'], ok: 1, si: 'Correcto: complementan los conocimientos técnicos.', no: 'Son clave para colaborar, comunicarse y adaptarse en el trabajo.' },
      { ce: 'CE b', p: 'En un equipo eficaz…', o: ['Decide siempre la misma persona', 'Se acuerdan objetivos y cada persona asume su responsabilidad', 'Cada uno hace lo que quiere'], ok: 1, si: 'Bien: objetivos comunes y responsabilidad compartida.', no: 'Un equipo eficaz acuerda objetivos y cada persona responde de su parte.' },
      { ce: 'CE d', p: 'Una tarea importante pero no urgente conviene…', o: ['Planificarla', 'Ignorarla', 'Delegarla siempre'], ok: 0, si: 'Exacto: se planifica para que no se convierta en urgente.', no: 'Lo importante y no urgente se planifica.' },
      { ce: 'CE e', p: '¿Qué ejemplo muestra gestión emocional?', o: ['Gritar cuando algo sale mal', 'Respirar, identificar lo que sientes y responder con calma', 'Callarte siempre lo que piensas'], ok: 1, si: 'Bien: reconoces la emoción y eliges cómo responder.', no: 'Gestionar las emociones es reconocerlas y responder de forma adecuada.' },
      { ce: 'CE g', p: 'En una mediación…', o: ['Una tercera persona neutral ayuda a las partes a llegar a un acuerdo', 'Una persona impone la solución', 'Gana quien más grita'], ok: 0, si: 'Correcto: la persona mediadora facilita, no decide.', no: 'La mediación cuenta con una tercera persona neutral que ayuda a que las partes acuerden.' }
    ],
    juego: {
      titulo: 'Equipo en apuros', rol: 'Coordinador/a del equipo', indicador: 'Clima del equipo',
      intro: 'Coordinas un equipo con una entrega muy cerca. Tus decisiones marcan el clima y el resultado.',
      pasos: [
        { quien: 'Reunión', texto: 'Nadie sabe quién hace qué.', opciones: [
          { t: 'Hacemos una lista de tareas con responsable y plazo', v: 2, fb: 'Roles claros y plan: base del trabajo en equipo.' },
          { t: 'Lo hago todo yo para ir más rápido', v: 0, fb: 'Acabarás agotado y el equipo no aprende.' },
          { t: 'Que cada uno elija lo que quiera', v: 1, fb: 'Puede funcionar, pero hay que asegurar que todo queda cubierto.' }] },
        { quien: 'Nadia', texto: 'No responde a los mensajes del grupo.', opciones: [
          { t: 'La critico en el grupo', v: 0, fb: 'La crítica pública empeora el clima.' },
          { t: 'Le escribo en privado para saber qué pasa y acordar su parte', v: 2, fb: 'Comunicación empática y orientada a soluciones.' },
          { t: 'Hago su parte sin decir nada', v: 1, fb: 'Resuelves hoy, pero el problema seguirá.' }] },
        { quien: 'Discusión', texto: 'Laura y Óscar discuten con dureza.', opciones: [
          { t: 'Propongo una pausa y que cada uno explique lo que necesita', v: 2, fb: 'Escucha activa: así se negocia un acuerdo.' },
          { t: 'Me pongo de parte de mi amigo', v: 0, fb: 'Tomar partido rompe el equipo.' },
          { t: 'Cambio de tema', v: 1, fb: 'Evitar el conflicto no lo resuelve.' }] },
        { quien: 'Última hora', texto: 'Queda poco tiempo y faltan cosas.', opciones: [
          { t: 'Priorizamos lo imprescindible y lo entregamos bien hecho', v: 2, fb: 'Gestión del tiempo con cabeza.' },
          { t: 'Pedimos más plazo sin haber planificado', v: 0, fb: 'Planificar antes evita estas situaciones.' },
          { t: 'Entregamos todo aunque esté a medias', v: 1, fb: 'Mejor priorizar calidad en lo esencial.' }] }
      ],
      finales: { alto: 'Has liderado con escucha y organización: equipo unido y trabajo entregado.', medio: 'El equipo sale adelante, pero el clima se resiente.', bajo: 'Repasa comunicación, gestión del tiempo y resolución de conflictos.' }
    }
  },
  3: {
    icono: 'bulb',
    lema: 'Emprender es mirar un problema y ver una oportunidad.',
    situacion: 'En tu centro de prácticas se pierden horas cada día buscando material. Tienes una idea para solucionarlo. ¿Es emprender aunque no crees una empresa?',
    gancho: 'Descubrirás qué es innovar, cómo piensa una persona emprendedora y qué metodologías ayudan a convertir ideas en proyectos sostenibles.',
    ideas: [
      { t: 'Innovar', x: 'Es introducir algo nuevo o mejorado (producto, servicio o proceso) que aporta valor. Puede contribuir a una sociedad más sostenible.' },
      { t: 'Emprender e intraemprender', x: 'Puedes emprender creando tu proyecto o intraemprender: innovar dentro de la empresa donde trabajas.' },
      { t: 'Metodologías', x: 'Design Thinking, Lean Startup o métodos ágiles ayudan a probar ideas rápido, aprender del cliente y mejorar.' },
      { t: 'Sostenibilidad y ODS', x: 'Las empresas incorporan los Objetivos de Desarrollo Sostenible a su estrategia: es una fuente de innovación y de valor.' }
    ],
    caso: {
      titulo: 'La idea de Marta',
      historia: 'Marta, técnica en prácticas, observa que en su servicio se tiran muchos materiales que podrían reutilizarse. Propone a su responsable un sistema digital sencillo para controlar el material y reducir residuos.',
      preguntas: ['¿Es Marta emprendedora o intraemprendedora? Razónalo.', '¿Qué habilidades emprendedoras muestra?', '¿Con qué metodología podría probar su idea en poco tiempo?'],
      pistas: ['Innova dentro de una organización que no es suya.', 'Observación, iniciativa, creatividad, comunicación.', 'Piensa en hacer un prototipo pequeño, probarlo y mejorarlo (Lean Startup o Design Thinking).']
    },
    autoeval: [
      { ce: 'CE a', p: 'Innovar es…', o: ['Copiar lo que hace la competencia', 'Introducir algo nuevo o mejorado que aporta valor', 'Gastar mucho en publicidad'], ok: 1, si: 'Correcto: novedad que aporta valor.', no: 'Innovar es introducir algo nuevo o mejorado que aporta valor.' },
      { ce: 'CE b', p: '¿Qué metodología propone construir, medir y aprender con un producto mínimo?', o: ['Lean Startup', 'Contabilidad de costes', 'Análisis PESTEL'], ok: 0, si: 'Bien: ciclo construir-medir-aprender.', no: 'Es Lean Startup: construir, medir y aprender rápido.' },
      { ce: 'CE c', p: 'Una persona que innova dentro de la empresa en la que trabaja es…', o: ['Intraemprendedora', 'Autónoma', 'Inversora'], ok: 0, si: 'Exacto: intraemprendimiento.', no: 'Se llama intraemprendimiento: emprender dentro de una organización.' },
      { ce: 'CE d', p: '¿Por qué el trabajo colaborativo favorece la innovación?', o: ['Porque suma ideas y puntos de vista distintos', 'Porque reduce el trabajo a una sola persona', 'No la favorece'], ok: 0, si: 'Correcto: la diversidad de ideas genera mejores soluciones.', no: 'Colaborar suma perspectivas y mejora las ideas.' },
      { ce: 'CE f', p: 'Incorporar los ODS a la estrategia de una empresa significa…', o: ['Tenerlos en cuenta en sus decisiones y productos', 'Poner su logotipo en la web', 'Solo donar dinero'], ok: 0, si: 'Bien: deben guiar decisiones reales.', no: 'Significa que orientan las decisiones, productos y procesos de la empresa.' }
    ],
    juego: {
      titulo: 'De la idea al proyecto', rol: 'Persona emprendedora', indicador: 'Potencial innovador',
      intro: 'Tienes una idea para resolver un problema real. Decide cómo darle forma.',
      pasos: [
        { quien: 'Inicio', texto: '¿Cómo empiezas?', opciones: [
          { t: 'Observo el problema y hablo con quienes lo sufren', v: 2, fb: 'Empatizar con el usuario es el primer paso del Design Thinking.' },
          { t: 'Construyo la solución completa sin preguntar a nadie', v: 0, fb: 'Corres el riesgo de crear algo que nadie necesita.' },
          { t: 'Busco en internet si ya existe algo parecido', v: 1, fb: 'Útil, pero sin hablar con usuarios te falta lo esencial.' }] },
        { quien: 'Equipo', texto: 'Dos compañeros quieren ayudarte.', opciones: [
          { t: 'Los sumo y repartimos roles', v: 2, fb: 'Colaborar enriquece la innovación.' },
          { t: 'Prefiero hacerlo solo', v: 1, fb: 'Puedes, pero perderás ideas y apoyos.' },
          { t: 'Les pido que me hagan el trabajo', v: 0, fb: 'Un equipo no es delegar todo.' }] },
        { quien: 'Prototipo', texto: 'Tienes una primera versión sencilla.', opciones: [
          { t: 'La pruebo con usuarios y la mejoro con lo que aprendo', v: 2, fb: 'Construir, medir y aprender: Lean Startup.' },
          { t: 'Espero a que sea perfecta para enseñarla', v: 0, fb: 'Perfeccionar sin probar retrasa el aprendizaje.' },
          { t: 'Se la enseño solo a mi familia', v: 1, fb: 'Mejor pruébala con usuarios reales.' }] },
        { quien: 'Impacto', texto: '¿Cómo haces tu proyecto más sostenible?', opciones: [
          { t: 'Reduzco residuos y lo alineo con algún ODS', v: 2, fb: 'Sostenibilidad integrada en la estrategia.' },
          { t: 'No es mi problema', v: 0, fb: 'La sostenibilidad es fuente de valor e innovación.' },
          { t: 'Pongo un mensaje verde en la publicidad', v: 1, fb: 'Cuidado con el «lavado verde»: debe ser real.' }] }
      ],
      finales: { alto: 'Piensas como una persona emprendedora: problema, usuarios, prototipo e impacto.', medio: 'Tienes iniciativa; apóyate más en los usuarios y el equipo.', bajo: 'Repasa las metodologías para emprender y las habilidades emprendedoras.' }
    }
  },
  4: {
    icono: 'heart',
    lema: 'Enamórate del problema, no de tu idea.',
    situacion: 'Tienes una idea de app que te parece genial. Se la cuentas a diez personas y nadie la usaría. ¿Fracaso o información valiosa?',
    gancho: 'Aprenderás a partir del problema del cliente, a generar ideas, a definir tu propuesta de valor y a validarla con entrevistas.',
    ideas: [
      { t: 'Primero el problema', x: 'Una buena idea resuelve un problema real de personas concretas. Conócelas antes de proponer soluciones.' },
      { t: 'Mapa de empatía y propuesta de valor', x: 'Qué piensa, siente, ve y hace tu cliente, y cómo tu solución alivia sus frustraciones y le aporta beneficios.' },
      { t: 'Modelo de negocio', x: 'El Business Model Canvas y el Lean Canvas resumen en una hoja cómo creas, entregas y capturas valor.' },
      { t: 'Entrevistas de problema', x: 'Se pregunta por experiencias pasadas reales, no por opiniones sobre tu idea. Así validas si el problema existe.' }
    ],
    caso: {
      titulo: 'La app que nadie quería',
      historia: 'Rubén quiere lanzar una app para reservar citas en clínicas. Pregunta a sus amigos «¿a que usarías mi app?» y todos dicen que sí. Al lanzarla, casi nadie se la descarga.',
      preguntas: ['¿Qué error cometió Rubén al validar su idea?', 'Escribe tres preguntas de una buena entrevista de problema.', '¿Qué apartados del Lean Canvas debería revisar?'],
      pistas: ['Preguntó por su idea, y a personas que no querían decepcionarle.', 'Ejemplo: «Cuéntame la última vez que pediste una cita médica: ¿qué fue lo más difícil?».', 'Problema, segmento de clientes, propuesta de valor y canales.']
    },
    autoeval: [
      { ce: 'CE a', p: '¿Por dónde conviene empezar un proyecto emprendedor?', o: ['Por el logotipo', 'Por el problema de las personas destinatarias', 'Por buscar financiación'], ok: 1, si: 'Correcto: el problema es el punto de partida.', no: 'Se empieza por conocer el problema de las personas destinatarias.' },
      { ce: 'CE b', p: 'La técnica de generar muchas ideas sin juzgarlas al principio es…', o: ['Lluvia de ideas', 'Análisis de costes', 'Balance social'], ok: 0, si: 'Bien: primero cantidad, después se seleccionan.', no: 'Es la lluvia de ideas (brainstorming).' },
      { ce: 'CE c', p: 'El Business Model Canvas sirve para…', o: ['Describir en una hoja cómo la empresa crea, entrega y capta valor', 'Calcular la nómina', 'Hacer la declaración de impuestos'], ok: 0, si: 'Exacto: resume el modelo de negocio en nueve bloques.', no: 'Resume el modelo de negocio: clientes, propuesta de valor, canales, ingresos, costes…' },
      { ce: 'CE d', p: 'El balance social de una empresa recoge…', o: ['Solo sus beneficios económicos', 'Su impacto social, ético y medioambiental', 'Su número de seguidores'], ok: 1, si: 'Correcto: mide el impacto más allá del dinero.', no: 'El balance social informa del impacto social, ético y medioambiental.' },
      { ce: 'CE g', p: '¿Qué pregunta es propia de una entrevista de problema?', o: ['«¿Comprarías mi producto?»', '«Cuéntame la última vez que te pasó esto: ¿qué hiciste?»', '«¿Te gusta mi idea?»'], ok: 1, si: 'Bien: pregunta por hechos pasados reales.', no: 'Las entrevistas de problema preguntan por experiencias reales, no por opiniones sobre la idea.' }
    ]
  },
  5: {
    icono: 'chart',
    lema: 'Ninguna empresa vive aislada: mira a tu alrededor antes de decidir.',
    situacion: 'Quieres abrir un negocio en tu barrio. Hay una nueva ley, sube el precio de la luz y en la misma calle hay dos negocios parecidos. ¿Sigues adelante?',
    gancho: 'Analizarás el entorno general y específico de tu idea, la competencia, tu DAFO y modelos económicos más justos y sostenibles.',
    ideas: [
      { t: 'Entorno general: PESTEL', x: 'Factores Políticos, Económicos, Sociales, Tecnológicos, Ecológicos y Legales que afectan a todas las empresas.' },
      { t: 'Entorno específico: Porter', x: 'Clientes, proveedores, competidores actuales, nuevos competidores y productos sustitutivos: las cinco fuerzas.' },
      { t: 'DAFO y CAME', x: 'Cruza lo interno (debilidades y fortalezas) con lo externo (amenazas y oportunidades) y decide cómo actuar.' },
      { t: 'Economía circular y del bien común', x: 'Modelos que buscan aprovechar los recursos al máximo y medir el éxito por su aportación al bienestar común.' }
    ],
    caso: {
      titulo: 'Una cafetería saludable',
      historia: 'Noelia quiere abrir una cafetería con productos saludables cerca de un hospital. Ha subido el precio de la energía, cada vez más gente busca comer sano y en la zona ya hay una cadena de cafeterías. Quiere usar envases reutilizables.',
      preguntas: ['Clasifica cada dato en el PESTEL.', 'Analiza la competencia y los productos sustitutivos con las cinco fuerzas de Porter.', '¿Qué rasgos de economía circular tiene su idea?'],
      pistas: ['Energía: económico; comer sano: social; envases: ecológico.', 'La cadena es competencia directa; la comida que la gente trae de casa es un sustitutivo.', 'Reutilizar, reducir residuos, alargar la vida de los materiales.']
    },
    autoeval: [
      { ce: 'CE f', p: 'Una nueva ley que obliga a reducir los plásticos de un solo uso es un factor…', o: ['Legal o ecológico del entorno general', 'Interno de la empresa', 'Del entorno específico'], ok: 0, si: 'Correcto: afecta a todas las empresas (PESTEL).', no: 'Es un factor del entorno general: legal y ecológico.' },
      { ce: 'CE f', p: '¿Cuál de estas es una de las cinco fuerzas de Porter?', o: ['La amenaza de productos sustitutivos', 'La tasa de paro nacional', 'La moda'], ok: 0, si: 'Bien: los sustitutivos compiten indirectamente.', no: 'Las cinco fuerzas incluyen la amenaza de productos sustitutivos.' },
      { ce: 'CE f', p: 'En un DAFO, las oportunidades son…', o: ['Factores internos positivos', 'Factores externos positivos', 'Factores externos negativos'], ok: 1, si: 'Exacto: vienen de fuera y pueden aprovecharse.', no: 'Las oportunidades son factores externos positivos.' },
      { ce: 'CE e', p: 'La economía circular busca…', o: ['Producir, usar y tirar', 'Mantener los recursos en uso el mayor tiempo posible', 'Producir más rápido'], ok: 1, si: 'Correcto: reducir, reutilizar, reparar y reciclar.', no: 'Busca mantener los recursos en uso y reducir los residuos.' },
      { ce: 'CE e', p: 'La Economía del Bien Común mide el éxito de una empresa por…', o: ['Solo su beneficio', 'Su contribución al bien común: dignidad, justicia, sostenibilidad y democracia', 'Su tamaño'], ok: 1, si: 'Bien: va más allá del beneficio económico.', no: 'Valora la aportación de la empresa al bien común, no solo el beneficio.' }
    ]
  },
  6: {
    icono: 'megaphone',
    lema: 'Un buen producto que nadie conoce no se vende.',
    situacion: 'Tu proyecto ya tiene prototipo. Ahora tienes que conseguir que la gente lo conozca, lo pruebe y lo quiera. ¿Redes, carteles o boca a boca?',
    gancho: 'Aprenderás a segmentar, posicionarte, combinar producto, precio, promoción y distribución, y validar con prototipos.',
    ideas: [
      { t: 'Segmentar y posicionar', x: 'Elige a qué grupo de clientes te diriges y qué lugar quieres ocupar en su mente frente a la competencia.' },
      { t: 'Las 4 P', x: 'Producto, Precio, Promoción y distribución (Place): las decisiones del marketing operativo.' },
      { t: 'Marketing digital', x: 'Redes, web, contenidos y anuncios segmentados. Se mide todo: alcance, interacción y conversión.' },
      { t: 'Prototipo y producto mínimo viable', x: 'Una versión sencilla para comprobar que la solución encaja con el problema antes de invertir más.' }
    ],
    caso: {
      titulo: 'Lanzamiento con poco presupuesto',
      historia: 'Un equipo ha creado un servicio de recordatorio de citas para personas mayores. Tienen poco dinero para publicidad y no saben si anunciarse en redes sociales o en centros de salud.',
      preguntas: ['¿A qué segmento se dirigen y cómo lo describirías?', 'Propón una acción para cada una de las 4 P.', '¿Cómo validarían el servicio con un producto mínimo viable?'],
      pistas: ['Piensa también en quién decide la compra: ¿las personas mayores o sus familias?', 'Precio accesible, promoción en lugares que frecuentan, distribución sencilla.', 'Una versión básica probada con un grupo pequeño de usuarios.']
    },
    autoeval: [
      { ce: 'CE h', p: 'Un producto mínimo viable es…', o: ['La versión final y perfecta', 'Una versión sencilla para validar la solución con usuarios reales', 'Un producto gratuito para siempre'], ok: 1, si: 'Correcto: aprende con poco coste.', no: 'Es una versión mínima para comprobar el encaje problema-solución.' },
      { ce: 'CE h', p: 'El encaje problema-solución se consigue cuando…', o: ['La solución resuelve de verdad el problema del cliente', 'El producto es barato', 'Hay mucha publicidad'], ok: 0, si: 'Bien: tu solución alivia un problema real.', no: 'Hay encaje cuando la solución resuelve realmente el problema del cliente.' },
      { ce: 'CE i', p: '¿Cuál NO es una de las 4 P del marketing?', o: ['Precio', 'Promoción', 'Personal'], ok: 2, si: 'Exacto: son Producto, Precio, Promoción y distribución.', no: 'Las 4 P son Producto, Precio, Promoción y distribución (Place).' },
      { ce: 'CE i', p: 'Posicionar un producto es…', o: ['Colocarlo en la estantería', 'Conseguir que ocupe un lugar claro en la mente del cliente frente a la competencia', 'Bajar su precio'], ok: 1, si: 'Correcto: es la imagen que quieres que tenga el cliente.', no: 'Es el lugar que ocupa tu producto en la mente del cliente frente a la competencia.' },
      { ce: 'CE i', p: 'En atención al cliente, ante una queja conviene…', o: ['Escuchar, disculparse si procede y ofrecer una solución', 'Discutir para tener razón', 'Ignorarla'], ok: 0, si: 'Bien: una queja bien resuelta fideliza.', no: 'Escucha, empatiza y ofrece una solución: así fidelizas al cliente.' }
    ]
  },
  7: {
    icono: 'leaf',
    lema: 'Emprender también puede cambiar tu barrio y el planeta.',
    situacion: 'En tu barrio hay personas mayores que viven solas y un solar abandonado. ¿Puede un proyecto resolver las dos cosas y ser viable?',
    gancho: 'Explorarás el emprendimiento social, el liderazgo ético, el pensamiento de diseño y la financiación socialmente responsable.',
    ideas: [
      { t: 'Innovación social', x: 'Soluciones nuevas a problemas sociales o ambientales que crean valor para la comunidad, no solo beneficio económico.' },
      { t: 'Liderazgo ético', x: 'Dirigir con transparencia, respeto a las personas y responsabilidad con el entorno.' },
      { t: 'Pensamiento de diseño', x: 'Empatizar, definir, idear, prototipar y probar: así se detectan necesidades reales.' },
      { t: 'Financiación responsable', x: 'Banca ética, micromecenazgo (crowdfunding), ayudas públicas y entidades de economía social.' }
    ],
    caso: {
      titulo: 'Huerto de encuentro',
      historia: 'Un grupo de jóvenes quiere convertir un solar en un huerto urbano donde personas mayores y estudiantes cultiven juntos y vendan su producción en un mercado local. Necesitan permisos, voluntariado y algo de financiación.',
      preguntas: ['¿Qué necesidades sociales y ambientales atiende el proyecto?', '¿Qué agentes estarían implicados y qué papel tendría cada uno?', '¿Qué opciones de financiación socialmente responsable podrían usar?'],
      pistas: ['Soledad no deseada, espacio degradado, alimentación sostenible.', 'Ayuntamiento, asociaciones vecinales, centro educativo, personas usuarias.', 'Micromecenazgo, banca ética, subvenciones.']
    },
    autoeval: [
      { ce: 'CE a', p: 'El emprendimiento social se caracteriza por…', o: ['Buscar solo el máximo beneficio', 'Resolver problemas sociales o ambientales con un modelo sostenible', 'No tener ingresos'], ok: 1, si: 'Correcto: impacto social con viabilidad.', no: 'Busca resolver problemas sociales o ambientales de forma sostenible.' },
      { ce: 'CE b', p: 'Un liderazgo ético…', o: ['Oculta información al equipo', 'Actúa con transparencia y responsabilidad', 'Decide sin escuchar'], ok: 1, si: 'Bien: coherencia, transparencia y respeto.', no: 'El liderazgo ético es transparente y responsable con las personas y el entorno.' },
      { ce: 'CE d', p: '¿Cuál es la primera fase del pensamiento de diseño?', o: ['Prototipar', 'Empatizar', 'Vender'], ok: 1, si: 'Exacto: primero se comprende a las personas.', no: 'El pensamiento de diseño empieza por empatizar con las personas.' },
      { ce: 'CE h', p: '¿Qué es el micromecenazgo (crowdfunding)?', o: ['Un préstamo bancario tradicional', 'Financiación con pequeñas aportaciones de muchas personas', 'Un impuesto'], ok: 1, si: 'Correcto: muchas personas apoyan el proyecto.', no: 'Es financiación colectiva con pequeñas aportaciones de muchas personas.' },
      { ce: 'CE f', p: 'Alinear un modelo de negocio con los ODS significa…', o: ['Que su actividad contribuya a metas de desarrollo sostenible concretas', 'Usar el color verde', 'No tener beneficios'], ok: 0, si: 'Bien: contribuye a metas concretas.', no: 'Significa que la actividad contribuye de verdad a metas de los ODS.' }
    ],
    juego: {
      titulo: 'Proyecto con alma', rol: 'Equipo promotor', indicador: 'Impacto social',
      intro: 'Queréis lanzar un proyecto social en vuestro barrio. Decidid cómo hacerlo viable y justo.',
      pasos: [
        { quien: 'Barrio', texto: '¿Cómo detectáis la necesidad?', opciones: [
          { t: 'Hablamos con vecinos y asociaciones', v: 2, fb: 'Empatizar con la comunidad: pensamiento de diseño.' },
          { t: 'Lo decidimos nosotros', v: 0, fb: 'Sin escuchar, podéis equivocaros de necesidad.' },
          { t: 'Buscamos estadísticas en internet', v: 1, fb: 'Ayudan, pero no sustituyen a hablar con las personas.' }] },
        { quien: 'Modelo', texto: '¿Cómo obtendréis ingresos?', opciones: [
          { t: 'Venta de productos y talleres, reinvirtiendo en el proyecto', v: 2, fb: 'Modelo ecosocial: viable y con impacto.' },
          { t: 'No hace falta: es social', v: 0, fb: 'Sin ingresos el proyecto no dura.' },
          { t: 'Solo con donaciones', v: 1, fb: 'Pueden ayudar, pero conviene diversificar.' }] },
        { quien: 'Financiación', texto: 'Necesitáis dinero para empezar.', opciones: [
          { t: 'Micromecenazgo y banca ética', v: 2, fb: 'Financiación coherente con vuestros valores.' },
          { t: 'Un préstamo rápido con intereses muy altos', v: 0, fb: 'Pone en peligro el proyecto.' },
          { t: 'Pedir una ayuda pública y esperar', v: 1, fb: 'Buena opción, pero suele tardar: combinadla.' }] },
        { quien: 'Agentes', texto: '¿Con quién contáis?', opciones: [
          { t: 'Ayuntamiento, asociaciones, centro educativo y usuarios', v: 2, fb: 'Implicar a los agentes da fuerza al proyecto.' },
          { t: 'Solo con nuestro grupo', v: 1, fb: 'Podéis empezar así, pero sumar aliados multiplica el impacto.' },
          { t: 'Con nadie: es más rápido', v: 0, fb: 'Un proyecto social necesita a su comunidad.' }] }
      ],
      finales: { alto: 'Proyecto viable, ético y con impacto real en el barrio.', medio: 'Buena intención; reforzad el modelo y las alianzas.', bajo: 'Repasa la innovación social y la financiación responsable.' }
    }
  },
  8: {
    icono: 'coin',
    lema: 'Una buena idea tiene que salir a cuenta.',
    situacion: 'Tu proyecto gusta mucho, pero ¿cuántas ventas necesitas para no perder dinero? ¿Y cómo pagas los equipos del primer mes?',
    gancho: 'Aprenderás a calcular costes y umbral de rentabilidad, planificar la inversión y la financiación, y leer los estados financieros básicos.',
    ideas: [
      { t: 'Costes fijos y variables', x: 'Los fijos no dependen de lo que vendes (alquiler); los variables sí (materiales por unidad).' },
      { t: 'Umbral de rentabilidad', x: 'Las ventas mínimas para cubrir todos los costes. Por encima hay beneficio; por debajo, pérdidas.' },
      { t: 'Inversión y financiación', x: 'Qué necesitas para empezar (equipos, local, gastos iniciales) y de dónde sale el dinero: fondos propios o ajenos.' },
      { t: 'Estados financieros', x: 'El balance muestra lo que tienes y debes; la cuenta de resultados, si ganas o pierdes; el plan de tesorería, si tendrás liquidez cada mes.' }
    ],
    caso: {
      titulo: 'Las cuentas del taller',
      historia: 'Un equipo quiere abrir un pequeño taller de reparación de móviles. Calcula el alquiler, los sueldos y las piezas por reparación. Tiene ahorros para una parte de la inversión y piensa pedir un préstamo para el resto.',
      preguntas: ['Clasifica los costes en fijos y variables.', 'Explica con tus palabras qué es el umbral de rentabilidad y cómo se calcula.', '¿Por qué necesitan además un plan de tesorería?'],
      pistas: ['Alquiler y sueldos suelen ser fijos; piezas, variables.', 'Umbral = costes fijos ÷ (precio de venta − coste variable unitario).', 'Puedes tener beneficios a final de año y quedarte sin dinero un mes concreto.']
    },
    autoeval: [
      { ce: 'CE g', p: 'El alquiler del local es normalmente un coste…', o: ['Fijo', 'Variable', 'Financiero'], ok: 0, si: 'Correcto: no depende de lo que vendas.', no: 'El alquiler es un coste fijo: se paga vendas lo que vendas.' },
      { ce: 'CE g', p: 'El umbral de rentabilidad es…', o: ['El máximo que puedes vender', 'El número de ventas a partir del cual empiezas a tener beneficio', 'El precio de venta'], ok: 1, si: 'Bien: cubre todos los costes.', no: 'Es el nivel de ventas en el que ingresos y costes se igualan.' },
      { ce: 'CE g', p: 'Un préstamo bancario es financiación…', o: ['Propia', 'Ajena', 'Gratuita'], ok: 1, si: 'Exacto: es dinero de terceros que hay que devolver.', no: 'Es financiación ajena: hay que devolverla con intereses.' },
      { ce: 'CE g', p: '¿Qué documento muestra si la empresa ha tenido beneficios o pérdidas en un periodo?', o: ['El balance de situación', 'La cuenta de resultados', 'El contrato de alquiler'], ok: 1, si: 'Correcto: ingresos menos gastos.', no: 'La cuenta de resultados recoge ingresos y gastos del periodo.' },
      { ce: 'CE g', p: 'El plan de tesorería sirve para…', o: ['Prever si habrá dinero suficiente cada mes para pagar', 'Calcular los impuestos', 'Elegir la forma jurídica'], ok: 0, si: 'Bien: anticipa problemas de liquidez.', no: 'Prevé entradas y salidas de dinero para evitar quedarse sin liquidez.' }
    ],
    juego: {
      titulo: '¿Sale a cuenta?', rol: 'Responsable financiero/a', indicador: 'Viabilidad',
      intro: 'Tu proyecto necesita números que cuadren. Toma decisiones económicas con cabeza.',
      pasos: [
        { quien: 'Costes', texto: 'Hay que estimar los costes del primer año.', opciones: [
          { t: 'Los separo en fijos y variables con presupuestos reales', v: 2, fb: 'Base sólida para calcular el umbral.' },
          { t: 'Los calculo a ojo', v: 0, fb: 'Sin datos fiables las decisiones fallan.' },
          { t: 'Solo cuento el alquiler', v: 1, fb: 'Faltan costes importantes.' }] },
        { quien: 'Precio', texto: '¿Cómo fijas el precio?', opciones: [
          { t: 'Por debajo de mis costes para atraer clientes', v: 0, fb: 'Perderás dinero con cada venta.' },
          { t: 'Cubriendo costes y teniendo en cuenta a la competencia y al cliente', v: 2, fb: 'Precio rentable y competitivo.' },
          { t: 'El mismo que la competencia, sin mirar mis costes', v: 1, fb: 'Mira también si cubres tus costes.' }] },
        { quien: 'Inversión', texto: 'Te falta dinero para los equipos.', opciones: [
          { t: 'Combino ahorros y un préstamo cuyas cuotas pueda pagar', v: 2, fb: 'Financiación equilibrada y realista.' },
          { t: 'Pido todo prestado sin calcular las cuotas', v: 0, fb: 'Las cuotas pueden ahogar la tesorería.' },
          { t: 'Compro equipos de segunda mano y empiezo con lo mínimo', v: 1, fb: 'Prudente, pero revisa si cubren lo necesario.' }] },
        { quien: 'Tesorería', texto: 'En verano bajan las ventas.', opciones: [
          { t: 'Lo prevé mi plan de tesorería y tengo un colchón', v: 2, fb: 'Anticiparse evita quedarse sin liquidez.' },
          { t: 'Ya veré cuando llegue', v: 0, fb: 'Sin previsión puedes no poder pagar.' },
          { t: 'Retraso los pagos a proveedores', v: 1, fb: 'Solución de urgencia que daña tu reputación.' }] }
      ],
      finales: { alto: 'Números claros: tu proyecto es viable.', medio: 'Tu proyecto puede funcionar; afina costes y tesorería.', bajo: 'Repasa costes, umbral de rentabilidad y plan de tesorería.' }
    }
  },
  9: {
    icono: 'building',
    lema: 'Elegir bien la forma jurídica protege tu proyecto y tu patrimonio.',
    situacion: 'Vas a emprender con dos amigos. ¿Os hacéis autónomos, creáis una sociedad limitada o una cooperativa? ¿Y qué impuestos tendréis que pagar?',
    gancho: 'Compararás las formas jurídicas, conocerás los trámites para crear una empresa y los impuestos básicos.',
    ideas: [
      { t: 'Persona física o sociedad', x: 'Como autónomo respondes con tu patrimonio personal; en una sociedad de capital, la responsabilidad se limita al capital aportado.' },
      { t: 'Formas jurídicas', x: 'Empresario individual, sociedad limitada, sociedad anónima, cooperativa o sociedad laboral: cada una tiene requisitos y ventajas.' },
      { t: 'Trámites', x: 'Alta en Hacienda y en la Seguridad Social, escrituras y registro si es sociedad, licencias del ayuntamiento… muchos se hacen en un punto de atención al emprendedor.' },
      { t: 'Impuestos', x: 'El IVA grava las ventas; los beneficios tributan por el IRPF (personas físicas) o por el Impuesto sobre Sociedades.' }
    ],
    caso: {
      titulo: 'Tres socios, una decisión',
      historia: 'Elena, Jorge y Amal quieren abrir un estudio de diseño. No quieren arriesgar su patrimonio personal, tienen poco capital y quieren decidir todo por igual. Tampoco saben qué trámites hacer ni qué impuestos pagarán.',
      preguntas: ['¿Qué formas jurídicas encajan con sus necesidades? Compáralas.', 'Ordena los principales trámites para ponerse en marcha.', '¿Qué impuestos afectarán a su actividad?'],
      pistas: ['Responsabilidad limitada y toma de decisiones democrática: piensa en la sociedad limitada y la cooperativa.', 'Nombre, escritura, registro, alta en Hacienda y en la Seguridad Social, licencias.', 'IVA de sus ventas e Impuesto sobre Sociedades si son sociedad.']
    },
    autoeval: [
      { ce: 'CE g', p: 'Si te das de alta como empresario individual (autónomo), respondes de las deudas…', o: ['Solo con lo aportado al negocio', 'Con todo tu patrimonio personal', 'No respondes'], ok: 1, si: 'Correcto: la responsabilidad es ilimitada.', no: 'El empresario individual responde con todo su patrimonio.' },
      { ce: 'CE g', p: 'En una sociedad limitada, la responsabilidad de los socios…', o: ['Se limita al capital aportado', 'Es ilimitada', 'La asume el Estado'], ok: 0, si: 'Bien: de ahí su nombre.', no: 'En la sociedad limitada los socios responden solo con el capital aportado.' },
      { ce: 'CE g', p: 'Una forma jurídica basada en la gestión democrática de sus socios es…', o: ['La cooperativa', 'La sociedad anónima', 'El empresario individual'], ok: 0, si: 'Exacto: cada socio, un voto.', no: 'La cooperativa se basa en la participación democrática.' },
      { ce: 'CE g', p: '¿Qué impuesto grava el consumo y la empresa repercute en sus facturas?', o: ['El IVA', 'El IRPF', 'El Impuesto sobre Sociedades'], ok: 0, si: 'Correcto: el IVA se repercute al cliente.', no: 'El IVA grava el consumo y se repercute en las facturas.' },
      { ce: 'CE g', p: 'Los beneficios de una sociedad limitada tributan por…', o: ['El IRPF', 'El Impuesto sobre Sociedades', 'El IVA'], ok: 1, si: 'Bien: las sociedades tributan por este impuesto.', no: 'Las sociedades tributan por el Impuesto sobre Sociedades.' }
    ],
    juego: {
      titulo: 'Ponte en marcha', rol: 'Socio/a fundador/a', indicador: 'Solidez legal',
      intro: 'Vais a crear vuestra empresa. Decidid la forma jurídica y los pasos para empezar.',
      pasos: [
        { quien: 'Socios', texto: 'No queréis arriesgar vuestro patrimonio personal.', opciones: [
          { t: 'Elegimos una sociedad con responsabilidad limitada', v: 2, fb: 'Protegéis vuestro patrimonio.' },
          { t: 'Nos hacemos autónomos los tres', v: 0, fb: 'Responderíais con todo vuestro patrimonio.' },
          { t: 'Lo dejamos para más adelante', v: 1, fb: 'Conviene decidirlo antes de empezar a facturar.' }] },
        { quien: 'Decisiones', texto: 'Queréis decidir todo por igual.', opciones: [
          { t: 'Valoramos una cooperativa o lo dejamos claro en los estatutos', v: 2, fb: 'La forma y los estatutos reflejan cómo decidís.' },
          { t: 'Decide quien ponga más dinero', v: 1, fb: 'Es habitual en sociedades de capital, pero no es lo que queríais.' },
          { t: 'Ya nos pondremos de acuerdo', v: 0, fb: 'Dejar las reglas en el aire genera conflictos.' }] },
        { quien: 'Trámites', texto: '¿Por dónde empezáis?', opciones: [
          { t: 'Pedimos cita en un punto de atención al emprendedor', v: 2, fb: 'Allí os orientan y tramitan muchos pasos.' },
          { t: 'Abrimos el local sin papeles', v: 0, fb: 'Puede acarrear sanciones y cierres.' },
          { t: 'Preguntamos a un amigo', v: 1, fb: 'Mejor una fuente oficial.' }] },
        { quien: 'Facturas', texto: 'Emitís vuestra primera factura.', opciones: [
          { t: 'Incluimos el IVA y lo declaramos en su plazo', v: 2, fb: 'Cumplís con vuestras obligaciones fiscales.' },
          { t: 'Sin IVA, que es más barato para el cliente', v: 0, fb: 'Es obligatorio cuando corresponde.' },
          { t: 'Lo calculamos a final de año', v: 1, fb: 'El IVA se declara de forma periódica.' }] }
      ],
      finales: { alto: 'Empresa bien constituida y al día con Hacienda.', medio: 'Ya estáis en marcha; revisad algún trámite.', bajo: 'Repasa las formas jurídicas, los trámites y los impuestos.' }
    }
  }
};
