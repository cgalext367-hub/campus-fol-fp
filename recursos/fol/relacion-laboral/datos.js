/* Tema interactivo · FOL (1.º Cuidados Auxiliares de Enfermería) · UD 2 «La relación laboral»
   CT 5, criterio 5.1. Contenidos de la programación didáctica de FOL.
   Incluye un comprobador de turnos que aplica los límites de jornada y descanso del Estatuto de los Trabajadores.
   Cifras comprobadas en el texto consolidado del BOE en diciembre de 2026 (incluidos los permisos reformados en noviembre de 2026).
   Textos, casos y actividades originales. Personas y centros ficticios.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
(function () {
  var DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  function hora(x) {
    var m = String(x || '').trim().replace('.', ':').match(/^(\d{1,2})(?::(\d{2}))?$/);
    if (!m) return NaN;
    var h = +m[1], mi = +(m[2] || 0);
    return h <= 24 && mi < 60 ? h + mi / 60 : NaN;
  }
  function hm(n) { var h = Math.floor(n + 1e-9), m = Math.round((n - h) * 60); if (m === 60) { h++; m = 0; } return h + ' h' + (m ? ' ' + m + ' min' : ''); }
  function nota(tipo, b, x) { return '<div class="note ' + tipo + '"><b>' + b + '</b> <span>' + x + '</span></div>'; }
  function nocturnas(a, b) { /* horas entre las 22:00 y las 6:00 dentro del intervalo [a, b) medido en horas desde el lunes a las 0:00 */
    var t = 0;
    for (var d = -1; d <= 8; d++) { var ini = d * 24 + 22, fin = ini + 8; t += Math.max(0, Math.min(b, fin) - Math.max(a, ini)); }
    return t;
  }

  var vistas = {
    turnos: function (R) {
      var filas = (R.turnos || []).map(function (r) {
        var di = DIAS.indexOf(r && r.dia), e = hora(r && r.ent), s = hora(r && r.sal);
        if (di < 0 || !isFinite(e) || !isFinite(s)) return null;
        var a = di * 24 + e, b = di * 24 + s; if (b <= a) b += 24;
        return { dia: r.dia, a: a, b: b, dur: b - a };
      }).filter(Boolean).sort(function (x, y) { return x.a - y.a; });
      if (!filas.length) return nota('t', 'Comprobador de turnos.', 'Elige el día y escribe la hora de entrada y de salida de cada turno (por ejemplo 22:00 y 8:00). Deja fuera los días libres.');
      var total = 0, noct = 0, avisos = [], huecoMax = 0, html = '<div class="tw"><table class="escala"><thead><tr><th>Turno</th><th>Horas</th><th>Nocturnas</th><th>Descanso hasta el siguiente</th></tr></thead><tbody>';
      filas.forEach(function (f, i) {
        var n = nocturnas(f.a, f.b), sig = filas[i + 1], desc = sig ? sig.a - f.b : (7 * 24 + filas[0].a) - f.b;
        total += f.dur; noct += n; huecoMax = Math.max(huecoMax, desc);
        if (f.dur > 9) avisos.push(f.dia + ': ' + hm(f.dur) + ' seguidas. Más de 9 horas ordinarias al día solo es posible si el convenio o un acuerdo con la representación del personal lo prevén.');
        if (desc < 0) avisos.push(f.dia + ': el turno se solapa con el siguiente. Revisa las horas.');
        else if (desc < 12) avisos.push(f.dia + ': solo ' + hm(desc) + ' de descanso hasta el siguiente turno. Entre jornadas deben pasar al menos 12 horas.');
        html += '<tr><td>' + f.dia + '</td><td>' + hm(f.dur) + '</td><td>' + (n ? hm(n) : '—') + '</td><td>' + (desc >= 0 ? hm(desc) + (sig ? '' : ' (hasta el primero de la semana siguiente)') : 'solapa') + '</td></tr>';
      });
      html += '</tbody></table></div>';
      html += '<div class="tw"><table class="escala"><tbody><tr><td>Horas en la semana</td><td style="text-align:right"><b>' + hm(total) + '</b></td></tr><tr><td>Horas nocturnas (de 22:00 a 6:00)</td><td style="text-align:right">' + hm(noct) + '</td></tr><tr><td>Descanso continuado más largo</td><td style="text-align:right">' + hm(huecoMax) + '</td></tr></tbody></table></div>';
      if (total > 40) avisos.push('Esta semana suma ' + hm(total) + '. La jornada máxima es de 40 horas semanales de promedio en cómputo anual: puede haber semanas más largas si se compensan con otras más cortas, según el convenio o el calendario pactado.');
      if (huecoMax < 36) avisos.push('No hay ningún descanso de día y medio seguido (36 horas). El descanso semanal mínimo es de día y medio, acumulable por periodos de hasta catorce días.');
      if (noct >= 3 * filas.length && filas.length) avisos.push('Casi todo el horario es nocturno: si es habitual, eres trabajador o trabajadora nocturna y tu jornada no puede pasar de 8 horas diarias de promedio en un periodo de quince días. Además, tienes derecho a una evaluación gratuita de tu salud.');
      html += avisos.length ? avisos.map(function (a) { return nota('warn', 'Revisa.', a); }).join('') : nota('ok', 'Dentro de los límites generales.', 'Este cuadrante respeta los límites del Estatuto que comprueba esta calculadora. El convenio puede mejorar estas condiciones.');
      return html;
    }
  };

  window.CDATOS = {
    id: 'fol-relacion-laboral',
    modulo: { k: 'fol', nombre: 'FOL', largo: 'Formación y Orientación Laboral', color: '#8C2A4E', dark: '#6B1F3B', t: '#F6E6EC', t2: '#EDD0DB' },
    ud: { n: 2, t: 'La relación laboral', tab: 'aprende' },
    titulo: 'Tema interactivo: tus derechos en el trabajo, norma a norma',
    tipo: 'Tema interactivo',
    icono: 'scale',
    lema: 'Aprende a buscar tus derechos donde están escritos: en la Constitución, en las normas europeas, en el Estatuto de los Trabajadores y en tu convenio. Y comprueba si un cuadrante de turnos es legal.',
    ra: { n: 5, x: 'CT 5: Interpretar el marco legal del trabajo y distinguir los derechos y obligaciones que se derivan de las relaciones laborales.' },
    ce: [
      { l: '5.1', x: 'Emplear las fuentes básicas de información del derecho laboral (Constitución, Estatuto de los trabajadores, Directivas de la Unión Europea, convenio colectivo) distinguiendo los derechos y las obligaciones que le incumben.' }
    ],
    entrega: {
      t: 'Tu dosier de derechos en PDF',
      x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Incluye tus búsquedas en el Estatuto y en el convenio, tu análisis de un cuadrante de turnos y los casos resueltos.'
    },
    privacidad: 'No escribas datos personales tuyos ni de tu familia. Los casos son ficticios.',

    pasos: [
      /* ---------------- PASO 1 ---------------- */
      {
        id: 'relacion', t: '¿Cuándo hay relación laboral?', d: 'Las notas que la definen, las relaciones especiales y las excluidas.', ce: ['5.1'], tiempo: '1 sesión',
        bloques: [
          { t: 'p', x: 'Hay <b>relación laboral</b> cuando una persona trabaja de forma <b>voluntaria</b>, <b>personal</b> (no puede mandar a otra en su lugar), <b>retribuida</b>, <b>por cuenta ajena</b> (lo que produce es para la empresa, que asume el riesgo) y <b>dependiente</b> (dentro de la organización y bajo la dirección de la empresa). Si se dan las cinco notas, se aplica el derecho del trabajo, aunque el papel firmado diga otra cosa.' },
          { t: 'tabla', cab: ['Tipo', 'Ejemplos'], filas: [
            ['Relaciones laborales especiales', 'Tienen normas propias: personal del servicio del hogar familiar, deportistas profesionales, artistas, personas con discapacidad en centros especiales de empleo, residentes sanitarios en formación (MIR, EIR…), alta dirección.'],
            ['Relaciones excluidas', 'No son laborales: personal funcionario y estatutario, trabajos de amistad, benevolencia o buena vecindad, trabajos familiares (salvo que se demuestre que hay contrato), consejeros de sociedades, personas autónomas que trabajan para sí mismas.']
          ] },
          { t: 'nota', tipo: 'info', b: 'En sanidad conviven dos mundos.', x: 'En los hospitales y centros de salud del Servicio Andaluz de Salud, el personal TCAE es <b>personal estatutario</b>: se rige por el Estatuto Marco del personal estatutario de los servicios de salud, no por el Estatuto de los Trabajadores. En una clínica, una residencia o una empresa de ayuda a domicilio privadas, la relación es <b>laboral</b>: Estatuto de los Trabajadores, convenio colectivo y contrato.' },
          { t: 'act', id: 'notas', h: '¿Es una relación laboral?', ce: ['5.1'], modo: 'Individual o en pareja · 15 min',
            campos: [
              { k: 'clas_rel', t: 'clas', cats: ['Laboral común', 'Laboral especial', 'Excluida'], items: [
                { x: 'Marta, TCAE, trabaja en una residencia privada con horario y uniforme de la empresa.', ok: 0, fb: 'Se dan las cinco notas.' },
                { x: 'Iván cuida cada tarde a la madre de su vecina por amistad, sin cobrar.', ok: 2, fb: 'Benevolencia o buena vecindad.' },
                { x: 'Rosa trabaja como empleada del hogar cuidando a una persona mayor en su casa.', ok: 1, fb: 'Servicio del hogar familiar.' },
                { x: 'Luis es TCAE con plaza fija en un hospital del SAS.', ok: 2, fb: 'Personal estatutario: tiene su propio régimen.' },
                { x: 'Una clínica obliga a Ana a darse de alta como autónoma, pero le fija horario, turnos y material.', ok: 0, fb: 'Es un «falso autónomo»: se dan las notas de la relación laboral.' }
              ] },
              { k: 'falso', t: 'area', l: '¿Por qué crees que una empresa obligaría a alguien a ser «falso autónomo»? ¿Qué pierde la persona trabajadora?', rows: 4, min: 50 }
            ] }
        ]
      },
      /* ---------------- PASO 2 ---------------- */
      {
        id: 'fuentes', t: 'Dónde están escritos tus derechos', d: 'Las fuentes del derecho del trabajo y cómo se aplican.', ce: ['5.1'], tiempo: '1 o 2 sesiones',
        bloques: [
          { t: 'tabla', cab: ['Fuente', 'Qué es', 'Ejemplo'], filas: [
            ['Constitución Española', 'La norma superior. Recoge derechos básicos.', 'Derecho al trabajo, a una remuneración suficiente, a la libre sindicación, a la huelga, a la negociación colectiva.'],
            ['Normas de la Unión Europea', 'Los reglamentos se aplican directamente; las directivas obligan a España a adaptar sus leyes.', 'Directivas sobre tiempo de trabajo, igualdad, seguridad y salud o condiciones laborales transparentes y previsibles.'],
            ['Convenios de la OIT', 'Tratados internacionales firmados por España.', 'Convenios sobre trabajo forzoso, igualdad de remuneración, seguridad y salud.'],
            ['Leyes y reglamentos', 'Aprobadas por las Cortes y el Gobierno.', 'Estatuto de los Trabajadores, Ley de Prevención de Riesgos Laborales, Ley General de la Seguridad Social.'],
            ['Convenio colectivo', 'Acuerdo entre la representación del personal y la empresa o las asociaciones empresariales.', 'Salario de cada categoría, complementos, jornada anual, turnos, permisos que mejoran la ley.'],
            ['Contrato de trabajo', 'Acuerdo entre tú y la empresa.', 'Puede mejorar el convenio, pero nunca empeorarlo.'],
            ['Costumbre local y profesional', 'Usos de un lugar y una profesión.', 'Solo se aplica si no hay norma ni pacto.']
          ] },
          { t: 'claves', items: [
            { ic: 'shield', b: 'Norma mínima', p: 'Cada norma fija un mínimo que la de abajo puede mejorar, no empeorar.' },
            { ic: 'scale', b: 'Norma más favorable', p: 'Si dos normas regulan lo mismo, se aplica la más favorable a la persona trabajadora, valorada en conjunto.' },
            { ic: 'star', b: 'Condición más beneficiosa', p: 'Lo que la empresa te ha reconocido de forma voluntaria y mantenida no te lo puede quitar sin más.' },
            { ic: 'warn', b: 'Irrenunciabilidad', p: 'No puedes renunciar a derechos que te reconoce la ley o el convenio, aunque firmes que renuncias.' }
          ] },
          { t: 'links', items: [
            { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430', x: 'Estatuto de los Trabajadores, texto consolidado (BOE)' },
            { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229', x: 'Constitución Española (BOE)' },
            { u: 'https://www.boe.es/biblioteca_juridica/codigos/codigo.php?id=93', x: 'Código Laboral y de la Seguridad Social (BOE): todas las normas laborales reunidas' }
          ] },
          { t: 'act', id: 'busca', h: 'Busca en las fuentes', ce: ['5.1'], modo: 'Individual o en pareja · 30 min',
            x: '<p>Abre el Estatuto de los Trabajadores consolidado del enlace anterior y usa el buscador del navegador (Ctrl + F o Cmd + F) con las palabras clave que te damos. Escribe la respuesta con tus palabras y la fuente.</p>',
            campos: [
              { k: 'b_vac', t: 'area', l: 'Palabra clave: «vacaciones». ¿Cuántos días de vacaciones tienes como mínimo y se pueden cambiar por dinero?', rows: 2, min: 25 },
              { k: 'b_prueba', t: 'area', l: 'Palabra clave: «periodo de prueba». ¿Debe pactarse por escrito? ¿Quién puede terminar el contrato durante la prueba?', rows: 2, min: 25 },
              { k: 'b_igual', t: 'area', l: 'Busca en la Constitución «remuneración suficiente». ¿Qué derecho reconoce y a quién?', rows: 2, min: 25 },
              { k: 'clas_fuente', t: 'clas', cats: ['Constitución', 'Directiva de la UE', 'Estatuto de los Trabajadores', 'Convenio colectivo', 'Contrato'], items: [
                { x: 'El derecho de huelga de las personas trabajadoras.', ok: 0, fb: 'Es un derecho fundamental.' },
                { x: 'Una norma europea que obliga a los países a fijar descansos mínimos diarios y semanales.', ok: 1, fb: 'Tiempo de trabajo: directiva.' },
                { x: 'El mínimo de 12 horas de descanso entre jornadas.', ok: 2, fb: 'La ley española.' },
                { x: 'El importe del plus de nocturnidad de las TCAE de las residencias de tu provincia.', ok: 3, fb: 'Las cuantías las fija el convenio.' },
                { x: 'Que trabajarás solo de mañana en la unidad de pediatría de una clínica.', ok: 4, fb: 'Pacto individual.' }
              ] }
            ] },
          { t: 'act', id: 'convenio', h: 'Tu convenio colectivo', ce: ['5.1'], modo: 'En pareja · 30 min',
            x: '<p>Las personas TCAE del sector privado suelen estar en el convenio de <b>atención a personas dependientes</b> (residencias, centros de día, ayuda a domicilio) o en el de <b>sanidad privada</b> (clínicas y hospitales). Busca uno de ellos en el Registro de convenios colectivos (REGCON), en el BOE o en el boletín oficial de tu provincia.</p>',
            campos: [
              { k: 'c_nom', t: 'texto', l: 'Nombre del convenio y ámbito (estatal, autonómico o provincial)' },
              { k: 'c_vig', t: 'texto', l: 'Vigencia (desde cuándo y hasta cuándo)' },
              { k: 'c_cat', t: 'area', l: '¿En qué grupo o categoría está la persona TCAE y qué salario base tiene?', rows: 2, min: 20 },
              { k: 'c_jor', t: 'area', l: '¿Cuál es la jornada anual o semanal? ¿Mejora las 40 horas de la ley?', rows: 2, min: 20 },
              { k: 'c_mej', t: 'area', l: 'Encuentra un permiso o un complemento que mejore lo que dice la ley y explícalo.', rows: 3, min: 30 }
            ] }
        ]
      },
      /* ---------------- PASO 3 ---------------- */
      {
        id: 'derechos', t: 'Derechos y deberes', d: 'Lo que tú puedes exigir y lo que la empresa puede pedirte.', ce: ['5.1'], tiempo: '1 sesión',
        bloques: [
          { t: 'tabla', cab: ['Derechos de la persona trabajadora', 'Deberes de la persona trabajadora'], filas: [
            ['Ocupación efectiva y promoción y formación en el trabajo', 'Cumplir las obligaciones del puesto con buena fe y diligencia'],
            ['No ser discriminada y ser tratada con igualdad', 'Cumplir las medidas de seguridad y salud'],
            ['Integridad física y una política de seguridad y salud', 'Cumplir las órdenes de la empresa en el ejercicio regular de su poder de dirección'],
            ['Intimidad, dignidad y protección frente al acoso', 'No competir con la empresa'],
            ['Cobrar puntualmente el salario', 'Contribuir a mejorar la productividad'],
            ['Libre sindicación, negociación colectiva, huelga, reunión e información y consulta', 'Guardar secreto profesional (en sanidad, además, la confidencialidad de los datos de los pacientes)']
          ] },
          { t: 'p', x: 'La empresa tiene <b>poder de dirección</b> (organiza el trabajo y da órdenes), de <b>control</b> (puede vigilar que se cumplan, respetando tu dignidad e intimidad) y <b>disciplinario</b> (puede sancionar faltas según el convenio). Sus límites son la ley, el convenio y tus derechos fundamentales.' },
          { t: 'act', id: 'casos_der', h: 'Casos de derechos y deberes', ce: ['5.1'], modo: 'En pareja · 20 min',
            campos: [
              { k: 'test_der', t: 'test', items: [
                { q: 'La residencia instala cámaras en los baños del personal «por seguridad».', ops: ['Es legal: es su centro', 'No: vulnera la intimidad', 'Es legal si avisa', 'Solo si lo decide la dirección'], ok: 1, fb: 'Nunca en vestuarios, baños o zonas de descanso.' },
                { q: 'Una TCAE comenta en redes la enfermedad de un residente con su nombre.', ops: ['Es libertad de expresión', 'Incumple el secreto profesional y la protección de datos', 'No pasa nada si lo borra', 'Solo es falta si el residente se queja'], ok: 1, fb: 'Puede ser una falta muy grave.' },
                { q: 'La empresa ordena a una TCAE vigilar el comedor un día que falta personal.', ops: ['Puede negarse siempre', 'Debe obedecer si la orden es regular y respeta su dignidad y su grupo profesional', 'Puede exigir el doble de salario', 'Debe pedirlo por escrito al sindicato'], ok: 1, fb: 'Poder de dirección con límites.' },
                { q: 'Un compañero hace bromas sexuales continuas a una compañera, que le ha pedido que pare.', ops: ['Son bromas', 'Es acoso sexual y la empresa debe actuar con su protocolo', 'Es un asunto privado', 'Solo es grave si hay testigos'], ok: 1, fb: 'La empresa debe tener un protocolo frente al acoso.' }
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 4 ---------------- */
      {
        id: 'jornada', t: 'Jornada, turnos y descansos', d: 'Los límites del tiempo de trabajo y un comprobador de cuadrantes.', ce: ['5.1'], tiempo: '1 o 2 sesiones',
        bloques: [
          { t: 'tabla', cab: ['Tema', 'Lo que dice el Estatuto de los Trabajadores', 'El convenio puede…'], filas: [
            ['Jornada máxima', '40 horas semanales de trabajo efectivo de promedio en cómputo anual.', 'Fijar menos horas.'],
            ['Jornada diaria', 'Máximo 9 horas ordinarias al día. Las personas menores de 18 años, 8 horas.', 'Fijar otra distribución (por ejemplo, turnos de 12 horas) respetando el descanso entre jornadas.'],
            ['Descanso entre jornadas', 'Al menos 12 horas entre el final de una jornada y el comienzo de la siguiente.', 'Regímenes especiales en algunos sectores.'],
            ['Pausa', 'Si la jornada continuada pasa de 6 horas, al menos 15 minutos de descanso.', 'Fijar más tiempo y si se considera trabajo efectivo.'],
            ['Descanso semanal', 'Día y medio ininterrumpido, acumulable por periodos de hasta 14 días.', 'Mejorarlo.'],
            ['Trabajo nocturno', 'El realizado entre las 22:00 y las 6:00. Quien trabaja de noche de forma habitual no puede pasar de 8 horas diarias de promedio en quince días ni hacer horas extra.', 'Fijar un plus de nocturnidad.'],
            ['Trabajo a turnos', 'Nadie debe estar en el turno de noche más de dos semanas seguidas, salvo que lo elija.', 'Organizar la rotación.'],
            ['Horas extraordinarias', 'Las que superan la jornada máxima. Voluntarias salvo pacto; como máximo 80 al año; se pagan (nunca por debajo de la hora ordinaria) o se compensan con descanso.', 'Fijar su precio o la compensación.'],
            ['Registro de jornada', 'La empresa debe registrar cada día la hora de entrada y de salida y conservarlo cuatro años.', 'Organizar cómo se registra.']
          ] },
          { t: 'nota', tipo: 'warn', b: 'En sanidad, ojo con las horas extra.', x: 'Las horas que se hacen para prevenir o reparar daños urgentes (por ejemplo, atender una emergencia) no cuentan para el límite de 80, aunque se pagan o compensan igual.' },
          { t: 'act', id: 'cuadrante', h: 'Comprueba un cuadrante de turnos', ce: ['5.1'], modo: 'Individual · 25 min',
            x: '<p>Copia una semana de un cuadrante real o inventado de una residencia o una planta (por ejemplo, el de tus prácticas) y comprueba si respeta los límites generales.</p>',
            campos: [
              { k: 'turnos', t: 'filas', l: 'Tus turnos de la semana', item: 'Turno', min: 3, max: 7,
                cols: [
                  { k: 'dia', l: 'Día', t: 'sel', ops: DIAS },
                  { k: 'ent', l: 'Entrada', ph: 'Ej.: 22:00' },
                  { k: 'sal', l: 'Salida', ph: 'Ej.: 8:00' }
                ] }
            ] },
          { t: 'vista', v: 'turnos', doc: true },
          { t: 'act', id: 'cuadrante2', h: 'Tu conclusión', ce: ['5.1'], modo: 'Individual · 10 min',
            campos: [
              { k: 'concl', t: 'area', l: '¿Es legal el cuadrante? Si no lo es, ¿qué cambiarías? ¿Qué tendrías que mirar en el convenio para estar segura o seguro?', rows: 4, min: 50 }
            ] }
        ]
      },
      /* ---------------- PASO 5 ---------------- */
      {
        id: 'permisos', t: 'Vacaciones, festivos y permisos', d: 'Los permisos retribuidos y las reducciones de jornada para cuidar.', ce: ['5.1'], tiempo: '1 sesión',
        bloques: [
          { t: 'tabla', cab: ['Situación', 'Tiempo', 'Notas'], filas: [
            ['Vacaciones', 'Mínimo 30 días naturales al año', 'No se pueden cambiar por dinero, salvo en el finiquito si no se han disfrutado. Se conocen con dos meses de antelación.'],
            ['Festivos', 'Máximo 14 al año, 2 locales', 'Retribuidos y no recuperables.'],
            ['Matrimonio o registro de pareja de hecho', '15 días naturales', ''],
            ['Accidente o enfermedad grave, hospitalización o intervención con reposo de familiares hasta segundo grado o de quien conviva contigo y necesite tu cuidado', '5 días', ''],
            ['Fallecimiento del cónyuge, pareja de hecho o familiares de primer grado por consanguinidad (padres, hijos)', '10 días laborables', 'Se pueden empezar dentro de las cuatro semanas siguientes.'],
            ['Fallecimiento de familiares de primer grado por afinidad o de segundo grado', '3 días laborables (5 si hay desplazamiento)', ''],
            ['Traslado de domicilio', '1 día', ''],
            ['Deber público (votar, formar parte de una mesa electoral, un juicio…)', 'El tiempo indispensable', ''],
            ['Exámenes prenatales y preparación al parto', 'El tiempo indispensable', 'Si coinciden con la jornada.'],
            ['Imposibilidad de llegar al trabajo por una catástrofe o un riesgo grave', 'Hasta 4 días', 'Puede prolongarse mientras dure la situación.']
          ] },
          { t: 'tabla', cab: ['Para cuidar', 'Qué permite'], filas: [
            ['Cuidado del lactante', '1 hora diaria (o dos fracciones, o media hora menos de jornada, o acumularla en días) hasta que el bebé cumpla 9 meses.'],
            ['Guarda legal', 'Reducir la jornada entre un octavo y la mitad, con reducción proporcional del salario, para cuidar a menores de 12 años, a personas con discapacidad o a familiares que no pueden valerse por sí mismos.'],
            ['Permiso parental', 'Hasta 8 semanas para cuidar a un hijo o hija hasta que cumpla 8 años.'],
            ['Adaptación de jornada', 'Pedir cambios de horario, de turno o trabajo a distancia para conciliar; la empresa debe negociar y responder de forma motivada.']
          ] },
          { t: 'act', id: 'permisos_c', h: '¿Qué le corresponde?', ce: ['5.1'], modo: 'En pareja · 20 min',
            campos: [
              { k: 'test_perm', t: 'test', items: [
                { q: 'Fallece el padre de Inés, TCAE en una clínica de Jaén, que vivía en la misma ciudad.', ops: ['2 días', '3 días laborables', '10 días laborables', '15 días naturales'], ok: 2, fb: 'Primer grado por consanguinidad.' },
                { q: 'Operan a la abuela de Pablo y necesita reposo en casa.', ops: ['Nada', '1 día', '5 días', '10 días'], ok: 2, fb: 'Segundo grado de consanguinidad con reposo domiciliario.' },
                { q: 'Sara se casa en junio.', ops: ['5 días', '10 días laborables', '15 días naturales', '30 días'], ok: 2, fb: 'Matrimonio o registro de pareja de hecho.' },
                { q: 'La empresa ofrece a Luis cobrar sus vacaciones en lugar de disfrutarlas.', ops: ['Puede aceptar', 'No: las vacaciones no se cambian por dinero mientras dura el contrato', 'Solo la mitad', 'Si lo pone el convenio'], ok: 1, fb: 'Solo se pagan en la liquidación si no se pudieron disfrutar.' },
                { q: 'Elena quiere reducir su jornada para cuidar a su hijo de 5 años.', ops: ['No puede', 'Puede reducir entre un octavo y la mitad, con menos salario', 'Puede reducirla sin perder salario', 'Solo si la empresa quiere'], ok: 1, fb: 'Reducción por guarda legal.' }
              ] },
              { k: 'conven', t: 'area', l: 'Compara: ¿tu convenio del paso 2 mejora alguno de estos permisos? Escribe cuál y cómo.', rows: 3, min: 30 }
            ] }
        ]
      },
      /* ---------------- PASO 6 ---------------- */
      {
        id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas y tu autoevaluación.', ce: ['5.1'], tiempo: '20 min',
        bloques: [
          { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['5.1'], modo: 'Individual · 15 min',
            campos: [
              { k: 'test', t: 'test', items: [
                { q: '¿Cuál de estas notas NO es necesaria para que haya relación laboral?', ops: ['Voluntariedad', 'Dependencia', 'Contrato por escrito', 'Retribución'], ok: 2, fb: 'El contrato puede ser verbal.' },
                { q: 'El personal TCAE con plaza en el SAS es…', ops: ['Personal laboral común', 'Personal estatutario', 'Autónomo', 'Relación especial del hogar'], ok: 1, fb: 'Tiene su propio Estatuto Marco.' },
                { q: 'Una directiva de la Unión Europea…', ops: ['Se aplica directamente', 'Obliga a España a adaptar sus leyes', 'Solo vale en Bruselas', 'Está por debajo del convenio'], ok: 1, fb: 'Se transpone con una ley española.' },
                { q: 'Tu contrato dice que tienes 25 días de vacaciones.', ops: ['Es válido', 'Esa cláusula es nula: tienes al menos 30 días naturales', 'Es válido si lo firmaste', 'Depende del jefe'], ok: 1, fb: 'El contrato no puede empeorar la ley.' },
                { q: 'El principio de irrenunciabilidad significa que…', ops: ['La empresa no puede renunciar a despedir', 'No puedes renunciar a derechos legales o del convenio', 'No puedes dimitir', 'El convenio no se puede cambiar'], ok: 1, fb: 'Aunque firmes la renuncia.' },
                { q: 'Entre el final de un turno y el comienzo del siguiente deben pasar al menos…', ops: ['8 horas', '10 horas', '12 horas', '24 horas'], ok: 2, fb: 'Descanso entre jornadas.' },
                { q: 'Se considera trabajo nocturno el realizado entre…', ops: ['20:00 y 8:00', '22:00 y 6:00', '0:00 y 7:00', '21:00 y 5:00'], ok: 1, fb: 'Ocho horas de franja.' },
                { q: 'El número máximo de horas extraordinarias al año es…', ops: ['40', '60', '80', 'No hay límite'], ok: 2, fb: 'Sin contar las de fuerza mayor.' },
                { q: 'Por el fallecimiento de una abuela tienes…', ops: ['1 día', '3 días laborables (5 si hay desplazamiento)', '10 días laborables', 'Nada'], ok: 1, fb: 'Segundo grado de consanguinidad.' },
                { q: 'El importe del plus de nocturnidad lo encontrarás en…', ops: ['La Constitución', 'El Estatuto de los Trabajadores', 'El convenio colectivo', 'Una directiva'], ok: 2, fb: 'Las cuantías las fija el convenio.' }
              ] }
            ] },
          { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['5.1'], modo: 'Individual · 5 min',
            campos: [
              { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
                { c: 'Relación laboral', d: ['Conozco el concepto', 'Distingo sus notas', 'Clasifico casos reales', 'Además, detecto falsos autónomos'] },
                { c: 'Fuentes y principios', d: ['Nombro alguna fuente', 'Las ordeno', 'Busco en el Estatuto y en el convenio', 'Además, aplico la norma más favorable'] },
                { c: 'Derechos y deberes', d: ['Nombro algunos', 'Los distingo', 'Resuelvo casos', 'Además, explico los límites del poder de la empresa'] },
                { c: 'Tiempo de trabajo y permisos', d: ['Conozco algunos límites', 'Los aplico con ayuda', 'Compruebo un cuadrante y resuelvo casos', 'Además, comparo la ley con mi convenio'] }
              ] }
            ] }
        ]
      }
    ],

    vistas: vistas,
    fuentes: [
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430', x: 'Estatuto de los Trabajadores, texto consolidado (BOE)', d: 'jornada, descansos, vacaciones, permisos, derechos y deberes' },
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229', x: 'Constitución Española (BOE)', d: 'derechos laborales básicos' },
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2003-23101', x: 'Estatuto Marco del personal estatutario de los servicios de salud (BOE)', d: 'personal estatutario' },
      { u: 'https://www.boe.es/biblioteca_juridica/codigos/codigo.php?id=93', x: 'Código Laboral y de la Seguridad Social (BOE)', d: 'normas laborales reunidas' },
      { u: 'https://expinterweb.mites.gob.es/regcon/', x: 'REGCON, Registro de convenios colectivos (Ministerio de Trabajo y Economía Social)', d: 'buscar el convenio aplicable' }
    ],
    docente: '<p>Tema interactivo de FOL (1.º Cuidados Auxiliares de Enfermería) para el criterio 5.1 en la UD 2. Sigue los contenidos de la programación: relación laboral, relaciones especiales y excluidas, fuentes, derechos y deberes, jornada, descansos, vacaciones, permisos y personal estatutario del SAS frente a personal laboral de la sanidad privada.</p><p>Las cifras se han comprobado en el Estatuto de los Trabajadores consolidado del BOE en diciembre de 2026, incluidos los permisos reformados en noviembre de 2026 (por ejemplo, el de duelo). Conviene revisarlas cada curso.</p><p>El comprobador de turnos solo aplica los límites generales del Estatuto (9 horas, 12 horas entre jornadas, 40 horas de promedio, día y medio de descanso, trabajo nocturno). El convenio puede fijar otra distribución, por ejemplo turnos de 12 horas.</p>'
  };
})();
