/* Cuaderno práctico · Riesgos relacionados con la seguridad vial (1.º PRP) · UD 5 «La vía y las rutas seguras»
   RA 3, criterios c, e y f (sobre todo c: obtener información del Mapa de Tráfico del Ministerio de Transportes y Movilidad Sostenible).
   Complementa los apuntes «Tema 5 · La vía y las rutas seguras» (caso de Olivar del Sur) y sigue sus cinco pasos para el mapa de riesgo.
   El comparador de rutas usa una puntuación didáctica (tipo de vía, intensidad, pesados y puntos de riesgo por kilómetro) que se explica en el cuaderno.
   Los datos los obtiene el alumnado en el visor oficial: el cuaderno no trae cifras de tráfico.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
(function () {
  function num(v) { var s = String(v == null ? '' : v).replace(/[\s%]/g, ''); if (!s) return NaN; if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.'); else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); var n = parseFloat(s); return isFinite(n) ? n : NaN; }
  function fmt(n, d) { return n.toLocaleString('es-ES', { maximumFractionDigits: d == null ? 1 : d }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var VIA = { 'Autovía o autopista': 1, 'Carretera convencional con arcén': 2, 'Carretera convencional sin arcén': 3, 'Travesía o vía urbana': 3 };
  var PTS = { 'Bajo': 0, 'Medio': 1, 'Alto': 2 };

  var vistas = {
    rutas: function (R) {
      var t = (R.tramos || []).map(function (r) {
        if (!r) return null; var km = num(r.km), imd = num(r.imd), pes = num(r.pes);
        if (!r.ruta || isNaN(km) || !(r.via in VIA)) return null;
        var fi = isNaN(imd) ? 1 : imd < 5000 ? 0 : imd < 20000 ? 1 : 2, fp = isNaN(pes) ? 1 : pes < 10 ? 0 : pes < 25 ? 1 : 2, pt = PTS[r.pts] == null ? 1 : PTS[r.pts];
        return { ruta: r.ruta, tr: r.tramo || '', km: km, imd: imd, pes: pes, p: km * (VIA[r.via] + fi + fp + pt) };
      }).filter(Boolean);
      var rs = {};
      t.forEach(function (x) { var o = rs[x.ruta] = rs[x.ruta] || { km: 0, p: 0, imdk: 0, kmi: 0, pesk: 0, kmp: 0, n: 0 }; o.km += x.km; o.p += x.p; o.n++; if (!isNaN(x.imd)) { o.imdk += x.imd * x.km; o.kmi += x.km; } if (!isNaN(x.pes)) { o.pesk += x.pes * x.km; o.kmp += x.km; } });
      var ks = Object.keys(rs).sort();
      if (ks.length < 2) return '<div class="note t"><b>Comparador de rutas.</b> <span>Escribe los tramos de al menos dos rutas (A y B) con su tipo de vía y sus kilómetros; añade la IMD y el porcentaje de pesados del Mapa de Tráfico.</span></div>';
      var h = '<div class="tw"><table class="escala"><thead><tr><th>Ruta</th><th>Tramos</th><th>Km</th><th>IMD media</th><th>% pesados medio</th><th>Puntuación de riesgo</th><th>Riesgo por km</th></tr></thead><tbody>' +
        ks.map(function (k) { var o = rs[k]; return '<tr><th scope="row" style="text-align:left">' + esc(k) + '</th><td>' + o.n + '</td><td>' + fmt(o.km) + '</td><td>' + (o.kmi ? fmt(o.imdk / o.kmi, 0) : '—') + '</td><td>' + (o.kmp ? fmt(o.pesk / o.kmp) : '—') + '</td><td>' + fmt(o.p, 0) + '</td><td><b>' + fmt(o.p / o.km, 2) + '</b></td></tr>'; }).join('') + '</tbody></table></div>';
      var mejor = ks.slice().sort(function (a, b) { return rs[a].p - rs[b].p; })[0], mejorKm = ks.slice().sort(function (a, b) { return rs[a].p / rs[a].km - rs[b].p / rs[b].km; })[0];
      h += '<div class="note ok"><b>Menor riesgo total: ' + esc(mejor) + '.</b> <span>Es la que acumula menos puntuación en todo el recorrido. ' + (mejor !== mejorKm ? 'Ojo: por kilómetro, la menos peligrosa es ' + esc(mejorKm) + '; valora si compensa recorrer más kilómetros por vías más seguras.' : 'También es la de menor riesgo por kilómetro.') + '</span></div>';
      return h;
    }
  };

  window.CDATOS = {
    id: 'rrsv-mapa-trafico',
    modulo: { k: 'rrsv', nombre: 'Seguridad Vial', largo: 'Riesgos relacionados con la seguridad vial', color: '#875800', dark: '#6A4500', t: '#FDF3D3', t2: '#F9E5A6' },
    ud: { n: 5, t: 'La vía y las rutas seguras', tab: 'practica' },
    titulo: 'Cuaderno práctico: datos del Mapa de Tráfico y ruta más segura',
    tipo: 'Cuaderno práctico',
    icono: 'route',
    lema: 'Consulta el visor oficial del Mapa de Tráfico, saca la intensidad y los pesados de cada tramo, construye el mapa de riesgo de dos rutas y decide cuál es la más segura para Olivar del Sur.',
    ra: { n: 3, x: 'Reconoce las características fundamentales de la vía relacionadas con los riesgos laborales de tráfico y la elaboración de rutas seguras, determinando su importancia dentro de la prevención de riesgos laborales de tráfico.' },
    ce: [
      { l: 'c', x: 'Se ha obtenido información contenida en el Mapa de Tráfico del Ministerio de Transportes y Movilidad Sostenible.' },
      { l: 'e', x: 'Se han realizado mapas de riesgo para distintas rutas valorando todos los aspectos característicos de dichas rutas.' },
      { l: 'f', x: 'Se ha determinado la ruta más segura para los distintos mapas de riesgo realizados.' }
    ],
    entrega: {
      t: 'Tu estudio de rutas en PDF',
      x: 'Completa el cuaderno con los datos que obtengas del visor, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom.'
    },
    privacidad: 'No hace falta ningún dato personal.',

    pasos: [
      /* ---------------- PASO 1 ---------------- */
      {
        id: 'visor', t: 'El visor del Mapa de Tráfico', d: 'Qué datos ofrece y cómo se consultan.', ce: ['c'], tiempo: '30 min',
        bloques: [
          { t: 'p', x: 'El Ministerio de Transportes y Movilidad Sostenible publica el <b>Mapa de Tráfico</b> de la Red de Carreteras del Estado a partir de sus estaciones de aforo. Para cada tramo ofrece la <b>IMD</b> (intensidad media diaria: vehículos que pasan al día de media en el año), el <b>porcentaje de vehículos pesados</b> y el tipo de estación. Las ediciones recientes incluyen también datos de velocidades y de accidentes.' },
          { t: 'links', items: [ { u: 'https://mapatrafico.transportes.gob.es/', x: 'Visor oficial del Mapa de Tráfico (Ministerio de Transportes y Movilidad Sostenible)' } ] },
          { t: 'act', id: 'vis', h: 'Explora el visor', ce: ['c'], modo: 'En pareja · 20 min',
            campos: [
              { k: 'vis_ed', t: 'texto', l: 'Edición (año de los datos) que has consultado', ph: 'Ej.: 2022' },
              { k: 'vis_capas', t: 'area', l: '¿Qué capas o datos ofrece el visor? Anota al menos cuatro (por ejemplo, IMD, pesados, tipo de estación, velocidades, accidentes).', rows: 3, min: 40 },
              { k: 'vis_est', t: 'filas', l: 'Busca dos estaciones de aforo cercanas a Linares', item: 'Estación', min: 2, max: 4,
                cols: [
                  { k: 'carr', l: 'Carretera', ph: 'Ej.: A-4' },
                  { k: 'est', l: 'Estación o punto kilométrico', ph: 'Lo que indique el visor' },
                  { k: 'imd', l: 'IMD (vehículos/día)', ph: 'Dato del visor' },
                  { k: 'pes', l: '% pesados', ph: 'Dato del visor' }
                ] }
            ] }
        ]
      },
      /* ---------------- PASO 2 ---------------- */
      {
        id: 'mapa', t: 'El mapa de riesgo de dos rutas', d: 'Tramos, datos del visor y puntos de riesgo.', ce: ['c', 'e'], tiempo: '1 sesión',
        bloques: [
          { t: 'p', x: 'Olivar del Sur reparte cada semana desde Linares a <b>Úbeda</b>. Compara dos rutas: <b>A</b>, por autovía aunque tenga más kilómetros, y <b>B</b>, por carretera convencional y travesías, más corta. Sigue los cinco pasos de los apuntes: dividir en tramos, recoger datos del visor, marcar los puntos de riesgo, valorarlos y añadir los puntos de apoyo.' },
          { t: 'nota', tipo: 'info', b: 'Cómo puntúa el comparador.', x: 'Cada tramo suma puntos por <b>tipo de vía</b> (autovía 1, convencional con arcén 2, sin arcén o travesía 3), por <b>IMD</b> (menos de 5.000: 0; de 5.000 a 20.000: 1; más: 2), por <b>pesados</b> (menos del 10 %: 0; del 10 al 25 %: 1; más: 2) y por <b>puntos de riesgo</b> que tú valoras (bajo 0, medio 1, alto 2). La suma se multiplica por los kilómetros del tramo. Es una puntuación didáctica: compárala con tu criterio.' },
          { t: 'act', id: 'tr', h: 'Tramos de las rutas', ce: ['c', 'e'], modo: 'En pareja · 40 min',
            campos: [
              { k: 'tramos', t: 'filas', l: 'Tramos (escribe A o B en la ruta)', item: 'Tramo', min: 4, max: 12,
                cols: [
                  { k: 'ruta', l: 'Ruta', t: 'sel', ops: ['A', 'B', 'C'] },
                  { k: 'tramo', l: 'Tramo', ph: 'Ej.: Linares-Baeza' },
                  { k: 'via', l: 'Tipo de vía', t: 'sel', ops: ['Autovía o autopista', 'Carretera convencional con arcén', 'Carretera convencional sin arcén', 'Travesía o vía urbana'] },
                  { k: 'km', l: 'Km', ph: 'Ej.: 18' },
                  { k: 'imd', l: 'IMD del visor', ph: 'Ej.: 12.000', opc: true },
                  { k: 'pes', l: '% pesados del visor', ph: 'Ej.: 15', opc: true },
                  { k: 'pts', l: 'Puntos de riesgo', t: 'sel', ops: ['Bajo', 'Medio', 'Alto'] }
                ] },
              { k: 'puntos', t: 'area', l: 'Describe los puntos de riesgo (travesías, cruces, curvas, niebla, obras) y los puntos de apoyo (áreas de descanso, gasolineras, talleres, hospitales) de cada ruta.', rows: 5, min: 60 }
            ] },
          { t: 'vista', v: 'rutas', doc: true }
        ]
      },
      /* ---------------- PASO 3 ---------------- */
      {
        id: 'decide', t: 'La ruta más segura', d: 'Decide y justifica.', ce: ['f'], tiempo: '20 min',
        bloques: [
          { t: 'act', id: 'dec', h: 'Tu decisión', ce: ['f'], modo: 'En pareja · 20 min',
            campos: [
              { k: 'dec_ruta', t: 'radio', l: 'Ruta recomendada', ops: ['A', 'B', 'Depende del horario o la estación'] },
              { k: 'dec_por', t: 'area', l: 'Justifica la decisión con los datos del visor y de tu mapa de riesgo. ¿Qué horario recomiendas? ¿Qué medidas añadirías (pausas, evitar horas punta, vehículo, formación)?', rows: 6, min: 80 },
              { k: 'dec_lim', t: 'area', l: '¿Qué limitaciones tienen los datos que has usado (año de la edición, estaciones que no cubren todo el tramo, carreteras que no son del Estado)?', rows: 3, min: 40 }
            ] }
        ]
      },
      /* ---------------- PASO 4 ---------------- */
      {
        id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Cinco preguntas y tu autoevaluación.', ce: ['c', 'e', 'f'], tiempo: '15 min',
        bloques: [
          { t: 'act', id: 'test', h: 'Cinco preguntas', ce: ['c', 'e', 'f'], modo: 'Individual · 10 min',
            campos: [
              { k: 'test', t: 'test', items: [
                { q: 'La IMD es…', ops: ['La velocidad media', 'La intensidad media diaria de vehículos en un tramo', 'El número de accidentes', 'La longitud del tramo'], ok: 1, fb: 'Vehículos al día de media en el año.' },
                { q: 'El Mapa de Tráfico del Ministerio cubre sobre todo…', ops: ['Las calles de las ciudades', 'La Red de Carreteras del Estado', 'Solo autopistas de peaje', 'Caminos rurales'], ok: 1, fb: 'Las demás redes tienen sus propios aforos.' },
                { q: 'Un porcentaje alto de pesados en un tramo…', ops: ['Reduce el riesgo', 'Aumenta el riesgo para una furgoneta o un turismo', 'No influye', 'Solo influye de noche'], ok: 1, fb: 'Adelantamientos y diferencias de velocidad.' },
                { q: 'Una ruta más corta por travesías…', ops: ['Es siempre la más segura', 'Puede ser más peligrosa que una más larga por autovía', 'Es obligatoria', 'No tiene riesgos'], ok: 1, fb: 'Hay que comparar el riesgo, no solo los km.' },
                { q: 'En el mapa de riesgo también se marcan…', ops: ['Solo los peajes', 'Los puntos de apoyo: áreas de descanso, talleres, hospitales', 'Los restaurantes favoritos', 'Nada más'], ok: 1, fb: 'Paso 5 de los apuntes.' }
              ] }
            ] },
          { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['c', 'e', 'f'], modo: 'Individual · 5 min',
            campos: [
              { k: 'rub', t: 'rub', l: 'Rúbrica del cuaderno', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
                { c: 'Información del Mapa de Tráfico (c)', d: ['Abro el visor', 'Localizo estaciones', 'Obtengo IMD y pesados de cada tramo', 'Además, indico la edición y las limitaciones'] },
                { c: 'Mapa de riesgo (e)', d: ['Divido en tramos', 'Añado datos', 'Valoro puntos de riesgo y de apoyo', 'Además, comparo varias rutas'] },
                { c: 'Ruta más segura (f)', d: ['Elijo una', 'La justifico', 'Con datos y medidas', 'Además, propongo horario y medidas complementarias'] }
              ] }
            ] }
        ]
      }
    ],

    vistas: vistas,
    fuentes: [
      { u: 'https://mapatrafico.transportes.gob.es/', x: 'Mapa de Tráfico del Ministerio de Transportes y Movilidad Sostenible (visor)', d: 'IMD, pesados, estaciones de aforo' },
      { u: 'https://www.dgt.es/', x: 'Dirección General de Tráfico', d: 'estado del tráfico e incidencias' }
    ],
    docente: '<p>Cuaderno práctico de Seguridad Vial (UD 5) centrado en el criterio c del RA 3, que también trabaja e y f. Usa el caso de Olivar del Sur de los apuntes de la unidad. El alumnado obtiene los datos en el visor oficial (requiere conexión a internet en el aula): el cuaderno no incluye cifras de tráfico para que no queden desfasadas. La puntuación del comparador de rutas es didáctica y se explica en el paso 2.</p>'
  };
})();
