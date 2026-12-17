/* Tema interactivo · FOL (1.º Cuidados Auxiliares de Enfermería) · UD 3 «El contrato de trabajo»
   CT 3 (criterio 3.1) y CT 5 (criterio 5.1). Contenidos de la programación didáctica de FOL.
   Incluye dos calculadoras: periodo de prueba máximo y encadenamiento de contratos temporales.
   Cifras comprobadas en el Estatuto de los Trabajadores consolidado del BOE en diciembre de 2026 (incluida la reforma del periodo de prueba de noviembre de 2026).
   Textos, casos y actividades originales. Personas y centros ficticios.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
(function () {
  function nota(tipo, b, x) { return '<div class="note ' + tipo + '"><b>' + b + '</b> <span>' + x + '</span></div>'; }
  function tabla(filas) {
    return '<div class="tw"><table class="escala"><tbody>' + filas.map(function (f) {
      return '<tr><td>' + f[0] + '</td><td style="text-align:right">' + (f[2] ? '<b>' + f[1] + '</b>' : f[1]) + '</td></tr>';
    }).join('') + '</tbody></table></div>';
  }
  function num(x) { var n = parseFloat(String(x == null ? '' : x).replace(',', '.')); return isFinite(n) ? n : NaN; }
  function fecha(x) {
    var m = String(x || '').trim().match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
    if (!m) return null;
    var d = new Date(Date.UTC(+m[3], +m[2] - 1, +m[1]));
    return d.getUTCDate() === +m[1] ? d : null;
  }
  function f2s(d) { return ('0' + d.getUTCDate()).slice(-2) + '/' + ('0' + (d.getUTCMonth() + 1)).slice(-2) + '/' + d.getUTCFullYear(); }
  function masMeses(d, n) { var r = new Date(d.getTime()); r.setUTCMonth(r.getUTCMonth() + n); return r; }
  var DIA = 86400000;

  var vistas = {
    prueba: function (R) {
      var tipo = R.pp_tipo, tit = R.pp_tit, peq = R.pp_peq, dur = num(R.pp_dur), antes = R.pp_antes;
      if (!tipo) return nota('t', 'Calculadora.', 'Elige el tipo de contrato y responde a las preguntas para ver el periodo de prueba máximo que permite la ley.');
      if (antes === 'Sí') return nota('warn', 'Sin periodo de prueba.', 'Es nulo el pacto de prueba si ya hiciste las mismas funciones antes en esa empresa, con cualquier tipo de contrato.');
      if (tipo === 'Formación en alternancia') return nota('warn', 'Sin periodo de prueba.', 'En el contrato de formación en alternancia no se puede pactar periodo de prueba.');
      var max, txt;
      if (tipo === 'Obtención de práctica profesional') { max = 1; txt = '1 mes, salvo que el convenio diga otra cosa.'; }
      else if (tipo === 'Indefinido' || tipo === 'Fijo-discontinuo') {
        if (!tit) return nota('t', 'Falta un dato.', 'Indica si el puesto es de técnico o técnica titulada según el convenio.');
        if (tit === 'Sí') { max = 6; txt = '6 meses.'; }
        else if (peq === 'Sí') { max = 3; txt = '3 meses (empresa de menos de 25 personas).'; }
        else if (peq === 'No') { max = 2; txt = '2 meses.'; }
        else return nota('t', 'Falta un dato.', 'Indica si la empresa tiene menos de 25 personas en plantilla.');
      } else {
        if (!(dur > 0)) return nota('t', 'Falta un dato.', 'Escribe la duración del contrato temporal en meses.');
        if (dur >= 6) { max = 1; txt = '1 mes (contrato temporal de 6 meses o más).'; }
        else { max = dur / 6; txt = 'Unos ' + Math.floor(30 * dur / 6) + ' días: la prueba se reduce en proporción a la duración del contrato (1 mes por cada 6 meses).'; }
      }
      return tabla([['Periodo de prueba máximo según el Estatuto', txt, true]]) +
        nota('info', 'Recuerda.', 'Debe pactarse por escrito. El convenio puede fijar un periodo más corto, y solo puede fijar uno más largo si lo justifica. Durante la prueba tienes todos los derechos del puesto; cualquiera de las partes puede terminar el contrato sin preaviso ni indemnización, pero nunca por razón de embarazo.');
    },
    encadena: function (R) {
      var cs = (R.contr || []).map(function (r) {
        var a = fecha(r && r.ini), b = fecha(r && r.fin);
        return a && b && b >= a ? { a: a, b: b, tipo: r.tipo || '', dias: Math.round((b - a) / DIA) + 1 } : null;
      }).filter(Boolean).sort(function (x, y) { return x.a - y.a; });
      if (!cs.length) return nota('t', 'Calculadora.', 'Escribe las fechas de inicio y fin de cada contrato con el formato dd/mm/aaaa y elige su tipo.');
      var fin = cs.reduce(function (m, c) { return c.b > m ? c.b : m; }, cs[0].b), ini24 = masMeses(fin, -24);
      var cp = cs.filter(function (c) { return /circunstancias/.test(c.tipo); });
      var dias = cp.reduce(function (s, c) { var a = c.a > ini24 ? c.a : ini24; return s + (c.b >= a ? Math.round((c.b - a) / DIA) + 1 : 0); }, 0);
      var lim18 = Math.round((masMeses(ini24, 18) - ini24) / DIA);
      var h = tabla([
        ['Periodo analizado (24 meses hasta el último contrato)', f2s(ini24) + ' – ' + f2s(fin)],
        ['Contratos por circunstancias de la producción en ese periodo', String(cp.length)],
        ['Días trabajados con esos contratos', dias + ' días (el límite de 18 meses son unos ' + lim18 + ' días)', true]
      ]);
      var largos = cp.filter(function (c) { return masMeses(c.a, 6) <= c.b; });
      if (largos.length) h += nota('warn', 'Contrato demasiado largo.', 'Hay ' + (largos.length === 1 ? 'un contrato' : largos.length + ' contratos') + ' por circunstancias de la producción de más de 6 meses. Solo es legal si un convenio sectorial lo amplía hasta un año; si no, la persona es fija.');
      if (cp.length >= 2 && dias > lim18) h += nota('ok', 'Adquiere la condición de fija.', 'Más de 18 meses en un periodo de 24 con dos o más contratos por circunstancias de la producción en la misma empresa o grupo: la ley la convierte en persona trabajadora fija.');
      else h += nota('info', 'Todavía no se alcanza el límite.', 'Para pasar a fija por encadenamiento hacen falta dos o más contratos por circunstancias de la producción que sumen más de 18 meses en 24. Los contratos de sustitución no cuentan para este límite.');
      return h;
    }
  };

  window.CDATOS = {
    id: 'fol-contratos',
    modulo: { k: 'fol', nombre: 'FOL', largo: 'Formación y Orientación Laboral', color: '#8C2A4E', dark: '#6B1F3B', t: '#F6E6EC', t2: '#EDD0DB' },
    ud: { n: 3, t: 'El contrato de trabajo', tab: 'aprende' },
    titulo: 'Tema interactivo: firma con cabeza, el contrato de trabajo',
    tipo: 'Tema interactivo',
    icono: 'brief',
    lema: 'Antes de firmar, entiende qué firmas: quién puede contratar, qué debe constar por escrito, cuánto puede durar la prueba, qué contrato corresponde a cada situación de la sanidad y cuándo un contrato temporal se convierte en fijo.',
    ra: { n: '3 y 5', x: 'CT 3: Diferenciar las formas y procedimientos de inserción en la realidad laboral como trabajador por cuenta ajena o por cuenta propia. CT 5: Interpretar el marco legal del trabajo y distinguir los derechos y obligaciones que se derivan de las relaciones laborales.' },
    ce: [
      { l: '3.1', x: 'Identificar las distintas modalidades de contratación laboral existentes en su sector productivo que permite la legislación vigente.' },
      { l: '5.1', x: 'Emplear las fuentes básicas de información del derecho laboral (Constitución, Estatuto de los trabajadores, Directivas de la Unión Europea, convenio colectivo) distinguiendo los derechos y las obligaciones que le incumben.' }
    ],
    entrega: {
      t: 'Tu guía de contratos en PDF',
      x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Incluye tus cálculos del periodo de prueba y del encadenamiento, la elección de contratos para cada caso y la revisión de un contrato con errores.'
    },
    privacidad: 'No escribas datos personales reales. Las fechas y los casos pueden ser inventados.',

    pasos: [
      /* ---------------- PASO 1 ---------------- */
      {
        id: 'contrato', t: 'El contrato: quién, cómo y qué', d: 'Capacidad para contratar, forma, contenido y periodo de prueba.', ce: ['5.1'], tiempo: '1 o 2 sesiones',
        bloques: [
          { t: 'p', x: 'El <b>contrato de trabajo</b> es el acuerdo por el que una persona se compromete a trabajar para una empresa, dentro de su organización y bajo su dirección, a cambio de un salario. Lo firman la <b>persona trabajadora</b> y la <b>empresa</b> (una persona física o una sociedad).' },
          { t: 'tabla', cab: ['¿Quién puede firmar?', 'Condiciones'], filas: [
            ['Mayores de 18 años', 'Plena capacidad.'],
            ['Entre 16 y 18 años', 'Si están emancipados o con autorización de sus padres o tutores. No pueden hacer trabajo nocturno, horas extra ni trabajos insalubres o peligrosos.'],
            ['Menores de 16 años', 'Prohibido, salvo espectáculos públicos con autorización de la autoridad laboral.'],
            ['Personas extranjeras', 'Las de la Unión Europea, como las españolas. Las de otros países necesitan autorización de residencia y trabajo.']
          ] },
          { t: 'claves', items: [
            { ic: 'list', b: 'Forma', p: 'Puede ser verbal o escrito, pero deben ser por escrito los formativos, a tiempo parcial, fijos-discontinuos, de relevo y los temporales de más de cuatro semanas, entre otros. Si falta el escrito obligatorio, se presume indefinido y a jornada completa. Cualquiera de las partes puede exigir que se haga por escrito.' },
            { ic: 'check', b: 'Contenido', p: 'Datos de las partes, fecha de inicio y duración, grupo profesional y funciones, centro de trabajo, jornada y horario, salario, vacaciones, periodo de prueba si lo hay y convenio aplicable.' },
            { ic: 'users', b: 'Control', p: 'La empresa comunica el contrato al servicio público de empleo en los 10 días siguientes y entrega una copia básica a la representación del personal.' }
          ] },
          { t: 'h', x: 'El periodo de prueba' },
          { t: 'p', x: 'Es un tiempo, pactado por escrito, en el que ambas partes comprueban si la relación funciona. Durante la prueba cualquiera puede terminar el contrato sin preaviso ni indemnización. La reforma de noviembre de 2026 lo ha limitado más en los contratos temporales.' },
          { t: 'act', id: 'pp', h: 'Calcula el periodo de prueba máximo', ce: ['5.1'], modo: 'Individual · 15 min',
            campos: [
              { k: 'pp_tipo', t: 'sel', l: 'Tipo de contrato', ops: ['Indefinido', 'Fijo-discontinuo', 'Temporal (circunstancias de la producción o sustitución)', 'Formación en alternancia', 'Obtención de práctica profesional'] },
              { k: 'pp_tit', t: 'radio', l: '¿El convenio considera el puesto de técnico o técnica titulada?', ops: ['Sí', 'No'], opc: true },
              { k: 'pp_peq', t: 'radio', l: '¿La empresa tiene menos de 25 personas en plantilla?', ops: ['Sí', 'No'], opc: true },
              { k: 'pp_dur', t: 'texto', l: 'Si es temporal, duración en meses', opc: true },
              { k: 'pp_antes', t: 'radio', l: '¿Ya habías hecho las mismas funciones en esa empresa?', ops: ['Sí', 'No'] }
            ] },
          { t: 'vista', v: 'prueba', doc: true },
          { t: 'act', id: 'pp2', h: 'Aplícalo', ce: ['5.1'], modo: 'Individual · 10 min',
            campos: [
              { k: 'test_pp', t: 'test', items: [
                { q: 'Marta, TCAE (no titulada según su convenio), firma un contrato indefinido en una residencia de 60 personas. Prueba máxima por ley:', ops: ['1 mes', '2 meses', '3 meses', '6 meses'], ok: 1, fb: 'Empresa de 25 o más.' },
                { q: 'Luis firma un contrato de sustitución de 3 meses en una clínica. Prueba máxima:', ops: ['Unos 15 días', '1 mes', '2 meses', 'No puede haber prueba'], ok: 0, fb: 'Se reduce en proporción: 3 de 6 meses, medio mes.' },
                { q: 'Ana trabajó el verano pasado como TCAE en la misma residencia y vuelve a firmar.', ops: ['2 meses', '1 mes', 'No puede pactarse prueba', '15 días'], ok: 2, fb: 'Ya hizo esas funciones.' }
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 2 ---------------- */
      {
        id: 'modalidades', t: 'Las modalidades de contrato en sanidad', d: 'Indefinidos, fijos-discontinuos, temporales, formativos, parcial y relevo.', ce: ['3.1'], tiempo: '2 sesiones',
        bloques: [
          { t: 'nota', tipo: 'info', b: 'La regla general.', x: 'El contrato de trabajo se presume indefinido. Un contrato temporal solo es válido si tiene una causa real y concreta escrita en el contrato.' },
          { t: 'tabla', cab: ['Modalidad', 'Para qué', 'Lo esencial', 'Ejemplo en sanidad'], filas: [
            ['Indefinido ordinario', 'Puestos estables.', 'Sin fecha de fin. A jornada completa o parcial.', 'TCAE fija en la plantilla de una residencia.'],
            ['Fijo-discontinuo', 'Trabajos de temporada o que se repiten en fechas ciertas o inciertas.', 'Es indefinido: la empresa llama a la persona cada temporada según el orden y la forma que fije el convenio.', 'Refuerzo cada verano en una residencia de una zona turística.'],
            ['Temporal por circunstancias de la producción', 'Aumentos imprevisibles de actividad u oscilaciones, incluidas las vacaciones.', 'Máximo 6 meses (hasta 1 año si lo amplía un convenio sectorial), con una sola prórroga dentro del máximo. Para situaciones previsibles y breves, máximo 90 días al año no seguidos.', 'Refuerzo por un brote de gripe en una planta; cubrir las vacaciones del personal.'],
            ['Temporal de sustitución', 'Cubrir a una persona con derecho a reserva del puesto, completar su jornada reducida o cubrir un puesto mientras se selecciona a alguien fijo.', 'Debe constar el nombre de la persona sustituida y la causa. Puede empezar hasta 15 días antes para el relevo. Para cubrir un puesto en selección, máximo 3 meses.', 'Sustituir a una TCAE de baja por nacimiento.'],
            ['Formación en alternancia', 'Trabajar mientras estudias un ciclo, un certificado o una carrera, con un plan formativo.', 'De 3 meses a 2 años. Trabajo efectivo máximo del 65 % de la jornada el primer año y del 85 % el segundo. Sin periodo de prueba, horas extra, noches ni turnos (salvo excepciones). Salario del convenio; si no lo fija, al menos el 60 % el primer año y el 75 % el segundo del salario del puesto, y nunca menos que el SMI en proporción a las horas.', 'Estudiante de un ciclo de grado superior sanitario contratada por una clínica.'],
            ['Obtención de práctica profesional', 'Primera experiencia ligada a tu título.', 'Dentro de los 3 años siguientes a terminar los estudios (5 si hay discapacidad). De 6 meses a 1 año. Prueba máxima de 1 mes salvo convenio.', 'TCAE recién titulada en su primer empleo en un hospital privado.'],
            ['A tiempo parcial', 'Menos horas que una persona a jornada completa comparable.', 'Por escrito, con el horario. Puede ser indefinido o temporal. No admite horas extra, pero sí horas complementarias pactadas.', 'TCAE solo de fines de semana en una residencia.'],
            ['De relevo', 'Cubrir la jornada que deja una persona que se jubila parcialmente.', 'Se firma con una persona desempleada o con contrato temporal en la empresa.', 'Una TCAE veterana se jubila al 50 % y entra otra persona a cubrir ese 50 %.']
          ] },
          { t: 'act', id: 'elige', h: '¿Qué contrato corresponde?', ce: ['3.1'], modo: 'En pareja · 20 min',
            campos: [
              { k: 'clas_mod', t: 'clas', cats: ['Indefinido', 'Fijo-discontinuo', 'Circunstancias de la producción', 'Sustitución', 'Práctica profesional'], items: [
                { x: 'La residencia abre una nueva planta de forma permanente y necesita dos TCAE más.', ok: 0, fb: 'Necesidad estable.' },
                { x: 'Un hospital privado necesita refuerzo cada campaña de gripe, en fechas que varían cada año.', ok: 1, fb: 'Trabajo que se repite en fechas inciertas: fijo-discontinuo.' },
                { x: 'Una clínica tiene un aumento imprevisto de ingresos durante dos meses por la apertura de un servicio de otro centro.', ok: 2, fb: 'Aumento ocasional e imprevisible.' },
                { x: 'Una TCAE pide una excedencia de un año para cuidar a su hija.', ok: 3, fb: 'Tiene reserva del puesto.' },
                { x: 'Una empresa de ayuda a domicilio contrata a Iván, que terminó el ciclo de TCAE hace un año, para su primer empleo.', ok: 4, fb: 'Dentro de los tres años desde el título.' }
              ] },
              { k: 'justif', t: 'area', l: 'Elige uno de los casos y escribe la cláusula que explicaría la causa del contrato temporal, con la precisión que exige la ley.', rows: 4, min: 50 }
            ] }
        ]
      },
      /* ---------------- PASO 3 ---------------- */
      {
        id: 'fijeza', t: 'Cuándo un contrato temporal pasa a ser fijo', d: 'Fraude, encadenamiento y transición a un empleo más estable.', ce: ['3.1', '5.1'], tiempo: '1 sesión',
        bloques: [
          { t: 'tabla', cab: ['Situación', 'Consecuencia'], filas: [
            ['Contrato temporal sin causa, con una causa genérica o que supera la duración máxima.', 'La persona adquiere la condición de fija.'],
            ['No estar dada de alta en la Seguridad Social pasado un tiempo igual al periodo de prueba máximo.', 'Fija.'],
            ['Más de 18 meses en un periodo de 24 con dos o más contratos por circunstancias de la producción en la misma empresa o grupo, directamente o a través de una ETT.', 'Fija. También pasa a fija la persona que ocupe un puesto que ha estado cubierto con esos contratos más de 18 meses en 24.'],
            ['Contrato verbal cuando la ley exige el escrito.', 'Se presume indefinido y a jornada completa, salvo prueba en contrario.']
          ] },
          { t: 'nota', tipo: 'ok', b: 'Novedad de 2026: pedir un empleo más estable.', x: 'Si tienes un contrato temporal, a tiempo parcial o fijo-discontinuo, puedes pedir a tu empresa pasar a una vacante indefinida, a jornada completa o con más horas. La empresa debe informar de las vacantes y responderte por escrito y de forma motivada en un mes (tres meses si tiene diez personas o menos).' },
          { t: 'act', id: 'enc', h: 'Comprueba un encadenamiento', ce: ['3.1', '5.1'], modo: 'Individual · 20 min',
            x: '<p><b>Caso de Lucía:</b> TCAE en una clínica privada. Firmó un contrato por circunstancias de la producción del 01/03/2025 al 31/08/2025, otro también por circunstancias de la producción del 01/10/2025 al 31/03/2026 y uno de sustitución del 01/04/2026 al 30/09/2026. Prueba con sus fechas y luego cambia el tipo del tercero.</p>',
            campos: [
              { k: 'contr', t: 'filas', l: 'Contratos', item: 'Contrato', min: 2, max: 8,
                cols: [
                  { k: 'tipo', l: 'Tipo', t: 'sel', ops: ['Por circunstancias de la producción', 'De sustitución', 'Formativo'] },
                  { k: 'ini', l: 'Inicio', ph: 'dd/mm/aaaa' },
                  { k: 'fin', l: 'Fin', ph: 'dd/mm/aaaa' }
                ] }
            ] },
          { t: 'vista', v: 'encadena', doc: true },
          { t: 'act', id: 'enc2', h: 'Tu conclusión', ce: ['3.1'], modo: 'Individual · 10 min',
            campos: [
              { k: 'enc_c', t: 'area', l: '¿Es fija Lucía? ¿Qué pasa si el tercer contrato hubiera sido también por circunstancias de la producción? ¿Qué le aconsejarías pedir a su empresa?', rows: 4, min: 50 }
            ] }
        ]
      },
      /* ---------------- PASO 4 ---------------- */
      {
        id: 'ett', t: 'Las empresas de trabajo temporal', d: 'Una relación a tres bandas.', ce: ['3.1'], tiempo: '1 sesión',
        bloques: [
          { t: 'flujo', rutas: [ { b: 'Cómo funciona', pasos: ['La empresa usuaria (por ejemplo, una clínica) necesita personal temporal', 'Firma con la ETT un contrato de puesta a disposición', 'La ETT te contrata a ti y te cede a la clínica', 'Trabajas en la clínica, que dirige tu trabajo', 'La ETT te paga el salario y cotiza por ti'] } ] },
          { t: 'tabla', cab: ['Tus derechos', 'Prohibido usar una ETT para…'], filas: [
            ['Las mismas condiciones esenciales (salario, jornada, descansos, vacaciones) que el personal de la usuaria en tu puesto.', 'Sustituir a personas en huelga en la empresa usuaria.'],
            ['Usar los servicios de la usuaria (comedor, transporte) como el resto.', 'Trabajos especialmente peligrosos que fija la ley.'],
            ['Formación en prevención antes de empezar.', 'Cubrir puestos suprimidos por despidos improcedentes u objetivos en los 12 meses anteriores.'],
            ['Al terminar, una indemnización proporcional a 12 días por año.', 'Ceder a la persona a otra ETT.']
          ] },
          { t: 'act', id: 'ett_t', h: 'Casos de ETT', ce: ['3.1'], modo: 'En pareja · 10 min',
            campos: [
              { k: 'test_ett', t: 'test', items: [
                { q: 'Iván trabaja en una clínica a través de una ETT. ¿Quién es su empresa?', ops: ['La clínica', 'La ETT', 'Las dos por igual', 'Ninguna'], ok: 1, fb: 'La ETT le contrata y le paga; la clínica dirige su trabajo.' },
                { q: 'La clínica paga a su TCAE 1.400 € y a Iván, en el mismo puesto, 1.150 €.', ops: ['Es legal', 'No: tiene derecho a la misma retribución', 'Es legal si lo pone su contrato', 'Solo si es temporal'], ok: 1, fb: 'Condiciones esenciales iguales.' },
                { q: 'El personal de la clínica hace huelga y la clínica pide personal a la ETT.', ops: ['Es legal', 'Está prohibido', 'Solo para servicios mínimos', 'Si la huelga dura más de un día'], ok: 1, fb: 'Prohibido sustituir huelguistas.' }
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 5 ---------------- */
      {
        id: 'revisa', t: 'Revisa un contrato antes de firmar', d: 'Encuentra los errores de un contrato ficticio.', ce: ['3.1', '5.1'], tiempo: '1 sesión',
        bloques: [
          { t: 'ej', abierto: true, s: 'Contrato de trabajo de duración determinada (ficticio)', x: '<p><b>Empresa:</b> Residencia Olivar Alto, S. L., 42 personas en plantilla. <b>Trabajadora:</b> Nerea, 19 años, TCAE.</p><p><b>Primera.</b> Nerea prestará servicios como TCAE en la unidad de personas dependientes.</p><p><b>Segunda.</b> El contrato es temporal «por necesidades del servicio» y durará del 1 de marzo al 31 de diciembre.</p><p><b>Tercera.</b> Jornada de 40 horas semanales en turnos rotativos de mañana, tarde y noche.</p><p><b>Cuarta.</b> Periodo de prueba de 3 meses.</p><p><b>Quinta.</b> Disfrutará de 22 días naturales de vacaciones.</p><p><b>Sexta.</b> La trabajadora renuncia a cobrar el plus de nocturnidad del convenio a cambio de mantener el puesto.</p><p><b>Séptima.</b> En lo no previsto, se aplicará el convenio colectivo del sector.</p>' },
          { t: 'act', id: 'errores', h: 'Encuentra los errores', ce: ['3.1', '5.1'], modo: 'En pareja · 25 min',
            campos: [
              { k: 'clas_err', t: 'clas', cats: ['Correcta', 'Contraria a la ley'], items: [
                { x: 'Primera: funciones de TCAE en la unidad de dependientes.', ok: 0, fb: 'Define el puesto.' },
                { x: 'Segunda: temporal «por necesidades del servicio», 10 meses.', ok: 1, fb: 'Causa genérica y más de 6 meses sin ampliación por convenio: sería fija.' },
                { x: 'Tercera: 40 horas semanales con turnos rotativos.', ok: 0, fb: 'Es legal si respeta descansos (el convenio puede mejorar la jornada).' },
                { x: 'Cuarta: 3 meses de prueba.', ok: 1, fb: 'En un temporal de 6 meses o más, máximo 1 mes.' },
                { x: 'Quinta: 22 días de vacaciones.', ok: 1, fb: 'Mínimo 30 días naturales.' },
                { x: 'Sexta: renuncia al plus del convenio.', ok: 1, fb: 'Los derechos del convenio son irrenunciables.' },
                { x: 'Séptima: remisión al convenio.', ok: 0, fb: 'Correcto.' }
              ] },
              { k: 'reescribe', t: 'area', l: 'Reescribe las cláusulas segunda, cuarta y quinta para que sean legales.', rows: 6, min: 80 }
            ] }
        ]
      },
      /* ---------------- PASO 6 ---------------- */
      {
        id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas y tu autoevaluación.', ce: ['3.1', '5.1'], tiempo: '20 min',
        bloques: [
          { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['3.1', '5.1'], modo: 'Individual · 15 min',
            campos: [
              { k: 'test', t: 'test', items: [
                { q: 'Un contrato temporal de 6 semanas…', ops: ['Puede ser verbal', 'Debe ser por escrito', 'No existe', 'Solo si es por ETT'], ok: 1, fb: 'Más de cuatro semanas: por escrito.' },
                { q: 'Si falta el escrito obligatorio, el contrato se presume…', ops: ['Nulo', 'Temporal', 'Indefinido y a jornada completa', 'Formativo'], ok: 2, fb: 'Salvo prueba en contrario.' },
                { q: 'Una persona de 17 años con contrato…', ops: ['Puede hacer noches', 'No puede hacer trabajo nocturno ni horas extra', 'Puede hacer 10 horas', 'No puede trabajar'], ok: 1, fb: 'Protección de menores.' },
                { q: 'Duración máxima legal del contrato por circunstancias de la producción imprevisibles:', ops: ['3 meses', '6 meses (1 año por convenio sectorial)', '2 años', '3 años'], ok: 1, fb: 'Con una sola prórroga.' },
                { q: 'El contrato de sustitución debe indicar…', ops: ['El salario de la sustituida', 'El nombre de la persona sustituida y la causa', 'La fecha de fin exacta', 'Nada especial'], ok: 1, fb: 'Para que la causa sea concreta.' },
                { q: 'El contrato para la obtención de práctica profesional se firma dentro de los…', ops: ['2 años', '3 años (5 con discapacidad) desde los estudios', '5 años siempre', '10 años'], ok: 1, fb: 'Y dura de 6 meses a 1 año.' },
                { q: 'En el contrato de formación en alternancia…', ops: ['La prueba es de 2 meses', 'No puede haber periodo de prueba', 'La prueba es de 6 meses', 'La prueba es libre'], ok: 1, fb: 'Prohibido pactarla.' },
                { q: 'Se pasa a fijo por encadenamiento con…', ops: ['Dos contratos de sustitución', 'Más de 18 meses en 24 con dos o más contratos por circunstancias de la producción', '12 meses en 36', 'Cualquier prórroga'], ok: 1, fb: 'También a través de ETT.' },
                { q: 'Desde 2026, si pides pasar a un puesto indefinido vacante, la empresa…', ops: ['Puede ignorarte', 'Debe responder por escrito y motivadamente en un mes (tres si tiene diez personas o menos)', 'Debe hacerte fija', 'Debe consultar al sindicato'], ok: 1, fb: 'Transición a otra forma de empleo.' },
                { q: 'Con una ETT, la indemnización al terminar es proporcional a…', ops: ['No hay', '12 días por año', '20 días por año', '33 días por año'], ok: 1, fb: 'Como los contratos temporales.' }
              ] }
            ] },
          { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['3.1', '5.1'], modo: 'Individual · 5 min',
            campos: [
              { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
                { c: 'Forma, contenido y prueba (5.1)', d: ['Sé qué es un contrato', 'Conozco forma y contenido', 'Calculo el periodo de prueba', 'Además, detecto cláusulas ilegales'] },
                { c: 'Modalidades del sector (3.1)', d: ['Nombro algunas', 'Distingo indefinidos, temporales y formativos', 'Elijo el contrato adecuado a cada caso', 'Además, redacto la causa con precisión'] },
                { c: 'Fijeza y ETT (3.1 y 5.1)', d: ['Sé que existen límites', 'Conozco las causas de fijeza', 'Compruebo un encadenamiento', 'Además, sé qué pedir a la empresa'] }
              ] }
            ] }
        ]
      }
    ],

    vistas: vistas,
    fuentes: [
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430', x: 'Estatuto de los Trabajadores, texto consolidado (BOE)', d: 'capacidad, forma, periodo de prueba, modalidades, fijeza y transición a otra forma de empleo' },
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1994-12554', x: 'Ley 14/1994, de empresas de trabajo temporal (BOE)', d: 'ETT' },
      { u: 'https://www.sepe.es/HomeSepe/empresas/Contratos-de-trabajo/modelos-contrato.html', x: 'Modelos de contrato del SEPE', d: 'formularios oficiales de cada modalidad' }
    ],
    docente: '<p>Tema interactivo de FOL (1.º Cuidados Auxiliares de Enfermería) para los criterios 3.1 y 5.1 en la UD 3. Sigue los contenidos de la programación: contrato, forma y validez, periodo de prueba, modalidades, parcial y relevo, prórroga y conversión, ETT.</p><p>Comprobado en el Estatuto de los Trabajadores consolidado del BOE en diciembre de 2026. La reforma de noviembre de 2026 limitó el periodo de prueba de los contratos temporales (1 mes si duran 6 meses o más; proporcional si duran menos) e introdujo el derecho a pedir la transición a un empleo más estable.</p><p>Las calculadoras simplifican: el periodo de prueba no tiene en cuenta lo que fije el convenio, y el encadenamiento cuenta días naturales en la misma empresa. En el caso de Lucía no se alcanza el límite (366 días con dos contratos por circunstancias de la producción) porque el de sustitución no cuenta; si el tercero fuera también por circunstancias de la producción, sumaría 549 días en 24 meses, más de 18 meses, y Lucía sería fija.</p>'
  };
})();
