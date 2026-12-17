/* Tema interactivo · Sostenibilidad Aplicada al Sistema Productivo (1.º IDI y 1.º PRP) · UD 4 «Productos y servicios de la economía verde y circular»
   RA 4, criterios a, b, c, d, e y f. Contenidos de la programación didáctica.
   Incluye un comparador de ciclo de vida que suma los impactos por etapa de dos opciones, señala la etapa crítica y sale en el PDF.
   Norma comprobada en el BOE en diciembre de 2026: Ley 7/2022, de residuos y suelos contaminados para una economía circular (jerarquía de residuos).
   Textos, casos y actividades originales. Empresas y productos ficticios.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
(function () {
  var ETAPAS = [['ext', 'Materias primas'], ['fab', 'Fabricación'], ['dis', 'Distribución'], ['uso', 'Uso'], ['fin', 'Fin de vida']];
  function num(v) { var s = String(v == null ? '' : v).replace(/\s/g, ''); if (!s) return NaN; if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.'); else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); var n = parseFloat(s); return isFinite(n) ? n : NaN; }
  function fmt(n) { return n.toLocaleString('es-ES', { maximumFractionDigits: 2 }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var vistas = {
    acv: function (R) {
      var nA = String(R.acv_a || '').trim() || 'Opción A', nB = String(R.acv_b || '').trim() || 'Opción B', ud = String(R.acv_ud || '').trim() || 'puntos';
      var fil = [], tA = 0, tB = 0, nOk = 0, maxA = null, maxB = null;
      ETAPAS.forEach(function (e) {
        var a = num(R['acv_' + e[0] + '_a']), b = num(R['acv_' + e[0] + '_b']);
        if (!isNaN(a) || !isNaN(b)) nOk++;
        a = isNaN(a) ? 0 : a; b = isNaN(b) ? 0 : b; tA += a; tB += b;
        if (!maxA || a > maxA[1]) maxA = [e[1], a]; if (!maxB || b > maxB[1]) maxB = [e[1], b];
        fil.push('<tr><th scope="row" style="text-align:left">' + e[1] + '</th><td>' + fmt(a) + '</td><td>' + fmt(b) + '</td></tr>');
      });
      if (nOk < 3) return '<div class="note t"><b>Comparador de ciclo de vida.</b> <span>Escribe el impacto estimado de cada opción en al menos tres etapas y verás el total, la etapa crítica y cuál es mejor.</span></div>';
      var h = '<div class="tw"><table class="escala"><thead><tr><th>Etapa (' + esc(ud) + ')</th><th>' + esc(nA) + '</th><th>' + esc(nB) + '</th></tr></thead><tbody>' + fil.join('') +
        '<tr><th scope="row" style="text-align:left">Total</th><td><b>' + fmt(tA) + '</b></td><td><b>' + fmt(tB) + '</b></td></tr></tbody></table></div>';
      var mejor = tA === tB ? null : (tA < tB ? nA : nB), dif = Math.abs(tA - tB), base = Math.max(tA, tB) || 1;
      h += '<div class="note ' + (mejor ? 'ok' : 'info') + '"><b>' + (mejor ? esc(mejor) + ' tiene menos impacto' : 'Empate') + '.</b> <span>' + (mejor ? 'Diferencia: ' + fmt(dif) + ' ' + esc(ud) + ' (' + fmt(dif / base * 100) + ' % menos).' : 'Las dos opciones suman lo mismo.') + '</span></div>';
      h += '<div class="note info"><b>Etapas críticas.</b> <span>En ' + esc(nA) + ', la etapa con más impacto es <b>' + maxA[0] + '</b>; en ' + esc(nB) + ', <b>' + maxB[0] + '</b>. El ecodiseño debe atacar primero esas etapas.</span></div>';
      return h;
    }
  };

  window.CDATOS = {
    id: 'sost-economia-circular',
    modulo: { k: 'sost', nombre: 'Sostenibilidad', largo: 'Sostenibilidad Aplicada al Sistema Productivo', color: '#1D7A4B', dark: '#155C38', t: '#E3F2E9', t2: '#CBE7D6' },
    ud: { n: 4, t: 'Productos y servicios de la economía verde y circular', tab: 'aprende' },
    titulo: 'Tema interactivo: cerrar el círculo, ecodiseño y ciclo de vida',
    tipo: 'Tema interactivo',
    icono: 'refresh',
    lema: 'Del «usar y tirar» al «diseñar para que dure, se repare y vuelva»: compara el modelo lineal con el circular, rediseña un producto de tu sector y mide su ciclo de vida.',
    perfiles: [
      { k: 'idi', t: 'Imagen para el Diagnóstico y Medicina Nuclear', corto: 'IDI' },
      { k: 'prp', t: 'Prevención de Riesgos Profesionales', corto: 'PRP' }
    ],
    ra: { n: 4, x: 'Propone productos y servicios responsables teniendo en cuenta los principios de la economía circular.' },
    ce: [
      { l: 'a', x: 'Se ha caracterizado el modelo de producción y consumo actual.' },
      { l: 'b', x: 'Se han identificado los principios de la economía verde y circular.' },
      { l: 'c', x: 'Se han contrastado los beneficios de la economía verde y circular frente al modelo clásico de producción.' },
      { l: 'd', x: 'Se han aplicado principios de ecodiseño.' },
      { l: 'e', x: 'Se ha analizado el ciclo de vida del producto.' },
      { l: 'f', x: 'Se han identificado los procesos de producción y los criterios de sostenibilidad aplicados.' }
    ],
    entrega: {
      t: 'Tu producto rediseñado en PDF',
      x: 'Elige tu ciclo arriba, completa el tema, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Incluye el rediseño y la comparación del ciclo de vida.'
    },
    privacidad: 'No hace falta ningún dato personal.',

    pasos: [
      /* ---------------- PASO 1 ---------------- */
      {
        id: 'lineal', t: 'El modelo lineal', d: 'Extraer, fabricar, usar y tirar.', ce: ['a'], tiempo: '1 sesión',
        bloques: [
          { t: 'flujo', rutas: [ { b: 'Modelo lineal', pasos: ['Extraer materias primas', 'Fabricar', 'Distribuir', 'Usar (a veces poco tiempo)', 'Tirar'] } ] },
          { t: 'p', x: 'El modelo de producción y consumo actual es mayoritariamente <b>lineal</b>: se basa en recursos baratos y abundantes, en productos de vida corta y en tirar lo que ya no sirve. Sus problemas: agota materias primas, genera muchos residuos y emisiones, depende de importaciones y desperdicia valor (materiales que aún sirven acaban en el vertedero).' },
          { t: 'act', id: 'lin', h: 'Señales del modelo lineal', ce: ['a'], modo: 'Individual · 10 min',
            campos: [
              { k: 'chk_lin', t: 'chk', l: '¿Cuáles de estas situaciones son típicas del modelo lineal?', ops: ['Material de un solo uso que se tira tras cada paciente o tarea', 'Equipos que se reparan y actualizan durante años', 'Productos que no se pueden abrir para cambiar una pieza', 'Envases que se devuelven al proveedor para reutilizarlos', 'Cambiar de móvil cada año aunque funcione', 'Comprar por uso (alquiler o servicio) en lugar de comprar el equipo'] },
              { k: 'lin_ej', t: 'area', l: { idi: 'Describe un ejemplo de modelo lineal en un servicio de diagnóstico por imagen (material, equipos o envases).', prp: 'Describe un ejemplo de modelo lineal con equipos de protección, señalización o productos que se usan en prevención.', todos: 'Describe un ejemplo de modelo lineal en tu sector.' }, rows: 3, min: 40 }
            ] }
        ]
      },
      /* ---------------- PASO 2 ---------------- */
      {
        id: 'principios', t: 'Economía verde y circular', d: 'Principios y jerarquía de residuos.', ce: ['b'], tiempo: '1 sesión',
        bloques: [
          { t: 'claves', items: [
            { ic: 'trash', b: 'Eliminar residuos y contaminación desde el diseño', p: 'Pensar desde el principio qué pasará con el producto al final de su vida.' },
            { ic: 'refresh', b: 'Mantener productos y materiales en uso', p: 'Reutilizar, reparar, reacondicionar, refabricar y, como último paso, reciclar.' },
            { ic: 'leaf', b: 'Regenerar la naturaleza', p: 'Usar recursos renovables y devolver nutrientes al suelo.' }
          ] },
          { t: 'p', x: 'La <b>economía verde</b> amplía la idea: una economía baja en carbono, eficiente en recursos y socialmente inclusiva. La ley española de residuos fija la <b>jerarquía</b> que se debe seguir: 1) prevención, 2) preparación para la reutilización, 3) reciclado, 4) otro tipo de valorización (incluida la energética) y 5) eliminación.' },
          { t: 'act', id: 'jer', h: 'La jerarquía en acción', ce: ['b'], modo: 'Individual · 10 min',
            campos: [
              { k: 'clas_jer', t: 'clas', cats: ['Prevención', 'Preparación para la reutilización', 'Reciclado', 'Valorización energética', 'Eliminación'], items: [
                { x: 'Digitalizar los informes para no imprimirlos.', ok: 0, fb: 'Se evita el residuo.' },
                { x: 'Limpiar y revisar un equipo devuelto para que lo use otro centro.', ok: 1, fb: 'Vuelve a usarse.' },
                { x: 'Separar el cartón de los embalajes para fabricar cartón nuevo.', ok: 2, fb: 'Material nuevo.' },
                { x: 'Quemar residuos no reciclables para producir energía.', ok: 3, fb: 'Penúltima opción.' },
                { x: 'Llevar residuos al vertedero.', ok: 4, fb: 'La última opción.' },
                { x: 'Comprar a granel para reducir envases.', ok: 0, fb: 'Prevención.' }
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 3 ---------------- */
      {
        id: 'beneficios', t: 'Circular frente a lineal', d: 'Beneficios y dificultades.', ce: ['c'], tiempo: '1 sesión',
        bloques: [
          { t: 'tabla', cab: ['Aspecto', 'Modelo lineal', 'Economía circular'], filas: [
            ['Materias primas', 'Se consumen y se agotan; dependencia del exterior.', 'Se conservan en uso; menos dependencia.'],
            ['Residuos y emisiones', 'Muchos.', 'Muchos menos.'],
            ['Costes', 'Bajo coste inicial; costes ocultos (residuos, contaminación).', 'Puede costar más al principio; ahorra a lo largo de la vida del producto.'],
            ['Empleo', 'Concentrado en fabricación.', 'Nuevo empleo local en reparación, mantenimiento, reacondicionamiento y reciclado.'],
            ['Modelo de negocio', 'Vender más unidades.', 'Vender servicio, durabilidad y mantenimiento (producto como servicio).']
          ] },
          { t: 'act', id: 'deb', h: 'Debate con datos', ce: ['c'], modo: 'En grupo · 25 min',
            x: { idi: '<p>La Clínica Guadalimar debe sustituir su equipo de radiología digital. Opción lineal: comprar un equipo nuevo y entregar el viejo al gestor de residuos. Opción circular: contratar el equipo como servicio con mantenimiento incluido, con un fabricante que recoge y reacondiciona los equipos usados.</p>', prp: '<p>Una empresa industrial debe renovar 300 cascos y arneses al año. Opción lineal: comprar los más baratos y tirarlos al caducar. Opción circular: un proveedor que revisa, repara los componentes que lo permiten, recoge los usados y recicla los materiales.</p>', todos: '<p>Elige tu ciclo arriba para ver el caso de tu sector.</p>' },
            campos: [
              { k: 'deb_f', t: 'filas', l: 'Argumentos', item: 'Argumento', min: 4, max: 8,
                cols: [
                  { k: 'arg', l: 'Argumento', ph: 'Ej.: el mantenimiento incluido evita paradas' },
                  { k: 'a_favor', l: 'Favorece a', t: 'sel', ops: ['Modelo lineal', 'Economía circular'] },
                  { k: 'tipo', l: 'Tipo', t: 'sel', ops: ['Ambiental', 'Económico', 'Social', 'Seguridad'] }
                ] },
              { k: 'deb_dec', t: 'area', l: 'Vuestra decisión y por qué. ¿Qué dificultades tiene la opción circular y cómo se resolverían?', rows: 4, min: 50 }
            ] }
        ]
      },
      /* ---------------- PASO 4 ---------------- */
      {
        id: 'ecodiseno', t: 'Ecodiseño', d: 'Diseñar pensando en todo el ciclo de vida.', ce: ['d'], tiempo: '2 sesiones',
        bloques: [
          { t: 'p', x: 'El <b>ecodiseño</b> integra los criterios ambientales desde el diseño, cuando todavía se puede decidir casi todo sobre el impacto de un producto. En la UE, el reglamento de ecodiseño para productos sostenibles permite exigir durabilidad, reparabilidad, contenido reciclado y un <b>pasaporte digital del producto</b> con su información ambiental, y limita la destrucción de productos sin vender.' },
          { t: 'tabla', cab: ['Estrategia', 'Ejemplo'], filas: [
            ['Elegir materiales de bajo impacto', 'Reciclados, renovables, sin sustancias peligrosas.'],
            ['Usar menos material', 'Diseños más ligeros, envases más pequeños.'],
            ['Mejorar la producción', 'Menos energía y residuos al fabricar.'],
            ['Distribución eficiente', 'Embalaje reutilizable, transporte optimizado.'],
            ['Reducir el impacto durante el uso', 'Menor consumo de energía, modo de espera, consumibles mínimos.'],
            ['Alargar la vida', 'Robusto, reparable, actualizable, piezas de recambio.'],
            ['Facilitar el fin de vida', 'Fácil de desmontar, materiales separables y marcados, recogida por el fabricante.']
          ] },
          { t: 'act', id: 'redis', h: 'Rediseña un producto de tu sector', ce: ['d'], modo: 'En pareja · 40 min',
            x: { idi: '<p>Elige uno: <b>delantal plomado</b>, <b>funda desechable del transductor de ecografía</b>, <b>kit de contraste con jeringa y envase</b> o <b>monitor de diagnóstico</b>.</p>', prp: '<p>Elige uno: <b>casco de seguridad</b>, <b>mascarilla autofiltrante</b>, <b>señal de seguridad fotoluminiscente</b> o <b>extintor</b>.</p>', todos: '<p>Elige tu ciclo arriba para ver los productos de tu sector.</p>' },
            campos: [
              { k: 'prod', t: 'texto', l: 'Producto elegido', ph: 'Ej.: casco de seguridad' },
              { k: 'red_f', t: 'filas', l: 'Tus mejoras de ecodiseño', item: 'Mejora', min: 4, max: 7,
                cols: [
                  { k: 'estr', l: 'Estrategia', t: 'sel', ops: ['Materiales de bajo impacto', 'Menos material', 'Mejor producción', 'Distribución eficiente', 'Menor impacto en el uso', 'Alargar la vida', 'Facilitar el fin de vida'] },
                  { k: 'mejora', l: 'Mejora concreta', ph: 'Ej.: arnés interior recambiable' },
                  { k: 'seguro', l: '¿Mantiene la seguridad y la función sanitaria o preventiva?', t: 'sel', ops: ['Sí', 'Hay que comprobarlo', 'No'] }
                ] },
              { k: 'red_lim', t: 'area', l: 'En tu sector, la seguridad del paciente o de quien trabaja es lo primero. ¿Qué mejora habéis descartado por eso?', rows: 3, min: 30 }
            ] }
        ]
      },
      /* ---------------- PASO 5 ---------------- */
      {
        id: 'acv', t: 'El ciclo de vida del producto', d: 'De la cuna a la tumba, o a la cuna otra vez.', ce: ['e'], tiempo: '2 sesiones',
        bloques: [
          { t: 'p', x: 'El <b>análisis del ciclo de vida (ACV)</b> estudia los impactos de un producto en todas sus etapas: materias primas, fabricación, distribución, uso y fin de vida. Sigue normas internacionales (ISO 14040 y 14044) y tiene cuatro fases: definir el objetivo y el alcance, hacer el inventario de entradas y salidas, evaluar los impactos e interpretar los resultados. Sirve para no trasladar el problema de una etapa a otra: un producto más ligero puede durar menos y acabar contaminando más.' },
          { t: 'act', id: 'acv_d', h: 'Compara el ciclo de vida', ce: ['e'], modo: 'En pareja · 30 min',
            x: '<p>Compara tu producto actual con el rediseñado. Estima el impacto de cada etapa en la misma unidad: puedes usar kg de CO<sub>2</sub> equivalente si encuentras datos, o una puntuación de 0 a 10 justificada. Escribe en la conclusión de dónde sale cada número.</p>',
            campos: [
              { k: 'acv_a', t: 'texto', l: 'Opción A (actual)', ph: 'Ej.: casco desechable' },
              { k: 'acv_b', t: 'texto', l: 'Opción B (rediseño)', ph: 'Ej.: casco con piezas recambiables' },
              { k: 'acv_ud', t: 'texto', l: 'Unidad de medida', ph: 'Ej.: puntos de 0 a 10, o kg CO2e' },
              { k: 'acv_ext_a', t: 'texto', l: 'Materias primas: impacto de A', ph: 'Ej.: 6' },
              { k: 'acv_ext_b', t: 'texto', l: 'Materias primas: impacto de B', ph: 'Ej.: 5' },
              { k: 'acv_fab_a', t: 'texto', l: 'Fabricación: impacto de A', ph: 'Ej.: 5' },
              { k: 'acv_fab_b', t: 'texto', l: 'Fabricación: impacto de B', ph: 'Ej.: 6' },
              { k: 'acv_dis_a', t: 'texto', l: 'Distribución: impacto de A', ph: 'Ej.: 2' },
              { k: 'acv_dis_b', t: 'texto', l: 'Distribución: impacto de B', ph: 'Ej.: 2' },
              { k: 'acv_uso_a', t: 'texto', l: 'Uso: impacto de A', ph: 'Ej.: 1' },
              { k: 'acv_uso_b', t: 'texto', l: 'Uso: impacto de B', ph: 'Ej.: 1' },
              { k: 'acv_fin_a', t: 'texto', l: 'Fin de vida: impacto de A', ph: 'Ej.: 8' },
              { k: 'acv_fin_b', t: 'texto', l: 'Fin de vida: impacto de B', ph: 'Ej.: 3' }
            ] },
          { t: 'vista', v: 'acv', doc: true },
          { t: 'act', id: 'acv_c', h: 'Interpreta el resultado', ce: ['e'], modo: 'En pareja · 10 min',
            campos: [
              { k: 'acv_concl', t: 'area', l: '¿Qué etapa es la crítica? ¿De dónde salen tus estimaciones? ¿Hay algún riesgo de trasladar el impacto a otra etapa?', rows: 4, min: 50 }
            ] }
        ]
      },
      /* ---------------- PASO 6 ---------------- */
      {
        id: 'criterios', t: 'Criterios de sostenibilidad en la producción', d: 'Sistemas de gestión, etiquetas y compra verde.', ce: ['f'], tiempo: '1 sesión',
        bloques: [
          { t: 'tabla', cab: ['Herramienta', 'Qué garantiza'], filas: [
            ['ISO 14001', 'Sistema de gestión ambiental certificado: la organización controla y mejora sus impactos.'],
            ['EMAS', 'Sistema europeo de gestión y auditoría ambiental: como ISO 14001, con declaración ambiental pública y verificada.'],
            ['Etiqueta ecológica europea (la flor)', 'El producto cumple criterios ambientales en todo su ciclo de vida.'],
            ['Huella de carbono registrada', 'La organización calcula sus emisiones y, en su caso, las reduce y compensa.'],
            ['Compra pública y privada verde', 'Criterios ambientales en los pliegos y en la elección de proveedores.'],
            ['Eficiencia energética e hídrica', 'Equipos, procesos e instalaciones que consumen menos.']
          ] },
          { t: 'act', id: 'crit', h: '¿Qué criterio se aplica?', ce: ['f'], modo: 'Individual · 10 min',
            campos: [
              { k: 'test_crit', t: 'test', items: [
                { q: 'Un hospital publica cada año una declaración ambiental verificada por una entidad externa.', ops: ['ISO 9001', 'EMAS', 'Etiqueta CE', 'Ninguno'], ok: 1, fb: 'EMAS exige declaración pública.' },
                { q: 'Un pliego de compra puntúa más los productos de limpieza con la flor europea.', ops: ['Compra verde', 'Ecoblanqueo', 'Exclusión', 'EMAS'], ok: 0, fb: 'Criterio ambiental en la compra.' },
                { q: 'Una empresa organiza sus procesos para controlar y mejorar sus impactos ambientales y lo certifica.', ops: ['ISO 14001', 'ISO 45001', 'Etiqueta ecológica', 'Pasaporte digital'], ok: 0, fb: 'ISO 45001 es la de seguridad y salud.' }
              ] },
              { k: 'crit_emp', t: 'area', l: 'Busca una empresa de tu sector (o la de tus prácticas) y explica qué criterios de sostenibilidad aplica en sus procesos.', rows: 4, min: 40 }
            ] }
        ]
      },
      /* ---------------- PASO 7 ---------------- */
      {
        id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Ocho preguntas y tu autoevaluación.', ce: ['a', 'b', 'c', 'd', 'e', 'f'], tiempo: '20 min',
        bloques: [
          { t: 'act', id: 'test', h: 'Ocho preguntas', ce: ['a', 'b', 'c', 'd', 'e', 'f'], modo: 'Individual · 15 min',
            campos: [
              { k: 'test', t: 'test', items: [
                { q: 'El modelo lineal se resume en…', ops: ['Reducir, reutilizar, reciclar', 'Extraer, fabricar, usar y tirar', 'Diseñar, reparar, devolver', 'Compartir y alquilar'], ok: 1, fb: 'Usar y tirar.' },
                { q: 'La primera opción de la jerarquía de residuos es…', ops: ['Reciclar', 'Prevenir', 'Valorizar', 'Eliminar'], ok: 1, fb: 'El mejor residuo es el que no se genera.' },
                { q: 'Reciclar está en la jerarquía…', ops: ['Antes de prevenir', 'Después de preparar para la reutilización', 'Al final', 'No está'], ok: 1, fb: 'Tercer lugar.' },
                { q: 'Vender el uso de un equipo con mantenimiento incluido es…', ops: ['Modelo lineal', 'Producto como servicio', 'Ecoblanqueo', 'Exclusión'], ok: 1, fb: 'Al fabricante le interesa que dure.' },
                { q: 'El ecodiseño actúa sobre todo…', ops: ['Al final, en el reciclado', 'En la fase de diseño', 'Solo en el envase', 'En la publicidad'], ok: 1, fb: 'Cuando aún se puede decidir casi todo.' },
                { q: 'El análisis del ciclo de vida incluye…', ops: ['Solo la fabricación', 'Todas las etapas, de las materias primas al fin de vida', 'Solo el uso', 'Solo el transporte'], ok: 1, fb: 'De la cuna a la tumba.' },
                { q: 'La etapa crítica de un producto es…', ops: ['Siempre la fabricación', 'La que más impacto tiene, y depende del producto', 'Siempre el fin de vida', 'La distribución'], ok: 1, fb: 'En equipos eléctricos suele ser el uso.' },
                { q: 'EMAS se diferencia de ISO 14001 porque…', ops: ['No exige nada', 'Exige una declaración ambiental pública y verificada', 'Es solo para productos', 'Es de calidad'], ok: 1, fb: 'Más transparencia.' }
              ] }
            ] },
          { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['a', 'b', 'c', 'd', 'e', 'f'], modo: 'Individual · 5 min',
            campos: [
              { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
                { c: 'Modelos lineal y circular (a, b, c)', d: ['Los nombro', 'Explico sus principios', 'Comparo beneficios y dificultades', 'Además, decido con argumentos en un caso real'] },
                { c: 'Ecodiseño (d)', d: ['Conozco el concepto', 'Nombro estrategias', 'Aplico varias a un producto', 'Además, respeto la seguridad sanitaria o preventiva'] },
                { c: 'Ciclo de vida y criterios (e, f)', d: ['Nombro las etapas', 'Estimo impactos', 'Comparo opciones y detecto la etapa crítica', 'Además, identifico criterios en una empresa real'] }
              ] }
            ] }
        ]
      }
    ],

    vistas: vistas,
    fuentes: [
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-5809', x: 'Ley 7/2022, de residuos y suelos contaminados para una economía circular (BOE)', d: 'jerarquía de residuos' },
      { u: 'https://www.miteco.gob.es/es/calidad-y-evaluacion-ambiental/temas/economia-circular.html', x: 'Ministerio para la Transición Ecológica: economía circular', d: 'estrategia española de economía circular' },
      { u: 'https://environment.ec.europa.eu/topics/circular-economy_en', x: 'Comisión Europea: economía circular', d: 'plan de acción y ecodiseño' }
    ],
    docente: '<p>Tema interactivo de Sostenibilidad Aplicada al Sistema Productivo (UD 4) para los criterios a a f del RA 4, con productos de cada ciclo para el rediseño. El comparador de ciclo de vida es didáctico: suma las estimaciones del alumnado por etapas y señala la etapa crítica; no sustituye un ACV real conforme a las normas ISO. Complementa la presentación de la unidad.</p>'
  };
})();
