/* Tema interactivo · IPE II · UD 7 «El proyecto social y sostenible»
   RA 5, CE a, b, d, e, f, h, i (CE de la fase de formación en empresa). Contenidos de la programación didáctica de IPE II.
   El CE c (la tecnología y el cambio del modelo productivo) tiene su propio recurso en la misma unidad (pestaña Practica).
   Válido para 2.º Imagen para el Diagnóstico y Medicina Nuclear (IDI) y 2.º Administración y Finanzas (AFA).
   Textos, casos y actividades originales. Personas, proyectos y entidades ficticias.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
window.CDATOS = {
  id: 'proyecto-social',
  modulo: { k: 'ipe2', nombre: 'IPE II', largo: 'Itinerario personal para la empleabilidad II', color: '#B8401A', dark: '#8F3013', t: '#FBEAE2', t2: '#F5D5C7' },
  ud: { n: 7, t: 'El proyecto social y sostenible', tab: 'aprende' },
  titulo: 'Tema interactivo: un proyecto con impacto social y ambiental',
  tipo: 'Tema interactivo',
  icono: 'heart',
  lema: 'Cómo se diseña un proyecto emprendedor que resuelve un problema social o ambiental y además se sostiene: innovación social, liderazgo ético, pensamiento de diseño, modelo de negocio ecosocial alineado con los ODS, financiación responsable y agentes implicados.',
  perfiles: [
    { k: 'idi', t: 'Imagen para el Diagnóstico y Medicina Nuclear', corto: 'IDI' },
    { k: 'afa', t: 'Administración y Finanzas', corto: 'AFA' }
  ],
  ra: { n: 5, x: 'Desarrolla un proyecto emprendedor de innovación social y/o tecnológica aplicada en colaboración con el entorno.' },
  ce: [
    { l: 'a', x: 'Se han analizado los conceptos básicos del emprendimiento y la innovación social.' },
    { l: 'b', x: 'Se ha reflexionado sobre la necesidad del liderazgo ético y sostenible en las organizaciones.' },
    { l: 'd', x: 'Se han puesto en marcha las estrategias propias del pensamiento de diseño para detectar necesidades sociales y medioambientales.' },
    { l: 'e', x: 'Se han analizado los elementos del diseño de modelos de negocio ecosociales y/o de base tecnológica.' },
    { l: 'f', x: 'Se han alineado metas de desarrollo sostenible con el diseño de modelos de negocio ecosociales y/o de base tecnológica.' },
    { l: 'h', x: 'Se han investigado las opciones financieras socialmente responsables.' },
    { l: 'i', x: 'Se han definido los agentes implicados en el proyecto, así como su participación en el mismo.' }
  ],
  entrega: {
    t: 'Tu proyecto en PDF',
    x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Reúne el análisis del caso, tu reflexión sobre el liderazgo, el árbol de problemas, el lienzo ecosocial alineado con los ODS, el plan de financiación y el mapa de agentes de vuestro proyecto.'
  },
  privacidad: 'Si te basas en tu empresa de prácticas, describe situaciones generales: sin nombres, sin datos internos y sin datos de pacientes o clientes.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'social', t: 'Emprendimiento e innovación social', d: 'Qué los distingue, qué formas adoptan y un caso de cada ciclo.', ce: ['a'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'La <b>innovación social</b> es una solución nueva a un problema social o ambiental que funciona mejor que las existentes (más eficaz, más justa o más sostenible) y cuyo valor llega sobre todo a la sociedad. El <b>emprendimiento social</b> es crear una organización para aplicarla de forma estable.' },
        { t: 'claves', items: [
          { ic: 'target', b: 'La misión social va primero', p: 'El objetivo es resolver un problema; el beneficio es un medio.' },
          { ic: 'chart', b: 'Sostenibilidad económica', p: 'Vende productos o servicios: no depende solo de ayudas o donaciones.' },
          { ic: 'refresh', b: 'Reinversión', p: 'Destina la mayor parte del excedente a su misión.' },
          { ic: 'users', b: 'Participación', p: 'Implica a las personas afectadas y a su entorno en las decisiones.' },
          { ic: 'trend', b: 'Medición del impacto', p: 'Demuestra con indicadores qué cambia gracias a ella.' }
        ] },
        { t: 'tabla', cab: ['Forma', 'Rasgo principal'], filas: [
          ['Cooperativa', 'Las personas socias son propietarias y deciden con un voto por persona.'],
          ['Sociedad laboral', 'La mayoría del capital es de las personas que trabajan en ella.'],
          ['Empresa de inserción', 'Da empleo y formación a personas en riesgo de exclusión para que pasen al mercado laboral ordinario.'],
          ['Centro especial de empleo', 'Su plantilla es mayoritariamente de personas con discapacidad.'],
          ['Asociación o fundación con actividad económica', 'Sin ánimo de lucro; vende servicios para financiar su fin social.'],
          ['Empresa mercantil con propósito', 'Sociedad limitada o anónima que incluye el impacto social o ambiental en sus estatutos y lo mide.']
        ] },
        { t: 'nota', tipo: 'info', b: 'Economía social.', x: 'En España, la Ley 5/2011 de Economía Social reconoce a cooperativas, sociedades laborales, mutualidades, empresas de inserción, centros especiales de empleo, cofradías de pescadores, sociedades agrarias de transformación y asociaciones y fundaciones con actividad económica. Las une la primacía de las personas y del fin social sobre el capital.' },
        { t: 'ej', s: { idi: 'Caso: «Sin miedo a la prueba»', afa: 'Caso: «Cuentas Claras»', todos: 'Dos casos de emprendimiento social' }, abierto: true, x: {
          idi: '<p>Tres técnicos superiores en Imagen para el Diagnóstico observaron en sus prácticas que muchas personas con autismo o discapacidad intelectual necesitan sedación para una resonancia o no completan la prueba. Crean una cooperativa que elabora guías con pictogramas, vídeos de anticipación y sesiones de familiarización con una maqueta del equipo, y forma al personal de los servicios. Venden el servicio a hospitales y clínicas y reinvierten el excedente en materiales gratuitos para las familias. Miden cuántas pruebas se completan sin sedación.</p>',
          afa: '<p>Tres técnicas superiores en Administración y Finanzas detectaron que muchas asociaciones pequeñas no llevan bien sus cuentas y pierden subvenciones, y que hay personas sin acceso a servicios financieros básicos. Crean una empresa de inserción que ofrece contabilidad y gestión a bajo coste a asociaciones y talleres gratuitos de educación financiera. Contratan y forman a personas en riesgo de exclusión. Miden cuántas personas pasan después a un empleo ordinario.</p>',
          todos: '<p>Elige tu ciclo arriba para ver un caso de tu sector. En los dos, un equipo de titulados detecta un problema social en su campo profesional, crea una organización que vende un servicio para sostenerse y reinvierte el excedente en su misión.</p>' } },
        { t: 'act', id: 'distingue', h: '¿Es emprendimiento social?', ce: ['a'], modo: 'Individual · 15 min',
          campos: [
            { k: 'clas_soc', t: 'clas', cats: ['Emprendimiento social', 'Empresa convencional', 'Acción solidaria puntual'], items: [
              { x: 'Una cooperativa que fabrica muebles con madera recuperada y contrata a personas que salen de prisión.', ok: 0, fb: 'Misión social, actividad económica estable y reinversión.' },
              { x: 'Una clínica privada que dona una vez al año un equipo antiguo a una ONG.', ok: 2, fb: 'Es positivo, pero no es su misión.' },
              { x: 'Una asesoría que busca la máxima rentabilidad para sus socios.', ok: 1, fb: 'Legítimo, pero sin misión social.' },
              { x: 'Una empresa de inserción que limpia y recicla equipos informáticos para entidades sociales.', ok: 0, fb: 'Inserción laboral y economía circular.' },
              { x: 'Una recogida de alimentos organizada por la clase en Navidad.', ok: 2, fb: 'Solidaria, pero puntual.' }
            ] },
            { k: 'caso_an', t: 'area', l: 'Analiza el caso de tu ciclo: ¿qué problema resuelve, qué tiene de innovador, cómo se sostiene económicamente y cómo demuestra su impacto?', rows: 5, min: 60 }
          ] }
      ]
    },
    /* ---------------- PASO 2 ---------------- */
    {
      id: 'liderazgo', t: 'Liderazgo ético y sostenible', d: 'Qué es, por qué lo necesitan las organizaciones y cómo se nota en las decisiones difíciles.', ce: ['b'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Liderar es influir en un grupo para lograr un objetivo. Un liderazgo es <b>ético</b> cuando las decisiones se toman con honestidad, respeto y justicia, y <b>sostenible</b> cuando piensan en el largo plazo y en todas las personas afectadas: plantilla, clientes, comunidad y medio ambiente.' },
        { t: 'claves', items: [
          { ic: 'shield', b: 'Integridad y coherencia', p: 'Hace lo que dice y aplica las mismas normas a todos.' },
          { ic: 'search', b: 'Transparencia', p: 'Explica sus decisiones y reconoce sus errores.' },
          { ic: 'heart', b: 'Cuidado de las personas', p: 'Salud, igualdad, conciliación y desarrollo de su equipo.' },
          { ic: 'globe', b: 'Visión a largo plazo', p: 'No sacrifica el futuro por un resultado rápido.' },
          { ic: 'users', b: 'Escucha y participación', p: 'Cuenta con quienes se verán afectados.' },
          { ic: 'scale', b: 'Responsabilidad', p: 'Responde de las consecuencias, también de las que no son ilegales pero sí injustas.' }
        ] },
        { t: 'tabla', cab: ['Estilo de liderazgo', 'Cómo actúa', 'Riesgo o ventaja'], filas: [
          ['Autoritario', 'Decide solo y ordena.', 'Rápido en una emergencia; desmotiva si es lo habitual.'],
          ['Democrático', 'Consulta y decide con el equipo.', 'Compromiso; más lento.'],
          ['Laissez-faire', 'Deja hacer sin intervenir.', 'Útil con equipos muy expertos; si no, desorden.'],
          ['Transformacional', 'Inspira con una visión y desarrolla a las personas.', 'Gran motivación; necesita coherencia.'],
          ['De servicio', 'Se pone al servicio del equipo para que crezca.', 'Confianza y bienestar.']
        ] },
        { t: 'p', x: '<b>Por qué lo necesitan las organizaciones</b>: atrae y retiene talento, genera confianza en clientes y financiadores, previene escándalos y sanciones, y es la única forma de que una empresa con misión social no la traicione cuando lleguen las dificultades.' },
        { t: 'act', id: 'dilemas', h: 'Dilemas de liderazgo', ce: ['b'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test_dil', t: 'test', items: [
              { q: 'Un proveedor barato no garantiza condiciones laborales dignas. Un liderazgo ético…', ops: ['Elige el más barato', 'Busca un proveedor responsable aunque cueste algo más y lo explica', 'No pregunta', 'Lo oculta'], ok: 1, fb: 'Coherencia con los valores y transparencia.' },
              { q: 'Se detecta un error en un informe ya entregado a un cliente…', ops: ['Callar', 'Corregirlo, avisar y revisar el proceso para que no se repita', 'Culpar al becario', 'Esperar a que lo descubra'], ok: 1, fb: 'Responsabilidad y transparencia.' },
              { q: 'Para cumplir un plazo, la dirección propone que el equipo trabaje los fines de semana sin compensación…', ops: ['Es lo normal', 'Busca alternativas (repriorizar, refuerzo) y respeta los derechos y el descanso', 'Solo los más jóvenes', 'Ignorarlo'], ok: 1, fb: 'Cuidado de las personas y legalidad.' }
            ] },
            { k: 'lider_obs', t: 'area', l: 'Piensa en una persona que lidera un equipo que conoces (en tus prácticas, en un club, en un voluntariado), sin decir su nombre. ¿Qué rasgos de liderazgo ético y sostenible muestra y cuáles le faltan?', rows: 4, min: 50 },
            { k: 'lider_yo', t: 'area', l: 'Si lideraras vuestro proyecto social, ¿qué tres compromisos éticos asumirías y cómo se notarían en las decisiones?', rows: 4, min: 50 }
          ] }
      ]
    },
    /* ---------------- PASO 3 ---------------- */
    {
      id: 'necesidades', t: 'Detectar necesidades con pensamiento de diseño', d: 'Empatizar con un colectivo, analizar causas y formular el reto.', ce: ['d'], tiempo: '2 sesiones',
      bloques: [
        { t: 'p', x: 'En la UD 3 conociste las fases del pensamiento de diseño. Aplicadas a un problema social o ambiental, la diferencia es que <b>no diseñas para un cliente sino con una comunidad</b>: las personas afectadas participan desde el principio.' },
        { t: 'tabla', cab: ['Fase', 'Herramienta', 'Qué obtienes'], filas: [
          ['Empatizar', 'Observación, entrevistas a personas afectadas y a profesionales, datos públicos.', 'Cómo viven el problema, en sus palabras.'],
          ['Definir', 'Árbol de problemas: causas (raíces), problema (tronco) y efectos (ramas).', 'La causa sobre la que puedes actuar.'],
          ['Definir', 'Pregunta «¿Cómo podríamos…?».', 'El reto concreto: «¿Cómo podríamos reducir las sedaciones en resonancias de niños con autismo?».'],
          ['Idear', 'Lluvia de ideas, SCAMPER.', 'Muchas soluciones posibles.'],
          ['Prototipar y probar', 'Maqueta, guion, servicio piloto con pocas personas.', 'Pruebas de que la solución funciona antes de invertir.']
        ] },
        { t: 'nota', tipo: 'warn', b: 'Ética al investigar.', x: 'Pide permiso antes de entrevistar, explica para qué es, no grabes sin consentimiento y no recojas datos de salud ni datos que identifiquen a nadie.' },
        { t: 'act', id: 'arbol', h: 'Vuestro árbol de problemas', ce: ['d'], modo: 'En equipo · 40 min',
          x: { idi: '<p>Elegid una necesidad social o ambiental relacionada con la imagen para el diagnóstico (acceso a pruebas en zonas rurales, ansiedad ante las pruebas, residuos, consumo de energía de los equipos…) o usad la de vuestro proyecto.</p>', afa: '<p>Elegid una necesidad social o ambiental relacionada con la administración y las finanzas (exclusión financiera, brecha digital en trámites, endeudamiento, papel y residuos…) o usad la de vuestro proyecto.</p>', todos: '<p>Elegid una necesidad social o ambiental relacionada con vuestro sector o usad la de vuestro proyecto.</p>' },
          campos: [
            { k: 'colectivo', t: 'area', l: 'Colectivo afectado y cómo habéis empatizado con él (observación, entrevistas, datos)', rows: 3, min: 40 },
            { k: 'problema', t: 'texto', l: 'Problema central (tronco)' },
            { k: 'causas', t: 'filas', l: 'Causas y efectos', item: 'Elemento', min: 4, max: 8,
              cols: [
                { k: 'tipo', l: 'Tipo', t: 'sel', ops: ['Causa', 'Efecto'] },
                { k: 'x', l: 'Descripción', ph: 'Una frase' },
                { k: 'actuar', l: '¿Podemos actuar?', t: 'sel', ops: ['Sí', 'En parte', 'No'] }
              ] },
            { k: 'reto', t: 'texto', l: 'Nuestro reto: «¿Cómo podríamos…?»' },
            { k: 'prueba', t: 'area', l: '¿Cómo probaríais una primera solución con pocas personas y poco gasto?', rows: 3, min: 40 }
          ] }
      ]
    },
    /* ---------------- PASO 4 ---------------- */
    {
      id: 'modelo', t: 'Modelo de negocio ecosocial y ODS', d: 'Los elementos de un modelo que genera impacto y se sostiene, y cómo alinearlo con metas concretas de los ODS.', ce: ['e', 'f'], tiempo: '2 sesiones',
      bloques: [
        { t: 'p', x: 'Un <b>modelo de negocio ecosocial</b> explica cómo un proyecto crea valor social o ambiental y, a la vez, obtiene los ingresos para sostenerse. Parte del lienzo del modelo de negocio de la UD 4 y le añade tres piezas: el <b>impacto</b>, quién lo recibe y cómo se mide.' },
        { t: 'tabla', cab: ['Elemento', 'Pregunta', 'Lo que cambia respecto a una empresa convencional'], filas: [
          ['Problema y personas beneficiarias', '¿A quién ayudamos y con qué problema?', 'Quien se beneficia no siempre es quien paga.'],
          ['Clientes', '¿Quién paga?', 'Pueden ser administraciones, empresas o fundaciones.'],
          ['Propuesta de valor', '¿Qué ofrecemos a cada uno?', 'Hay una propuesta para quien paga y otra para quien se beneficia.'],
          ['Canales y relación', '¿Cómo llegamos?', 'A menudo, a través de entidades sociales y administraciones.'],
          ['Actividades y recursos clave', '¿Qué hacemos y con qué?', 'Incluye voluntariado, conocimiento de la comunidad y tecnología.'],
          ['Alianzas', '¿Con quién?', 'Tercer sector, administraciones, centros educativos, empresas.'],
          ['Ingresos', '¿De dónde viene el dinero?', 'Mixtos: ventas, contratos públicos, cuotas, subvenciones, donaciones.'],
          ['Costes', '¿Qué cuesta?', 'Incluye los de medir el impacto.'],
          ['Impacto e indicadores', '¿Qué cambia y cómo lo sabemos?', 'Es el corazón del modelo.'],
          ['Uso del excedente', '¿Qué hacemos con el beneficio?', 'Se reinvierte, total o mayoritariamente, en la misión.']
        ] },
        { t: 'p', x: 'Un modelo es <b>de base tecnológica</b> cuando una tecnología (una aplicación, una plataforma, el análisis de datos, la inteligencia artificial) es el núcleo de la solución. Gana alcance (llega a mucha gente con poco coste por persona), pero exige proteger los datos y no dejar fuera a quien no tiene acceso a la tecnología.' },
        { t: 'h', x: 'Alinear el modelo con metas de los ODS' },
        { t: 'p', x: 'Cada ODS se concreta en <b>metas</b> numeradas. Alinear un proyecto es elegir pocas metas relacionadas con su actividad y diseñar indicadores que muestren su contribución. Algunas metas útiles para vuestros proyectos (resumidas):' },
        { t: 'tabla', cab: ['Meta', 'En qué consiste (resumen)'], filas: [
          ['3.8', 'Cobertura sanitaria universal y acceso a servicios de salud de calidad.'],
          ['4.4', 'Más jóvenes y adultos con competencias técnicas y profesionales para el empleo.'],
          ['8.5', 'Empleo pleno y trabajo decente para todas las personas, incluidas jóvenes y personas con discapacidad.'],
          ['8.10', 'Acceso de todas las personas a servicios bancarios y financieros.'],
          ['10.2', 'Inclusión social, económica y política de todas las personas.'],
          ['12.5', 'Reducir la generación de residuos con prevención, reducción, reciclado y reutilización.'],
          ['13.3', 'Educación y sensibilización sobre el cambio climático.']
        ] },
        { t: 'act', id: 'lienzo', h: 'El lienzo ecosocial de vuestro proyecto', ce: ['e', 'f'], modo: 'En equipo · 50 min',
          x: '<p>Usad el proyecto emprendedor del módulo o el reto del paso anterior. Cada persona lo copia en su cuaderno.</p>',
          campos: [
            { k: 'l_benef', t: 'area', l: 'Problema y personas beneficiarias', rows: 2, min: 20 },
            { k: 'l_clientes', t: 'area', l: 'Clientes: quién paga', rows: 2, min: 15 },
            { k: 'l_valor', t: 'area', l: 'Propuesta de valor (para quien se beneficia y para quien paga)', rows: 3, min: 30 },
            { k: 'l_act', t: 'area', l: 'Actividades, recursos y alianzas clave', rows: 3, min: 30 },
            { k: 'l_ingr', t: 'area', l: 'Fuentes de ingresos y principales costes', rows: 3, min: 30 },
            { k: 'l_tec', t: 'sel', l: '¿Es de base tecnológica?', ops: ['Sí: la tecnología es el núcleo', 'En parte: la tecnología apoya', 'No'] },
            { k: 'l_exc', t: 'area', l: 'Qué haréis con el excedente', rows: 2, min: 15 },
            { k: 'metas', t: 'filas', l: 'Alineación con metas de los ODS', item: 'Meta', min: 2, max: 4,
              cols: [
                { k: 'meta', l: 'Meta', t: 'sel', ops: ['3.8', '4.4', '5.5', '7.2', '8.5', '8.10', '10.2', '11.6', '12.5', '13.3', 'Otra'] },
                { k: 'contrib', l: 'Cómo contribuye el proyecto', ph: 'Acción concreta' },
                { k: 'ind', l: 'Indicador de impacto', ph: 'Qué mediréis y cada cuánto' }
              ] }
          ] },
        { t: 'act', id: 'elementos', h: 'Comprueba los elementos', ce: ['e'], modo: 'Individual · 5 min',
          campos: [
            { k: 'test_mod', t: 'test', items: [
              { q: 'En un modelo ecosocial, la persona beneficiaria y el cliente…', ops: ['Siempre son la misma', 'Pueden ser distintas: quien paga puede ser una administración o una empresa', 'Nunca pagan', 'Son el mismo que el inversor'], ok: 1, fb: 'Por eso hay dos propuestas de valor.' },
              { q: 'El elemento que distingue más claramente un modelo ecosocial es…', ops: ['El logotipo', 'El impacto social o ambiental y sus indicadores', 'El local', 'El horario'], ok: 1, fb: 'Es su razón de ser.' }
            ] }
          ] }
      ]
    },
    /* ---------------- PASO 5 ---------------- */
    {
      id: 'financiacion', t: 'Financiación socialmente responsable', d: 'De dónde puede salir el dinero sin traicionar la misión del proyecto.', ce: ['h'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Un proyecto social necesita dinero para empezar y para crecer. La financiación <b>socialmente responsable</b> tiene en cuenta, además de la rentabilidad, el impacto social y ambiental de aquello que financia, y es coherente con los valores del proyecto.' },
        { t: 'tabla', cab: ['Opción', 'Cómo funciona', 'Para qué proyectos'], filas: [
          ['Banca ética y cooperativas de crédito', 'Prestan solo a proyectos con impacto positivo y publican a quién financian.', 'Proyectos con ingresos previsibles.'],
          ['Microcréditos', 'Préstamos pequeños, a menudo sin aval, con acompañamiento.', 'Personas con dificultades de acceso al crédito; inicios modestos.'],
          ['Micromecenazgo (crowdfunding)', 'Muchas personas aportan poco a través de una plataforma: a cambio de nada (donación), de una recompensa, de intereses (préstamo) o de una participación (inversión).', 'Proyectos que conectan con la ciudadanía.'],
          ['Inversión de impacto', 'Inversores que buscan un retorno económico y un impacto medible.', 'Proyectos con capacidad de crecer.'],
          ['Subvenciones y ayudas públicas', 'Ayudas al empleo, a la economía social, a la innovación o a la transición ecológica.', 'Casi todos; dependen de convocatorias.'],
          ['Capitalizar la prestación por desempleo', 'Cobrar de una vez la prestación pendiente para emprender, en los casos que permite la ley (por ejemplo, para incorporarse como socio a una cooperativa).', 'Personas en desempleo que emprenden.'],
          ['Premios, aceleradoras y fundaciones', 'Dinero, formación y contactos a través de concursos y programas.', 'Proyectos innovadores en fase inicial.']
        ] },
        { t: 'nota', tipo: 'warn', b: 'Antes de aceptar dinero, pregúntate:', x: '¿Es coherente con nuestra misión? ¿Cuánto cuesta (intereses, comisiones, devolución)? ¿Perdemos el control de las decisiones? ¿Qué pasa si no se cumple lo previsto?' },
        { t: 'act', id: 'fuentes-fin', h: '¿Qué opción encaja?', ce: ['h'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_fin', t: 'clas', cats: ['Banca ética', 'Microcrédito', 'Micromecenazgo', 'Inversión de impacto', 'Subvención'], items: [
              { x: 'Un barrio quiere reabrir un local como espacio cultural y muchos vecinos están dispuestos a aportar 20 € a cambio de entradas.', ok: 2, fb: 'Conecta con la comunidad: micromecenazgo de recompensa.' },
              { x: 'Una mujer sin avales necesita 6.000 € y acompañamiento para su taller.', ok: 1, fb: 'Préstamo pequeño con apoyo.' },
              { x: 'Una cooperativa consolidada necesita 80.000 € para una nave y quiere que su banco comparta sus valores.', ok: 0, fb: 'Préstamo de banca ética.' },
              { x: 'Una plataforma tecnológica de inserción laboral quiere crecer a otras comunidades y medir su impacto.', ok: 3, fb: 'Inversores de impacto.' },
              { x: 'Un proyecto contrata a personas en riesgo de exclusión y hay una convocatoria pública para ello.', ok: 4, fb: 'Ayuda pública al empleo.' }
            ] },
            { k: 'plan_fin', t: 'filas', l: 'Plan de financiación de vuestro proyecto', item: 'Fuente', min: 2, max: 5,
              cols: [
                { k: 'fuente', l: 'Fuente', t: 'sel', ops: ['Aportación propia', 'Banca ética o cooperativa de crédito', 'Microcrédito', 'Micromecenazgo', 'Inversión de impacto', 'Subvención o ayuda pública', 'Capitalización del desempleo', 'Premio o aceleradora'] },
                { k: 'para', l: 'Para qué', ph: 'Equipos, local, primeros sueldos…' },
                { k: 'coh', l: 'Por qué es coherente con la misión', ph: 'Una frase' }
              ] },
            { k: 'investiga', t: 'area', l: 'Investiga una entidad de banca ética, una plataforma de micromecenazgo o una convocatoria de ayudas a la economía social. ¿Qué ofrece, qué pide y si os encajaría? (Cita la fuente.)', rows: 4, min: 50 }
          ] }
      ]
    },
    /* ---------------- PASO 6 ---------------- */
    {
      id: 'agentes', t: 'Los agentes del proyecto', d: 'Quién está implicado, qué poder e interés tiene y cómo participará.', ce: ['i'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Los <b>agentes implicados</b> (grupos de interés) son las personas y organizaciones que afectan al proyecto o se ven afectadas por él. Un proyecto social no se hace para ellos, sino con ellos.' },
        { t: 'claves', items: [
          { ic: 'user', b: 'Promotores y equipo', p: 'Quienes crean y trabajan en el proyecto, también voluntariado.' },
          { ic: 'heart', b: 'Personas beneficiarias', p: 'Quienes viven el problema.' },
          { ic: 'brief', b: 'Clientes', p: 'Quienes pagan el servicio.' },
          { ic: 'chart', b: 'Financiadores', p: 'Bancos, inversores, mecenas, administraciones.' },
          { ic: 'shield', b: 'Administraciones públicas', p: 'Regulan, contratan, subvencionan.' },
          { ic: 'users', b: 'Entidades sociales', p: 'Asociaciones y fundaciones que conocen a los colectivos.' },
          { ic: 'link', b: 'Proveedores y aliados', p: 'Empresas, centros educativos, universidades, la empresa de tus prácticas.' },
          { ic: 'globe', b: 'Comunidad y medio ambiente', p: 'El entorno donde se actúa.' }
        ] },
        { t: 'h', x: 'Mapa de poder e interés' },
        { t: 'tabla', cab: ['', 'Interés bajo', 'Interés alto'], filas: [
          ['<b>Influencia alta</b>', '<b>Mantener satisfecho</b>: informar de lo que les afecta.', '<b>Implicar de cerca</b>: participan en decisiones clave.'],
          ['<b>Influencia baja</b>', '<b>Vigilar</b>: información general.', '<b>Mantener informado y consultar</b>: su opinión mejora el proyecto.']
        ] },
        { t: 'p', x: 'Niveles de participación, de menos a más: <b>informar</b>, <b>consultar</b>, <b>colaborar</b> (hacer juntos una parte) y <b>codecidir</b> (decidir juntos).' },
        { t: 'act', id: 'mapa', h: 'Mapa de agentes de vuestro proyecto', ce: ['i'], modo: 'En equipo · 30 min',
          campos: [
            { k: 'agentes', t: 'filas', l: 'Agentes implicados', item: 'Agente', min: 5, max: 10,
              cols: [
                { k: 'ag', l: 'Agente (tipo, sin nombres de personas)', ph: 'Ej.: asociación de familias, hospital comarcal…' },
                { k: 'inf', l: 'Influencia', t: 'sel', ops: ['Alta', 'Baja'] },
                { k: 'int', l: 'Interés', t: 'sel', ops: ['Alto', 'Bajo'] },
                { k: 'part', l: 'Participación', t: 'sel', ops: ['Informar', 'Consultar', 'Colaborar', 'Codecidir'] },
                { k: 'como', l: 'Cómo participará', ph: 'Reunión, encuesta, convenio…' }
              ] },
            { k: 'clave', t: 'area', l: '¿Cuál es el agente más importante para que el proyecto funcione y cómo lo implicaréis desde el principio?', rows: 3, min: 40 }
          ] }
      ]
    },
    /* ---------------- PASO 7 ---------------- */
    {
      id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas y tu autoevaluación.', ce: ['a', 'b', 'd', 'e', 'f', 'h', 'i'], tiempo: '20 min',
      bloques: [
        { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['a', 'b', 'd', 'e', 'f', 'h', 'i'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: 'Lo que define el emprendimiento social es…', ops: ['No tener ingresos', 'Que su misión principal es resolver un problema social o ambiental y se sostiene con su actividad', 'Vivir de donaciones', 'Ser una ONG'], ok: 1, fb: 'Misión primero, actividad económica estable.' },
              { q: 'Una empresa de inserción…', ops: ['Solo contrata a personas con discapacidad', 'Da empleo y formación a personas en riesgo de exclusión para que pasen al empleo ordinario', 'Es una empresa pública', 'No puede tener ingresos'], ok: 1, fb: 'La de personas con discapacidad es el centro especial de empleo.' },
              { q: 'Un liderazgo sostenible…', ops: ['Busca solo el resultado del trimestre', 'Tiene en cuenta el largo plazo y a todas las personas afectadas', 'No escucha', 'Delega toda responsabilidad'], ok: 1, fb: 'Visión a largo plazo y cuidado de las personas.' },
              { q: 'En un árbol de problemas, las raíces son…', ops: ['Los efectos', 'Las causas', 'Las soluciones', 'Los financiadores'], ok: 1, fb: 'El tronco es el problema y las ramas, los efectos.' },
              { q: 'La pregunta «¿Cómo podríamos…?» sirve para…', ops: ['Vender', 'Formular el reto de diseño', 'Pedir un préstamo', 'Cerrar el proyecto'], ok: 1, fb: 'Fase de definir.' },
              { q: 'En un modelo ecosocial, el excedente…', ops: ['Se reparte entero entre los socios', 'Se reinvierte, total o mayoritariamente, en la misión', 'Se dona al Estado', 'No existe'], ok: 1, fb: 'Garantiza que el proyecto crece en impacto.' },
              { q: 'Alinear un proyecto con los ODS significa…', ops: ['Poner los 17 iconos en la web', 'Elegir metas concretas y medir con indicadores la contribución', 'Pedir permiso a Naciones Unidas', 'Hacer una donación'], ok: 1, fb: 'Pocas metas, bien medidas.' },
              { q: 'El micromecenazgo de recompensa consiste en…', ops: ['Un préstamo bancario', 'Muchas personas aportan a cambio de un producto o experiencia', 'Una subvención', 'Comprar acciones en bolsa'], ok: 1, fb: 'También hay de donación, de préstamo y de inversión.' },
              { q: 'La banca ética…', ops: ['No cobra intereses', 'Presta a proyectos con impacto positivo y es transparente sobre lo que financia', 'Solo financia ONG', 'Es una subvención'], ok: 1, fb: 'Sí cobra intereses: es un préstamo.' },
              { q: 'Un agente con mucha influencia y mucho interés debe…', ops: ['Ser vigilado de lejos', 'Implicarse de cerca en las decisiones clave', 'Recibir solo información general', 'Ser ignorado'], ok: 1, fb: 'Cuadrante «implicar de cerca».' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['a', 'b', 'd', 'e', 'f', 'h', 'i'], modo: 'Individual · 5 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
              { c: 'Emprendimiento e innovación social (CE a)', d: ['Conozco los conceptos', 'Distingo formas', 'Analizo un caso con criterio', 'Además, propongo mejoras al caso'] },
              { c: 'Liderazgo ético (CE b)', d: ['Lo defino', 'Reconozco sus rasgos', 'Resuelvo dilemas con argumentos', 'Además, asumo compromisos concretos'] },
              { c: 'Pensamiento de diseño social (CE d)', d: ['Conozco las fases', 'Hago un árbol de problemas', 'Formulo un reto a partir de la empatía', 'Además, planteo cómo probar la solución'] },
              { c: 'Modelo ecosocial y ODS (CE e y f)', d: ['Nombro elementos', 'Completo el lienzo', 'Alineo metas con indicadores', 'Además, el modelo es coherente y sostenible'] },
              { c: 'Financiación y agentes (CE h e i)', d: ['Conozco opciones', 'Elijo opciones adecuadas', 'Hago un plan de financiación y un mapa de agentes', 'Además, justifico la coherencia y la participación'] }
            ] }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2011-5708', x: 'Ley 5/2011, de 29 de marzo, de Economía Social (BOE)', d: 'entidades de la economía social' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-21492', x: 'Ley 44/2007, de 13 de diciembre, de empresas de inserción (BOE)', d: 'empresas de inserción' },
    { u: 'https://www.un.org/sustainabledevelopment/es/', x: 'Naciones Unidas: Objetivos de Desarrollo Sostenible y sus metas', d: 'metas de los ODS' },
    { u: 'https://www.sepe.es/', x: 'Servicio Público de Empleo Estatal (SEPE)', d: 'capitalización de la prestación por desempleo' }
  ],
  docente: '<p>Tema interactivo para los CE a, b, d, e, f, h e i del RA 5 (UD 7), que son CE de la fase de formación en empresa. El CE c tiene su propio recurso en la misma unidad, «Tecnología y cambio del modelo productivo». Sirve para los dos ciclos: el alumnado elige su ciclo y cambian el caso y los retos.</p><p>Las actividades de los pasos 3 a 6 construyen, paso a paso, el proyecto emprendedor de innovación social del módulo; pueden hacerse durante la formación en empresa con el apoyo de la persona tutora. Los CE se completan con el proyecto real y el informe de la empresa.</p><p>Evidencias: CE a, paso 1; CE b, paso 2; CE d, paso 3; CE e y f, paso 4; CE h, paso 5; CE i, paso 6.</p>'
};
