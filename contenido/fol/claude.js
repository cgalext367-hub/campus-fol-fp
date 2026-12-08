/* FOL · Contenidos nuevos «Creado por Claude» para cada unidad.
   Hechos a partir de la programación del módulo (capacidades terminales y criterios de evaluación).
   Contexto: Técnico/a en Cuidados Auxiliares de Enfermería (hospitales, centros de salud y residencias).
   En las unidades laborales no se dan cifras, plazos ni artículos: la normativa cambia y cada caso se
   consulta en la norma y el convenio vigentes. */
CAMPUS.claude.fol = {
  1: {
    icono: 'compass',
    lema: 'Conocerte es el primer paso para encontrar tu sitio en la sanidad.',
    situacion: 'Acabas el ciclo de TCAE. ¿Hospital, residencia, ayuda a domicilio, seguir estudiando o montar tu propio servicio? ¿Por dónde empiezas?',
    gancho: 'Diseñarás tu proyecto profesional: qué sabes hacer, qué te motiva, qué ofertas hay en tu sector y cómo conseguir un empleo o trabajar por tu cuenta.',
    ideas: [
      { t: 'Autoconocimiento', x: 'Tus capacidades, actitudes, conocimientos e intereses son la base de tu proyecto profesional. Elige sin dejar que te condicionen los estereotipos.' },
      { t: 'Itinerarios formativos', x: 'Desde tu ciclo puedes especializarte, cursar otros ciclos o el bachillerato y seguir formándote durante toda tu vida laboral.' },
      { t: 'Buscar empleo', x: 'Empleo público (bolsas y oposiciones) y privado (clínicas, residencias, ayuda a domicilio). Portales, redes, contactos y candidaturas espontáneas.' },
      { t: 'Herramientas', x: 'Currículum, carta de presentación, pruebas de selección y entrevista. Para trabajar en Europa: Europass y EURES. Por cuenta propia: los trámites de alta.' }
    ],
    caso: {
      titulo: 'Lucía elige camino',
      historia: 'Lucía acaba de terminar el ciclo de TCAE. Le encanta el trato con personas mayores, es paciente y organizada, pero le cuesta hablar en público. Duda entre presentarse a la bolsa del servicio público de salud, buscar trabajo en una residencia privada o probar un año en otro país europeo.',
      preguntas: ['¿Qué capacidades e intereses de Lucía tienen valor profesional?', '¿Qué fuentes de empleo público y privado puede usar?', '¿Qué documentos le ayudarían a trabajar en otro país europeo?'],
      pistas: ['Trato con personas mayores, paciencia, organización.', 'Bolsas de empleo público, portales de empleo, residencias, contactos de las prácticas.', 'Europass (currículum y suplemento al título) y el portal EURES.']
    },
    autoeval: [
      { ce: 'CE 4.1', p: 'Una capacidad con valor profesional para un/a TCAE es…', o: ['La empatía en el trato con pacientes', 'Tener muchos seguidores en redes', 'Conocer muchas series'], ok: 0, si: 'Correcto: la empatía es clave en los cuidados.', no: 'La empatía en el trato con pacientes tiene un gran valor profesional.' },
      { ce: 'CE 4.2', p: 'Al elegir tu itinerario profesional conviene…', o: ['Elegir lo que «se supone» que corresponde a tu sexo', 'Basarte en tus intereses y capacidades, sin estereotipos', 'Hacer lo mismo que tus amistades'], ok: 1, si: 'Bien: tus intereses, no los estereotipos.', no: 'Hay que decidir por tus intereses y capacidades, evitando estereotipos.' },
      { ce: 'CE 4.3', p: '¿Dónde puedes encontrar oferta laboral pública en el sector sanitario?', o: ['En las bolsas de empleo del servicio público de salud', 'Solo en anuncios en la calle', 'En ningún sitio'], ok: 0, si: 'Correcto.', no: 'El servicio público de salud gestiona bolsas de empleo y convoca oposiciones.' },
      { ce: 'CE 3.2', p: 'La carta de presentación sirve para…', o: ['Sustituir al currículum', 'Presentarte y explicar por qué encajas en ese puesto', 'Pedir el salario'], ok: 1, si: 'Bien: acompaña y personaliza tu candidatura.', no: 'Acompaña al currículum y explica por qué eres la persona adecuada.' },
      { ce: 'CE 3.3', p: 'Para trabajar por cuenta propia hay que…', o: ['Empezar sin hacer ningún trámite', 'Darse de alta en Hacienda y en la Seguridad Social', 'Firmar un contrato con una empresa'], ok: 1, si: 'Correcto: alta fiscal y alta en la Seguridad Social.', no: 'Hay que darse de alta en Hacienda y en la Seguridad Social.' }
    ],
    juego: {
      titulo: 'Tu primer empleo de TCAE', rol: 'Recién titulado/a', indicador: 'Empleabilidad',
      intro: 'Has terminado el ciclo y empiezas a buscar trabajo. Cada decisión te acerca o te aleja de tu primer contrato.',
      pasos: [
        { quien: 'Tú', texto: '¿Por dónde empiezas?', opciones: [
          { t: 'Analizo mis capacidades e intereses y defino mi objetivo', v: 2, fb: 'Con un objetivo claro, tu búsqueda es más eficaz.' },
          { t: 'Envío el mismo currículum a todas partes', v: 0, fb: 'Sin objetivo ni adaptación, pocas respuestas.' },
          { t: 'Espero a que me llamen de las prácticas', v: 1, fb: 'Puede pasar, pero mejor buscar de forma activa.' }] },
        { quien: 'Búsqueda', texto: 'Quieres trabajar en el sector sanitario.', opciones: [
          { t: 'Me inscribo en las bolsas públicas y busco también en centros privados', v: 2, fb: 'Combinas empleo público y privado.' },
          { t: 'Solo miro un portal de empleo', v: 1, fb: 'Amplía tus fuentes.' },
          { t: 'Solo me interesa el empleo público y no hago nada más', v: 0, fb: 'Mientras tanto puedes ganar experiencia en el sector privado.' }] },
        { quien: 'Residencia', texto: 'Te piden currículum y carta.', opciones: [
          { t: 'Los adapto a la residencia y destaco el trato a personas mayores', v: 2, fb: 'Una candidatura adaptada destaca.' },
          { t: 'Mando el currículum sin carta', v: 1, fb: 'La carta personalizada suma puntos.' },
          { t: 'Pongo una foto de fiesta y un correo poco serio', v: 0, fb: 'Cuida tu imagen profesional.' }] },
        { quien: 'Entrevista', texto: '«¿Por qué quieres trabajar con nosotros?»', opciones: [
          { t: 'Respondo con lo que sé del centro y con un ejemplo de mis prácticas', v: 2, fb: 'Preparación y ejemplos reales: respuesta excelente.' },
          { t: '«Porque necesito trabajo»', v: 0, fb: 'Sincero, pero no muestra interés por el puesto.' },
          { t: '«Porque me gusta cuidar a la gente»', v: 1, fb: 'Bien, pero concreta con un ejemplo.' }] }
      ],
      finales: { alto: '¡Contratado/a! Tu proyecto profesional te ha guiado.', medio: 'Vas bien; prepara mejor tu candidatura y la entrevista.', bajo: 'Repasa el autoconocimiento, las fuentes de empleo y la entrevista.' }
    }
  },
  2: {
    icono: 'scales',
    lema: 'Tus derechos no se negocian a la baja: conoce de dónde vienen.',
    situacion: 'Empiezas en una residencia y te dicen que harás noches, fines de semana y horas extra «cuando haga falta». ¿Qué norma te dice si eso es correcto?',
    gancho: 'Aprenderás qué es una relación laboral, de dónde salen tus derechos y deberes y cómo funcionan la jornada, los descansos y los permisos.',
    ideas: [
      { t: 'Relación laboral', x: 'Trabajo voluntario, personal, retribuido, por cuenta ajena y bajo la dirección de la empresa. Hay relaciones especiales y otras excluidas.' },
      { t: 'Fuentes del Derecho del Trabajo', x: 'Constitución, normas de la Unión Europea, leyes como el Estatuto de los Trabajadores, convenios colectivos, contrato y costumbre.' },
      { t: 'Principios', x: 'Norma mínima, norma más favorable, condición más beneficiosa e irrenunciabilidad de derechos.' },
      { t: 'Tiempo de trabajo', x: 'Jornada, horas extraordinarias, trabajo nocturno y a turnos, descansos, festivos, vacaciones y permisos. Las cifras exactas, en la norma y en tu convenio vigentes.' }
    ],
    caso: {
      titulo: 'Noches en la residencia',
      historia: 'Raúl, TCAE, trabaja en una residencia privada. Su encargada le dice que este mes hará muchas noches seguidas, que las horas extra no se pagan porque «es lo normal en el sector» y que este año no podrá coger vacaciones.',
      preguntas: ['¿Qué normas debe consultar Raúl para saber si eso es legal?', '¿Puede renunciar Raúl a sus vacaciones aunque se lo pidan?', '¿Qué diferencia habría si trabajara como personal estatutario del servicio público de salud?'],
      pistas: ['El Estatuto de los Trabajadores y el convenio colectivo del sector, en sus versiones vigentes.', 'Los derechos laborales son irrenunciables.', 'El personal estatutario tiene su propio régimen jurídico, distinto del Estatuto de los Trabajadores.']
    },
    autoeval: [
      { ce: 'CE 5.1', p: '¿Cuál es una característica de la relación laboral?', o: ['Es un trabajo voluntario y retribuido por cuenta ajena', 'Es siempre un trabajo sin sueldo', 'Es un trabajo por cuenta propia'], ok: 0, si: 'Correcto.', no: 'Es voluntaria, personal, retribuida, por cuenta ajena y dependiente.' },
      { ce: 'CE 5.1', p: '¿Qué norma ocupa el lugar más alto en la jerarquía?', o: ['El convenio colectivo', 'La Constitución', 'El contrato de trabajo'], ok: 1, si: 'Bien.', no: 'La Constitución está en lo más alto de la jerarquía normativa.' },
      { ce: 'CE 5.1', p: 'Si dos normas regulan lo mismo, se aplica…', o: ['La que sea más favorable para la persona trabajadora', 'La que elija la empresa', 'La más antigua'], ok: 0, si: 'Correcto: principio de norma más favorable.', no: 'Se aplica la más favorable para la persona trabajadora, en su conjunto.' },
      { ce: 'CE 5.1', p: 'Un trabajador quiere cambiar sus vacaciones por dinero. ¿Puede renunciar a ellas?', o: ['Sí, si lo firma', 'No: los derechos laborales son irrenunciables', 'Solo si es nuevo'], ok: 1, si: 'Bien: irrenunciabilidad de derechos.', no: 'No: los derechos reconocidos por las normas son irrenunciables.' },
      { ce: 'CE 5.1', p: 'Para conocer la jornada concreta de tu sector debes consultar…', o: ['El convenio colectivo aplicable', 'Una red social', 'Lo que diga un compañero'], ok: 0, si: 'Correcto: el convenio concreta y mejora la ley.', no: 'El convenio colectivo concreta y mejora lo que dice la ley.' }
    ],
    juego: {
      titulo: 'Primer mes en planta', rol: 'TCAE recién contratado/a', indicador: 'Derechos protegidos',
      intro: 'Empiezas a trabajar y surgen dudas sobre tus derechos. Resuélvelas consultando las fuentes adecuadas.',
      pasos: [
        { quien: 'Encargada', texto: '«Aquí no hay convenio, se hace lo que yo diga».', opciones: [
          { t: 'Pregunto qué convenio se aplica y lo consulto', v: 2, fb: 'Casi todos los sectores tienen convenio: búscalo.' },
          { t: 'Me lo creo', v: 0, fb: 'Las condiciones no dependen de una sola persona.' },
          { t: 'Pregunto a un compañero', v: 1, fb: 'Bien, pero comprueba la fuente oficial.' }] },
        { quien: 'Turnos', texto: 'Te ponen muchas noches seguidas.', opciones: [
          { t: 'Compruebo en la norma y el convenio vigentes los límites y descansos', v: 2, fb: 'El trabajo nocturno y a turnos tiene garantías.' },
          { t: 'Acepto todo sin preguntar', v: 0, fb: 'Tus descansos protegen tu salud y la de los pacientes.' },
          { t: 'Me niego a hacer noches', v: 1, fb: 'Primero infórmate: los turnos pueden ser legales con garantías.' }] },
        { quien: 'Horas extra', texto: '«Las horas de más no se pagan, es lo normal».', opciones: [
          { t: 'Consulto cómo se compensan según la norma y el convenio', v: 2, fb: 'Las horas extraordinarias se pagan o se compensan con descanso.' },
          { t: 'Lo acepto: es lo normal', v: 0, fb: 'No es lo normal: tienen que compensarse.' },
          { t: 'Hago menos horas a escondidas', v: 1, fb: 'Mejor resolverlo por los cauces adecuados.' }] },
        { quien: 'Vacaciones', texto: 'Te ofrecen dinero a cambio de no coger vacaciones.', opciones: [
          { t: 'No acepto: las vacaciones son un derecho irrenunciable', v: 2, fb: 'Exacto: no se pueden cambiar por dinero salvo en la liquidación final.' },
          { t: 'Acepto, me viene bien el dinero', v: 0, fb: 'Las vacaciones son irrenunciables y protegen tu salud.' },
          { t: 'Acepto la mitad', v: 1, fb: 'Tampoco: es un derecho irrenunciable.' }] }
      ],
      finales: { alto: 'Conoces tus derechos y dónde comprobarlos.', medio: 'Vas bien; acostúmbrate a consultar siempre la norma y el convenio.', bajo: 'Repasa las fuentes del Derecho laboral y sus principios.' }
    }
  },
  3: {
    icono: 'contract',
    lema: 'Lee antes de firmar: tu contrato es tu primera protección.',
    situacion: 'Una clínica te ofrece trabajo «para empezar el lunes». No te enseñan ningún papel. ¿Hay contrato? ¿Qué tipo debería ser?',
    gancho: 'Conocerás el contrato de trabajo, su forma, el periodo de prueba, las modalidades de contratación y las empresas de trabajo temporal.',
    ideas: [
      { t: 'El contrato', x: 'Acuerdo entre empresa y persona trabajadora. Puede ser verbal o escrito, pero muchos contratos deben formalizarse por escrito.' },
      { t: 'Periodo de prueba', x: 'Tiempo pactado por escrito en el que ambas partes pueden terminar la relación sin preaviso. Sus límites están en la norma y en el convenio.' },
      { t: 'Modalidades', x: 'Indefinidos y fijos-discontinuos, temporales (con causa justificada), formativos, a tiempo parcial y de relevo.' },
      { t: 'ETT', x: 'Las empresas de trabajo temporal contratan a personas para cederlas a otras empresas usuarias.' }
    ],
    caso: {
      titulo: 'Contrato sin causa',
      historia: 'Marta, TCAE, encadena contratos temporales en una clínica para «cubrir puntas de trabajo», aunque hace siempre el mismo puesto todo el año. Su contrato no indica con claridad la causa de la temporalidad.',
      preguntas: ['¿Qué modalidad de contrato encaja con un puesto que existe todo el año?', '¿Qué ocurre si un contrato temporal no tiene una causa justificada?', '¿Dónde puede comprobar Marta las reglas concretas de su contrato?'],
      pistas: ['Un puesto estable corresponde a un contrato indefinido.', 'Un contrato temporal sin causa justificada puede considerarse indefinido.', 'En la norma laboral vigente, en su convenio y, si tiene dudas, preguntando a la representación de los trabajadores.']
    },
    autoeval: [
      { ce: 'CE 3.1', p: 'Un contrato indefinido…', o: ['No tiene fecha de fin', 'Dura siempre un año', 'Solo existe en el sector público'], ok: 0, si: 'Correcto.', no: 'El contrato indefinido no tiene fecha de finalización.' },
      { ce: 'CE 3.1', p: 'Un contrato temporal necesita…', o: ['Una causa que justifique la temporalidad', 'Nada especial', 'Que la persona sea menor de edad'], ok: 0, si: 'Bien.', no: 'La temporalidad debe estar justificada por una causa concreta.' },
      { ce: 'CE 3.1', p: 'El contrato formativo para obtener práctica profesional se dirige a…', o: ['Personas con un título que buscan su primera experiencia en lo que han estudiado', 'Cualquier persona sin estudios', 'Jubilados'], ok: 0, si: 'Correcto.', no: 'Se dirige a personas tituladas que quieren adquirir práctica profesional.' },
      { ce: 'CE 5.1', p: 'El periodo de prueba…', o: ['Es obligatorio y nunca tiene límites', 'Debe pactarse por escrito y tiene límites legales y de convenio', 'Solo existe en contratos verbales'], ok: 1, si: 'Bien.', no: 'Debe pactarse por escrito y respetar los límites de la norma y del convenio.' },
      { ce: 'CE 3.1', p: 'Una empresa de trabajo temporal…', o: ['Contrata personas para cederlas a una empresa usuaria', 'Es una empresa de formación', 'Es un servicio público de empleo'], ok: 0, si: 'Correcto.', no: 'Contrata personas para cederlas temporalmente a empresas usuarias.' }
    ],
    juego: {
      titulo: 'Firma con cabeza', rol: 'TCAE que busca contrato', indicador: 'Seguridad del contrato',
      intro: 'Te ofrecen varios trabajos. Revisa bien cada contrato antes de firmar.',
      pasos: [
        { quien: 'Clínica', texto: '«Empieza el lunes, el contrato ya lo haremos».', opciones: [
          { t: 'Pido el contrato por escrito y una copia', v: 2, fb: 'Tener el contrato por escrito te protege.' },
          { t: 'Empiezo sin papeles', v: 0, fb: 'Corres el riesgo de no estar dado/a de alta.' },
          { t: 'Pido que me lo envíen por mensaje', v: 1, fb: 'Mejor un contrato formal firmado por ambas partes.' }] },
        { quien: 'Contrato', texto: 'El contrato es temporal, pero el puesto existe todo el año.', opciones: [
          { t: 'Pregunto por la causa de la temporalidad', v: 2, fb: 'Sin causa justificada, el contrato podría ser indefinido.' },
          { t: 'Firmo sin leer', v: 0, fb: 'Lee siempre lo que firmas.' },
          { t: 'Lo comento con mi familia', v: 1, fb: 'Mejor consulta a la representación de los trabajadores o a un sindicato.' }] },
        { quien: 'Prueba', texto: 'El contrato incluye un periodo de prueba muy largo.', opciones: [
          { t: 'Compruebo los límites en la norma y el convenio vigentes', v: 2, fb: 'El periodo de prueba tiene límites.' },
          { t: 'Lo acepto sin más', v: 0, fb: 'Revísalo: podría ser excesivo.' },
          { t: 'Pido que lo quiten', v: 1, fb: 'Es legal si respeta los límites: compruébalos.' }] },
        { quien: 'ETT', texto: 'Una ETT te ofrece trabajar en un hospital privado.', opciones: [
          { t: 'Acepto y compruebo quién es mi empresa y qué condiciones tengo', v: 2, fb: 'Tu empresa es la ETT y trabajas en la usuaria.' },
          { t: 'Creo que el hospital es mi empresa', v: 1, fb: 'Tu contrato es con la ETT.' },
          { t: 'Rechazo: las ETT son ilegales', v: 0, fb: 'Son legales y están reguladas.' }] }
      ],
      finales: { alto: 'Contrato revisado y firmado con seguridad.', medio: 'Has firmado; la próxima vez revisa con más detalle.', bajo: 'Repasa las modalidades de contrato y el periodo de prueba.' }
    }
  },
  4: {
    icono: 'euro',
    lema: 'Entiende tu nómina: cada línea cuenta una parte de tu trabajo.',
    situacion: 'Llega tu primera nómina. Bruto, neto, cotizaciones, IRPF… ¿Por qué cobras menos de lo que esperabas?',
    gancho: 'Interpretarás tu nómina y conocerás el sistema de Seguridad Social: obligaciones de la empresa, prestaciones y protección por desempleo.',
    ideas: [
      { t: 'El salario', x: 'Lo que recibes por tu trabajo. Tiene salario base y complementos (antigüedad, nocturnidad, turnicidad…). El convenio fija las cantidades.' },
      { t: 'La nómina', x: 'Recibo con devengos (salariales y extrasalariales) y deducciones (cotizaciones a la Seguridad Social y retención del IRPF).' },
      { t: 'Seguridad Social', x: 'Sistema público que protege ante enfermedad, accidente, nacimiento, incapacidad, jubilación o desempleo. La empresa debe dar de alta y cotizar.' },
      { t: 'Prestaciones', x: 'Asistencia sanitaria, incapacidad temporal y permanente, nacimiento y cuidado del menor, jubilación, desempleo… Los requisitos y cuantías, en la normativa vigente.' }
    ],
    caso: {
      titulo: 'La nómina de Sara',
      historia: 'Sara, TCAE en un hospital privado, mira su nómina: salario base, complemento de nocturnidad, plus de transporte, cotización por contingencias comunes, desempleo y formación profesional, y retención de IRPF. No entiende por qué el neto es menor que el bruto.',
      preguntas: ['¿Qué conceptos son devengos y cuáles deducciones?', '¿Qué devengo es extrasalarial?', '¿Para qué sirven las cotizaciones a la Seguridad Social?'],
      pistas: ['Salario base, nocturnidad y plus de transporte son devengos; las cotizaciones y el IRPF son deducciones.', 'El plus de transporte compensa un gasto: es extrasalarial.', 'Financian las prestaciones que la protegerán si enferma, tiene un accidente o pierde el empleo.']
    },
    autoeval: [
      { ce: 'CE 5.2', p: 'El salario neto es…', o: ['El bruto más las deducciones', 'El bruto menos las deducciones', 'Lo mismo que el bruto'], ok: 1, si: 'Correcto: lo que llega a tu cuenta.', no: 'Neto = bruto menos deducciones.' },
      { ce: 'CE 5.2', p: 'El complemento de nocturnidad es un devengo…', o: ['Salarial', 'Extrasalarial', 'Una deducción'], ok: 0, si: 'Bien: retribuye el trabajo nocturno.', no: 'Es salarial: retribuye el trabajo realizado por la noche.' },
      { ce: 'CE 5.2', p: 'La retención de IRPF en la nómina es…', o: ['Un adelanto del impuesto sobre la renta', 'Un regalo de la empresa', 'Una cotización a la Seguridad Social'], ok: 0, si: 'Correcto.', no: 'Es un adelanto del impuesto sobre la renta que la empresa ingresa en Hacienda.' },
      { ce: 'CE 5.4', p: '¿Cuándo debe darte de alta la empresa en la Seguridad Social?', o: ['Antes de que empieces a trabajar', 'Al final del primer año', 'Cuando quiera'], ok: 0, si: 'Correcto.', no: 'El alta debe hacerse antes de empezar a trabajar.' },
      { ce: 'CE 5.4', p: 'Si estás de baja por una enfermedad que te impide trabajar, recibes la prestación por…', o: ['Desempleo', 'Incapacidad temporal', 'Jubilación'], ok: 1, si: 'Bien.', no: 'Es la prestación por incapacidad temporal.' }
    ],
    juego: {
      titulo: 'Mi primera nómina', rol: 'TCAE con su primera nómina', indicador: 'Control de tu dinero',
      intro: 'Revisa tu nómina y tus derechos ante la Seguridad Social.',
      pasos: [
        { quien: 'Nómina', texto: 'El neto es menor que el bruto.', opciones: [
          { t: 'Compruebo las deducciones: cotizaciones e IRPF', v: 2, fb: 'Las deducciones explican la diferencia.' },
          { t: 'Pienso que me han robado', v: 0, fb: 'Las deducciones son obligatorias.' },
          { t: 'Pregunto en el grupo de amigos', v: 1, fb: 'Mejor interpreta tu nómina o pregunta en la empresa.' }] },
        { quien: 'Complementos', texto: 'Has hecho noches y no aparece la nocturnidad.', opciones: [
          { t: 'Lo compruebo en el convenio y lo reclamo a la empresa', v: 2, fb: 'El convenio fija los complementos.' },
          { t: 'No digo nada', v: 0, fb: 'Es un derecho: reclámalo.' },
          { t: 'Lo comento a un compañero', v: 1, fb: 'Bien, pero hay que reclamarlo formalmente.' }] },
        { quien: 'Alta', texto: 'Quieres comprobar que estás dado/a de alta.', opciones: [
          { t: 'Pido mi informe de vida laboral', v: 2, fb: 'Así compruebas tus altas y bajas.' },
          { t: 'Lo supongo', v: 1, fb: 'Mejor comprobarlo.' },
          { t: 'No importa', v: 0, fb: 'Sin alta no tienes protección.' }] },
        { quien: 'Baja', texto: 'Te pones enfermo/a y no puedes trabajar.', opciones: [
          { t: 'Voy al médico, obtengo la baja y la comunico a la empresa', v: 2, fb: 'Así accedes a la incapacidad temporal.' },
          { t: 'Voy a trabajar igual', v: 0, fb: 'Pones en riesgo tu salud y la de los pacientes.' },
          { t: 'No voy y no aviso', v: 1, fb: 'Debes justificar tu ausencia con la baja médica.' }] }
      ],
      finales: { alto: 'Entiendes tu nómina y tu protección social.', medio: 'Lo básico lo tienes; revisa los complementos y tus derechos.', bajo: 'Repasa la estructura de la nómina y la Seguridad Social.' }
    }
  },
  5: {
    icono: 'doc',
    lema: 'Los cambios en tu contrato también tienen reglas.',
    situacion: 'Te cambian de centro, te ofrecen una excedencia o te entregan una carta de despido. ¿Qué puedes hacer? ¿Qué debes revisar antes de firmar?',
    gancho: 'Conocerás cómo puede modificarse, suspenderse y extinguirse tu contrato, qué es el finiquito y cómo reclamar.',
    ideas: [
      { t: 'Modificación', x: 'La empresa puede cambiar funciones, lugar o condiciones con causas y procedimientos: movilidad funcional, geográfica y modificación sustancial.' },
      { t: 'Suspensión', x: 'El contrato se «congela»: incapacidad temporal, nacimiento, excedencias… y después se vuelve al puesto en las condiciones que marca la ley.' },
      { t: 'Extinción', x: 'Por voluntad de la trabajadora, fin de contrato, despido disciplinario, objetivo o colectivo, y otras causas.' },
      { t: 'Finiquito y reclamación', x: 'El finiquito liquida lo que se debe. Si no estás de acuerdo, firma «no conforme» y consulta: hay que intentar la conciliación antes de la demanda, dentro de plazo.' }
    ],
    caso: {
      titulo: 'La carta de Antonio',
      historia: 'Antonio, TCAE en una residencia, recibe una carta de despido disciplinario por «bajo rendimiento», sin hechos concretos. Le piden que firme el finiquito en el momento.',
      preguntas: ['¿Qué tipo de despido es y qué debería incluir la carta?', '¿Qué debe hacer Antonio antes de firmar el finiquito?', '¿Cuál es el primer paso para reclamar?'],
      pistas: ['Disciplinario: la carta debe recoger los hechos y la fecha de efectos.', 'Revisarlo o firmar «no conforme» y pedir asesoramiento.', 'Presentar la papeleta de conciliación previa, sin dejar pasar el plazo.']
    },
    autoeval: [
      { ce: 'CE 5.1', p: 'Cambiar a una persona trabajadora a otro centro que exige cambiar de residencia es…', o: ['Movilidad geográfica', 'Movilidad funcional', 'Despido'], ok: 0, si: 'Correcto.', no: 'Es movilidad geográfica (traslado o desplazamiento).' },
      { ce: 'CE 5.1', p: 'Durante la suspensión del contrato…', o: ['Se extingue la relación laboral', 'Se interrumpen temporalmente trabajar y pagar el salario', 'Se cobra doble'], ok: 1, si: 'Bien.', no: 'Se interrumpen temporalmente las obligaciones de trabajar y de pagar el salario.' },
      { ce: 'CE 5.1', p: 'El despido disciplinario se basa en…', o: ['Un incumplimiento grave y culpable de la persona trabajadora', 'Causas económicas de la empresa', 'La edad'], ok: 0, si: 'Correcto.', no: 'Se basa en un incumplimiento grave y culpable.' },
      { ce: 'CE 5.2', p: 'En el finiquito se incluyen, por ejemplo…', o: ['El salario de los días trabajados y las vacaciones no disfrutadas', 'Solo la indemnización', 'Nada'], ok: 0, si: 'Bien.', no: 'Incluye salario pendiente, partes proporcionales y vacaciones no disfrutadas.' },
      { ce: 'CE 5.2', p: 'Si no estás de acuerdo con el finiquito…', o: ['Lo firmas igual', 'Firmas «no conforme» y pides asesoramiento', 'Lo rompes'], ok: 1, si: 'Correcto.', no: 'Puedes firmar «no conforme» y pedir asesoramiento.' }
    ],
    juego: {
      titulo: 'Cambios en la residencia', rol: 'TCAE de una residencia', indicador: 'Derechos defendidos',
      intro: 'La residencia hace cambios que afectan a tu contrato. Decide con cabeza.',
      pasos: [
        { quien: 'Dirección', texto: 'Te trasladan a otro centro lejos de tu casa.', opciones: [
          { t: 'Pido la comunicación por escrito y consulto mis opciones', v: 2, fb: 'El traslado tiene causas, procedimiento y derechos.' },
          { t: 'Me niego y no vuelvo', v: 0, fb: 'Podría considerarse abandono: infórmate antes.' },
          { t: 'Acepto sin preguntar', v: 1, fb: 'Puede ser correcto, pero conoce tus derechos.' }] },
        { quien: 'Familia', texto: 'Quieres dejar de trabajar un tiempo para cuidar de un familiar.', opciones: [
          { t: 'Me informo sobre la excedencia por cuidado de familiares', v: 2, fb: 'Es una suspensión con derechos.' },
          { t: 'Dejo de ir sin decir nada', v: 0, fb: 'Puede llevar a un despido.' },
          { t: 'Me despido', v: 1, fb: 'Hay opciones que no te hacen perder el empleo.' }] },
        { quien: 'Despido', texto: 'Te entregan una carta de despido sin hechos concretos.', opciones: [
          { t: 'Firmo solo como recibí y pido asesoramiento', v: 2, fb: 'Firmar el recibí no es aceptar.' },
          { t: 'Me niego a recogerla', v: 1, fb: 'Es mejor recogerla indicando «recibí».' },
          { t: 'Firmo que estoy de acuerdo', v: 0, fb: 'Puede dificultar tu reclamación.' }] },
        { quien: 'Reclamación', texto: 'Quieres reclamar el despido.', opciones: [
          { t: 'Presento la conciliación previa sin dejar pasar el plazo', v: 2, fb: 'El plazo es breve: hay que moverse rápido.' },
          { t: 'Espero unos meses', v: 0, fb: 'Puedes perder el derecho a reclamar.' },
          { t: 'Voy directamente a juicio sin conciliación', v: 1, fb: 'Normalmente hay que intentar antes la conciliación.' }] }
      ],
      finales: { alto: 'Has defendido tus derechos con calma y en plazo.', medio: 'Lo has hecho bien en parte; recuerda los plazos y los procedimientos.', bajo: 'Repasa la modificación, la suspensión y la extinción del contrato.' }
    }
  },
  6: {
    icono: 'users',
    lema: 'Juntos se negocia mejor: la representación da voz a la plantilla.',
    situacion: 'La plantilla de tu hospital quiere mejorar los turnos y la seguridad frente a las agresiones. ¿Quién negocia? ¿Qué se puede pedir? ¿Y si no hay acuerdo?',
    gancho: 'Conocerás la representación de los trabajadores, el convenio colectivo, cómo se negocia y qué ocurre en un conflicto.',
    ideas: [
      { t: 'Representación unitaria', x: 'Delegados y delegadas de personal y comité de empresa, elegidos por la plantilla, con competencias y garantías.' },
      { t: 'Representación sindical', x: 'Los sindicatos y sus secciones sindicales. La libertad sindical es un derecho fundamental.' },
      { t: 'Convenio colectivo', x: 'Acuerdo entre representantes de trabajadores y empresas que regula salarios, jornada, seguridad y otras condiciones.' },
      { t: 'Conflictos', x: 'Huelga (con servicios mínimos en servicios esenciales como la sanidad), cierre patronal y solución extrajudicial: mediación y arbitraje.' }
    ],
    caso: {
      titulo: 'La mesa del convenio',
      historia: 'El comité de empresa de una clínica negocia con la dirección. La plantilla pide mejorar el complemento de nocturnidad, medidas contra las agresiones y formación en nuevos equipos. La dirección quiere ampliar la productividad con más pacientes por profesional.',
      preguntas: ['¿Quiénes son las partes de la negociación?', 'Clasifica las peticiones: salariales, de seguridad e higiene, de productividad y tecnológicas.', 'Si no hay acuerdo y se convoca huelga, ¿qué deben garantizar en un centro sanitario?'],
      pistas: ['El comité de empresa y la dirección de la clínica.', 'Nocturnidad: salarial; agresiones: seguridad; pacientes por profesional: productividad; formación en equipos: tecnológica.', 'Los servicios mínimos para atender a los pacientes.']
    },
    autoeval: [
      { ce: 'CE 5.3', p: 'En una negociación colectiva, la subida del complemento de nocturnidad es una variable…', o: ['Salarial', 'Tecnológica', 'Ambiental'], ok: 0, si: 'Correcto.', no: 'Es una variable salarial.' },
      { ce: 'CE 5.3', p: 'Pedir protocolos contra las agresiones al personal es una variable de…', o: ['Seguridad e higiene', 'Productividad', 'Tecnología'], ok: 0, si: 'Bien.', no: 'Es una variable de seguridad e higiene.' },
      { ce: 'CE 5.3', p: 'La formación para usar nuevos equipos sanitarios es una variable…', o: ['Tecnológica', 'Salarial', 'Ninguna'], ok: 0, si: 'Correcto.', no: 'Es una variable tecnológica.' },
      { ce: 'CE 5.3', p: 'El resultado de una negociación colectiva con acuerdo es…', o: ['Un convenio colectivo', 'Un despido', 'Un contrato individual'], ok: 0, si: 'Bien.', no: 'El acuerdo se plasma en un convenio colectivo.' },
      { ce: 'CE 5.3', p: 'En una huelga en un hospital…', o: ['Hay que garantizar servicios mínimos', 'Se cierra todo el hospital', 'No se puede hacer huelga'], ok: 0, si: 'Correcto: es un servicio esencial.', no: 'Hay que garantizar servicios mínimos, porque es un servicio esencial.' }
    ],
    juego: {
      titulo: 'Mesa de negociación', rol: 'Delegado/a de personal', indicador: 'Acuerdo conseguido',
      intro: 'Representas a la plantilla de una clínica en la negociación del convenio. Negocia con inteligencia.',
      pasos: [
        { quien: 'Plantilla', texto: 'Hay muchas peticiones distintas.', opciones: [
          { t: 'Hago una encuesta y priorizo las peticiones', v: 2, fb: 'Una plataforma clara fortalece la negociación.' },
          { t: 'Pido todo a la vez', v: 0, fb: 'Sin prioridades es difícil llegar a acuerdos.' },
          { t: 'Elijo yo lo que me parece', v: 1, fb: 'Mejor escuchar a toda la plantilla.' }] },
        { quien: 'Dirección', texto: '«No podemos subir salarios este año».', opciones: [
          { t: 'Propongo mejoras en seguridad, formación y turnos', v: 2, fb: 'Negociar con varias variables abre acuerdos.' },
          { t: 'Me levanto de la mesa', v: 0, fb: 'La negociación exige diálogo.' },
          { t: 'Acepto sin más', v: 1, fb: 'Puedes buscar otras mejoras.' }] },
        { quien: 'Bloqueo', texto: 'No hay acuerdo tras varias reuniones.', opciones: [
          { t: 'Propongo una mediación', v: 2, fb: 'La solución extrajudicial puede desbloquear.' },
          { t: 'Convoco huelga sin preaviso', v: 0, fb: 'La huelga tiene un procedimiento.' },
          { t: 'Espero sin hacer nada', v: 1, fb: 'El conflicto no se resuelve solo.' }] },
        { quien: 'Huelga', texto: 'Finalmente se convoca huelga.', opciones: [
          { t: 'Me aseguro de que se cumplen los servicios mínimos', v: 2, fb: 'La atención a los pacientes está garantizada.' },
          { t: 'Que no trabaje nadie', v: 0, fb: 'En sanidad hay que mantener servicios mínimos.' },
          { t: 'Que decida cada uno', v: 1, fb: 'Los servicios mínimos son obligatorios.' }] }
      ],
      finales: { alto: '¡Acuerdo firmado! Un convenio que mejora las condiciones.', medio: 'Has conseguido algo; prepara mejor la estrategia.', bajo: 'Repasa la representación y la negociación colectiva.' }
    }
  },
  7: {
    icono: 'shield',
    lema: 'Cuidar a los demás empieza por cuidarte a ti.',
    situacion: 'Un pinchazo con una aguja, una lumbalgia al movilizar a un paciente, una agresión verbal en urgencias… ¿Son riesgos de tu trabajo?',
    gancho: 'Identificarás los factores de riesgo del sector sanitario y los daños que pueden producir: accidentes de trabajo y enfermedades profesionales.',
    ideas: [
      { t: 'Salud y trabajo', x: 'La salud es bienestar físico, mental y social. El trabajo puede mejorarla o dañarla. La prevención busca evitar los daños.' },
      { t: 'Daños profesionales', x: 'Accidente de trabajo (lesión con ocasión o por consecuencia del trabajo) y enfermedad profesional (incluida en la lista oficial).' },
      { t: 'Riesgos en sanidad', x: 'Seguridad (caídas, cortes), higiénicos (biológicos, químicos, radiaciones), ergonómicos (movilización de pacientes) y psicosociales (turnos, estrés, agresiones).' },
      { t: 'Marco y organismos', x: 'La Ley de Prevención de Riesgos Laborales fija derechos y deberes. OIT, Agencia Europea, INSST e Inspección de Trabajo vigilan y orientan.' }
    ],
    caso: {
      titulo: 'Un turno en medicina interna',
      historia: 'Durante un turno, Elena, TCAE, moviliza sola a un paciente pesado, recoge material punzante usado, limpia con un producto químico sin guantes y atiende a un familiar que le grita. Al final siente un fuerte dolor de espalda.',
      preguntas: ['Identifica los factores de riesgo del turno de Elena.', '¿Qué daños a la salud podrían producir?', '¿Su dolor de espalda podría ser un accidente de trabajo?'],
      pistas: ['Ergonómicos, biológicos, químicos y psicosociales.', 'Lesiones musculoesqueléticas, infecciones, dermatitis, estrés.', 'Sí, si es una lesión producida con ocasión o por consecuencia del trabajo.']
    },
    autoeval: [
      { ce: 'CE 1.1', p: 'Movilizar a pacientes sin ayuda ni grúa es un riesgo…', o: ['Ergonómico', 'Químico', 'Eléctrico'], ok: 0, si: 'Correcto.', no: 'Es un riesgo ergonómico.' },
      { ce: 'CE 1.1', p: 'Un pinchazo con una aguja usada es un riesgo…', o: ['Biológico', 'Psicosocial', 'Ruido'], ok: 0, si: 'Bien.', no: 'Es un riesgo biológico.' },
      { ce: 'CE 1.1', p: 'La turnicidad y la nocturnidad son factores de riesgo…', o: ['Psicosociales', 'Químicos', 'De seguridad'], ok: 0, si: 'Correcto.', no: 'Son factores psicosociales.' },
      { ce: 'CE 1.2', p: 'Una lesión sufrida con ocasión o por consecuencia del trabajo es…', o: ['Un accidente de trabajo', 'Una enfermedad común', 'Una incapacidad permanente siempre'], ok: 0, si: 'Bien.', no: 'Es un accidente de trabajo.' },
      { ce: 'CE 1.2', p: 'Una dermatitis por usar productos de limpieza sin protección es un daño derivado de un riesgo…', o: ['Químico', 'Ergonómico', 'Psicosocial'], ok: 0, si: 'Correcto.', no: 'Es un daño derivado de un riesgo químico.' }
    ],
    juego: {
      titulo: 'Turno seguro', rol: 'TCAE en planta', indicador: 'Salud protegida',
      intro: 'Empieza tu turno en planta. Detecta los riesgos antes de que te hagan daño.',
      pasos: [
        { quien: 'Paciente', texto: 'Hay que cambiar de postura a un paciente muy pesado.', opciones: [
          { t: 'Pido ayuda o uso la grúa y aplico técnicas de movilización', v: 2, fb: 'Evitas lesiones musculoesqueléticas.' },
          { t: 'Lo hago sola/o, rápido', v: 0, fb: 'Alto riesgo de lesión de espalda.' },
          { t: 'Espero a que venga alguien sin avisar', v: 1, fb: 'Mejor pedir ayuda activamente.' }] },
        { quien: 'Material', texto: 'Hay una aguja usada en la bandeja.', opciones: [
          { t: 'La deposito en el contenedor de punzantes sin reencapuchar', v: 2, fb: 'Así evitas pinchazos.' },
          { t: 'La reencapucho y la tiro a la papelera', v: 0, fb: 'Reencapuchar causa muchos pinchazos.' },
          { t: 'La dejo para luego', v: 1, fb: 'Puede pinchar a otra persona.' }] },
        { quien: 'Limpieza', texto: 'Tienes que usar un desinfectante fuerte.', opciones: [
          { t: 'Leo la etiqueta y uso guantes', v: 2, fb: 'Previenes daños por riesgo químico.' },
          { t: 'Lo uso sin protección', v: 0, fb: 'Riesgo de dermatitis o irritaciones.' },
          { t: 'Lo mezclo con lejía para que sea más fuerte', v: 0, fb: 'Las mezclas pueden ser tóxicas.' }] },
        { quien: 'Familiar', texto: 'Un familiar te grita y te amenaza.', opciones: [
          { t: 'Mantengo la calma, pido apoyo y lo comunico según el protocolo', v: 2, fb: 'Las agresiones son un riesgo psicosocial que se registra y se previene.' },
          { t: 'Le grito yo también', v: 0, fb: 'Escala el conflicto.' },
          { t: 'No digo nada a nadie', v: 1, fb: 'Comunicarlo ayuda a prevenir otras agresiones.' }] }
      ],
      finales: { alto: '¡Turno sin incidentes! Reconoces los riesgos de tu trabajo.', medio: 'Has evitado algunos riesgos; revisa los demás.', bajo: 'Repasa los factores de riesgo del sector sanitario.' }
    }
  },
  8: {
    icono: 'warn',
    lema: 'La mejor protección es la que evita el riesgo.',
    situacion: 'En tu unidad hay suelos mojados, poca ventilación y los guantes se acaban a menudo. ¿Qué medidas van primero: las colectivas o las individuales?',
    gancho: 'Aplicarás los principios de la prevención, las medidas de protección colectiva e individual, la señalización y el papel de los delegados de prevención.',
    ideas: [
      { t: 'Principios de prevención', x: 'Evitar los riesgos, evaluar los que no se pueden evitar, combatirlos en su origen, adaptar el trabajo a la persona y anteponer la protección colectiva a la individual.' },
      { t: 'Protección colectiva', x: 'Protege a varias personas a la vez: grúas de movilización, contenedores de punzantes, ventilación, barandillas.' },
      { t: 'EPI en sanidad', x: 'Guantes, mascarillas, batas, gafas o pantallas. Se usan cuando el riesgo no se puede evitar de otra forma.' },
      { t: 'Señalización y representación', x: 'Las señales advierten, prohíben, obligan o informan. Los delegados de prevención y el comité de seguridad y salud participan en la prevención.' }
    ],
    caso: {
      titulo: 'La unidad de aislamiento',
      historia: 'En una unidad con pacientes en aislamiento faltan mascarillas de protección respiratoria, la señalización de la zona es confusa y el personal se queja de que el suelo resbala al fregar. La delegada de prevención recoge las quejas.',
      preguntas: ['¿Qué factores de riesgo hay y qué daños pueden causar?', 'Propón una medida colectiva y una individual para cada riesgo.', '¿Qué puede hacer la delegada de prevención?'],
      pistas: ['Biológico (contagio), caídas al mismo nivel.', 'Señalización y procedimientos de limpieza; EPI respiratorio y calzado adecuado.', 'Comunicarlo, proponer medidas y pedir que se evalúe el riesgo.']
    },
    autoeval: [
      { ce: 'CE 1.3', p: 'Según los principios de prevención…', o: ['Primero la protección individual', 'La protección colectiva se antepone a la individual', 'Solo hay protección individual'], ok: 1, si: 'Correcto.', no: 'La protección colectiva se antepone a la individual.' },
      { ce: 'CE 1.3', p: 'Una grúa para movilizar pacientes es una medida de…', o: ['Protección colectiva', 'Protección individual', 'Señalización'], ok: 0, si: 'Bien.', no: 'Es una medida de protección colectiva.' },
      { ce: 'CE 1.3', p: 'Una señal redonda con fondo azul indica…', o: ['Obligación', 'Prohibición', 'Advertencia'], ok: 0, si: 'Correcto.', no: 'Las señales redondas azules son de obligación.' },
      { ce: 'CE 1.1', p: 'El suelo mojado sin señalizar es un factor de riesgo…', o: ['De seguridad (caídas)', 'Biológico', 'Psicosocial'], ok: 0, si: 'Bien.', no: 'Es un riesgo de seguridad: caídas al mismo nivel.' },
      { ce: 'CE 1.2', p: 'Trabajar sin mascarilla adecuada con pacientes infecciosos puede provocar…', o: ['Un contagio', 'Una quemadura', 'Una caída'], ok: 0, si: 'Correcto.', no: 'Puede provocar un contagio por riesgo biológico.' }
    ],
    juego: {
      titulo: 'Plan anti-riesgos', rol: 'Delegado/a de prevención', indicador: 'Nivel de protección',
      intro: 'Eres delegado/a de prevención en un hospital. Propón las mejores medidas.',
      pasos: [
        { quien: 'Planta', texto: 'Muchas lumbalgias por movilizar pacientes.', opciones: [
          { t: 'Pido grúas y formación en movilización', v: 2, fb: 'Medida colectiva más formación.' },
          { t: 'Recomiendo fajas para todos', v: 1, fb: 'Es individual y no evita el riesgo.' },
          { t: 'Es parte del trabajo', v: 0, fb: 'El riesgo se puede reducir.' }] },
        { quien: 'Almacén', texto: 'Se acaban a menudo los guantes y mascarillas.', opciones: [
          { t: 'Propongo un sistema de control del stock de EPI', v: 2, fb: 'Los EPI deben estar siempre disponibles.' },
          { t: 'Que reutilicen los guantes', v: 0, fb: 'Los EPI de un solo uso no se reutilizan.' },
          { t: 'Que cada uno traiga los suyos', v: 1, fb: 'La empresa debe proporcionarlos.' }] },
        { quien: 'Pasillo', texto: 'Hay zonas de riesgo sin señalizar.', opciones: [
          { t: 'Pido la señalización adecuada', v: 2, fb: 'La señalización informa y previene.' },
          { t: 'Pongo un papel escrito a mano', v: 1, fb: 'Mejor la señalización normalizada.' },
          { t: 'No hace falta', v: 0, fb: 'Las señales evitan accidentes.' }] },
        { quien: 'Comité', texto: 'Se reúne el comité de seguridad y salud.', opciones: [
          { t: 'Presento las quejas con datos y propuestas', v: 2, fb: 'Participar con datos mejora la prevención.' },
          { t: 'No voy', v: 0, fb: 'Es tu función como delegado/a.' },
          { t: 'Voy, pero sin preparar nada', v: 1, fb: 'Prepara datos y propuestas.' }] }
      ],
      finales: { alto: 'Hospital más seguro gracias a tus propuestas.', medio: 'Buenas medidas; prioriza siempre las colectivas.', bajo: 'Repasa los principios de prevención y los EPI.' }
    }
  },
  9: {
    icono: 'aid',
    lema: 'En una emergencia, saber qué hacer salva vidas.',
    situacion: 'Suena la alarma de incendio en tu planta y, mientras evacuáis, una compañera se desploma. ¿Qué haces primero?',
    gancho: 'Conocerás la organización de la prevención, el plan de autoprotección y los primeros auxilios: conducta PAS, triaje, soporte vital básico, inmovilización y traslado.',
    ideas: [
      { t: 'Organización de la prevención', x: 'La empresa organiza la prevención con servicios propios o ajenos y profesionales de distintos niveles. Las auditorías revisan el sistema.' },
      { t: 'Plan de autoprotección', x: 'Define cómo actuar ante emergencias: alarma, evacuación, equipos de emergencia y medios contra incendios.' },
      { t: 'Conducta PAS', x: 'Proteger, Avisar (112) y Socorrer. La cadena de supervivencia mejora las posibilidades de vida.' },
      { t: 'Soporte vital y triaje', x: 'Con varios heridos, se prioriza al de mayor riesgo vital que se pueda salvar. RCP y DEA ante una parada; control de hemorragias; no mover si se sospecha lesión de columna.' }
    ],
    caso: {
      titulo: 'Emergencia en la planta',
      historia: 'Durante una evacuación por humo, una compañera cae por las escaleras y no se mueve, otro compañero tiene una herida que sangra mucho en el brazo y un paciente está nervioso pero camina.',
      preguntas: ['¿Qué haces primero según la conducta PAS?', '¿En qué orden atiendes a las tres personas?', '¿Qué haces si la compañera no respira?'],
      pistas: ['Proteger la zona, avisar al 112 y luego socorrer.', 'Primero las situaciones de riesgo vital: comprueba la respiración de la compañera y controla la hemorragia; el paciente que camina puede esperar.', 'Iniciar RCP y pedir el DEA.']
    },
    autoeval: [
      { ce: 'CE 2.1', p: 'Con varios heridos, ¿a quién atiendes primero?', o: ['Al que más grita', 'Al que tiene un riesgo vital mayor y se puede salvar', 'Al que está más cerca'], ok: 1, si: 'Correcto: criterio de mayor riesgo vital.', no: 'Se prioriza al de mayor riesgo vital que puede salvarse.' },
      { ce: 'CE 2.2', p: 'La conducta PAS significa…', o: ['Proteger, Avisar y Socorrer', 'Pedir, Ayudar y Salir', 'Parar, Analizar y Seguir'], ok: 0, si: 'Bien.', no: 'Proteger, Avisar y Socorrer.' },
      { ce: 'CE 2.3', p: 'Ante una persona inconsciente que no respira con normalidad…', o: ['Inicias RCP y pides un DEA', 'Le das agua', 'Esperas a que despierte'], ok: 0, si: 'Correcto.', no: 'Hay que iniciar RCP y pedir un DEA.' },
      { ce: 'CE 2.2', p: 'Ante una hemorragia externa abundante, lo primero es…', o: ['Comprimir directamente la herida', 'Lavar con alcohol', 'Poner hielo'], ok: 0, si: 'Bien.', no: 'Lo primero es comprimir directamente la herida.' },
      { ce: 'CE 1.3', p: 'El plan de autoprotección sirve para…', o: ['Organizar la respuesta ante emergencias', 'Calcular nóminas', 'Elegir el menú'], ok: 0, si: 'Correcto.', no: 'Organiza la respuesta ante emergencias: evacuación, alarma y equipos.' }
    ],
    juego: {
      titulo: 'Código emergencia', rol: 'TCAE del equipo de emergencia', indicador: 'Vidas protegidas',
      intro: 'Suena la alarma en tu planta. Actúa según el plan de autoprotección y los primeros auxilios.',
      pasos: [
        { quien: 'Alarma', texto: 'Hay humo en el pasillo.', opciones: [
          { t: 'Sigo el plan de autoprotección y ayudo a evacuar', v: 2, fb: 'El plan organiza la respuesta.' },
          { t: 'Uso el ascensor', v: 0, fb: 'En un incendio no se usa el ascensor.' },
          { t: 'Voy a por mis cosas', v: 1, fb: 'Lo primero son las personas.' }] },
        { quien: 'Compañera', texto: 'Una compañera ha caído y no se mueve.', opciones: [
          { t: 'Me aseguro de que la zona es segura, aviso al 112 y la valoro', v: 2, fb: 'Conducta PAS correcta.' },
          { t: 'La levanto rápido', v: 0, fb: 'Podría tener una lesión de columna.' },
          { t: 'Grito pidiendo ayuda y me voy', v: 1, fb: 'Avisa, pero quédate a socorrer si es seguro.' }] },
        { quien: 'Valoración', texto: 'No responde y no respira con normalidad.', opciones: [
          { t: 'Inicio RCP y pido el DEA', v: 2, fb: 'Cada minuto cuenta.' },
          { t: 'La pongo de lado y espero', v: 0, fb: 'Si no respira, la RCP es urgente.' },
          { t: 'Le echo agua', v: 0, fb: 'No sirve: hay que iniciar RCP.' }] },
        { quien: 'Herido', texto: 'Un compañero sangra mucho por el brazo.', opciones: [
          { t: 'Pido a alguien que comprima la herida mientras sigo con la RCP', v: 2, fb: 'Organizas la ayuda por prioridades.' },
          { t: 'Dejo la RCP para atenderle', v: 0, fb: 'La parada es lo más urgente.' },
          { t: 'Le digo que se apañe', v: 1, fb: 'Pide ayuda a otra persona.' }] }
      ],
      finales: { alto: 'Emergencia controlada: has actuado con orden y prioridades.', medio: 'Has ayudado; repasa la secuencia de actuación.', bajo: 'Repasa la conducta PAS, el triaje y la RCP.' }
    }
  }
};
