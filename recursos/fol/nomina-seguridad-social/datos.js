/* Tema interactivo · FOL (1.º Cuidados Auxiliares de Enfermería) · UD 4 «El salario y la Seguridad Social»
   CT 5, criterios 5.1, 5.2 y 5.4. Contenidos de la programación didáctica de FOL.
   Incluye tres calculadoras (nómina, incapacidad temporal y prestación por desempleo) que se recalculan con lo que escribe el alumnado;
   los resultados salen también en el PDF.
   Cifras comprobadas en el BOE en diciembre de 2026: Real Decreto 126/2026 (SMI 2026), Real Decreto 1013/2026 (SMI 2027),
   Orden PJC/297/2026 (cotización 2026) y Ley General de la Seguridad Social.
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
  function v0(x) { var n = num(x); return isFinite(n) ? n : 0; }
  function r2(n) { return Math.round(n * 100) / 100; }
  function fmt(n, d) { return isFinite(n) ? n.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: true }) : '—'; }
  function eur(n) { return fmt(n, 2) + ' €'; }
  function tabla(filas, cab) {
    return '<div class="tw"><table class="escala">' + (cab ? '<thead><tr>' + cab.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead>' : '') + '<tbody>' + filas.map(function (f) {
      return '<tr>' + f.map(function (c, i) { return '<td' + (i ? ' style="text-align:right;white-space:nowrap"' : '') + '>' + c + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
  }
  function nota(tipo, b, x) { return '<div class="note ' + tipo + '"><b>' + b + '</b> <span>' + x + '</span></div>'; }
  function falta(que) { return nota('t', 'Calculadora.', 'Escribe ' + que + ' para ver el resultado. Usa solo números, sin el símbolo €.'); }
  var TOPE = 5101.20; /* base máxima de cotización 2026 (Orden PJC/297/2026) */

  var vistas = {
    nomina: function (R) {
      var base = num(R.n_base);
      if (!(base > 0)) return falta('al menos el salario base');
      var comps = (R.comp || []).reduce(function (s, r) { return s + v0(r && r.imp); }, 0);
      var he = v0(R.n_he), npag = v0(R.n_pagas), paga = v0(R.n_paga), prorr = R.n_prorr === 'Sí';
      var nosal = v0(R.n_nosal), irpf = v0(R.n_irpf), temp = R.n_contr === 'De duración determinada', at = v0(R.n_at);
      var prorrata = npag * paga / 12;
      var salariales = base + comps + he + (prorr ? prorrata : 0);
      var devengado = salariales + nosal;
      var bcc = Math.min(base + comps + prorrata, TOPE), bcp = Math.min(bcc + he, TOPE);
      var ded = [
        ['Contingencias comunes', '4,70 % de ' + eur(bcc), r2(bcc * 0.047)],
        ['Mecanismo de equidad intergeneracional', '0,15 % de ' + eur(bcc), r2(bcc * 0.0015)],
        ['Desempleo', (temp ? '1,60' : '1,55') + ' % de ' + eur(bcp), r2(bcp * (temp ? 0.016 : 0.0155))],
        ['Formación profesional', '0,10 % de ' + eur(bcp), r2(bcp * 0.001)]
      ];
      if (he) ded.push(['Horas extraordinarias', '4,70 % de ' + eur(he), r2(he * 0.047)]);
      var ss = ded.reduce(function (s, d) { return s + d[2]; }, 0), ret = r2((devengado - nosal) * irpf / 100), totded = ss + ret;
      var h = '<p><b>I. Devengos</b></p>' + tabla([
        ['Salario base', '', eur(base)],
        ['Complementos salariales', '', eur(comps)],
        ['Horas extraordinarias', '', eur(he)],
        ['Pagas extraordinarias prorrateadas', prorr ? '' : 'no se prorratean', eur(prorr ? prorrata : 0)],
        ['<b>Total percepciones salariales</b>', '', '<b>' + eur(salariales) + '</b>'],
        ['Percepciones no salariales (dietas y gastos)', '', eur(nosal)],
        ['<b>A. Total devengado</b>', '', '<b>' + eur(devengado) + '</b>']
      ], ['Concepto', '', 'Importe']);
      h += '<p><b>Bases de cotización</b></p>' + tabla([
        ['Base de contingencias comunes (salario del mes sin horas extra + prorrata de pagas extra)', eur(bcc)],
        ['Base de contingencias profesionales (la anterior + horas extra)', eur(bcp)]
      ]);
      h += '<p><b>II. Deducciones</b></p>' + tabla(ded.map(function (d) { return [d[0], d[1], eur(d[2])]; }).concat([
        ['<b>Total cotizaciones a la Seguridad Social</b>', '', '<b>' + eur(ss) + '</b>'],
        ['Retención del IRPF', fmt(irpf, 2) + ' % de ' + eur(devengado - nosal), eur(ret)],
        ['<b>B. Total a deducir</b>', '', '<b>' + eur(totded) + '</b>']
      ]), ['Concepto', 'Cálculo', 'Importe']);
      h += tabla([['<b>Líquido a percibir (A − B)</b>', '<b>' + eur(devengado - totded) + '</b>']]);
      var emp = bcc * (0.236 + 0.0075) + bcp * ((temp ? 0.067 : 0.055) + 0.002 + 0.006 + at / 100) + he * 0.236;
      h += nota('info', 'Lo que paga además la empresa.', 'Por esta nómina, la empresa ingresa en la Seguridad Social ' + eur(emp) + (at ? '' : ' más la cotización por accidentes de trabajo, que depende de la actividad') + '. El coste total de la persona para la empresa es de unos ' + eur(devengado + emp) + ' este mes.');
      if (base + comps + prorrata > TOPE) h += nota('warn', 'Tope de cotización.', 'La base se ha limitado a la base máxima de 2026 (' + eur(TOPE) + ').');
      return h;
    },
    it: function (R) {
      var base = num(R.it_base), dias = Math.floor(num(R.it_dias)), tipo = R.it_tipo;
      if (!(base > 0 && dias > 0 && tipo)) return falta('la base de cotización del mes anterior, los días de baja y el tipo de contingencia');
      var br = r2(base / 30), filas = [], total = 0;
      function tramo(d1, d2, pct, paga) { if (dias < d1) return; var n = Math.min(dias, d2) - d1 + 1, imp = r2(n * br * pct); total += imp; filas.push(['Días ' + d1 + (d2 > d1 ? ' a ' + Math.min(dias, d2) : ''), fmt(pct * 100, 0) + ' % × ' + n + ' días', paga, eur(imp)]); }
      if (/común/.test(tipo)) {
        if (dias >= 1) filas.push(['Días 1 a ' + Math.min(3, dias), 'Nada (salvo mejora del convenio)', '—', eur(0)]);
        tramo(4, 15, 0.6, 'Empresa'); tramo(16, 20, 0.6, 'INSS o mutua'); tramo(21, 545, 0.75, 'INSS o mutua');
      } else {
        filas.push(['Día de la baja', 'Salario íntegro', 'Empresa', 'Lo cobra como día trabajado']);
        tramo(2, 545, 0.75, 'Mutua o INSS');
      }
      return tabla([['Base reguladora diaria (base del mes anterior ÷ 30)', '', '', eur(br)]]) + tabla(filas, ['Tramo', 'Cálculo', 'Quién paga', 'Importe']) + tabla([['<b>Total de la prestación por ' + dias + ' días</b>', '<b>' + eur(total) + '</b>']]) +
        (dias > 365 ? nota('warn', 'Duración máxima.', 'La incapacidad temporal dura como máximo 365 días, prorrogables 180 más si se espera la curación.') : '') +
        nota('info', 'Simplificado.', 'En la práctica, la empresa paga en la nómina y descuenta lo que corresponde a la Seguridad Social. Muchos convenios mejoran la prestación y completan hasta el 100 % del salario.');
    },
    paro: function (R) {
      var dc = Math.floor(num(R.p_dias)), base = num(R.p_base);
      if (!(dc > 0 && base > 0)) return falta('los días cotizados en los últimos 6 años y tu base media mensual de cotización');
      if (dc < 360) return nota('warn', 'Sin prestación contributiva.', 'Hacen falta al menos 360 días cotizados en los 6 años anteriores. Infórmate del subsidio por desempleo (nivel asistencial), que exige no superar un límite de rentas.');
      var esc = [[360, 120], [540, 180], [720, 240], [900, 300], [1080, 360], [1260, 420], [1440, 480], [1620, 540], [1800, 600], [1980, 660], [2160, 720]];
      var dur = 0; esc.forEach(function (e) { if (dc >= e[0]) dur = e[1]; });
      var br = base / 30, m70 = r2(br * 0.7 * 30), m60 = r2(br * 0.6 * 30);
      return tabla([
        ['Días de prestación', dur + ' días (unos ' + Math.round(dur / 30) + ' meses)'],
        ['Base reguladora diaria (base media ÷ 30)', eur(br)],
        ['Primeros 180 días: 70 %', eur(m70) + ' al mes'],
        ['Desde el día 181: 60 %', dur > 180 ? eur(m60) + ' al mes' : 'no llega'],
        ['<b>Total aproximado</b>', '<b>' + eur(Math.min(dur, 180) / 30 * m70 + Math.max(0, dur - 180) / 30 * m60) + '</b>']
      ]) + nota('info', 'Límites.', 'La cuantía tiene un mínimo y un máximo que dependen del IPREM y de si tienes hijos o hijas a cargo, y de ella se descuenta tu parte de la cotización. Esta calculadora no los aplica: consulta la información del SEPE.');
    }
  };

  window.CDATOS = {
    id: 'fol-nomina-seguridad-social',
    modulo: { k: 'fol', nombre: 'FOL', largo: 'Formación y Orientación Laboral', color: '#8C2A4E', dark: '#6B1F3B', t: '#F6E6EC', t2: '#EDD0DB' },
    ud: { n: 4, t: 'El salario y la Seguridad Social', tab: 'aprende' },
    titulo: 'Tema interactivo: tu nómina, línea a línea, y tu Seguridad Social',
    tipo: 'Tema interactivo',
    icono: 'chart',
    lema: 'Aprende a leer tu nómina, a calcularla y a comprobar si está bien. Descubre qué te protege la Seguridad Social y calcula cuánto cobrarías si estás de baja o te quedas en paro.',
    ra: { n: 5, x: 'CT 5: Interpretar el marco legal del trabajo y distinguir los derechos y obligaciones que se derivan de las relaciones laborales.' },
    ce: [
      { l: '5.1', x: 'Emplear las fuentes básicas de información del derecho laboral (Constitución, Estatuto de los trabajadores, Directivas de la Unión Europea, convenio colectivo) distinguiendo los derechos y las obligaciones que le incumben.' },
      { l: '5.2', x: 'Interpretar los diversos conceptos que intervienen en una «liquidación de haberes».' },
      { l: '5.4', x: 'Identificar las prestaciones y obligaciones relativas a la Seguridad Social.' }
    ],
    entrega: {
      t: 'Tu nómina y tus prestaciones en PDF',
      x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Incluye la nómina que has calculado e interpretado, tus cálculos de incapacidad temporal y desempleo y los casos de Seguridad Social.'
    },
    privacidad: 'Si usas una nómina real como modelo, no copies nombres, DNI, número de afiliación ni cuentas bancarias.',

    pasos: [
      /* ---------------- PASO 1 ---------------- */
      {
        id: 'salario', t: 'El salario y sus garantías', d: 'Qué es salario y qué no, su estructura, el SMI y cómo se protege.', ce: ['5.1', '5.2'], tiempo: '1 sesión',
        bloques: [
          { t: 'p', x: 'El <b>salario</b> es todo lo que recibes, en dinero o en especie, por tu trabajo o por los descansos que cuentan como trabajo (vacaciones, festivos, permisos retribuidos). El salario en especie (por ejemplo, la comida o el alojamiento) no puede pasar del 30 % de las percepciones salariales ni reducir el SMI en dinero.' },
          { t: 'tabla', cab: ['Parte', 'Qué retribuye', 'Ejemplos para una persona TCAE'], filas: [
            ['Salario base', 'La unidad de tiempo o de obra, según tu grupo profesional.', 'El salario base de la categoría que fija el convenio.'],
            ['Complementos personales', 'Condiciones de la persona.', 'Antigüedad (trienios), idiomas, titulaciones.'],
            ['Complementos de puesto', 'Características del puesto.', 'Nocturnidad, turnicidad, trabajo en festivos o domingos, peligrosidad, toxicidad.'],
            ['Complementos por cantidad o calidad', 'El resultado del trabajo.', 'Incentivos, primas, horas extraordinarias.'],
            ['Pagas extraordinarias', 'Al menos dos al año, una en Navidad y otra cuando diga el convenio.', 'Pueden cobrarse en su mes o prorrateadas cada mes, si el convenio lo permite.']
          ] },
          { t: 'p', x: '<b>No son salario</b> las percepciones que compensan gastos del trabajo (dietas, gastos de locomoción, desgaste de ropa y herramientas), las prestaciones de la Seguridad Social y las indemnizaciones por traslados, suspensiones o despidos.' },
          { t: 'claves', items: [
            { ic: 'shield', b: 'Salario mínimo', p: 'En 2026, 1.221 € al mes en 14 pagas a jornada completa; desde enero de 2027, 1.286 €. Tu convenio suele fijar más.' },
            { ic: 'scale', b: 'Inembargable', p: 'La cuantía del SMI no se puede embargar, salvo para pagar pensiones de alimentos.' },
            { ic: 'star', b: 'Preferente', p: 'Si la empresa tiene deudas, los salarios de los últimos 30 días (hasta el doble del SMI) se cobran antes que otras deudas.' },
            { ic: 'users', b: 'FOGASA', p: 'Si la empresa es insolvente, el Fondo de Garantía Salarial paga salarios e indemnizaciones pendientes, con límites.' }
          ] },
          { t: 'act', id: 'sal', h: '¿Salario o no?', ce: ['5.2'], modo: 'Individual · 10 min',
            campos: [
              { k: 'clas_sal', t: 'clas', cats: ['Percepción salarial', 'Percepción no salarial'], items: [
                { x: 'Plus de nocturnidad por las noches del mes.', ok: 0, fb: 'Complemento de puesto.' },
                { x: 'Dieta por acompañar a un residente a una consulta en otra ciudad.', ok: 1, fb: 'Compensa un gasto.' },
                { x: 'Trienios de antigüedad.', ok: 0, fb: 'Complemento personal.' },
                { x: 'Paga extra de verano.', ok: 0, fb: 'Es salario diferido.' },
                { x: 'Indemnización por un traslado.', ok: 1, fb: 'No retribuye trabajo.' },
                { x: 'Plus por trabajar en Nochebuena.', ok: 0, fb: 'Complemento de puesto.' }
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 2 ---------------- */
      {
        id: 'nomina', t: 'Calcula e interpreta una nómina', d: 'Devengos, bases, cotizaciones, IRPF y líquido.', ce: ['5.2'], tiempo: '2 sesiones',
        bloques: [
          { t: 'flujo', rutas: [ { b: 'Las partes de la nómina', pasos: ['Encabezado: empresa, persona trabajadora, grupo de cotización y periodo', 'I. Devengos: salariales y no salariales', 'Bases de cotización', 'II. Deducciones: Seguridad Social e IRPF', 'Líquido = devengos − deducciones', 'Firma y aportación de la empresa'] } ] },
          { t: 'tabla', cab: ['Lo que te descuentan en 2026', 'Tipo', 'Sobre qué base'], filas: [
            ['Contingencias comunes', '4,70 %', 'Contingencias comunes'],
            ['Mecanismo de equidad intergeneracional', '0,15 %', 'Contingencias comunes'],
            ['Desempleo', '1,55 % (indefinido) o 1,60 % (duración determinada)', 'Contingencias profesionales'],
            ['Formación profesional', '0,10 %', 'Contingencias profesionales'],
            ['Horas extraordinarias', '4,70 % (2 % si son por fuerza mayor)', 'El importe de las horas'],
            ['IRPF', 'Un porcentaje según tu salario anual y tu situación familiar', 'Lo que cobras, salvo dietas exentas']
          ] },
          { t: 'nota', tipo: 't', b: 'Caso ficticio: la nómina de Alba.', x: 'Alba es TCAE con contrato indefinido en una residencia. Este mes cobra 1.150 € de salario base, 95 € de nocturnidad, 60 € de plus de festivos y 25 € de antigüedad. Tiene dos pagas extra de 1.175 € que cobra en junio y diciembre (no prorrateadas). Su retención de IRPF es del 6 %. Introduce sus datos en la calculadora y comprueba que su líquido es 1.151,02 €.' },
          { t: 'act', id: 'datos_n', h: 'Los datos de la nómina', ce: ['5.2'], modo: 'Individual · 20 min',
            campos: [
              { k: 'n_base', t: 'texto', l: 'Salario base mensual (€)' },
              { k: 'comp', t: 'filas', l: 'Complementos salariales del mes', item: 'Complemento', min: 1, max: 6,
                cols: [
                  { k: 'c', l: 'Concepto', ph: 'Ej.: nocturnidad' },
                  { k: 'imp', l: 'Importe (€)', ph: 'Ej.: 95' }
                ] },
              { k: 'n_he', t: 'texto', l: 'Horas extraordinarias del mes (€, 0 si no hay)', opc: true },
              { k: 'n_pagas', t: 'texto', l: 'Número de pagas extra al año' },
              { k: 'n_paga', t: 'texto', l: 'Importe de cada paga extra (€)' },
              { k: 'n_prorr', t: 'radio', l: '¿Se cobran prorrateadas cada mes?', ops: ['Sí', 'No'] },
              { k: 'n_nosal', t: 'texto', l: 'Percepciones no salariales exentas (dietas, €)', opc: true },
              { k: 'n_contr', t: 'sel', l: 'Tipo de contrato', ops: ['Indefinido', 'De duración determinada'] },
              { k: 'n_irpf', t: 'texto', l: 'Retención de IRPF (%)' },
              { k: 'n_at', t: 'texto', l: 'Tipo de accidentes de trabajo de la empresa (%), si lo conoces', opc: true }
            ] },
          { t: 'vista', v: 'nomina', doc: true },
          { t: 'act', id: 'interpreta', h: 'Interpreta la nómina', ce: ['5.2'], modo: 'Individual · 20 min',
            campos: [
              { k: 'test_n', t: 'test', items: [
                { q: '¿Por qué la base de contingencias comunes de Alba (1.525,83 €) es mayor que su salario del mes (1.330 €)?', ops: ['Por error', 'Porque incluye la prorrata de las pagas extra, aunque no se cobren ese mes', 'Porque suma el IRPF', 'Porque incluye la cuota de la empresa'], ok: 1, fb: 'Las pagas extra cotizan mes a mes.' },
                { q: 'Si Alba tuviera un contrato temporal, ¿qué cambiaría?', ops: ['Nada', 'El tipo de desempleo: 1,60 % en lugar de 1,55 %', 'El IRPF', 'El salario base'], ok: 1, fb: 'Y la empresa pagaría el 6,70 % en lugar del 5,50 %.' },
                { q: 'En diciembre Alba cobra su paga extra. ¿Cambia su base de cotización?', ops: ['Sí, se duplica', 'No: la paga ya cotizó prorrateada cada mes', 'Sí, se suma la paga', 'No cotiza nunca'], ok: 1, fb: 'Por eso se prorratea en la base.' }
              ] },
              { k: 'propia', t: 'area', l: 'Haz otra nómina en la calculadora con las condiciones de tu convenio (paso 2 de la UD 2) o de una oferta real. Explica cada diferencia con la de Alba.', rows: 5, min: 60 }
            ] }
        ]
      },
      /* ---------------- PASO 3 ---------------- */
      {
        id: 'sistema', t: 'La Seguridad Social: cómo funciona', d: 'Niveles, regímenes, quién la gestiona y obligaciones de empresa y personas.', ce: ['5.4'], tiempo: '1 sesión',
        bloques: [
          { t: 'tabla', cab: ['Nivel', 'Para quién', 'Se financia con'], filas: [
            ['Contributivo', 'Quien ha trabajado y cotizado: prestaciones según lo cotizado.', 'Cotizaciones de empresas y personas trabajadoras.'],
            ['No contributivo (asistencial)', 'Quien no ha cotizado lo suficiente y no tiene recursos: pensiones no contributivas, ingreso mínimo vital, subsidio por desempleo.', 'Impuestos.'],
            ['Complementario', 'Mejoras voluntarias: planes de pensiones, mejoras del convenio.', 'Aportaciones privadas.']
          ] },
          { t: 'p', x: 'Hay un <b>Régimen General</b> (personas que trabajan por cuenta ajena, como una TCAE contratada), un <b>Régimen Especial de Trabajadores Autónomos</b> y otros especiales. La gestionan el <b>INSS</b> (prestaciones), la <b>Tesorería General</b> (afiliación, altas, bajas y cuotas), el <b>SEPE</b> (desempleo) y las <b>mutuas colaboradoras</b> (accidentes de trabajo y, a menudo, bajas por enfermedad común).' },
          { t: 'tabla', cab: ['Obligación', 'Quién', 'Cuándo'], filas: [
            ['Inscribirse como empresa', 'La empresa', 'Antes de contratar a la primera persona.'],
            ['Afiliación', 'La empresa (o tú)', 'En tu primer trabajo. El número es para toda la vida.'],
            ['Alta', 'La empresa', 'Antes de que empieces a trabajar.'],
            ['Baja', 'La empresa', 'En los 3 días naturales siguientes al cese.'],
            ['Cotización', 'La empresa ingresa su parte y la tuya', 'Cada mes.']
          ] },
          { t: 'act', id: 'oblig', h: 'Obligaciones y control', ce: ['5.4'], modo: 'En pareja · 15 min',
            campos: [
              { k: 'test_o', t: 'test', items: [
                { q: 'Marcos empieza el lunes en una clínica. ¿Cuándo debe darle de alta la empresa?', ops: ['El lunes por la tarde', 'Antes de que empiece', 'En 3 días', 'Al mes'], ok: 1, fb: 'El alta es previa.' },
                { q: '¿Cómo comprueba Marcos que está de alta y cuántos días ha cotizado?', ops: ['Preguntando al jefe', 'Con su informe de vida laboral en la sede electrónica de la Seguridad Social', 'En el SEPE', 'No se puede'], ok: 1, fb: 'Se descarga con certificado digital, Cl@ve o SMS.' },
                { q: 'Si la empresa no ingresa las cotizaciones, ¿pierde Marcos sus prestaciones?', ops: ['Sí, siempre', 'No: la responsabilidad es de la empresa y la Seguridad Social puede adelantar las prestaciones', 'Solo el desempleo', 'Solo la asistencia sanitaria'], ok: 1, fb: 'Por eso conviene revisar la vida laboral.' }
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 4 ---------------- */
      {
        id: 'prestaciones', t: 'Las prestaciones', d: 'Qué te protege y cuánto cobrarías: baja médica y desempleo.', ce: ['5.4'], tiempo: '2 sesiones',
        bloques: [
          { t: 'tabla', cab: ['Prestación', 'Cuándo', 'Lo esencial'], filas: [
            ['Asistencia sanitaria', 'Enfermedad o accidente.', 'Atención médica, hospitalaria y farmacéutica.'],
            ['Incapacidad temporal por enfermedad común o accidente no laboral', 'Baja médica.', '180 días cotizados en los últimos 5 años (no se exigen para el accidente no laboral). Días 1-3: nada; 4-20: 60 %; desde el 21: 75 % de la base reguladora. Del día 4 al 15 paga la empresa.'],
            ['Incapacidad temporal por accidente de trabajo o enfermedad profesional', 'Baja por un daño del trabajo.', 'Sin cotización previa. 75 % desde el día siguiente a la baja. Hasta 365 días, prorrogables 180.'],
            ['Nacimiento y cuidado de menor', 'Nacimiento, adopción, guarda o acogimiento.', '100 % de la base reguladora. 20 semanas para cada progenitor en los nacimientos desde el 26 de noviembre de 2026 (34 en familias monoparentales); la semana nueva se puede pedir a partir del 1 de marzo de 2027. En los nacimientos anteriores, 19 semanas. Las 6 primeras tras el parto, obligatorias.'],
            ['Riesgo durante el embarazo o la lactancia', 'El puesto es peligroso (por ejemplo, exposición a citostáticos o radiaciones) y no se puede adaptar ni cambiar.', '100 % de la base reguladora.'],
            ['Incapacidad permanente', 'Secuelas tras la incapacidad temporal.', 'Parcial, total (para tu profesión), absoluta (para todo trabajo) y gran incapacidad.'],
            ['Jubilación', 'Por edad.', 'En 2026, 66 años y 10 meses, o 65 con 38 años y 3 meses cotizados; desde 2027, 67 años, o 65 con 38 años y 6 meses. Al menos 15 años cotizados.'],
            ['Muerte y supervivencia', 'Fallecimiento.', 'Viudedad, orfandad y auxilio por defunción.'],
            ['Desempleo', 'Pérdida involuntaria del empleo.', 'Al menos 360 días cotizados en 6 años. De 120 a 720 días. 70 % los primeros 180 días y 60 % después, con mínimos y máximos. Inscripción como demandante y acuerdo de actividad.']
          ] },
          { t: 'act', id: 'it_d', h: 'Calcula una baja médica', ce: ['5.4'], modo: 'Individual · 10 min',
            x: '<p>Prueba con Alba: base del mes anterior 1.525,83 €, 10 días de baja por gripe. Después, 25 días por una lumbalgia al movilizar a un residente (accidente de trabajo).</p>',
            campos: [
              { k: 'it_base', t: 'texto', l: 'Base de cotización del mes anterior (€)' },
              { k: 'it_dias', t: 'texto', l: 'Días de baja' },
              { k: 'it_tipo', t: 'sel', l: 'Tipo de contingencia', ops: ['Enfermedad común o accidente no laboral', 'Accidente de trabajo o enfermedad profesional'] }
            ] },
          { t: 'vista', v: 'it', doc: true },
          { t: 'act', id: 'paro_d', h: 'Calcula una prestación por desempleo', ce: ['5.4'], modo: 'Individual · 10 min',
            x: '<p>Prueba con un caso: 800 días cotizados en los últimos 6 años y una base media de 1.500 € al mes.</p>',
            campos: [
              { k: 'p_dias', t: 'texto', l: 'Días cotizados en los últimos 6 años' },
              { k: 'p_base', t: 'texto', l: 'Base media mensual de cotización de los últimos 180 días (€)' }
            ] },
          { t: 'vista', v: 'paro', doc: true },
          { t: 'act', id: 'casos_p', h: '¿Qué prestación corresponde?', ce: ['5.4'], modo: 'En pareja · 15 min',
            campos: [
              { k: 'clas_p', t: 'clas', cats: ['Incapacidad temporal', 'Riesgo durante el embarazo', 'Nacimiento y cuidado de menor', 'Desempleo', 'Ninguna'], items: [
                { x: 'Una TCAE se hace un esguince al resbalar en la planta.', ok: 0, fb: 'Accidente de trabajo.' },
                { x: 'Una TCAE embarazada manipula a diario residuos y excretas de pacientes tratados con citostáticos y no hay otro puesto.', ok: 1, fb: 'Suspensión con prestación del 100 %.' },
                { x: 'Termina el contrato de sustitución de Luis tras 400 días cotizados.', ok: 3, fb: 'Situación legal de desempleo.' },
                { x: 'Iván deja voluntariamente su empleo para viajar.', ok: 4, fb: 'La baja voluntaria no da derecho a desempleo.' },
                { x: 'Nace la hija de Sergio, TCAE en una residencia.', ok: 2, fb: '20 semanas también para él.' }
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 5 ---------------- */
      {
        id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas y tu autoevaluación.', ce: ['5.1', '5.2', '5.4'], tiempo: '20 min',
        bloques: [
          { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['5.1', '5.2', '5.4'], modo: 'Individual · 15 min',
            campos: [
              { k: 'test', t: 'test', items: [
                { q: 'El SMI de 2026 es de…', ops: ['1.134 € en 14 pagas', '1.184 € en 14 pagas', '1.221 € en 14 pagas', '1.286 € en 14 pagas'], ok: 2, fb: '1.286 € desde enero de 2027.' },
                { q: 'Como mínimo, al año hay…', ops: ['Una paga extra', 'Dos pagas extra', 'Tres pagas extra', 'Ninguna'], ok: 1, fb: 'Una en Navidad.' },
                { q: 'Las dietas son…', ops: ['Salario base', 'Complemento de puesto', 'Percepción no salarial', 'Horas extra'], ok: 2, fb: 'Compensan gastos.' },
                { q: 'La base de contingencias comunes incluye…', ops: ['Las horas extra', 'La prorrata de las pagas extra', 'El IRPF', 'Las dietas exentas'], ok: 1, fb: 'Las horas extra van a la de profesionales.' },
                { q: 'Tu cotización por contingencias comunes en 2026 es del…', ops: ['1,55 %', '4,70 %', '6,35 %', '23,60 %'], ok: 1, fb: 'La empresa paga el 23,60 %.' },
                { q: 'El líquido a percibir es…', ops: ['El salario base', 'Total devengado menos total a deducir', 'La base de cotización', 'El coste de la empresa'], ok: 1, fb: 'Lo que llega a tu cuenta.' },
                { q: 'El alta en la Seguridad Social debe hacerse…', ops: ['Antes de empezar a trabajar', 'En 3 días', 'Al cobrar la primera nómina', 'Si el contrato dura más de un mes'], ok: 0, fb: 'Es previa.' },
                { q: 'En una baja por enfermedad común, del día 4 al 15 paga…', ops: ['El INSS', 'La empresa', 'El SEPE', 'Nadie'], ok: 1, fb: 'Después, el INSS o la mutua.' },
                { q: 'Con 800 días cotizados, ¿cuántos días de paro tienes?', ops: ['120', '180', '240', '300'], ok: 2, fb: 'De 720 a 899 días: 240.' },
                { q: 'Para un bebé nacido desde el 26 de noviembre de 2026, la prestación por nacimiento es de…', ops: ['16 semanas al 60 %', '20 semanas al 100 % para cada progenitor', '12 meses', '4 semanas'], ok: 1, fb: '34 en familias monoparentales; la semana nueva se puede pedir a partir del 1 de marzo de 2027. Si nació antes, 19 semanas.' }
              ] }
            ] },
          { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['5.1', '5.2', '5.4'], modo: 'Individual · 5 min',
            campos: [
              { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
                { c: 'Salario y garantías (5.1)', d: ['Sé qué es el salario', 'Distingo salarial y no salarial', 'Conozco SMI y garantías', 'Además, lo comparo con mi convenio'] },
                { c: 'Nómina (5.2)', d: ['Conozco sus partes', 'Calculo bases y cotizaciones con ayuda', 'Calculo e interpreto una nómina', 'Además, explico cada diferencia entre nóminas'] },
                { c: 'Seguridad Social (5.4)', d: ['Nombro prestaciones', 'Conozco obligaciones', 'Identifico la prestación de cada caso', 'Además, calculo baja y desempleo'] }
              ] }
            ] }
        ]
      }
    ],

    vistas: vistas,
    fuentes: [
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430', x: 'Estatuto de los Trabajadores, texto consolidado (BOE)', d: 'salario, pagas extra, garantías' },
      { u: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-3815', x: 'Real Decreto 126/2026, salario mínimo interprofesional para 2026 (BOE)', d: 'SMI 2026' },
      { u: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24189', x: 'Real Decreto 1013/2026, salario mínimo interprofesional para 2027 (BOE)', d: 'SMI 2027' },
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-7296', x: 'Orden PJC/297/2026, de cotización a la Seguridad Social para 2026 (BOE)', d: 'tipos y bases de cotización' },
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11724', x: 'Ley General de la Seguridad Social, texto consolidado (BOE)', d: 'prestaciones' },
      { u: 'https://www.sepe.es/HomeSepe/Personas/distributiva-prestaciones.html', x: 'Prestaciones por desempleo (SEPE)', d: 'requisitos, cuantías mínimas y máximas y simulador' }
    ],
    docente: '<p>Tema interactivo de FOL (1.º Cuidados Auxiliares de Enfermería) para los criterios 5.1, 5.2 y 5.4 en la UD 4. Sigue los contenidos de la programación: salario, SMI y garantías, nómina, cotización e IRPF, sistema de Seguridad Social, prestaciones y desempleo.</p><p>Cifras comprobadas en el BOE en diciembre de 2026 (SMI de 2026 y 2027, Orden de cotización de 2026, Ley General de la Seguridad Social). Hay que actualizarlas cada año, en especial los tipos y la base máxima cuando se publique la orden de cotización de 2027.</p><p>Las calculadoras simplifican: la nómina no aplica bases mínimas por grupo ni calcula el porcentaje de IRPF; la incapacidad temporal usa la base del mes anterior entre 30; el desempleo no aplica los topes ligados al IPREM.</p>'
  };
})();
