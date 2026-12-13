/* Módulo 2 · El mercado laboral y las oportunidades de empleo */
BAE.mod({
  n: 2, bloque: 1, escena: 'm2', min: 50, ce: ['b', 'c'], piezas: [],
  titulo: 'El mercado laboral y las oportunidades de empleo', corto: 'Mercado laboral', lema: '¿Dónde está el trabajo de lo tuyo?',
  desc: 'Cómo funciona el mercado de trabajo, qué fuentes fiables hay y qué oportunidades abre tu título.', act: 'Radar de oportunidades',
  arranque: {
    quien: 'samuel', capT: 'el mercado, más allá de las ofertas',
    html: '<p>Samuel quiere trabajar de mecánico en su pueblo. Ha mirado los portales de empleo durante dos semanas y no ha visto ninguna oferta de su zona. Conclusión: «Aquí no hay trabajo de lo mío».</p><p>Pero en el pueblo y en los de alrededor hay cuatro talleres, una cooperativa agrícola con tractores y maquinaria, y una empresa de autobuses con su propia nave de mantenimiento. Ninguna ha publicado una oferta… todavía.</p>',
    q: '¿De verdad no hay trabajo para Samuel, o es que lo está buscando solo en un sitio?',
    capsula: [
      { pic: 'esc:m2', t: 'El mercado laboral es el lugar, físico o virtual, donde se encuentran quienes buscan trabajadores y quienes buscan trabajo.' },
      { pic: 'info:mercado', t: 'Las empresas ofrecen puestos y las personas demandan empleo. Cuando no encajan, aparecen vacantes sin cubrir y personas sin trabajo a la vez.' },
      { pic: 'info:iceberg', t: 'Muchos puestos no llegan a publicarse: se cubren por contactos, autocandidaturas o bolsas internas. Es el mercado oculto.' },
      { pic: 'av:malak', t: 'El trabajo cambia: la digitalización y la transición ecológica crean puestos nuevos y transforman los de siempre.' },
      { pic: 'esc:m2', t: 'En este módulo aprenderás a leer el mercado con fuentes fiables y a descubrir oportunidades que tu título abre y que quizá no veías.' }]
  },
  objetivos: [
    'Explicar cómo funciona el mercado laboral y por qué conviven vacantes sin cubrir y personas en paro.',
    'Distinguir empleo público y privado, y trabajo por cuenta ajena y por cuenta propia.',
    'Localizar información laboral en fuentes oficiales y fiables, y desconfiar de los datos sin fuente.',
    'Identificar sectores, ocupaciones y nuevas profesiones relacionadas con tu título.',
    'Valorar la formación permanente como parte de tu estrategia de empleo.'],
  aprende: [
    { t: 'Qué es el mercado laboral', fig: 'info:mercado', cap: 'Oferta de puestos y demanda de empleo se encuentran en el mercado laboral.',
      html: '<p>El mercado laboral es el espacio donde se encuentran dos partes: las <b>empresas y organismos que necesitan personas</b> para trabajar y las <b>personas que buscan empleo</b>. Ojo con el vocabulario: en economía, las empresas son la <b>demanda de trabajo</b> y las personas, la <b>oferta de trabajo</b>; pero en el día a día se habla de «ofertas de empleo» para referirse a los puestos que publican las empresas y de «demandantes de empleo» para las personas inscritas como tales en un servicio público de empleo.</p><p>Que haya personas en paro no significa que no haya vacantes. A menudo las dos cosas ocurren a la vez porque no encajan: la empresa pide una formación o una experiencia que no encuentra, el puesto está lejos, las condiciones no atraen o, sencillamente, la empresa y la persona no se enteran la una de la otra.</p>',
      piensa: { q: '¿Por qué puede costar cubrir un puesto aunque haya muchas personas buscando empleo?', a: 'Porque puede haber desajustes de formación, de ubicación, de condiciones o de información. Tu búsqueda activa sirve, en parte, para reducir el último: que las empresas que te necesitan sepan que existes.' } },
    { t: 'Cómo se mide: activos, ocupados y parados',
      html: '<p>Para describir el mercado laboral se usan unos conceptos básicos, los mismos que emplea la Encuesta de Población Activa del INE:</p><ul><li><b>Población activa:</b> las personas en edad de trabajar que trabajan o buscan trabajo.</li><li><b>Ocupadas:</b> las que trabajan, por cuenta ajena o propia.</li><li><b>Paradas:</b> las que no trabajan, buscan empleo activamente y están disponibles para trabajar.</li><li><b>Inactivas:</b> las que no trabajan ni buscan empleo; por ejemplo, quien solo estudia.</li></ul><p>Con estos datos se calculan tasas como la de paro o la de actividad, por edades, sectores o territorios. <b>No necesitas memorizar cifras</b>, que cambian cada trimestre: necesitas saber dónde consultarlas y desconfiar de cualquier dato que no diga de dónde sale ni de cuándo es.</p>',
      rig: { tipo: 'recom', x: 'Los datos oficiales de actividad, empleo y paro se publican en la Encuesta de Población Activa.', f: [{ t: 'INE · EPA', u: 'https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736176918&menu=ultiDatos&idp=1254735976595' }] } },
    { t: 'Sectores, ocupaciones y familias profesionales',
      html: '<p>Las actividades económicas se agrupan en grandes <b>sectores</b>: primario (agricultura, ganadería, pesca), industria, construcción y servicios, que es el que más empleo concentra en España. Dentro de cada sector hay muchas <b>ocupaciones</b>, es decir, tipos de puesto: técnico de laboratorio, recepcionista, soldador, programador…</p><p>La FP organiza sus títulos en <b>familias profesionales</b> (Sanidad, Administración y Gestión, Informática y Comunicaciones, Transporte y Mantenimiento de Vehículos, Hostelería y Turismo, entre otras). Una misma familia puede llevarte a sectores distintos: alguien de Administración puede trabajar en una clínica, un taller o un ayuntamiento.</p><p>Pensar en ocupaciones y no solo en «de lo mío» multiplica tus opciones. Y conocer el sector te ayuda a hablar su idioma en el CV y en la entrevista.</p>' },
    { t: 'Fuentes de información laboral fiables',
      html: '<p>Hay mucha información sobre empleo y no toda es fiable. Distingue:</p><ul><li><b>Fuentes oficiales:</b> el INE (datos de población activa), el Servicio Público de Empleo Estatal, que publica informes del mercado de trabajo por ocupaciones y territorios, los servicios autonómicos de empleo, el Ministerio de Trabajo y los boletines oficiales para el empleo público.</li><li><b>Fuentes profesionales:</b> colegios y asociaciones profesionales, cámaras de comercio, organizaciones empresariales y sindicales.</li><li><b>Fuentes del día a día:</b> las propias ofertas, las webs de empresas de tu zona, las ferias de empleo y las personas que ya trabajan en el sector.</li></ul><p>Antes de creerte un dato pregúntate: <b>¿quién lo dice?, ¿de cuándo es?, ¿de dónde lo saca?</b> Un titular del tipo «la profesión del futuro» sin fuente no es información; es publicidad.</p>',
      rig: { tipo: 'recom', x: 'El SEPE publica informes sobre el mercado de trabajo por ocupaciones y territorios.', f: [{ t: 'SEPE · publicaciones', u: 'https://www.sepe.es/HomeSepe/que-es-el-sepe/comunicacion-institucional/publicaciones/publicaciones-oficiales/listado-pub-mercado-trabajo.html' }] },
      piensa: { q: 'Lees en una red social que «el 90 % de las empresas ya no mira el currículum». ¿Qué haces?', a: 'Buscar la fuente. Si no la tiene, o es una encuesta de una empresa que vende un servicio, no te sirve para decidir. Contrasta con fuentes oficiales o con profesionales del sector.' } },
    { t: 'Empleo privado y empleo público',
      html: '<p>En el <b>empleo privado</b> contrata una empresa o una entidad privada, que decide cómo selecciona: puede publicar una oferta, recurrir a una agencia o contratar a alguien recomendado.</p><p>En el <b>empleo público</b> se trabaja para una Administración (Estado, comunidad autónoma, ayuntamiento) o un organismo público. El acceso está regulado y se basa en los principios de <b>igualdad, mérito y capacidad</b>, con publicidad de las convocatorias. Los sistemas de selección son la <b>oposición</b> (pruebas), el <b>concurso-oposición</b> (pruebas y valoración de méritos) y, en los casos que prevé la ley, el <b>concurso</b> de méritos. También hay <b>bolsas de empleo</b> para nombramientos o contratos temporales.</p><p>Ambos caminos son compatibles: puedes trabajar en el privado mientras preparas una oposición o estás en una bolsa. Lo verás con más detalle en el módulo 3.</p>',
      rig: { tipo: 'norma', x: 'El Estatuto Básico del Empleado Público regula el acceso al empleo público y sus sistemas selectivos.', f: [{ t: 'EBEP (BOE)', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11719' }] } },
    { t: 'Por cuenta ajena o por cuenta propia',
      html: '<p>Trabajar <b>por cuenta ajena</b> significa hacerlo para otra persona o empresa, que organiza el trabajo, asume el riesgo del negocio y te paga un salario. Es la forma más habitual de empezar.</p><p>Trabajar <b>por cuenta propia</b> (como autónomo o creando una empresa) significa organizar tu propia actividad, buscar tus clientes y asumir el riesgo. Exige darse de alta en la Seguridad Social y en Hacienda, y gestionar ingresos, gastos e impuestos.</p><p>Muchos títulos de FP permiten ambas opciones: una técnica de estética puede abrir su cabina, un electricista puede trabajar por su cuenta y una desarrolladora puede trabajar como freelance. El emprendimiento lo trabajas a fondo en otras unidades de este módulo; aquí basta con que lo tengas en tu radar como una salida más.</p>',
      rig: { tipo: 'norma', x: 'El trabajo por cuenta propia exige el alta en el régimen correspondiente de la Seguridad Social.', f: [{ t: 'Seguridad Social', u: 'https://www.seg-social.es' }] } },
    { t: 'Un mercado que cambia: nuevas profesiones',
      html: '<p>El empleo se transforma por varias fuerzas a la vez:</p><ul><li><b>Digitalización:</b> casi todos los puestos usan ya herramientas digitales, y aparecen ocupaciones nuevas en datos, ciberseguridad o comercio electrónico.</li><li><b>Transición ecológica:</b> energías renovables, rehabilitación de edificios, gestión de residuos, movilidad eléctrica.</li><li><b>Cuidados y salud:</b> el envejecimiento de la población aumenta la necesidad de profesionales de atención a personas.</li></ul><p>Esto no significa que las profesiones de siempre desaparezcan, sino que <b>cambian por dentro</b>. El mecánico trabaja con vehículos híbridos y eléctricos; la técnica de radiodiagnóstico, con imagen digital; el cocinero, con sistemas de trazabilidad.</p><p>Para saber qué cambios afectan a tu sector, consulta los informes de los servicios públicos de empleo y pregunta a quien ya trabaja en él.</p>',
      rig: { tipo: 'recom', x: 'Consulta las tendencias de tu ocupación en fuentes oficiales; no te fíes de listas de «profesiones del futuro» sin fuente.', f: [{ t: 'SEPE · publicaciones', u: 'https://www.sepe.es/HomeSepe/que-es-el-sepe/comunicacion-institucional/publicaciones/publicaciones-oficiales/listado-pub-mercado-trabajo.html' }] } },
    { t: 'La formación permanente',
      html: '<p>Terminar el ciclo no es el final de tu formación. En un mercado que cambia, seguir aprendiendo es una parte más de la búsqueda de empleo: te permite cubrir requisitos que te faltan, especializarte y cambiar de rumbo si lo necesitas.</p><p>El sistema de FP está organizado para eso: además de los ciclos, hay <b>cursos de especialización</b>, <b>certificados profesionales</b> y acreditaciones parciales que se pueden ir sumando, y se pueden <b>acreditar las competencias</b> adquiridas con la experiencia laboral. Los servicios públicos de empleo ofrecen también formación para personas desempleadas y ocupadas.</p><p>Una buena pregunta para tu plan: <b>¿qué me piden las ofertas que todavía no tengo?</b> Si se repite en muchas, ese es tu próximo curso.</p>',
      rig: { tipo: 'norma', x: 'La Ley de FP organiza la oferta en grados (de la acreditación parcial al curso de especialización) que permiten itinerarios acumulables.', f: [{ t: 'Ley Orgánica 3/2022 (BOE)', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-5139' }, { t: 'TodoFP', u: 'https://www.todofp.es/orientacion-profesional.html' }] } }],
  esquema: {
    t: 'El mercado visible y el mercado oculto', info: 'iceberg',
    pie: 'Las ofertas publicadas son solo la parte que se ve. Debajo hay puestos que se cubren por contactos, autocandidaturas, bolsas internas o recomendaciones. Una búsqueda activa trabaja las dos partes.',
    lectura: ['Parte visible: ofertas en portales, servicios públicos de empleo, webs de empresas y boletines oficiales.', 'Parte oculta: contactos personales y profesionales, autocandidaturas, bolsas internas, recomendaciones, prácticas que acaban en contrato.', 'Para llegar a la parte oculta: red de contactos, autocandidatura y presencia profesional.']
  },
  ejemplos: [
    { quien: 'samuel', t: 'Samuel cambia de mirada', html: '<p>Samuel dejó de esperar ofertas y empezó a mirar quién trabaja con motores en su comarca: talleres, la cooperativa agrícola, la empresa de autobuses y un desguace con taller propio. Hizo una lista de nueve empresas, buscó a quién dirigirse en cada una y preparó una autocandidatura.</p>',
      ab: ['«En mi pueblo no hay trabajo de mecánico.»', '«En mi comarca hay nueve empresas que mantienen vehículos o maquinaria. Ninguna ha publicado oferta, así que me presento yo.»'] },
    { quien: 'nadia', t: 'Nadia mira los dos caminos', html: '<p>Nadia quiere estabilidad. Ha descubierto que puede presentarse a clínicas y centros privados de diagnóstico y, a la vez, inscribirse en la bolsa de empleo del servicio de salud de su comunidad. No tiene que elegir uno: los combina.</p>' },
    { quien: 'javier', t: 'Javier valida antes de decidir', html: '<p>Javier vio en un vídeo que «la cocina no tiene futuro». Antes de abandonar, consultó los informes del servicio público de empleo sobre las ocupaciones de hostelería en su provincia, preguntó a tres cocineros y visitó una feria de empleo del sector. Con información de verdad, decidió seguir.</p>' }],
  practica: {
    intro: 'Tres situaciones para aplicar lo que has leído.',
    items: [
      { tipo: 'relaciona', q: 'Relaciona cada situación con el concepto que mejor la describe.',
        pares: [
          ['Lucía estudia el ciclo y no trabaja ni busca empleo.', 'Población inactiva', 'Quien no trabaja ni busca empleo, como quien solo estudia, se considera inactivo.'],
          ['Iván no trabaja, busca empleo y podría empezar mañana.', 'Población parada', 'Para estar en paro hay que buscar empleo activamente y estar disponible.'],
          ['Javier trabaja en un restaurante con contrato.', 'Población ocupada por cuenta ajena', 'Trabaja para otra empresa, que le paga un salario.'],
          ['Malak hace webs para clientes y factura ella misma.', 'Trabajo por cuenta propia', 'Organiza su actividad y asume el riesgo: es trabajo autónomo.']] },
      { tipo: 'detecta', q: 'Malak lee este artículo sobre el empleo en su sector. ¿Qué frases deberían hacerle desconfiar?',
        frases: [
          { t: 'Según un informe publicado este año por el servicio público de empleo, las ocupaciones informáticas están entre las más demandadas de su provincia.', fb: 'Cita la fuente y la fecha: puede comprobarse.' },
          { t: 'Todo el mundo sabe que los programadores cobran el triple que el resto.', mal: true, fb: '«Todo el mundo sabe» no es una fuente. Además, generaliza sin datos.' },
          { t: 'Una encuesta de una academia que vende cursos de programación asegura que el 100 % de sus alumnos encuentra trabajo.', mal: true, fb: 'Quien publica el dato tiene interés en que lo creas. Conviene contrastarlo.' },
          { t: 'Las ofertas que Malak ha revisado piden, sobre todo, control de versiones y conocimientos de accesibilidad.', fb: 'Es información directa, obtenida por ella misma de las ofertas.' },
          { t: 'En cinco años, la inteligencia artificial habrá sustituido a todos los desarrolladores.', mal: true, fb: 'Es una predicción sin fuente y absoluta. Las profesiones suelen transformarse más que desaparecer.' }] },
      { tipo: 'motivo', q: 'Lucía duda entre buscar en residencias privadas o inscribirse en la bolsa de empleo del servicio de salud. ¿Qué le recomiendas?',
        opciones: [
          { t: 'Hacer las dos cosas a la vez.', ok: true, fb: 'Empleo público y privado son compatibles. Inscribirse en una bolsa no le impide trabajar en una residencia mientras tanto.' },
          { t: 'Solo la bolsa pública: es más estable.', fb: 'Puede ser una buena meta, pero los llamamientos de las bolsas no tienen fecha segura; mientras tanto, conviene ganar experiencia.' },
          { t: 'Solo el empleo privado: lo público es para quien aprueba oposiciones.', fb: 'Las bolsas de empleo temporal son una vía de acceso que no siempre exige haber aprobado una oposición. Depende de cada convocatoria.' }],
        motivos: [
          { t: 'Combinar caminos aumenta las oportunidades sin cerrar ninguna.', ok: true, fb: 'Exacto: es una estrategia, no una elección excluyente.' },
          { t: 'Lo público siempre paga más.', fb: 'No se puede generalizar; depende del puesto y del convenio.' },
          { t: 'Así no tiene que preparar un currículum.', fb: 'Necesitará CV para el privado y, en el público, acreditar méritos según las bases.' }] }]
  },
  actividad: {
    intro: 'Primero analizas oportunidades para cuatro perfiles distintos. Después investigas las de tu propio título con fuentes reales.',
    partes: [
      { tipo: 'radar', t: 'Radar de oportunidades' },
      { tipo: 'ficha', t: 'Investiga tu sector' }]
  },
  sintesis: {
    ideas: [
      { ic: 'users', t: 'El mercado laboral es el encuentro entre <b>quien necesita personas</b> y <b>quien busca empleo</b>; a menudo no encajan por formación, lugar, condiciones o información.' },
      { ic: 'chart', t: 'Activos, ocupados, parados e inactivos: conceptos para leer los datos. <b>Las cifras, en fuentes oficiales</b>.' },
      { ic: 'search', t: 'Ante un dato: <b>¿quién lo dice, de cuándo es y de dónde sale?</b>' },
      { ic: 'building', t: 'Empleo público y privado, cuenta ajena y propia: <b>caminos compatibles</b>.' },
      { ic: 'trend', t: 'Las profesiones <b>se transforman</b> con la digitalización, la transición ecológica y los cuidados.' },
      { ic: 'book', t: 'La <b>formación permanente</b> es parte de tu estrategia: lo que se repite en las ofertas y no tienes, apréndelo.' }],
    auto: ['Sé explicar por qué puede haber vacantes sin cubrir y personas en paro a la vez.', 'Sé dónde consultar datos oficiales sobre el empleo de mi sector.', 'Conozco al menos cinco ocupaciones o tipos de empresa a los que me abre mi título.', 'Sé distinguir un dato con fuente de una opinión sin fuente.']
  },
  comprueba: [
    { tipo: 'clasifica', q: 'Clasifica cada fuente según su fiabilidad para tomar decisiones.', cats: ['Fiable', 'Contrastar antes'], repasa: 'Aprende · tarjeta 4',
      items: [
        { t: 'Informe del mercado de trabajo de tu provincia publicado por el servicio público de empleo.', c: 0, fb: 'Es oficial, tiene fecha y metodología.' },
        { t: 'Un vídeo viral que asegura que tu profesión «está muerta».', c: 1, fb: 'Sin fuente ni datos, es una opinión.' },
        { t: 'Datos de la Encuesta de Población Activa del INE.', c: 0, fb: 'Es la estadística oficial de referencia.' },
        { t: 'La web de una academia que promete trabajo seguro con su curso.', c: 1, fb: 'Tiene interés comercial: contrasta.' },
        { t: 'La convocatoria de una bolsa de empleo publicada en el boletín oficial.', c: 0, fb: 'Es la fuente oficial para el empleo público.' }] },
    { tipo: 'elige', q: 'Iván ha terminado Administración y Finanzas y solo busca ofertas con el título «administrativo». ¿Qué le aconsejas para ampliar su radar?', repasa: 'Aprende · tarjeta 3',
      opciones: [
        { t: 'Buscar también puestos de contabilidad, gestión de personal, atención en entidades financieras o administración de clínicas y talleres.', ok: true, fb: 'Pensar en ocupaciones relacionadas multiplica sus oportunidades sin salirse de su formación.' },
        { t: 'Esperar a que salga una oferta exactamente con ese nombre.', fb: 'Las ofertas usan nombres muy variados para puestos parecidos.' },
        { t: 'Buscar cualquier empleo aunque no tenga relación con su título.', fb: 'Puede ser una opción temporal, pero primero conviene explorar todo lo que su título le abre.' },
        { t: 'Presentarse solo a empresas grandes, que son las que tienen departamento de administración.', fb: 'Las pequeñas y medianas también necesitan administración, y son la mayoría.' }] },
    { tipo: 'vf', q: '¿Verdadero o falso?', repasa: 'Aprende · tarjetas 5 y 6',
      items: [
        { t: 'Para acceder al empleo público rigen los principios de igualdad, mérito y capacidad.', v: true, fb: 'Así lo establece el Estatuto Básico del Empleado Público.' },
        { t: 'Si trabajas por cuenta propia, es la empresa que te contrata la que te da de alta en la Seguridad Social.', v: false, fb: 'Por cuenta propia no hay empresa que te contrate: el alta la gestionas tú.' },
        { t: 'Inscribirte en una bolsa de empleo público te impide trabajar en una empresa privada.', v: false, fb: 'Son compatibles; lo que se exija al ser llamado depende de cada bolsa.' },
        { t: 'Las profesiones tradicionales también cambian con la digitalización.', v: true, fb: 'Cambian sus herramientas y sus tareas, aunque la profesión se mantenga.' }] },
    { tipo: 'escribe', q: 'Samuel te pregunta: «Si en los portales no hay ofertas de mi zona, ¿qué hago?». Respóndele en tres o cuatro líneas.', repasa: 'Esquema y ejemplos',
      checks: [{ re: 'ocult|no se publica|no publica|autocandidatura|contact|red', si: 'Mencionas el mercado oculto o la autocandidatura.', no: 'Explícale que muchos puestos no se publican.' },
        { re: 'empresa|taller|cooperativa|lista|identific', si: 'Le propones identificar empresas concretas.', no: 'Proponle hacer una lista de empresas de su zona.' }],
      modelo: '«Que no haya ofertas publicadas no significa que no haya trabajo: muchos puestos se cubren sin anuncio. Haz una lista de las empresas de tu comarca que trabajan con vehículos o maquinaria, preséntate con una autocandidatura y habla con conocidos del sector.»' }]
});
