/* Datos comunes: programación (RA y CE de IPE II UD 1, de la PD del centro), personajes, dossier, rúbricas, fuentes y guía docente. */
(function () {
  'use strict';
  var B = window.BAE, D = B.datos;
  B.mod = function (m) { B.mods[m.n] = m; };

  D.RA = 'Planifica y pone en marcha estrategias en los diferentes procesos selectivos de empleo que le permiten mejorar sus posibilidades de inserción laboral.';
  D.CE = {
    a: 'Se han determinado las técnicas utilizadas actualmente en el sector para el proceso de selección de personal.',
    b: 'Se han desarrollado estrategias para la búsqueda de empleo relacionadas con las técnicas actuales más utilizadas contextualizadas al sector.',
    c: 'Se han valorado las actitudes y aptitudes que permiten superar procesos selectivos en el sector privado y en el sector público.',
    d: 'Se ha construido una marca personal identificando las necesidades del mercado actual, sus habilidades, destrezas y su aporte de valor.'
  };

  /* Personajes ficticios de los casos */
  D.gente = {
    nadia: { nombre: 'Nadia', edad: 19, ciclo: 'Imagen para el Diagnóstico (GS)', sit: 'Busca su primer empleo. Duda entre una clínica privada y la bolsa del servicio de salud.' },
    ivan: { nombre: 'Iván', edad: 22, ciclo: 'Administración y Finanzas (GS)', sit: 'Solo ha trabajado los veranos como reponedor en un supermercado.' },
    lucia: { nombre: 'Lucía', edad: 18, ciclo: 'Cuidados Auxiliares de Enfermería (GM)', sit: 'Sin experiencia. Le interesan las residencias y los centros de día.' },
    samuel: { nombre: 'Samuel', edad: 20, ciclo: 'Electromecánica de Vehículos (GM)', sit: 'Quiere quedarse en su pueblo, pero allí ningún taller contrata.' },
    malak: { nombre: 'Malak', edad: 21, ciclo: 'Desarrollo de Aplicaciones Web (GS)', sit: 'Le atraen el teletrabajo y trabajar en otro país de Europa.' },
    javier: { nombre: 'Javier', edad: 31, ciclo: 'Cocina y Gastronomía (GM)', sit: 'Cambia de sector después de diez años en la construcción.' },
    rrhh: { nombre: 'Elena', edad: 0, ciclo: 'Técnica de selección', sit: 'Trabaja en el departamento de personas de una empresa ficticia.' },
    tu: { nombre: 'Tú', edad: 0, ciclo: 'Tu ciclo', sit: '' }
  };

  D.areas = {
    auto: { t: 'Autoconocimiento', m: 1 }, mercado: { t: 'Mercado laboral', m: 2 }, canales: { t: 'Canales de búsqueda', m: 3 }, ofertas: { t: 'Análisis de ofertas', m: 4 },
    cv: { t: 'Currículum', m: 5 }, carta: { t: 'Carta y autocandidatura', m: 6 }, digital: { t: 'Identidad digital', m: 7 }, seleccion: { t: 'Procesos de selección', m: 8 },
    entrevista: { t: 'Entrevista', m: 9 }, plan: { t: 'Plan de búsqueda', m: 10 }
  };

  D.bloques = [
    { n: 1, t: 'Conócete y conoce el mercado', mods: [1, 2] },
    { n: 2, t: 'Busca y preséntate', mods: [3, 4, 5, 6, 7] },
    { n: 3, t: 'Supera la selección y organízate', mods: [8, 9, 10] }];

  function rub(c, ce, a, b, cc, d) { return { c: c, ce: ce, n: [a, b, cc, d] }; }
  D.piezas = [
    { n: 1, t: 'Perfil profesional', corto: 'Perfil', mod: 1, rub: [
      rub('Conocimiento de uno mismo', 'c, d', 'No identifica sus intereses ni sus valores.', 'Los nombra de forma general.', 'Identifica los principales y los prioriza.', 'Los prioriza y explica cómo orientan su búsqueda.'),
      rub('Competencias con pruebas', 'd', 'Enumera rasgos sin ninguna prueba.', 'Algunas competencias, con ejemplos vagos.', 'Competencias técnicas y personales, cada una con una prueba.', 'Pruebas concretas y comprobables: prácticas, proyectos, logros.'),
      rub('Aporte de valor', 'd', 'No dice qué puede aportar.', 'Lo dice de forma genérica.', 'Explica qué aporta a un tipo de empresa o puesto.', 'Propuesta de valor clara, propia y difícil de confundir con otra.'),
      rub('Redacción', 'd', 'Desordenado o con errores frecuentes.', 'Se entiende, con algunos errores.', 'Claro, breve y sin errores.', 'Claro, profesional y reutilizable en CV, carta y redes.')] },
    { n: 2, t: 'Objetivo profesional', corto: 'Objetivo', mod: 1, rub: [
      rub('Concreción', 'b', 'Objetivo vago («cualquier cosa»).', 'Indica el puesto o el sector, pero poco más.', 'Puesto, sector, zona y plazo definidos.', 'Además, condiciones y alternativas razonadas.'),
      rub('Realismo', 'b, c', 'No tiene relación con su formación ni con el mercado.', 'Parcialmente realista.', 'Coherente con su formación y con la oferta de la zona.', 'Contrastado con fuentes de información sobre el empleo.'),
      rub('Relación con la formación', 'b', 'No conecta el objetivo con lo que ha estudiado.', 'La conexión es genérica.', 'Relaciona el objetivo con competencias del título.', 'Incluye la formación que le falta y cómo conseguirla.'),
      rub('Plan B', 'c', 'No contempla alternativas.', 'Menciona una alternativa poco pensada.', 'Tiene una alternativa coherente.', 'Varias alternativas ordenadas por prioridad.')] },
    { n: 3, t: 'Currículum vítae', corto: 'CV', mod: 5, rub: [
      rub('Adecuación al objetivo', 'b', 'Genérico, sin objetivo.', 'Menciona el sector.', 'Orientado a un puesto concreto.', 'Adaptado a una oferta, con sus palabras clave.'),
      rub('Estructura y claridad', 'b', 'Desordenado o difícil de leer.', 'Ordenado, pero denso.', 'Claro y fácil de recorrer.', 'Se entiende lo esencial en medio minuto.'),
      rub('Logros y evidencias', 'b, d', 'Solo enumera tareas.', 'Algún logro aislado.', 'Logros concretos en cada experiencia.', 'Logros con resultado comprobable.'),
      rub('Corrección y formato', 'b', 'Errores, datos de más o formato inadecuado.', 'Algún error o dato innecesario.', 'Sin errores, en PDF y con datos de contacto útiles.', 'Además, nombre de archivo profesional y diseño coherente.')] },
    { n: 4, t: 'Carta de presentación', corto: 'Carta', mod: 6, rub: [
      rub('Personalización', 'b', 'Carta genérica, válida para cualquier empresa.', 'Nombra la empresa y el puesto.', 'Se dirige a la empresa y muestra que la conoce.', 'Conecta un dato concreto de la empresa con lo que aporta.'),
      rub('Aporte con pruebas', 'b, d', 'Repite el CV o se queda en adjetivos.', 'Competencias sin pruebas.', 'Dos o tres competencias con pruebas.', 'Pruebas bien elegidas para esa oferta.'),
      rub('Estructura y cierre', 'b', 'Sin estructura clara.', 'Le falta el gancho o el cierre.', 'Gancho, desarrollo y cierre con propuesta de entrevista.', 'Fluida, breve y con una llamada a la acción convincente.'),
      rub('Corrección y tono', 'b', 'Errores o tono inadecuado.', 'Algún error o frase hecha.', 'Correcta y con tono profesional.', 'Correcta, cercana y sin frases vacías.')] },
    { n: 5, t: 'Análisis de una oferta', corto: 'Oferta', mod: 4, rub: [
      rub('Requisitos', 'b', 'No distingue requisitos.', 'Distingue algunos.', 'Separa obligatorios y valorables.', 'Además, detecta los requisitos implícitos.'),
      rub('Condiciones y alertas', 'b', 'No revisa las condiciones.', 'Revisa algunas.', 'Revisa jornada, salario, contrato y lugar, y señala lo que falta.', 'Detecta señales de alerta y sabe cómo comprobarlas.'),
      rub('Comparación con el perfil', 'b, c', 'No se compara con la oferta.', 'Comparación superficial.', 'Compara requisito por requisito.', 'Además, planifica cómo cubrir lo que le falta.'),
      rub('Decisión justificada', 'b', 'Decide sin justificar.', 'Justificación débil.', 'Decisión razonada con datos de la oferta.', 'Decisión razonada que incluye cómo adaptar su candidatura.')] },
    { n: 6, t: 'Perfil profesional digital', corto: 'Perfil digital', mod: 7, rub: [
      rub('Titular y extracto', 'd', 'Sin titular o extracto.', 'Genéricos.', 'Dicen quién es y qué aporta.', 'Propuesta de valor clara y con palabras clave del sector.'),
      rub('Coherencia', 'd', 'Contradice el CV.', 'Coherencia parcial.', 'Coherente con el CV y con el objetivo.', 'Complementa el CV con evidencias, como proyectos o recomendaciones.'),
      rub('Privacidad y huella', 'd', 'No revisa su huella digital.', 'Revisión superficial.', 'Revisa su huella y ajusta la privacidad.', 'Gestiona su huella de forma activa y responsable.'),
      rub('Red de contactos', 'b, d', 'No plantea su red.', 'Red sin estrategia.', 'Mensaje de contacto adecuado y contactos identificados.', 'Estrategia de red con aporte mutuo y seguimiento.')] },
    { n: 7, t: 'Preparación de una entrevista', corto: 'Entrevista', mod: 9, rub: [
      rub('Investigación de la empresa', 'a, c', 'No investiga.', 'Datos generales.', 'Conoce la actividad, los valores y el puesto.', 'Relaciona lo investigado con sus respuestas.'),
      rub('Respuestas con ejemplos', 'a, c', 'Respuestas vagas.', 'Algún ejemplo poco claro.', 'Ejemplos con situación, acción y resultado.', 'Ejemplos bien elegidos para lo que busca el puesto.'),
      rub('Preguntas y logística', 'c', 'No prepara preguntas ni logística.', 'Una pregunta genérica.', 'Preguntas pertinentes y logística resuelta.', 'Preguntas que muestran interés real y un plan B para imprevistos.'),
      rub('Comunicación', 'c', 'No ha previsto cómo comunicarse.', 'Lo tiene en cuenta en general.', 'Prepara la comunicación verbal y la no verbal.', 'Además, sabe responder a preguntas difíciles o improcedentes.')] },
    { n: 8, t: 'Plan de búsqueda de empleo', corto: 'Plan', mod: 10, rub: [
      rub('Objetivos', 'b', 'Sin objetivos.', 'Objetivos vagos.', 'Objetivos concretos y con plazo.', 'Objetivos medibles y conectados con su perfil.'),
      rub('Canales y acciones', 'b', 'Un solo canal o ninguno.', 'Varios canales sin criterio.', 'Canales elegidos con criterio, con acciones concretas.', 'Combina el mercado visible y el oculto, con acciones semanales.'),
      rub('Organización y seguimiento', 'b', 'Sin calendario ni registro.', 'Calendario o registro incompleto.', 'Calendario semanal y tablero de candidaturas al día.', 'Además, fechas de seguimiento y próximos pasos.'),
      rub('Evaluación y mejora', 'b, c', 'No prevé revisar el plan.', 'Revisión sin indicadores.', 'Indicadores y una fecha de revisión.', 'Indicadores y decisiones de mejora según los resultados.')] }];

  /* Fuentes consultadas (enlaces comprobados en la fecha de revisión) */
  D.fuentes = [
    { g: 'Normativa (Boletín Oficial del Estado)', l: [
      { t: 'Ley 3/2023, de 28 de febrero, de Empleo', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2023-5365', d: 'servicios públicos de empleo, agencias de colocación, gratuidad de la intermediación y paso del SEPE a la Agencia Española de Empleo' },
      { t: 'Ley 14/1994, de 1 de junio, por la que se regulan las empresas de trabajo temporal', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1994-12554', d: 'la ETT no puede cobrar a la persona trabajadora por la selección, la formación o la contratación' },
      { t: 'Real Decreto Legislativo 5/2015, texto refundido del Estatuto Básico del Empleado Público', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11719', d: 'acceso al empleo público: igualdad, mérito, capacidad y sistemas selectivos' },
      { t: 'Ley 15/2022, de 12 de julio, integral para la igualdad de trato y la no discriminación', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-11589', d: 'no discriminación en el acceso al empleo; el empleador no puede preguntar por la salud del aspirante' },
      { t: 'Ley Orgánica 3/2007, para la igualdad efectiva de mujeres y hombres', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-6115' },
      { t: 'Real Decreto Legislativo 5/2000, Ley sobre Infracciones y Sanciones en el Orden Social', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2000-15060', d: 'ofertas y procesos de colocación discriminatorios' },
      { t: 'Reglamento (UE) 2016/679, General de Protección de Datos', u: 'https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807' },
      { t: 'Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673' },
      { t: 'Ley Orgánica 3/2022, de ordenación e integración de la Formación Profesional', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-5139', d: 'formación en empresa dentro de los ciclos' }] },
    { g: 'Servicios públicos de empleo y orientación', l: [
      { t: 'Servicio Público de Empleo Estatal (SEPE)', u: 'https://www.sepe.es' },
      { t: 'SEPE: encontrar un trabajo', u: 'https://www.sepe.es/HomeSepe/encontrar-trabajo.html' },
      { t: 'SEPE: Garantía Juvenil, requisitos', u: 'https://www.sepe.es/HomeSepe/es/encontrar-trabajo/Garantia-Juvenil/requisitos-garantia-juvenil.html' },
      { t: 'SEPE: publicaciones sobre el mercado de trabajo', u: 'https://www.sepe.es/HomeSepe/que-es-el-sepe/comunicacion-institucional/publicaciones/publicaciones-oficiales/listado-pub-mercado-trabajo.html' },
      { t: 'Servicio Andaluz de Empleo (Junta de Andalucía)', u: 'https://www.juntadeandalucia.es/organismos/sae.html' },
      { t: 'Empléate, portal público de empleo', u: 'https://www.empleate.gob.es' },
      { t: 'TodoFP: orientación profesional', u: 'https://www.todofp.es/orientacion-profesional.html' },
      { t: 'Seguridad Social', u: 'https://www.seg-social.es', d: 'informe de vida laboral' }] },
    { g: 'Empleo público', l: [
      { t: 'Punto de Acceso General: buscador de convocatorias de empleo público', u: 'https://administracion.gob.es/empleopublico/resultados-empleo' },
      { t: 'Boletín Oficial del Estado (sección de oposiciones y concursos)', u: 'https://www.boe.es/diario_boe/' },
      { t: 'Boletín Oficial de la Junta de Andalucía (BOJA)', u: 'https://www.juntadeandalucia.es/eboja.html' }] },
    { g: 'Europa', l: [
      { t: 'EURES, portal europeo de la movilidad profesional', u: 'https://eures.europa.eu/index_es' },
      { t: 'Europass: crear tu CV', u: 'https://europass.europa.eu/es/create-europass-cv' },
      { t: 'DigComp, marco europeo de competencias digitales (en inglés)', u: 'https://joint-research-centre.ec.europa.eu/scientific-activities/key-competences-lifelong-learning/digital-competence-framework-digcomp_en' }] },
    { g: 'Datos y estadísticas', l: [
      { t: 'INE: Encuesta de Población Activa', u: 'https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736176918&menu=ultiDatos&idp=1254735976595' },
      { t: 'Ministerio de Trabajo y Economía Social: Secretaría de Estado de Trabajo', u: 'https://www.mites.gob.es/es/sec_trabajo/index.htm' }] },
    { g: 'Privacidad y seguridad', l: [
      { t: 'AEPD: La protección de datos en las relaciones laborales (guía en PDF)', u: 'https://www.aepd.es/guias/la-proteccion-de-datos-en-las-relaciones-laborales.pdf' },
      { t: 'AEPD: guías', u: 'https://www.aepd.es/guias-y-herramientas/guias' },
      { t: 'INCIBE: ciudadanía', u: 'https://www.incibe.es/ciudadania' },
      { t: 'INCIBE: Tu Ayuda en Ciberseguridad (017)', u: 'https://www.incibe.es/linea-de-ayuda-en-ciberseguridad' }] }];

  /* Guía para el profesorado */
  D.guia = {
    intro: '<p>Este recurso desarrolla la <b>UD 1 «La búsqueda de empleo»</b> de IPE II. Está pensado para trabajarse en el aula con ordenador o móvil y para continuar en casa. No necesita cuentas: el progreso queda en el navegador de cada estudiante, que entrega sus productos en PDF por Classroom.</p>' +
      '<p>Cada módulo sigue la misma ruta de 9 pasos: arranque, objetivos, teoría en tarjetas, esquema, ejemplos, casos para practicar, actividad interactiva, síntesis con autoevaluación y comprobación con situaciones nuevas.</p>',
    ceMap: { a: 'módulos 8 y 9, salas 4 y 5 de la escape room', b: 'módulos 2 a 6 y 10', c: 'módulos 1, 2, 8 y 9', d: 'módulos 1 y 7' },
    sesiones: [
      ['Punto de partida y módulo 1 (Brújula profesional)', 'Piezas 1 y 2: perfil y objetivo'],
      ['Módulos 2 y 3 (Radar de oportunidades y Estratega de canales)', 'Ficha de investigación del mercado'],
      ['Módulo 4 (La lupa)', 'Pieza 5: análisis de una oferta'],
      ['Módulo 5 (Detective de CV y Constructor de CV)', 'Pieza 3: currículum'],
      ['Módulos 6 y 7 (Carta a medida, Bandeja de salida y Scroll de reclutador)', 'Piezas 4 y 6: carta y perfil digital'],
      ['Módulos 8 y 9 (Un día en Recursos Humanos y Simulador de entrevista)', 'Pieza 7: preparación de la entrevista'],
      ['Escape room, módulo 10 (Reto de 4 semanas y Mi plan) y cierre del dossier', 'Pieza 8 y dossier completo en PDF']],
    evaluacion: '<ul><li><b>Inicial:</b> «Punto de partida», 10 situaciones reales. Devuelve un mapa por áreas; no cuenta para nota.</li>' +
      '<li><b>Durante cada módulo:</b> casos para practicar y una comprobación final de 4 a 6 situaciones nuevas, en formatos distintos y con explicación de cada respuesta.</li>' +
      '<li><b>Autoevaluación:</b> lista de comprobación al final de cada módulo, comprobaciones automáticas en los documentos y rúbrica en el simulador de entrevista.</li>' +
      '<li><b>Final:</b> escape room «La última vacante» y caso integrador «Tu primera semana buscando empleo».</li>' +
      '<li><b>Productos:</b> las 8 piezas del dossier, con su rúbrica.</li></ul>' +
      '<p>Las comprobaciones automáticas revisan la estructura de los textos (si hay ejemplos, resultados, frases vacías, longitud). No hay ninguna corrección por inteligencia artificial: el contenido lo valora la profesora con las rúbricas.</p>',
    evidencias: '<p>El alumnado descarga dos PDF desde el propio recurso: el <b>dossier de empleabilidad</b> (con su autoevaluación en cada rúbrica) y el <b>informe de progreso</b> (avance por módulo, resultados de las comprobaciones, punto de partida, escape room y caso final). Ambos se entregan en Classroom.</p>' +
      '<p>El recurso no envía datos a ningún servidor. Recomiende al alumnado que, en ordenadores compartidos, borre sus datos al terminar desde «Tus datos».</p>'
  };
})();
