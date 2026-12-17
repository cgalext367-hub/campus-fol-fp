/* Cuaderno práctico · Riesgos relacionados con la seguridad vial (1.º PRP) · UD 9 «Gestión de la seguridad vial en la empresa»
   RA 6, criterio g (elaborar un informe sobre la gestión global de la seguridad vial laboral en una empresa), que integra c y f.
   Complementa los apuntes «Tema 9 · Gestión de la seguridad vial» y usa sus mismas fórmulas (índices de incidencia, frecuencia y gravedad,
   accidentes por millón de km, % de mejora) y la misma estructura de informe en seis apartados, con un caso nuevo.
   Dos herramientas que se recalculan y salen en el PDF: los índices y el cuadro de indicadores con semáforo.
   Caso, personas y empresas ficticios.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
(function () {
  function num(v) { var s = String(v == null ? '' : v).replace(/[\s%]/g, ''); if (!s) return NaN; if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.'); else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); var n = parseFloat(s); return isFinite(n) ? n : NaN; }
  function fmt(n, d) { return n.toLocaleString('es-ES', { maximumFractionDigits: d == null ? 1 : d }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function indices(p, R) {
    var tr = num(R[p + 'trab']), h = num(R[p + 'horas']), acb = num(R[p + 'acb']), jp = num(R[p + 'jp']), ac = num(R[p + 'ac']), km = num(R[p + 'km']);
    if ([tr, h, acb].some(isNaN)) return null;
    var ht = tr * h;
    return { ht: ht, ii: acb / tr * 1e5, if_: acb / ht * 1e6, ig: isNaN(jp) ? NaN : jp / ht * 1e3, km: isNaN(ac) || isNaN(km) || !km ? NaN : ac / km * 1e6 };
  }

  var vistas = {
    indices: function (R) {
      var a = indices('a_', R), b = indices('b_', R);
      if (!a && !b) return '<div class="note t"><b>Índices de siniestralidad vial.</b> <span>Escribe al menos la plantilla, las horas anuales por persona y los accidentes con baja de un año.</span></div>';
      function c(o, k, d) { return o && !isNaN(o[k]) ? fmt(o[k], d) : '—'; }
      function m(k) { if (!a || !b || isNaN(a[k]) || isNaN(b[k]) || !a[k]) return '—'; var p = (a[k] - b[k]) / a[k] * 100; return (p >= 0 ? '−' : '+') + fmt(Math.abs(p), 0) + ' %'; }
      return '<div class="tw"><table class="escala"><thead><tr><th>Índice</th><th>Año anterior</th><th>Este año</th><th>Variación</th></tr></thead><tbody>' +
        '<tr><td>Horas trabajadas</td><td>' + c(a, 'ht', 0) + '</td><td>' + c(b, 'ht', 0) + '</td><td></td></tr>' +
        '<tr><td>Índice de incidencia (accidentes con baja por 100.000 trabajadores)</td><td>' + c(a, 'ii', 0) + '</td><td>' + c(b, 'ii', 0) + '</td><td>' + m('ii') + '</td></tr>' +
        '<tr><td>Índice de frecuencia (por millón de horas)</td><td>' + c(a, 'if_') + '</td><td>' + c(b, 'if_') + '</td><td>' + m('if_') + '</td></tr>' +
        '<tr><td>Índice de gravedad (jornadas perdidas por 1.000 horas)</td><td>' + c(a, 'ig', 2) + '</td><td>' + c(b, 'ig', 2) + '</td><td>' + m('ig') + '</td></tr>' +
        '<tr><td>Accidentes (con y sin baja) por millón de km</td><td>' + c(a, 'km') + '</td><td>' + c(b, 'km') + '</td><td>' + m('km') + '</td></tr>' +
        '</tbody></table></div><div class="note info"><b>Interpreta con prudencia.</b> <span>Con una plantilla pequeña, un solo accidente cambia mucho los índices: compáralos con varios años y con el sector, y míralos junto a los indicadores proactivos.</span></div>';
    },
    semaforo: function (R) {
      var fs = (R.ind || []).filter(function (r) { return r && String(r.ind || '').trim(); });
      if (!fs.length) return '<div class="note t"><b>Cuadro de indicadores.</b> <span>Añade los indicadores con su valor antes y después de las medidas.</span></div>';
      var v = 0, am = 0, ro = 0;
      var filas = fs.map(function (r) {
        var an = num(r.antes), de = num(r.despues), sube = r.sentido === 'Mejor si sube', col, txt;
        if (isNaN(an) || isNaN(de)) { col = 'Rojo'; txt = 'Sin datos: no se puede evaluar; hay que crear el registro.'; ro++; }
        else {
          var mej = sube ? de - an : an - de, pct = an ? mej / Math.abs(an) * 100 : (mej > 0 ? 100 : 0), obj = num(r.obj), alc = isNaN(obj) ? null : (sube ? de >= obj : de <= obj);
          if (mej <= 0) { col = 'Rojo'; txt = 'No mejora: revisa la medida, no solo insistas.'; ro++; }
          else if (alc === false || (alc === null && pct < 30)) { col = 'Amarillo'; txt = 'Mejora parcial (' + fmt(pct, 0) + ' %)' + (alc === false ? ', sin llegar al objetivo' : '') + ': refuerza la medida.'; am++; }
          else { col = 'Verde'; txt = 'Medida efectiva (' + fmt(pct, 0) + ' % de mejora).'; v++; }
        }
        return '<tr><td>' + esc(r.ind) + '</td><td>' + esc(r.tipo || '') + '</td><td>' + esc(r.antes || '—') + '</td><td>' + esc(r.despues || '—') + '</td><td><b>' + col + '</b></td><td>' + txt + '</td></tr>';
      });
      return '<div class="tw"><table class="escala"><thead><tr><th>Indicador</th><th>Tipo</th><th>Antes</th><th>Después</th><th>Semáforo</th><th>Valoración</th></tr></thead><tbody>' + filas.join('') + '</tbody></table></div>' +
        '<div class="note ' + (ro ? 'warn' : 'ok') + '"><b>' + v + ' en verde, ' + am + ' en amarillo y ' + ro + ' en rojo.</b> <span>Lleva este cuadro al apartado 4 del informe y usa los rojos y amarillos para las propuestas.</span></div>';
    }
  };

  var CASO = '<p><b>Ayuda a Domicilio Sierra Mágina</b> presta el servicio de ayuda a domicilio en ocho municipios de Jaén. Plantilla: 34 personas (30 auxiliares y 4 en oficina), 1.720 horas anuales por persona. Las auxiliares hacen de 5 a 7 visitas al día con los 14 turismos de la empresa por carreteras comarcales, a menudo con prisa porque las visitas están muy ajustadas. La mayoría vive en otros pueblos y viene en su coche.</p>' +
    '<div class="tw"><table class="escala"><thead><tr><th>Dato</th><th>Año anterior</th><th>Este año</th></tr></thead><tbody>' +
    '<tr><td>Accidentes con baja (en misión e in itinere)</td><td>4</td><td>2</td></tr>' +
    '<tr><td>Jornadas perdidas</td><td>96</td><td>31</td></tr>' +
    '<tr><td>Accidentes con y sin baja de la flota</td><td>9</td><td>6</td></tr>' +
    '<tr><td>Km recorridos por la flota</td><td>410.000</td><td>420.000</td></tr>' +
    '<tr><td>Salidas de vía y alcances en carretera comarcal</td><td>6</td><td>2</td></tr>' +
    '<tr><td>% de auxiliares con formación en conducción segura</td><td>20 %</td><td>85 %</td></tr>' +
    '<tr><td>% de revisiones mensuales de los coches registradas</td><td>50 %</td><td>70 % (objetivo 95 %)</td></tr>' +
    '<tr><td>Accidentes in itinere</td><td>1</td><td>1</td></tr>' +
    '<tr><td>Llamadas a auxiliares mientras conducen</td><td colspan="2">No se registran</td></tr></tbody></table></div>' +
    '<p>Medidas aplicadas este año: formación en conducción segura y en invierno; rutas replanificadas con 10 minutos de margen entre visitas; revisión mensual de los coches; protocolo de actuación ante un accidente. No hay plan de movilidad.</p>';

  window.CDATOS = {
    id: 'rrsv-informe-gestion-vial',
    modulo: { k: 'rrsv', nombre: 'Seguridad Vial', largo: 'Riesgos relacionados con la seguridad vial', color: '#875800', dark: '#6A4500', t: '#FDF3D3', t2: '#F9E5A6' },
    ud: { n: 9, t: 'Gestión de la seguridad vial en la empresa', tab: 'practica' },
    titulo: 'Cuaderno práctico: el informe de gestión global de la seguridad vial',
    tipo: 'Cuaderno práctico',
    icono: 'chart',
    lema: 'Con los datos de un servicio de ayuda a domicilio, calcula los índices, evalúa las medidas con un semáforo y redacta el informe que presentarás a la dirección y a la representación de la plantilla.',
    ra: { n: 6, x: 'Planifica la gestión de la seguridad vial de la empresa diseñando medidas preventivas y protocolos de actuación y evaluando su efectividad.' },
    ce: [
      { l: 'c', x: 'Se han realizado evaluaciones de la efectividad de las medidas preventivas diseñadas.' },
      { l: 'f', x: 'Se han realizado tratamientos estadísticos de datos de incidentes y accidentes de tráfico.' },
      { l: 'g', x: 'Se ha elaborado un informe sobre la gestión global de la seguridad vial laboral en una empresa.' }
    ],
    entrega: {
      t: 'Tu informe de gestión en PDF',
      x: 'Completa el cuaderno, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom.'
    },
    privacidad: 'El caso es ficticio. Si usas datos de una empresa real, no escribas nombres de trabajadores.',

    pasos: [
      /* ---------------- PASO 1 ---------------- */
      {
        id: 'caso', t: 'La empresa y sus datos', d: 'Ayuda a Domicilio Sierra Mágina.', ce: ['g'], tiempo: '15 min',
        bloques: [
          { t: 'nota', tipo: 'info', b: 'El caso.', x: CASO },
          { t: 'act', id: 'emp', h: 'Apartado 1 del informe: datos de la empresa', ce: ['g'], modo: 'Individual · 10 min',
            campos: [
              { k: 'emp_txt', t: 'area', l: 'Resume en pocas líneas la actividad, la plantilla, la flota, los kilómetros y cómo se desplaza la plantilla (en misión e in itinere).', rows: 4, min: 50 }
            ] }
        ]
      },
      /* ---------------- PASO 2 ---------------- */
      {
        id: 'estadistica', t: 'Tratamiento estadístico', d: 'Índices de los dos años.', ce: ['f'], tiempo: '30 min',
        bloques: [
          { t: 'act', id: 'idx', h: 'Datos para los índices', ce: ['f'], modo: 'Individual · 15 min',
            campos: [
              { k: 'a_trab', t: 'texto', l: 'Año anterior · plantilla', ph: '34' },
              { k: 'a_horas', t: 'texto', l: 'Año anterior · horas anuales por persona', ph: '1.720' },
              { k: 'a_acb', t: 'texto', l: 'Año anterior · accidentes con baja', ph: '4' },
              { k: 'a_jp', t: 'texto', l: 'Año anterior · jornadas perdidas', ph: '96' },
              { k: 'a_ac', t: 'texto', l: 'Año anterior · accidentes de la flota (con y sin baja)', ph: '9' },
              { k: 'a_km', t: 'texto', l: 'Año anterior · km de la flota', ph: '410.000' },
              { k: 'b_trab', t: 'texto', l: 'Este año · plantilla', ph: '34' },
              { k: 'b_horas', t: 'texto', l: 'Este año · horas anuales por persona', ph: '1.720' },
              { k: 'b_acb', t: 'texto', l: 'Este año · accidentes con baja', ph: '2' },
              { k: 'b_jp', t: 'texto', l: 'Este año · jornadas perdidas', ph: '31' },
              { k: 'b_ac', t: 'texto', l: 'Este año · accidentes de la flota (con y sin baja)', ph: '6' },
              { k: 'b_km', t: 'texto', l: 'Este año · km de la flota', ph: '420.000' }
            ] },
          { t: 'vista', v: 'indices', doc: true },
          { t: 'act', id: 'idx_c', h: 'Interpreta los índices', ce: ['f'], modo: 'Individual · 10 min',
            campos: [
              { k: 'idx_txt', t: 'area', l: '¿Ha mejorado la siniestralidad vial? ¿Por qué hay que tener cuidado al sacar conclusiones con 34 personas?', rows: 4, min: 50 }
            ] }
        ]
      },
      /* ---------------- PASO 3 ---------------- */
      {
        id: 'efectividad', t: '¿Han funcionado las medidas?', d: 'Cuadro de indicadores con semáforo.', ce: ['c'], tiempo: '30 min',
        bloques: [
          { t: 'nota', tipo: 'info', b: 'Cómo funciona el semáforo.', x: 'Verde: el indicador mejora al menos un 30 % o alcanza su objetivo. Amarillo: mejora, pero menos o sin llegar al objetivo. Rojo: no mejora o no hay datos. Recuerda: % de mejora = (antes − después) / antes × 100 cuando lo bueno es que baje.' },
          { t: 'act', id: 'ind_a', h: 'Indicadores reactivos y proactivos', ce: ['c'], modo: 'En pareja · 20 min',
            campos: [
              { k: 'ind', t: 'filas', l: 'Cuadro de indicadores (al menos cinco, con los dos tipos)', item: 'Indicador', min: 5, max: 10,
                cols: [
                  { k: 'ind', l: 'Indicador', ph: 'Ej.: salidas de vía y alcances' },
                  { k: 'tipo', l: 'Tipo', t: 'sel', ops: ['Reactivo', 'Proactivo'] },
                  { k: 'sentido', l: 'Sentido', t: 'sel', ops: ['Mejor si baja', 'Mejor si sube'] },
                  { k: 'antes', l: 'Antes', ph: 'Ej.: 6' },
                  { k: 'despues', l: 'Después', ph: 'Ej.: 2' },
                  { k: 'obj', l: 'Objetivo (opcional)', ph: 'Ej.: 95', opc: true }
                ] }
            ] },
          { t: 'vista', v: 'semaforo', doc: true }
        ]
      },
      /* ---------------- PASO 4 ---------------- */
      {
        id: 'informe', t: 'Redacta el informe', d: 'Seis apartados, breve, claro y con datos.', ce: ['g'], tiempo: '1 sesión',
        bloques: [
          { t: 'p', x: 'El informe se presenta a la dirección y a la representación de los trabajadores. Los datos de la empresa ya los tienes en el paso 1 y los resultados, en los pasos 2 y 3: aquí completas el resto y lo conviertes en un documento útil para decidir.' },
          { t: 'act', id: 'inf', h: 'Informe de gestión de la seguridad vial', ce: ['g'], modo: 'Individual · 1 sesión',
            campos: [
              { k: 'inf_eval', t: 'area', l: '2. Evaluación de riesgos: principales riesgos en misión e in itinere y su valoración (prisa entre visitas, carreteras comarcales, invierno, móvil, fatiga).', rows: 5, min: 60 },
              { k: 'inf_med', t: 'area', l: '3. Medidas aplicadas: qué se hizo, quién y cuándo.', rows: 4, min: 50 },
              { k: 'inf_res', t: 'area', l: '4. Resultados: resume los índices y el semáforo (puedes remitir a los anexos).', rows: 4, min: 50 },
              { k: 'inf_prot', t: 'area', l: '5. Protocolos: cómo se actúa ante un accidente y qué incidencias ha habido al aplicarlo.', rows: 3, min: 40 },
              { k: 'inf_concl', t: 'area', l: '6a. Conclusiones numeradas: qué funciona y qué no.', rows: 4, min: 50 },
              { k: 'prop', t: 'filas', l: '6b. Propuestas para el próximo año', item: 'Propuesta', min: 3, max: 6,
                cols: [
                  { k: 'p', l: 'Propuesta', ph: 'Ej.: plan de movilidad (coche compartido entre pueblos)' },
                  { k: 'r', l: 'Responsable', ph: 'Ej.: coordinación del servicio' },
                  { k: 'pl', l: 'Plazo', ph: 'Ej.: 6 meses' },
                  { k: 'i', l: 'Indicador', ph: 'Ej.: accidentes in itinere' }
                ] }
            ] },
          { t: 'act', id: 'inf_rev', h: 'Revisa tu informe', ce: ['g'], modo: 'Individual · 5 min',
            campos: [
              { k: 'inf_chk', t: 'escala', l: 'Antes de entregar, comprueba', niv: ['No', 'En parte', 'Sí'], items: [
                'Tiene los seis apartados y es breve.',
                'Cada afirmación se apoya en un dato o indicador.',
                'Incluye riesgos en misión y también in itinere.',
                'Las propuestas tienen responsable, plazo e indicador.',
                'Propone medir lo que no se mide (por ejemplo, las llamadas).'
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 5 ---------------- */
      {
        id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Cinco preguntas y tu autoevaluación.', ce: ['c', 'f', 'g'], tiempo: '15 min',
        bloques: [
          { t: 'act', id: 'test', h: 'Cinco preguntas', ce: ['c', 'f', 'g'], modo: 'Individual · 10 min',
            campos: [
              { k: 'test', t: 'test', items: [
                { q: 'El índice de frecuencia relaciona…', ops: ['Accidentes con baja y horas trabajadas', 'Multas y conductores', 'Km y litros', 'Jornadas y trabajadores'], ok: 0, fb: 'Por millón de horas.' },
                { q: 'El % de plantilla formada es un indicador…', ops: ['Reactivo', 'Proactivo', 'Económico', 'Inútil'], ok: 1, fb: 'Mide actividad preventiva.' },
                { q: 'Un indicador del que no hay datos en el semáforo va…', ops: ['En verde', 'En rojo: hay que crear el registro', 'Se omite', 'En amarillo'], ok: 1, fb: 'Lo que no se mide no se puede evaluar.' },
                { q: 'El informe de gestión se presenta a…', ops: ['Solo a la aseguradora', 'La dirección y la representación de los trabajadores', 'La DGT', 'Nadie'], ok: 1, fb: 'Para decidir y participar.' },
                { q: 'Para el riesgo in itinere, una propuesta típica es…', ops: ['Un plan de movilidad', 'Más horas extra', 'Quitar la formación', 'Nada'], ok: 0, fb: 'Coche compartido, transporte público, horarios.' }
              ] }
            ] },
          { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['c', 'f', 'g'], modo: 'Individual · 5 min',
            campos: [
              { k: 'rub', t: 'rub', l: 'Rúbrica del cuaderno', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
                { c: 'Tratamiento estadístico (f)', d: ['Calculo algún índice', 'Calculo todos', 'Los comparo entre años', 'Además, los interpreto con prudencia'] },
                { c: 'Efectividad de las medidas (c)', d: ['Listo indicadores', 'Uso los dos tipos', 'Valoro cada uno con el semáforo', 'Además, propongo medir lo que falta'] },
                { c: 'Informe de gestión (g)', d: ['Incompleto', 'Con los seis apartados', 'Basado en datos', 'Además, con propuestas con responsable, plazo e indicador'] }
              ] }
            ] }
        ]
      }
    ],

    vistas: vistas,
    fuentes: [
      { u: 'https://www.insst.es/', x: 'Instituto Nacional de Seguridad y Salud en el Trabajo (INSST)', d: 'seguridad vial laboral y planes de movilidad' },
      { u: 'https://www.dgt.es/', x: 'Dirección General de Tráfico', d: 'seguridad vial y planes de movilidad' }
    ],
    docente: '<p>Cuaderno práctico de Seguridad Vial (UD 9) para el criterio g del RA 6, que también trabaja c y f. Usa las fórmulas y la estructura de informe de los apuntes de la unidad con un caso nuevo.</p><p><b>Solución orientativa:</b> horas trabajadas 58.480 los dos años; índice de incidencia 11.765 → 5.882 (−50 %); frecuencia 68,4 → 34,2; gravedad 1,64 → 0,53; accidentes por millón de km 22 → 14,3. Semáforo: salidas de vía y alcances, verde (−67 %); formación, verde; revisiones, amarillo (no llega al 95 %); in itinere, rojo (no mejora: falta plan de movilidad); llamadas, rojo (sin datos).</p>'
  };
})();
