/* Módulo 5 · El currículum vítae */
BAE.mod({
  n: 5, bloque: 2, escena: 'm5', min: 75, ce: ['b', 'd'], piezas: [3],
  titulo: 'El currículum vítae', corto: 'Currículum', lema: 'Medio minuto para que quieran conocerte.',
  desc: 'Qué incluir, tipos de CV, adaptación a cada oferta, errores, diseño, PDF y videocurrículum.', act: 'Detective y constructor de CV',
  arranque: {
    quien: 'rrhh', capT: 'medio minuto',
    html: '<p>Elena trabaja en selección. Esta mañana ha recibido 140 candidaturas para un puesto de auxiliar administrativo. Le da a cada currículum una primera mirada rápida para decidir si lo lee entero.</p><p>En esa primera mirada busca tres cosas: si la persona cumple lo imprescindible, si su perfil encaja con el puesto y si el documento se lee con facilidad. Los que no lo dejan claro, pasan al montón del «no».</p>',
    q: 'Si Elena mirara tu currículum medio minuto, ¿qué vería?',
    capsula: [
      { pic: 'esc:m5', t: 'El currículum no cuenta tu vida: es un documento para conseguir una entrevista.' },
      { pic: 'info:cvtipos', t: 'Hay tres formas de ordenarlo: cronológico, funcional y combinado. Cada una sirve para una situación.' },
      { pic: 'av:lucia', t: '¿Sin experiencia laboral? Tu formación en empresa, tus proyectos y tu voluntariado son experiencia que demuestra competencias.' },
      { pic: 'av:rrhh', t: 'Un CV adaptado a cada oferta, claro, sin errores y en PDF, multiplica tus posibilidades.' },
      { pic: 'esc:m5', t: 'En este módulo cazarás errores en cuatro currículums y construirás el tuyo: la pieza 3 de tu dossier.' }]
  },
  objetivos: [
    'Explicar la finalidad del currículum y qué información debe y no debe incluir.',
    'Redactar cada apartado con pruebas y logros, también si no tienes experiencia laboral.',
    'Elegir entre CV cronológico, funcional o combinado según tu situación.',
    'Adaptar el currículum a cada oferta y evitar los errores más habituales.',
    'Presentarlo con un diseño claro, en PDF, y conocer otras herramientas como Europass o el videocurrículum.'],
  aprende: [
    { t: 'Para qué sirve un currículum', fig: 'esc:m5',
      html: '<p>El currículum vítae (CV) es el documento que resume tu formación, tu experiencia y tus competencias para <b>conseguir una entrevista</b>. No es tu biografía ni un registro oficial: es una herramienta de presentación, y cada línea debe ayudar a ese objetivo.</p><p>Quien selecciona suele hacer una primera lectura muy rápida. En ella quiere ver, sin esfuerzo, <b>quién eres profesionalmente</b>, <b>si cumples lo imprescindible</b> y <b>qué te diferencia</b>. Si tiene que buscarlo, pasa al siguiente.</p><p>Por eso un buen CV es <b>breve</b> (para un perfil que empieza, una página suele bastar), <b>claro</b>, <b>sin errores</b> y <b>adaptado</b> al puesto. Y, sobre todo, <b>verdadero</b>: todo lo que escribas te lo pueden preguntar en la entrevista.</p>' },
    { t: 'Datos personales y de contacto',
      html: '<p>Incluye lo necesario para que te identifiquen y te contacten:</p><ul><li><b>Nombre y apellidos.</b></li><li><b>Teléfono</b> y <b>correo electrónico profesional</b>: con tu nombre, sin apodos ni números raros.</li><li><b>Localidad</b> (no hace falta la dirección completa) y, si aporta, disponibilidad para desplazarte o carné de conducir.</li><li>Si los tienes, enlace a tu <b>perfil profesional</b> o tu <b>portfolio</b>.</li></ul><p>No hace falta, y conviene no poner, el DNI, el estado civil, si tienes hijos, la religión o datos de salud: no tienen que ver con tu capacidad y te exponen a discriminación. La foto y la fecha de nacimiento son opcionales; en muchos países se desaconsejan. Comparte solo los datos que el proceso necesita.</p>',
      rig: { tipo: 'recom', x: 'La normativa de protección de datos se basa en el principio de minimización: solo los datos adecuados y necesarios. La AEPD tiene una guía sobre datos en las relaciones laborales.', f: [{ t: 'AEPD · guía de relaciones laborales (PDF)', u: 'https://www.aepd.es/guias/la-proteccion-de-datos-en-las-relaciones-laborales.pdf' }] } },
    { t: 'Perfil, formación y formación complementaria',
      html: '<p>El <b>perfil profesional</b> (el que escribiste en el módulo 1) va arriba: tres a cinco líneas que dicen quién eres, qué sabes hacer y qué buscas. Es lo primero que se lee.</p><p>En <b>formación académica</b>, pon primero lo más reciente: el nombre oficial de tu título, el centro, la localidad y los años. Si tienes un ciclo, no hace falta detallar los estudios obligatorios.</p><p>En <b>formación complementaria</b>, los cursos que aportan al puesto: prevención de riesgos, manipulación de alimentos, primeros auxilios, un programa concreto, un curso de idiomas. Indica el organismo y las horas si las sabes. No pongas todos los cursos de tu vida: solo los que suman para ese puesto.</p>' },
    { t: 'Experiencia: logros, no solo tareas',
      html: '<p>En cada experiencia, indica el <b>puesto</b>, la <b>empresa</b>, la <b>localidad</b> y las <b>fechas</b>, y después dos o tres líneas que empiecen por un <b>verbo de acción</b> y digan qué hiciste y con qué resultado.</p><p>Compara: «Atención al público» frente a «Atendí a una media de cuarenta clientes al día en caja y reposición, y formé a dos compañeros nuevos de verano». La segunda demuestra competencias.</p><p>Cuenta como experiencia: los <b>contratos</b>, la <b>formación en empresa</b> (ponla como experiencia, indicando que lo es), los trabajos de temporada, el <b>voluntariado</b>, los <b>proyectos</b> del ciclo o personales y la colaboración en un negocio familiar. No mezcles cosas distintas: si un apartado no es empleo, llámalo por su nombre («Formación en empresa», «Voluntariado», «Proyectos»).</p>',
      piensa: { q: '¿Cómo pondrías un trabajo de verano que no tiene nada que ver con tu ciclo?', a: 'Sí lo pondría, de forma breve, destacando las competencias transferibles: responsabilidad con horarios, atención al cliente, trabajo en equipo. Demuestra que ya conoces el mundo del trabajo.' } },
    { t: 'Competencias, idiomas y competencias digitales',
      html: '<p><b>Competencias:</b> separa las técnicas (programas, técnicas, equipos) de las personales, y no las enumeres sin más: las que pongas deberían verse en tu experiencia.</p><p><b>Idiomas:</b> usa los niveles del Marco Común Europeo de Referencia (de A1 a C2) en lugar de «nivel medio». Si tienes un certificado, indícalo. Si no, autoevalúate con honestidad: puedes usar la tabla de autoevaluación de Europass.</p><p><b>Competencias digitales:</b> evita «informática a nivel usuario». Di qué herramientas manejas y para qué: «hoja de cálculo para controlar inventarios», «gestión de citas con un programa de clínica», «edición básica de vídeo». El marco europeo DigComp te da vocabulario para describirlas.</p><p>Olvida las barras y porcentajes de nivel («inglés 70 %»): no significan nada para quien lee.</p>',
      rig: { tipo: 'recom', x: 'Europass ofrece una herramienta gratuita para crear el CV y autoevaluar los idiomas; DigComp describe las competencias digitales.', f: [{ t: 'Europass', u: 'https://europass.europa.eu/es/create-europass-cv' }, { t: 'DigComp (en inglés)', u: 'https://joint-research-centre.ec.europa.eu/scientific-activities/key-competences-lifelong-learning/digital-competence-framework-digcomp_en' }] } },
    { t: 'Tres tipos de currículum', fig: 'info:cvtipos', cap: 'La estructura cambia según lo que quieras destacar.',
      html: '<ul><li><b>Cronológico</b> (normalmente inverso, de lo más reciente a lo más antiguo): ordena formación y experiencia por fechas. Es el más usado y el más fácil de leer. Funciona bien si tu trayectoria es coherente con el puesto.</li><li><b>Funcional:</b> organiza la información por áreas de competencia («Atención al paciente», «Gestión administrativa») y deja las fechas en segundo plano. Útil si cambias de sector o si tu experiencia está dispersa, pero algunas personas que seleccionan desconfían si no ven fechas.</li><li><b>Combinado:</b> empieza con un bloque de competencias clave con pruebas y luego presenta la trayectoria por fechas. Es una buena opción para quien tiene poca experiencia o viene de otro sector.</li></ul><p>No hay un tipo mejor: hay el que mejor cuenta <b>tu</b> historia para <b>ese</b> puesto.</p>' },
    { t: 'Sin experiencia laboral',
      html: '<p>Si buscas tu primer empleo, tu CV no está vacío: solo hay que ordenarlo de otra manera.</p><ul><li>Pon el <b>perfil</b> y la <b>formación</b> en primer lugar.</li><li>Dale a la <b>formación en empresa</b> el espacio de una experiencia: dónde, cuánto tiempo y qué hiciste.</li><li>Añade un apartado de <b>proyectos</b>: el proyecto final del ciclo, una web, un trabajo en equipo con resultado.</li><li>Incluye <b>voluntariado</b>, trabajos ocasionales, cursos y actividades que demuestren competencias.</li><li>Considera el formato <b>combinado</b>, con tus competencias clave y una prueba de cada una.</li></ul><p>Y nunca escribas «Experiencia: ninguna». Si no tienes un apartado, no lo pongas.</p>' },
    { t: 'Adaptar el CV a cada oferta',
      html: '<p>Un CV genérico sirve para todo y para nada. Adaptarlo no significa inventar: significa <b>elegir y ordenar</b> lo que tienes según lo que pide cada oferta.</p><ol><li>Usa el análisis del módulo 4: requisitos, competencias y palabras clave.</li><li>Ajusta el <b>perfil</b> y el <b>titular</b> al puesto.</li><li>Pon delante las experiencias y competencias que más pide la oferta.</li><li>Usa sus <b>mismas palabras</b>: si dicen «atención al paciente», no escribas solo «trato con personas».</li></ol><p>Muchas empresas filtran candidaturas con programas que buscan palabras clave. Un diseño sencillo, con títulos de apartado normales y el texto seleccionable, ayuda a que tu CV se lea bien tanto por personas como por esos programas.</p>',
      rig: { tipo: 'buena', x: 'Guarda una versión base y crea una copia adaptada para cada candidatura importante.' } },
    { t: 'Errores habituales, diseño y PDF',
      html: '<p>Los errores que más descartan:</p><ul><li>Faltas de ortografía o datos de contacto equivocados.</li><li>Un correo poco profesional.</li><li>Información falsa o exagerada.</li><li>Datos personales innecesarios.</li><li>Bloques de texto sin estructura, o un diseño recargado que no deja leer.</li><li>Huecos o cosas sin explicar que generan dudas.</li></ul><p><b>Diseño:</b> una o dos tipografías legibles, un color de apoyo como mucho, márgenes amplios, títulos claros y alineación coherente. Lo importante debe verse primero.</p><p><b>Formato:</b> envíalo en <b>PDF</b> (se ve igual en cualquier dispositivo) y con un nombre de archivo profesional: «CV_Nombre_Apellido_Puesto.pdf». Puedes hacerlo con un procesador de textos, con Europass o con la herramienta de este recurso, que lo genera desde tu navegador.</p>' },
    { t: 'El videocurrículum',
      html: '<p>Un <b>videocurrículum</b> es una presentación breve en vídeo (de uno a dos minutos) que complementa el CV escrito. Es útil en puestos de cara al público, comunicación, hostelería o comercio, y cuando la empresa lo pide.</p><p>Cómo hacerlo bien:</p><ul><li><b>Guion</b>: quién eres, qué sabes hacer con una prueba y por qué te interesa ese tipo de puesto. Ensáyalo, pero no lo leas.</li><li><b>Imagen y sonido</b>: luz de frente, fondo neutro, cámara a la altura de los ojos y sin ruidos. El móvil basta.</li><li><b>Imagen profesional</b>: la misma que llevarías a una entrevista.</li><li><b>Privacidad</b>: compártelo con un enlace privado o no listado, solo con quien lo necesite, y no publiques datos personales en el vídeo.</li></ul><p>No sustituye al CV escrito: lo acompaña.</p>',
      rig: { tipo: 'buena', x: 'Comparte tu vídeo solo con las empresas a las que te presentas.' } }],
  esquema: {
    t: 'Cronológico, funcional y combinado', info: 'cvtipos',
    pie: 'La información es la misma; cambia el orden. Elige la estructura que pone delante lo que más te favorece para ese puesto.',
    lectura: ['Cronológico: perfil, experiencia por fechas, formación, competencias. Para trayectorias coherentes con el puesto.', 'Funcional: perfil, áreas de competencia con logros, después trayectoria breve. Para cambios de sector o experiencia dispersa.', 'Combinado: perfil, competencias clave con pruebas y trayectoria por fechas. Para quien empieza o viene de otro sector.']
  },
  ejemplos: [
    { quien: 'lucia', t: 'Lucía llena su CV sin inventar nada', html: '<p>Lucía creía que su CV iba a quedarse en media página. Al ordenarlo vio que tenía mucho que contar.</p>',
      ab: ['<b>Experiencia:</b> ninguna.<br><b>Aficiones:</b> leer, voluntariado.', '<b>Formación en empresa · Residencia (400 h):</b> apoyo en higiene, alimentación y movilización de residentes con grúa, junto al equipo de enfermería.<br><b>Voluntariado · Comedor social (sábados, 1 año):</b> atención a usuarios y organización de turnos.'] },
    { quien: 'ivan', t: 'Iván convierte tareas en logros', html: '<p>Iván tenía tres veranos de reponedor. Los resumió en una experiencia y les sacó partido para un puesto administrativo.</p>',
      ab: ['Reponedor. Funciones: reponer, ordenar, caja.', '<b>Reponedor y cajero</b> · Supermercado (3 veranos). Controlé el inventario de mi sección con una hoja de cálculo y el último verano me encargué de abrir la tienda.'] },
    { quien: 'javier', t: 'Javier elige un CV combinado', html: '<p>Javier cambia de sector. Un CV cronológico pondría arriba diez años de construcción. Eligió uno combinado: primero sus competencias clave para cocina (con pruebas de la obra y del ciclo), después su trayectoria.</p>' }],
  practica: {
    intro: 'Tres decisiones antes de construir tu propio CV.',
    items: [
      { tipo: 'clasifica', q: '¿Incluirías este dato en tu CV?', cats: ['Sí', 'No hace falta'],
        items: [
          { t: 'Correo electrónico con tu nombre y apellido.', c: 0, fb: 'Imprescindible y profesional.' },
          { t: 'Número de DNI.', c: 1, fb: 'No es necesario para valorar tu candidatura; se pide si te contratan.' },
          { t: 'Estado civil.', c: 1, fb: 'No tiene que ver con tu capacidad y te expone a discriminación.' },
          { t: 'Carné de conducir, si el puesto implica desplazamientos.', c: 0, fb: 'Aporta información útil para el puesto.' },
          { t: 'Enlace a tu portfolio de proyectos.', c: 0, fb: 'En perfiles técnicos o creativos, es una prueba muy valiosa.' },
          { t: 'Tus enfermedades o tratamientos médicos.', c: 1, fb: 'Son datos de salud: no deben figurar, y la empresa no puede preguntarlos.' }] },
      { tipo: 'motivo', q: 'Javier cambia de la construcción a la cocina. ¿Qué tipo de CV le conviene?',
        opciones: [
          { t: 'Combinado.', ok: true, fb: 'Puede poner delante sus competencias para cocina y mantener la trayectoria con fechas.' },
          { t: 'Cronológico inverso.', fb: 'Pondría arriba diez años de obra, lo que menos le ayuda para cocina.' },
          { t: 'Funcional, sin fechas.', fb: 'Ocultaría la trayectoria, lo que puede generar desconfianza.' }],
        motivos: [
          { t: 'Destaca primero lo transferible sin ocultar su trayectoria.', ok: true, fb: 'Esa es la ventaja del combinado.' },
          { t: 'Es el único que se puede enviar en PDF.', fb: 'Todos se pueden enviar en PDF.' },
          { t: 'Permite no incluir la formación.', fb: 'La formación en cocina es justo lo que más le interesa mostrar.' }] },
      { tipo: 'escribe', q: 'Convierte esta línea en un logro: «Prácticas en un taller: reparaciones».', pistas: 'Empieza con un verbo, di qué hiciste y, si puedes, un resultado.',
        checks: [{ re: '^(diagnostique|repare|realice|sustitui|revise|colabore|apoye|me encargue|aprendi|mantuve|desmonte|monte)|\\b(diagnostique|repare|realice|sustitui|revise|colabore)\\b', si: 'Empiezas con un verbo de acción.', no: 'Empieza con un verbo en primera persona (diagnostiqué, reparé…).' },
          { re: 'freno|motor|electr|averia|hibrid|neumatic|aceite|embrague|diagnos|vehicul|coche', si: 'Concretas el tipo de trabajo.', no: 'Di qué tipo de reparaciones.' }],
        modelo: '«Diagnostiqué y reparé averías eléctricas y de frenos en turismos, incluido un vehículo híbrido, bajo la supervisión del jefe de taller (formación en empresa, 400 h).»' }]
  },
  actividad: {
    intro: 'Primero, detective: cuatro currículums ficticios con errores. Después, constructor: tu propio CV, con revisión automática y descarga en PDF (pieza 3).',
    partes: [{ tipo: 'detective', t: 'Detective de CV' }, { tipo: 'constructor', t: 'Constructor de CV' }]
  },
  sintesis: {
    ideas: [
      { ic: 'target', t: 'El CV sirve para <b>conseguir una entrevista</b>: breve, claro, sin errores, adaptado y verdadero.' },
      { ic: 'shield', t: 'Datos de contacto sí; DNI, estado civil o salud, <b>no</b>. Correo profesional.' },
      { ic: 'star', t: 'Experiencia con <b>verbos de acción y logros</b>; la formación en empresa, los proyectos y el voluntariado cuentan.' },
      { ic: 'globe', t: 'Idiomas con niveles <b>A1–C2</b>; competencias digitales concretas, sin porcentajes.' },
      { ic: 'list', t: '<b>Cronológico, funcional o combinado</b>: el que mejor cuente tu historia para ese puesto.' },
      { ic: 'download', t: 'Diseño sobrio, <b>PDF</b> y nombre de archivo profesional. Videocurrículum como complemento.' }],
    auto: ['Mi CV cabe en una página y se lee en medio minuto.', 'Cada experiencia o práctica tiene al menos un logro con verbo de acción.', 'He quitado los datos personales que no hacen falta.', 'Sé adaptar mi CV a una oferta concreta.']
  },
  comprueba: [
    { tipo: 'detecta', q: 'Marca las líneas mejorables de este fragmento de CV.', marco: 'Fragmento de CV', repasa: 'Aprende · tarjetas 2 y 5',
      frases: [
        { t: 'Correo: malak.benali.dev@correo.es', fb: 'Correcto: profesional y con su nombre.' },
        { t: 'Inglés: nivel medio-alto.', mal: true, fb: 'Mejor con el marco europeo: «Inglés B1 (autoevaluación)».' },
        { t: 'Informática: nivel usuario.', mal: true, fb: 'No dice nada. Mejor: herramientas concretas y para qué.' },
        { t: 'Proyecto final: web accesible para una asociación vecinal, con formulario de inscripción y panel de gestión.', fb: 'Buena prueba concreta.' },
        { t: 'Estado civil: soltera.', mal: true, fb: 'Dato innecesario que no debe figurar.' }] },
    { tipo: 'elige', q: 'Nadia va a enviar su CV a una clínica. ¿Qué nombre de archivo es el más adecuado?', repasa: 'Aprende · tarjeta 9',
      opciones: [
        { t: 'CV_Nadia_Ruiz_TecnicaRadiodiagnostico.pdf', ok: true, fb: 'Profesional, identificable y en PDF.' },
        { t: 'curriculum definitivo bueno.docx', fb: 'Poco profesional y en un formato que puede descolocarse.' },
        { t: 'CV.pdf', fb: 'Entre cien archivos iguales, el suyo se perdería.' },
        { t: 'nadia_cv_final_FINAL2.pdf', fb: 'Deja ver que es una versión más entre muchas.' }] },
    { tipo: 'ordena', q: 'Ordena los apartados del CV de Lucía, que busca su primer empleo, de arriba abajo.', repasa: 'Aprende · tarjeta 7',
      pasos: ['Datos de contacto y titular', 'Perfil profesional', 'Formación académica', 'Formación en empresa y voluntariado', 'Formación complementaria', 'Idiomas y competencias digitales'],
      cierre: 'Sin experiencia laboral, el perfil y la formación van arriba, y la formación en empresa ocupa el lugar de la experiencia.' },
    { tipo: 'vf', q: '¿Verdadero o falso?', repasa: 'Aprende · tarjetas 6, 8 y 10',
      items: [
        { t: 'Adaptar el CV a una oferta significa inventar lo que te falta.', v: false, fb: 'Significa elegir, ordenar y usar las palabras de la oferta, siempre con información verdadera.' },
        { t: 'El CV funcional puede ser útil para quien cambia de sector.', v: true, fb: 'Permite agrupar competencias transferibles.' },
        { t: 'El videocurrículum sustituye al CV escrito.', v: false, fb: 'Lo complementa.' },
        { t: 'Un diseño sencillo ayuda a que los programas de filtrado lean bien tu CV.', v: true, fb: 'Títulos normales y texto seleccionable facilitan la lectura automática.' }] }]
});
