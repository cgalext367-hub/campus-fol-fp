/* Módulo 1 · Autoconocimiento y objetivo profesional */
BAE.mod({
  n: 1, bloque: 1, escena: 'm1', min: 55, ce: ['c', 'd'], piezas: [1, 2],
  titulo: 'Autoconocimiento y objetivo profesional', corto: 'Autoconocimiento', lema: '¿Qué ofreces y qué buscas?',
  desc: 'De tus intereses y competencias a un objetivo realista y un perfil que te presente bien.', act: 'Brújula profesional',
  arranque: {
    quien: 'ivan', capT: 'qué ofreces y qué buscas',
    html: '<p>Iván y su compañera Sara terminaron el mismo ciclo de Administración y Finanzas. Sara tenía claro que quería trabajar en el área de personal de una empresa mediana, con horario de mañana, y se preparó para eso: adaptó su CV, eligió dónde enviarlo y sabía contar qué había hecho en sus prácticas. Iván mandó el mismo currículum «a todo lo que salía».</p><p>Pasadas unas semanas, Sara había hecho tres entrevistas. Iván, ninguna. Tenían el mismo título y notas parecidas.</p>',
    q: '¿Qué tenía Sara que no tenía Iván?',
    capsula: [
      { pic: 'esc:m1', t: 'Antes de buscar trabajo hay una pregunta que casi nadie se hace: ¿qué ofrezco yo y qué estoy buscando?' },
      { pic: 'info:perfil', t: 'Tu objetivo profesional está donde se cruzan tres cosas: lo que te interesa, lo que sabes hacer y lo que se necesita en el mercado.' },
      { pic: 'av:javier', t: 'Javier trabajó diez años en la construcción y ahora estudia cocina. ¿Empieza de cero? No: organizarse, cumplir plazos y trabajar con seguridad vienen con él.' },
      { pic: 'av:lucia', t: 'Lucía no tiene experiencia laboral, pero tiene formación en empresa, voluntariado y todo un ciclo de competencias. Le falta nombrarlas y demostrarlas.' },
      { pic: 'esc:dossier', t: 'En este módulo escribirás tu perfil y tu objetivo profesional: las dos primeras piezas de tu dossier.' }]
  },
  objetivos: [
    'Identificar tus intereses, motivaciones y expectativas, y ordenarlos por prioridad.',
    'Distinguir tus competencias técnicas y personales, y aportar una prueba de cada una.',
    'Relacionar lo que has aprendido en tu ciclo y fuera de clase con lo que piden las empresas.',
    'Formular un objetivo profesional concreto y realista, con una alternativa.',
    'Redactar un perfil profesional breve que te sirva para el CV, la carta y las redes.'],
  aprende: [
    { t: 'Conocerse profesionalmente', fig: 'esc:m1', cap: 'Ordenar lo que sabes de ti es el primer paso de la búsqueda.',
      html: '<p>Conocerse profesionalmente no es hacer un test de personalidad. Es tener respuestas claras a tres preguntas: <b>qué te interesa</b>, <b>qué sabes hacer</b> y <b>qué estás buscando</b>.</p><p>Esas respuestas se notan en todo lo que haces después. Deciden a qué ofertas te presentas, qué destacas en tu currículum y cómo respondes cuando en una entrevista te dicen «háblame de ti». Quien no se conoce suele responder con generalidades, y las generalidades no convencen a nadie.</p><p>Además, conocerte te protege: te ayuda a decir que no a lo que no encaja contigo y a no tomarte cada rechazo como algo personal.</p>',
      piensa: { q: '¿Puedes contestar ahora mismo a las tres preguntas en una frase cada una?', a: 'Si te cuesta, es normal: casi nadie lo ha pensado por escrito. Al final de este módulo tendrás las tres respuestas redactadas en tu dossier.' } },
    { t: 'Intereses, motivaciones y expectativas',
      html: '<p>Son tres cosas distintas y conviene no mezclarlas:</p><ul><li><b>Intereses:</b> las actividades que te atraen. Por ejemplo, trabajar con las manos, con personas, con datos o con ordenadores.</li><li><b>Motivaciones:</b> por qué quieres trabajar. Pueden ser la estabilidad, aprender, ayudar a otras personas, ganar autonomía o el sueldo. Todas son legítimas.</li><li><b>Expectativas:</b> lo que esperas del puesto: horario, lugar, ambiente, salario, posibilidades de crecer.</li></ul><p>Las expectativas hay que contrastarlas con la realidad del sector. Si esperas teletrabajar como técnico de cuidados de enfermería, vas a chocar con la naturaleza del trabajo.</p><p>Y hay que <b>priorizar</b>. Ningún empleo lo cumple todo, sobre todo el primero. Saber qué es innegociable para ti y en qué puedes ceder te permite decidir rápido y sin arrepentirte.</p>',
      piensa: { q: 'Te ofrecen un puesto que te encanta, pero con horario de tarde, y tú preferías mañana. ¿Lo aceptas?', a: 'Depende de tu orden de prioridades. Si el horario no es innegociable (por ejemplo, porque no estudias por las mañanas), un puesto que te interesa y te da experiencia puede compensar. Lo importante es decidirlo con criterio, no por impulso.' } },
    { t: 'Competencias técnicas y personales',
      html: '<p>Una competencia es la capacidad de hacer algo bien en una situación real. Se distinguen dos grandes tipos:</p><ul><li><b>Técnicas:</b> propias de tu profesión. Colocar a un paciente para una radiografía, diagnosticar una avería, programar una web accesible, preparar una nómina o cocinar para cien personas.</li><li><b>Personales o transversales:</b> sirven en cualquier puesto. Comunicarte, organizarte, trabajar en equipo, resolver problemas, adaptarte o aprender rápido.</li></ul><p>Las empresas valoran las dos. Las técnicas suelen decidir si entras en la preselección; las personales, muchas veces, si te eligen.</p><p>La regla de oro: <b>las competencias se demuestran, no se declaran</b>. «Sé trabajar en equipo» no convence. «En el proyecto final coordiné a cuatro compañeros y entregamos antes de plazo» sí. Por eso, cada competencia que escribas debería ir con una prueba.</p>',
      rig: { tipo: 'buena', x: 'Fórmula útil: competencia + situación concreta + resultado.' } },
    { t: 'Lo que te llevas de la FP (y de fuera de clase)',
      html: '<p>Tu ciclo no es solo un título: es un conjunto de competencias profesionales que están definidas oficialmente en el perfil de tu título. Léelo: te dará vocabulario profesional para tu CV y tus entrevistas.</p><p>Además, los ciclos de grado medio y superior incluyen un periodo de <b>formación en empresa</b>. Es experiencia real en un puesto de trabajo y debe aparecer en tu currículum con lo que hiciste y aprendiste, no solo con el nombre del centro.</p><p>Y fuera de clase también se aprenden competencias: un trabajo de verano, el voluntariado, entrenar a un equipo infantil, organizar un viaje de grupo, un proyecto personal o ayudar en un negocio familiar. No son «experiencia laboral», pero sí son <b>pruebas</b> de lo que sabes hacer.</p>',
      rig: { tipo: 'norma', x: 'La Ley de FP establece que los ciclos de grado medio y superior incluyen una fase de formación en empresa.', f: [{ t: 'Ley Orgánica 3/2022 (BOE)', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-5139' }] } },
    { t: 'Del título a los puestos de trabajo',
      html: '<p>Cada título de FP está pensado para unas ocupaciones concretas. Conocerlas amplía tus opciones: quizá solo pensabas en un tipo de puesto y tu título te abre cinco.</p><p>Por ejemplo, alguien de Administración y Finanzas no solo puede ser administrativo: también puede trabajar en contabilidad, en gestión de personal, en atención a clientes de una entidad financiera o en la administración de una clínica. Alguien de Electromecánica puede trabajar en talleres, pero también en concesionarios, flotas de transporte o empresas de maquinaria.</p><p>Para relacionar tu formación con oportunidades reales, combina dos fuentes: la ficha de tu título (qué puedes hacer) y las ofertas y datos del mercado (qué se está pidiendo). Lo verás a fondo en el módulo 2.</p>',
      rig: { tipo: 'recom', x: 'En la ficha de cada título encontrarás su perfil profesional y sus salidas.', f: [{ t: 'TodoFP', u: 'https://www.todofp.es/orientacion-profesional.html' }] } },
    { t: 'Fortalezas y aspectos que mejorar',
      html: '<p>Un diagnóstico honesto tiene dos columnas. En la primera, tus <b>fortalezas</b>: lo que haces bien y puedes demostrar. En la segunda, los <b>aspectos que mejorar</b>: lo que te falta para el puesto que buscas.</p><p>La clave está en la segunda columna. Un aspecto que mejorar sin un plan es solo una queja. Con un plan se convierte en un argumento: «Mi nivel de inglés es básico; estoy haciendo un curso y en tres meses quiero tener un B1».</p><p>Mira también fuera de ti: qué <b>oportunidades</b> hay en tu entorno (un sector que crece, una bolsa de empleo abierta, un contacto) y qué <b>dificultades</b> (poca oferta en tu zona, mucha competencia). Fortalezas, mejoras, oportunidades y dificultades: con esos cuatro cuadros ya tienes un mapa.</p>',
      piensa: { q: '¿Cómo contarías en una entrevista un aspecto que tienes que mejorar?', a: 'Nombrándolo sin dramatizar, explicando qué estás haciendo para mejorarlo y, si puedes, mostrando un avance. Evita los falsos defectos («soy demasiado perfeccionista»): se notan.' } },
    { t: 'Un objetivo profesional realista',
      html: '<p>Un buen objetivo profesional responde a cinco preguntas:</p><ul><li><b>Qué puesto</b> o tipo de puestos buscas.</li><li><b>En qué sector</b> o tipo de empresa.</li><li><b>Dónde:</b> tu zona, cuánto estás dispuesto a desplazarte, si aceptas teletrabajo o irte fuera.</li><li><b>Cuándo:</b> en qué plazo.</li><li><b>Con qué condiciones</b> mínimas: jornada, tipo de contrato, horario.</li></ul><p>Realista quiere decir coherente con tu formación y con lo que pide el mercado de tu zona. No quiere decir conformista: puedes apuntar alto si tienes un camino para llegar.</p><p>Y siempre con un <b>plan B</b>: un puesto alternativo, cercano, que también te acerque a tu meta. Tener alternativa evita la parálisis cuando el plan A tarda.</p>',
      rig: { tipo: 'buena', x: 'Escribe el objetivo en una frase y revísalo cada mes.' } },
    { t: 'Tu perfil profesional en cinco líneas',
      html: '<p>El perfil profesional es un texto breve (entre tres y cinco líneas) que dice <b>quién eres profesionalmente, qué sabes hacer y qué aportas o buscas</b>. Lo usarás en muchos sitios: al principio del CV, en la carta de presentación, en el extracto de tus redes profesionales y para responder a «háblame de ti».</p><p>Un esquema que funciona:</p><ol><li>Tu título o tu perfil («Técnica en Cuidados Auxiliares de Enfermería…»).</li><li>Dos o tres competencias con una prueba («…con formación en empresa en una residencia, donde apoyé…»).</li><li>Lo que buscas o lo que aportas («…busco incorporarme a un centro de día, donde aportar…»).</li></ol><p>Evita las frases que podría firmar cualquiera, como «persona responsable y con ganas de aprender». Si no lo demuestras, sobra.</p>' }],
  esquema: {
    t: 'Dónde está tu objetivo profesional', info: 'perfil',
    pie: 'Si solo miras lo que te interesa, te puedes estrellar con el mercado. Si solo miras el mercado, puedes acabar en un trabajo que no soportas. El objetivo sale del cruce de los tres círculos.',
    lectura: ['Lo que te interesa: intereses, valores y motivaciones.', 'Lo que sabes hacer: competencias técnicas y personales, con pruebas.', 'Lo que se necesita: ofertas y sectores con empleo en tu zona.', 'En el centro, donde se cruzan los tres: tu objetivo profesional.']
  },
  ejemplos: [
    { quien: 'javier', t: 'Javier traduce su experiencia', html: '<p>Javier pensaba que sus diez años en la construcción no servían para la cocina. Al hacer su inventario descubrió que sí: trabajar con plazos ajustados, coordinarse con otros oficios, cumplir normas de seguridad y aguantar jornadas exigentes son competencias que una cocina profesional valora.</p>',
      ab: ['«Peón de la construcción durante diez años.»', '«Diez años en obra: trabajo con plazos ajustados, coordinación con otros oficios y cumplimiento estricto de normas de seguridad, que ahora aplico a la higiene y la prevención en cocina.»'] },
    { quien: 'lucia', t: 'Lucía, sin experiencia… o no tanto', html: '<p>Lucía escribió «No tengo experiencia» en su primer borrador. Al repasar lo que había hecho encontró tres pruebas de sus competencias: la formación en empresa, el voluntariado y un curso.</p>',
      ab: ['«No tengo experiencia laboral.»', '«Formación en empresa en una residencia: apoyo en la higiene y la movilización de residentes junto al equipo de enfermería. Voluntaria los sábados en un comedor social. Curso de primeros auxilios.»'] },
    { quien: 'malak', t: 'Malak concreta su objetivo', html: '<p>Malak empezó con un objetivo tan amplio que no le servía para decidir nada. Lo reescribió respondiendo a las cinco preguntas, y añadió una alternativa.</p>',
      ab: ['«Algo de informática, en cualquier sitio.»', '«Desarrolladora web júnior en una empresa de software o una agencia digital, en teletrabajo o en Málaga, en los próximos seis meses. Alternativa: soporte técnico en una empresa tecnológica mientras me especializo en accesibilidad web.»'] }],
  practica: {
    intro: 'Tres casos para aplicar lo que has visto antes de hacer tu propio diagnóstico.',
    items: [
      { tipo: 'motivo', q: 'Iván escribe en su perfil: «Soy muy responsable y trabajador». ¿Qué le aconsejas?',
        opciones: [
          { t: 'Que lo sustituya por un hecho que lo demuestre, por ejemplo: «Tres veranos como reponedor; el último, encargado de abrir la tienda».', ok: true, fb: 'Un hecho comprobable dice mucho más que un adjetivo.' },
          { t: 'Que lo borre: en un perfil no se habla de cualidades personales.', fb: 'Sí se puede hablar de cualidades, pero demostrándolas. Borrarlas sin más le hace perder información útil.' },
          { t: 'Que añada más cualidades para que el perfil sea más completo.', fb: 'Más adjetivos sin pruebas no lo hacen más creíble; lo hacen más genérico.' },
          { t: 'Que lo deje así: es lo que buscan todas las empresas.', fb: 'Precisamente porque todo el mundo lo escribe, no le diferencia de nadie.' }],
        motivos: [
          { t: 'Las cualidades se creen cuando se apoyan en hechos.', ok: true, fb: 'Esa es la clave de todo el módulo: demostrar, no declarar.' },
          { t: 'Los adjetivos están prohibidos en los currículums.', fb: 'No hay ninguna norma que lo prohíba; es una cuestión de eficacia.' },
          { t: 'Así el perfil ocupa más espacio.', fb: 'La longitud no es el objetivo; el perfil debe ser breve.' }] },
      { tipo: 'clasifica', q: 'Clasifica cada competencia: ¿técnica (de la profesión) o personal (sirve en cualquier puesto)?', cats: ['Técnica', 'Personal'],
        items: [
          { t: 'Colocar a un paciente para una radiografía de tórax.', c: 0, fb: 'Es propia del título de Imagen para el Diagnóstico.' },
          { t: 'Calmar a un cliente que llega enfadado.', c: 1, fb: 'Es comunicación y gestión de emociones: sirve en cualquier puesto de cara al público.' },
          { t: 'Preparar una nómina con un programa de gestión.', c: 0, fb: 'Es una competencia técnica del área administrativa.' },
          { t: 'Organizar tu trabajo cuando llegan varias urgencias a la vez.', c: 1, fb: 'Es organización y priorización, transversal a cualquier profesión.' },
          { t: 'Diagnosticar una avería en el sistema de frenos.', c: 0, fb: 'Es propia de la electromecánica de vehículos.' },
          { t: 'Pedir ayuda a tiempo cuando algo te supera.', c: 1, fb: 'Saber cuándo pedir ayuda es una competencia personal muy valorada, sobre todo al empezar.' }] },
      { tipo: 'escribe', q: 'Reescribe este objetivo para que sea concreto: «Quiero trabajar de lo mío cuanto antes».', pistas: 'Usa tu ciclo o inventa uno. Incluye el puesto, el sector, la zona y el plazo.',
        checks: [{ re: 'tecnic|auxiliar|desarroll|administra|cocin|mecanic|electromec|puesto|enfermer|programad|recepcion|contab', si: 'Indicas un puesto o una ocupación.', no: 'Falta el puesto: ¿de qué quieres trabajar exactamente?' },
          { re: 'teletrabajo|provincia|ciudad|zona|cerca|comarca|andalucia|jaen|linares|madrid|malaga|sevilla|granada|cordoba|en mi pueblo|alrededor|km', si: 'Indicas una zona.', no: 'Falta el dónde: ¿en qué zona o en qué modalidad?' },
          { re: 'mes|año|ano|semana|plazo|verano|antes de|despues de', si: 'Indicas un plazo.', no: 'Falta el cuándo: ponle un plazo.' }],
        modelo: '«Técnico en Electromecánica de Vehículos en un taller o concesionario de la comarca, a menos de 30 km de casa, en los próximos tres meses. Alternativa: mantenimiento de vehículos en una empresa de transporte.»' }]
  },
  actividad: {
    intro: 'Tu diagnóstico personal en cinco pasos. Al final tendrás las piezas 1 y 2 de tu dossier: tu perfil y tu objetivo profesional.',
    partes: [{ tipo: 'brujula', t: 'Brújula profesional' }]
  },
  sintesis: {
    ideas: [
      { ic: 'compass', t: 'Conocerte es responder tres preguntas: <b>qué te interesa, qué sabes hacer y qué buscas</b>.' },
      { ic: 'list', t: 'Intereses, motivaciones y expectativas son distintos: <b>ordénalos por prioridad</b>.' },
      { ic: 'tick', t: 'Las competencias <b>se demuestran con hechos</b>, no se declaran con adjetivos.' },
      { ic: 'book', t: 'La formación en empresa, el voluntariado y tus proyectos son <b>pruebas válidas</b>.' },
      { ic: 'target', t: 'Un objetivo útil dice <b>qué, dónde, cuándo y con qué condiciones</b>, y tiene un plan B.' },
      { ic: 'user', t: 'Tu perfil profesional, en <b>tres a cinco líneas</b>, te servirá para el CV, la carta y la entrevista.' }],
    auto: ['Sé decir qué me interesa y qué es innegociable para mí.', 'Puedo nombrar tres competencias mías con una prueba cada una.', 'Tengo un objetivo profesional escrito, con plazo y zona.', 'Tengo un perfil profesional que podría leer en voz alta en una entrevista.']
  },
  comprueba: [
    { tipo: 'elige', q: 'Nadia disfruta con la técnica y con el trato a pacientes, y valora mucho la estabilidad. ¿Qué objetivo es más coherente con su perfil?', repasa: 'Aprende · tarjetas 2 y 7',
      opciones: [
        { t: 'Técnica de radiodiagnóstico en un hospital o clínica de la provincia, en los próximos seis meses; y apuntarse a la bolsa de empleo del servicio de salud.', ok: true, fb: 'Recoge su interés, su motivación (estabilidad, que la bolsa pública puede aportar a medio plazo) y es concreto.' },
        { t: 'Cualquier empleo bien pagado, de lo que sea, lo antes posible.', fb: 'Ignora sus intereses y su formación, y no es concreto.' },
        { t: 'Abrir su propia clínica de diagnóstico por imagen el año que viene.', fb: 'Es poco realista para empezar y no encaja con su preferencia por la estabilidad.' },
        { t: 'Técnica de radiodiagnóstico, en cualquier parte del mundo y con cualquier condición.', fb: 'Es su profesión, pero sin zona ni condiciones el objetivo no le ayuda a decidir.' }] },
    { tipo: 'vf', q: '¿Verdadero o falso?', repasa: 'Aprende · tarjetas 3 y 4',
      items: [
        { t: 'Si no has tenido un contrato de trabajo, no tienes ninguna competencia que demostrar.', v: false, fb: 'La formación en empresa, el voluntariado, los proyectos o los trabajos ocasionales también demuestran competencias.' },
        { t: 'Las competencias personales pueden ser decisivas para que te elijan entre varias personas con la misma formación.', v: true, fb: 'Cuando la parte técnica está igualada, suelen marcar la diferencia.' },
        { t: 'Un aspecto que mejorar es mejor ocultarlo siempre.', v: false, fb: 'Mejor nombrarlo con un plan para mejorarlo: así se convierte en un argumento a tu favor.' },
        { t: 'Las expectativas conviene contrastarlas con la realidad del sector.', v: true, fb: 'Así evitas frustraciones y eliges ofertas que de verdad encajan.' }] },
    { tipo: 'detecta', q: 'Este es el perfil profesional que ha escrito Samuel. ¿Qué frases debería cambiar?', repasa: 'Aprende · tarjeta 8',
      frases: [
        { t: 'Técnico en Electromecánica de Vehículos Automóviles.', fb: 'Correcto: empieza diciendo quién es profesionalmente.' },
        { t: 'Soy una persona responsable, dinámica y con muchas ganas de aprender.', mal: true, fb: 'Son adjetivos sin pruebas que podría escribir cualquiera.' },
        { t: 'En mi formación en empresa diagnostiqué y reparé averías eléctricas en vehículos híbridos bajo la supervisión del jefe de taller.', fb: 'Muy bien: competencia técnica con una prueba concreta.' },
        { t: 'Me gustaría encontrar trabajo de lo que sea.', mal: true, fb: 'Contradice todo lo anterior y muestra falta de objetivo.' },
        { t: 'Busco incorporarme a un taller de la comarca donde aportar mi experiencia con vehículos híbridos.', fb: 'Bien: dice lo que busca y lo que aporta.' }] },
    { tipo: 'ordena', q: 'Ordena los pasos para llegar a un objetivo profesional sólido.', repasa: 'Aprende · tarjeta 7',
      pasos: ['Identificar tus intereses, motivaciones y expectativas.', 'Hacer inventario de tus competencias, con pruebas.', 'Contrastar con lo que pide el mercado de tu zona.', 'Formular el objetivo: qué, dónde, cuándo y con qué condiciones.', 'Definir una alternativa (plan B).'],
      cierre: 'Primero miras hacia dentro, después hacia fuera, y al final decides.' },
    { tipo: 'motivo', q: 'Javier va a enviar su CV a un restaurante. ¿Qué hace con sus diez años en la construcción?', repasa: 'Ejemplos · Javier',
      opciones: [
        { t: 'Los incluye, destacando las competencias que sirven en cocina.', ok: true, fb: 'Es experiencia real y tiene competencias transferibles.' },
        { t: 'Los quita: no tienen nada que ver con la cocina.', fb: 'Dejaría un hueco de diez años sin explicar y perdería competencias valiosas.' },
        { t: 'Los pone tal cual, con la lista de tareas de obra.', fb: 'Sin traducirlos al nuevo sector, el seleccionador no verá qué le aportan.' }],
      motivos: [
        { t: 'Las competencias transferibles son pruebas válidas para un sector nuevo.', ok: true, fb: 'Exacto: lo que importa es lo que demuestran, no el sector donde lo aprendió.' },
        { t: 'Cuanto más largo el CV, mejor.', fb: 'No: se trata de seleccionar lo que aporta.' },
        { t: 'Es obligatorio poner toda la vida laboral en el currículum.', fb: 'No es obligatorio; el CV es un documento de presentación, no un registro oficial.' }] }]
});
