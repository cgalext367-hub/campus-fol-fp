/* Cuaderno práctico · Riesgos relacionados con la seguridad vial (1.º PRP) · UD 4 «El tacógrafo»
   RA 2, criterios g, h, i y j (sobre todo h: transferir y analizar datos de tacógrafos digitales).
   Complementa los apuntes «Tema 4 · El tacógrafo» y «Tacógrafos, datos y sanciones», con los que coinciden las reglas usadas
   (Reglamento (CE) 561/2006: conducción, pausas y descansos; plazos de descarga de 28 días para la tarjeta y 90 días para la unidad del vehículo).
   Incluye dos herramientas que se recalculan y salen en el PDF: el analizador de una semana de actividad y el control de plazos de descarga.
   La descarga real necesita el equipo de descarga y el programa de análisis: aquí se simula con un registro ficticio.
   Textos, casos y actividades originales. Personas y empresas ficticias.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
(function () {
  function hm(v) {
    var s = String(v == null ? '' : v).trim().replace(/\s/g, '').replace('h', ':').replace(/:$/, ':00');
    if (!s) return null;
    var m = s.match(/^(\d{1,2}):(\d{1,2})$/); if (m) return +m[1] * 60 + +m[2];
    var n = parseFloat(s.replace(',', '.')); return isFinite(n) ? Math.round(n * 60) : null;
  }
  function f(min) { return Math.floor(min / 60) + ' h ' + ('0' + (min % 60)).slice(-2) + ' min'; }
  function fecha(v) { var m = String(v || '').trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); if (!m) return null; var d = new Date(Date.UTC(+m[3], +m[2] - 1, +m[1])); return d.getUTCDate() === +m[1] ? d : null; }
  function ff(d) { return ('0' + d.getUTCDate()).slice(-2) + '/' + ('0' + (d.getUTCMonth() + 1)).slice(-2) + '/' + d.getUTCFullYear(); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var vistas = {
    semana: function (R) {
      var dias = (R.dias || []).filter(function (r) { return r && String(r.dia || '').trim() && hm(r.cond) != null; });
      if (dias.length < 2) return '<div class="note t"><b>Analizador de la semana.</b> <span>Copia del registro al menos dos días (conducción, conducción continua más larga y descanso diario) y verás las infracciones.</span></div>';
      var amp = 0, red = 0, tot = 0, inf = [], filas = [];
      dias.forEach(function (r) {
        var c = hm(r.cond), cc = hm(r.cont), de = hm(r.desc), est = [];
        tot += c;
        if (c > 600) { est.push('Conducción diaria de más de 10 h'); inf.push(r.dia + ': más de 10 h de conducción.'); }
        else if (c > 540) { amp++; if (amp > 2) { est.push('Tercera ampliación a 10 h en la semana'); inf.push(r.dia + ': más de 9 h por tercera vez en la semana (solo se permiten dos).'); } else est.push('Ampliación a 10 h (' + amp + ' de 2)'); }
        if (cc != null && cc > 270) { est.push('Pausa insuficiente'); inf.push(r.dia + ': ' + f(cc) + ' seguidas sin la pausa de 45 min (o 15 + 30).'); }
        if (de != null) {
          if (de < 540) { est.push('Descanso diario insuficiente'); inf.push(r.dia + ': descanso de ' + f(de) + ', menos de 9 h.'); }
          else if (de < 660) { red++; if (red > 3) { est.push('Cuarto descanso reducido'); inf.push(r.dia + ': cuarto descanso reducido entre dos descansos semanales (máximo tres).'); } else est.push('Descanso reducido (' + red + ' de 3)'); }
        }
        filas.push('<tr><td>' + esc(r.dia) + '</td><td>' + f(c) + '</td><td>' + (cc != null ? f(cc) : '—') + '</td><td>' + (de != null ? f(de) : '—') + '</td><td>' + (est.length ? est.join('; ') : 'Correcto') + '</td></tr>');
      });
      if (tot > 3360) inf.push('Semana: ' + f(tot) + ' de conducción, más de 56 h.');
      var ant = hm(R.ant);
      if (ant != null && tot + ant > 5400) inf.push('Dos semanas seguidas: ' + f(tot + ant) + ', más de 90 h.');
      var h = '<div class="tw"><table class="escala"><thead><tr><th>Día</th><th>Conducción</th><th>Continua máx.</th><th>Descanso diario</th><th>Resultado</th></tr></thead><tbody>' + filas.join('') +
        '<tr><th scope="row" style="text-align:left">Semana</th><td><b>' + f(tot) + '</b></td><td colspan="3">' + (ant != null ? 'Con la semana anterior: ' + f(tot + ant) : 'Escribe la conducción de la semana anterior para comprobar el límite de dos semanas') + '</td></tr></tbody></table></div>';
      h += inf.length ? '<div class="note warn"><b>' + inf.length + ' posible' + (inf.length > 1 ? 's infracciones' : ' infracción') + '.</b> <span>' + inf.map(esc).join(' ') + '</span></div>' : '<div class="note ok"><b>Sin infracciones en los datos introducidos.</b> <span>Revisa también que la actividad esté bien registrada (otros trabajos, disponibilidad).</span></div>';
      return h;
    },
    descargas: function (R) {
      var t = fecha(R.f_tarj), u = fecha(R.f_vu), hoy = fecha(R.f_hoy);
      if (!t && !u) return '<div class="note t"><b>Control de descargas.</b> <span>Escribe las fechas de la última descarga (dd/mm/aaaa) y la fecha de hoy.</span></div>';
      function linea(nom, d, dias) {
        if (!d) return '';
        var lim = new Date(d.getTime() + dias * 86400000), txt = '<b>' + nom + ':</b> próxima descarga como máximo el ' + ff(lim);
        if (hoy) { var q = Math.round((lim - hoy) / 86400000); txt += q < 0 ? ' — <b>plazo vencido hace ' + (-q) + ' días</b>.' : ' — quedan ' + q + ' días.'; }
        return '<li>' + txt + '</li>';
      }
      return '<div class="note info"><b>Plazos de descarga (contados en días naturales, por prudencia).</b> <span><ul>' + linea('Tarjeta de conductor (28 días)', t, 28) + linea('Unidad del vehículo (90 días)', u, 90) + '</ul></span></div>';
    }
  };

  var REG = '<div class="tw"><table class="escala"><thead><tr><th>Día</th><th>Conducción total</th><th>Conducción continua más larga</th><th>Descanso diario siguiente</th><th>Otros trabajos</th></tr></thead><tbody>' +
    '<tr><td>Lunes</td><td>8 h 50 min</td><td>4 h 10 min</td><td>11 h 30 min</td><td>1 h 15 min (carga)</td></tr>' +
    '<tr><td>Martes</td><td>9 h 45 min</td><td>4 h 20 min</td><td>9 h 30 min</td><td>0 h 40 min</td></tr>' +
    '<tr><td>Miércoles</td><td>10 h 00 min</td><td>4 h 55 min</td><td>11 h 00 min</td><td>0 h 30 min</td></tr>' +
    '<tr><td>Jueves</td><td>9 h 55 min</td><td>4 h 25 min</td><td>8 h 45 min</td><td>1 h 00 min</td></tr>' +
    '<tr><td>Viernes</td><td>8 h 30 min</td><td>4 h 00 min</td><td>9 h 15 min</td><td>0 h 45 min</td></tr>' +
    '<tr><td>Sábado</td><td>6 h 00 min</td><td>3 h 30 min</td><td>Inicia descanso semanal</td><td>0 h 20 min</td></tr></tbody></table></div>' +
    '<p>Semana anterior: 40 h 00 min de conducción. Última descarga de la tarjeta: 02/11/2026. Última descarga de la unidad del vehículo: 20/08/2026. Fecha del análisis: 10/12/2026.</p>';

  window.CDATOS = {
    id: 'rrsv-tacografo-datos',
    modulo: { k: 'rrsv', nombre: 'Seguridad Vial', largo: 'Riesgos relacionados con la seguridad vial', color: '#875800', dark: '#6A4500', t: '#FDF3D3', t2: '#F9E5A6' },
    ud: { n: 4, t: 'El tacógrafo', tab: 'practica' },
    titulo: 'Cuaderno práctico: descarga y análisis de datos del tacógrafo',
    tipo: 'Cuaderno práctico',
    icono: 'clock',
    lema: 'Como técnica o técnico de prevención, recibes el fichero descargado de la tarjeta de un conductor: analízalo, detecta las infracciones, controla los plazos de descarga y propone medidas.',
    ra: { n: 2, x: 'Caracteriza los factores relacionados con el vehículo como equipo de trabajo, analizando las variables fundamentales y determinando su importancia dentro de la prevención de riesgos laborales de tráfico.' },
    ce: [
      { l: 'g', x: 'Se han identificado los elementos y las funciones del tacógrafo analógico y digital.' },
      { l: 'h', x: 'Se han transferido datos desde las tarjetas del conductor y de la empresa de las distintas variables recogidas por tacógrafos digitales y se han analizado.' },
      { l: 'i', x: 'Se ha valorado la información registrada en los discos de tacógrafo analógico.' },
      { l: 'j', x: 'Se han determinado los hechos sancionables relativos a la información proporcionada por el tacógrafo.' }
    ],
    entrega: {
      t: 'Tu informe de análisis en PDF',
      x: 'Completa el cuaderno, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom.'
    },
    privacidad: 'Los datos del caso son ficticios. Si analizas datos reales de una empresa, no escribas nombres ni números de tarjeta.',

    pasos: [
      /* ---------------- PASO 1 ---------------- */
      {
        id: 'transferir', t: 'Cómo se transfieren los datos', d: 'De la tarjeta y del vehículo al ordenador de la empresa.', ce: ['g', 'h'], tiempo: '30 min',
        bloques: [
          { t: 'flujo', rutas: [
            { b: 'Descarga de la tarjeta de conductor', pasos: ['Introducir la tarjeta en un lector o en el tacógrafo', 'Descargar con el equipo de descarga', 'Guardar el fichero firmado digitalmente', 'Analizar con el programa de análisis', 'Archivar y conservar'] },
            { b: 'Descarga de la unidad del vehículo', pasos: ['Introducir la tarjeta de empresa en el tacógrafo', 'Conectar el equipo de descarga', 'Descargar actividades, eventos y fallos', 'Analizar y archivar'] }
          ] },
          { t: 'nota', tipo: 'info', b: 'Plazos.', x: 'Los datos de la tarjeta de conductor se descargan como máximo cada 28 días y los de la unidad del vehículo cada 90 días (el reglamento cuenta los días con actividad; si hay riesgo de perder datos, se descarga antes). La empresa conserva los ficheros al menos un año. La tarjeta de empresa es la que permite descargar el vehículo y bloquear sus datos frente a otras empresas.' },
          { t: 'act', id: 'tr', h: 'Ordena y relaciona', ce: ['g', 'h'], modo: 'Individual · 10 min',
            campos: [
              { k: 'clas_tr', t: 'clas', cats: ['Tarjeta de conductor', 'Tarjeta de empresa', 'Unidad del vehículo', 'Tacógrafo analógico'], items: [
                { x: 'Guarda las actividades de la persona aunque cambie de camión.', ok: 0, fb: 'Es personal.' },
                { x: 'Permite descargar los datos del vehículo y bloquearlos.', ok: 1, fb: 'La usa la empresa.' },
                { x: 'Registra velocidad, eventos y fallos del vehículo durante meses.', ok: 2, fb: 'Memoria del aparato.' },
                { x: 'Registra en un disco de papel de 24 horas.', ok: 3, fb: 'Con estiletes.' },
                { x: 'Se descarga como máximo cada 90 días.', ok: 2, fb: 'Unidad del vehículo.' },
                { x: 'Se descarga como máximo cada 28 días.', ok: 0, fb: 'Tarjeta de conductor.' }
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 2 ---------------- */
      {
        id: 'analizar', t: 'Analiza el fichero descargado', d: 'Una semana de Rafael, conductor de Olivar del Sur.', ce: ['h', 'j'], tiempo: '1 sesión',
        bloques: [
          { t: 'tabla', cab: ['Regla', 'Límite'], filas: [
            ['Conducción diaria', 'Máximo 9 h; hasta 10 h dos veces por semana.'],
            ['Pausa', 'Tras 4 h 30 min de conducción, al menos 45 min (o 15 min y luego 30 min).'],
            ['Descanso diario', '11 h; reducido a 9 h como máximo tres veces entre dos descansos semanales.'],
            ['Conducción semanal', 'Máximo 56 h, y 90 h en dos semanas seguidas.'],
            ['Descanso semanal', 'Normal de 45 h; reducido de al menos 24 h, con compensación.']
          ] },
          { t: 'act', id: 'fich', h: 'El fichero de la tarjeta', ce: ['h', 'j'], modo: 'Individual o en pareja · 40 min',
            x: '<p>El programa de análisis ha generado este resumen semanal a partir del fichero descargado de la tarjeta de Rafael (camión de 18 t, reparto de aceite en Andalucía):</p>' + REG + '<p>Copia los datos en la tabla y el analizador comprobará las reglas.</p>',
            campos: [
              { k: 'dias', t: 'filas', l: 'Registro semanal', item: 'Día', min: 6, max: 7,
                cols: [
                  { k: 'dia', l: 'Día', ph: 'Ej.: Lunes' },
                  { k: 'cond', l: 'Conducción total (h:mm)', ph: 'Ej.: 8:50' },
                  { k: 'cont', l: 'Conducción continua más larga (h:mm)', ph: 'Ej.: 4:10' },
                  { k: 'desc', l: 'Descanso diario siguiente (h:mm)', ph: 'Ej.: 11:30 (vacío si empieza el semanal)', opc: true }
                ] },
              { k: 'ant', t: 'texto', l: 'Conducción de la semana anterior (h:mm)', ph: 'Ej.: 40:00' }
            ] },
          { t: 'vista', v: 'semana', doc: true },
          { t: 'act', id: 'fich_c', h: 'Tu valoración', ce: ['h', 'j'], modo: 'Individual · 15 min',
            campos: [
              { k: 'fich_conc', t: 'area', l: '¿Qué infracciones hay y qué riesgo para la seguridad supone cada una (fatiga, sueño)? ¿Qué parte de la responsabilidad es de la empresa por cómo organiza las rutas?', rows: 5, min: 70 }
            ] }
        ]
      },
      /* ---------------- PASO 3 ---------------- */
      {
        id: 'plazos', t: 'Control de los plazos de descarga', d: '¿Está la empresa al día?', ce: ['h', 'j'], tiempo: '15 min',
        bloques: [
          { t: 'act', id: 'pl', h: 'Comprueba las fechas', ce: ['h', 'j'], modo: 'Individual · 10 min',
            x: '<p>Usa las fechas del final del registro de Rafael.</p>',
            campos: [
              { k: 'f_tarj', t: 'texto', l: 'Última descarga de la tarjeta (dd/mm/aaaa)', ph: '02/11/2026' },
              { k: 'f_vu', t: 'texto', l: 'Última descarga de la unidad del vehículo (dd/mm/aaaa)', ph: '20/08/2026' },
              { k: 'f_hoy', t: 'texto', l: 'Fecha del análisis (dd/mm/aaaa)', ph: '10/12/2026' }
            ] },
          { t: 'vista', v: 'descargas', doc: true }
        ]
      },
      /* ---------------- PASO 4 ---------------- */
      {
        id: 'analogico', t: 'El disco del tacógrafo analógico', d: 'Leer los tres trazos.', ce: ['g', 'i'], tiempo: '20 min',
        bloques: [
          { t: 'p', x: 'Algunos vehículos antiguos aún llevan tacógrafo analógico. Su disco de papel registra 24 horas con tres trazos: <b>velocidad</b> (la curva exterior), <b>distancia</b> (un zigzag que cambia de sentido cada 5 km en los discos habituales) y <b>actividad</b> (trazo grueso al conducir, más fino para otros trabajos, disponibilidad o descanso). En el centro, la persona escribe a mano su nombre, el lugar y la fecha de inicio y fin, y los kilómetros del vehículo.' },
          { t: 'act', id: 'disco', h: 'Interpreta un disco', ce: ['i'], modo: 'Individual · 15 min',
            campos: [
              { k: 'test_disco', t: 'test', items: [
                { q: 'En el trazo de distancia cuentas 24 trazos completos de subida o bajada. ¿Cuántos km recorrió?', ops: ['24 km', '120 km', '240 km', '48 km'], ok: 1, fb: '24 × 5 km.' },
                { q: 'El trazo de velocidad llega varias veces a 100 km/h en un camión limitado a 90 km/h.', ops: ['No tiene importancia', 'Indica excesos de velocidad que hay que analizar', 'Es un error del disco', 'Es obligatorio'], ok: 1, fb: 'Puede ser infracción y un riesgo.' },
                { q: 'El disco está en blanco entre las 14:00 y las 15:30, pero el vehículo se movió.', ops: ['Pausa correcta', 'Posible manipulación o disco mal colocado', 'Descanso', 'Nada'], ok: 1, fb: 'Hecho grave.' },
                { q: 'Falta el nombre y la fecha en el centro del disco.', ops: ['Da igual', 'Es una irregularidad: hay que cumplimentarlo', 'Lo hace el taller', 'Solo en el extranjero'], ok: 1, fb: 'Datos obligatorios.' }
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 5 ---------------- */
      {
        id: 'sanciones', t: 'Hechos sancionables y medidas', d: 'De la infracción a la prevención.', ce: ['j'], tiempo: '30 min',
        bloques: [
          { t: 'act', id: 'sanc', h: '¿Es sancionable?', ce: ['j'], modo: 'En pareja · 15 min',
            campos: [
              { k: 'clas_s', t: 'clas', cats: ['Hecho sancionable', 'No es infracción'], items: [
                { x: 'Conducir con la tarjeta de otra persona.', ok: 0, fb: 'Falsea los registros.' },
                { x: 'Usar un imán para alterar el registro.', ok: 0, fb: 'Manipulación: de lo más grave.' },
                { x: 'No descargar la tarjeta en 28 días.', ok: 0, fb: 'Incumple la obligación de descarga.' },
                { x: 'Conducir 9 h 45 min dos días de la semana.', ok: 1, fb: 'Se permite dos veces.' },
                { x: 'Partir la pausa en 15 min y luego 30 min.', ok: 1, fb: 'Pausa fraccionada válida.' },
                { x: 'No llevar a bordo los registros exigibles en un control.', ok: 0, fb: 'Deben poder mostrarse.' }
              ] },
              { k: 'medidas', t: 'filas', l: 'Medidas preventivas para la empresa de Rafael', item: 'Medida', min: 3, max: 6,
                cols: [
                  { k: 'medida', l: 'Medida', ph: 'Ej.: planificar rutas con margen para pausas' },
                  { k: 'resp', l: 'Responsable', ph: 'Ej.: jefa de tráfico' },
                  { k: 'ind', l: 'Indicador', ph: 'Ej.: infracciones por conductor y mes' }
                ] }
            ] }
        ]
      },
      /* ---------------- PASO 6 ---------------- */
      {
        id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Seis preguntas y tu autoevaluación.', ce: ['g', 'h', 'i', 'j'], tiempo: '15 min',
        bloques: [
          { t: 'act', id: 'test', h: 'Seis preguntas', ce: ['g', 'h', 'i', 'j'], modo: 'Individual · 10 min',
            campos: [
              { k: 'test', t: 'test', items: [
                { q: 'Para descargar los datos de la unidad del vehículo se necesita…', ops: ['La tarjeta de conductor', 'La tarjeta de empresa', 'El disco', 'Nada'], ok: 1, fb: 'Y un equipo de descarga.' },
                { q: 'La tarjeta de conductor se descarga como máximo cada…', ops: ['7 días', '28 días', '90 días', '1 año'], ok: 1, fb: 'La unidad del vehículo, cada 90.' },
                { q: 'Tras 4 h 30 min de conducción hace falta…', ops: ['Un descanso de 11 h', 'Una pausa de 45 min (o 15 + 30)', 'Nada', 'Una pausa de 10 min'], ok: 1, fb: 'Pausa obligatoria.' },
                { q: 'La conducción diaria puede llegar a 10 h…', ops: ['Siempre', 'Dos veces por semana', 'Nunca', 'Tres veces por semana'], ok: 1, fb: 'Si no, máximo 9 h.' },
                { q: 'En dos semanas seguidas no se pueden superar…', ops: ['56 h', '90 h', '112 h', '45 h'], ok: 1, fb: 'Y 56 h en una sola.' },
                { q: 'En un disco analógico, el zigzag registra…', ops: ['La velocidad', 'La distancia', 'El nombre', 'La temperatura'], ok: 1, fb: '5 km por trazo.' }
              ] }
            ] },
          { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['g', 'h', 'i', 'j'], modo: 'Individual · 5 min',
            campos: [
              { k: 'rub', t: 'rub', l: 'Rúbrica del cuaderno', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
                { c: 'Elementos y transferencia (g, h)', d: ['Nombro las tarjetas', 'Explico cómo se descargan', 'Controlo los plazos', 'Además, explico qué hace la empresa con los datos'] },
                { c: 'Análisis de datos (h, i)', d: ['Leo el registro', 'Aplico las reglas', 'Detecto todas las infracciones', 'Además, interpreto discos analógicos'] },
                { c: 'Hechos sancionables y medidas (j)', d: ['Nombro alguno', 'Los distingo de lo permitido', 'Relaciono infracción y riesgo', 'Además, propongo medidas con indicador'] }
              ] }
            ] }
        ]
      }
    ],

    vistas: vistas,
    fuentes: [
      { u: 'https://eur-lex.europa.eu/legal-content/ES/ALL/?uri=CELEX:32006R0561', x: 'Reglamento (CE) 561/2006, tiempos de conducción y descanso (EUR-Lex)', d: 'conducción, pausas y descansos' },
      { u: 'https://www.transportes.gob.es/areas-de-actividad/transporte-terrestre/inspeccion-y-seguridad-en-el-transporte/tacografo-digital', x: 'Ministerio de Transportes: tacógrafo digital', d: 'tarjetas, ficheros de descarga y normativa' },
      { u: 'https://eur-lex.europa.eu/legal-content/ES/ALL/?uri=CELEX:32010R0581', x: 'Reglamento (UE) 581/2010, plazos máximos de transferencia de datos (EUR-Lex)', d: '28 días para la tarjeta y 90 días para la unidad del vehículo' }
    ],
    docente: '<p>Cuaderno práctico de Seguridad Vial (UD 4) centrado en el criterio h del RA 2, que también refuerza g, i y j. Complementa los apuntes de la unidad y usa sus mismas reglas.</p><p><b>Sobre el criterio h:</b> la transferencia real necesita un equipo de descarga, tarjetas y un programa de análisis. El cuaderno la simula con un registro ficticio que el alumnado analiza con una herramienta que aplica las reglas. Si el centro dispone de equipo o de una demostración de una empresa de transporte, el cuaderno sirve para registrar el análisis.</p><p>Solución del caso: el miércoles hay pausa insuficiente (4 h 55 min seguidas); el jueves es la tercera vez que se superan las 9 h y el descanso (8 h 45 min) es inferior a 9 h; la semana suma 53 h (correcto), pero con la anterior son 93 h, por encima de 90 h. La tarjeta debía descargarse antes del 30/11/2026 (vencido) y la unidad del vehículo antes del 18/11/2026 (vencido).</p>'
  };
})();
