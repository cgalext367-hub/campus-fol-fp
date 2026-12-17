/* Tema interactivo · Sostenibilidad Aplicada al Sistema Productivo (1.º IDI y 1.º PRP) · UD 2 «Retos ambientales y sociales»
   RA 2, criterios a, b, c, d y e. Contenidos de la programación didáctica.
   Norma comprobada en el BOE en diciembre de 2026: Real Decreto 486/1997 (trabajo al aire libre con avisos naranja o rojo).
   Textos, casos y actividades originales. Empresas y personas ficticias.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
window.CDATOS = {
  id: 'sost-retos-ambientales-sociales',
  modulo: { k: 'sost', nombre: 'Sostenibilidad', largo: 'Sostenibilidad Aplicada al Sistema Productivo', color: '#1D7A4B', dark: '#155C38', t: '#E3F2E9', t2: '#CBE7D6' },
  ud: { n: 2, t: 'Retos ambientales y sociales', tab: 'aprende' },
  titulo: 'Tema interactivo: el mundo cambia, retos, impactos y alianzas',
  tipo: 'Tema interactivo',
  icono: 'leaf',
  lema: 'Cambio climático, agua, residuos, desigualdad, envejecimiento: identifica los grandes retos, mide cómo afectan a las personas y a tu sector y diseña respuestas que no puede dar nadie en solitario.',
  perfiles: [
    { k: 'idi', t: 'Imagen para el Diagnóstico y Medicina Nuclear', corto: 'IDI' },
    { k: 'prp', t: 'Prevención de Riesgos Profesionales', corto: 'PRP' }
  ],
  ra: { n: 2, x: 'Caracteriza los retos ambientales y sociales a los que se enfrenta la sociedad, describiendo los impactos sobre las personas y los sectores productivos y proponiendo acciones para minimizarlos.' },
  ce: [
    { l: 'a', x: 'Se han identificado los principales retos ambientales y sociales.' },
    { l: 'b', x: 'Se han relacionado los retos ambientales y sociales con el desarrollo de la actividad económica.' },
    { l: 'c', x: 'Se ha analizado el efecto de los impactos ambientales y sociales sobre las personas y los sectores productivos.' },
    { l: 'd', x: 'Se han identificado las medidas y acciones encaminadas a minimizar los impactos ambientales y sociales.' },
    { l: 'e', x: 'Se ha analizado la importancia de establecer alianzas y trabajar de manera transversal y coordinada para abordar con éxito los retos ambientales y sociales.' }
  ],
  entrega: {
    t: 'Tu ficha de reto en PDF',
    x: 'Elige tu ciclo arriba, completa el tema, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom.'
  },
  privacidad: 'No escribas datos de personas reales en los casos.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'retos', t: 'Los grandes retos', d: 'Ambientales y sociales, y cómo se conectan.', ce: ['a'], tiempo: '1 sesión',
      bloques: [
        { t: 'tabla', cab: ['Retos ambientales', 'Retos sociales'], filas: [
          ['Cambio climático: olas de calor, sequías, lluvias torrenciales, subida del nivel del mar.', 'Pobreza y desigualdad de ingresos y de oportunidades.'],
          ['Escasez y contaminación del agua.', 'Envejecimiento de la población y aumento de la dependencia.'],
          ['Pérdida de biodiversidad.', 'Desigualdad de género.'],
          ['Contaminación del aire y del suelo.', 'Acceso a la salud, la vivienda y la educación.'],
          ['Residuos y agotamiento de materias primas.', 'Migraciones y despoblación rural.'],
          ['Consumo de energía de origen fósil.', 'Precariedad laboral y cambios en el empleo por la digitalización.']
        ] },
        { t: 'nota', tipo: 'info', b: 'Están conectados.', x: 'Una ola de calor (reto ambiental) afecta más a las personas mayores, a quien vive en viviendas mal aisladas y a quien trabaja al aire libre (retos sociales). Por eso se habla de transición justa: cambiar el modelo sin dejar a nadie atrás.' },
        { t: 'act', id: 'r', h: 'Clasifica los retos', ce: ['a'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_r', t: 'clas', cats: ['Ambiental', 'Social'], items: [
              { x: 'Aumento de los días con temperaturas extremas.', ok: 0, fb: 'Cambio climático.' },
              { x: 'Más personas mayores de 80 años que necesitan cuidados.', ok: 1, fb: 'Envejecimiento.' },
              { x: 'Microplásticos en ríos y mares.', ok: 0, fb: 'Contaminación.' },
              { x: 'Diferencias de salario entre mujeres y hombres.', ok: 1, fb: 'Desigualdad de género.' },
              { x: 'Pueblos que se quedan sin centro de salud.', ok: 1, fb: 'Despoblación y acceso a la salud.' },
              { x: 'Escasez de agua en los embalses.', ok: 0, fb: 'Recursos hídricos.' }
            ] }
          ] }
      ]
    },
    /* ---------------- PASO 2 ---------------- */
    {
      id: 'economia', t: 'La actividad económica y los retos', d: 'Las empresas causan impactos y también los sufren.', ce: ['b'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Toda actividad económica <b>usa recursos</b> (energía, agua, materiales, trabajo) y <b>genera impactos</b> (emisiones, residuos, empleo, salarios). A la vez, los retos ambientales y sociales <b>afectan a la empresa</b>: suben los costes de la energía, faltan profesionales, cambian las normas y lo que piden clientes e inversores.' },
        { t: 'tabla', cab: ['Sector', 'Cómo contribuye a los retos', 'Cómo le afectan'], filas: [
          [{ idi: 'Diagnóstico por imagen', prp: 'Prevención de riesgos' }, { idi: 'Mucho consumo eléctrico (resonancia, TAC, climatización), residuos radiactivos y químicos, contrastes que llegan al agua, desplazamientos de pacientes.', prp: 'Las empresas a las que asesora consumen energía, generan residuos y exponen a su plantilla a riesgos que cambian con el clima.' }, { idi: 'Encarecimiento de la energía, escasez de helio para enfriar resonancias, más demanda por el envejecimiento, falta de personal técnico.', prp: 'Nuevos riesgos (calor extremo, fenómenos meteorológicos adversos, nuevas tecnologías), más normas y más demanda de asesoramiento.' }],
          ['Agricultura', 'Uso de agua, fertilizantes, emisiones.', 'Sequías, olas de calor, plagas.'],
          ['Turismo', 'Consumo de agua y energía, residuos, presión sobre la vivienda.', 'Veranos más calurosos, falta de agua.'],
          ['Construcción', 'Materiales, energía, residuos.', 'Trabajo al aire libre con calor; nuevas exigencias de eficiencia.']
        ] },
        { t: 'act', id: 'eco', h: 'Tu sector en el espejo', ce: ['b'], modo: 'En pareja · 15 min',
          campos: [
            { k: 'eco_f', t: 'filas', l: 'Tres retos y su relación con tu sector', item: 'Reto', min: 3, max: 5,
              cols: [
                { k: 'reto', l: 'Reto', ph: 'Ej.: cambio climático' },
                { k: 'causa', l: 'Cómo contribuye tu sector', ph: 'Ej.: consumo eléctrico de los equipos' },
                { k: 'efecto', l: 'Cómo le afecta a tu sector', ph: 'Ej.: sube la factura de energía' }
              ] }
          ] }
      ]
    },
    /* ---------------- PASO 3 ---------------- */
    {
      id: 'impactos', t: 'Impactos sobre las personas y los sectores', d: 'Un caso de tu ciclo.', ce: ['c'], tiempo: '1 sesión',
      bloques: [
        { t: 'act', id: 'caso-idi', solo: 'idi', h: 'Caso: el verano en el Hospital Comarcal del Guadalimar', ce: ['c'], modo: 'En pareja · 25 min',
          x: '<p>En julio, la temperatura exterior supera los 42 °C durante nueve días. La sala de resonancia necesita una climatización estable y el sistema de refrigeración trabaja al límite. Aumentan las urgencias de personas mayores por golpes de calor. La factura eléctrica sube un 18 %. El proveedor avisa de retrasos en el suministro de helio. Dos técnicas de la plantilla piden la baja por estrés tras varias semanas con turnos dobles.</p>',
          campos: [
            { k: 'imp_idi', t: 'filas', l: 'Identifica los impactos', item: 'Impacto', min: 4, max: 7,
              cols: [
                { k: 'impacto', l: 'Impacto', ph: 'Ej.: más urgencias por golpes de calor' },
                { k: 'sobre', l: 'Sobre quién', t: 'sel', ops: ['Pacientes', 'Personal', 'El hospital como empresa', 'La sociedad'] },
                { k: 'tipo', l: 'Origen', t: 'sel', ops: ['Ambiental', 'Social', 'Los dos'] }
              ] }
          ] },
        { t: 'act', id: 'caso-prp', solo: 'prp', h: 'Caso: aviso naranja en la obra', ce: ['c'], modo: 'En pareja · 25 min',
          x: '<p>Una constructora a la que asesoras tiene una obra en Linares. La Agencia Estatal de Meteorología emite un <b>aviso naranja</b> por temperaturas de 41 °C por la tarde. La cuadrilla trabaja en la cubierta, sin sombra. Dos trabajadores llevan solo una semana en la empresa y uno de ellos toma una medicación que reduce la tolerancia al calor. El encargado quiere terminar a tiempo para no pagar una penalización.</p><p>La norma sobre lugares de trabajo obliga a proteger frente a los fenómenos meteorológicos adversos, incluidas las temperaturas extremas, según la evaluación de riesgos. Si hay aviso naranja o rojo y las medidas no garantizan la protección, hay que adaptar las condiciones de trabajo, incluida la reducción o modificación de las horas de trabajo.</p>',
          campos: [
            { k: 'imp_prp', t: 'filas', l: 'Identifica los impactos', item: 'Impacto', min: 4, max: 7,
              cols: [
                { k: 'impacto', l: 'Impacto', ph: 'Ej.: riesgo de golpe de calor' },
                { k: 'sobre', l: 'Sobre quién', t: 'sel', ops: ['Personas trabajadoras', 'La empresa', 'Clientes', 'La sociedad'] },
                { k: 'tipo', l: 'Origen', t: 'sel', ops: ['Ambiental', 'Social', 'Los dos'] }
              ] }
          ] },
        { t: 'nota', tipo: 'warn', b: 'Los impactos no se reparten igual.', x: 'Afectan más a quienes tienen menos recursos para protegerse: personas mayores o enfermas, trabajos al aire libre, empleos precarios, zonas rurales.' },
        { t: 'act', id: 'vulner', h: '¿Quién sale peor parado?', ce: ['c'], modo: 'Individual · 10 min',
          campos: [
            { k: 'vul', t: 'area', l: 'En tu caso, ¿qué personas sufren más los impactos y por qué? ¿Qué sector productivo o servicio se ve más afectado?', rows: 4, min: 50 }
          ] }
      ]
    },
    /* ---------------- PASO 4 ---------------- */
    {
      id: 'medidas', t: 'Medidas para minimizar los impactos', d: 'Mitigación, adaptación y medidas sociales.', ce: ['d'], tiempo: '1 sesión',
      bloques: [
        { t: 'claves', items: [
          { ic: 'trend', b: 'Mitigación', p: 'Reducir la causa: menos emisiones, menos consumo de recursos, menos residuos. Ejemplos: energía renovable, eficiencia, transporte sostenible.' },
          { ic: 'shield', b: 'Adaptación', p: 'Prepararse para los efectos que ya ocurren: planes ante olas de calor, cambios de horario, sombra, gestión del agua.' },
          { ic: 'users', b: 'Medidas sociales', p: 'Igualdad, conciliación, formación, empleo de calidad, accesibilidad de los servicios, contratación local.' }
        ] },
        { t: 'act', id: 'med', h: 'Mitigar o adaptarse', ce: ['d'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_m', t: 'clas', cats: ['Mitigación', 'Adaptación', 'Medida social'], items: [
              { x: 'Placas solares en la cubierta del hospital.', ok: 0, fb: 'Reduce emisiones.' },
              { x: 'Empezar la jornada de obra a las 6:00 en verano.', ok: 1, fb: 'Se adapta al calor.' },
              { x: 'Apagar los equipos de imagen que no se usan por la noche.', ok: 0, fb: 'Ahorro de energía.' },
              { x: 'Plan de igualdad con medidas de conciliación.', ok: 2, fb: 'Igualdad.' },
              { x: 'Puntos de agua fresca y zonas de sombra.', ok: 1, fb: 'Protección frente al calor.' },
              { x: 'Formación del personal para cubrir puestos difíciles de encontrar.', ok: 2, fb: 'Empleo y talento.' }
            ] },
            { k: 'plan', t: 'filas', l: 'Medidas para tu caso del paso 3', item: 'Medida', min: 4, max: 7,
              cols: [
                { k: 'medida', l: 'Medida', ph: 'Ej.: cambiar el horario en avisos naranja' },
                { k: 'tipo', l: 'Tipo', t: 'sel', ops: ['Mitigación', 'Adaptación', 'Social'] },
                { k: 'quien', l: 'Quién la aplica', ph: 'Ej.: dirección y servicio de prevención' }
              ] }
          ] }
      ]
    },
    /* ---------------- PASO 5 ---------------- */
    {
      id: 'alianzas', t: 'Nadie lo resuelve solo', d: 'Alianzas y trabajo transversal (ODS 17).', ce: ['e'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Los retos son demasiado grandes para una sola organización. El <b>ODS 17</b> pide <b>alianzas</b> entre administraciones, empresas, universidades, sociedad civil y ciudadanía. Dentro de la empresa también hace falta trabajar de forma <b>transversal</b>: dirección, compras, mantenimiento, prevención, recursos humanos y personal técnico tienen que coordinarse.' },
        { t: 'tabla', cab: ['Tipo de alianza', 'Ejemplo'], filas: [
          ['Público-privada', 'Un ayuntamiento y una empresa eléctrica instalan una comunidad energética en un polígono.'],
          ['Entre empresas del sector', { idi: 'Varios hospitales compran juntos equipos más eficientes y recuperan el helio.', prp: 'Servicios de prevención comparten guías sobre calor extremo.' }],
          ['Con la comunidad', 'Un centro de salud y asociaciones de mayores organizan avisos y refugios climáticos en verano.'],
          ['Con la formación', 'Un instituto de FP y empresas diseñan prácticas en tareas sostenibles.']
        ] },
        { t: 'act', id: 'al', h: 'Diseña una alianza', ce: ['e'], modo: 'En grupo · 25 min',
          campos: [
            { k: 'al_reto', t: 'texto', l: 'Reto que queréis abordar', ph: 'Ej.: olas de calor en Linares' },
            { k: 'al_f', t: 'filas', l: 'Socios de la alianza', item: 'Socio', min: 3, max: 6,
              cols: [
                { k: 'socio', l: 'Organización', ph: 'Ej.: ayuntamiento' },
                { k: 'aporta', l: 'Qué aporta', ph: 'Ej.: espacios climatizados' },
                { k: 'gana', l: 'Qué gana', ph: 'Ej.: menos urgencias' }
              ] },
            { k: 'al_coord', t: 'area', l: '¿Cómo os coordinaríais (reuniones, responsable, indicadores) y por qué ninguno de los socios lo conseguiría solo?', rows: 4, min: 50 }
          ] }
      ]
    },
    /* ---------------- PASO 6 ---------------- */
    {
      id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Ocho preguntas y tu autoevaluación.', ce: ['a', 'b', 'c', 'd', 'e'], tiempo: '20 min',
      bloques: [
        { t: 'act', id: 'test', h: 'Ocho preguntas', ce: ['a', 'b', 'c', 'd', 'e'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: 'El envejecimiento de la población es un reto…', ops: ['Ambiental', 'Social', 'De gobernanza', 'Tecnológico solo'], ok: 1, fb: 'Más necesidades de cuidados.' },
              { q: 'Las empresas, ante los retos…', ops: ['Solo los causan', 'Solo los sufren', 'Los causan y también los sufren', 'No tienen relación'], ok: 2, fb: 'Las dos cosas.' },
              { q: 'Instalar energía renovable es una medida de…', ops: ['Adaptación', 'Mitigación', 'Gobernanza', 'Ninguna'], ok: 1, fb: 'Reduce emisiones.' },
              { q: 'Cambiar el horario en verano por el calor es…', ops: ['Mitigación', 'Adaptación', 'Ecoblanqueo', 'Ilegal'], ok: 1, fb: 'Se adapta a un efecto.' },
              { q: 'Con un aviso naranja por calor, si las medidas no protegen a quien trabaja al aire libre…', ops: ['Se sigue igual', 'Hay que adaptar las condiciones, incluso reducir o cambiar las horas de trabajo', 'Basta con agua', 'Solo si lo pide la plantilla'], ok: 1, fb: 'Lo exige la norma de lugares de trabajo.' },
              { q: 'Los impactos de los retos afectan más…', ops: ['A todos por igual', 'A quienes tienen menos recursos para protegerse', 'Solo a las empresas', 'Solo a las ciudades'], ok: 1, fb: 'Por eso se habla de transición justa.' },
              { q: 'El ODS 17 trata de…', ops: ['Agua', 'Alianzas para lograr los objetivos', 'Energía', 'Clima'], ok: 1, fb: 'Cooperación.' },
              { q: 'Trabajar de forma transversal en la empresa significa…', ops: ['Que lo haga un solo departamento', 'Coordinar a varios departamentos', 'Contratar fuera', 'No hacer nada'], ok: 1, fb: 'Todos implicados.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['a', 'b', 'c', 'd', 'e'], modo: 'Individual · 5 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
              { c: 'Retos y su relación con la economía (a, b)', d: ['Nombro algunos', 'Los clasifico', 'Los relaciono con mi sector', 'Además, explico cómo se conectan entre sí'] },
              { c: 'Impactos (c)', d: ['Nombro alguno', 'Identifico a quién afectan', 'Analizo un caso completo', 'Además, detecto a las personas más vulnerables'] },
              { c: 'Medidas y alianzas (d, e)', d: ['Propongo alguna medida', 'Distingo mitigación y adaptación', 'Planifico medidas con responsables', 'Además, diseño una alianza coordinada'] }
            ] }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1997-8669', x: 'Real Decreto 486/1997, sobre lugares de trabajo (BOE)', d: 'protección frente a fenómenos meteorológicos adversos' },
    { u: 'https://www.miteco.gob.es/es/cambio-climatico/temas/impactos-vulnerabilidad-y-adaptacion.html', x: 'Ministerio para la Transición Ecológica: impactos y adaptación al cambio climático', d: 'impactos y adaptación en España' },
    { u: 'https://www.un.org/sustainabledevelopment/es/globalpartnerships/', x: 'Naciones Unidas: ODS 17, alianzas', d: 'alianzas para los objetivos' }
  ],
  docente: '<p>Tema interactivo de Sostenibilidad Aplicada al Sistema Productivo (UD 2) para los criterios a a e del RA 2, con un caso para cada ciclo: el verano en un hospital (IDI) y el aviso naranja en una obra (PRP). Complementa la presentación de la unidad.</p>'
};
