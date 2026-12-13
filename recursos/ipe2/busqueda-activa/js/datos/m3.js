/* Módulo 3 · Canales y herramientas de búsqueda de empleo */
BAE.mod({
  n: 3, bloque: 2, escena: 'm3', min: 55, ce: ['b'], piezas: [],
  titulo: 'Canales y herramientas de búsqueda de empleo', corto: 'Canales', lema: 'No todos los caminos llevan al mismo sitio.',
  desc: 'Servicios públicos, agencias, ETT, portales, empleo público, redes y autocandidatura: cuándo usar cada uno.', act: 'Estratega de canales',
  arranque: {
    quien: 'malak', capT: 'el canal adecuado',
    html: '<p>Malak se registró en seis portales de empleo y se pasaba las tardes pulsando «Inscribirme» en todas las ofertas de desarrollo web. En un mes envió más de ochenta candidaturas y recibió dos respuestas automáticas.</p><p>Su compañero Hugo envió solo doce, pero eligió dónde: tres a empresas que conoció en una feria de empleo del instituto, cuatro por un portal especializado en informática, dos a través de un antiguo profesor y tres autocandidaturas. Tuvo cinco entrevistas.</p>',
    q: '¿Qué hizo Hugo que no hizo Malak?',
    capsula: [
      { pic: 'esc:m3', t: 'Buscar empleo no es pulsar «Inscribirme» en todo. Es elegir los canales que mejor encajan con tu objetivo.' },
      { pic: 'esc:m3', t: 'Hay canales públicos y gratuitos, como los servicios de empleo; canales privados, como portales, agencias y empresas de trabajo temporal; y el empleo público, con sus propias reglas.' },
      { pic: 'info:iceberg', t: 'Y hay canales para llegar a lo que no se publica: la red de contactos, las ferias y la autocandidatura.' },
      { pic: 'av:samuel', t: 'Samuel combina tres: el servicio público de empleo, una autocandidatura a los talleres de su comarca y el aviso a todos sus conocidos de que busca trabajo.' },
      { pic: 'esc:m3', t: 'En este módulo conocerás cada canal, sus ventajas y sus límites, y aprenderás a combinarlos con estrategia.' }]
  },
  objetivos: [
    'Explicar qué hacen los servicios públicos de empleo y cómo inscribirte como demandante.',
    'Distinguir agencias de colocación, empresas de trabajo temporal y portales de empleo, y conocer tus derechos ante ellos.',
    'Conocer las vías de acceso al empleo público y dónde se publican las convocatorias.',
    'Usar la red de contactos, las ferias y la autocandidatura para llegar al mercado oculto.',
    'Elegir y combinar los canales más adecuados para cada situación, y justificarlo.'],
  aprende: [
    { t: 'Los servicios públicos de empleo', fig: 'esc:m3',
      html: '<p>En España, el <b>Sistema Nacional de Empleo</b> lo forman el Servicio Público de Empleo Estatal (SEPE) y los <b>servicios públicos de empleo de cada comunidad autónoma</b>; en Andalucía, el Servicio Andaluz de Empleo. Te ofrecen, de forma gratuita, intermediación con empresas, orientación profesional, información sobre formación y gestión de ayudas y prestaciones.</p><p>El primer paso suele ser <b>inscribirte como demandante de empleo</b> en el servicio de tu comunidad. Así entras en sus procesos de intermediación, puedes acceder a orientación y a cursos, y figurar en algunos programas. Muchos trámites se hacen por internet.</p><p>Un dato de actualidad: la Ley de Empleo de 2023 prevé que el SEPE se transforme en la <b>Agencia Española de Empleo</b>. En la fecha de revisión de este recurso, la web del SEPE sigue siendo la referencia.</p>',
      rig: { tipo: 'norma', x: 'La Ley de Empleo regula los servicios públicos de empleo y garantiza a las personas trabajadoras la gratuidad de la intermediación.', f: [{ t: 'Ley 3/2023 de Empleo (BOE)', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2023-5365' }, { t: 'SEPE', u: 'https://www.sepe.es/HomeSepe/encontrar-trabajo.html' }, { t: 'Servicio Andaluz de Empleo', u: 'https://www.juntadeandalucia.es/organismos/sae.html' }] } },
    { t: 'Programas para jóvenes: Garantía Juvenil',
      html: '<p>Si eres joven, conviene que conozcas el <b>Sistema Nacional de Garantía Juvenil</b>, que da acceso a ofertas de empleo, formación y prácticas para jóvenes que ni estudian ni trabajan.</p><p>Según la página oficial del SEPE, para inscribirte debes tener más de 16 años y menos de 30, estar empadronado en España y no haber trabajado ni recibido educación o formación el día anterior a la solicitud, entre otros requisitos. Mientras estudias el ciclo no puedes inscribirte; cuando termines, puede ser una buena opción.</p><p>Los requisitos y programas se actualizan: consúltalos en la fuente oficial antes de solicitarlo.</p>',
      rig: { tipo: 'norma', x: 'Requisitos según la página oficial de Garantía Juvenil del SEPE.', f: [{ t: 'SEPE · requisitos de Garantía Juvenil', u: 'https://www.sepe.es/HomeSepe/es/encontrar-trabajo/Garantia-Juvenil/requisitos-garantia-juvenil.html' }] } },
    { t: 'Agencias de colocación y empresas de trabajo temporal',
      html: '<p>Las <b>agencias de colocación</b> son entidades públicas o privadas que ponen en contacto a empresas y personas que buscan empleo, en coordinación con los servicios públicos o como colaboradoras de estos. Para la persona trabajadora, la intermediación es <b>gratuita</b>.</p><p>Las <b>empresas de trabajo temporal (ETT)</b> funcionan de otra forma: te contratan ellas y te ceden a otra empresa, la <b>empresa usuaria</b>, durante un tiempo. Deben tener autorización administrativa. Mientras trabajas en la empresa usuaria tienes derecho a las condiciones esenciales (salario, jornada, descansos, vacaciones…) que tendrías si te hubiera contratado ella directamente. Y la ETT <b>no puede cobrarte</b> por seleccionarte, formarte o contratarte.</p><p>Las ETT pueden ser una buena puerta de entrada: muchas personas consiguen así su primera experiencia, y a veces la empresa usuaria acaba contratándolas.</p>',
      rig: { tipo: 'norma', x: 'Ley de ETT: autorización previa, igualdad de condiciones esenciales con la plantilla de la usuaria y nulidad de cualquier cobro al trabajador por selección, formación o contratación.', f: [{ t: 'Ley 14/1994 (BOE)', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1994-12554' }, { t: 'Ley 3/2023, agencias de colocación (BOE)', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2023-5365' }] },
      piensa: { q: 'Una «agencia» te pide 60 euros por «gestionar tu inscripción» en sus ofertas. ¿Qué piensas?', a: 'Desconfía: la intermediación debe ser gratuita para la persona trabajadora. Pedir dinero por buscarte trabajo es una señal de alerta, como verás en el módulo 4.' } },
    { t: 'Portales de empleo y webs de empresas',
      html: '<p>Los <b>portales de empleo</b> reúnen miles de ofertas y te permiten crear un perfil, subir tu CV y activar alertas. Los hay <b>generalistas</b> (como InfoJobs o Infoempleo), <b>especializados</b> en un sector (como Tecnoempleo, para informática) y <b>públicos</b> (como Empléate, del Ministerio de Trabajo, o los portales de los servicios autonómicos). LinkedIn combina portal y red profesional.</p><p>Muchas empresas publican ofertas en su propia web, en la sección «Trabaja con nosotros» o «Empleo». Ahí suele haber puestos que no salen en otros sitios, y puedes dejar tu candidatura aunque no haya ofertas abiertas.</p><p>El riesgo de los portales es el «clic fácil»: inscribirte en todo sin adaptar nada. Mejor pocas candidaturas bien hechas que muchas genéricas. Configura alertas con palabras clave de tu objetivo y revisa tu perfil para que esté completo.</p>',
      rig: { tipo: 'buena', x: 'Los portales privados se citan como ejemplos de canales reales, sin que suponga recomendarlos.' } },
    { t: 'El empleo público: oposiciones y bolsas',
      html: '<p>Para trabajar en una Administración pública hay que superar un <b>proceso selectivo</b> convocado públicamente. Según el Estatuto Básico del Empleado Público, se rigen por la <b>igualdad, el mérito, la capacidad y la publicidad</b>. Los sistemas son:</p><ul><li><b>Oposición:</b> una o varias pruebas (exámenes, casos prácticos, pruebas físicas o psicotécnicas, según el puesto).</li><li><b>Concurso-oposición:</b> pruebas y, además, valoración de méritos (formación, experiencia).</li><li><b>Concurso:</b> solo valoración de méritos, en los casos que la ley permite.</li></ul><p>También existen <b>bolsas de empleo</b> para nombramientos o contratos temporales: listas ordenadas de las que se llama cuando hay necesidades. Son habituales, por ejemplo, en sanidad y en educación.</p><p>Cada convocatoria tiene sus <b>bases</b>: requisitos, temario, plazos y forma de presentar la solicitud. Léelas enteras; un error de plazo te deja fuera.</p>',
      rig: { tipo: 'norma', x: 'EBEP: principios de acceso y sistemas selectivos (oposición, concurso-oposición y, excepcionalmente, concurso).', f: [{ t: 'EBEP (BOE)', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11719' }] } },
    { t: 'Dónde se publican las convocatorias públicas',
      html: '<p>Las convocatorias se publican en los <b>boletines oficiales</b>: el BOE para la Administración del Estado (y los anuncios de muchas otras), el boletín de cada comunidad autónoma (en Andalucía, el <b>BOJA</b>) y los boletines provinciales para ayuntamientos y diputaciones.</p><p>Leer boletines a diario no es práctico. Hay herramientas que te ayudan:</p><ul><li>El <b>buscador de convocatorias de empleo público</b> del Punto de Acceso General, que reúne convocatorias de distintas administraciones.</li><li>Las webs de empleo público de cada comunidad, del servicio de salud o de tu ayuntamiento.</li><li>Las alertas y boletines por correo que ofrecen algunos de estos servicios.</li></ul><p>Consejo: elige dos o tres administraciones que te interesen y revisa sus convocatorias una vez por semana.</p>',
      rig: { tipo: 'recom', x: 'Herramientas oficiales para localizar convocatorias.', f: [{ t: 'Buscador de empleo público', u: 'https://administracion.gob.es/empleopublico/resultados-empleo' }, { t: 'BOE', u: 'https://www.boe.es/diario_boe/' }, { t: 'BOJA', u: 'https://www.juntadeandalucia.es/eboja.html' }] } },
    { t: 'Red de contactos y networking',
      html: '<p>Tu <b>red de contactos</b> es toda la gente que te conoce: familia, amistades, profesorado, compañeros de clase, personas de tu formación en empresa, antiguos jefes, gente del club o del voluntariado. No se trata de pedir «enchufes», sino de que <b>sepan qué buscas y qué sabes hacer</b>, para que piensen en ti cuando oigan de una vacante.</p><p>El <b>networking</b> es cuidar y ampliar esa red con un intercambio sincero: interesarte por lo que hacen, compartir información útil, agradecer la ayuda. Funciona en persona (charlas, ferias, eventos del sector) y en digital, como verás en el módulo 7.</p><p>Un ejercicio que funciona: haz una lista de veinte personas y anota quién podría conocer empresas de tu sector. Después, escríbeles un mensaje breve y concreto.</p>',
      piensa: { q: '¿Qué le dirías a un antiguo profesor para que te ayude, sin ponerle en un compromiso?', a: 'Algo concreto y fácil: «Estoy buscando empleo como técnico de laboratorio en la provincia. Si sabes de algún centro que esté buscando o de alguien con quien pueda hablar, te lo agradecería mucho». Así le das información y no le pides un favor imposible.' } },
    { t: 'Autocandidatura y ferias de empleo',
      html: '<p>La <b>autocandidatura</b> o candidatura espontánea es presentarte a una empresa que no ha publicado ninguna oferta. Es la llave del mercado oculto: llegas antes que la competencia y demuestras iniciativa. Funciona mejor si eliges bien la empresa, averiguas a quién dirigirte y explicas qué puedes aportarle. En el módulo 6 aprenderás a escribirla.</p><p>Las <b>ferias de empleo</b> y los eventos de selección (jornadas en centros educativos, foros sectoriales, eventos de los servicios de empleo, procesos de selección masivos) te permiten hablar cara a cara con quien selecciona. Prepara la visita: lleva tu CV, investiga qué empresas van, prepara una presentación de treinta segundos y apunta nombres para hacer seguimiento.</p><p>Y no olvides tu <b>formación en empresa</b>: es un proceso de selección de varias semanas. Muchas personas se quedan en la empresa donde hicieron sus prácticas.</p>',
      rig: { tipo: 'buena', x: 'En una feria, lo importante es el contacto que dejas y el seguimiento que haces después.' } }],
  esquema: {
    t: 'El mapa de canales', info: 'iceberg',
    pie: 'Cada canal llega a una parte del mercado. Los canales visibles (servicios de empleo, portales, boletines) te dan volumen; los del mercado oculto (red, autocandidatura, ferias) te dan ventaja. Una buena estrategia combina ambos.',
    lectura: ['Mercado visible: servicios públicos de empleo, portales generalistas, especializados y públicos, webs de empresas, ETT y agencias, boletines oficiales.', 'Mercado oculto: red de contactos, autocandidatura, ferias y eventos, formación en empresa.', 'Estrategia: dos o tres canales principales, elegidos según tu objetivo y tu sector.']
  },
  ejemplos: [
    { quien: 'lucia', t: 'La estrategia de Lucía', html: '<p>Lucía se inscribe como demandante en el servicio de empleo de su comunidad y en la bolsa del servicio de salud cuando se abre la convocatoria. A la vez, entrega su CV en persona en cinco residencias cercanas y pide a la tutora de su formación en empresa que la tenga en cuenta para sustituciones.</p>' },
    { quien: 'ivan', t: 'Iván deja de pulsar «Inscribirme»', html: '<p>Iván ha reducido sus candidaturas por portal a las que de verdad encajan con su objetivo, y ha activado alertas con «auxiliar administrativo» y «contabilidad». Además, ha escrito a la responsable regional de la cadena donde trabajó en verano.</p>',
      ab: ['Ochenta candidaturas genéricas en un mes, sin respuesta.', 'Doce candidaturas adaptadas y una autocandidatura con contacto: tres entrevistas.'] }],
  practica: {
    intro: 'Pon a prueba lo que sabes de cada canal.',
    items: [
      { tipo: 'relaciona', q: 'Relaciona cada canal con lo que lo caracteriza.',
        pares: [
          ['Servicio público de empleo', 'Intermediación gratuita, orientación y formación', 'Forma parte del Sistema Nacional de Empleo.'],
          ['Empresa de trabajo temporal', 'Te contrata y te cede a una empresa usuaria', 'Ese es su rasgo característico, según la Ley 14/1994.'],
          ['Boletín oficial', 'Publica las convocatorias de empleo público', 'Es la fuente oficial de bases, plazos y listas.'],
          ['Autocandidatura', 'Te presentas sin que haya una oferta publicada', 'Es la llave del mercado oculto.'],
          ['Portal especializado', 'Ofertas de un solo sector', 'Menos volumen, pero más ajustado a tu perfil.']] },
      { tipo: 'detecta', q: 'Javier ha recibido este mensaje de una ETT. ¿Qué afirmaciones son incorrectas o sospechosas?',
        marco: 'Mensaje recibido',
        frases: [
          { t: 'Te proponemos un contrato para trabajar como ayudante de cocina en un hotel cliente nuestro durante la temporada.', fb: 'Es lo normal: la ETT contrata y te cede al hotel.' },
          { t: 'Para gestionar tu alta, debes abonar 40 euros en concepto de gastos de selección.', mal: true, fb: 'La ley declara nula cualquier cláusula que obligue a pagar a la ETT por selección, formación o contratación.' },
          { t: 'Cobrarás menos que los ayudantes de cocina contratados directamente por el hotel, porque vienes a través de nosotros.', mal: true, fb: 'Tiene derecho a las condiciones esenciales de remuneración que tendría si le hubiera contratado el hotel directamente.' },
          { t: 'Antes de empezar recibirás la información de prevención de riesgos del puesto.', fb: 'Correcto: la formación e información en prevención es obligatoria.' }] },
      { tipo: 'ordena', q: 'Ordena los pasos habituales para presentarte a una oposición o bolsa de empleo público.',
        pasos: ['Localizar la convocatoria en un boletín oficial o un buscador oficial.', 'Leer las bases: requisitos, temario y plazos.', 'Presentar la solicitud y pagar la tasa, si la hay, dentro de plazo.', 'Comprobar que apareces en la lista de admitidos.', 'Realizar las pruebas y, en su caso, acreditar los méritos.'],
        cierre: 'Comprobar la lista de admitidos es un paso que mucha gente olvida: si hay un error, hay un plazo para subsanarlo.' }]
  },
  actividad: {
    intro: 'Ocho situaciones distintas. En cada una eliges los dos canales más adecuados y la razón principal. Al final verás tu mapa de estrategia.',
    partes: [{ tipo: 'estratega', t: 'Estratega de canales' }]
  },
  sintesis: {
    ideas: [
      { ic: 'building', t: 'Los <b>servicios públicos de empleo</b> ofrecen intermediación, orientación y formación gratuitas. Inscríbete en el de tu comunidad.' },
      { ic: 'users', t: 'Agencias de colocación: <b>gratuitas</b> para ti. ETT: te contratan y te ceden; <b>no pueden cobrarte</b> y te deben las condiciones esenciales de la usuaria.' },
      { ic: 'search', t: 'Portales: alertas y <b>pocas candidaturas bien hechas</b> mejor que muchas genéricas.' },
      { ic: 'doc', t: 'Empleo público: oposición, concurso-oposición, concurso y bolsas. Convocatorias en <b>boletines oficiales</b>; lee las bases.' },
      { ic: 'chat', t: 'Red, ferias y autocandidatura te abren el <b>mercado oculto</b>.' },
      { ic: 'target', t: 'Estrategia: <b>dos o tres canales</b> elegidos según tu objetivo, y revisados cada semana.' }],
    auto: ['Sé cómo inscribirme como demandante de empleo en mi comunidad.', 'Sé qué derechos tengo si trabajo a través de una ETT.', 'Sé dónde buscar convocatorias de empleo público.', 'He elegido los dos o tres canales principales para mi búsqueda.']
  },
  comprueba: [
    { tipo: 'motivo', q: 'Nadia quiere trabajar en sanidad pública a medio plazo, pero necesita ingresos ya. ¿Qué combinación de canales le conviene?', repasa: 'Aprende · tarjetas 5 y 6',
      opciones: [
        { t: 'Bolsa del servicio de salud y candidaturas a clínicas privadas.', ok: true, fb: 'Trabaja su meta a medio plazo y su necesidad inmediata a la vez.' },
        { t: 'Solo la bolsa del servicio de salud, hasta que la llamen.', fb: 'No sabe cuándo la llamarán; mientras tanto, pierde ingresos y experiencia.' },
        { t: 'Solo portales generalistas.', fb: 'Dejaría fuera su objetivo principal, que se canaliza por convocatorias públicas.' }],
      motivos: [
        { t: 'Combina el objetivo a medio plazo con la necesidad inmediata.', ok: true, fb: 'Esa es la lógica de una estrategia de canales.' },
        { t: 'En el empleo público no se valora la experiencia privada.', fb: 'En muchos concursos-oposición la experiencia puede contar como mérito; depende de las bases.' },
        { t: 'Cuantos más canales, mejor, aunque no tengan relación con su objetivo.', fb: 'No se trata de cantidad, sino de elegir con criterio.' }] },
    { tipo: 'vf', q: '¿Verdadero o falso?', repasa: 'Aprende · tarjetas 1 a 3',
      items: [
        { t: 'Los servicios públicos de empleo cobran a la persona trabajadora una pequeña cuota por la intermediación.', v: false, fb: 'La intermediación es gratuita para las personas trabajadoras.' },
        { t: 'Una ETT necesita autorización administrativa para operar.', v: true, fb: 'Así lo exige la Ley 14/1994.' },
        { t: 'Puedes inscribirte en Garantía Juvenil mientras estudias el ciclo.', v: false, fb: 'Uno de los requisitos es no haber recibido educación o formación el día anterior a la solicitud.' },
        { t: 'Las agencias de colocación pueden ser públicas o privadas.', v: true, fb: 'Pueden serlo, con o sin ánimo de lucro.' }] },
    { tipo: 'clasifica', q: '¿A qué parte del mercado llega cada acción?', cats: ['Mercado visible', 'Mercado oculto'], repasa: 'Esquema',
      items: [
        { t: 'Inscribirte en una oferta de un portal.', c: 0, fb: 'La oferta está publicada: compites con todos los que la ven.' },
        { t: 'Dejar tu CV en la sección «Trabaja con nosotros» de una empresa que no tiene ofertas abiertas.', c: 1, fb: 'Te adelantas a una necesidad que aún no se ha publicado.' },
        { t: 'Contarle a la tutora de tus prácticas que buscas trabajo.', c: 1, fb: 'Activas tu red de contactos.' },
        { t: 'Presentarte a una convocatoria publicada en el BOJA.', c: 0, fb: 'Es pública por definición.' },
        { t: 'Hablar con los responsables de selección en una feria de empleo.', c: 1, fb: 'El contacto directo te permite llegar antes de que haya una oferta.' }] },
    { tipo: 'elige', q: 'Samuel vive en un pueblo pequeño. ¿Qué canal es probablemente el más eficaz para él?', repasa: 'Aprende · tarjetas 7 y 8',
      opciones: [
        { t: 'La autocandidatura en persona a los talleres de la comarca, avisando también a su red.', ok: true, fb: 'En entornos pequeños, el contacto directo y la red son decisivos y casi nada se publica.' },
        { t: 'Un portal generalista con alertas para su pueblo.', fb: 'Es útil como complemento, pero en su zona apenas se publican ofertas.' },
        { t: 'Esperar a que el servicio público de empleo le llame.', fb: 'Inscribirse es buena idea, pero esperar es lo contrario de la búsqueda activa.' },
        { t: 'Una feria de empleo en la capital del país.', fb: 'Puede ser interesante, pero las empresas de su comarca rara vez están ahí.' }] }]
});
