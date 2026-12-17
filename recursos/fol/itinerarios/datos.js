/* Tema interactivo · FOL (1.º Cuidados Auxiliares de Enfermería) · UD 1 «Itinerarios profesionales»
   Capacidades terminales CT 3 y CT 4; criterios 4.1, 4.2, 4.3, 3.2 y 3.3. Contenidos de la programación didáctica de FOL.
   Textos, casos y actividades originales. Personas y ofertas ficticias.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
window.CDATOS = {
  id: 'fol-itinerarios',
  modulo: { k: 'fol', nombre: 'FOL', largo: 'Formación y Orientación Laboral', color: '#8C2A4E', dark: '#6B1F3B', t: '#F6E6EC', t2: '#EDD0DB' },
  ud: { n: 1, t: 'Itinerarios profesionales', tab: 'aprende' },
  titulo: 'Tema interactivo: tu itinerario profesional como TCAE',
  tipo: 'Tema interactivo',
  icono: 'compass',
  lema: 'Conócete, elige sin estereotipos, descubre qué estudios y empleos tienes a tu alcance, prepara tu candidatura para una oferta real y aprende a darte de alta si decides trabajar por tu cuenta.',
  ra: { n: '3 y 4', x: 'CT 3: Diferenciar las formas y procedimientos de inserción en la realidad laboral como trabajador por cuenta ajena o por cuenta propia. CT 4: Orientarse en el mercado de trabajo, identificando sus propias capacidades e intereses y el itinerario profesional más idóneo.' },
  ce: [
    { l: '4.1', x: 'Identificar y evaluar las capacidades, actitudes y conocimientos propios con valor profesionalizador.' },
    { l: '4.2', x: 'Definir los intereses individuales y sus motivaciones, evitando, en su caso, los condicionamientos por razón de sexo o de otra índole.' },
    { l: '4.3', x: 'Identificar la oferta formativa y la demanda laboral referida a sus intereses.' },
    { l: '3.2', x: 'Describir el proceso que hay que seguir y elaborar la documentación necesaria para la obtención de un empleo, partiendo de una oferta de trabajo de acuerdo con su perfil profesional.' },
    { l: '3.3', x: 'Identificar y cumplimentar correctamente los documentos necesarios, de acuerdo con la legislación vigente para constituirse en trabajador por cuenta propia.' }
  ],
  entrega: {
    t: 'Tu proyecto profesional en PDF',
    x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Reúne tu autoevaluación, tus intereses, tu itinerario formativo y laboral, tu currículum y tu carta para una oferta, y los datos de tu alta simulada como persona autónoma.'
  },
  privacidad: 'En el currículum y en el alta simulada no escribas tu DNI, tu dirección ni tu teléfono reales: usa datos inventados. Tu nombre basta.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'conocerte', t: 'Lo que sabes, lo que haces y cómo eres', d: 'Hard skills y soft skills: conocimientos, destrezas y actitudes con valor profesional.', ce: ['4.1'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Tu <b>proyecto profesional</b> empieza por conocerte. Las empresas buscan tres cosas: <b>conocimientos</b> (lo que sabes), <b>capacidades o destrezas</b> (lo que sabes hacer) y <b>actitudes</b> (cómo te comportas). En el trabajo de un TCAE, las tres se notan en cada turno.' },
        { t: 'claves', items: [
          { ic: 'tool', b: 'Hard skills (habilidades duras)', p: 'Los conocimientos y las destrezas técnicas de la profesión. Se aprenden en el ciclo y en las prácticas, se pueden medir y se demuestran con el título, los certificados o una prueba práctica: tomar constantes, movilizar con técnica segura, esterilizar material.' },
          { ic: 'users', b: 'Soft skills (habilidades blandas)', p: 'Las actitudes y habilidades personales y de relación: empatía, comunicación, trabajo en equipo, responsabilidad, gestión del estrés, adaptación a los cambios. Son más difíciles de medir, pero en sanidad pesan tanto como las técnicas, y en una entrevista se demuestran con ejemplos concretos.' }
        ] },
        { t: 'tabla', cab: ['Tipo', 'Ejemplos en cuidados auxiliares de enfermería'], filas: [
          ['Conocimientos (hard skills)', 'Higiene y confort del paciente, constantes vitales, prevención de infecciones, esterilización, alimentación, documentación clínica básica.'],
          ['Capacidades y destrezas (hard skills)', 'Movilizar a un paciente con técnica segura, hacer una cama ocupada, tomar la tensión, preparar material, registrar datos con precisión.'],
          ['Actitudes (soft skills)', 'Empatía, respeto a la intimidad, discreción, paciencia, responsabilidad, trabajo en equipo, puntualidad, calma ante situaciones difíciles.']
        ] },
        { t: 'nota', tipo: 't', b: 'Recurso de esta unidad.', x: 'La infografía «Matriz DAFO del TCAE» resume fortalezas, debilidades, amenazas y oportunidades de la profesión. Úsala para comparar con tu autoevaluación.' },
        { t: 'act', id: 'autoeval', h: 'Tu autoevaluación', ce: ['4.1'], modo: 'Individual · 20 min',
          campos: [
            { k: 'clas_tipo', t: 'clas', cats: ['Conocimiento', 'Capacidad o destreza', 'Actitud'], items: [
              { x: 'Saber qué es una infección relacionada con la asistencia sanitaria.', ok: 0, fb: 'Es saber.' },
              { x: 'Cambiar de posición a un paciente encamado sin hacerse daño.', ok: 1, fb: 'Es saber hacer.' },
              { x: 'Tratar con respeto a un paciente desorientado.', ok: 2, fb: 'Es cómo te comportas.' },
              { x: 'Conocer las técnicas de esterilización.', ok: 0, fb: 'Conocimiento técnico.' },
              { x: 'Guardar el secreto sobre lo que ves y oyes en la planta.', ok: 2, fb: 'Discreción y ética.' },
              { x: 'Tomar la temperatura y registrarla correctamente.', ok: 1, fb: 'Destreza técnica.' }
            ] },
            { k: 'clas_skills', t: 'clas', cats: ['Hard skill', 'Soft skill'], items: [
              { x: 'Hacer una cama ocupada sin molestar al paciente.', ok: 0, fb: 'Destreza técnica que se aprende y se mide.' },
              { x: 'Mantener la calma cuando un familiar se enfada.', ok: 1, fb: 'Gestión de emociones y comunicación.' },
              { x: 'Conocer los tipos de residuos sanitarios y dónde va cada uno.', ok: 0, fb: 'Conocimiento técnico.' },
              { x: 'Avisar a la compañera del turno siguiente de lo que ha pasado con un paciente.', ok: 1, fb: 'Comunicación y trabajo en equipo.' },
              { x: 'Manejar la aplicación de registro de cuidados del centro.', ok: 0, fb: 'Competencia digital técnica.' },
              { x: 'Adaptarte a un cambio de planta con un día de aviso.', ok: 1, fb: 'Flexibilidad y adaptación.' }
            ] },
            { k: 'escala', t: 'escala', l: '¿Cómo te ves hoy?', niv: ['Me cuesta mucho', 'Me cuesta', 'Bien', 'Es mi punto fuerte'], items: ['Conocimientos técnicos del ciclo', 'Destreza en las técnicas de cuidados', 'Empatía y trato con pacientes', 'Trabajo en equipo', 'Organización y puntualidad', 'Calma ante situaciones difíciles', 'Comunicación con familias', 'Manejo de programas y aplicaciones'] },
            { k: 'fuerte', t: 'area', l: 'Tus tres puntos fuertes con valor profesional (al menos una hard skill y una soft skill) y una situación (en el ciclo, en prácticas, en tu vida) en la que demostraste cada uno.', rows: 5, min: 60 },
            { k: 'mejora', t: 'area', l: 'Dos aspectos que debes mejorar y qué harás para conseguirlo.', rows: 3, min: 30 }
          ] }
      ]
    },
    /* ---------------- PASO 2 ---------------- */
    {
      id: 'intereses', t: 'Tus intereses, sin estereotipos', d: 'Qué te motiva y cómo evitar que el sexo u otros prejuicios decidan por ti.', ce: ['4.2'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Los <b>intereses</b> son las actividades que te atraen; las <b>motivaciones</b>, lo que te mueve a trabajar (ayudar, estabilidad, aprender, ganar más, horario, prestigio). Conocerlos te ayuda a elegir dónde vas a estar a gusto.' },
        { t: 'p', x: 'Los <b>estereotipos</b> son ideas preconcebidas sobre lo que «corresponde» a cada persona por su sexo, su edad, su origen o su aspecto. En sanidad hay muchos: «cuidar es cosa de mujeres», «los hombres van a quirófano o a urgencias», «a cierta edad ya no se cambia de profesión». Pueden limitar tus opciones sin que te des cuenta.' },
        { t: 'nota', tipo: 'info', b: 'Igualdad.', x: 'La ley prohíbe discriminar en el acceso al empleo y en la formación por razón de sexo y otras circunstancias personales. Ninguna oferta puede pedir un sexo determinado salvo que sea un requisito profesional esencial y justificado.' },
        { t: 'act', id: 'motiv', h: 'Lo que te mueve', ce: ['4.2'], modo: 'Individual · 20 min',
          campos: [
            { k: 'servicios', t: 'chk', l: '¿En qué servicios o entornos te gustaría trabajar?', ops: ['Hospitalización (planta)', 'Quirófano y esterilización', 'Urgencias', 'Pediatría y neonatos', 'Salud mental', 'Atención primaria', 'Residencias de mayores', 'Ayuda a domicilio', 'Consultas dentales', 'Centros de personas con discapacidad'] },
            { k: 'motivos', t: 'chk', l: '¿Qué te motiva más en un trabajo?', ops: ['Ayudar a las personas', 'Estabilidad', 'Buen sueldo', 'Horario compatible', 'Aprender cosas nuevas', 'Buen ambiente de equipo', 'Reconocimiento', 'Posibilidad de ascender'] },
            { k: 'clas_ester', t: 'clas', cats: ['Estereotipo', 'Elección basada en intereses'], items: [
              { x: '«No me presento a quirófano porque eso es más de chicos.»', ok: 0, fb: 'El sexo no determina la capacidad.' },
              { x: '«Prefiero pediatría porque disfruto con los niños y ya hice voluntariado.»', ok: 1, fb: 'Elección basada en experiencia e interés.' },
              { x: '«Un chico en una residencia no pega.»', ok: 0, fb: 'Prejuicio sin base.' },
              { x: '«Elijo urgencias porque me motiva el ritmo y trabajo bien bajo presión.»', ok: 1, fb: 'Interés y capacidad.' }
            ] },
            { k: 'reflex', t: 'area', l: '¿Algún estereotipo ha influido en tus decisiones o en las de alguien que conoces? ¿Cómo lo afrontarías ahora?', rows: 4, min: 50 }
          ] }
      ]
    },
    /* ---------------- PASO 3 ---------------- */
    {
      id: 'opciones', t: 'Estudios y empleo a tu alcance', d: 'Oferta formativa, demanda laboral en el sector y tu itinerario.', ce: ['4.3'], tiempo: '1 o 2 sesiones',
      bloques: [
        { t: 'h', x: 'Seguir formándote' },
        { t: 'tabla', cab: ['Opción', 'Qué te ofrece'], filas: [
          ['Otro ciclo de grado medio', 'Ampliar perfil: por ejemplo, Farmacia y Parafarmacia, Emergencias Sanitarias o Atención a Personas en Situación de Dependencia.'],
          ['Ciclo de grado superior', 'Con el título de técnico puedes acceder: Higiene Bucodental, Laboratorio Clínico y Biomédico, Imagen para el Diagnóstico, Documentación y Administración Sanitarias, Dietética, Anatomía Patológica…'],
          ['Bachillerato', 'Para acceder a la universidad (por ejemplo, Enfermería) por la vía general.'],
          ['Formación continua', 'Cursos del servicio de salud, de la empresa o de los servicios de empleo; acreditación de competencias adquiridas trabajando.']
        ] },
        { t: 'h', x: 'Dónde trabaja un TCAE' },
        { t: 'tabla', cab: ['Sector', 'Ejemplos', 'Cómo se accede'], filas: [
          ['Público', 'Hospitales y centros de salud del Servicio Andaluz de Salud (SAS), centros sociosanitarios públicos.', 'Bolsa de empleo para contratos temporales y oferta pública de empleo (oposición o concurso-oposición) para plaza fija. Personal estatutario.'],
          ['Privado', 'Hospitales y clínicas privadas, residencias, centros de día, ayuda a domicilio, consultas dentales, mutuas.', 'Proceso de selección de la empresa: currículum, pruebas y entrevista. Personal laboral con contrato.'],
          ['Por cuenta propia', 'Servicios de cuidados y acompañamiento a domicilio.', 'Alta como persona autónoma (paso 6).']
        ] },
        { t: 'act', id: 'itin', h: 'Tu itinerario', ce: ['4.3'], modo: 'Individual · 25 min',
          campos: [
            { k: 'oferta_f', t: 'area', l: 'Busca en la web de tu consejería de educación o en TodoFP una opción formativa que te interese después del ciclo. ¿Qué es, dónde se estudia y por qué encaja con tus intereses?', rows: 4, min: 50 },
            { k: 'demanda', t: 'area', l: 'Busca dos ofertas de empleo de TCAE (portal de empleo, servicio público de empleo o bolsa del SAS). ¿Qué piden y qué ofrecen? ¿Encajan con tus intereses del paso 2?', rows: 4, min: 50 },
            { k: 'plan', t: 'filas', l: 'Tu itinerario a tres años', item: 'Meta', min: 3, max: 5,
              cols: [
                { k: 'cuando', l: 'Cuándo', t: 'sel', ops: ['Al terminar el ciclo', 'En 1 año', 'En 2 años', 'En 3 años'] },
                { k: 'que', l: 'Qué (estudio o empleo)', ph: 'Ej.: bolsa del SAS, grado superior…' },
                { k: 'como', l: 'Cómo lo conseguiré', ph: 'Pasos concretos' }
              ] }
          ] }
      ]
    },
    /* ---------------- PASO 4 ---------------- */
    {
      id: 'candidatura', t: 'De la oferta a tu candidatura', d: 'Proceso de búsqueda, currículum y carta de presentación para una oferta concreta.', ce: ['3.2'], tiempo: '2 sesiones',
      bloques: [
        { t: 'flujo', rutas: [ { b: 'El proceso para conseguir un empleo', pasos: ['Buscar ofertas', 'Analizar la oferta', 'Adaptar el currículum', 'Escribir la carta', 'Enviar y hacer seguimiento', 'Pruebas y entrevista'] } ] },
        { t: 'tabla', cab: ['Fuente', 'Ejemplos'], filas: [
          ['Servicios públicos de empleo', 'Servicio Andaluz de Empleo, SEPE, red EURES para Europa.'],
          ['Portales y redes', 'Portales generalistas y sanitarios, redes profesionales.'],
          ['Bolsas públicas', 'Bolsa del SAS y de otros servicios de salud.'],
          ['Contacto directo', 'Autocandidatura en residencias, clínicas, empresas de ayuda a domicilio; contactos de tus prácticas.']
        ] },
        { t: 'ej', abierto: true, s: 'La oferta', x: '<p><b>Residencia Los Almendros</b> (ficticia) busca <b>TCAE</b> para unidad de personas mayores dependientes. Funciones: higiene y confort, alimentación, movilizaciones, apoyo en actividades. Se valora: experiencia o prácticas en geriatría, curso de movilización de pacientes, trato cercano, trabajo en equipo, disponibilidad para turnos rotativos. Contrato de sustitución de verano con posibilidad de continuidad. Envío de currículum y carta a la dirección de enfermería.</p>' },
        { t: 'claves', items: [
          { ic: 'list', b: 'Currículum', p: 'Una o dos páginas: datos de contacto, perfil profesional en tres líneas, formación, experiencia (también las prácticas), competencias e idiomas. Adapta el orden y las palabras a la oferta.' },
          { ic: 'mail', b: 'Carta de presentación', p: 'Breve: a quién te diriges y para qué puesto, por qué encajas (dos o tres razones ligadas a la oferta), qué aportas, despedida y disponibilidad para una entrevista.' },
          { ic: 'globe', b: 'Europass', p: 'Modelo europeo de currículum que facilita trabajar o estudiar en otros países de la Unión Europea. La red EURES publica ofertas en Europa.' }
        ] },
        { t: 'act', id: 'cv', h: 'Tu currículum para la oferta', ce: ['3.2'], modo: 'Individual · 30 min',
          campos: [
            { k: 'perfil', t: 'area', l: 'Perfil profesional (tres líneas adaptadas a la oferta)', rows: 3, min: 40 },
            { k: 'formacion', t: 'area', l: 'Formación (de la más reciente a la más antigua)', rows: 3, min: 20 },
            { k: 'experiencia', t: 'area', l: 'Experiencia: prácticas, empleos y voluntariado, con funciones', rows: 4, min: 40 },
            { k: 'competencias', t: 'area', l: 'Competencias que pide la oferta y que tienes (técnicas y personales)', rows: 3, min: 30 }
          ] },
        { t: 'act', id: 'carta', h: 'Tu carta de presentación', ce: ['3.2'], modo: 'Individual · 25 min',
          campos: [
            { k: 'carta', t: 'area', l: 'Escribe la carta para la Residencia Los Almendros (150-250 palabras).', rows: 10, min: 150 },
            { k: 'chk_carta', t: 'chk', l: 'Revisa tu carta', ops: ['Nombro el puesto y dónde vi la oferta', 'Doy al menos dos razones ligadas a la oferta', 'Menciono mis prácticas o experiencia en geriatría', 'Digo mi disponibilidad para turnos', 'No repito el currículum', 'Sin faltas de ortografía', 'Cierro pidiendo una entrevista'] }
          ] }
      ]
    },
    /* ---------------- PASO 5 ---------------- */
    {
      id: 'seleccion', t: 'La selección y trabajar en Europa', d: 'Pruebas, dinámicas, entrevista y herramientas para buscar empleo en la Unión Europea.', ce: ['3.2'], tiempo: '1 sesión',
      bloques: [
        { t: 'tabla', cab: ['Fase', 'Qué valoran', 'Consejo'], filas: [
          ['Pruebas y test', 'Conocimientos técnicos, razonamiento, personalidad.', 'Repasa técnicas básicas: constantes, higiene, movilización, prevención de infecciones.'],
          ['Pruebas prácticas', 'Destreza: hacer una cama, una movilización, colocar EPI.', 'Explica lo que haces y cuida la seguridad del paciente.'],
          ['Dinámica de grupo', 'Cooperación, comunicación, liderazgo.', 'Escucha, aporta y no acapares.'],
          ['Entrevista', 'Motivación, actitudes, encaje con el equipo.', 'Prepara ejemplos con situación, acción y resultado. Pregunta al final.']
        ] },
        { t: 'act', id: 'entrevista', h: 'Prepara la entrevista', ce: ['3.2'], modo: 'Individual · 20 min',
          campos: [
            { k: 'test_ent', t: 'test', items: [
              { q: '«¿Qué harías si un residente se niega a ducharse?»', ops: ['Obligarle', 'Respetar, preguntar el motivo, buscar una alternativa y comunicarlo a enfermería', 'Dejarlo sin higiene sin decir nada', 'Llamar a su familia para que le convenza'], ok: 1, fb: 'Respeto, empatía y comunicación con el equipo.' },
              { q: '«¿Cuál es tu mayor defecto?» La mejor respuesta…', ops: ['«No tengo»', 'Un aspecto real que estás mejorando y cómo', '«Soy perfeccionista» sin más', 'Hablar mal de tu centro de prácticas'], ok: 1, fb: 'Sinceridad y plan de mejora.' }
            ] },
            { k: 'star', t: 'area', l: 'Prepara un ejemplo para «Cuéntame una situación difícil con un paciente»: situación, qué hiciste y qué resultado tuvo.', rows: 4, min: 50 },
            { k: 'pregunta', t: 'area', l: 'Escribe dos preguntas que harías al final de la entrevista.', rows: 2, min: 20 }
          ] }
      ]
    },
    /* ---------------- PASO 6 ---------------- */
    {
      id: 'autonomo', t: 'Trabajar por tu cuenta: el alta', d: 'Los documentos para darte de alta como persona autónoma y cómo se cumplimentan.', ce: ['3.3'], tiempo: '1 o 2 sesiones',
      bloques: [
        { t: 'p', x: 'Una persona TCAE puede trabajar por cuenta propia, por ejemplo prestando cuidados auxiliares y acompañamiento a domicilio. Para hacerlo legalmente necesita dos altas, que hoy se hacen por internet:' },
        { t: 'claves', items: [
          { ic: 'list', b: 'Alta en Hacienda', p: '<b>Declaración censal de alta</b> (modelo 036) en la Agencia Tributaria: datos personales, domicilio fiscal, actividad que vas a ejercer, fecha de inicio y cómo tributarás en el IRPF y en el IVA.' },
          { ic: 'shield', b: 'Alta en la Seguridad Social', p: '<b>Alta en el Régimen Especial de Trabajadores Autónomos</b> en la Tesorería General de la Seguridad Social: actividad, fecha de alta, rendimientos netos que prevés (de ellos depende la cuota) y la mutua que cubrirá los accidentes de trabajo.' },
          { ic: 'target', b: 'Ayuntamiento', p: 'Si abres un local, licencia de apertura o declaración responsable.' }
        ] },
        { t: 'nota', tipo: 'info', b: 'Cuota reducida.', x: 'Quien se da de alta por primera vez como autónomo (o no lo ha estado en los dos años anteriores) paga una cuota reducida durante los primeros doce meses, que puede prolongarse otros doce si sus rendimientos netos no llegan al salario mínimo interprofesional. El importe lo fija cada año la Ley de Presupuestos.' },
        { t: 'nota', tipo: 'warn', b: 'Simulación.', x: 'El formulario siguiente recoge los datos principales de las dos altas para practicar. No es el modelo oficial: los oficiales se rellenan en las sedes electrónicas de la Agencia Tributaria y de la Seguridad Social. Usa datos inventados.' },
        { t: 'act', id: 'alta', h: 'Cumplimenta tu alta simulada', ce: ['3.3'], modo: 'Individual · 30 min',
          x: '<p><b>Caso:</b> vas a prestar cuidados auxiliares y acompañamiento a personas mayores en sus domicilios, a partir del 1 de septiembre, sin local, trabajando sola o solo.</p>',
          campos: [
            { k: 'a_nombre', t: 'texto', l: 'Nombre y apellidos (puedes inventarlos)' },
            { k: 'a_nif', t: 'texto', l: 'NIF (inventado, por ejemplo 00000000T)' },
            { k: 'a_dom', t: 'texto', l: 'Domicilio fiscal (inventado)' },
            { k: 'a_act', t: 'texto', l: 'Descripción de la actividad' },
            { k: 'a_fecha', t: 'texto', l: 'Fecha de inicio de la actividad' },
            { k: 'a_local', t: 'sel', l: '¿Dónde se ejerce la actividad?', ops: ['En el domicilio de los clientes, sin local propio', 'En un local alquilado', 'En mi vivienda'] },
            { k: 'a_irpf', t: 'sel', l: 'Método del IRPF', ops: ['Estimación directa simplificada', 'Estimación directa normal', 'Estimación objetiva (módulos)'] },
            { k: 'a_rend', t: 'texto', l: 'Rendimientos netos mensuales previstos (€)' },
            { k: 'a_reduc', t: 'sel', l: '¿Solicitas la cuota reducida por inicio de actividad?', ops: ['Sí, es mi primera alta', 'No, ya estuve de alta en los dos últimos años'] },
            { k: 'a_mutua', t: 'texto', l: 'Mutua colaboradora elegida para accidentes de trabajo (nombre genérico)' },
            { k: 'clas_doc', t: 'clas', cats: ['Agencia Tributaria', 'Seguridad Social', 'Ayuntamiento'], items: [
              { x: 'Elegir cómo tributarás en el IRPF.', ok: 0, fb: 'Va en la declaración censal.' },
              { x: 'Indicar tus rendimientos netos previstos para calcular la cuota.', ok: 1, fb: 'La cuota de autónomos depende de ellos.' },
              { x: 'Elegir la mutua colaboradora.', ok: 1, fb: 'Para las contingencias profesionales.' },
              { x: 'Comunicar el domicilio fiscal y la fecha de inicio.', ok: 0, fb: 'Declaración censal.' },
              { x: 'Pedir licencia para abrir un local.', ok: 2, fb: 'Si tienes local.' }
            ] },
            { k: 'a_orden', t: 'area', l: 'Explica en qué orden harías los trámites y por qué.', rows: 3, min: 30 }
          ] }
      ]
    },
    /* ---------------- PASO 7 ---------------- */
    {
      id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas y tu autoevaluación.', ce: ['4.1', '4.2', '4.3', '3.2', '3.3'], tiempo: '20 min',
      bloques: [
        { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['4.1', '4.2', '4.3', '3.2', '3.3'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: '«Movilizar a un paciente con técnica segura» es…', ops: ['Un conocimiento', 'Una capacidad o destreza', 'Una actitud', 'Un interés'], ok: 1, fb: 'Es saber hacer.' },
              { q: 'La discreción sobre lo que ves en la planta es…', ops: ['Una actitud', 'Un conocimiento', 'Un título', 'Una motivación'], ok: 0, fb: 'Cómo te comportas.' },
              { q: 'Un estereotipo de género en sanidad es…', ops: ['Elegir pediatría por experiencia previa', 'Pensar que cuidar es cosa de mujeres', 'Preferir el turno de mañana', 'Querer estabilidad'], ok: 1, fb: 'Idea preconcebida por razón de sexo.' },
              { q: 'Con el título de TCAE puedes acceder a un ciclo de grado superior…', ops: ['No, nunca', 'Sí, el título de técnico da acceso', 'Solo con bachillerato', 'Solo tras cinco años de experiencia'], ok: 1, fb: 'Es una vía de acceso.' },
              { q: 'Para un puesto fijo en el SAS se accede por…', ops: ['Entrevista con la dirección', 'Oferta pública de empleo (oposición o concurso-oposición)', 'Contrato privado', 'Recomendación'], ok: 1, fb: 'Igualdad, mérito y capacidad.' },
              { q: 'La bolsa de empleo del SAS sirve para…', ops: ['Plazas fijas', 'Nombramientos temporales', 'Cursos', 'Becas'], ok: 1, fb: 'Cubre necesidades temporales.' },
              { q: 'Un currículum para una oferta debe…', ops: ['Ser igual para todas', 'Adaptarse a lo que pide la oferta', 'Tener cinco páginas', 'Incluir tu DNI'], ok: 1, fb: 'Adapta orden y palabras.' },
              { q: 'Europass es…', ops: ['Un portal de ofertas', 'Un modelo europeo de currículum y documentos de competencias', 'Un seguro de viaje', 'Un contrato'], ok: 1, fb: 'EURES es la red de ofertas en Europa.' },
              { q: 'Para trabajar como autónomo te das de alta en…', ops: ['Solo en Hacienda', 'Hacienda y Seguridad Social (y, si hay local, en el ayuntamiento)', 'Solo en el SEPE', 'El colegio profesional'], ok: 1, fb: 'Dos altas como mínimo.' },
              { q: 'La cuota de autónomos depende de…', ops: ['La edad', 'Los rendimientos netos previstos', 'El número de clientes', 'El IVA'], ok: 1, fb: 'Con cuota reducida al inicio.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['4.1', '4.2', '4.3', '3.2', '3.3'], modo: 'Individual · 5 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
              { c: 'Autoconocimiento (4.1)', d: ['Nombro alguna cualidad', 'Distingo hard skills y soft skills', 'Evalúo las mías con ejemplos', 'Además, me propongo mejoras concretas'] },
              { c: 'Intereses sin estereotipos (4.2)', d: ['Nombro intereses', 'Identifico mis motivaciones', 'Reconozco estereotipos', 'Además, decido sin ellos y lo argumento'] },
              { c: 'Oferta formativa y demanda (4.3)', d: ['Conozco alguna opción', 'Busco ofertas y estudios', 'Trazo un itinerario realista', 'Además, lo conecto con mis intereses'] },
              { c: 'Candidatura (3.2)', d: ['Conozco el proceso', 'Hago un currículum', 'Adapto currículum y carta a la oferta', 'Además, preparo la entrevista con ejemplos'] },
              { c: 'Alta como autónomo (3.3)', d: ['Sé que hay trámites', 'Sé dónde se hacen', 'Cumplimento los datos principales', 'Además, explico el orden y la cuota'] }
            ] }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.todofp.es/', x: 'TodoFP (Ministerio de Educación, Formación Profesional y Deportes)', d: 'ciclos y vías de acceso' },
    { u: 'https://europass.europa.eu/es', x: 'Europass (Comisión Europea)', d: 'currículum europeo' },
    { u: 'https://eures.europa.eu/index_es', x: 'EURES, el portal europeo de la movilidad profesional', d: 'empleo en Europa' },
    { u: 'https://sede.agenciatributaria.gob.es/', x: 'Sede electrónica de la Agencia Tributaria', d: 'declaración censal' },
    { u: 'https://portal.seg-social.gob.es/', x: 'Importass, portal de la Seguridad Social', d: 'alta de autónomos' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-13409', x: 'Ley 20/2007, del Estatuto del trabajo autónomo (BOE)', d: 'cuota reducida por inicio de actividad' }
  ],
  docente: '<p>Tema interactivo de FOL (1.º Cuidados Auxiliares de Enfermería) para los criterios 4.1, 4.2, 4.3, 3.2 y 3.3 de la UD 1. Sigue los contenidos de la programación. Usa ejemplos del sector sociosanitario y de la persona TCAE.</p><p>El paso 6 es una simulación con los datos principales de la declaración censal y del alta en el régimen de autónomos; no reproduce los modelos oficiales. Si se quiere completar el criterio 3.3 con los formularios reales, pueden rellenarse en el aula con datos ficticios desde las sedes electrónicas, sin enviarlos.</p>'
};
