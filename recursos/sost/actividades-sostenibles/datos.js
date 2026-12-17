/* Tema interactivo · Sostenibilidad Aplicada al Sistema Productivo (1.º IDI y 1.º PRP) · UD 5 «Actividades sostenibles»
   RA 5, criterios a a i. Contenidos de la programación didáctica (los criterios a, b, c, e, g y h repiten la redacción del RA 4:
   aquí se aplican a las actividades del propio sector y no a un producto).
   Incluye una calculadora de huella de carbono: el alumnado copia los factores de emisión oficiales del Ministerio para la Transición Ecológica,
   que cambian cada año, y la calculadora suma por alcances y señala la fuente principal. Sale en el PDF.
   Normas comprobadas en el BOE en diciembre de 2026: Ley 7/2022, de residuos y suelos contaminados para una economía circular.
   Textos, casos y actividades originales. Empresas y personas ficticias.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
(function () {
  function num(v) { var s = String(v == null ? '' : v).replace(/\s/g, ''); if (!s) return NaN; if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.'); else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); var n = parseFloat(s); return isFinite(n) ? n : NaN; }
  function fmt(n) { return n.toLocaleString('es-ES', { maximumFractionDigits: 1 }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var vistas = {
    huella: function (R) {
      var filas = (R.hc || []).map(function (r) {
        if (!r) return null; var c = num(r.cant), f = num(r.factor);
        if (!String(r.fuente || '').trim() || isNaN(c) || isNaN(f)) return null;
        return { f: r.fuente, a: r.alc || 'Sin alcance', u: r.ud || '', c: c, fac: f, e: c * f };
      }).filter(Boolean);
      if (!filas.length) return '<div class="note t"><b>Calculadora de huella de carbono.</b> <span>Escribe cada fuente, su cantidad y su factor de emisión (kg de CO<sub>2</sub> equivalente por unidad): verás las emisiones por alcance y la fuente principal.</span></div>';
      var tot = 0, porA = {};
      filas.forEach(function (x) { tot += x.e; porA[x.a] = (porA[x.a] || 0) + x.e; });
      filas.sort(function (a, b) { return b.e - a.e; });
      var h = '<div class="tw"><table class="escala"><thead><tr><th>Fuente</th><th>Alcance</th><th>Cantidad</th><th>Factor</th><th>kg CO<sub>2</sub>e</th><th>%</th></tr></thead><tbody>' +
        filas.map(function (x) { return '<tr><td>' + esc(x.f) + '</td><td>' + esc(x.a) + '</td><td>' + fmt(x.c) + ' ' + esc(x.u) + '</td><td>' + String(x.fac).replace('.', ',') + '</td><td>' + fmt(x.e) + '</td><td>' + (tot ? fmt(x.e / tot * 100) : '0') + '</td></tr>'; }).join('') +
        '<tr><th scope="row" style="text-align:left" colspan="4">Total</th><td><b>' + fmt(tot) + '</b></td><td>100</td></tr></tbody></table></div>';
      h += '<div class="note info"><b>Por alcances.</b> <span>' + Object.keys(porA).sort().map(function (k) { return esc(k) + ': ' + fmt(porA[k]) + ' kg (' + (tot ? fmt(porA[k] / tot * 100) : '0') + ' %)'; }).join(' · ') + '. Total: ' + fmt(tot / 1000) + ' toneladas de CO<sub>2</sub> equivalente.</span></div>';
      h += '<div class="note ok"><b>Fuente principal: ' + esc(filas[0].f) + '.</b> <span>Supone el ' + (tot ? fmt(filas[0].e / tot * 100) : '0') + ' % del total. Empieza por ella tu plan de reducción.</span></div>';
      return h;
    }
  };

  window.CDATOS = {
    id: 'sost-actividades-sostenibles',
    modulo: { k: 'sost', nombre: 'Sostenibilidad', largo: 'Sostenibilidad Aplicada al Sistema Productivo', color: '#1D7A4B', dark: '#155C38', t: '#E3F2E9', t2: '#CBE7D6' },
    ud: { n: 5, t: 'Actividades sostenibles', tab: 'aprende' },
    titulo: 'Tema interactivo: tu actividad, con menos huella',
    tipo: 'Tema interactivo',
    icono: 'leaf',
    lema: 'Mide la huella de carbono de una actividad de tu sector, analízala de principio a fin, aplica estrategias para reducirla y comprueba que cumple la normativa ambiental.',
    perfiles: [
      { k: 'idi', t: 'Imagen para el Diagnóstico y Medicina Nuclear', corto: 'IDI' },
      { k: 'prp', t: 'Prevención de Riesgos Profesionales', corto: 'PRP' }
    ],
    ra: { n: 5, x: 'Realiza actividades sostenibles minimizando el impacto de las mismas en el medio ambiente.' },
    ce: [
      { l: 'a', x: 'Se ha caracterizado el modelo de producción y consumo actual.' },
      { l: 'b', x: 'Se han identificado los principios de la economía verde y circular.' },
      { l: 'c', x: 'Se han contrastado los beneficios de la economía verde y circular frente al modelo clásico de producción.' },
      { l: 'd', x: 'Se ha evaluado el impacto de las actividades personales y profesionales.' },
      { l: 'e', x: 'Se han aplicado principios de ecodiseño.' },
      { l: 'f', x: 'Se han aplicado estrategias sostenibles.' },
      { l: 'g', x: 'Se ha analizado el ciclo de vida del producto.' },
      { l: 'h', x: 'Se han identificado los procesos de producción y los criterios de sostenibilidad aplicados.' },
      { l: 'i', x: 'Se ha aplicado la normativa ambiental.' }
    ],
    entrega: {
      t: 'Tu plan de actividad sostenible en PDF',
      x: 'Elige tu ciclo arriba, completa el tema, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Incluye la huella de carbono, el análisis de la actividad, tu plan de reducción y la comprobación normativa.'
    },
    privacidad: 'Para tu huella personal usa datos aproximados. No escribas datos de otras personas.',

    pasos: [
      /* ---------------- PASO 1 ---------------- */
      {
        id: 'actividad', t: 'Tu actividad, de principio a fin', d: 'Qué consume y qué genera una actividad de tu sector.', ce: ['a', 'g', 'h'], tiempo: '1 sesión',
        bloques: [
          { t: 'p', x: 'Una <b>actividad sostenible</b> cumple su función (diagnosticar, prevenir, cuidar) usando los recursos justos y reduciendo sus impactos. Para mejorarla, primero hay que verla entera: qué entra, qué se hace y qué sale en cada etapa, igual que en el ciclo de vida de un producto.' },
          { t: 'flujo', rutas: [
            { solo: 'idi', b: 'Ciclo de vida de una prueba de imagen', pasos: ['Cita y desplazamiento del paciente', 'Preparación: material, contraste, ropa', 'Adquisición de imágenes: energía de los equipos y climatización', 'Procesado, informe y archivo digital', 'Residuos: material de un solo uso, envases, residuos radiactivos o químicos'] },
            { solo: 'prp', b: 'Ciclo de vida de una visita técnica de prevención', pasos: ['Planificación y desplazamiento a la empresa', 'Material: equipos de medición, EPI de visita, documentación', 'Mediciones y toma de datos', 'Informe y envío', 'Residuos: pilas, material desechable, papel'] }
          ] },
          { t: 'act', id: 'ent', h: 'Entradas y salidas', ce: ['a', 'g', 'h'], modo: 'En pareja · 25 min',
            campos: [
              { k: 'act_nom', t: 'texto', l: 'Actividad que analizas', ph: { idi: 'Ej.: una resonancia de rodilla', prp: 'Ej.: una medición de ruido en una fábrica', todos: 'Ej.: una actividad habitual de tu profesión' } },
              { k: 'cv_f', t: 'filas', l: 'Etapas de la actividad', item: 'Etapa', min: 4, max: 6,
                cols: [
                  { k: 'etapa', l: 'Etapa', ph: 'Ej.: adquisición de imágenes' },
                  { k: 'entra', l: 'Qué consume', ph: 'Ej.: electricidad, helio, climatización' },
                  { k: 'sale', l: 'Qué genera', ph: 'Ej.: calor, ruido, residuos' },
                  { k: 'modelo', l: 'Cómo se hace hoy', t: 'sel', ops: ['De forma lineal', 'Con algún criterio circular', 'Ya es circular'] }
                ] },
              { k: 'cv_crit', t: 'area', l: '¿Qué etapa crees que tiene más impacto? ¿Qué criterios de sostenibilidad se aplican ya en tu centro o empresa?', rows: 4, min: 50 }
            ] }
        ]
      },
      /* ---------------- PASO 2 ---------------- */
      {
        id: 'verde', t: 'Actividades verdes y circulares', d: 'Ejemplos del sector y sus beneficios.', ce: ['b', 'c'], tiempo: '1 sesión',
        bloques: [
          { t: 'tabla', cab: ['Principio', { idi: 'En diagnóstico por imagen', prp: 'En prevención de riesgos', todos: 'En tu sector' }, 'Beneficio frente al modelo clásico'], filas: [
            ['Prevenir el residuo', { idi: 'Imagen digital y envío electrónico en lugar de placas y CD.', prp: 'Informes y formación en formato digital.', todos: 'Digitalizar.' }, 'Menos material y menos coste.'],
            ['Alargar la vida', { idi: 'Mantenimiento preventivo y actualización del software de los equipos.', prp: 'Calibrar y reparar los equipos de medición en lugar de sustituirlos.', todos: 'Mantener y reparar.' }, 'Menos compras y menos paradas.'],
            ['Reutilizar', { idi: 'Protecciones plomadas revisadas y reutilizadas; recuperación del helio.', prp: 'EPI de visita reutilizables y revisados.', todos: 'Reutilizar.' }, 'Menos residuos.'],
            ['Eficiencia energética', { idi: 'Modos de espera de la resonancia y el TAC, climatización ajustada.', prp: 'Rutas de visita agrupadas y vehículo eficiente.', todos: 'Ahorrar energía.' }, 'Factura y emisiones más bajas.'],
            ['Compartir y servicio', { idi: 'Equipos contratados como servicio con recogida al final de su vida.', prp: 'Equipos de medición compartidos entre técnicos.', todos: 'Compartir.' }, 'Mejor uso de los recursos.']
          ] },
          { t: 'act', id: 'ver', h: '¿Lineal o circular?', ce: ['b', 'c'], modo: 'Individual · 10 min',
            campos: [
              { k: 'clas_v', t: 'clas', cats: ['Modelo clásico', 'Economía verde o circular'], items: [
                { x: 'Imprimir siempre el informe aunque el paciente lo reciba por correo.', ok: 0, fb: 'Consumo innecesario.' },
                { x: 'Agrupar las visitas a empresas de la misma zona en un día.', ok: 1, fb: 'Menos desplazamientos.' },
                { x: 'Dejar los equipos encendidos toda la noche «por si acaso».', ok: 0, fb: 'Energía desperdiciada.' },
                { x: 'Recargar las pilas del sonómetro en lugar de comprar pilas desechables.', ok: 1, fb: 'Menos residuos peligrosos.' },
                { x: 'Comprar el equipo más barato aunque haya que cambiarlo pronto.', ok: 0, fb: 'Coste oculto a lo largo de su vida.' }
              ] },
              { k: 'ver_ben', t: 'area', l: 'Elige una actividad verde o circular de la tabla y explica sus beneficios ambientales, económicos y sociales frente a hacerlo como siempre.', rows: 4, min: 50 }
            ] }
        ]
      },
      /* ---------------- PASO 3 ---------------- */
      {
        id: 'huella', t: 'Mide tu huella de carbono', d: 'Actividades profesionales y personales.', ce: ['d'], tiempo: '2 sesiones',
        bloques: [
          { t: 'p', x: 'La <b>huella de carbono</b> mide los gases de efecto invernadero que emite una actividad, expresados en kg de CO<sub>2</sub> equivalente. Se calcula así: <b>cantidad consumida × factor de emisión</b>. Los factores oficiales para España los publica cada año el Ministerio para la Transición Ecológica junto con su calculadora; el de la electricidad cambia cada año según cómo se produzca.' },
          { t: 'nota', tipo: 'warn', b: 'Busca tú los factores.', x: 'Abre la página del registro de huella de carbono del Ministerio (en las fuentes, al final del tema), descarga la calculadora o la tabla de factores del último año y copia el factor de cada fuente. Escribe el año del dato en la conclusión.' },
          { t: 'act', id: 'hc_d', h: 'Calcula la huella', ce: ['d'], modo: 'En pareja · 40 min',
            x: { idi: '<p>Calcula la huella de un mes de una sala de resonancia (consumo eléctrico de la sala y de su climatización), los desplazamientos al trabajo de la plantilla técnica y tu propia huella de una semana (transporte y electricidad de casa).</p>', prp: '<p>Calcula la huella de un mes de las visitas técnicas (kilómetros en coche de empresa), la electricidad de la oficina y tu propia huella de una semana (transporte y electricidad de casa).</p>', todos: '<p>Elige tu ciclo arriba para ver el caso de tu sector.</p>' },
            campos: [
              { k: 'hc', t: 'filas', l: 'Fuentes de emisión', item: 'Fuente', min: 4, max: 10,
                cols: [
                  { k: 'fuente', l: 'Fuente', ph: 'Ej.: electricidad de la sala' },
                  { k: 'alc', l: 'Alcance', t: 'sel', ops: ['Alcance 1', 'Alcance 2', 'Alcance 3', 'Personal'] },
                  { k: 'cant', l: 'Cantidad', ph: 'Ej.: 12.500' },
                  { k: 'ud', l: 'Unidad', ph: 'Ej.: kWh, litros, km' },
                  { k: 'factor', l: 'Factor (kg CO2e por unidad)', ph: 'Cópialo de la tabla oficial' }
                ] }
            ] },
          { t: 'vista', v: 'huella', doc: true },
          { t: 'act', id: 'hc_c', h: 'Evalúa el impacto', ce: ['d'], modo: 'En pareja · 10 min',
            campos: [
              { k: 'hc_concl', t: 'area', l: '¿Qué fuente pesa más? ¿Qué parte depende de ti y qué parte de la empresa? Indica el año de los factores que has usado.', rows: 4, min: 50 }
            ] }
        ]
      },
      /* ---------------- PASO 4 ---------------- */
      {
        id: 'estrategias', t: 'Estrategias sostenibles y ecodiseño de la actividad', d: 'Rediseña cómo se hace.', ce: ['e', 'f'], tiempo: '1 sesión',
        bloques: [
          { t: 'claves', items: [
            { ic: 'search', b: 'Medir', p: 'Lo que no se mide no se puede reducir: consumos, residuos, kilómetros.' },
            { ic: 'trend', b: 'Reducir', p: 'Eficiencia energética, menos desplazamientos, menos material de un solo uso.' },
            { ic: 'refresh', b: 'Sustituir', p: 'Electricidad renovable, vehículos eléctricos, productos menos peligrosos, proveedores con criterios ambientales.' },
            { ic: 'users', b: 'Implicar', p: 'Formación, buenas prácticas visibles, metas compartidas con el equipo.' },
            { ic: 'leaf', b: 'Compensar', p: 'Solo lo que no se puede reducir, con proyectos verificados. Compensar sin reducir es ecoblanqueo.' }
          ] },
          { t: 'act', id: 'est', h: 'Tu plan de reducción', ce: ['e', 'f'], modo: 'En pareja · 30 min',
            campos: [
              { k: 'est_f', t: 'filas', l: 'Medidas para la actividad del paso 1 y la huella del paso 3', item: 'Medida', min: 4, max: 8,
                cols: [
                  { k: 'medida', l: 'Medida', ph: 'Ej.: programar el modo de espera nocturno' },
                  { k: 'estr', l: 'Estrategia', t: 'sel', ops: ['Medir', 'Reducir', 'Sustituir', 'Implicar', 'Compensar'] },
                  { k: 'eco', l: 'Principio de ecodiseño que aplica', ph: 'Ej.: reducir el impacto durante el uso' },
                  { k: 'ahorro', l: 'Ahorro estimado', ph: 'Ej.: 15 % de la electricidad de la sala' }
                ] },
              { k: 'est_seg', t: 'area', l: '¿Alguna medida podría afectar a la calidad del diagnóstico, a la seguridad o a la protección radiológica? ¿Cómo lo evitarías?', rows: 3, min: 30 }
            ] }
        ]
      },
      /* ---------------- PASO 5 ---------------- */
      {
        id: 'normativa', t: 'Normativa ambiental aplicada', d: 'Residuos, plásticos y taxonomía europea.', ce: ['h', 'i'], tiempo: '1 sesión',
        bloques: [
          { t: 'tabla', cab: ['Norma', 'Qué exige o qué aporta'], filas: [
            ['Ley 7/2022 de residuos y suelos contaminados para una economía circular', 'Obliga a seguir la jerarquía de residuos (prevenir, preparar para reutilizar, reciclar, valorizar, eliminar), amplía las recogidas separadas, limita los productos de plástico de un solo uso y prohíbe destruir excedentes no vendidos de productos no perecederos (deben ir primero a reutilización o donación).'],
            ['Impuesto sobre envases de plástico no reutilizables', 'Creado por la misma ley: 0,45 € por kilo de plástico no reciclado. Quedan exentos, entre otros, los envases de medicamentos, productos sanitarios y residuos peligrosos de origen sanitario.'],
            ['Residuos peligrosos y sanitarios', 'Se separan, se etiquetan, se almacenan con condiciones y los recoge un gestor autorizado, con registro de lo que se entrega.'],
            ['Residuos radiactivos', 'En medicina nuclear, los de vida corta se guardan hasta que decae su actividad; los demás los gestiona la empresa pública especializada (Enresa).'],
            ['Taxonomía europea de actividades sostenibles', 'Clasifica qué actividades son ambientalmente sostenibles: deben contribuir de forma sustancial a uno de seis objetivos (mitigación y adaptación al cambio climático, agua, economía circular, contaminación, biodiversidad), no causar un perjuicio significativo a los demás y respetar unas garantías sociales mínimas.']
          ] },
          { t: 'act', id: 'norm', h: '¿Se cumple la norma?', ce: ['h', 'i'], modo: 'En pareja · 15 min',
            campos: [
              { k: 'test_norm', t: 'test', items: [
                { q: 'Una tienda de ropa laboral destruye los uniformes que no vende para no bajar precios.', ops: ['Es legal', 'Lo prohíbe la ley de residuos: deben ir primero a reutilización o donación', 'Solo si son de algodón', 'Es obligatorio'], ok: 1, fb: 'Prohibición de destruir excedentes no perecederos.' },
                { q: 'Un centro tira las pilas usadas de los equipos de medición a la papelera.', ops: ['Correcto', 'Incorrecto: son residuos peligrosos y van a recogida separada', 'Solo si son pequeñas', 'Da igual'], ok: 1, fb: 'Recogida separada.' },
                { q: 'Ante varias opciones para un residuo, la ley prioriza…', ops: ['El vertedero', 'La valorización energética', 'Prevenir y preparar para la reutilización', 'Incinerar'], ok: 2, fb: 'Jerarquía de residuos.' },
                { q: 'Una actividad reduce emisiones pero contamina un río.', ops: ['Es sostenible según la taxonomía', 'No: causa un perjuicio significativo a otro objetivo', 'Depende del precio', 'Siempre es verde'], ok: 1, fb: 'Principio de no causar perjuicio significativo.' },
                { q: 'Los envases de medicamentos en el impuesto sobre envases de plástico…', ops: ['Pagan el doble', 'Están exentos', 'Están prohibidos', 'No existen'], ok: 1, fb: 'Exención prevista en la ley.' }
              ] },
              { k: 'norm_caso', t: 'area', l: { idi: 'Revisa cómo se gestionan en tu centro de prácticas (o en uno que conozcas) el papel, los envases de contraste, las pilas y los residuos radiactivos. ¿Se cumple la jerarquía? ¿Qué mejorarías?', prp: 'Revisa cómo gestiona sus residuos una empresa que conozcas (papel, envases, pilas, productos químicos, residuos peligrosos). ¿Se cumple la jerarquía? ¿Qué le recomendarías como técnico?', todos: 'Revisa cómo se gestionan los residuos en un centro que conozcas. ¿Se cumple la jerarquía?' }, rows: 5, min: 60 }
            ] }
        ]
      },
      /* ---------------- PASO 6 ---------------- */
      {
        id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas y tu autoevaluación.', ce: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'], tiempo: '20 min',
        bloques: [
          { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'], modo: 'Individual · 15 min',
            campos: [
              { k: 'test', t: 'test', items: [
                { q: 'Ver una actividad «de principio a fin» sirve para…', ops: ['Nada', 'Detectar en qué etapa está el mayor impacto', 'Hacerla más lenta', 'Cobrar más'], ok: 1, fb: 'Como el ciclo de vida de un producto.' },
                { q: 'La huella de carbono se calcula…', ops: ['Cantidad × factor de emisión', 'Precio × cantidad', 'Kilos de residuos', 'Horas de trabajo'], ok: 0, fb: 'En kg de CO2 equivalente.' },
                { q: 'Los factores de emisión oficiales en España los publica…', ops: ['La Seguridad Social', 'El Ministerio para la Transición Ecológica', 'Cada empresa', 'La Unión Europea cada diez años'], ok: 1, fb: 'Cada año.' },
                { q: 'El factor de la electricidad…', ops: ['Nunca cambia', 'Cambia cada año según cómo se produce', 'Es cero', 'Es el mismo que el gasóleo'], ok: 1, fb: 'Depende del mix energético.' },
                { q: 'Los kilómetros en el coche de la empresa son alcance…', ops: ['1', '2', '3', 'Personal'], ok: 0, fb: 'Combustión en vehículo propio.' },
                { q: 'Compensar emisiones sin intentar reducirlas…', ops: ['Es la mejor estrategia', 'Es ecoblanqueo', 'Es obligatorio', 'Es ecodiseño'], ok: 1, fb: 'Primero reducir.' },
                { q: 'Agrupar visitas por zonas es una estrategia de…', ops: ['Compensar', 'Reducir', 'Implicar', 'Medir'], ok: 1, fb: 'Menos kilómetros.' },
                { q: 'Recuperar el helio de las resonancias aplica el principio de…', ops: ['Usar y tirar', 'Mantener los materiales en uso', 'Valorización energética', 'Eliminación'], ok: 1, fb: 'Economía circular.' },
                { q: 'Destruir excedentes no vendidos de productos no perecederos…', ops: ['Está permitido', 'Está prohibido salvo excepciones', 'Es obligatorio', 'Solo en sanidad'], ok: 1, fb: 'Ley 7/2022.' },
                { q: 'Una actividad sostenible según la taxonomía europea debe…', ops: ['Ser barata', 'Contribuir a un objetivo ambiental sin perjudicar a los demás', 'Ser pública', 'Tener etiqueta'], ok: 1, fb: 'Y respetar garantías sociales mínimas.' }
              ] }
            ] },
          { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'], modo: 'Individual · 5 min',
            campos: [
              { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
                { c: 'Analizar la actividad (a, b, c, g, h)', d: ['Describo la actividad', 'Identifico entradas y salidas', 'Detecto la etapa crítica y lo circular', 'Además, comparo con el modelo clásico'] },
                { c: 'Huella de carbono (d)', d: ['Sé qué es', 'Identifico fuentes y alcances', 'La calculo con factores oficiales', 'Además, separo lo personal de lo profesional'] },
                { c: 'Estrategias y ecodiseño (e, f)', d: ['Propongo alguna medida', 'Las clasifico por estrategias', 'Hago un plan con ahorros estimados', 'Además, protejo la calidad y la seguridad'] },
                { c: 'Normativa ambiental (i)', d: ['Conozco la ley de residuos', 'Aplico la jerarquía', 'Resuelvo casos', 'Además, reviso un centro real'] }
              ] }
            ] }
        ]
      }
    ],

    vistas: vistas,
    fuentes: [
      { u: 'https://www.miteco.gob.es/es/cambio-climatico/temas/registro-huella.html', x: 'Ministerio para la Transición Ecológica: registro de huella de carbono', d: 'calculadora y factores de emisión de cada año' },
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-5809', x: 'Ley 7/2022, de residuos y suelos contaminados para una economía circular (BOE)', d: 'jerarquía, excedentes e impuesto sobre envases de plástico' },
      { u: 'https://finance.ec.europa.eu/sustainable-finance/tools-and-standards/eu-taxonomy-sustainable-activities_en', x: 'Comisión Europea: taxonomía de actividades sostenibles', d: 'objetivos y criterios' }
    ],
    docente: '<p>Tema interactivo de Sostenibilidad Aplicada al Sistema Productivo (UD 5) para los criterios a a i del RA 5. Los criterios a, b, c, e, g y h tienen en la programación la misma redacción que en el RA 4: aquí se trabajan sobre una actividad del sector (una prueba de imagen o una visita técnica de prevención) y no sobre un producto, para no repetir la UD 4.</p><p>La calculadora de huella de carbono no trae factores por defecto: el alumnado los copia de la tabla oficial del Ministerio, que cambia cada año. Revisa que indiquen el año del dato. Complementa la presentación de la unidad.</p>'
  };
})();
