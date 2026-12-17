/* Tema interactivo · Sostenibilidad Aplicada al Sistema Productivo (1.º IDI y 1.º PRP) · UD 6 «El plan de sostenibilidad»
   RA 6, criterios a, b, c, d y e. Contenidos de la programación didáctica.
   Incluye dos herramientas que se recalculan al escribir y salen en el PDF: el mapa de grupos de interés (poder e interés)
   y la matriz de doble materialidad (impacto y relevancia financiera).
   Textos, casos y actividades originales. Empresas ficticias.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var NIV = ['1 Muy bajo', '2 Bajo', '3 Medio', '4 Alto', '5 Muy alto'];
  function n(v) { var i = NIV.indexOf(v); return i < 0 ? null : i + 1; }

  var ESTR = {
    'Gestionar de cerca': 'Mucho poder y mucho interés: implicarlos en las decisiones, reuniones periódicas.',
    'Mantener satisfechos': 'Mucho poder y poco interés: informarlos de lo que les afecta y evitar sorpresas.',
    'Mantener informados': 'Poco poder y mucho interés: comunicar con regularidad y escuchar sus propuestas.',
    'Seguimiento': 'Poco poder y poco interés: vigilar si cambia su situación, con un esfuerzo mínimo.'
  };

  var vistas = {
    grupos: function (R) {
      var g = (R.gi || []).filter(function (r) { return r && String(r.grupo || '').trim() && n(r.poder) && n(r.interes); });
      if (!g.length) return '<div class="note t"><b>Mapa de grupos de interés.</b> <span>Escribe cada grupo y valora su poder y su interés: verás la estrategia de relación para cada uno.</span></div>';
      var cl = {}; Object.keys(ESTR).forEach(function (k) { cl[k] = []; });
      g.forEach(function (r) { var p = n(r.poder) >= 3, i = n(r.interes) >= 3; cl[p && i ? 'Gestionar de cerca' : p ? 'Mantener satisfechos' : i ? 'Mantener informados' : 'Seguimiento'].push(r.grupo); });
      return '<div class="tw"><table class="escala"><thead><tr><th>Estrategia</th><th>Grupos</th><th>Qué hacer</th></tr></thead><tbody>' +
        Object.keys(ESTR).map(function (k) { return '<tr><th scope="row" style="text-align:left">' + k + '</th><td>' + (cl[k].length ? cl[k].map(esc).join(', ') : '—') + '</td><td>' + ESTR[k] + '</td></tr>'; }).join('') + '</tbody></table></div>';
    },
    materialidad: function (R) {
      var t = (R.mat || []).filter(function (r) { return r && String(r.tema || '').trim() && n(r.imp) && n(r.fin); }).map(function (r) {
        var a = n(r.imp), b = n(r.fin), mat = a >= 4 || b >= 4;
        return { t: r.tema, l: r.letra || '', a: a, b: b, mat: mat, tipo: a >= 4 && b >= 4 ? 'Doble: de impacto y financiera' : a >= 4 ? 'De impacto' : b >= 4 ? 'Financiera' : 'No material por ahora', s: a + b };
      }).sort(function (x, y) { return (y.mat - x.mat) || (y.s - x.s); });
      if (!t.length) return '<div class="note t"><b>Matriz de doble materialidad.</b> <span>Escribe cada asunto ASG y valora su impacto en las personas y el medio ambiente y su relevancia financiera para la empresa: verás cuáles son materiales.</span></div>';
      var nm = t.filter(function (x) { return x.mat; }).length;
      return '<div class="tw"><table class="escala"><thead><tr><th>Asunto</th><th>ASG</th><th>Impacto</th><th>Financiera</th><th>Resultado</th></tr></thead><tbody>' +
        t.map(function (x) { return '<tr><td>' + esc(x.t) + '</td><td>' + esc(x.l) + '</td><td>' + x.a + '</td><td>' + x.b + '</td><td>' + (x.mat ? '<b>' + x.tipo + '</b>' : x.tipo) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<div class="note ' + (nm ? 'ok' : 'warn') + '"><b>' + nm + ' de ' + t.length + ' asuntos son materiales.</b> <span>Un asunto es material si su impacto o su relevancia financiera es alta (4 o 5). Los materiales son los que deben entrar en el plan y en el informe.</span></div>';
    }
  };

  window.CDATOS = {
    id: 'sost-plan-sostenibilidad',
    modulo: { k: 'sost', nombre: 'Sostenibilidad', largo: 'Sostenibilidad Aplicada al Sistema Productivo', color: '#1D7A4B', dark: '#155C38', t: '#E3F2E9', t2: '#CBE7D6' },
    ud: { n: 6, t: 'El plan de sostenibilidad', tab: 'aprende' },
    titulo: 'Tema interactivo: del diagnóstico al informe, el plan de sostenibilidad',
    tipo: 'Tema interactivo',
    icono: 'chart',
    lema: 'Construye paso a paso el plan de sostenibilidad de una empresa de tu sector: quién le importa, qué asuntos son materiales, qué hará, cómo lo medirá y cómo lo contará en su informe.',
    perfiles: [
      { k: 'idi', t: 'Imagen para el Diagnóstico y Medicina Nuclear', corto: 'IDI' },
      { k: 'prp', t: 'Prevención de Riesgos Profesionales', corto: 'PRP' }
    ],
    ra: { n: 6, x: 'Analiza un plan de sostenibilidad de una empresa del sector, identificando sus grupos de interés, los aspectos ASG materiales y justificando acciones para su gestión y medición.' },
    ce: [
      { l: 'a', x: 'Se han identificado los principales grupos de interés de la empresa.' },
      { l: 'b', x: 'Se han analizado los aspectos ASG materiales, las expectativas de los grupos de interés y la importancia de los aspectos ASG en relación con los objetivos de la empresa.' },
      { l: 'c', x: 'Se han definido acciones encaminadas a minimizar los impactos negativos y aprovechar las oportunidades que plantean los principales aspectos ASG identificados.' },
      { l: 'd', x: 'Se han determinado las métricas de evaluación del desempeño de la empresa de acuerdo con los estándares de sostenibilidad más ampliamente utilizados.' },
      { l: 'e', x: 'Se ha elaborado un informe de sostenibilidad con el plan y los indicadores propuestos.' }
    ],
    entrega: {
      t: 'Tu informe de sostenibilidad en PDF',
      x: 'Elige tu ciclo arriba y completa los pasos en orden: cada uno es una parte del plan. Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom: es tu informe de sostenibilidad.'
    },
    privacidad: 'Si usas una empresa real, trabaja solo con información pública. No escribas datos de personas.',

    pasos: [
      /* ---------------- PASO 1 ---------------- */
      {
        id: 'empresa', t: 'La empresa y sus grupos de interés', d: 'Quién afecta a la empresa y a quién afecta ella.', ce: ['a'], tiempo: '1 sesión',
        bloques: [
          { t: 'nota', tipo: 'info', b: 'Tu empresa.', x: { idi: '<b>Clínica Diagnóstica Guadalimar</b> (Linares): 120 personas, radiología, TAC, resonancia y medicina nuclear. Trabaja para la sanidad pública y para aseguradoras. Quiere comprar un PET-TAC y le preocupan la factura eléctrica, la rotación del personal técnico y la gestión de los residuos radiactivos.', prp: '<b>Prevenalia</b> (Jaén): servicio de prevención ajeno con 85 personas y 900 empresas clientes. Sus técnicos recorren muchos kilómetros; sus grandes clientes industriales le piden datos de sostenibilidad y la plantilla reclama teletrabajo y formación.', todos: 'Elige tu ciclo arriba para ver la empresa de tu sector. También puedes trabajar con la empresa de tus prácticas si tienes información pública suficiente.' } },
          { t: 'p', x: 'Para cada grupo de interés valora su <b>poder</b> (cuánto puede influir en la empresa) y su <b>interés</b> (cuánto le afecta lo que hace la empresa). Con esas dos valoraciones se decide cómo relacionarse con cada uno.' },
          { t: 'act', id: 'gi_a', h: 'Mapa de grupos de interés', ce: ['a'], modo: 'En pareja · 25 min',
            campos: [
              { k: 'gi', t: 'filas', l: 'Grupos de interés', item: 'Grupo', min: 6, max: 10,
                cols: [
                  { k: 'grupo', l: 'Grupo de interés', ph: 'Ej.: personal técnico' },
                  { k: 'espera', l: 'Qué espera de la empresa', ph: 'Ej.: estabilidad, formación, seguridad' },
                  { k: 'poder', l: 'Poder', t: 'sel', ops: NIV },
                  { k: 'interes', l: 'Interés', t: 'sel', ops: NIV }
                ] }
            ] },
          { t: 'vista', v: 'grupos', doc: true }
        ]
      },
      /* ---------------- PASO 2 ---------------- */
      {
        id: 'materialidad', t: 'Los aspectos ASG materiales', d: 'La doble materialidad.', ce: ['b'], tiempo: '1 o 2 sesiones',
        bloques: [
          { t: 'p', x: 'No todos los asuntos ASG pesan igual. Un asunto es <b>material</b> cuando es importante. La normativa europea pide mirarlo con <b>doble materialidad</b>: la <b>de impacto</b> (cuánto afecta la empresa a las personas y al medio ambiente) y la <b>financiera</b> (cuánto afecta ese asunto a los resultados, los riesgos y los objetivos de la empresa). Basta con que sea alto en una de las dos para que sea material. Para valorarlo se consulta a los grupos de interés.' },
          { t: 'act', id: 'mat_a', h: 'Matriz de doble materialidad', ce: ['b'], modo: 'En pareja · 35 min',
            campos: [
              { k: 'mat', t: 'filas', l: 'Asuntos ASG de tu empresa', item: 'Asunto', min: 6, max: 12,
                cols: [
                  { k: 'tema', l: 'Asunto', ph: 'Ej.: consumo eléctrico de los equipos' },
                  { k: 'letra', l: 'ASG', t: 'sel', ops: ['A', 'S', 'G'] },
                  { k: 'imp', l: 'Impacto en personas y planeta', t: 'sel', ops: NIV },
                  { k: 'fin', l: 'Relevancia financiera', t: 'sel', ops: NIV },
                  { k: 'quien', l: 'Grupo de interés que lo pide', ph: 'Ej.: aseguradoras' }
                ] }
            ] },
          { t: 'vista', v: 'materialidad', doc: true },
          { t: 'act', id: 'mat_c', h: 'Relaciona con los objetivos', ce: ['b'], modo: 'En pareja · 10 min',
            campos: [
              { k: 'mat_obj', t: 'area', l: 'Elige los tres asuntos más materiales y explica cómo se relacionan con los objetivos de la empresa (crecer, contratar, financiarse, ganar clientes).', rows: 5, min: 60 }
            ] }
        ]
      },
      /* ---------------- PASO 3 ---------------- */
      {
        id: 'acciones', t: 'Acciones del plan', d: 'Minimizar impactos y aprovechar oportunidades.', ce: ['c'], tiempo: '1 sesión',
        bloques: [
          { t: 'p', x: 'Para cada asunto material, el plan define <b>acciones</b>: qué se hará, quién es responsable, cuándo y con qué recursos. Unas acciones <b>reducen un impacto negativo</b> (menos emisiones, menos accidentes) y otras <b>aprovechan una oportunidad</b> (ahorro, nuevo servicio, mejor reputación).' },
          { t: 'act', id: 'acc', h: 'Plan de acción', ce: ['c'], modo: 'En pareja · 35 min',
            campos: [
              { k: 'acc_f', t: 'filas', l: 'Acciones para los asuntos materiales', item: 'Acción', min: 5, max: 10,
                cols: [
                  { k: 'asunto', l: 'Asunto material', ph: 'Ej.: rotación del personal técnico' },
                  { k: 'accion', l: 'Acción', ph: 'Ej.: plan de carrera y formación pagada' },
                  { k: 'tipo', l: 'Tipo', t: 'sel', ops: ['Reduce un impacto', 'Aprovecha una oportunidad', 'Las dos cosas'] },
                  { k: 'resp', l: 'Responsable', ph: 'Ej.: recursos humanos' },
                  { k: 'plazo', l: 'Plazo', t: 'sel', ops: ['Menos de 6 meses', '6 a 12 meses', '1 a 3 años'] }
                ] }
            ] }
        ]
      },
      /* ---------------- PASO 4 ---------------- */
      {
        id: 'metricas', t: 'Métricas de desempeño', d: 'Indicadores según los estándares más usados.', ce: ['d'], tiempo: '1 sesión',
        bloques: [
          { t: 'tabla', cab: ['Ámbito', 'Indicadores habituales', 'Estándar de referencia'], filas: [
            ['Ambiental', 'Emisiones de alcance 1, 2 y 3 (t CO2e); consumo de energía (kWh) y porcentaje renovable; agua (m³); residuos por tipo (kg) y porcentaje reciclado.', 'GRI (serie 300), ESRS ambientales, Protocolo GHG'],
            ['Social', 'Índice de frecuencia de accidentes; horas de formación por persona; rotación; brecha salarial de género; porcentaje de contratos indefinidos; satisfacción de pacientes o clientes.', 'GRI (serie 400), ESRS sociales'],
            ['Gobernanza', 'Casos de corrupción o incumplimiento; porcentaje de mujeres en la dirección; denuncias recibidas por el canal ético y resueltas; brechas de protección de datos.', 'GRI (serie 200 y generales), ESRS de gobernanza']
          ] },
          { t: 'nota', tipo: 'info', b: 'Un buen indicador es…', x: 'Medible, con unidad, con un valor de partida (línea base), una meta y un plazo, y siempre calculado igual para poder comparar año a año.' },
          { t: 'act', id: 'kpi', h: 'Cuadro de indicadores', ce: ['d'], modo: 'En pareja · 30 min',
            campos: [
              { k: 'kpi_f', t: 'filas', l: 'Indicadores del plan', item: 'Indicador', min: 5, max: 10,
                cols: [
                  { k: 'ind', l: 'Indicador', ph: 'Ej.: kWh por estudio de imagen' },
                  { k: 'letra', l: 'ASG', t: 'sel', ops: ['A', 'S', 'G'] },
                  { k: 'base', l: 'Línea base', ph: 'Ej.: 9 kWh (2026)' },
                  { k: 'meta', l: 'Meta y plazo', ph: 'Ej.: 7 kWh en 2028' },
                  { k: 'est', l: 'Estándar', t: 'sel', ops: ['GRI', 'ESRS', 'Protocolo GHG', 'Indicador propio'] }
                ] }
            ] }
        ]
      },
      /* ---------------- PASO 5 ---------------- */
      {
        id: 'informe', t: 'El informe de sostenibilidad', d: 'Cuenta el plan con transparencia.', ce: ['e'], tiempo: '2 sesiones',
        bloques: [
          { t: 'p', x: 'El <b>informe de sostenibilidad</b> es el documento en el que la empresa rinde cuentas: explica quién es, qué asuntos son materiales y por qué, qué ha hecho y qué hará, y con qué resultados. Debe ser <b>equilibrado</b> (también lo que va mal), <b>comparable</b> (mismos indicadores cada año), <b>preciso</b> y, si es posible, <b>verificado</b> por un tercero. Las partes que ya has hecho en los pasos 1 a 4 aparecen en tu cuaderno; aquí escribes el resto.' },
          { t: 'act', id: 'inf', h: 'Redacta tu informe', ce: ['e'], modo: 'En pareja · 2 sesiones',
            campos: [
              { k: 'inf_carta', t: 'area', l: '1. Carta de la dirección: compromiso de la empresa con la sostenibilidad y principales retos (unas 100 palabras).', rows: 5, min: 80 },
              { k: 'inf_perfil', t: 'area', l: '2. Perfil de la empresa: actividad, tamaño, ubicación, servicios.', rows: 3, min: 40 },
              { k: 'inf_metodo', t: 'area', l: '3. Cómo se ha hecho el análisis: grupos de interés consultados y método de doble materialidad (resume los pasos 1 y 2).', rows: 4, min: 50 },
              { k: 'inf_desemp', t: 'area', l: '4. Desempeño y compromisos: para cada ámbito (A, S, G), lo más importante del plan de acción y de los indicadores, incluido algo que todavía va mal.', rows: 8, min: 120 },
              { k: 'inf_ods', t: 'area', l: '5. Contribución a los ODS: a qué objetivos contribuye el plan y cómo.', rows: 3, min: 40 },
              { k: 'inf_verif', t: 'sel', l: '6. Verificación', ops: ['Se propone verificación externa independiente', 'Revisión interna por ahora; verificación externa en el futuro', 'Sin verificación'] }
            ] },
          { t: 'act', id: 'inf_rev', h: 'Revisa el informe', ce: ['e'], modo: 'En pareja · 10 min',
            campos: [
              { k: 'inf_chk', t: 'escala', l: 'Antes de entregar, comprueba', niv: ['No', 'En parte', 'Sí'], items: [
                'Los asuntos del informe son los materiales de la matriz.',
                'Cada asunto material tiene al menos una acción y un indicador.',
                'Los indicadores tienen unidad, línea base, meta y plazo.',
                'El informe cuenta también algún resultado negativo o pendiente.',
                'No hay afirmaciones vagas sin datos (riesgo de ecoblanqueo).'
              ] }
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
                { q: 'Un grupo con mucho poder y mucho interés se debe…', ops: ['Ignorar', 'Gestionar de cerca', 'Solo informar', 'Vigilar de lejos'], ok: 1, fb: 'Implicarlo en las decisiones.' },
                { q: 'La doble materialidad mira…', ops: ['Dos años seguidos', 'El impacto de la empresa en el mundo y el del asunto en la empresa', 'Dos departamentos', 'Ingresos y gastos'], ok: 1, fb: 'De impacto y financiera.' },
                { q: 'Un asunto con impacto muy alto y relevancia financiera baja es…', ops: ['No material', 'Material de impacto', 'Material financiero', 'Ecoblanqueo'], ok: 1, fb: 'Basta una de las dos.' },
                { q: 'Una acción del plan debe tener…', ops: ['Solo un título', 'Responsable y plazo', 'Un logotipo', 'Nada más'], ok: 1, fb: 'Y recursos.' },
                { q: 'La línea base de un indicador es…', ops: ['La meta', 'El valor de partida', 'El estándar', 'El responsable'], ok: 1, fb: 'Para medir el avance.' },
                { q: 'El índice de frecuencia de accidentes es un indicador…', ops: ['Ambiental', 'Social', 'De gobernanza', 'Financiero'], ok: 1, fb: 'Salud y seguridad.' },
                { q: 'Un buen informe de sostenibilidad…', ops: ['Solo cuenta lo positivo', 'Es equilibrado y cuenta también lo que va mal', 'No usa datos', 'Cambia de indicadores cada año'], ok: 1, fb: 'Equilibrio y comparabilidad.' },
                { q: 'La verificación externa sirve para…', ops: ['Hacerlo más largo', 'Dar fiabilidad a los datos', 'Nada', 'Cobrar más'], ok: 1, fb: 'Lo revisa alguien independiente.' }
              ] }
            ] },
          { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['a', 'b', 'c', 'd', 'e'], modo: 'Individual · 5 min',
            campos: [
              { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
                { c: 'Grupos de interés y materialidad (a, b)', d: ['Nombro grupos y asuntos', 'Los valoro', 'Aplico la doble materialidad', 'Además, la relaciono con los objetivos de la empresa'] },
                { c: 'Acciones (c)', d: ['Propongo alguna', 'Una por asunto material', 'Con responsable y plazo', 'Además, distingo impactos y oportunidades'] },
                { c: 'Métricas (d)', d: ['Nombro indicadores', 'Con unidad', 'Con línea base, meta y estándar', 'Además, cubren A, S y G'] },
                { c: 'Informe (e)', d: ['Incompleto', 'Tiene las partes', 'Coherente con el plan y los indicadores', 'Además, equilibrado y sin afirmaciones vagas'] }
              ] }
            ] }
        ]
      }
    ],

    vistas: vistas,
    fuentes: [
      { u: 'https://www.globalreporting.org/', x: 'Global Reporting Initiative (GRI)', d: 'estándares de información de sostenibilidad' },
      { u: 'https://www.efrag.org/', x: 'EFRAG, autor de las normas europeas de información sobre sostenibilidad (ESRS)', d: 'doble materialidad e indicadores' },
      { u: 'https://www.pactomundial.org/', x: 'Red Española del Pacto Mundial', d: 'guías para empresas' }
    ],
    docente: '<p>Tema interactivo de Sostenibilidad Aplicada al Sistema Productivo (UD 6) para los criterios a a e del RA 6, con una empresa de cada ciclo. Los pasos construyen el plan y el PDF del cuaderno es el informe de sostenibilidad (criterio e). El mapa de grupos de interés clasifica con el criterio poder/interés (alto si vale 3 o más); la matriz considera material un asunto con impacto o relevancia financiera de 4 o 5. Son umbrales didácticos que puedes comentar en clase. Complementa la presentación de la unidad.</p>'
  };
})();
