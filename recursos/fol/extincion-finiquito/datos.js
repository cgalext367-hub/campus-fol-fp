/* Tema interactivo · FOL (1.º Cuidados Auxiliares de Enfermería) · UD 5 «Modificación, suspensión y extinción del contrato»
   CT 5, criterios 5.1 y 5.2. Contenidos de la programación didáctica de FOL.
   Incluye una calculadora de finiquito e indemnización que se recalcula con lo que escribe el alumnado; el resultado sale también en el PDF.
   Reglas comprobadas en el Estatuto de los Trabajadores consolidado del BOE en diciembre de 2026.
   Textos, casos y actividades originales. Personas y centros ficticios.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
(function () {
  function num(x) {
    var s = String(x == null ? '' : x).replace(/[\s€%]/g, '');
    if (!s) return NaN;
    if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    var n = parseFloat(s);
    return isFinite(n) ? n : NaN;
  }
  function fmt(n, d) { return isFinite(n) ? n.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: true }) : '—'; }
  function eur(n) { return fmt(n, 2) + ' €'; }
  function r2(n) { return Math.round(n * 100) / 100; }
  function tabla(filas, cab) {
    return '<div class="tw"><table class="escala">' + (cab ? '<thead><tr>' + cab.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead>' : '') + '<tbody>' + filas.map(function (f) {
      return '<tr>' + f.map(function (c, i) { return '<td' + (i ? ' style="text-align:right"' : '') + '>' + c + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
  }
  function nota(tipo, b, x) { return '<div class="note ' + tipo + '"><b>' + b + '</b> <span>' + x + '</span></div>'; }
  function fecha(x) {
    var m = String(x || '').trim().match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
    if (!m) return null;
    var d = new Date(Date.UTC(+m[3], +m[2] - 1, +m[1]));
    return d.getUTCDate() === +m[1] ? d : null;
  }
  var DIA = 86400000;
  function dias(a, b) { return Math.round((b - a) / DIA) + 1; }
  function utc(y, m, d) { return new Date(Date.UTC(y, m, d)); }
  function mesesInicio(ini, fin) { /* meses de servicio; la fracción de mes cuenta como mes completo */
    var e = new Date(fin.getTime() + DIA), m = (e.getUTCFullYear() - ini.getUTCFullYear()) * 12 + (e.getUTCMonth() - ini.getUTCMonth());
    if (e.getUTCDate() < ini.getUTCDate()) m--;
    var x = new Date(ini.getTime()); x.setUTCMonth(x.getUTCMonth() + m);
    return x < e ? m + 1 : m;
  }
  var CAUSAS = {
    'Dimisión (baja voluntaria)': { t: 'ninguna' },
    'Fin de contrato por circunstancias de la producción': { t: 'dias', d: 12 },
    'Fin de contrato de sustitución o formativo': { t: 'ninguna' },
    'Despido disciplinario declarado procedente': { t: 'ninguna' },
    'Despido objetivo': { t: 'anios', d: 20, max: 12 },
    'Rescisión por traslado': { t: 'anios', d: 20, max: 12 },
    'Rescisión por modificación sustancial perjudicial': { t: 'anios', d: 20, max: 9 },
    'Despido improcedente (si la empresa elige indemnizar)': { t: 'anios', d: 33, max: 24 }
  };

  var vistas = {
    finiquito: function (R) {
      var sal = num(R.f_sal), paga = num(R.f_paga), ini = fecha(R.f_ini), fin = fecha(R.f_fin), causa = CAUSAS[R.f_causa], prorr = R.f_prorr === 'Sí', vdis = num(R.f_vdis);
      if (!(sal > 0 && ini && fin && fin >= ini && causa)) return nota('t', 'Calculadora.', 'Escribe el salario mensual, las fechas de inicio y fin con el formato dd/mm/aaaa y elige la causa de la extinción.');
      if (!isFinite(paga)) paga = 0; if (!isFinite(vdis)) vdis = 0;
      var y = fin.getUTCFullYear(), m = fin.getUTCMonth();
      var iniMes = ini.getUTCFullYear() === y && ini.getUTCMonth() === m ? ini.getUTCDate() : 1;
      var dMes = Math.min(30, fin.getUTCDate() - iniMes + 1);
      var salMes = r2(sal / 30 * dMes + (prorr ? paga * 2 / 12 / 30 * dMes : 0));
      var pp = 0, ppTxt = 'ya prorrateadas en cada nómina';
      if (!prorr) {
        var s0 = m < 6 ? utc(y, 0, 1) : utc(y, 6, 1), s1 = m < 6 ? utc(y, 5, 30) : utc(y, 11, 31), a = ini > s0 ? ini : s0;
        var dd = dias(a, fin), tot = dias(s0, s1); pp = r2(paga * dd / tot);
        ppTxt = eur(paga) + ' × ' + dd + ' / ' + tot + ' días del semestre';
      }
      var y0 = utc(y, 0, 1), aV = ini > y0 ? ini : y0, diasAnio = dias(y0, utc(y, 11, 31)), dV = dias(aV, fin);
      var vDev = 30 * dV / diasAnio, vPend = Math.max(0, vDev - vdis), vac = r2(vPend * sal / 30);
      var sd = (sal * 12 + paga * 2) / 365, ind = 0, indTxt = 'No corresponde', tope = '';
      if (causa.t === 'dias') { var dt = dias(ini, fin); ind = r2(sd * causa.d * dt / 365); indTxt = causa.d + ' días por año × ' + dt + ' días trabajados / 365'; }
      if (causa.t === 'anios') {
        var mm = mesesInicio(ini, fin), bruto = sd * causa.d * mm / 12, cap = sd * 365 / 12 * causa.max;
        ind = r2(Math.min(bruto, cap)); indTxt = causa.d + ' días por año × ' + mm + ' meses / 12';
        if (bruto > cap) tope = 'Se aplica el máximo de ' + causa.max + ' mensualidades.';
      }
      var liq = salMes + pp + vac;
      var h = tabla([
        ['Salario de los días trabajados del último mes', dMes + ' días', eur(salMes)],
        ['Parte proporcional de pagas extra pendientes', ppTxt, eur(pp)],
        ['Vacaciones no disfrutadas', fmt(vPend, 2) + ' días (' + fmt(vDev, 2) + ' generados − ' + fmt(vdis, 0) + ' disfrutados)', eur(vac)],
        ['<b>Liquidación (finiquito en sentido estricto)</b>', '', '<b>' + eur(liq) + '</b>'],
        ['Salario diario para la indemnización', '(salario × 12 + pagas) / 365', eur(sd)],
        ['Indemnización', indTxt, eur(ind)],
        ['<b>Total bruto a cobrar</b>', '', '<b>' + eur(liq + ind) + '</b>']
      ], ['Concepto', 'Cálculo', 'Importe']);
      if (tope) h += nota('warn', 'Tope.', tope);
      h += nota('info', 'Para tener en cuenta.', 'La liquidación cotiza a la Seguridad Social y tributa en el IRPF; la indemnización legal está exenta dentro de los límites legales. La calculadora supone dos pagas extra que se generan en el semestre anterior a su cobro (enero-junio y julio-diciembre) y cuenta la fracción de mes como mes completo, como hacen habitualmente los tribunales; tu convenio puede decir otra cosa.' + (R.f_causa === 'Dimisión (baja voluntaria)' ? ' Si no das el preaviso del convenio, la empresa puede descontarte los días que falten.' : ''));
      return h;
    }
  };

  window.CDATOS = {
    id: 'fol-extincion-finiquito',
    modulo: { k: 'fol', nombre: 'FOL', largo: 'Formación y Orientación Laboral', color: '#8C2A4E', dark: '#6B1F3B', t: '#F6E6EC', t2: '#EDD0DB' },
    ud: { n: 5, t: 'Modificación, suspensión y extinción del contrato', tab: 'aprende' },
    titulo: 'Tema interactivo: cambios, pausas y final del contrato, con tu finiquito',
    tipo: 'Tema interactivo',
    icono: 'route',
    lema: 'Qué puede cambiar la empresa y con qué límites, cuándo se «congela» un contrato, cómo se termina, cuánto te deben al final y qué hacer, y en qué plazo, si no estás de acuerdo.',
    ra: { n: 5, x: 'CT 5: Interpretar el marco legal del trabajo y distinguir los derechos y obligaciones que se derivan de las relaciones laborales.' },
    ce: [
      { l: '5.1', x: 'Emplear las fuentes básicas de información del derecho laboral (Constitución, Estatuto de los trabajadores, Directivas de la Unión Europea, convenio colectivo) distinguiendo los derechos y las obligaciones que le incumben.' },
      { l: '5.2', x: 'Interpretar los diversos conceptos que intervienen en una «liquidación de haberes».' }
    ],
    entrega: {
      t: 'Tu expediente de extinción en PDF',
      x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Incluye los casos de modificación y suspensión, tu análisis de la carta de despido, el finiquito calculado e interpretado y el plan de reclamación.'
    },
    privacidad: 'No escribas datos personales reales. Usa fechas e importes inventados o de los casos.',

    pasos: [
      /* ---------------- PASO 1 ---------------- */
      {
        id: 'modificar', t: 'Cuando la empresa cambia las condiciones', d: 'Movilidad funcional, movilidad geográfica y modificación sustancial.', ce: ['5.1'], tiempo: '1 sesión',
        bloques: [
          { t: 'tabla', cab: ['Cambio', 'Qué es', 'Tus derechos'], filas: [
            ['Movilidad funcional', 'Cambio de funciones.', 'Dentro de tu grupo profesional, la empresa puede hacerlo respetando tu dignidad. Fuera del grupo, solo con razones técnicas u organizativas y el tiempo imprescindible. Si haces funciones superiores cobras su salario y, si duran más de 6 meses en un año u 8 en dos, puedes reclamar el ascenso. Si son inferiores, mantienes tu salario.'],
            ['Traslado', 'Cambio permanente de centro que obliga a cambiar de residencia.', 'Aviso con 30 días. Eliges: aceptar con compensación de gastos, extinguir el contrato con 20 días por año (máximo 12 mensualidades) o recurrir ante el juzgado.'],
            ['Desplazamiento', 'Cambio temporal a otra localidad.', 'Gastos y dietas. Si dura más de 3 meses: aviso de 5 días laborables y 4 días laborables en tu domicilio por cada 3 meses. Si supera 12 meses en 3 años, se trata como traslado.'],
            ['Modificación sustancial', 'Cambios en jornada, horario, turnos, salario, sistema de trabajo o funciones.', 'Aviso con 15 días. Si te perjudica, puedes extinguir el contrato con 20 días por año (máximo 9 mensualidades) o recurrir.']
          ] },
          { t: 'act', id: 'mod', h: '¿Qué tipo de cambio es?', ce: ['5.1'], modo: 'En pareja · 15 min',
            campos: [
              { k: 'clas_mod', t: 'clas', cats: ['Movilidad funcional', 'Traslado', 'Desplazamiento', 'Modificación sustancial'], items: [
                { x: 'La residencia pasa a Marta del turno fijo de mañana a turnos rotativos.', ok: 3, fb: 'Cambio de turnos y horario.' },
                { x: 'La clínica envía a Luis cuatro meses a su centro de otra provincia.', ok: 2, fb: 'Temporal.' },
                { x: 'Una TCAE pasa de la planta de medicina interna a la de traumatología del mismo hospital.', ok: 0, fb: 'Mismas funciones del grupo, otro servicio.' },
                { x: 'La empresa cierra el centro de Linares y traslada a toda la plantilla a Sevilla de forma definitiva.', ok: 1, fb: 'Permanente y con cambio de residencia.' },
                { x: 'La empresa rebaja el plus de turnicidad que fijó en el contrato.', ok: 3, fb: 'Cambio del sistema de remuneración.' }
              ] },
              { k: 'opcion', t: 'area', l: 'A ti te trasladan a Sevilla. ¿Qué opción elegirías y por qué? ¿Qué preguntarías antes a la representación del personal?', rows: 4, min: 50 }
            ] }
        ]
      },
      /* ---------------- PASO 2 ---------------- */
      {
        id: 'suspender', t: 'Cuando el contrato se pausa', d: 'Suspensión del contrato y excedencias.', ce: ['5.1'], tiempo: '1 sesión',
        bloques: [
          { t: 'p', x: 'En la <b>suspensión</b> dejas de trabajar y la empresa deja de pagarte, pero el contrato sigue y tienes <b>derecho a volver</b> a tu puesto. Causas: incapacidad temporal, nacimiento y cuidado de menor, riesgo durante el embarazo o la lactancia, mutuo acuerdo, causas del contrato, cargo público, privación de libertad sin condena, sanción de empleo y sueldo, fuerza mayor, causas económicas, técnicas, organizativas o de producción (ERTE), huelga, cierre patronal o violencia de género.' },
          { t: 'tabla', cab: ['Excedencia', 'Requisitos y duración', 'Vuelta'], filas: [
            ['Forzosa', 'Por un cargo público o sindical que impida trabajar.', 'Reserva del puesto y cómputo de antigüedad. Debes pedir volver en el mes siguiente al cese en el cargo.'],
            ['Voluntaria', 'Al menos 1 año de antigüedad. De 4 meses a 5 años. Para repetirla, 4 años desde la anterior.', 'Sin reserva: derecho preferente a volver si hay vacante de tu grupo.'],
            ['Cuidado de hijos o hijas', 'Hasta 3 años desde el nacimiento o la adopción.', 'Reserva del puesto el primer año (más si es familia numerosa); después, un puesto del mismo grupo.'],
            ['Cuidado de familiares', 'Hasta 2 años (más si lo dice el convenio) para familiares que no pueden valerse por sí mismos.', 'Igual que la anterior.']
          ] },
          { t: 'act', id: 'susp', h: 'Casos de suspensión', ce: ['5.1'], modo: 'En pareja · 10 min',
            campos: [
              { k: 'test_s', t: 'test', items: [
                { q: 'Elena, TCAE con 8 meses de antigüedad, quiere una excedencia voluntaria para estudiar.', ops: ['Puede pedirla', 'No: necesita al menos 1 año de antigüedad', 'Solo con permiso del sindicato', 'Puede pedir 10 años'], ok: 1, fb: 'Requisito de antigüedad.' },
                { q: 'Pablo vuelve tras 2 años de excedencia voluntaria y no hay vacante.', ops: ['Le deben readmitir ya', 'Tiene derecho preferente cuando haya vacante de su grupo', 'Pierde todo derecho', 'Cobra paro sin requisitos'], ok: 1, fb: 'No hay reserva del puesto.' },
                { q: 'Ana pide excedencia para cuidar a su hijo recién nacido. A los 10 meses quiere volver.', ops: ['Vuelve a su mismo puesto', 'Vuelve a cualquier puesto', 'No puede volver', 'Solo si hay vacante'], ok: 0, fb: 'El primer año hay reserva del puesto.' }
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 3 ---------------- */
      {
        id: 'extinguir', t: 'El final del contrato', d: 'Causas de extinción y tipos de despido.', ce: ['5.1'], tiempo: '2 sesiones',
        bloques: [
          { t: 'tabla', cab: ['Por voluntad de…', 'Causas', 'Indemnización'], filas: [
            ['Las dos partes', 'Mutuo acuerdo; causas del contrato; fin del contrato temporal.', 'Fin de contrato temporal: 12 días por año, salvo en los de sustitución y formativos.'],
            ['La persona trabajadora', 'Dimisión (con el preaviso del convenio). Incumplimiento grave de la empresa (impagos, retrasos continuados, cambios que atentan contra su dignidad): lo decide el juzgado.', 'Dimisión: ninguna. Por incumplimiento: como el despido improcedente.'],
            ['La empresa', 'Despido disciplinario, despido objetivo, despido colectivo.', 'Depende del tipo y de cómo se califique.'],
            ['Otras', 'Muerte, jubilación o incapacidad de la persona trabajadora; muerte, jubilación o incapacidad del empresario individual; fuerza mayor.', 'Según la causa.']
          ] },
          { t: 'tabla', cab: ['Despido', 'Causas', 'Requisitos'], filas: [
            ['Disciplinario', 'Un incumplimiento grave y culpable: faltas de asistencia o puntualidad repetidas e injustificadas, indisciplina, ofensas, transgresión de la buena fe, bajada continuada del rendimiento, embriaguez o toxicomanía habitual que afecte al trabajo, acoso.', 'Carta con los hechos y la fecha. Sin preaviso.'],
            ['Objetivo', 'Ineptitud sobrevenida, falta de adaptación a cambios técnicos, causas económicas, técnicas, organizativas o de producción que afectan a pocas personas.', 'Carta con la causa, 20 días por año (máximo 12 mensualidades) a disposición al entregar la carta y preaviso de 15 días.'],
            ['Colectivo', 'Las mismas causas cuando afectan, en 90 días, al menos a 10 personas (empresas de menos de 100), al 10 % (de 100 a 300) o a 30 (más de 300).', 'Periodo de consultas con la representación del personal. 20 días por año, máximo 12 mensualidades, salvo mejora pactada.']
          ] },
          { t: 'tabla', cab: ['Si recurres, el juzgado lo declara…', 'Consecuencias'], filas: [
            ['Procedente', 'Se confirma el despido. En el disciplinario no hay indemnización; en el objetivo, la de 20 días.'],
            ['Improcedente', 'La empresa elige: readmitirte pagando los salarios desde el despido, o indemnizarte con 33 días por año (máximo 24 mensualidades). Si eres representante del personal, eliges tú.'],
            ['Nulo', 'Despido discriminatorio, que vulnera derechos fundamentales o de personas protegidas (embarazo, permisos de nacimiento o cuidado, reducción de jornada, violencia de género…). Readmisión inmediata con los salarios dejados de percibir.']
          ] },
          { t: 'ej', abierto: true, s: 'Carta de despido (ficticia)', x: '<p>«Estimada Sra. Gómez: Le comunicamos que la dirección de la Residencia Olivar Alto ha decidido despedirla con efectos de hoy, 20 de octubre, por motivos disciplinarios, dada su actitud poco adecuada en los últimos meses. Atentamente, la Dirección.»</p>' },
          { t: 'act', id: 'carta', h: 'Analiza la carta', ce: ['5.1'], modo: 'En pareja · 20 min',
            campos: [
              { k: 'test_c', t: 'test', items: [
                { q: '¿Qué le falta a la carta?', ops: ['Nada', 'Los hechos concretos que motivan el despido', 'El salario', 'La firma del sindicato'], ok: 1, fb: '«Actitud poco adecuada» no describe hechos.' },
                { q: 'Si el juzgado no ve probados hechos graves, el despido será probablemente…', ops: ['Procedente', 'Improcedente', 'Nulo', 'Objetivo'], ok: 1, fb: 'Salvo que haya discriminación o vulneración de derechos.' },
                { q: 'Si la señora Gómez estaba embarazada y el despido no se justifica, sería…', ops: ['Procedente', 'Improcedente', 'Nulo', 'Válido'], ok: 2, fb: 'Protección por embarazo.' }
              ] },
              { k: 'carta_ok', t: 'area', l: 'Reescribe la carta para que cumpla los requisitos formales de un despido disciplinario (inventa hechos concretos verosímiles en una residencia).', rows: 5, min: 60 }
            ] }
        ]
      },
      /* ---------------- PASO 4 ---------------- */
      {
        id: 'finiquito', t: 'El finiquito y la indemnización', d: 'Qué te deben al terminar y cómo se calcula.', ce: ['5.2'], tiempo: '2 sesiones',
        bloques: [
          { t: 'p', x: 'El <b>finiquito</b> es el documento que liquida la relación: la empresa paga lo que te debe y tú firmas que lo recibes. Incluye el <b>salario de los días trabajados</b> del último mes, la <b>parte proporcional de las pagas extra</b> que no has cobrado, las <b>vacaciones generadas y no disfrutadas</b> y, si corresponde, la <b>indemnización</b>.' },
          { t: 'nota', tipo: 'warn', b: 'Antes de firmar.', x: 'Pide la propuesta de finiquito con antelación y revísala. Puedes pedir que esté presente una persona representante del personal. Si no estás de acuerdo, escribe «recibí, no conforme» junto a la firma: así solo reconoces que te han pagado esa cantidad.' },
          { t: 'nota', tipo: 't', b: 'Caso ficticio: Rocío.', x: 'TCAE en una clínica desde el 15/03/2023. La despiden por causas objetivas con efectos del 20/10/2026. Cobra 1.400 € al mes y dos pagas extra de 1.400 € en junio y diciembre (no prorrateadas). En 2026 ha disfrutado 15 días de vacaciones. Comprueba que el total bruto es de unos 6.147 €.' },
          { t: 'act', id: 'datos_f', h: 'Los datos de la extinción', ce: ['5.2'], modo: 'Individual · 20 min',
            campos: [
              { k: 'f_causa', t: 'sel', l: 'Causa de la extinción', ops: Object.keys(CAUSAS) },
              { k: 'f_ini', t: 'texto', l: 'Fecha de inicio del contrato (dd/mm/aaaa)' },
              { k: 'f_fin', t: 'texto', l: 'Fecha de fin (dd/mm/aaaa)' },
              { k: 'f_sal', t: 'texto', l: 'Salario mensual sin pagas extra (€)' },
              { k: 'f_paga', t: 'texto', l: 'Importe de cada una de las dos pagas extra (€)' },
              { k: 'f_prorr', t: 'radio', l: '¿Las pagas extra se cobran prorrateadas?', ops: ['Sí', 'No'] },
              { k: 'f_vdis', t: 'texto', l: 'Días de vacaciones ya disfrutados este año' }
            ] },
          { t: 'vista', v: 'finiquito', doc: true },
          { t: 'act', id: 'interp_f', h: 'Interpreta el finiquito', ce: ['5.2'], modo: 'Individual · 20 min',
            campos: [
              { k: 'test_f', t: 'test', items: [
                { q: 'La empresa ofrece a Rocío 2.300 € «por todos los conceptos». ¿Qué debe hacer?', ops: ['Firmar sin más', 'Firmar «recibí, no conforme» y reclamar la diferencia', 'Negarse a cobrar', 'Pedir el paro'], ok: 1, fb: 'Le corresponden unos 6.147 €.' },
                { q: 'Si el despido de Rocío se declarase improcedente y la empresa eligiera indemnizar, su indemnización…', ops: ['Bajaría', 'Pasaría a 33 días por año', 'Sería la misma', 'Desaparecería'], ok: 1, fb: 'Prueba a cambiar la causa en la calculadora.' },
                { q: 'Si las pagas extra estuvieran prorrateadas, en el finiquito…', ops: ['Habría que pagar las pagas completas', 'No quedaría parte pendiente de pagas extra', 'No habría vacaciones', 'No habría indemnización'], ok: 1, fb: 'Ya las cobró cada mes.' }
              ] },
              { k: 'compara', t: 'area', l: 'Cambia la causa en la calculadora a «Fin de contrato por circunstancias de la producción» y a «Dimisión». Explica qué conceptos cambian y por qué.', rows: 4, min: 50 }
            ] }
        ]
      },
      /* ---------------- PASO 5 ---------------- */
      {
        id: 'reclamar', t: 'Cómo reclamar', d: 'Plazos, conciliación y demanda ante el Juzgado de lo Social.', ce: ['5.1'], tiempo: '1 sesión',
        bloques: [
          { t: 'flujo', rutas: [ { b: 'Si no estás de acuerdo con un despido', pasos: ['Recibes la carta y firmas «recibí, no conforme»', 'Te asesoras (sindicato, representación del personal, abogado o graduado social)', 'Presentas la papeleta de conciliación en el servicio de mediación, arbitraje y conciliación de la Junta de Andalucía', 'Acto de conciliación: si hay acuerdo, termina aquí', 'Sin acuerdo: demanda ante el Juzgado de lo Social', 'Juicio y sentencia: procedente, improcedente o nulo', 'Recurso, si procede, ante el Tribunal Superior de Justicia'] } ] },
          { t: 'tabla', cab: ['Qué reclamas', 'Plazo'], filas: [
            ['Despido o fin de un contrato temporal', '20 días hábiles desde el despido (no cuentan sábados, domingos ni festivos). Es un plazo de caducidad: si pasa, pierdes el derecho. La papeleta de conciliación lo interrumpe.'],
            ['Traslado o modificación sustancial', '20 días hábiles desde la notificación.'],
            ['Cantidades (salarios, finiquito)', '1 año desde que pudiste reclamarlas.'],
            ['Discriminación salarial por razón de sexo', '3 años desde que cesa la discriminación.']
          ] },
          { t: 'act', id: 'recl', h: 'Tu plan de reclamación', ce: ['5.1'], modo: 'En pareja · 20 min',
            campos: [
              { k: 'clas_ord', t: 'clas', cats: ['Primero', 'Segundo', 'Tercero', 'Cuarto'], items: [
                { x: 'Firmar «recibí, no conforme».', ok: 0, fb: 'En el momento de recibir la carta o el finiquito.' },
                { x: 'Presentar la papeleta de conciliación.', ok: 1, fb: 'Es previa a la demanda.' },
                { x: 'Acudir al acto de conciliación.', ok: 2, fb: 'Puede terminar con acuerdo.' },
                { x: 'Presentar la demanda en el Juzgado de lo Social.', ok: 3, fb: 'Si no hay acuerdo.' }
              ] },
              { k: 'plan', t: 'area', l: 'La señora Gómez (paso 3) recibió la carta el 20 de octubre. Explica qué debe hacer, dónde, con qué ayuda y por qué no debe esperar.', rows: 4, min: 50 }
            ] }
        ]
      },
      /* ---------------- PASO 6 ---------------- */
      {
        id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas y tu autoevaluación.', ce: ['5.1', '5.2'], tiempo: '20 min',
        bloques: [
          { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['5.1', '5.2'], modo: 'Individual · 15 min',
            campos: [
              { k: 'test', t: 'test', items: [
                { q: 'Un traslado se comunica con una antelación mínima de…', ops: ['5 días', '15 días', '30 días', '3 meses'], ok: 2, fb: 'La modificación sustancial, con 15.' },
                { q: 'Si una modificación sustancial te perjudica, puedes extinguir el contrato con…', ops: ['12 días por año', '20 días por año, máximo 9 mensualidades', '33 días por año', 'Nada'], ok: 1, fb: 'O recurrir.' },
                { q: 'La excedencia voluntaria exige…', ops: ['6 meses de antigüedad', '1 año de antigüedad', '3 años', 'Nada'], ok: 1, fb: 'De 4 meses a 5 años.' },
                { q: 'Al terminar un contrato de sustitución…', ops: ['Hay 12 días por año', 'No hay indemnización', 'Hay 20 días por año', 'Hay 33 días'], ok: 1, fb: 'Excepción legal, como los formativos.' },
                { q: 'El despido objetivo da derecho a…', ops: ['Nada', '20 días por año, máximo 12 mensualidades, y 15 días de preaviso', '33 días', '45 días'], ok: 1, fb: 'A disposición al entregar la carta.' },
                { q: 'En un despido improcedente, quién elige entre readmisión e indemnización es…', ops: ['El juzgado', 'La empresa (salvo si eres representante del personal)', 'La persona despedida siempre', 'El sindicato'], ok: 1, fb: 'Readmisión con salarios o 33 días por año.' },
                { q: 'El despido de una trabajadora embarazada sin causa probada es…', ops: ['Procedente', 'Improcedente', 'Nulo', 'Objetivo'], ok: 2, fb: 'Readmisión obligatoria.' },
                { q: 'El finiquito incluye…', ops: ['Solo la indemnización', 'Salario del mes, parte de pagas extra, vacaciones no disfrutadas y, si procede, indemnización', 'Solo las vacaciones', 'La prestación por desempleo'], ok: 1, fb: 'Es la liquidación de la relación.' },
                { q: 'Para reclamar un despido tienes…', ops: ['20 días naturales', '20 días hábiles', '1 año', '3 meses'], ok: 1, fb: 'Plazo de caducidad.' },
                { q: 'Antes de la demanda por despido hay que…', ops: ['Ir a la Inspección', 'Intentar la conciliación', 'Hablar con la prensa', 'Esperar un mes'], ok: 1, fb: 'Papeleta de conciliación.' }
              ] }
            ] },
          { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['5.1', '5.2'], modo: 'Individual · 5 min',
            campos: [
              { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
                { c: 'Modificación y suspensión (5.1)', d: ['Conozco los conceptos', 'Los distingo', 'Resuelvo casos con sus derechos', 'Además, elijo la mejor opción y la justifico'] },
                { c: 'Extinción y despido (5.1)', d: ['Nombro causas', 'Distingo los tipos de despido', 'Analizo una carta de despido', 'Además, preveo la calificación y sus efectos'] },
                { c: 'Finiquito (5.2)', d: ['Conozco sus conceptos', 'Calculo alguno con ayuda', 'Calculo e interpreto un finiquito', 'Además, comparo causas y detecto errores'] },
                { c: 'Reclamación (5.1)', d: ['Sé que puedo reclamar', 'Conozco los pasos', 'Conozco los plazos', 'Además, preparo un plan completo'] }
              ] }
            ] }
        ]
      }
    ],

    vistas: vistas,
    fuentes: [
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430', x: 'Estatuto de los Trabajadores, texto consolidado (BOE)', d: 'movilidad, modificación, suspensión, excedencias, extinción, despido, finiquito y plazos' },
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2011-15936', x: 'Ley 36/2011, reguladora de la jurisdicción social (BOE)', d: 'conciliación previa y demanda' },
      { u: 'https://www.juntadeandalucia.es/organismos/empleoempresaytrabajoautonomo/areas/relaciones-laborales.html', x: 'Relaciones laborales en la Junta de Andalucía', d: 'mediación, arbitraje y conciliación' }
    ],
    docente: '<p>Tema interactivo de FOL (1.º Cuidados Auxiliares de Enfermería) para los criterios 5.1 y 5.2 en la UD 5. Sigue los contenidos de la programación: modificación sustancial, movilidad funcional y geográfica, suspensión y excedencias, extinción, despido disciplinario, objetivo y colectivo, finiquito e indemnización y reclamación.</p><p>Reglas comprobadas en el Estatuto de los Trabajadores consolidado del BOE en diciembre de 2026.</p><p>La calculadora simplifica: dos pagas extra de devengo semestral, vacaciones de 30 días naturales por año, la fracción de mes contada como mes completo en las indemnizaciones por año de servicio y contratos posteriores a febrero de 2012 (para los anteriores hay un cálculo mixto). En el caso de Rocío: salario de 20 días 933,33 €, pagas 852,17 €, vacaciones 423,84 € e indemnización 3.937,90 € (44 meses); total, 6.147,24 €.</p>'
  };
})();
