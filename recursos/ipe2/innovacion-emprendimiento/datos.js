/* Tema interactivo · IPE II · UD 3 «El emprendimiento»
   RA 3, CE a, b, c, d, f. Contenidos de la programación didáctica de IPE II.
   El CE e (competencia digital para innovar) tiene su propio recurso en la misma unidad: «Reto de innovación digital» (pestaña Practica).
   Válido para 2.º Imagen para el Diagnóstico y Medicina Nuclear (IDI) y 2.º Administración y Finanzas (AFA).
   Textos, casos y actividades originales. Personas y empresas ficticias.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
window.CDATOS = {
  id: 'innovacion-emprendimiento',
  modulo: { k: 'ipe2', nombre: 'IPE II', largo: 'Itinerario personal para la empleabilidad II', color: '#B8401A', dark: '#8F3013', t: '#FBEAE2', t2: '#F5D5C7' },
  ud: { n: 3, t: 'El emprendimiento', tab: 'aprende' },
  titulo: 'Tema interactivo: innovar, emprender y hacerlo sostenible',
  tipo: 'Tema interactivo',
  icono: 'bulb',
  lema: 'Qué es innovar y por qué hace falta para una sociedad más sostenible, cómo piensa una persona emprendedora o intraemprendedora, qué metodologías reducen el riesgo de emprender y cómo una empresa convierte la sostenibilidad en estrategia.',
  perfiles: [
    { k: 'idi', t: 'Imagen para el Diagnóstico y Medicina Nuclear', corto: 'IDI' },
    { k: 'afa', t: 'Administración y Finanzas', corto: 'AFA' }
  ],
  ra: { n: 3, x: 'Pone en práctica las habilidades emprendedoras necesarias para el desarrollo de procesos de innovación e investigación aplicadas que promuevan la modernización del sector productivo hacia un modelo sostenible.' },
  ce: [
    { l: 'a', x: 'Se ha identificado el concepto de innovación y su relación con la construcción de una sociedad más sostenible que mejore en el bienestar de los individuos.' },
    { l: 'b', x: 'Se han analizado las distintas metodologías para emprender y su importancia para favorecer la innovación y como fuente de creación de empleo y bienestar social.' },
    { l: 'c', x: 'Se han aplicado las habilidades emprendedoras necesarias para promover el emprendimiento y el intraemprendimiento.' },
    { l: 'd', x: 'Se ha puesto en práctica el trabajo colaborativo como requisito para el desarrollo de procesos de innovación.' },
    { l: 'f', x: 'Se han incorporado los objetivos de las políticas e iniciativas relacionadas con la sostenibilidad y el medio ambiente a la estrategia empresarial enfocada al desarrollo de un modelo económico y social sostenible.' }
  ],
  entrega: {
    t: 'Tu tema en PDF',
    x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Reúne tu análisis de una innovación de tu sector, tu perfil emprendedor y tu propuesta de intraemprendimiento, el reto de innovación de tu equipo y el plan de sostenibilidad de una empresa.'
  },
  privacidad: 'Cuando hables de tu equipo, nombra a cada persona con una letra. Si describes tu empresa de prácticas, no incluyas datos internos ni de personas.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'innovar', t: 'Innovar para vivir mejor', d: 'Qué es la innovación, qué tipos hay y qué tiene que ver con la sostenibilidad y el bienestar.', ce: ['a'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: '<b>Innovar</b> es introducir algo nuevo o mejorado (un producto, un servicio, un proceso, una forma de organizarse o de llegar al cliente) que <b>se aplica y aporta valor</b>. Una idea brillante que se queda en un cajón es una invención, no una innovación.' },
        { t: 'tabla', cab: ['Según su objeto', 'Ejemplo en Imagen para el Diagnóstico', 'Ejemplo en Administración y Finanzas'], filas: [
          ['De producto o servicio', 'Un equipo de TC que obtiene la imagen con menos dosis.', 'Una aplicación que permite al cliente consultar sus facturas.'],
          ['De proceso', 'Citación automática que reduce las esperas.', 'Lectura automática de facturas para la contabilidad.'],
          ['De organización', 'Turnos y circuitos rediseñados para atender antes las urgencias.', 'Equipos por cliente en lugar de por departamento.'],
          ['De comercialización', 'Información clara y en varios idiomas para preparar la prueba.', 'Precio por suscripción mensual en una gestoría.']
        ] },
        { t: 'claves', items: [
          { ic: 'trend', b: 'Incremental', p: 'Mejora poco a poco lo que existe. Es la más frecuente.' },
          { ic: 'star', b: 'Radical', p: 'Crea algo muy distinto que cambia cómo se hacen las cosas.' },
          { ic: 'refresh', b: 'Disruptiva', p: 'Empieza sencilla y barata y acaba desplazando a lo establecido.' },
          { ic: 'users', b: 'Social', p: 'Resuelve un problema social o ambiental mejor que las soluciones actuales.' },
          { ic: 'link', b: 'Abierta', p: 'Se hace con otros: clientes, universidades, centros, otras empresas.' }
        ] },
        { t: 'h', x: 'Innovación, sostenibilidad y bienestar' },
        { t: 'p', x: 'Un modelo sostenible satisface las necesidades de hoy sin comprometer las de las generaciones futuras. La innovación es la herramienta para conseguirlo: permite producir con menos recursos y residuos, crear empleo de calidad y mejorar la salud y la vida de las personas. Se habla de <b>triple impacto</b>: económico, social y ambiental. Una innovación que gana dinero pero daña a las personas o al planeta no construye una sociedad mejor.' },
        { t: 'act', id: 'tipos', h: 'Clasifica las innovaciones', ce: ['a'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_obj', t: 'clas', cats: ['Producto o servicio', 'Proceso', 'Organización', 'Comercialización'], items: [
              { x: 'Un sistema que avisa por mensaje al paciente de su cita y le permite cambiarla.', ok: 1, fb: 'Cambia cómo se hace la tarea.' },
              { x: 'Una nueva prueba diagnóstica que antes no se ofrecía.', ok: 0, fb: 'Nuevo servicio.' },
              { x: 'Teletrabajo dos días a la semana con reuniones fijas los lunes.', ok: 2, fb: 'Nueva forma de organizarse.' },
              { x: 'Una gestoría que vende sus servicios en un plan mensual por internet.', ok: 3, fb: 'Nueva forma de llegar al cliente.' },
              { x: 'Conciliación bancaria automática en el programa contable.', ok: 1, fb: 'Mejora el proceso.' },
              { x: 'Un software que detecta errores en las facturas antes de enviarlas.', ok: 0, fb: 'Nuevo producto digital.' }
            ] },
            { k: 'clas_grado', t: 'clas', cats: ['Incremental', 'Radical', 'Social'], items: [
              { x: 'Mejorar el formulario de citación para que tenga menos campos.', ok: 0, fb: 'Mejora poco a poco.' },
              { x: 'Pasar de la placa radiográfica a la imagen digital.', ok: 1, fb: 'Cambió por completo la forma de trabajar.' },
              { x: 'Un servicio de asesoría gratuita para que personas mayores hagan trámites digitales.', ok: 2, fb: 'Resuelve un problema social.' },
              { x: 'Actualizar la plantilla de facturas.', ok: 0, fb: 'Mejora menor.' }
            ] },
            { k: 'mi_innov', t: 'area', l: { idi: 'Busca una innovación reciente en imagen para el diagnóstico o medicina nuclear. Explica qué es, de qué tipo es y cómo mejora la salud, el bienestar o la sostenibilidad.', afa: 'Busca una innovación reciente en administración, contabilidad o finanzas. Explica qué es, de qué tipo es y cómo mejora el bienestar o la sostenibilidad.', todos: 'Busca una innovación reciente en tu sector. Explica qué es, de qué tipo es y cómo mejora la salud, el bienestar o la sostenibilidad.' }, rows: 5, min: 60 }
          ] }
      ]
    },
    /* ---------------- PASO 2 ---------------- */
    {
      id: 'emprender', t: 'Emprender e intraemprender', d: 'Cómo piensa una persona emprendedora y cómo se aplican sus habilidades dentro y fuera de una empresa.', ce: ['c'], tiempo: '2 sesiones',
      bloques: [
        { t: 'p', x: 'Emprender es <b>detectar una oportunidad y movilizar recursos para aprovecharla</b>, asumiendo un riesgo. No es solo crear una empresa: también emprende quien propone y pone en marcha una mejora en su trabajo.' },
        { t: 'tabla', cab: ['Forma', 'Quién', 'Ejemplo'], filas: [
          ['Emprendimiento', 'Crea su propio proyecto o empresa.', 'Una técnica que abre un servicio de imagen veterinaria; un técnico que abre su asesoría.'],
          ['Intraemprendimiento', 'Innova dentro de la organización en la que trabaja.', 'Proponer y liderar un nuevo circuito de citación o de facturación.'],
          ['Emprendimiento social', 'Crea un proyecto cuyo fin principal es resolver un problema social o ambiental.', 'Una cooperativa que forma a personas desempleadas en tareas administrativas.']
        ] },
        { t: 'h', x: 'Las habilidades emprendedoras' },
        { t: 'p', x: 'El marco europeo de la competencia emprendedora (EntreComp) agrupa estas habilidades en tres áreas. Ninguna es innata: todas se entrenan.' },
        { t: 'claves', items: [
          { ic: 'search', b: 'Ideas y oportunidades', p: 'Detectar necesidades, creatividad, visión, valorar ideas, pensar de forma ética y sostenible.' },
          { ic: 'brief', b: 'Recursos', p: 'Confianza en ti, motivación y perseverancia, movilizar recursos y personas, conocimientos económicos y financieros.' },
          { ic: 'play', b: 'Pasar a la acción', p: 'Iniciativa, planificar, decidir con incertidumbre y riesgo, trabajar con otros, aprender de la experiencia.' }
        ] },
        { t: 'nota', tipo: 'info', b: 'Mitos.', x: '«Se nace emprendedor», «hace falta mucho dinero», «emprender es para jóvenes», «fracasar es el final». Falso: la mayoría de proyectos empiezan pequeños, con poca inversión, y se aprende de cada error.' },
        { t: 'p', x: '<b>Por qué importa</b>: las empresas nuevas crean empleo, llevan innovación a los mercados y, cuando son sociales o sostenibles, generan bienestar. Las empresas ya existentes buscan intraemprendedores porque son quienes las mantienen al día.' },
        { t: 'act', id: 'perfil', h: 'Tu perfil emprendedor', ce: ['c'], modo: 'Individual · 20 min',
          campos: [
            { k: 'clas_forma', t: 'clas', cats: ['Emprendimiento', 'Intraemprendimiento', 'Emprendimiento social'], items: [
              { x: 'Una técnica propone a su hospital una guía en vídeo para preparar a los pacientes y la coordina.', ok: 1, fb: 'Innova dentro de su organización.' },
              { x: 'Dos amigos crean una empresa de contabilidad para autónomos.', ok: 0, fb: 'Proyecto propio con ánimo de lucro.' },
              { x: 'Una asociación crea un banco de ayudas técnicas para pacientes sin recursos.', ok: 2, fb: 'Su fin principal es social.' },
              { x: 'Un administrativo diseña y aplica un nuevo control de cobros en su empresa.', ok: 1, fb: 'Intraemprende.' }
            ] },
            { k: 'hab', t: 'escala', l: '¿Cómo están tus habilidades emprendedoras?', niv: ['Me cuesta mucho', 'Me cuesta', 'Bien', 'Es mi punto fuerte'], items: ['Detectar necesidades y oportunidades', 'Creatividad', 'Iniciativa', 'Perseverancia', 'Tolerancia a la incertidumbre y al error', 'Planificación', 'Trabajar con otros y convencer', 'Pensar en el impacto ético y sostenible'] },
            { k: 'intra', t: 'area', l: { idi: 'Propuesta de intraemprendimiento: piensa en un problema que has visto (o puedes imaginar) en un servicio de imagen. Describe el problema, tu propuesta, a quién se la presentarías y qué habilidades emprendedoras necesitarías para ponerla en marcha.', afa: 'Propuesta de intraemprendimiento: piensa en un problema que has visto (o puedes imaginar) en un departamento administrativo. Describe el problema, tu propuesta, a quién se la presentarías y qué habilidades emprendedoras necesitarías para ponerla en marcha.', todos: 'Propuesta de intraemprendimiento: piensa en un problema que has visto en una empresa de tu sector. Describe el problema, tu propuesta, a quién se la presentarías y qué habilidades emprendedoras necesitarías.' }, rows: 6, min: 80 }
          ] }
      ]
    },
    /* ---------------- PASO 3 ---------------- */
    {
      id: 'metodologias', t: 'Metodologías para emprender', d: 'Pensamiento de diseño, Lean Startup y métodos ágiles: para qué sirve cada uno y por qué reducen el riesgo.', ce: ['b'], tiempo: '2 sesiones',
      bloques: [
        { t: 'p', x: 'Muchos proyectos fracasan porque crean algo que nadie necesita o gastan todo antes de comprobarlo. Las metodologías para emprender tienen una idea en común: <b>aprender del cliente cuanto antes y con poco gasto</b>.' },
        { t: 'h', x: 'Pensamiento de diseño (Design Thinking)' },
        { t: 'flujo', rutas: [ { b: 'Cinco fases', pasos: ['Empatizar', 'Definir', 'Idear', 'Prototipar', 'Probar'] } ] },
        { t: 'p', x: 'Se centra en las personas: primero entiendes su problema observando y preguntando, lo defines en una frase, generas muchas ideas, construyes un prototipo rápido y lo pruebas con ellas. Si falla, vuelves atrás.' },
        { t: 'h', x: 'Lean Startup' },
        { t: 'flujo', rutas: [ { b: 'Un ciclo que se repite', pasos: ['Hipótesis', 'Construir un producto mínimo viable', 'Medir', 'Aprender', 'Perseverar o pivotar'] } ] },
        { t: 'p', x: 'El <b>producto mínimo viable</b> (PMV) es la versión más sencilla que permite comprobar si a los clientes les interesa. <b>Pivotar</b> es cambiar una parte del proyecto (cliente, producto, precio) cuando los datos dicen que no funciona.' },
        { t: 'h', x: 'Métodos ágiles' },
        { t: 'p', x: 'Organizan el trabajo en <b>ciclos cortos</b> (de una a cuatro semanas) con un objetivo concreto, un tablero visible de tareas (por hacer, en curso, hecho) y reuniones breves de seguimiento. Al final de cada ciclo se revisa el resultado y se mejora. El más conocido es Scrum.' },
        { t: 'nota', tipo: 't', b: 'Y el lienzo del modelo de negocio.', x: 'En la UD 4 usarás el lienzo del modelo de negocio (Business Model Canvas o Lean Canvas) para ordenar en una hoja todo tu proyecto.' },
        { t: 'tabla', cab: ['Metodología', 'Pregunta clave', 'Aporta a la innovación', 'Aporta al empleo y al bienestar'], filas: [
          ['Pensamiento de diseño', '¿Qué necesita de verdad la persona?', 'Soluciones centradas en las personas.', 'Servicios más útiles y accesibles.'],
          ['Lean Startup', '¿Lo quieren los clientes? ¿Lo pagarán?', 'Aprender rápido y con poco dinero.', 'Menos proyectos fracasados, más empresas que sobreviven.'],
          ['Métodos ágiles', '¿Qué entregamos este ciclo?', 'Mejora continua y adaptación al cambio.', 'Equipos más autónomos y motivados.']
        ] },
        { t: 'act', id: 'fases', h: '¿A qué metodología pertenece?', ce: ['b'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_met', t: 'clas', cats: ['Pensamiento de diseño', 'Lean Startup', 'Métodos ágiles'], items: [
              { x: 'Pasar una mañana observando cómo esperan los pacientes en la sala.', ok: 0, fb: 'Empatizar.' },
              { x: 'Lanzar una página sencilla con el servicio para ver cuántas personas lo piden.', ok: 1, fb: 'Producto mínimo viable para medir el interés.' },
              { x: 'Organizar el trabajo en ciclos de dos semanas con un tablero de tareas.', ok: 2, fb: 'Sprints y tablero.' },
              { x: 'Cambiar de cliente objetivo porque los datos muestran que el primero no compra.', ok: 1, fb: 'Pivotar.' },
              { x: 'Hacer un prototipo en cartulina y probarlo con usuarios.', ok: 0, fb: 'Prototipar y probar.' },
              { x: 'Reunión diaria de quince minutos: qué hice, qué haré, qué me bloquea.', ok: 2, fb: 'Seguimiento ágil.' }
            ] },
            { k: 'test_met', t: 'test', items: [
              { q: 'Un producto mínimo viable es…', ops: ['La versión definitiva más barata', 'La versión más sencilla que permite comprobar si interesa a los clientes', 'Un producto defectuoso', 'Un folleto publicitario'], ok: 1, fb: 'Sirve para aprender, no para vender a gran escala.' },
              { q: '¿Por qué las metodologías ágiles favorecen la creación de empleo?', ops: ['Porque contratan más', 'Porque reducen el riesgo de fracaso y ayudan a que los proyectos sobrevivan y crezcan', 'Porque son obligatorias', 'No influyen'], ok: 1, fb: 'Un proyecto que sobrevive crea y mantiene empleo.' }
            ] },
            { k: 'aplica_met', t: 'area', l: 'Elige la metodología que usarías para la propuesta de intraemprendimiento del paso anterior. Describe los tres primeros pasos concretos que darías.', rows: 4, min: 50 }
          ] }
      ]
    },
    /* ---------------- PASO 4 ---------------- */
    {
      id: 'colaborar', t: 'Innovar en equipo', d: 'Por qué la innovación necesita colaboración y dos técnicas creativas para practicarla.', ce: ['d'], tiempo: '1 o 2 sesiones',
      bloques: [
        { t: 'p', x: 'Las grandes innovaciones casi nunca son obra de una sola persona. Un equipo diverso ve el problema desde más ángulos, genera más ideas y detecta antes los fallos. Colaborar exige reglas: un objetivo claro, turnos para hablar, <b>no juzgar las ideas mientras se generan</b> y decidir con un criterio acordado.' },
        { t: 'h', x: 'SCAMPER: siete preguntas para mejorar algo que ya existe' },
        { t: 'tabla', cab: ['Letra', 'Pregunta', 'Ejemplo'], filas: [
          ['S · Sustituir', '¿Qué puedo cambiar por otra cosa?', 'Papel por formulario digital.'],
          ['C · Combinar', '¿Qué puedo unir?', 'Cita y preparación en un solo mensaje.'],
          ['A · Adaptar', '¿Qué idea de otro sector puedo copiar?', 'El aviso de turno de las farmacias.'],
          ['M · Modificar', '¿Qué puedo ampliar, reducir o cambiar?', 'Reducir el formulario a cinco campos.'],
          ['P · Otros usos', '¿Para qué más sirve?', 'Usar los datos de espera para planificar turnos.'],
          ['E · Eliminar', '¿Qué sobra?', 'Quitar una firma duplicada.'],
          ['R · Reordenar', '¿Y si lo hago al revés o en otro orden?', 'Enviar las instrucciones antes de dar la cita.']
        ] },
        { t: 'h', x: 'Los seis sombreros para pensar' },
        { t: 'p', x: 'El equipo piensa a la vez con el mismo «sombrero»: <b>blanco</b>, datos; <b>rojo</b>, emociones; <b>negro</b>, riesgos; <b>amarillo</b>, ventajas; <b>verde</b>, ideas nuevas; <b>azul</b>, organizar y concluir. Evita discusiones en las que uno solo critica y otro solo defiende.' },
        { t: 'act', id: 'reto', h: 'Reto de innovación en equipo', ce: ['d'], modo: 'En equipo de 3 o 4 · 50 min',
          x: { idi: '<p><b>Reto:</b> en un servicio de imagen, los pacientes llegan sin la preparación adecuada (ayuno, retirar objetos metálicos…) y hay que repetir o retrasar pruebas. Aplicad SCAMPER para generar ideas y los seis sombreros para elegir una.</p>', afa: '<p><b>Reto:</b> en una empresa, los justificantes de gastos llegan tarde y desordenados y el cierre de mes se retrasa. Aplicad SCAMPER para generar ideas y los seis sombreros para elegir una.</p>', todos: '<p><b>Reto:</b> elegid un proceso de vuestro sector que funcione mal (esperas, papeles, retrasos). Aplicad SCAMPER para generar ideas y los seis sombreros para elegir una. Elige tu ciclo arriba para ver un reto preparado.</p>' },
          campos: [
            { k: 'ideas', t: 'filas', l: 'Ideas generadas con SCAMPER', item: 'Idea', min: 5, max: 10,
              cols: [
                { k: 'letra', l: 'Pregunta', t: 'sel', ops: ['Sustituir', 'Combinar', 'Adaptar', 'Modificar', 'Otros usos', 'Eliminar', 'Reordenar'] },
                { k: 'idea', l: 'Idea', ph: 'Una frase' },
                { k: 'quien', l: 'Propuesta por', t: 'sel', ops: ['A', 'B', 'C', 'D'] }
              ] },
            { k: 'elegida', t: 'area', l: 'Idea elegida. Resumid lo que dijo cada sombrero (datos, emociones, riesgos, ventajas, mejoras) y por qué la elegisteis.', rows: 5, min: 60 },
            { k: 'colab', t: 'area', l: 'Reflexión individual: ¿qué idea mejoró gracias a la aportación de otra persona? ¿Qué te costó del trabajo colaborativo y cómo lo resolvisteis?', rows: 4, min: 50 }
          ] }
      ]
    },
    /* ---------------- PASO 5 ---------------- */
    {
      id: 'sostenible', t: 'La sostenibilidad en la estrategia de la empresa', d: 'Políticas e iniciativas de sostenibilidad y cómo se convierten en decisiones empresariales.', ce: ['f'], tiempo: '2 sesiones',
      bloques: [
        { t: 'p', x: 'La sostenibilidad ya no es un añadido: forma parte de las leyes, de lo que piden los clientes y de las condiciones de los bancos e inversores. Una empresa la incorpora a su <b>estrategia</b> cuando orienta sus objetivos, decisiones e indicadores hacia un modelo económico y social sostenible.' },
        { t: 'tabla', cab: ['Política o iniciativa', 'Qué plantea'], filas: [
          ['Agenda 2030 de Naciones Unidas', '17 Objetivos de Desarrollo Sostenible (ODS) para 2030: salud, trabajo decente, consumo responsable, clima, igualdad…'],
          ['Pacto Verde Europeo', 'Estrategia de la Unión Europea para alcanzar la neutralidad climática en 2050.'],
          ['Ley 7/2022 de residuos y suelos contaminados para una economía circular', 'Reducir, reutilizar y reciclar; responsabilidad de quien pone productos en el mercado.'],
          ['Ley 3/2023 de Economía Circular de Andalucía', 'Impulsa la economía circular en Andalucía.'],
          ['Responsabilidad social corporativa', 'Compromiso voluntario de la empresa con su plantilla, la sociedad y el medio ambiente, más allá de la ley.'],
          ['Criterios ambientales, sociales y de buen gobierno', 'Lo que analizan bancos e inversores para financiar una empresa.']
        ] },
        { t: 'h', x: 'De la política a la estrategia en cinco pasos' },
        { t: 'lista', ord: true, items: ['<b>Diagnóstico</b>: qué impactos tiene la empresa (energía, residuos, personas, proveedores).', '<b>Prioridades</b>: qué ODS están más relacionados con su actividad.', '<b>Objetivos medibles</b>: «reducir un 20 % el consumo de papel en un año».', '<b>Acciones</b> concretas, con responsable y presupuesto.', '<b>Indicadores y comunicación honesta</b>: medir y contar resultados reales, también los que no se alcanzan.'] },
        { t: 'nota', tipo: 'warn', b: 'Cuidado con el lavado verde (greenwashing).', x: 'Es presentar como sostenible lo que no lo es: mensajes vagos («eco», «verde»), datos sin pruebas o destacar una acción pequeña para ocultar un gran impacto. Además de engañar, daña la reputación de la empresa.' },
        { t: 'act', id: 'ods', h: '¿Con qué ODS se relaciona?', ce: ['f'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_ods', t: 'clas', cats: ['ODS 3 · Salud y bienestar', 'ODS 7 · Energía asequible y no contaminante', 'ODS 8 · Trabajo decente', 'ODS 12 · Producción y consumo responsables', 'ODS 13 · Acción por el clima'], items: [
              { x: 'Optimizar los protocolos para reducir la dosis de radiación a los pacientes.', ok: 0, fb: 'Protege la salud.' },
              { x: 'Instalar placas solares en el centro.', ok: 1, fb: 'Energía renovable.' },
              { x: 'Contratos estables y plan de igualdad en la plantilla.', ok: 2, fb: 'Trabajo decente.' },
              { x: 'Factura electrónica y archivo digital: papel cero.', ok: 3, fb: 'Consumo responsable de recursos.' },
              { x: 'Calcular la huella de carbono de la empresa y fijar un plan para reducirla.', ok: 4, fb: 'Acción por el clima.' },
              { x: 'Segregar y gestionar correctamente los residuos sanitarios.', ok: 3, fb: 'Producción responsable.' }
            ] },
            { k: 'test_gw', t: 'test', items: [
              { q: '¿Cuál de estos mensajes es lavado verde?', ops: ['«Hemos reducido un 18 % el consumo eléctrico en 2026; informe disponible»', '«Somos 100 % eco» sin ningún dato', '«Nuestro objetivo es reducir un 20 % el papel; vamos por el 12 %»', '«Usamos proveedores de la provincia en el 60 % de las compras»'], ok: 1, fb: 'Mensaje vago y sin pruebas.' },
              { q: 'Incorporar los ODS a la estrategia significa…', ops: ['Poner su logotipo en la web', 'Fijar objetivos, acciones e indicadores relacionados con ellos', 'Hacer una donación anual', 'Esperar a que la ley lo exija'], ok: 1, fb: 'Deben orientar decisiones reales.' }
            ] }
          ] },
        { t: 'act', id: 'plan', h: 'Plan de sostenibilidad de una empresa', ce: ['f'], modo: 'Individual o en pareja · 30 min',
          x: { idi: '<p>Empresa: <b>Diagnóstico por Imagen Sierra</b>, una clínica privada con resonancia, TC y ecografía, 25 personas en plantilla.</p>', afa: '<p>Empresa: <b>Gestoría Olivar</b>, una asesoría contable, fiscal y laboral con 12 personas en plantilla y 400 clientes.</p>', todos: '<p>Elige una empresa ficticia de tu sector (elige tu ciclo arriba para ver una propuesta) y diseña su plan.</p>' },
          campos: [
            { k: 'diag_s', t: 'area', l: 'Diagnóstico: sus tres impactos principales (ambientales y sociales)', rows: 3, min: 40 },
            { k: 'plan_s', t: 'filas', l: 'Objetivos y acciones', item: 'Objetivo', min: 3, max: 5,
              cols: [
                { k: 'ods', l: 'ODS', t: 'sel', ops: ['3 Salud', '4 Educación', '5 Igualdad', '7 Energía', '8 Trabajo decente', '9 Innovación', '10 Desigualdades', '12 Consumo responsable', '13 Clima', '17 Alianzas'] },
                { k: 'obj', l: 'Objetivo medible', ph: 'Qué, cuánto y para cuándo' },
                { k: 'acc', l: 'Acción', ph: 'Qué se hará' },
                { k: 'ind', l: 'Indicador', ph: 'Cómo se medirá' }
              ] },
            { k: 'ventaja', t: 'area', l: '¿Qué ventaja competitiva le da este plan a la empresa (clientes, ahorro, financiación, talento)?', rows: 3, min: 40 }
          ] }
      ]
    },
    /* ---------------- PASO 6 ---------------- */
    {
      id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas y tu autoevaluación.', ce: ['a', 'b', 'c', 'd', 'f'], tiempo: '20 min',
      bloques: [
        { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['a', 'b', 'c', 'd', 'f'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: 'La diferencia entre invención e innovación es que la innovación…', ops: ['Es más cara', 'Se aplica y aporta valor', 'La hace una gran empresa', 'Siempre es tecnológica'], ok: 1, fb: 'Una idea sin aplicar es solo una invención.' },
              { q: 'Una innovación que mejora poco a poco lo que existe es…', ops: ['Radical', 'Incremental', 'Disruptiva', 'Social'], ok: 1, fb: 'Es la más frecuente.' },
              { q: 'El triple impacto mide…', ops: ['Ventas, costes y beneficios', 'El impacto económico, social y ambiental', 'Tres productos', 'Tres mercados'], ok: 1, fb: 'Base de un modelo sostenible.' },
              { q: 'Una persona que pone en marcha una mejora en la empresa en la que trabaja es…', ops: ['Emprendedora social', 'Intraemprendedora', 'Inversora', 'Autónoma'], ok: 1, fb: 'Intraemprendimiento.' },
              { q: 'Las habilidades emprendedoras…', ops: ['Son innatas', 'Se pueden entrenar', 'Solo sirven para crear empresas', 'Dependen del dinero'], ok: 1, fb: 'Sirven también para trabajar por cuenta ajena.' },
              { q: 'La primera fase del pensamiento de diseño es…', ops: ['Prototipar', 'Empatizar', 'Vender', 'Financiar'], ok: 1, fb: 'Entender a las personas.' },
              { q: 'Pivotar es…', ops: ['Cerrar la empresa', 'Cambiar una parte del proyecto cuando los datos muestran que no funciona', 'Copiar a la competencia', 'Pedir un préstamo'], ok: 1, fb: 'Concepto de Lean Startup.' },
              { q: 'En SCAMPER, la «E» significa…', ops: ['Empatizar', 'Eliminar', 'Evaluar', 'Emprender'], ok: 1, fb: '¿Qué sobra?' },
              { q: 'La Agenda 2030 contiene…', ops: ['17 Objetivos de Desarrollo Sostenible', 'Una ley española de residuos', 'Un impuesto ambiental', 'Las normas de la contabilidad'], ok: 0, fb: 'Aprobada por Naciones Unidas.' },
              { q: 'El lavado verde consiste en…', ops: ['Limpiar con productos ecológicos', 'Presentar como sostenible lo que no lo es', 'Reciclar el papel', 'Invertir en energía renovable'], ok: 1, fb: 'Engaña y daña la reputación.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['a', 'b', 'c', 'd', 'f'], modo: 'Individual · 5 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
              { c: 'Innovación y sostenibilidad (CE a)', d: ['Defino innovación', 'Distingo tipos', 'Analizo una innovación de mi sector y su impacto', 'Además, valoro su triple impacto con criterio'] },
              { c: 'Metodologías (CE b)', d: ['Las nombro', 'Explico sus fases', 'Elijo la adecuada y la aplico a un caso', 'Además, explico cómo crean empleo y bienestar'] },
              { c: 'Habilidades emprendedoras (CE c)', d: ['Las conozco', 'Me diagnostico', 'Propongo un intraemprendimiento realista', 'Además, identifico qué habilidades debo entrenar y cómo'] },
              { c: 'Trabajo colaborativo (CE d)', d: ['Participo poco', 'Aporto ideas', 'Aplico técnicas creativas en equipo', 'Además, integro las ideas de otros y ayudo a decidir'] },
              { c: 'Sostenibilidad en la estrategia (CE f)', d: ['Conozco los ODS', 'Relaciono acciones con ODS', 'Diseño objetivos, acciones e indicadores', 'Además, evito el lavado verde y justifico la ventaja competitiva'] }
            ] }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.un.org/sustainabledevelopment/es/', x: 'Naciones Unidas: Objetivos de Desarrollo Sostenible', d: 'Agenda 2030' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-5809', x: 'Ley 7/2022, de 8 de abril, de residuos y suelos contaminados para una economía circular (BOE)', d: 'economía circular' },
    { u: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2023-9957', x: 'Ley 3/2023, de 30 de marzo, de Economía Circular de Andalucía (BOE)', d: 'economía circular en Andalucía' },
    { u: 'https://commission.europa.eu/strategy-and-policy/priorities-2019-2024/european-green-deal_es', x: 'Comisión Europea: el Pacto Verde Europeo', d: 'política europea de sostenibilidad' },
    { u: 'https://joint-research-centre.ec.europa.eu/entrecomp-entrepreneurship-competence-framework_en', x: 'Comisión Europea: EntreComp, marco de la competencia emprendedora', d: 'habilidades emprendedoras' }
  ],
  docente: '<p>Tema interactivo para los CE a, b, c, d y f del RA 3 (UD 3). El CE e tiene su propio recurso, el «Reto de innovación digital» de la misma unidad, y este tema no lo repite. Sirve para los dos ciclos: el alumnado elige su ciclo y cambian algunos enunciados, el reto del paso 4 y la empresa del paso 5.</p><p>El CE d pide trabajo colaborativo real: el reto del paso 4 se hace en equipo y conviene observarlo en clase. El lienzo del modelo de negocio se deja para la UD 4, como en la programación.</p><p>Evidencias: CE a, paso 1; CE c, paso 2; CE b, paso 3; CE d, paso 4; CE f, paso 5.</p>'
};
