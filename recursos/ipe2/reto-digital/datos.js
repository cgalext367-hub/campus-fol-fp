/* Reto de innovación digital · IPE II · UD 3 «El emprendimiento»
   RA 3, CE e. Válido para 2.º Imagen para el Diagnóstico y Medicina Nuclear (IDI) y 2.º Administración y Finanzas (AFA).
   Reto por equipos: búsqueda avanzada y fuentes fiables, tablero colaborativo, IA responsable y protección de datos, prototipo digital. */
window.CDATOS = {
  id: 'reto-digital',
  modulo: { k: 'ipe2', nombre: 'IPE II', largo: 'Itinerario personal para la empleabilidad II', color: '#B8401A', dark: '#8F3013', t: '#FBEAE2', t2: '#F5D5C7' },
  ud: { n: 3, t: 'El emprendimiento', tab: 'practica' },
  titulo: 'Reto de innovación digital',
  tipo: 'Reto por equipos',
  icono: 'bulb',
  lema: 'Investigad en equipo una innovación real de vuestro sector con herramientas digitales: fuentes fiables, un tablero colaborativo, inteligencia artificial usada con cabeza y un prototipo que muestre cómo mejorar un proceso.',
  perfiles: [
    { k: 'idi', t: 'Imagen para el Diagnóstico y Medicina Nuclear', corto: 'IDI' },
    { k: 'afa', t: 'Administración y Finanzas', corto: 'AFA' }
  ],
  hilo: { t: 'Un reto para entrenar hard skills digitales y soft skills', x: 'En este reto vais a usar <b>hard skills digitales</b> —buscar con operadores, valorar fuentes, organizar un tablero, usar la IA con criterio, hacer un prototipo— y, a la vez, <b>soft skills</b>: trabajo en equipo, comunicación, creatividad, pensamiento crítico y resolución de problemas. Al final reflexionarás sobre las dos.' },
  ra: { n: 3, x: 'Pone en práctica las habilidades emprendedoras necesarias para el desarrollo de procesos de innovación e investigación aplicadas que promuevan la modernización del sector productivo hacia un modelo sostenible.' },
  ce: [
    { l: 'e', x: 'Se ha desarrollado la competencia digital necesaria para la mejora de los procesos de innovación e investigación aplicadas que promuevan la modernización del sector productivo.' }
  ],
  entrega: {
    t: 'Tablero, registro de fuentes y prototipo',
    x: 'Cada persona descarga «Mi cuaderno» en PDF: recoge la pregunta de investigación, el registro de fuentes, el plan del tablero, el registro de uso de IA y la ficha del prototipo. El equipo entrega además el enlace al tablero y el prototipo como indique la profesora.'
  },
  privacidad: 'No escribas aquí nombres ni datos de tus compañeros: basta con el nombre del equipo y vuestros roles.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'reto', t: 'El reto', d: 'Formad el equipo, elegid una innovación y formulad vuestra pregunta.', ce: ['e'], tiempo: '1 sesión',
      intro: 'Innovar no es solo inventar algo nuevo: también es mejorar cómo se hace algo que ya existe. Vuestro reto es investigar una innovación digital de vuestro sector y proponer cómo aplicarla para mejorar un proceso.',
      bloques: [
        { t: 'claves', items: [
          { ic: 'search', b: '1. Investigar', p: 'Buscar información fiable sobre la innovación y anotar cada fuente.' },
          { ic: 'board', b: '2. Organizar en equipo', p: 'Documentar lo que encontráis en un tablero colaborativo con tareas y responsables.' },
          { ic: 'cpu', b: '3. Usar la IA con cabeza', p: 'Apoyarse en la inteligencia artificial sin darle datos personales y comprobando todo lo que dice.' },
          { ic: 'puzzle', b: '4. Prototipar', p: 'Mostrar con un modelo digital sencillo cómo mejoraría un proceso real.' }
        ] },
        { t: 'h', x: 'Roles del equipo (tres o cuatro personas)' },
        { t: 'tabla', cab: ['Rol', 'Responsabilidad'], filas: [
          ['Coordinación', 'Reparte tareas en el tablero, controla los plazos y modera las decisiones.'],
          ['Investigación', 'Diseña las búsquedas y comprueba la fiabilidad de las fuentes.'],
          ['Documentación', 'Mantiene el registro de fuentes y el registro de uso de IA.'],
          ['Diseño', 'Lidera el prototipo y la presentación final.']
        ] },
        { t: 'p', x: 'Todas las personas investigan y aportan al tablero: el rol solo indica de qué se responsabiliza cada una.' },
        { t: 'lista', x: 'Ideas de innovaciones para investigar:', items: [
          { idi: 'Inteligencia artificial de apoyo a la lectura de imágenes médicas', afa: 'Facturación electrónica y sistemas de facturación verificables' },
          { idi: 'Telerradiología: informar imágenes a distancia', afa: 'Automatización de tareas repetitivas con robots de software' },
          { idi: 'Equipos y protocolos que reducen la dosis de radiación', afa: 'Digitalización de documentos y firma electrónica' },
          { idi: 'Realidad virtual o vídeos para preparar a los pacientes antes de una prueba', afa: 'Banca digital, pagos y cobros en tiempo real' },
          { idi: 'Citación y recordatorios digitales para reducir las ausencias', afa: 'Análisis de datos para la gestión y la toma de decisiones' },
          { idi: 'Impresión 3D a partir de imágenes médicas', afa: 'Asistentes con IA en la atención al cliente' }
        ] },
        { t: 'act', id: 'equipo', h: 'Nuestro equipo y nuestra pregunta', ce: ['e'], modo: 'En equipo · 25 min',
          campos: [
            { k: 'eq_nombre', t: 'texto', l: 'Nombre del equipo' },
            { k: 'eq_rol', t: 'sel', l: 'Mi rol', ops: ['Coordinación', 'Investigación', 'Documentación', 'Diseño'] },
            { k: 'innov', t: 'texto', l: 'Innovación que vamos a investigar' },
            { k: 'proceso', t: 'area', l: '¿Qué proceso del sector podría mejorar?', help: { idi: 'Ej.: la espera hasta tener el informe de una prueba, la preparación del paciente, la protección radiológica…', afa: 'Ej.: el registro de facturas, los cobros a clientes, el archivo de documentos…' }, rows: 3 },
            { k: 'pregunta', t: 'area', l: 'Nuestra pregunta de investigación', help: 'Una buena pregunta es concreta y se puede responder con información: «¿Cómo puede X mejorar Y en Z?».', rows: 2 }
          ] }
      ]
    },

    /* ---------------- PASO 2 ---------------- */
    {
      id: 'buscar', t: 'Busca como un investigador', d: 'Búsqueda avanzada, fuentes fiables y registro de fuentes.', ce: ['e'], tiempo: '1 o 2 sesiones',
      intro: 'Buscar bien ahorra tiempo y evita errores. Usa operadores de búsqueda, prioriza fuentes fiables y apunta siempre de dónde sale cada dato.',
      bloques: [
        { t: 'tabla', cab: ['Operador', 'Para qué sirve', 'Ejemplo'], filas: [
          ['"comillas"', 'Busca la frase exacta', { idi: '"telerradiología" "técnico superior"', afa: '"factura electrónica" "pymes"' }],
          ['site:', 'Busca solo en un sitio o tipo de dominio', { idi: 'dosis pacientes site:csn.es', afa: 'facturación site:agenciatributaria.gob.es' }],
          ['filetype:', 'Busca un tipo de archivo, como informes en PDF', { idi: 'inteligencia artificial radiología filetype:pdf', afa: 'digitalización pymes filetype:pdf' }],
          ['- (guion)', 'Excluye una palabra', { idi: 'resonancia magnética -veterinaria', afa: 'contabilidad automatizada -curso' }],
          ['OR', 'Una palabra u otra', { idi: 'radiología (IA OR "inteligencia artificial")', afa: 'facturación (electrónica OR digital)' }]
        ] },
        { t: 'p', x: 'Usa también las <b>herramientas del buscador</b> para filtrar por fecha: en innovación, lo de hace diez años puede estar superado.' },
        { t: 'claves', items: [
          { ic: 'user', b: '¿Quién lo dice?', p: 'Organismo oficial, universidad, revista científica, empresa, medio de comunicación, particular… ¿Tiene intereses comerciales?' },
          { ic: 'cal', b: '¿Cuándo?', p: '¿Tiene fecha? ¿Está actualizado?' },
          { ic: 'check', b: '¿Con qué pruebas?', p: '¿Cita datos y fuentes? ¿Puedes comprobarlo en otra fuente independiente?' },
          { ic: 'target', b: '¿Para qué?', p: '¿Informa, vende u opina? Una nota de prensa de una empresa no es un estudio independiente.' }
        ] },
        { t: 'act', id: 'operadores', h: 'Entrena tus búsquedas', ce: ['e'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test1', t: 'test', items: [
              { q: 'Quieres encontrar solo información de webs de la Administración española. ¿Qué añades a tu búsqueda?', ops: ['site:gob.es', 'filetype:gob', '"gobierno"', '-privado'], ok: 0, fb: 'site: limita los resultados a un dominio; muchas webs de la Administración General del Estado usan gob.es.' },
              { q: 'Buscas informes técnicos descargables. ¿Qué operador te ayuda?', ops: ['OR', 'filetype:pdf', 'site:pdf', '"informe"'], ok: 1, fb: 'filetype: filtra por tipo de archivo.' },
              { q: 'Una empresa publica en su web que su producto «revoluciona» el sector. ¿Cómo la tratas?', ops: ['Como prueba suficiente', 'Como una fuente con interés comercial: la contrasto con fuentes independientes', 'La descarto siempre', 'La cito como estudio científico'], ok: 1, fb: 'Puede aportar información útil sobre el producto, pero no es independiente.' }
            ] },
            { k: 'mis_busq', t: 'area', l: 'Escribe tres búsquedas con operadores para vuestra pregunta y di qué encontrasteis con cada una', min: 40, rows: 5 }
          ] },
        { t: 'act', id: 'registro', h: 'Registro de fuentes', ce: ['e'], modo: 'En equipo · 40 min',
          x: '<p>Anotad cada fuente que uséis. Necesitáis al menos cinco, y al menos dos deben ser de organismos oficiales, universidades o publicaciones especializadas.</p>',
          campos: [
            { k: 'fuentes', t: 'filas', l: 'Nuestras fuentes', item: 'Fuente', min: 5, max: 12, cols: [
              { k: 'titulo', l: 'Título y autoría' },
              { k: 'url', l: 'Enlace' },
              { k: 'tipo', l: 'Tipo', t: 'sel', ops: ['Organismo oficial', 'Universidad o centro de investigación', 'Revista o publicación especializada', 'Empresa', 'Medio de comunicación', 'Blog o red social', 'Respuesta de una IA (comprobada)'] },
              { k: 'fecha', l: 'Fecha', ph: 'Año o «sin fecha»' },
              { k: 'fia', l: 'Fiabilidad', t: 'sel', ops: ['Alta', 'Media', 'Baja'] },
              { k: 'aporta', l: 'Qué aporta a nuestra pregunta', t: 'area', ancho: true }
            ] }
          ] },
        { t: 'vista', v: 'resumenFuentes' }
      ]
    },

    /* ---------------- PASO 3 ---------------- */
    {
      id: 'tablero', t: 'El tablero colaborativo', d: 'Organizad la investigación en un tablero compartido con tareas y responsables.', ce: ['e'], tiempo: '1 sesión',
      intro: 'Un tablero colaborativo es el centro de operaciones del equipo: lo que hay que hacer, quién lo hace y lo que ya sabéis, a la vista de todos.',
      bloques: [
        { t: 'claves', items: [
          { ic: 'board', b: 'Tablero por columnas', p: 'Ideal para tareas: <b>Por hacer</b>, <b>En curso</b> y <b>Hecho</b>. Cada tarjeta tiene responsable y plazo. Herramientas como Trello o un muro de Padlet en formato columnas sirven para esto.' },
          { ic: 'layers', b: 'Muro por secciones', p: 'Ideal para el contenido: <b>Qué es</b>, <b>Cómo funciona</b>, <b>Ventajas</b>, <b>Riesgos</b>, <b>Casos reales</b> y <b>Fuentes</b>.' },
          { ic: 'list', b: 'Buenas prácticas', p: 'Una idea por tarjeta, la fuente en cada tarjeta, un responsable por tarea y una revisión del tablero al principio de cada sesión.' },
          { ic: 'shield', b: 'Privacidad', p: 'Tablero privado o con enlace solo para el equipo y la profesora. Nada de datos personales, fotos de personas ni imágenes de pacientes o documentos de clientes.' }
        ] },
        { t: 'nota', tipo: 'info', b: 'Antes de crear cuentas', x: 'Usa la herramienta que indique tu profesora y revisa sus condiciones de uso (edad mínima, privacidad). Si no quieres crear una cuenta, el equipo puede trabajar en un documento compartido de la cuenta educativa.' },
        { t: 'act', id: 'plan-tablero', h: 'Plan del tablero', ce: ['e'], modo: 'En equipo · 30 min',
          x: '<p>Planificad aquí las tarjetas y luego creadlas en vuestro tablero real. Mínimo seis tarjetas que cubran la investigación, el prototipo y la presentación.</p>',
          campos: [
            { k: 'herram', t: 'sel', l: 'Herramienta que usamos', ops: ['Trello', 'Padlet', 'Documento compartido', 'Otra'] },
            { k: 'tarjetas', t: 'filas', l: 'Tarjetas del tablero', item: 'Tarjeta', min: 6, max: 12, cols: [
              { k: 'col', l: 'Columna', t: 'sel', ops: ['Por hacer', 'En curso', 'Hecho'] },
              { k: 'tarea', l: 'Tarjeta (tarea o contenido)' },
              { k: 'rol', l: 'Responsable (rol)', t: 'sel', ops: ['Coordinación', 'Investigación', 'Documentación', 'Diseño', 'Todo el equipo'] },
              { k: 'fuente', l: 'Fuente asociada', opc: true }
            ] },
            { k: 'enlace_tablero', t: 'texto', l: 'Enlace al tablero del equipo', ph: 'https://…', opc: true }
          ] },
        { t: 'vista', v: 'kanban', doc: true },
        { t: 'act', id: 'colabora', h: 'Cómo colaboramos', ce: ['e'], modo: 'Individual · 10 min',
          campos: [
            { k: 'colab', t: 'area', l: '¿Qué ventajas ha tenido trabajar con el tablero? ¿Qué dificultades habéis tenido y cómo las habéis resuelto?', min: 40, rows: 4 }
          ] }
      ]
    },

    /* ---------------- PASO 4 ---------------- */
    {
      id: 'ia', t: 'IA responsable y protección de datos', d: 'Usar la inteligencia artificial como ayudante, no como oráculo, y sin exponer datos.', ce: ['e'], tiempo: '1 sesión',
      intro: 'La inteligencia artificial generativa puede ayudaros a investigar más rápido, pero se equivoca, inventa referencias y puede quedarse con lo que le escribís. Usarla con responsabilidad también es competencia digital.',
      bloques: [
        { t: 'claves', items: [
          { ic: 'bulb', b: 'Para qué sí', p: 'Generar ideas y palabras clave, explicar un concepto difícil, resumir un texto que ya habéis leído, revisar la redacción.' },
          { ic: 'check', b: 'Compruébalo todo', p: 'Cada dato, cifra o cita que dé la IA se comprueba en una fuente fiable antes de usarlo. Si no encuentras la fuente, no lo uses.' },
          { ic: 'shield', b: 'Nunca datos personales', p: { idi: 'No escribas en una IA nombres, informes, imágenes ni ningún dato de pacientes, aunque parezca anónimo. Los datos de salud son especialmente protegidos.', afa: 'No escribas en una IA datos de clientes, nóminas, cuentas bancarias ni documentos internos de la empresa.' } },
          { ic: 'doc', b: 'Transparencia', p: 'Indica en vuestro trabajo para qué habéis usado la IA. Lo que entregáis debe estar entendido y revisado por vosotros.' },
          { ic: 'scale', b: 'Sesgos', p: 'La IA aprende de datos que pueden tener sesgos. Pregúntate a quién podría perjudicar una respuesta o una decisión automática.' },
          { ic: 'globe', b: 'Una norma europea', p: { idi: 'El Reglamento europeo de inteligencia artificial clasifica los sistemas según su riesgo. Muchos sistemas de IA que forman parte de productos sanitarios se consideran de alto riesgo y tienen obligaciones estrictas.', afa: 'El Reglamento europeo de inteligencia artificial clasifica los sistemas según su riesgo. Entre otros, los que evalúan la solvencia de las personas para concederles un crédito se consideran de alto riesgo y tienen obligaciones estrictas.' } }
        ] },
        { t: 'act', id: 'situaciones', h: '¿Uso responsable o no?', ce: ['e'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas1', t: 'clas', cats: ['Uso responsable', 'Uso no responsable'], items: [
              { x: 'Pedir a la IA palabras clave para buscar y luego buscar en fuentes oficiales.', ok: 0, fb: 'La IA ayuda a empezar; la información se obtiene de fuentes fiables.' },
              { x: { idi: 'Pegar en un chat de IA el informe de un paciente con su nombre para que lo resuma.', afa: 'Subir a un chat de IA el listado de clientes con sus cuentas bancarias para que lo ordene.' }, ok: 1, fb: 'Son datos personales: no se pueden ceder a un servicio externo sin base legal ni garantías.' },
              { x: 'Copiar el texto de la IA en el tablero como si fuera vuestro.', ok: 1, fb: 'Hay que revisarlo, reelaborarlo y declarar el uso de la IA.' },
              { x: 'Indicar en la presentación qué partes se prepararon con ayuda de la IA.', ok: 0, fb: 'La transparencia es parte del uso responsable.' },
              { x: 'Usar una cifra que da la IA sin encontrar de dónde sale.', ok: 1, fb: 'Las IA pueden inventar datos y referencias: sin fuente, no se usa.' },
              { x: 'Probar una herramienta de IA con datos inventados.', ok: 0, fb: 'Así se prueba sin exponer datos reales.' }
            ] }
          ] },
        { t: 'act', id: 'registro-ia', h: 'Registro de uso de IA', ce: ['e'], modo: 'En equipo · 15 min',
          campos: [
            { k: 'usa_ia', t: 'radio', l: '¿Habéis usado inteligencia artificial en el reto?', ops: ['Sí', 'No'] },
            { k: 'usos_ia', t: 'filas', l: 'Si la habéis usado, anota cada uso', item: 'Uso', min: 1, max: 6, opc: true, cols: [
              { k: 'para', l: 'Para qué la usamos' },
              { k: 'prompt', l: 'Qué le pedimos (sin datos personales)', t: 'area', ancho: true },
              { k: 'comprobado', l: 'Qué comprobamos y en qué fuente', t: 'area', ancho: true },
              { k: 'cambio', l: 'Qué cambiamos de su respuesta', t: 'area', ancho: true }
            ] },
            { k: 'ia_ref', t: 'area', l: '¿Qué ha aportado la IA y qué limitaciones habéis encontrado? Si no la habéis usado, explica por qué.', min: 30, rows: 3 }
          ] },
        { t: 'links', b: 'Fuentes oficiales', items: [
          { u: 'https://digital-strategy.ec.europa.eu/es/policies/regulatory-framework-ai', x: 'Comisión Europea: marco regulador de la inteligencia artificial', d: 'Resumen oficial del Reglamento europeo de IA y sus niveles de riesgo.' },
          { u: 'https://aesia.digital.gob.es', x: 'Agencia Española de Supervisión de la Inteligencia Artificial (AESIA)' },
          { u: 'https://www.aepd.es/guias-y-herramientas/guias', x: 'Agencia Española de Protección de Datos: guías' },
          { u: 'https://www.incibe.es/empresas', x: 'INCIBE: ciberseguridad para empresas' }
        ] }
      ]
    },

    /* ---------------- PASO 5 ---------------- */
    {
      id: 'prototipo', t: 'Prototipo y presentación', d: 'Un modelo digital sencillo de vuestra mejora, probado y presentado.', ce: ['e'], tiempo: '1 o 2 sesiones',
      intro: 'Un prototipo es una versión rápida y barata de una idea para enseñarla y probarla. No tiene que funcionar de verdad: tiene que hacer que se entienda cómo mejoraría el proceso.',
      bloques: [
        { t: 'flujo', rutas: [ { b: 'Del problema al prototipo', pasos: ['Problema', 'Persona usuaria', 'Solución', 'Prototipo', 'Prueba', 'Mejora'] } ] },
        { t: 'claves', items: [
          { ic: 'puzzle', b: 'Pantallas de una aplicación', p: 'Dibujadas con una herramienta de diseño o de presentaciones: qué ve la persona usuaria en cada paso.' },
          { ic: 'route', b: 'Diagrama del nuevo proceso', p: 'El proceso actual y el proceso mejorado, uno al lado del otro, con lo que se ahorra.' },
          { ic: 'list', b: 'Formulario u hoja de cálculo', p: 'Un formulario real o una hoja de cálculo que automatiza una parte del trabajo.' },
          { ic: 'board', b: 'Presentación interactiva', p: 'Diapositivas enlazadas que simulan cómo se usaría la solución.' }
        ] },
        { t: 'ej', s: { idi: 'Ejemplo de prototipo (ficticio): recordatorio de preparación', afa: 'Ejemplo de prototipo (ficticio): portal de facturas para clientes' }, x: {
          idi: '<p><b>Problema:</b> hay pacientes que llegan sin la preparación adecuada y la prueba se retrasa o se repite.<br><b>Solución:</b> un recordatorio digital con un vídeo corto y una lista de comprobación 48 horas antes de la cita.<br><b>Prototipo:</b> tres pantallas hechas con una herramienta de presentaciones: el mensaje, el vídeo y la lista.<br><b>Prueba:</b> lo enseñan a cinco familiares y cambian el lenguaje técnico por palabras sencillas.</p>',
          afa: '<p><b>Problema:</b> los clientes llaman a menudo para pedir copias de sus facturas.<br><b>Solución:</b> un área de cliente donde consultar y descargar sus facturas y su estado de pago.<br><b>Prototipo:</b> tres pantallas hechas con una herramienta de presentaciones y una hoja de cálculo que simula el estado de pago.<br><b>Prueba:</b> lo enseñan a cinco personas y añaden un botón de ayuda porque algunas no encontraban la descarga.</p>' } },
        { t: 'act', id: 'ficha', h: 'Ficha del prototipo', ce: ['e'], modo: 'En equipo · 60 min',
          campos: [
            { k: 'p_problema', t: 'area', l: 'Problema que resolvemos', rows: 2 },
            { k: 'p_usuario', t: 'area', l: 'Persona usuaria (para quién es)', rows: 2 },
            { k: 'p_solucion', t: 'area', l: 'Nuestra solución', rows: 3 },
            { k: 'p_herram', t: 'texto', l: 'Herramienta digital con la que hemos hecho el prototipo' },
            { k: 'p_enlace', t: 'texto', l: 'Enlace o nombre del archivo del prototipo', ph: 'https://…', opc: true },
            { k: 'p_prueba', t: 'area', l: '¿A quién se lo habéis enseñado y qué habéis cambiado después?', rows: 3 },
            { k: 'p_moderniza', t: 'area', l: '¿Cómo contribuye vuestra propuesta a modernizar el sector y a hacerlo más sostenible?', help: 'Piensa en tiempo, errores, papel o energía, accesibilidad, calidad del servicio y empleo.', min: 60, rows: 4 }
          ] },
        { t: 'act', id: 'skills', h: 'Mis hard skills y soft skills en el reto', ce: ['e'], modo: 'Individual · 10 min',
          campos: [
            { k: 'sk_hard', t: 'area', l: '¿Qué hard skills digitales he aprendido o mejorado en este reto?', help: 'Buscar con operadores, valorar fuentes, organizar un tablero, usar la IA con criterio, hacer un prototipo…', min: 20, rows: 3 },
            { k: 'sk_soft', t: 'area', l: '¿Qué soft skills he puesto en juego con mi equipo? Cuéntalo con un ejemplo concreto', help: 'Trabajo en equipo, comunicación, creatividad, pensamiento crítico, resolución de problemas…', min: 30, rows: 3 }
          ] },
        { t: 'act', id: 'test', h: 'Comprueba lo que sabes', ce: ['e'], modo: 'Individual · 10 min',
          campos: [
            { k: 'test2', t: 'test', items: [
              { q: '¿Qué busca exactamente la consulta "facturación electrónica" (con comillas)?', ops: ['Páginas con alguna de las dos palabras', 'Páginas con esa frase exacta', 'Solo archivos PDF', 'Solo webs oficiales'], ok: 1, fb: 'Las comillas buscan la frase exacta.' },
              { q: 'Para valorar si una fuente es fiable, lo primero es comprobar…', ops: ['Si aparece la primera en el buscador', 'Quién la publica, cuándo y con qué pruebas', 'Si tiene muchas imágenes', 'Si está en inglés'], ok: 1, fb: 'Autoría, fecha, pruebas y propósito.' },
              { q: 'En un tablero colaborativo por columnas, cada tarjeta de tarea debería tener…', ops: ['Un responsable y, si es posible, la fuente o el plazo', 'Todo el texto de la investigación', 'Los datos personales del equipo', 'Una sola palabra'], ok: 0, fb: 'Una idea por tarjeta, con responsable y fuente.' },
              { q: 'La IA te da un dato muy útil, pero no encuentras de dónde sale. ¿Qué haces?', ops: ['Lo uso, la IA suele acertar', 'No lo uso hasta comprobarlo en una fuente fiable', 'Lo uso y cito a la IA como fuente', 'Lo cambio un poco para que no se note'], ok: 1, fb: 'Las IA pueden inventar datos y referencias.' },
              { q: 'Un prototipo sirve para…', ops: ['Vender el producto terminado', 'Enseñar y probar una idea de forma rápida y barata para mejorarla', 'Sustituir la investigación', 'Cumplir un requisito legal'], ok: 1, fb: 'Se prueba con personas usuarias y se mejora.' }
            ] }
          ] },
        { t: 'act', id: 'rubrica', h: 'Autoevaluación del equipo', ce: ['e'], modo: 'En equipo · 10 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del reto', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], cierre: 'Comentad en equipo qué haríais distinto en el próximo reto.', crit: [
              { c: 'Búsqueda y fuentes', d: ['Pocas fuentes y sin valorar', 'Cinco fuentes, pero con poca variedad o sin valorar', 'Cinco o más fuentes valoradas, dos de ellas oficiales o especializadas, y búsquedas con operadores', 'Además, contrastamos los datos clave en fuentes independientes'] },
              { c: 'Tablero colaborativo', d: ['Tablero incompleto o sin uso real', 'Tarjetas sin responsable o sin actualizar', 'Tablero organizado, con responsables y fuentes, y actualizado en cada sesión', 'Además, el tablero refleja cómo hemos tomado las decisiones'] },
              { c: 'IA y protección de datos', d: ['Usamos la IA sin comprobar o con datos personales', 'Usamos la IA, pero sin registro', 'Registro de uso, comprobaciones y ningún dato personal', 'Además, analizamos sus límites y sesgos'] },
              { c: 'Prototipo', d: ['No hay prototipo o no se entiende', 'Prototipo que se entiende, sin probar', 'Prototipo digital claro y probado con personas', 'Además, lo mejoramos a partir de la prueba'] },
              { c: 'Modernización del sector', d: ['No relacionamos la propuesta con el sector', 'Relación general, sin concretar', 'Explicamos qué proceso mejora y cómo', 'Además, valoramos su impacto en la sostenibilidad y el empleo'] }
            ] }
          ] }
      ]
    }
  ],

  vistas: {
    resumenFuentes: function (R, C) {
      var fs = (R.fuentes || []).filter(function (f) { return f && (f.titulo || '').trim(); });
      if (!fs.length) return '';
      var ofi = fs.filter(function (f) { return /Organismo|Universidad|Revista/.test(f.tipo || ''); }).length;
      var alta = fs.filter(function (f) { return f.fia === 'Alta'; }).length;
      var ok = fs.length >= 5 && ofi >= 2;
      return '<div class="note ' + (ok ? 'ok' : 'warn') + '"><b>' + fs.length + (fs.length === 1 ? ' fuente' : ' fuentes') + ' registradas</b><span>' + ofi + ' de organismos oficiales, universidades o publicaciones especializadas · ' + alta + ' con fiabilidad alta.' + (ok ? ' Cumplís el mínimo.' : ' Necesitáis al menos cinco, y dos oficiales o especializadas.') + '</span></div>';
    },
    kanban: function (R, C) {
      var cols = ['Por hacer', 'En curso', 'Hecho'];
      var ts = (R.tarjetas || []).filter(function (t) { return t && (t.tarea || '').trim(); });
      if (!ts.length) return '<div class="note t">Vuestro tablero aparecerá aquí cuando planifiquéis las tarjetas.</div>';
      return '<div class="card pad stack"><b style="font-family:var(--sora)">Plan del tablero' + (R.eq_nombre ? ' · ' + C.esc(R.eq_nombre) : '') + '</b><div class="grid" style="--min:200px">' + cols.map(function (c) {
        var its = ts.filter(function (t) { return t.col === c; });
        return '<div class="mapa" style="grid-template-columns:1fr"><div class="centro" style="padding:8px"><b style="font-size:1rem">' + c + ' (' + its.length + ')</b></div>' +
          its.map(function (t) { return '<div class="zona"><b style="font-family:inherit;color:var(--ink0)">' + C.esc(t.tarea) + '</b><span class="small muted">' + C.esc(t.rol || 'Sin responsable') + (t.fuente ? ' · Fuente: ' + C.esc(t.fuente) : '') + '</span></div>'; }).join('') + '</div>';
      }).join('') + '</div></div>';
    }
  },

  fuentes: [
    { u: 'https://digital-strategy.ec.europa.eu/es/policies/regulatory-framework-ai', x: 'Comisión Europea: marco regulador de la inteligencia artificial' },
    { u: 'https://aesia.digital.gob.es', x: 'Agencia Española de Supervisión de la Inteligencia Artificial' },
    { u: 'https://www.aepd.es/guias-y-herramientas/guias', x: 'Agencia Española de Protección de Datos: guías' },
    { u: 'https://www.incibe.es/empresas', x: 'INCIBE: ciberseguridad para empresas' },
    { u: 'https://www.csn.es', x: 'Consejo de Seguridad Nuclear', d: 'citado como ejemplo de fuente oficial (IDI)' },
    { u: 'https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu.html', x: 'Agencia Tributaria: sistemas informáticos de facturación (Verifactu)', d: 'citado como ejemplo de fuente oficial (AFA)' }
  ],

  docente:
    '<p><b>Módulo y unidad:</b> IPE II, UD 3 «El emprendimiento». RA 3, CE e. Sirve para 2.º de Imagen para el Diagnóstico y Medicina Nuclear y para 2.º de Administración y Finanzas.</p>' +
    '<p><b>Hard skills y soft skills:</b> el reto combina hard skills digitales y soft skills de trabajo en equipo; el paso 5 incluye una reflexión individual sobre ambas.</p>' +
    '<p><b>Evidencias que genera:</b> el tablero del equipo (enlace), el registro de fuentes valoradas, el registro de uso de IA y la ficha del prototipo digital, además del prototipo.</p>' +
    '<p><b>Relación con la programación:</b> desarrolla la actividad del tablero colaborativo del equipo (Trello o Padlet) con búsqueda de información en fuentes fiables e IA de forma responsable, y aplica el contenido «La competencia digital al servicio de la innovación».</p>' +
    '<p><b>Organización orientativa:</b> entre cuatro y seis sesiones, por equipos de tres o cuatro personas. Cada persona descarga su propio PDF.</p>' +
    '<p><b>Instrumentos sugeridos:</b> la rúbrica del paso 5 (por equipo), la observación del trabajo en el tablero y el PDF individual en el portfolio.</p>'
};
