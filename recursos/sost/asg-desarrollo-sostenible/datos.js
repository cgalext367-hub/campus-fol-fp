/* Tema interactivo · Sostenibilidad Aplicada al Sistema Productivo (1.º IDI y 1.º PRP) · UD 1 «Los aspectos ASG y el desarrollo sostenible»
   RA 1, criterios a, b, c, d, e y f. Contenidos de la programación didáctica (iguales en los dos ciclos).
   Normas comprobadas en diciembre de 2026: Ley 11/2018 de información no financiera (BOE). La reforma europea de 2026 de la directiva
   de información sobre sostenibilidad («Ómnibus») se ha contrastado en varias fuentes secundarias coincidentes; no se pudo leer el texto oficial en EUR-Lex.
   Textos, casos y actividades originales. Empresas y personas ficticias.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
window.CDATOS = {
  id: 'sost-asg-desarrollo-sostenible',
  modulo: { k: 'sost', nombre: 'Sostenibilidad', largo: 'Sostenibilidad Aplicada al Sistema Productivo', color: '#1D7A4B', dark: '#155C38', t: '#E3F2E9', t2: '#CBE7D6' },
  ud: { n: 1, t: 'Los aspectos ASG y el desarrollo sostenible', tab: 'aprende' },
  titulo: 'Tema interactivo: ¿sostenible de verdad? ASG, ODS e inversión responsable',
  tipo: 'Tema interactivo',
  icono: 'globe',
  lema: 'Del Informe Brundtland a los fondos de inversión sostenible: aprende a mirar una empresa con las gafas ASG y a distinguir el compromiso real del maquillaje verde.',
  perfiles: [
    { k: 'idi', t: 'Imagen para el Diagnóstico y Medicina Nuclear', corto: 'IDI' },
    { k: 'prp', t: 'Prevención de Riesgos Profesionales', corto: 'PRP' }
  ],
  ra: { n: 1, x: 'Identifica los aspectos ambientales, sociales y de gobernanza (ASG) relativos a la sostenibilidad teniendo en cuenta el concepto de desarrollo sostenible y los marcos internacionales que contribuyen a su consecución.' },
  ce: [
    { l: 'a', x: 'Se ha descrito el concepto de sostenibilidad, estableciendo los marcos internacionales asociados al desarrollo sostenible.' },
    { l: 'b', x: 'Se han identificado los asuntos ambientales, sociales y de gobernanza que influyen en el desarrollo sostenible de las organizaciones empresariales.' },
    { l: 'c', x: 'Se han relacionado los Objetivos de Desarrollo Sostenible (ODS) con su importancia para la consecución de la Agenda 2030.' },
    { l: 'd', x: 'Se ha analizado la importancia de identificar los aspectos ASG más relevantes para los grupos de interés de las organizaciones relacionándolos con los riesgos y oportunidades.' },
    { l: 'e', x: 'Se han identificado los principales estándares de métricas para la evaluación del desempeño en sostenibilidad y su papel en la rendición de cuentas.' },
    { l: 'f', x: 'Se ha descrito la inversión socialmente responsable y el papel de los analistas, inversores, agencias e índices de sostenibilidad en el fomento de la sostenibilidad.' }
  ],
  entrega: {
    t: 'Tu análisis ASG en PDF',
    x: 'Elige tu ciclo arriba, completa el tema, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom.'
  },
  privacidad: 'Si analizas una empresa real, usa solo información pública. No escribas datos de personas.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'concepto', t: 'Desarrollo sostenible y su historia', d: 'El concepto y los grandes acuerdos internacionales.', ce: ['a'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'El <b>desarrollo sostenible</b> es el que satisface las necesidades del presente sin comprometer la capacidad de las generaciones futuras para satisfacer las suyas. Se apoya en tres dimensiones que deben avanzar a la vez: <b>ambiental</b>, <b>social</b> y <b>económica</b>. Si una crece a costa de las otras, no es sostenible.' },
        { t: 'tabla', cab: ['Año', 'Hito', 'Qué aportó'], filas: [
          ['1972', 'Conferencia de Estocolmo sobre el Medio Humano', 'Primera gran cumbre de Naciones Unidas sobre medio ambiente.'],
          ['1987', 'Informe Brundtland, «Nuestro futuro común»', 'Definió el desarrollo sostenible.'],
          ['1992', 'Cumbre de la Tierra de Río de Janeiro', 'Agenda 21 y convenios sobre cambio climático y biodiversidad.'],
          ['1997', 'Protocolo de Kioto', 'Primeros compromisos obligatorios de reducción de emisiones para países desarrollados.'],
          ['2000', 'Pacto Mundial y Objetivos de Desarrollo del Milenio', 'Diez principios para empresas y ocho objetivos hasta 2015.'],
          ['2015', 'Agenda 2030 y Acuerdo de París', '17 ODS para todos los países; limitar el calentamiento muy por debajo de 2 °C e intentar no superar 1,5 °C.'],
          ['2019 en adelante', 'Pacto Verde Europeo', 'Objetivo de neutralidad climática de la UE en 2050 y normas sobre economía circular, taxonomía e información de sostenibilidad.']
        ] },
        { t: 'act', id: 'hitos', h: 'Ordena la historia', ce: ['a'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_hitos', t: 'clas', cats: ['Antes de 1990', '1990-1999', '2000-2014', '2015 en adelante'], items: [
              { x: 'Se define el desarrollo sostenible en el Informe Brundtland.', ok: 0, fb: '1987.' },
              { x: 'Protocolo de Kioto.', ok: 1, fb: '1997.' },
              { x: 'Objetivos de Desarrollo del Milenio.', ok: 2, fb: '2000.' },
              { x: 'Acuerdo de París.', ok: 3, fb: '2015.' },
              { x: 'Cumbre de la Tierra de Río.', ok: 1, fb: '1992.' },
              { x: 'Pacto Verde Europeo.', ok: 3, fb: 'Desde 2019.' }
            ] },
            { k: 'def', t: 'area', l: 'Explica con tus palabras qué es el desarrollo sostenible y pon un ejemplo de tu sector en el que una decisión económica perjudique una dimensión ambiental o social.', rows: 4, min: 50 }
          ] }
      ]
    },
    /* ---------------- PASO 2 ---------------- */
    {
      id: 'ods', t: 'La Agenda 2030 y los ODS', d: '17 objetivos que se necesitan unos a otros.', ce: ['c'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'La <b>Agenda 2030</b>, aprobada por Naciones Unidas en 2015, fija <b>17 Objetivos de Desarrollo Sostenible</b> con 169 metas. Se agrupan en cinco esferas: <b>personas</b> (ODS 1 a 5), <b>planeta</b> (6, 12, 13, 14 y 15), <b>prosperidad</b> (7 a 11), <b>paz</b> (16) y <b>alianzas</b> (17). Son universales: obligan a gobiernos, empresas y ciudadanía, y están conectados, así que avanzar en uno ayuda a otros.' },
        { t: 'tabla', cab: ['ODS', 'Ejemplo de relación con tu profesión'], filas: [
          ['3 Salud y bienestar', { idi: 'Diagnóstico precoz y protección radiológica de pacientes y personal.', prp: 'Reducir la siniestralidad y las enfermedades profesionales.' }],
          ['5 Igualdad de género', { idi: 'Igualdad en el acceso a puestos técnicos y de responsabilidad en el servicio.', prp: 'Evaluación de riesgos con perspectiva de género; protección del embarazo.' }],
          ['7 Energía asequible y no contaminante', { idi: 'Equipos de resonancia y TAC con alto consumo eléctrico: modos de espera y eficiencia.', prp: 'Instalaciones eléctricas seguras y eficientes.' }],
          ['8 Trabajo decente', { idi: 'Turnos, carga de trabajo, estabilidad del personal técnico.', prp: 'Es el centro de la profesión: condiciones de trabajo seguras.' }],
          ['12 Producción y consumo responsables', { idi: 'Menos placas, más imagen digital; gestión de residuos radiactivos y de contrastes.', prp: 'Productos químicos menos peligrosos y gestión de residuos peligrosos.' }],
          ['13 Acción por el clima', { idi: 'Huella de carbono del hospital.', prp: 'Riesgos por calor extremo y fenómenos meteorológicos adversos.' }]
        ] },
        { t: 'act', id: 'ods_a', h: 'Cada meta en su ODS', ce: ['c'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_ods', t: 'clas', cats: ['Personas', 'Planeta', 'Prosperidad', 'Paz y alianzas'], items: [
              { x: 'Poner fin a la pobreza (ODS 1).', ok: 0, fb: 'Esfera personas.' },
              { x: 'Vida submarina (ODS 14).', ok: 1, fb: 'Esfera planeta.' },
              { x: 'Industria, innovación e infraestructura (ODS 9).', ok: 2, fb: 'Esfera prosperidad.' },
              { x: 'Alianzas para lograr los objetivos (ODS 17).', ok: 3, fb: 'Esfera alianzas.' },
              { x: 'Educación de calidad (ODS 4).', ok: 0, fb: 'Esfera personas.' },
              { x: 'Agua limpia y saneamiento (ODS 6).', ok: 1, fb: 'Esfera planeta.' }
            ] },
            { k: 'ods_rel', t: 'area', l: 'Elige dos ODS y explica cómo avanzar en uno ayuda (o perjudica) al otro en tu sector. Ese efecto en cadena es la razón por la que la Agenda 2030 se plantea como un todo.', rows: 4, min: 50 }
          ] }
      ]
    },
    /* ---------------- PASO 3 ---------------- */
    {
      id: 'asg', t: 'Las gafas ASG', d: 'Ambiental, social y gobernanza en una organización.', ce: ['b'], tiempo: '1 sesión',
      bloques: [
        { t: 'claves', items: [
          { ic: 'leaf', b: 'A · Ambiental', p: 'Emisiones y energía, agua, residuos, uso de materiales, contaminación, biodiversidad.' },
          { ic: 'users', b: 'S · Social', p: 'Salud y seguridad, condiciones de trabajo, igualdad y diversidad, formación, derechos humanos en la cadena de suministro, relación con pacientes, clientes y comunidad.' },
          { ic: 'scale', b: 'G · Gobernanza', p: 'Ética y anticorrupción, transparencia, composición y diversidad del consejo, retribución de la dirección, protección de datos, cumplimiento normativo.' }
        ] },
        { t: 'act', id: 'asg_a', h: 'Clasifica los asuntos', ce: ['b'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_asg', t: 'clas', cats: ['Ambiental', 'Social', 'Gobernanza'], items: [
              { x: 'Consumo eléctrico de las salas de resonancia y TAC.', ok: 0, fb: 'Energía y emisiones.' },
              { x: 'Índice de accidentes de trabajo del personal.', ok: 1, fb: 'Salud y seguridad.' },
              { x: 'Un código ético con canal de denuncias anónimo.', ok: 2, fb: 'Ética y cumplimiento.' },
              { x: 'Gestión de los residuos radiactivos de medicina nuclear.', ok: 0, fb: 'Residuos peligrosos.' },
              { x: 'Brecha salarial entre mujeres y hombres.', ok: 1, fb: 'Igualdad.' },
              { x: 'Protección de los datos clínicos de pacientes.', ok: 2, fb: 'Buen gobierno y cumplimiento.' },
              { x: 'Proveedores que no respetan derechos laborales.', ok: 1, fb: 'Derechos humanos en la cadena de suministro.' }
            ] }
          ] }
      ]
    },
    /* ---------------- PASO 4 ---------------- */
    {
      id: 'grupos', t: 'Grupos de interés, riesgos y oportunidades', d: 'Qué aspectos ASG importan a quién.', ce: ['d'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Los <b>grupos de interés</b> son las personas y organizaciones que afectan a la empresa o se ven afectadas por ella: plantilla, clientes o pacientes, proveedores, accionistas, administración, comunidad local, sindicatos, entidades financieras. No a todos les importa lo mismo. Identificar qué asuntos ASG son relevantes para cada uno permite ver <b>riesgos</b> (multas, pérdida de reputación, bajas, clientes que se van) y <b>oportunidades</b> (ahorro, talento, nuevos clientes, financiación más barata).' },
        { t: 'act', id: 'gi', h: 'El caso de tu empresa', ce: ['d'], modo: 'En pareja · 25 min',
          x: { idi: '<p><b>Clínica Diagnóstica Guadalimar</b>, 120 personas: radiología, TAC, resonancia y medicina nuclear. Tiene contratos con la sanidad pública y una aseguradora privada; quiere financiarse para comprar un PET-TAC.</p>', prp: '<p><b>Prevenalia</b>, servicio de prevención ajeno con 85 personas que asesora a 900 empresas de Andalucía; quiere crecer en empresas industriales grandes, que piden a sus proveedores información de sostenibilidad.</p>', todos: '<p>Elige tu ciclo arriba para ver el caso de tu sector.</p>' },
          campos: [
            { k: 'gi_filas', t: 'filas', l: 'Grupos de interés, asunto ASG que les importa, riesgo y oportunidad', item: 'Grupo', min: 4, max: 7,
              cols: [
                { k: 'grupo', l: 'Grupo de interés', ph: 'Ej.: plantilla técnica' },
                { k: 'asunto', l: 'Asunto ASG que le importa', ph: 'Ej.: turnos y dosis de radiación' },
                { k: 'tipo', l: 'Letra', t: 'sel', ops: ['A', 'S', 'G'] },
                { k: 'riesgo', l: 'Riesgo si se ignora', ph: 'Ej.: rotación de personal' },
                { k: 'oport', l: 'Oportunidad si se gestiona', ph: 'Ej.: atraer talento' }
              ] }
          ] }
      ]
    },
    /* ---------------- PASO 5 ---------------- */
    {
      id: 'metricas', t: 'Medir y rendir cuentas', d: 'Estándares, normas e indicadores de sostenibilidad.', ce: ['e'], tiempo: '1 sesión',
      bloques: [
        { t: 'tabla', cab: ['Estándar o norma', 'Qué es'], filas: [
          ['GRI (Global Reporting Initiative)', 'Los estándares voluntarios más usados en el mundo para informar de impactos económicos, ambientales y sociales.'],
          ['ESRS (normas europeas de información sobre sostenibilidad)', 'Las normas que deben seguir las empresas obligadas por la directiva europea de información sobre sostenibilidad (CSRD). Aplican la doble materialidad: el impacto de la empresa en el mundo y el del mundo en la empresa.'],
          ['Normas NIIF S1 y S2 (ISSB)', 'Estándares internacionales centrados en la información útil para inversores, sobre todo riesgos climáticos.'],
          ['Protocolo de Gases de Efecto Invernadero (GHG Protocol)', 'Método para calcular emisiones: alcance 1 (directas), 2 (electricidad comprada) y 3 (cadena de valor).'],
          ['Ley 11/2018 de información no financiera', 'En España obliga a sociedades de más de 250 personas trabajadoras que sean de interés público o superen ciertos tamaños a publicar un estado de información no financiera, verificado por un tercero.'],
          ['Directiva europea CSRD, reformada en 2026', 'La reforma llamada «Ómnibus» limita la obligación a las empresas muy grandes (más de 1.000 personas trabajadoras y más de 450 millones de euros de cifra de negocio). Las demás pueden informar de forma voluntaria y simplificada.']
        ] },
        { t: 'nota', tipo: 'info', b: 'Para qué sirve medir.', x: 'Sin indicadores no hay rendición de cuentas: la empresa puede decir que es «verde» sin demostrarlo. Los estándares hacen comparables los datos y la verificación externa los hace fiables.' },
        { t: 'act', id: 'ind', h: 'Elige indicadores', ce: ['e'], modo: 'En pareja · 15 min',
          campos: [
            { k: 'clas_ind', t: 'clas', cats: ['Alcance 1', 'Alcance 2', 'Alcance 3'], items: [
              { x: 'Gasóleo de la caldera de la clínica.', ok: 0, fb: 'Combustión propia.' },
              { x: 'Electricidad comprada para la resonancia.', ok: 1, fb: 'Energía comprada.' },
              { x: 'Desplazamientos del personal al trabajo.', ok: 2, fb: 'Cadena de valor.' },
              { x: 'Gasolina de los coches de la empresa.', ok: 0, fb: 'Vehículos propios.' },
              { x: 'Fabricación de los productos de contraste que se compran.', ok: 2, fb: 'Proveedores.' }
            ] },
            { k: 'kpi', t: 'area', l: 'Propón tres indicadores medibles (uno A, uno S y uno G) para la empresa del paso 4, con su unidad. Ejemplo: «kWh consumidos por estudio de imagen».', rows: 4, min: 40 }
          ] }
      ]
    },
    /* ---------------- PASO 6 ---------------- */
    {
      id: 'isr', t: 'La inversión socialmente responsable', d: 'Inversores, analistas, agencias e índices.', ce: ['f'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'La <b>inversión socialmente responsable (ISR)</b> tiene en cuenta los criterios ASG, además de la rentabilidad y el riesgo, para decidir dónde invertir. Mueve mucho dinero, y por eso presiona a las empresas para que mejoren: si no lo hacen, les cuesta más financiarse.' },
        { t: 'tabla', cab: ['Estrategia', 'En qué consiste'], filas: [
          ['Exclusión', 'No invertir en ciertos sectores o empresas: armas, tabaco, carbón, vulneración de derechos humanos.'],
          ['Mejor de su clase (best in class)', 'Elegir las empresas con mejor puntuación ASG de cada sector.'],
          ['Integración ASG', 'Incluir los riesgos ASG en el análisis financiero de cada inversión.'],
          ['Implicación y voto', 'Usar el voto en las juntas de accionistas y el diálogo para que la empresa mejore.'],
          ['Inversión de impacto', 'Buscar un impacto social o ambiental medible además de rentabilidad.']
        ] },
        { t: 'claves', items: [
          { ic: 'chart', b: 'Analistas y agencias de calificación ASG', p: 'Estudian la información de las empresas y les ponen una nota ASG que usan los inversores.' },
          { ic: 'trend', b: 'Índices de sostenibilidad', p: 'Listas de empresas cotizadas que cumplen criterios ASG, como FTSE4Good IBEX en España o los índices Dow Jones Sustainability. Entrar o salir de uno afecta a la reputación y a la inversión.' },
          { ic: 'scale', b: 'Inversores y normas', p: 'Los Principios de Inversión Responsable de Naciones Unidas agrupan a inversores comprometidos. En la UE, los fondos deben informar de si promueven características ambientales o sociales o si tienen un objetivo de inversión sostenible.' },
          { ic: 'warn', b: 'Ecoblanqueo (greenwashing)', p: 'Presentarse como sostenible sin serlo: datos sin verificar, mensajes vagos, destacar lo pequeño y ocultar lo grande.' }
        ] },
        { t: 'act', id: 'isr_a', h: 'Inversión responsable en casos', ce: ['f'], modo: 'En pareja · 15 min',
          campos: [
            { k: 'test_isr', t: 'test', items: [
              { q: 'Un fondo no compra acciones de empresas tabaqueras.', ops: ['Exclusión', 'Inversión de impacto', 'Mejor de su clase', 'Ecoblanqueo'], ok: 0, fb: 'Deja fuera sectores.' },
              { q: 'Un fondo compra las tres empresas hospitalarias con mejor nota ASG.', ops: ['Exclusión', 'Mejor de su clase', 'Voto', 'Ninguna'], ok: 1, fb: 'Las mejores de su sector.' },
              { q: 'Un grupo de accionistas vota en la junta para exigir un plan de reducción de emisiones.', ops: ['Implicación y voto', 'Exclusión', 'Inversión de impacto', 'Ecoblanqueo'], ok: 0, fb: 'Usa sus derechos de accionista.' },
              { q: 'Una empresa anuncia «100 % sostenible» porque recicla el papel, pero no publica sus emisiones.', ops: ['Inversión de impacto', 'Buena práctica', 'Posible ecoblanqueo', 'Índice de sostenibilidad'], ok: 2, fb: 'Mensaje vago sin datos.' }
            ] },
            { k: 'isr_op', t: 'area', l: 'Si tuvieras ahorros para invertir, ¿tendrías en cuenta los criterios ASG? ¿Qué información pedirías antes para evitar el ecoblanqueo?', rows: 4, min: 40 }
          ] }
      ]
    },
    /* ---------------- PASO 7 ---------------- */
    {
      id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas y tu autoevaluación.', ce: ['a', 'b', 'c', 'd', 'e', 'f'], tiempo: '20 min',
      bloques: [
        { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['a', 'b', 'c', 'd', 'e', 'f'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: 'El desarrollo sostenible se definió en…', ops: ['El Acuerdo de París', 'El Informe Brundtland', 'El Protocolo de Kioto', 'La Agenda 2030'], ok: 1, fb: '1987.' },
              { q: 'Sus tres dimensiones son…', ops: ['Local, nacional y global', 'Ambiental, social y económica', 'Pasado, presente y futuro', 'Público, privado y social'], ok: 1, fb: 'Deben avanzar juntas.' },
              { q: 'La Agenda 2030 tiene…', ops: ['8 objetivos', '17 objetivos', '30 objetivos', '169 objetivos'], ok: 1, fb: 'Y 169 metas.' },
              { q: 'El Acuerdo de París busca limitar el calentamiento…', ops: ['A 4 °C', 'Muy por debajo de 2 °C, intentando 1,5 °C', 'A 0 °C', 'No fija límite'], ok: 1, fb: '2015.' },
              { q: 'La composición del consejo de administración es un asunto…', ops: ['Ambiental', 'Social', 'De gobernanza', 'Financiero solo'], ok: 2, fb: 'Buen gobierno.' },
              { q: 'Los grupos de interés son…', ops: ['Solo los accionistas', 'Quienes afectan a la empresa o se ven afectados por ella', 'Solo la plantilla', 'Los competidores'], ok: 1, fb: 'Plantilla, clientes, comunidad…' },
              { q: 'El alcance 2 de la huella de carbono incluye…', ops: ['El combustible propio', 'La electricidad comprada', 'Los proveedores', 'Los viajes'], ok: 1, fb: 'Energía comprada.' },
              { q: 'Los estándares GRI son…', ops: ['Una ley española', 'Estándares voluntarios de información de sostenibilidad', 'Un índice bursátil', 'Un impuesto'], ok: 1, fb: 'Los más usados.' },
              { q: 'Elegir las empresas con mejor nota ASG de cada sector es…', ops: ['Exclusión', 'Mejor de su clase', 'Ecoblanqueo', 'Voto'], ok: 1, fb: 'Best in class.' },
              { q: 'FTSE4Good IBEX es…', ops: ['Una agencia de calificación', 'Un índice de sostenibilidad', 'Una norma de información', 'Un ODS'], ok: 1, fb: 'Índice bursátil con criterios ASG.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['a', 'b', 'c', 'd', 'e', 'f'], modo: 'Individual · 5 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
              { c: 'Desarrollo sostenible y marcos (a, c)', d: ['Conozco el concepto', 'Sitúo los grandes hitos', 'Relaciono los ODS entre sí', 'Además, los aplico a mi sector'] },
              { c: 'Aspectos ASG y grupos de interés (b, d)', d: ['Distingo A, S y G', 'Clasifico asuntos', 'Los relaciono con grupos de interés', 'Además, identifico riesgos y oportunidades'] },
              { c: 'Métricas y rendición de cuentas (e)', d: ['Sé que existen estándares', 'Nombro los principales', 'Propongo indicadores medibles', 'Además, distingo los alcances de emisiones'] },
              { c: 'Inversión responsable (f)', d: ['Sé qué es la ISR', 'Distingo estrategias', 'Explico el papel de agencias e índices', 'Además, detecto el ecoblanqueo'] }
            ] }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.un.org/sustainabledevelopment/es/objetivos-de-desarrollo-sostenible/', x: 'Naciones Unidas: Objetivos de Desarrollo Sostenible', d: 'los 17 ODS y sus metas' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2018-17989', x: 'Ley 11/2018, de información no financiera y diversidad (BOE)', d: 'quién debe informar en España' },
    { u: 'https://www.globalreporting.org/', x: 'Global Reporting Initiative (GRI)', d: 'estándares de información de sostenibilidad' },
    { u: 'https://www.spainsif.es/', x: 'Spainsif, foro español de inversión socialmente responsable', d: 'inversión responsable en España' }
  ],
  docente: '<p>Tema interactivo de Sostenibilidad Aplicada al Sistema Productivo (UD 1) para los criterios a a f del RA 1, con casos para 1.º IDI y 1.º PRP. Sigue los contenidos de la programación y complementa la presentación de la unidad, las infografías ASG, el Informe Brundtland y las viñetas de los hitos.</p><p><b>Normativa cambiante:</b> la reforma de 2026 de la directiva europea de información sobre sostenibilidad («Ómnibus») se ha contrastado en fuentes secundarias coincidentes, no en el texto oficial, y su transposición en España estaba pendiente al preparar el tema. Conviene revisar este paso cada curso.</p>'
};
