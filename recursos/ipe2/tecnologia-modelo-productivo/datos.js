/* Tecnología y cambio del modelo productivo · IPE II · UD 7 «El proyecto social y sostenible»
   RA 5, CE c (dualizado, FFEOE). Válido para 2.º Imagen para el Diagnóstico y Medicina Nuclear (IDI) y 2.º Administración y Finanzas (AFA).
   Presentación breve, dos casos para analizar, debate guiado y reflexión individual. Sirve también como actividad sustitutoria de la FFEOE. */
window.CDATOS = {
  id: 'tecnologia-modelo-productivo',
  modulo: { k: 'ipe2', nombre: 'IPE II', largo: 'Itinerario personal para la empleabilidad II', color: '#B8401A', dark: '#8F3013', t: '#FBEAE2', t2: '#F5D5C7' },
  ud: { n: 7, t: 'El proyecto social y sostenible', tab: 'practica' },
  titulo: 'Tecnología y cambio del modelo productivo',
  tipo: 'Análisis, debate y reflexión',
  icono: 'cpu',
  lema: 'La digitalización, la automatización y la inteligencia artificial ya están cambiando cómo se trabaja en tu sector. Analiza dos casos, debate con argumentos y forma tu propia opinión.',
  ffeoe: true,
  perfiles: [
    { k: 'idi', t: 'Imagen para el Diagnóstico y Medicina Nuclear', corto: 'IDI' },
    { k: 'afa', t: 'Administración y Finanzas', corto: 'AFA' }
  ],
  hilo: { t: 'La tecnología cambia las hard skills; las soft skills te ayudan a adaptarte', x: 'Cuando llega una tecnología nueva cambian las <b>hard skills</b> que se piden: aparecen técnicas y programas nuevos, y algunas tareas se automatizan. Las <b>soft skills</b> —comunicarte, trabajar en equipo, pensar con espíritu crítico, resolver problemas— te ayudan a adaptarte a esos cambios y a hacer lo que una máquina no hace: cuidar la relación con las personas. En cada caso analizarás las dos.' },
  ra: { n: 5, x: 'Desarrolla un proyecto emprendedor de innovación social y/o tecnológica aplicada en colaboración con el entorno.' },
  ce: [
    { l: 'c', x: 'Se ha reflexionado sobre la tecnología como base para el cambio del modelo productivo.', ffeoe: true }
  ],
  notaCe: 'El CE c es un criterio dualizado: se desarrolla en la fase de formación en empresa y se valora con el informe del tutor o tutora dual. Esta actividad te prepara para observar la tecnología en tu empresa y sirve como actividad sustitutoria para quien, por cualquier circunstancia, no haya podido incorporarse a ella.',
  entrega: {
    t: 'Ficha de casos y reflexión',
    x: 'Descarga «Mi cuaderno» en PDF: incluye la ficha de análisis de los dos casos, tu preparación del debate y tu reflexión individual. Entrégalo en Classroom.'
  },
  privacidad: 'Si describes una tecnología de tu empresa de formación, no incluyas datos de pacientes, clientes ni personas trabajadoras.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'claves', t: 'La tecnología cambia la forma de producir', d: 'Modelo productivo, digitalización, automatización e IA, y sus efectos.', ce: ['c'], tiempo: '1 sesión',
      intro: 'Cada gran cambio tecnológico ha transformado qué se produce, cómo se produce y qué trabajos hacen falta. Hoy ese cambio llega con los datos, la automatización y la inteligencia artificial.',
      bloques: [
        { t: 'p', x: 'El <b>modelo productivo</b> es la forma en que una economía o un sector produce bienes y servicios: qué actividades predominan, con qué tecnología y recursos se trabaja, qué empleo se genera y qué impacto tiene en las personas y en el medio ambiente. La tecnología es una de sus bases: cuando cambia, cambia todo lo demás.' },
        { t: 'flujo', rutas: [ { b: 'Grandes cambios tecnológicos', pasos: ['Máquina de vapor y mecanización', 'Electricidad y producción en cadena', 'Electrónica e informática', 'Digitalización, datos e inteligencia artificial'] } ] },
        { t: 'claves', items: [
          { ic: 'layers', b: 'Digitalización', p: { idi: 'Las imágenes, los informes y las citas pasan a ser digitales y se comparten entre centros.', afa: 'Facturas, contabilidad, archivo y trámites pasan a ser digitales y se comparten con clientes y Administraciones.' } },
          { ic: 'refresh', b: 'Automatización', p: { idi: 'Equipos y programas hacen solos tareas repetitivas: protocolos de adquisición, ajustes de dosis, citación.', afa: 'Programas que leen facturas, registran asientos, concilian bancos o envían recordatorios de cobro.' } },
          { ic: 'cpu', b: 'Inteligencia artificial', p: { idi: 'Sistemas que ayudan a detectar hallazgos, a mejorar la calidad de la imagen o a priorizar estudios urgentes. La decisión clínica sigue siendo humana.', afa: 'Sistemas que clasifican documentos, detectan anomalías o fraudes, prevén tesorería o atienden consultas sencillas.' } },
          { ic: 'globe', b: 'Trabajo en red y a distancia', p: { idi: 'Telerradiología: las imágenes se informan desde otro centro o desde casa.', afa: 'Teletrabajo, banca digital y relación telemática con la Administración.' } }
        ] },
        { t: 'h', x: 'Efectos que hay que analizar' },
        { t: 'tabla', cab: ['Dimensión', 'Preguntas clave'], filas: [
          ['Empleo', '¿Qué tareas desaparecen, cuáles cambian y cuáles nacen? ¿Quién necesita formarse (recualificación) y quién corre el riesgo de quedarse atrás?'],
          ['Sostenibilidad ambiental', '¿Ahorra papel, desplazamientos o energía? ¿Y cuánta energía consumen los centros de datos y cuántos residuos electrónicos genera?'],
          ['Sostenibilidad social', '¿Mejora el acceso y la calidad del servicio? ¿Deja fuera a alguien por la brecha digital? ¿Protege la privacidad?'],
          ['Sostenibilidad económica', '¿Aumenta la productividad? ¿Qué inversión exige? ¿Pueden asumirla las pequeñas empresas?']
        ] },
        { t: 'act', id: 'clasifica', h: '¿Qué tecnología es?', ce: ['c'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas1', t: 'clas', cats: ['Digitalización', 'Automatización', 'Inteligencia artificial', 'Trabajo en red y a distancia'], items: [
              { x: { idi: 'Las placas de rayos X en papel se sustituyen por imágenes en un archivo digital compartido.', afa: 'Las facturas en papel se sustituyen por facturas electrónicas.' }, ok: 0, fb: 'Pasar información de papel a formato digital es digitalizar.' },
              { x: { idi: 'Un programa aprende de miles de estudios y marca zonas sospechosas para que las revise el radiólogo.', afa: 'Un programa aprende de miles de pagos y avisa de movimientos que parecen fraude.' }, ok: 2, fb: 'Aprende de datos para hacer predicciones o recomendaciones: es IA.' },
              { x: { idi: 'El sistema envía solo un recordatorio de la cita a cada paciente.', afa: 'El sistema envía solo un recordatorio de pago cuando vence una factura.' }, ok: 1, fb: 'Una tarea repetitiva que se ejecuta sola según reglas fijas.' },
              { x: { idi: 'Un radiólogo de otro hospital informa por la noche los estudios urgentes.', afa: 'El equipo de contabilidad trabaja dos días a la semana desde casa.' }, ok: 3, fb: 'Se trabaja en red, desde otro lugar.' }
            ] }
          ] }
      ]
    },

    /* ---------------- PASO 2 ---------------- */
    {
      id: 'casos', t: 'Analiza dos casos', d: 'Dos casos de tu sector: qué cambia, efectos en el empleo y en la sostenibilidad.', ce: ['c'], tiempo: '1 o 2 sesiones',
      intro: 'Los casos son ficticios, pero reflejan cambios que ya están ocurriendo. Léelos con atención y completa la ficha de análisis de cada uno.',
      bloques: [
        { t: 'nota', tipo: 't', b: { idi: 'Caso A · Telerradiología en un hospital comarcal', afa: 'Caso A · Una gestoría automatiza el registro de facturas' }, x: {
          idi: 'Un hospital comarcal ficticio no tiene radiólogos de guardia por la noche. Empieza a enviar los estudios urgentes a un servicio de telerradiología que los informa a distancia. Los técnicos y técnicas siguen haciendo las pruebas en el hospital: ahora tienen que asegurar que cada estudio llega completo, con la calidad y los datos necesarios, porque nadie puede pedir «otra proyección» en persona. Se reducen los traslados de pacientes y los informes nocturnos llegan antes, pero el sistema depende de una buena conexión, de proteger los datos de salud y de coordinarse con profesionales que no se conocen.',
          afa: 'Una gestoría ficticia de diez personas recibe cada mes miles de facturas de sus clientes. Instala un programa que lee las facturas, propone el asiento contable y lo registra si cumple unas reglas. Las dos personas que antes tecleaban facturas pasan a revisar las que el sistema no reconoce, a resolver incidencias y a asesorar a los clientes. Se ahorra tiempo y papel, pero hay que formar al equipo, revisar los errores que comete el programa cuando una factura es distinta y proteger los datos de los clientes.' } },
        { t: 'act', id: 'casoA', h: { idi: 'Ficha de análisis · Caso A: telerradiología', afa: 'Ficha de análisis · Caso A: automatización de facturas' }, ce: ['c'], modo: 'Individual o en pareja · 25 min',
          campos: [
            { k: 'a_tec', t: 'area', l: '¿Qué tecnología se incorpora y qué tipo es (digitalización, automatización, IA, trabajo en red)?', rows: 2 },
            { k: 'a_proc', t: 'area', l: '¿Qué cambia en el proceso de trabajo?', rows: 3 },
            { k: 'a_empleo', t: 'area', l: 'Efectos en el empleo: tareas que desaparecen, que cambian y que nacen', rows: 3 },
            { k: 'a_sost', t: 'area', l: 'Efectos en la sostenibilidad: ambiental, social y económica', rows: 3 },
            { k: 'a_riesgo', t: 'area', l: 'Riesgos y cómo reducirlos', rows: 3 },
            { k: 'a_hard', t: 'area', l: 'Hard skills nuevas que necesitan las personas que trabajan allí', rows: 2 },
            { k: 'a_soft', t: 'area', l: 'Soft skills que ganan importancia con este cambio, y por qué', rows: 2 }
          ] },
        { t: 'nota', tipo: 't', b: { idi: 'Caso B · Inteligencia artificial de apoyo en una clínica de diagnóstico', afa: 'Caso B · Facturación electrónica y cobros digitales en una pyme' }, x: {
          idi: 'Una clínica privada ficticia incorpora un programa de inteligencia artificial que analiza las radiografías de tórax y marca posibles hallazgos para que el radiólogo los revise primero. La decisión final sigue siendo del médico. El programa solo funciona bien con imágenes de buena calidad, así que el posicionamiento y la técnica del personal técnico ganan importancia. La clínica crea un puesto para el control de calidad de las imágenes y de los datos. Algunas personas temen que la máquina las sustituya; otras ven que los estudios urgentes se priorizan mejor. Hay que vigilar los errores del sistema, que no se confíe ciegamente en él y que cumpla la normativa de productos sanitarios y de IA.',
          afa: 'Una pyme ficticia de distribución pasa a emitir todas sus facturas en formato electrónico, con un programa de facturación que cumple los nuevos requisitos de la Agencia Tributaria, y ofrece a sus clientes el pago con enlace y la domiciliación digital. Se reducen el papel y los retrasos en los cobros, y la contabilidad está al día casi en tiempo real. Pero algunos clientes mayores o pequeños comercios tienen dificultades con lo digital, hay que reforzar la ciberseguridad ante fraudes y suplantaciones, y el personal administrativo necesita formación en el nuevo sistema.' } },
        { t: 'act', id: 'casoB', h: { idi: 'Ficha de análisis · Caso B: IA de apoyo al diagnóstico', afa: 'Ficha de análisis · Caso B: facturación electrónica y cobros digitales' }, ce: ['c'], modo: 'Individual o en pareja · 25 min',
          campos: [
            { k: 'b_tec', t: 'area', l: '¿Qué tecnología se incorpora y qué tipo es (digitalización, automatización, IA, trabajo en red)?', rows: 2 },
            { k: 'b_proc', t: 'area', l: '¿Qué cambia en el proceso de trabajo?', rows: 3 },
            { k: 'b_empleo', t: 'area', l: 'Efectos en el empleo: tareas que desaparecen, que cambian y que nacen', rows: 3 },
            { k: 'b_sost', t: 'area', l: 'Efectos en la sostenibilidad: ambiental, social y económica', rows: 3 },
            { k: 'b_riesgo', t: 'area', l: 'Riesgos y cómo reducirlos', rows: 3 },
            { k: 'b_hard', t: 'area', l: 'Hard skills nuevas que necesitan las personas que trabajan allí', rows: 2 },
            { k: 'b_soft', t: 'area', l: 'Soft skills que ganan importancia con este cambio, y por qué', rows: 2 }
          ] },
        { t: 'act', id: 'comparar', h: 'Comparo los dos casos', ce: ['c'], modo: 'Individual · 10 min',
          campos: [
            { k: 'comp', t: 'area', l: '¿Qué tienen en común los dos casos? ¿En cuál crees que el cambio del modelo productivo es más profundo y por qué?', min: 50, rows: 4 }
          ] },
        { t: 'act', id: 'caso-propio', h: 'Un tercer caso: lo que ves en tu empresa', ce: ['c'], modo: 'Opcional · durante la formación en empresa',
          x: '<p>Si estás en la fase de formación en empresa, describe una tecnología que hayas visto allí y cómo ha cambiado el trabajo. Sin datos de pacientes, clientes ni personas trabajadoras.</p>',
          campos: [
            { k: 'p_tec', t: 'area', l: 'Tecnología y qué cambia', rows: 3, opc: true },
            { k: 'p_efectos', t: 'area', l: 'Efectos en el empleo y en la sostenibilidad', rows: 3, opc: true }
          ] }
      ]
    },

    /* ---------------- PASO 3 ---------------- */
    {
      id: 'debate', t: 'Debate guiado', d: 'Prepara argumentos con pruebas, debate con respeto y escucha al otro lado.', ce: ['c'], tiempo: '1 sesión',
      intro: 'Un buen debate no consiste en ganar, sino en pensar mejor. Tendrás que defender una postura con argumentos y pruebas, y escuchar las del otro equipo.',
      bloques: [
        { t: 'nota', tipo: 'info', b: 'Moción del debate', x: { idi: '«La inteligencia artificial y la digitalización crearán en la imagen médica más oportunidades de empleo de calidad de las que eliminarán».', afa: '«La automatización y la inteligencia artificial crearán en la gestión administrativa y financiera más oportunidades de empleo de calidad de las que eliminarán».' } },
        { t: 'tabla', cab: ['Fase', 'Tiempo', 'Qué se hace'], filas: [
          ['Preparación', '15 min', 'Cada equipo prepara tres argumentos con pruebas y piensa qué dirá el otro equipo.'],
          ['Exposición inicial', '2 min por equipo', 'Cada equipo presenta su postura y sus argumentos principales.'],
          ['Refutación', '1 min por equipo', 'Cada equipo responde a los argumentos del otro.'],
          ['Conclusión', '1 min por equipo', 'Cada equipo resume por qué su postura es más sólida.'],
          ['Puesta en común', '10 min', 'Toda la clase comenta qué argumentos han convencido más y por qué.']
        ] },
        { t: 'lista', x: 'Normas del debate:', items: ['Se critican las ideas, nunca a las personas.', 'Cada argumento lleva una prueba: un dato con fuente, un caso o un ejemplo.', 'Se respeta el turno y el tiempo; la moderación da la palabra.', 'Escucha activa: antes de refutar, resume lo que ha dicho el otro equipo.'] },
        { t: 'act', id: 'prepara', h: 'Mi preparación', ce: ['c'], modo: 'En equipo · 15 min',
          campos: [
            { k: 'postura', t: 'radio', l: 'Mi equipo defiende', ops: ['A favor de la moción', 'En contra de la moción'] },
            { k: 'args', t: 'filas', l: 'Nuestros argumentos', item: 'Argumento', min: 3, max: 5, cols: [
              { k: 'arg', l: 'Argumento', t: 'area', ancho: true },
              { k: 'prueba', l: 'Prueba: dato, caso o ejemplo' },
              { k: 'fuente', l: 'Fuente', opc: true }
            ] },
            { k: 'contra', t: 'area', l: '¿Qué argumento crees que usará el otro equipo y cómo le responderás?', rows: 3 },
            { t: 'crono', id: 'expo', min: 2, l: 'Dos minutos para la exposición inicial.' }
          ] },
        { t: 'act', id: 'despues', h: 'Después del debate', ce: ['c'], modo: 'Individual · 10 min',
          campos: [
            { k: 'otro', t: 'area', l: 'El argumento del otro equipo que más te ha hecho pensar, y por qué', min: 30, rows: 3 },
            { k: 'cambia', t: 'area', l: '¿Ha cambiado en algo tu opinión? Explica en qué y por qué, o por qué no.', min: 30, rows: 3 }
          ] }
      ]
    },

    /* ---------------- PASO 4 ---------------- */
    {
      id: 'reflexion', t: 'Mi reflexión', d: 'Tu reflexión escrita sobre la tecnología como base del cambio del modelo productivo.', ce: ['c'], tiempo: '1 sesión',
      intro: 'Es el momento de ordenar todo lo que has analizado y debatido en un texto propio.',
      bloques: [
        { t: 'act', id: 'texto', h: 'Reflexión individual', ce: ['c'], modo: 'Individual · 40 min',
          x: '<p>Escribe un texto de unas 300 palabras que responda a estas preguntas, con tus propias palabras y ejemplos de los casos, del debate o de tu empresa:</p><ol><li>¿Qué tecnología crees que transformará más tu profesión en los próximos años?</li><li>¿Cómo puede ayudar esa tecnología a que tu sector sea más sostenible, y qué riesgos tiene?</li><li>¿Qué efectos tendrá en el empleo: qué tareas cambiarán y qué perfiles se necesitarán?</li><li>¿Qué competencias necesitarás tú y cómo vas a conseguirlas?</li><li>¿Cuál es tu postura personal sobre la tecnología como base del cambio del modelo productivo?</li><li>¿Qué hard skills nuevas tendrás que aprender y qué soft skills te ayudarán a adaptarte a esos cambios?</li></ol>',
          campos: [
            { k: 'reflex', t: 'area', l: 'Mi reflexión', min: 250, rows: 14 }
          ] },
        { t: 'act', id: 'proyecto', h: 'Y en nuestro proyecto…', ce: ['c'], modo: 'Individual · 10 min',
          campos: [
            { k: 'proy', t: 'area', l: '¿Qué tecnología podría usar vuestro proyecto social y sostenible y qué impacto tendría en las personas y en el medio ambiente?', min: 40, rows: 3 }
          ] },
        { t: 'act', id: 'test', h: 'Comprueba lo que sabes', ce: ['c'], modo: 'Individual · 10 min',
          campos: [
            { k: 'test1', t: 'test', items: [
              { q: 'El modelo productivo de un sector incluye…', ops: ['Solo las máquinas que se usan', 'Qué se produce, con qué tecnología y recursos, qué empleo genera y qué impacto tiene', 'Solo el número de empresas', 'Solo los salarios'], ok: 1, fb: 'Es la forma completa de producir de una economía o de un sector.' },
              { q: 'Un programa que registra solo las facturas siguiendo unas reglas fijas es un ejemplo de…', ops: ['Automatización', 'Telerradiología', 'Economía circular', 'Teletrabajo'], ok: 0, fb: 'Ejecuta tareas repetitivas según reglas.' },
              { q: '¿Cuál es un riesgo de confiar ciegamente en un sistema de inteligencia artificial?', ops: ['Que trabaje demasiado rápido', 'Que sus errores o sesgos pasen desapercibidos', 'Que consuma papel', 'Que no se pueda apagar'], ok: 1, fb: 'Las personas deben supervisar y poder corregir sus resultados.' },
              { q: 'La recualificación consiste en…', ops: ['Cambiar de empresa', 'Formarse para nuevas tareas cuando la tecnología cambia el puesto', 'Cobrar un plus por usar ordenador', 'Repetir un curso'], ok: 1, fb: 'Es clave para que el cambio tecnológico no deje a nadie atrás.' },
              { q: 'Desde el punto de vista ambiental, la digitalización…', ops: ['Siempre reduce el impacto', 'Puede ahorrar papel y desplazamientos, pero también consume energía y genera residuos electrónicos', 'No tiene ningún efecto', 'Solo afecta a las grandes empresas'], ok: 1, fb: 'Hay que valorar los dos lados.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['c'], modo: 'Individual · 10 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica de la actividad', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], cierre: 'Revisa tu reflexión con el criterio que menos has valorado.', crit: [
              { c: 'Análisis de los casos', d: ['Describo los casos sin analizarlos', 'Analizo algunos efectos', 'Analizo el cambio del proceso, el empleo, la sostenibilidad y los riesgos de los dos casos', 'Además, comparo los casos y saco conclusiones propias'] },
              { c: 'Argumentación en el debate', d: ['Opiniones sin pruebas', 'Argumentos con alguna prueba', 'Tres argumentos con pruebas y respuesta a los del otro equipo', 'Además, reconozco los buenos argumentos del otro lado'] },
              { c: 'Reflexión sobre la tecnología y el modelo productivo', d: ['Reflexión muy general o copiada', 'Reflexión con algunas ideas propias', 'Reflexión completa que relaciona tecnología, empleo y sostenibilidad en mi sector', 'Además, concreto las competencias que necesitaré y cómo conseguirlas'] }
            ] }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.ontsi.es', x: 'Observatorio Nacional de Tecnología y Sociedad (ONTSI)', d: 'informes sobre la digitalización en España' },
    { u: 'https://digital-strategy.ec.europa.eu/es/policies/regulatory-framework-ai', x: 'Comisión Europea: marco regulador de la inteligencia artificial' },
    { u: 'https://aesia.digital.gob.es', x: 'Agencia Española de Supervisión de la Inteligencia Artificial' },
    { u: 'https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu.html', x: 'Agencia Tributaria: sistemas informáticos de facturación (Verifactu)', d: 'requisitos de los programas de facturación (caso B de AFA)' }
  ],

  docente:
    '<p><b>Módulo y unidad:</b> IPE II, UD 7 «El proyecto social y sostenible». RA 5, CE c. Sirve para 2.º de Imagen para el Diagnóstico y Medicina Nuclear y para 2.º de Administración y Finanzas.</p>' +
    '<p><b>Hard skills y soft skills:</b> cada ficha de análisis separa las hard skills nuevas que exige la tecnología y las soft skills que ganan importancia, y la reflexión del paso 4 incluye una pregunta sobre ambas.</p>' +
    '<p><b>Criterio dualizado:</b> el CE c se desarrolla en la fase de formación en empresa y se valora con el informe del tutor o tutora dual. Esta actividad sirve como preparación y como actividad sustitutoria para quien no haya podido incorporarse a la empresa.</p>' +
    '<p><b>Evidencias que genera:</b> la ficha de análisis de dos casos, la preparación del debate y la reflexión escrita individual.</p>' +
    '<p><b>Relación con la programación:</b> desarrolla el informe sobre la tecnología como motor de cambio (IA, telerradiología y digitalización de la imagen, en IDI; digitalización, IA y automatización en la gestión administrativa, en AFA) y conecta con la presentación del proyecto.</p>' +
    '<p><b>Instrumentos sugeridos:</b> la rúbrica del paso 4 y el PDF como pieza del portfolio. Los casos son ficticios y no incluyen datos ni cifras de empresas reales.</p>'
};
