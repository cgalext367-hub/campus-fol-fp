/* Tema interactivo · FOL (1.º Cuidados Auxiliares de Enfermería) · UD 6 «La representación de los trabajadores»
   CT 5, criterio 5.3. Contenidos de la programación didáctica de FOL.
   Incluye dos calculadoras (representación según la plantilla y coste de un acuerdo) y una simulación de negociación de un convenio de empresa.
   Reglas comprobadas en el BOE en diciembre de 2026: Estatuto de los Trabajadores, Ley de Prevención de Riesgos Laborales,
   Ley Orgánica de Libertad Sindical y Real Decreto-ley 17/1977 sobre relaciones de trabajo.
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
  function fmt(n, d) { return isFinite(n) ? n.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: true }) : '—'; }
  function eur(n) { return fmt(n, 2) + ' €'; }
  function tabla(filas) {
    return '<div class="tw"><table class="escala"><tbody>' + filas.map(function (f) {
      return '<tr><td>' + f[0] + '</td><td style="text-align:right">' + (f[2] ? '<b>' + f[1] + '</b>' : f[1]) + '</td></tr>';
    }).join('') + '</tbody></table></div>';
  }
  function nota(tipo, b, x) { return '<div class="note ' + tipo + '"><b>' + b + '</b> <span>' + x + '</span></div>'; }

  var vistas = {
    repres: function (R) {
      var n = Math.floor(num(R.r_n));
      if (!(n > 0)) return nota('t', 'Calculadora.', 'Escribe el número de personas en plantilla del centro.');
      var unit, cred = '—', prev, comSS = n >= 50 ? 'Sí, con reuniones al menos trimestrales' : 'No (a partir de 50 personas)';
      if (n < 6) unit = 'Ninguna (hacen falta al menos 6 personas)';
      else if (n <= 10) unit = '1 delegado o delegada de personal, si lo decide la mayoría';
      else if (n <= 30) unit = '1 delegado o delegada de personal';
      else if (n < 50) unit = '3 delegados o delegadas de personal';
      else {
        var c = n <= 100 ? 5 : n <= 250 ? 9 : n <= 500 ? 13 : n <= 750 ? 17 : n <= 1000 ? 21 : Math.min(75, 21 + 2 * Math.ceil((n - 1000) / 1000));
        unit = 'Comité de empresa de ' + c + ' miembros';
      }
      if (n >= 6) cred = (n <= 100 ? 15 : n <= 250 ? 20 : n <= 500 ? 30 : n <= 750 ? 35 : 40) + ' horas al mes por persona';
      if (n < 6) prev = 'Ninguno: la empresa consulta directamente a la plantilla';
      else if (n <= 30) prev = 'El delegado o delegada de personal';
      else if (n < 50) prev = '1, elegido por y entre los delegados de personal';
      else prev = (n <= 100 ? 2 : n <= 500 ? 3 : n <= 1000 ? 4 : n <= 2000 ? 5 : n <= 3000 ? 6 : n <= 4000 ? 7 : 8) + ' delegados o delegadas de prevención';
      return tabla([
        ['Representación unitaria', unit, true],
        ['Crédito de horas retribuidas', cred],
        ['Delegados de prevención', prev],
        ['Comité de seguridad y salud', comSS],
        ['Delegados sindicales con derechos legales', n > 250 ? 'Sí, si hay secciones sindicales de sindicatos con presencia en el comité' : 'No (a partir de 251 personas, salvo que lo mejore el convenio)']
      ]);
    },
    mesa: function (R) {
      var n = num(R.m_n), sal = num(R.m_sal), sub = v0(R.m_sub), nue = v0(R.m_nuevas), inv = v0(R.m_inv), ss = num(R.m_ss), pres = num(R.m_pres);
      if (!(n > 0 && sal > 0)) return nota('t', 'Calculadora.', 'Escribe la plantilla afectada y el salario bruto anual medio para calcular el coste del acuerdo.');
      if (!isFinite(ss)) ss = 30.65;
      var f = 1 + ss / 100, cSub = n * sal * sub / 100 * f, cNue = nue * sal * f, tot = cSub + cNue + inv;
      var h = tabla([
        ['Subida por persona', eur(sal * sub / 100) + ' al año (' + eur(sal * sub / 100 / 14) + ' por paga en 14 pagas)'],
        ['Coste de la subida salarial (con cotizaciones de la empresa)', eur(cSub)],
        ['Coste de las nuevas contrataciones', eur(cNue)],
        ['Inversión en seguridad, equipos o tecnología', eur(inv)],
        ['Coste total del acuerdo en el primer año', eur(tot), true]
      ]);
      if (pres > 0) h += tot <= pres ? nota('ok', 'Cabe en el presupuesto.', 'El acuerdo cuesta ' + eur(tot) + ' y la empresa dispone de ' + eur(pres) + '. Sobran ' + eur(pres - tot) + ' para otras mejoras.')
        : nota('warn', 'Supera el presupuesto.', 'Faltan ' + eur(tot - pres) + '. Opciones: escalonar la subida, cambiar dinero por medidas no salariales (descansos, formación, conciliación), ligar parte a objetivos de productividad o buscar financiación para la inversión.');
      return h + nota('info', 'Cotizaciones.', 'Se ha aplicado un ' + fmt(ss, 2) + ' % de cotización a cargo de la empresa (30,65 % en 2026 sin accidentes de trabajo, con contrato indefinido). Cámbialo si lo conoces.');
    }
  };

  window.CDATOS = {
    id: 'fol-representacion-negociacion',
    modulo: { k: 'fol', nombre: 'FOL', largo: 'Formación y Orientación Laboral', color: '#8C2A4E', dark: '#6B1F3B', t: '#F6E6EC', t2: '#EDD0DB' },
    ud: { n: 6, t: 'La representación de los trabajadores', tab: 'aprende' },
    titulo: 'Tema interactivo: a la mesa, representación y negociación colectiva',
    tipo: 'Tema interactivo',
    icono: 'users',
    lema: 'Quién te representa, cómo se negocia un convenio y qué pasa cuando no hay acuerdo. Y lo más importante: siéntate a negociar el convenio de una residencia, con números reales.',
    ra: { n: 5, x: 'CT 5: Interpretar el marco legal del trabajo y distinguir los derechos y obligaciones que se derivan de las relaciones laborales.' },
    ce: [
      { l: '5.3', x: 'En un supuesto de negociación colectiva tipo: describir el proceso de negociación, identificar las variables (salariales, seguridad e higiene, productividad tecnológicas) objeto de negociación, describir las posibles consecuencias y medidas, resultado de la negociación.' }
    ],
    entrega: {
      t: 'El acta de tu negociación en PDF',
      x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Incluye el proceso de negociación, las propuestas y el acuerdo por variables, el coste calculado y las consecuencias y medidas.'
    },
    privacidad: 'Los nombres de la empresa, del comité y de las personas son ficticios. No escribas datos reales.',

    pasos: [
      /* ---------------- PASO 1 ---------------- */
      {
        id: 'unitaria', t: 'Quién te representa en la empresa', d: 'Delegados de personal, comité de empresa y sus garantías.', ce: ['5.3'], tiempo: '1 sesión',
        bloques: [
          { t: 'p', x: 'La <b>representación unitaria</b> la elige toda la plantilla, esté afiliada o no, cada <b>4 años</b>. En los centros de 11 a 49 personas (o de 6 a 10, si la mayoría lo decide) hay <b>delegados o delegadas de personal</b>; desde 50 personas, un <b>comité de empresa</b>.' },
          { t: 'tabla', cab: ['Competencias', 'Garantías de sus miembros'], filas: [
            ['Recibir información sobre la marcha de la empresa, contratos (copia básica), sanciones, absentismo, accidentes.', 'Crédito de horas retribuidas al mes para su labor (de 15 a 40 según la plantilla).'],
            ['Emitir informe antes de decisiones importantes: reestructuraciones, cambios de horario, traslados, despidos colectivos.', 'No pueden ser despedidos ni sancionados por su actividad de representación.'],
            ['Vigilar que se cumplan las normas laborales, de prevención y de Seguridad Social.', 'Prioridad de permanencia en la empresa en traslados y despidos por causas objetivas.'],
            ['Negociar convenios y acuerdos de empresa.', 'Expediente contradictorio antes de sancionarles por faltas graves o muy graves.'],
            ['Convocar asambleas y defender a la plantilla ante la empresa.', 'Si su despido es improcedente, deciden ellos entre readmisión e indemnización.']
          ] },
          { t: 'act', id: 'calc_r', h: '¿Cuántos representantes?', ce: ['5.3'], modo: 'Individual · 10 min',
            x: '<p>Prueba con la residencia del caso de este tema (120 personas), con tu centro de prácticas y con una clínica de 35 personas.</p>',
            campos: [
              { k: 'r_n', t: 'texto', l: 'Personas en plantilla del centro' }
            ] },
          { t: 'vista', v: 'repres', doc: true }
        ]
      },
      /* ---------------- PASO 2 ---------------- */
      {
        id: 'sindical', t: 'La representación sindical', d: 'Libertad sindical, sindicatos y asociaciones empresariales.', ce: ['5.3'], tiempo: '1 sesión',
        bloques: [
          { t: 'p', x: 'La <b>libertad sindical</b> es un derecho fundamental: puedes fundar un sindicato, afiliarte al que quieras o no afiliarte a ninguno, sin que nadie te pueda discriminar por ello. Los sindicatos actúan en la empresa mediante <b>secciones sindicales</b> (las personas afiliadas) y, en centros de más de 250 personas, con <b>delegados sindicales</b> que tienen las mismas garantías que el comité.' },
          { t: 'claves', items: [
            { ic: 'users', b: 'Sindicatos más representativos', p: 'Los que obtienen un porcentaje mínimo de representantes en las elecciones de todo el Estado o de una comunidad autónoma. Pueden negociar convenios de ámbito amplio y participar en organismos públicos.' },
            { ic: 'brief', b: 'Asociaciones empresariales', p: 'Representan a las empresas en la negociación de los convenios de sector, por ejemplo, las patronales de residencias o de sanidad privada.' },
            { ic: 'scale', b: 'Representación unitaria y sindical', p: 'Conviven. En la empresa, puede negociar el convenio el comité o las secciones sindicales que sumen la mayoría del comité.' }
          ] },
          { t: 'act', id: 'sind', h: 'Libertad sindical en casos', ce: ['5.3'], modo: 'En pareja · 10 min',
            campos: [
              { k: 'test_sind', t: 'test', items: [
                { q: 'En la entrevista de trabajo preguntan a Laura si está afiliada a un sindicato.', ops: ['Es una pregunta normal', 'Vulnera su libertad sindical: no tiene que responder', 'Debe responder la verdad', 'Solo si es para un puesto fijo'], ok: 1, fb: 'Nadie está obligado a declarar su afiliación.' },
                { q: '¿Quién vota en las elecciones al comité de empresa?', ops: ['Solo las personas afiliadas', 'Toda la plantilla con los requisitos legales', 'Solo el personal fijo', 'La dirección'], ok: 1, fb: 'Representación unitaria: toda la plantilla.' },
                { q: 'Una residencia de 40 personas, ¿tiene derecho legal a delegados sindicales con garantías?', ops: ['Sí', 'No: hace falta más de 250 personas, salvo que lo mejore el convenio', 'Solo si hay huelga', 'Solo si lo pide la empresa'], ok: 1, fb: 'Sí puede haber sección sindical.' }
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 3 ---------------- */
      {
        id: 'convenio', t: 'El convenio colectivo y cómo se negocia', d: 'Partes, contenido, tramitación y vigencia.', ce: ['5.3'], tiempo: '1 sesión',
        bloques: [
          { t: 'p', x: 'El <b>convenio colectivo</b> es el acuerdo entre la representación del personal y la de las empresas que fija las condiciones de trabajo de un sector o de una empresa. Obliga a todas las empresas y personas de su ámbito, estén afiliadas o no.' },
          { t: 'flujo', rutas: [ { b: 'El proceso de negociación', pasos: ['Una parte promueve la negociación por escrito: legitimación, ámbito y materias', 'La otra responde y en un mes se constituye la comisión negociadora', 'Plataforma sindical y propuesta empresarial', 'Negociación de buena fe por materias, con calendario', 'Acuerdo: mayoría de cada una de las dos representaciones', 'Registro en 15 días ante la autoridad laboral', 'Publicación en el boletín oficial y entrada en vigor'] } ] },
          { t: 'tabla', cab: ['Contenido', 'Ejemplos'], filas: [
            ['Mínimo obligatorio', 'Partes que lo firman; ámbito personal, funcional, territorial y temporal; procedimientos para no aplicarlo en casos justificados; forma de denunciarlo; comisión paritaria.'],
            ['Materias habituales', 'Salarios y complementos, jornada y turnos, vacaciones y permisos, clasificación profesional, prevención de riesgos, formación, igualdad, régimen disciplinario, mejoras de la incapacidad temporal.']
          ] },
          { t: 'nota', tipo: 'info', b: 'Vigencia.', x: 'Dura lo que pacten las partes. Si nadie lo denuncia, se prorroga de año en año. Una vez denunciado y terminado su plazo, sigue vigente mientras se negocia el nuevo, salvo pacto en contrario. Si pasa un año sin acuerdo, las partes deben acudir a la mediación.' },
          { t: 'act', id: 'fases', h: 'Ordena el proceso', ce: ['5.3'], modo: 'Individual · 10 min',
            campos: [
              { k: 'clas_fases', t: 'clas', cats: ['1.º', '2.º', '3.º', '4.º', '5.º'], items: [
                { x: 'El comité comunica por escrito a la dirección que quiere negociar un nuevo convenio.', ok: 0, fb: 'Promoción de la negociación.' },
                { x: 'Se constituye la comisión negociadora con las dos partes.', ok: 1, fb: 'En el plazo de un mes.' },
                { x: 'Cada parte presenta su plataforma o su propuesta y se negocia por materias.', ok: 2, fb: 'Con buena fe.' },
                { x: 'La mayoría de cada representación firma el acuerdo.', ok: 3, fb: 'Aprobación.' },
                { x: 'El convenio se registra y se publica en el boletín oficial.', ok: 4, fb: 'Entra en vigor.' }
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 4 ---------------- */
      {
        id: 'mesa', t: 'Simulación: el convenio de la Residencia Olivar Alto', d: 'Negocia por variables, calcula el coste y valora las consecuencias.', ce: ['5.3'], tiempo: '2 o 3 sesiones',
        bloques: [
          { t: 'ej', abierto: true, s: 'El caso', x: '<p>La <b>Residencia Olivar Alto</b> (ficticia) tiene 120 personas en plantilla, 60 de ellas TCAE, con un salario bruto anual medio de 18.000 €. Su convenio de empresa ha vencido. Hay mucho absentismo por lesiones de espalda, dos agresiones de residentes con demencia este año y quejas por los turnos de noche. La empresa dice que puede dedicar 60.000 € más el primer año.</p><p><b>Plataforma del comité:</b> subida del 4 %, dos TCAE más en el turno de noche, grúas de movilización en todas las plantas, formación en manejo de conductas agresivas y que la baja por enfermedad se cobre al 100 % desde el primer día.</p><p><b>Propuesta de la dirección:</b> subida del 1,5 %, una TCAE más, compra de grúas en dos años, registro de cuidados con tabletas y un plus por bajar el absentismo.</p>' },
          { t: 'tabla', cab: ['Variable', 'Qué se negocia en este caso'], filas: [
            ['Salariales', 'Porcentaje de subida, plus de nocturnidad, complemento de la incapacidad temporal.'],
            ['Seguridad e higiene', 'Grúas y ayudas a la movilización, formación, protocolo frente a agresiones, evaluación de riesgos psicosociales.'],
            ['Productividad', 'Ratio de residentes por TCAE, plus ligado a la reducción del absentismo, organización de los turnos.'],
            ['Tecnológicas', 'Registro de cuidados con tabletas, formación digital, sensores de caídas, garantías de desconexión y de protección de datos.']
          ] },
          { t: 'act', id: 'roles', h: 'Prepara tu papel', ce: ['5.3'], modo: 'En grupos de 6 (3 por parte) · 30 min',
            campos: [
              { k: 'parte', t: 'radio', l: '¿Qué parte representas?', ops: ['Comité de empresa', 'Dirección de la residencia'] },
              { k: 'objetivos', t: 'area', l: 'Vuestros objetivos, ordenados de más a menos importantes, y vuestro límite en cada uno (lo mínimo o lo máximo que aceptaríais).', rows: 5, min: 60 },
              { k: 'argumentos', t: 'area', l: 'Tres argumentos con datos para defender vuestra postura.', rows: 4, min: 50 }
            ] },
          { t: 'act', id: 'acta', h: 'El acta del acuerdo por variables', ce: ['5.3'], modo: 'En grupo · 45 min',
            campos: [
              { k: 'var', t: 'filas', l: 'Acuerdos de la mesa', item: 'Variable', min: 4, max: 8,
                cols: [
                  { k: 'tipo', l: 'Tipo', t: 'sel', ops: ['Salarial', 'Seguridad e higiene', 'Productividad', 'Tecnológica'] },
                  { k: 'acuerdo', l: 'Qué se acuerda', ph: 'Ej.: subida del 2,5 % este año' },
                  { k: 'conseq', l: 'Consecuencia prevista', ph: 'Ej.: menos rotación del personal' }
                ] }
            ] },
          { t: 'act', id: 'coste', h: 'Calcula el coste del acuerdo', ce: ['5.3'], modo: 'En grupo · 15 min',
            campos: [
              { k: 'm_n', t: 'texto', l: 'Personas afectadas por la subida' },
              { k: 'm_sal', t: 'texto', l: 'Salario bruto anual medio (€)' },
              { k: 'm_sub', t: 'texto', l: 'Subida pactada (%)' },
              { k: 'm_nuevas', t: 'texto', l: 'Nuevas contrataciones a tiempo completo', opc: true },
              { k: 'm_inv', t: 'texto', l: 'Inversión en seguridad o tecnología este año (€)', opc: true },
              { k: 'm_ss', t: 'texto', l: 'Cotización de la empresa (%) (si lo dejas vacío, 30,65)', opc: true },
              { k: 'm_pres', t: 'texto', l: 'Presupuesto que dice tener la empresa (€)', opc: true }
            ] },
          { t: 'vista', v: 'mesa', doc: true },
          { t: 'act', id: 'result', h: 'Resultado y consecuencias', ce: ['5.3'], modo: 'En grupo · 20 min',
            campos: [
              { k: 'res', t: 'radio', l: 'Resultado de la negociación', ops: ['Acuerdo total', 'Acuerdo parcial', 'Sin acuerdo'] },
              { k: 'medidas', t: 'area', l: 'Describe las consecuencias del resultado para la plantilla, la empresa y los residentes, y las medidas siguientes (firma, registro y publicación; o mediación, convocatoria de huelga con servicios mínimos, nueva reunión…).', rows: 6, min: 80 },
              { k: 'reflex', t: 'area', l: '¿Qué técnica de negociación os funcionó mejor? ¿Qué cederíais de otra manera?', rows: 3, min: 30 }
            ] }
        ]
      },
      /* ---------------- PASO 5 ---------------- */
      {
        id: 'conflictos', t: 'Cuando no hay acuerdo: conflictos y huelga', d: 'Conflicto colectivo, huelga, cierre patronal y solución extrajudicial.', ce: ['5.3'], tiempo: '1 sesión',
        bloques: [
          { t: 'tabla', cab: ['Medida', 'Lo esencial'], filas: [
            ['Conflicto colectivo', 'Discrepancia que afecta a un grupo de personas (por ejemplo, cómo interpretar un artículo del convenio). Se puede plantear ante la autoridad laboral, la mediación o el juzgado.'],
            ['Huelga', 'Derecho fundamental: dejar de trabajar de forma colectiva para defender intereses profesionales. La declara la representación del personal o la plantilla y se comunica con 5 días naturales de antelación (10 en servicios públicos). Hay un comité de huelga de 12 personas como máximo.'],
            ['Servicios mínimos', 'En servicios esenciales, como la sanidad o las residencias, la autoridad fija los servicios mínimos para garantizar la atención. Las personas designadas deben cumplirlos.'],
            ['Efectos de la huelga', 'Se suspende el contrato: no se cobra salario ni se cotiza (se pasa a una situación de alta especial). La empresa no puede sustituir a quienes hacen huelga ni sancionarles por ello.'],
            ['Huelga ilegal', 'Por motivos políticos o ajenos al interés profesional, de solidaridad sin interés propio, para cambiar un convenio vigente, o sin cumplir el procedimiento.'],
            ['Cierre patronal', 'Solo si hay peligro notorio de violencia o daños graves, ocupación ilegal del centro o irregularidades que impiden gravemente trabajar.'],
            ['Solución extrajudicial', 'Mediación y arbitraje. En Andalucía, el SERCLA (Sistema Extrajudicial de Resolución de Conflictos Laborales de Andalucía).']
          ] },
          { t: 'act', id: 'huelga', h: 'Casos de huelga', ce: ['5.3'], modo: 'En pareja · 15 min',
            campos: [
              { k: 'test_h', t: 'test', items: [
                { q: 'El comité de Olivar Alto convoca huelga el lunes y avisa el viernes anterior.', ops: ['Es correcto', 'Incumple el preaviso: 5 días naturales, o 10 si es un servicio público', 'No hace falta avisar', 'Basta un día'], ok: 1, fb: 'Como mínimo hacen falta 5 días; si la residencia presta un servicio público (por ejemplo, con plazas concertadas), 10.' },
                { q: 'La residencia contrata a personal de una ETT para cubrir a quienes hacen huelga.', ops: ['Es legal', 'Está prohibido', 'Solo para los servicios mínimos', 'Si la huelga dura más de 3 días'], ok: 1, fb: 'Vulnera el derecho de huelga.' },
                { q: 'Una TCAE designada para los servicios mínimos quiere hacer huelga.', ops: ['Puede', 'Debe cumplir los servicios mínimos', 'Elige ella', 'Puede si avisa'], ok: 1, fb: 'Garantizan la atención de los residentes.' },
                { q: 'Durante la huelga, quien la secunda…', ops: ['Cobra igual', 'No cobra salario de esos días ni cotiza', 'Pierde el empleo', 'Cobra paro'], ok: 1, fb: 'Suspensión del contrato.' }
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 6 ---------------- */
      {
        id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas y tu autoevaluación.', ce: ['5.3'], tiempo: '20 min',
        bloques: [
          { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['5.3'], modo: 'Individual · 15 min',
            campos: [
              { k: 'test', t: 'test', items: [
                { q: 'Un centro de 25 personas elige…', ops: ['Un comité de 5', '1 delegado o delegada de personal', '3 delegados', 'Nada'], ok: 1, fb: 'Hasta 30, uno.' },
                { q: 'Un centro de 120 personas tiene…', ops: ['3 delegados', 'Un comité de 5', 'Un comité de 9', 'Un comité de 13'], ok: 2, fb: 'De 101 a 250, nueve.' },
                { q: 'El mandato de la representación dura…', ops: ['2 años', '4 años', '5 años', 'Indefinido'], ok: 1, fb: 'Siguen en funciones hasta nuevas elecciones.' },
                { q: 'El convenio colectivo obliga a…', ops: ['Solo a las personas afiliadas', 'Toda la plantilla y las empresas de su ámbito', 'Solo a quien lo firma', 'Solo al personal fijo'], ok: 1, fb: 'Eficacia general.' },
                { q: 'Para aprobar un convenio hace falta…', ops: ['Unanimidad', 'La mayoría de cada una de las dos representaciones', 'La firma de la autoridad laboral', 'Un referéndum'], ok: 1, fb: 'Luego se registra y publica.' },
                { q: 'Una variable de seguridad e higiene en una residencia es…', ops: ['El plus de nocturnidad', 'La compra de grúas de movilización', 'Las tabletas de registro', 'El salario base'], ok: 1, fb: 'Reduce lesiones de espalda.' },
                { q: 'Un plus ligado a reducir el absentismo es una variable…', ops: ['Tecnológica', 'De productividad', 'De seguridad', 'Sindical'], ok: 1, fb: 'Aunque también es salarial.' },
                { q: 'Un convenio denunciado y vencido, mientras se negocia el nuevo…', ops: ['Deja de aplicarse', 'Sigue vigente, salvo pacto en contrario', 'Se aplica la ley sin más', 'Lo decide la empresa'], ok: 1, fb: 'Al año, mediación obligatoria.' },
                { q: 'La huelga de solidaridad sin interés profesional propio es…', ops: ['Legal', 'Ilegal', 'Obligatoria', 'Un cierre patronal'], ok: 1, fb: 'Debe afectar al interés de quien la hace.' },
                { q: 'El sistema andaluz de mediación y arbitraje laboral es…', ops: ['El SEPE', 'El SERCLA', 'La Inspección de Trabajo', 'El FOGASA'], ok: 1, fb: 'Sistema Extrajudicial de Resolución de Conflictos Laborales de Andalucía.' }
              ] }
            ] },
          { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['5.3'], modo: 'Individual · 5 min',
            campos: [
              { k: 'rub', t: 'rub', l: 'Rúbrica del tema (criterio 5.3)', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
                { c: 'Proceso de negociación', d: ['Sé que existe', 'Conozco sus fases', 'Lo describo y lo sigo en la simulación', 'Además, preparo objetivos, límites y argumentos'] },
                { c: 'Variables de la negociación', d: ['Nombro alguna', 'Distingo salariales, de seguridad, de productividad y tecnológicas', 'Propongo acuerdos para cada tipo', 'Además, calculo su coste'] },
                { c: 'Consecuencias y medidas', d: ['Nombro alguna', 'Describo consecuencias del acuerdo', 'Describo consecuencias y medidas según el resultado', 'Además, valoro el impacto en residentes y plantilla'] }
              ] }
            ] }
        ]
      }
    ],

    vistas: vistas,
    fuentes: [
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430', x: 'Estatuto de los Trabajadores, texto consolidado (BOE)', d: 'representación unitaria y convenio colectivo' },
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1985-16660', x: 'Ley Orgánica 11/1985, de Libertad Sindical (BOE)', d: 'secciones y delegados sindicales' },
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1977-6061', x: 'Real Decreto-ley 17/1977, sobre relaciones de trabajo (BOE)', d: 'huelga, conflicto colectivo y cierre patronal' },
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1995-24292', x: 'Ley 31/1995, de Prevención de Riesgos Laborales (BOE)', d: 'delegados de prevención y comité de seguridad y salud' }
    ],
    docente: '<p>Tema interactivo de FOL (1.º Cuidados Auxiliares de Enfermería) para el criterio 5.3 en la UD 6. Sigue los contenidos de la programación: representación unitaria y sindical, convenio colectivo y negociación, conflictos, huelga, servicios mínimos, cierre patronal y solución extrajudicial.</p><p>El paso 4 es el supuesto de negociación tipo que pide el criterio: grupos de seis, tres por cada parte, con el acta por variables y el coste calculado. Es aconsejable que una persona observe y anote las técnicas usadas.</p><p>Reglas comprobadas en el BOE en diciembre de 2026. Los tipos de cotización de la calculadora son los de 2026.</p>'
  };
})();
