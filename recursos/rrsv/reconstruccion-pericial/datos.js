/* Cuaderno práctico · Riesgos relacionados con la seguridad vial (1.º PRP) · UD 8 «Reconstrucción de accidentes e informe pericial»
   RA 5, criterios f, g, h e i (sobre todo h: realizar un informe pericial, e i: reconstrucción con programas informáticos).
   Complementa los apuntes «Tema 8 · Reconstrucción e informe pericial» y usa sus mismas fórmulas: v = √(vi² + 2·μ·g·d), distancia de reacción v·t,
   distancia de frenado v²/(2·μ·g), energía ½·m·v², g = 9,81 m/s², tiempo de reacción de referencia 0,75 s.
   Incluye un simulador sencillo (movimiento en línea recta con frenada uniforme) que comprueba hipótesis de velocidad, como hacen
   los programas profesionales de reconstrucción en 2D o 3D. Sale en el PDF.
   Caso, personas y empresas ficticios.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
(function () {
  var G = 9.81;
  function num(v) { var s = String(v == null ? '' : v).replace(/\s/g, ''); if (!s) return NaN; if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.'); else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); var n = parseFloat(s); return isFinite(n) ? n : NaN; }
  function fmt(n, d) { return n.toLocaleString('es-ES', { minimumFractionDigits: d == null ? 1 : d, maximumFractionDigits: d == null ? 1 : d }); }
  var FIRME = { 'Asfalto seco (0,75)': 0.75, 'Asfalto mojado (0,5)': 0.5, 'Asfalto seco muy adherente (0,85)': 0.85, 'Grava (0,55)': 0.55, 'Nieve (0,2)': 0.2, 'Hielo (0,1)': 0.1 };
  function mu(R) { var m = num(R.mu_otro); if (!isNaN(m) && m > 0 && m < 1.2) return m; return FIRME[R.firme] || NaN; }

  function simula(vk, D, t, m) {
    var v = vk / 3.6, dr = v * t, df = v * v / (2 * m * G);
    if (dr >= D) return { choca: true, vimp: vk, txt: 'Choca sin llegar a frenar: recorre ' + fmt(dr) + ' m mientras reacciona y el obstáculo está a ' + fmt(D) + ' m.', dr: dr, df: df };
    if (dr + df <= D) return { choca: false, txt: 'Se detiene ' + fmt(D - dr - df) + ' m antes del obstáculo (reacción ' + fmt(dr) + ' m + frenado ' + fmt(df) + ' m).', dr: dr, df: df };
    var vi = Math.sqrt(v * v - 2 * m * G * (D - dr));
    return { choca: true, vimp: vi * 3.6, txt: 'Choca a ' + fmt(vi * 3.6) + ' km/h después de frenar ' + fmt(D - dr) + ' m (reacción ' + fmt(dr) + ' m).', dr: dr, df: df, hf: D - dr };
  }

  var vistas = {
    calc: function (R) {
      var d = num(R.huella), m = mu(R), vi = num(R.vimp);
      if (isNaN(d) || isNaN(m)) return '<div class="note t"><b>Cálculo de la velocidad.</b> <span>Escribe la longitud de la huella y elige el firme (o escribe tu coeficiente).</span></div>';
      vi = isNaN(vi) ? 0 : vi / 3.6;
      var v = Math.sqrt(vi * vi + 2 * m * G * d), vmin = Math.sqrt(vi * vi + 2 * Math.max(m - 0.1, 0.05) * G * d), vmax = Math.sqrt(vi * vi + 2 * (m + 0.1) * G * d);
      var masa = num(R.masa), E = isNaN(masa) ? null : 0.5 * masa * v * v;
      return '<div class="note info"><b>Velocidad al empezar a frenar: ' + fmt(v * 3.6) + ' km/h (' + fmt(v, 2) + ' m/s).</b> <span>v = √(' + fmt(vi, 2) + '² + 2 · ' + String(m).replace('.', ',') + ' · 9,81 · ' + fmt(d) + '). Con μ ± 0,1 el intervalo es de ' + fmt(vmin * 3.6) + ' a ' + fmt(vmax * 3.6) + ' km/h: inclúyelo en el informe.' + (E != null ? ' Energía cinética: ' + Math.round(E).toLocaleString('es-ES') + ' J.' : '') + '</span></div>';
    },
    sim: function (R) {
      var D = num(R.dist), t = num(R.treac), m = mu(R), hs = [['Hipótesis 1', num(R.h1)], ['Hipótesis 2', num(R.h2)], ['Velocidad máxima permitida', num(R.vlim)]].filter(function (h) { return !isNaN(h[1]); });
      if (isNaN(D) || isNaN(m) || !hs.length) return '<div class="note t"><b>Simulador.</b> <span>Escribe la distancia al obstáculo cuando se percibe, el tiempo de reacción y al menos una hipótesis de velocidad (usa el mismo firme que en el cálculo).</span></div>';
      if (isNaN(t)) t = 0.75;
      var obs = num(R.huella), out = '<div class="tw"><table class="escala"><thead><tr><th>Hipótesis</th><th>Velocidad</th><th>Resultado</th><th>¿Reproduce la huella?</th></tr></thead><tbody>';
      hs.forEach(function (h) {
        var s = simula(h[1], D, t, m), rep = '—';
        if (!isNaN(obs)) rep = s.choca && s.hf != null ? (Math.abs(s.hf - obs) <= 1.5 ? '<b>Sí</b> (huella simulada ' + fmt(s.hf) + ' m)' : 'No (huella simulada ' + fmt(s.hf) + ' m)') : (s.choca ? 'No: no llega a frenar' : 'No: no hay choque');
        out += '<tr><td>' + h[0] + '</td><td>' + fmt(h[1], 0) + ' km/h</td><td>' + s.txt + '</td><td>' + rep + '</td></tr>';
      });
      return out + '</tbody></table></div><div class="note info"><b>Cómo se lee.</b> <span>Una hipótesis es compatible con el accidente si reproduce lo que se observó: que haya choque, la longitud de la huella y una velocidad de impacto parecida a la que indican los daños. Tiempo de reacción usado: ' + String(t).replace('.', ',') + ' s.</span></div>';
    }
  };

  var CASO = '<p><b>Atestado (resumen).</b> Polígono industrial de Linares, 7:40 de un día laborable de octubre, asfalto seco, buena visibilidad. Una furgoneta de reparto de 2.600 kg de la empresa Mensajería Cástulo alcanza a una carretilla elevadora que cruzaba la calle desde una nave. El conductor de la carretilla sufre una fractura de tobillo. Velocidad máxima en el polígono: 30 km/h.</p>' +
    '<p><b>Datos medidos.</b> Huella de frenada de la furgoneta: 22 m, recta y continua hasta el punto de impacto. Según los daños, la furgoneta chocó a unos 15 km/h. Una testigo, desde la acera, sitúa la furgoneta a unos 36 m de la carretilla cuando esta empezó a cruzar.</p>' +
    '<p><b>Declaraciones.</b> El repartidor dice que iba «a 30 como mucho» y que la carretilla salió sin mirar. El carretillero dice que no vio la furgoneta porque un camión aparcado tapaba la visión. La furgoneta no lleva registrador de datos accesible.</p>';

  window.CDATOS = {
    id: 'rrsv-reconstruccion-pericial',
    modulo: { k: 'rrsv', nombre: 'Seguridad Vial', largo: 'Riesgos relacionados con la seguridad vial', color: '#875800', dark: '#6A4500', t: '#FDF3D3', t2: '#F9E5A6' },
    ud: { n: 8, t: 'Reconstrucción de accidentes e informe pericial', tab: 'practica' },
    titulo: 'Cuaderno práctico: reconstruye el accidente y firma el informe pericial',
    tipo: 'Cuaderno práctico',
    icono: 'search',
    lema: 'Con el atestado de un alcance en un polígono, calcula la velocidad, comprueba las hipótesis con un simulador, critica el informe de la aseguradora y redacta tu propio informe pericial.',
    ra: { n: 5, x: 'Reconstruye accidentes laborales de tráfico, analizando los antecedentes y aplicando las técnicas y herramientas informáticas específicas para este tipo de tarea.' },
    ce: [
      { l: 'f', x: 'Se han aplicado fórmulas físico-dinámicas para la reconstrucción de accidentes de tráfico laboral.' },
      { l: 'g', x: 'Se han examinado informes periciales de diferentes accidentes laborales de tráfico.' },
      { l: 'h', x: 'Se ha realizado un informe pericial sobre un caso práctico de accidente laboral de tráfico.' },
      { l: 'i', x: 'Se ha realizado una reconstrucción de un accidente laboral de tráfico mediante programas informáticos de reconstrucción de accidentes de tráfico.' }
    ],
    entrega: {
      t: 'Tu informe pericial en PDF',
      x: 'Completa el cuaderno, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom: los cálculos y la simulación salen como anexos de tu informe.'
    },
    privacidad: 'El caso es ficticio. No uses datos de accidentes reales con personas identificables.',

    pasos: [
      /* ---------------- PASO 1 ---------------- */
      {
        id: 'caso', t: 'El caso y el informe de la aseguradora', d: 'Lee los antecedentes y examina un informe ajeno.', ce: ['g'], tiempo: '30 min',
        bloques: [
          { t: 'nota', tipo: 'info', b: 'Accidente laboral de tráfico en misión.', x: CASO },
          { t: 'ej', s: 'Informe de la aseguradora de la furgoneta (extracto)', abierto: true, x: '<p><i>«Aplicando la fórmula v = √(2·μ·g·d) a la huella de 22 m con un coeficiente de 0,2, se obtiene una velocidad de 33 km/h, compatible con la declaración del conductor. La responsabilidad recae en el carretillero, que invadió la calzada.»</i></p><p>Firmado: perito de la compañía aseguradora del vehículo.</p>' },
          { t: 'act', id: 'critica', h: 'Examina el informe', ce: ['g'], modo: 'En pareja · 20 min',
            campos: [
              { k: 'test_crit', t: 'test', items: [
                { q: '¿Es adecuado el coeficiente 0,2 para asfalto seco?', ops: ['Sí', 'No: 0,2 corresponde a nieve; en asfalto seco se usa en torno a 0,75', 'Da igual', 'Es el de mojado'], ok: 1, fb: 'Elegir μ cambia mucho el resultado.' },
                { q: '¿Qué dato del atestado no tiene en cuenta?', ops: ['La hora', 'La velocidad de impacto de unos 15 km/h', 'El color', 'El nombre'], ok: 1, fb: 'La furgoneta no se detuvo: hay que usar v = √(vi² + 2·μ·g·d).' },
                { q: '¿Qué hay que valorar sobre quién firma el informe?', ops: ['Nada', 'Que lo encarga una parte interesada: puede no ser imparcial', 'Solo su letra', 'Su edad'], ok: 1, fb: 'Se comprueba la cualificación y el posible interés.' },
                { q: '¿Analiza las condiciones de trabajo (visibilidad, organización)?', ops: ['Sí, a fondo', 'No: solo busca un culpable', 'No hace falta', 'Solo el tiempo'], ok: 1, fb: 'Un informe de prevención busca causas, no culpables.' }
              ] },
              { k: 'crit_txt', t: 'area', l: 'Escribe tres críticas razonadas al informe de la aseguradora.', rows: 4, min: 60 }
            ] }
        ]
      },
      /* ---------------- PASO 2 ---------------- */
      {
        id: 'calculos', t: 'Aplica las fórmulas', d: 'Velocidad, intervalo y energía.', ce: ['f'], tiempo: '30 min',
        bloques: [
          { t: 'act', id: 'cal', h: 'Datos para el cálculo', ce: ['f'], modo: 'Individual · 20 min',
            campos: [
              { k: 'huella', t: 'texto', l: 'Longitud de la huella de frenada (m)', ph: 'Ej.: 22' },
              { k: 'firme', t: 'sel', l: 'Firme y coeficiente de adherencia', ops: Object.keys(FIRME) },
              { k: 'mu_otro', t: 'texto', l: 'Otro coeficiente justificado (opcional)', ph: 'Ej.: 0,7', opc: true },
              { k: 'vimp', t: 'texto', l: 'Velocidad de impacto según los daños (km/h, vacío si se detuvo)', ph: 'Ej.: 15', opc: true },
              { k: 'masa', t: 'texto', l: 'Masa del vehículo (kg, opcional)', ph: 'Ej.: 2.600', opc: true }
            ] },
          { t: 'vista', v: 'calc', doc: true },
          { t: 'act', id: 'cal_m', h: 'Hazlo también a mano', ce: ['f'], modo: 'Individual · 10 min',
            campos: [
              { k: 'cal_mano', t: 'area', l: 'Escribe el cálculo paso a paso (pasa los km/h a m/s, sustituye en la fórmula y vuelve a km/h) y comprueba que coincide con la herramienta.', rows: 5, min: 40 }
            ] }
        ]
      },
      /* ---------------- PASO 3 ---------------- */
      {
        id: 'simulacion', t: 'Reconstrucción con el simulador', d: 'Comprueba qué hipótesis reproduce el accidente.', ce: ['i', 'f'], tiempo: '40 min',
        bloques: [
          { t: 'p', x: 'Los programas profesionales de reconstrucción (por ejemplo, PC-Crash o Virtual CRASH) simulan en 2D o 3D el movimiento de los vehículos sobre un plano a escala y comprueban si una hipótesis reproduce las huellas, los daños y las posiciones finales. Este simulador hace lo mismo en línea recta: la furgoneta recorre la distancia de reacción a velocidad constante y luego frena con el coeficiente elegido.' },
          { t: 'act', id: 'sim_d', h: 'Configura la simulación', ce: ['i'], modo: 'En pareja · 20 min',
            campos: [
              { k: 'dist', t: 'texto', l: 'Distancia al obstáculo cuando se percibe (m)', ph: 'Ej.: 36' },
              { k: 'treac', t: 'texto', l: 'Tiempo de reacción (s)', ph: 'Ej.: 0,75' },
              { k: 'h1', t: 'texto', l: 'Hipótesis 1: velocidad declarada (km/h)', ph: 'Ej.: 30' },
              { k: 'h2', t: 'texto', l: 'Hipótesis 2: velocidad calculada en el paso 2 (km/h)', ph: 'Ej.: la que te ha salido' },
              { k: 'vlim', t: 'texto', l: 'Velocidad máxima permitida (km/h)', ph: 'Ej.: 30' }
            ] },
          { t: 'vista', v: 'sim', doc: true },
          { t: 'act', id: 'sim_c', h: 'Interpreta la simulación', ce: ['i'], modo: 'En pareja · 15 min',
            campos: [
              { k: 'sim_conc', t: 'area', l: '¿Qué hipótesis reproduce el accidente? ¿Se habría evitado el choque circulando a la velocidad permitida? Prueba también un tiempo de reacción de 1,5 s (distracción) y comenta qué cambia.', rows: 5, min: 70 }
            ] }
        ]
      },
      /* ---------------- PASO 4 ---------------- */
      {
        id: 'informe', t: 'Tu informe pericial', d: 'Claro, ordenado, objetivo y comprobable.', ce: ['h'], tiempo: '1 sesión',
        bloques: [
          { t: 'nota', tipo: 'info', b: 'Reglas de redacción.', x: 'Frases cortas; separa los hechos del análisis y de las conclusiones; indica siempre unidades y coeficientes; da un intervalo cuando haya incertidumbre; numera las conclusiones. Otra persona experta debe poder repetir tus cálculos.' },
          { t: 'act', id: 'inf', h: 'Redacta el informe', ce: ['h'], modo: 'Individual · 1 sesión',
            campos: [
              { k: 'inf_obj', t: 'area', l: '1. Objeto: quién lo encarga (por ejemplo, el servicio de prevención de Mensajería Cástulo) y qué preguntas responde.', rows: 3, min: 40 },
              { k: 'inf_docs', t: 'area', l: '2. Documentación y datos utilizados (atestado, mediciones, declaraciones, visita al lugar).', rows: 3, min: 40 },
              { k: 'inf_hechos', t: 'area', l: '3. Descripción de los hechos, sin valoraciones.', rows: 4, min: 50 },
              { k: 'inf_analisis', t: 'area', l: '4. Análisis técnico: cálculos, coeficientes justificados, intervalo de velocidades y resultados de la simulación (pueden ir como anexos).', rows: 6, min: 80 },
              { k: 'inf_causas', t: 'area', l: '5. Causas y factores contribuyentes: del conductor, del vehículo, de la vía y de la organización del trabajo (visibilidad en la salida de la nave, horarios de reparto, separación de tráfico de carretillas y vehículos).', rows: 5, min: 60 },
              { k: 'inf_concl', t: 'area', l: '6. Conclusiones numeradas.', rows: 5, min: 60 },
              { k: 'inf_med', t: 'area', l: '7. Recomendaciones preventivas para las dos empresas.', rows: 4, min: 50 }
            ] },
          { t: 'act', id: 'inf_rev', h: 'Revisa tu informe', ce: ['h'], modo: 'Individual · 5 min',
            campos: [
              { k: 'inf_chk', t: 'escala', l: 'Antes de entregar, comprueba', niv: ['No', 'En parte', 'Sí'], items: [
                'Separo hechos, análisis y conclusiones.',
                'Indico unidades, coeficientes y fuentes de cada dato.',
                'Doy un intervalo de velocidades, no un único valor.',
                'Uso la simulación para contrastar las hipótesis.',
                'Busco causas en la organización del trabajo, no solo un culpable.'
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 5 ---------------- */
      {
        id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Cinco preguntas y tu autoevaluación.', ce: ['f', 'g', 'h', 'i'], tiempo: '15 min',
        bloques: [
          { t: 'act', id: 'test', h: 'Cinco preguntas', ce: ['f', 'g', 'h', 'i'], modo: 'Individual · 10 min',
            campos: [
              { k: 'test', t: 'test', items: [
                { q: 'Si el vehículo no se detuvo y chocó a una velocidad vi, la velocidad inicial es…', ops: ['√(2·μ·g·d)', '√(vi² + 2·μ·g·d)', 'vi + d', 'd / t'], ok: 1, fb: 'Se suma la energía que le quedaba al chocar.' },
                { q: 'Con la misma huella, un coeficiente de adherencia mayor da…', ops: ['Menos velocidad', 'Más velocidad', 'La misma', 'Depende del color'], ok: 1, fb: 'Por eso hay que justificar μ.' },
                { q: 'Un programa de reconstrucción sirve para…', ops: ['Dibujar bonito', 'Comprobar si una hipótesis reproduce huellas, daños y posiciones finales', 'Buscar al culpable', 'Sustituir el atestado'], ok: 1, fb: 'Contrasta hipótesis.' },
                { q: 'En un informe pericial, las conclusiones…', ops: ['Van mezcladas con los hechos', 'Se numeran y se apoyan en el análisis', 'No hacen falta', 'Son opiniones libres'], ok: 1, fb: 'Y no afirman más de lo que prueban los datos.' },
                { q: 'La energía de un choque, si la velocidad se duplica…', ops: ['Se duplica', 'Se multiplica por cuatro', 'No cambia', 'Se reduce'], ok: 1, fb: 'E = ½·m·v².' }
              ] }
            ] },
          { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['f', 'g', 'h', 'i'], modo: 'Individual · 5 min',
            campos: [
              { k: 'rub', t: 'rub', l: 'Rúbrica del cuaderno', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
                { c: 'Fórmulas (f)', d: ['Conozco las fórmulas', 'Las aplico con ayuda', 'Las aplico y doy un intervalo', 'Además, justifico los coeficientes'] },
                { c: 'Examen de informes (g)', d: ['Leo el informe', 'Detecto algún fallo', 'Hago críticas razonadas', 'Además, valoro la imparcialidad'] },
                { c: 'Reconstrucción con simulador (i)', d: ['Configuro la simulación', 'Pruebo una hipótesis', 'Contrasto varias', 'Además, analizo el tiempo de reacción'] },
                { c: 'Informe pericial (h)', d: ['Incompleto', 'Tiene todas las partes', 'Claro y comprobable', 'Además, propone medidas preventivas'] }
              ] }
            ] }
        ]
      }
    ],

    vistas: vistas,
    fuentes: [
      { u: 'https://www.dgt.es/', x: 'Dirección General de Tráfico', d: 'seguridad vial y accidentalidad' },
      { u: 'https://www.insst.es/', x: 'Instituto Nacional de Seguridad y Salud en el Trabajo (INSST)', d: 'accidentes de trabajo de tráfico e investigación de accidentes' }
    ],
    docente: '<p>Cuaderno práctico de Seguridad Vial (UD 8) para los criterios f, g, h e i del RA 5. Usa las fórmulas y la estructura de informe de los apuntes de la unidad, con un caso nuevo (alcance a una carretilla en un polígono).</p><p><b>Solución orientativa:</b> con huella de 22 m, asfalto seco (μ = 0,75) e impacto a 15 km/h, la velocidad al iniciar la frenada es de unos 66,5 km/h (intervalo de unos 62 a 71 km/h con μ ± 0,1). En el simulador, con la carretilla a 36 m y 0,75 s de reacción, a 30 km/h la furgoneta se habría detenido unos 25 m antes; a 66,5 km/h choca a unos 14 km/h tras una huella de unos 22 m, lo que reproduce el accidente. El informe de la aseguradora usa un coeficiente de nieve y no tiene en cuenta la velocidad de impacto.</p><p><b>Sobre el criterio i:</b> el simulador del cuaderno es una herramienta informática sencilla de reconstrucción en línea recta. Si el centro puede usar un programa profesional (licencia educativa o versión de demostración), el mismo caso sirve para hacer la reconstrucción en 2D.</p>'
  };
})();
