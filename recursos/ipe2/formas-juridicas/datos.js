/* Tema interactivo · IPE II · UD 9 «Formas jurídicas e impuestos»
   RA 5, CE g. Contenidos de la programación didáctica de IPE II.
   Incluye dos calculadoras (liquidación del IVA y pago fraccionado del IRPF) que salen también en el PDF.
   Válido para 2.º Imagen para el Diagnóstico y Medicina Nuclear (IDI) y 2.º Administración y Finanzas (AFA).
   Datos comprobados en el BOE (diciembre de 2026): capital mínimo de la SL y de la SA, sociedades laborales,
   cooperativas andaluzas, cuota reducida de autónomos y tipos del Impuesto sobre Sociedades.
   Textos, casos y actividades originales. Personas y empresas ficticias.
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
  function eur(n) { return isFinite(n) ? n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: true }) + ' €' : '—'; }
  function v0(R, k) { var n = num(R[k]); return isFinite(n) ? n : 0; }
  function tabla(filas) {
    return '<div class="tw"><table class="escala"><tbody>' + filas.map(function (f) {
      return '<tr><td>' + f[0] + '</td><td style="text-align:right;white-space:nowrap">' + (f[2] ? '<b>' + f[1] + '</b>' : f[1]) + '</td></tr>';
    }).join('') + '</tbody></table></div>';
  }
  function nota(tipo, b, x) { return '<div class="note ' + tipo + '"><b>' + b + '</b> <span>' + x + '</span></div>'; }
  function falta(que) { return nota('t', 'Calculadora.', 'Escribe ' + que + ' para ver el resultado. Usa solo números, sin el símbolo €.'); }

  var vistas = {
    iva: function (R) {
      var b21 = v0(R, 'iv_v21'), b10 = v0(R, 'iv_v10'), b4 = v0(R, 'iv_v4'), c21 = v0(R, 'iv_c21'), c10 = v0(R, 'iv_c10'), c4 = v0(R, 'iv_c4');
      if (!(b21 || b10 || b4)) return falta('las bases de las ventas del trimestre');
      var rep = b21 * 0.21 + b10 * 0.10 + b4 * 0.04, sop = c21 * 0.21 + c10 * 0.10 + c4 * 0.04, res = rep - sop;
      var h = tabla([['IVA repercutido (cobrado a clientes)', eur(rep)], ['IVA soportado deducible (pagado a proveedores)', eur(sop)], [res >= 0 ? 'Resultado: a ingresar en Hacienda' : 'Resultado: a compensar o devolver', eur(Math.abs(res)), true]]);
      h += nota('info', 'Recuerda.', 'El IVA no es un ingreso ni un gasto de la empresa: lo cobra por cuenta de Hacienda y se lo entrega cada trimestre. Resérvalo en la tesorería.');
      return h;
    },
    irpf: function (R) {
      var ing = num(R.ir_ing), gas = num(R.ir_gas);
      if (!(ing > 0)) return falta('los ingresos acumulados desde enero');
      gas = isFinite(gas) ? gas : 0;
      var rn = ing - gas, ant = v0(R, 'ir_ant'), ret = v0(R, 'ir_ret'), pago = rn * 0.20 - ant - ret;
      return tabla([['Rendimiento neto acumulado (ingresos − gastos)', eur(rn)], ['20 % del rendimiento neto', eur(rn * 0.20)], ['− Pagos fraccionados de trimestres anteriores', eur(ant)], ['− Retenciones soportadas en el año', eur(ret)], ['Pago fraccionado de este trimestre', eur(Math.max(0, pago)), true]]) +
        (pago < 0 ? nota('info', 'Sale cero.', 'Si el resultado es negativo, ese trimestre no se paga nada.') : '') +
        nota('t', 'Es un anticipo.', 'Lo pagado se descuenta en la declaración anual de la renta, donde se calcula el impuesto definitivo.');
    }
  };

  window.CDATOS = {
    id: 'formas-juridicas',
    modulo: { k: 'ipe2', nombre: 'IPE II', largo: 'Itinerario personal para la empleabilidad II', color: '#B8401A', dark: '#8F3013', t: '#FBEAE2', t2: '#F5D5C7' },
    ud: { n: 9, t: 'Formas jurídicas e impuestos', tab: 'aprende' },
    titulo: 'Tema interactivo: forma jurídica, trámites e impuestos',
    tipo: 'Tema interactivo',
    icono: 'scale',
    lema: 'Autónomo, sociedad limitada o cooperativa: cómo elegir la forma jurídica de tu proyecto, qué trámites hay que hacer para empezar, qué impuestos se pagan y cómo afectan a su viabilidad.',
    perfiles: [
      { k: 'idi', t: 'Imagen para el Diagnóstico y Medicina Nuclear', corto: 'IDI' },
      { k: 'afa', t: 'Administración y Finanzas', corto: 'AFA' }
    ],
    ra: { n: 5, x: 'Desarrolla un proyecto emprendedor de innovación social y/o tecnológica aplicada en colaboración con el entorno.' },
    ce: [
      { l: 'g', x: 'Se han aplicado las estrategias necesarias para analizar la viabilidad del proyecto emprendedor.' }
    ],
    entrega: {
      t: 'Tu tema en PDF',
      x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Incluye la forma jurídica elegida para vuestro proyecto y su justificación, vuestros trámites, el calendario de impuestos, las calculadoras y la revisión de la viabilidad.'
    },
    privacidad: 'Usa datos inventados o de vuestro proyecto. No escribas datos fiscales reales tuyos, de tu familia ni de tu empresa de prácticas.',
    vistas: vistas,

    pasos: [
      /* ---------------- PASO 1 ---------------- */
      {
        id: 'formas', t: 'Las formas jurídicas', d: 'Qué opciones hay y con qué criterios se elige.', ce: ['g'], tiempo: '2 sesiones',
        bloques: [
          { t: 'p', x: 'La <b>forma jurídica</b> es el «traje legal» de la empresa. Decide quién responde de las deudas, cuántas personas hacen falta, cuánto capital, qué impuestos se pagan y qué trámites hay que hacer.' },
          { t: 'tabla', cab: ['Forma', 'Personas', 'Capital mínimo', 'Responsabilidad por deudas', 'Impuesto sobre el beneficio'], filas: [
            ['Empresario individual (autónomo)', '1', 'No hay', 'Ilimitada: responde con todo su patrimonio presente y futuro', 'IRPF'],
            ['Comunidad de bienes y sociedad civil', '2 o más', 'No hay', 'Ilimitada de los socios', 'IRPF de cada socio (la sociedad civil con actividad mercantil, Sociedades)'],
            ['Sociedad de responsabilidad limitada (SL)', '1 o más', '1 € (con reglas especiales hasta llegar a 3.000 €)', 'Limitada al capital aportado', 'Impuesto sobre Sociedades'],
            ['Sociedad anónima (SA)', '1 o más', '60.000 €', 'Limitada al capital aportado', 'Impuesto sobre Sociedades'],
            ['Sociedad laboral (SL o SA laboral)', '2 o más', 'El de la SL o la SA', 'Limitada', 'Impuesto sobre Sociedades'],
            ['Sociedad cooperativa (andaluza)', '2 o más personas socias', 'Lo fijan los estatutos', 'Limitada a las aportaciones suscritas al capital', 'Impuesto sobre Sociedades, con régimen fiscal propio']
          ] },
          { t: 'nota', tipo: 'info', b: 'SL con menos de 3.000 € de capital.', x: 'Mientras no alcance esa cifra, debe destinar al menos el 20 % del beneficio a una reserva y, si se liquida sin poder pagar sus deudas, los socios responden de la diferencia hasta 3.000 €.' },
          { t: 'nota', tipo: 't', b: 'Sociedad laboral.', x: 'La mayoría del capital es de personas que trabajan en ella con contrato indefinido, y nadie puede tener más de un tercio del capital (salvo excepciones, como empezar dos socios al 50 % y ajustarse en 36 meses).' },
          { t: 'h', x: 'Criterios para elegir' },
          { t: 'lista', items: ['<b>Número de promotores</b>: una persona sola o un equipo.', '<b>Responsabilidad</b>: si arriesgas tu patrimonio personal o solo lo aportado.', '<b>Capital y financiación</b>: cuánto podéis aportar y qué piden los bancos.', '<b>Impuestos</b>: el IRPF es progresivo y sube con el beneficio; el Impuesto sobre Sociedades tiene tipos fijos.', '<b>Trámites y costes</b>: el autónomo es más rápido y barato de crear y de gestionar.', '<b>Valores e imagen</b>: una cooperativa o una sociedad laboral transmiten participación y economía social.'] },
          { t: 'act', id: 'elige', h: '¿Qué forma les conviene?', ce: ['g'], modo: 'Individual · 15 min',
            campos: [
              { k: 'clas_forma', t: 'clas', cats: ['Autónomo', 'Sociedad limitada', 'Sociedad anónima', 'Cooperativa o sociedad laboral'], items: [
                { x: 'Carla abrirá sola una pequeña asesoría con poca inversión y quiere empezar ya.', ok: 0, fb: 'Rápido y barato; asume responsabilidad ilimitada.' },
                { x: 'Tres socios invierten 120.000 € en una clínica y no quieren arriesgar su vivienda.', ok: 1, fb: 'Responsabilidad limitada sin necesidad de 60.000 € de capital mínimo.' },
                { x: 'Cinco técnicos quieren ser a la vez trabajadores y dueños, con un voto por persona.', ok: 3, fb: 'Cooperativa: democracia y economía social.' },
                { x: 'Un gran grupo quiere captar capital de muchos inversores y quizá cotizar en bolsa.', ok: 2, fb: 'La SA facilita la entrada de muchos accionistas.' }
              ] },
            { k: 'forma_proy', t: 'sel', l: 'Forma jurídica elegida para vuestro proyecto', ops: ['Empresario individual (autónomo)', 'Comunidad de bienes', 'Sociedad limitada', 'Sociedad anónima', 'Sociedad limitada laboral', 'Cooperativa', 'Asociación o fundación'] },
            { k: 'forma_porque', t: 'area', l: 'Justificad la elección con al menos tres criterios (personas, responsabilidad, capital, impuestos, trámites, valores).', rows: 5, min: 60 }
            ] }
        ]
      },
      /* ---------------- PASO 2 ---------------- */
      {
        id: 'tramites', t: 'Trámites para constituir y poner en marcha', d: 'Dónde y en qué orden se hacen los trámites.', ce: ['g'], tiempo: '1 sesión',
        bloques: [
          { t: 'p', x: 'Muchos trámites se pueden hacer a la vez y por internet a través de los <b>Puntos de Atención al Emprendimiento</b> y el Documento Único Electrónico (DUE), que sirve para dar de alta a una persona autónoma o crear una sociedad limitada.' },
          { t: 'flujo', rutas: [
            { b: 'Persona autónoma', pasos: ['Alta censal en Hacienda (declaración censal, modelo 036)', 'Alta en el Régimen de Autónomos de la Seguridad Social', 'Licencia o declaración responsable en el ayuntamiento', 'Si contrata: inscripción como empresa en la Seguridad Social'] },
            { b: 'Sociedad limitada', pasos: ['Certificación negativa de denominación (Registro Mercantil Central)', 'Aportación del capital en una cuenta bancaria', 'Estatutos y escritura ante notario', 'NIF provisional', 'Inscripción en el Registro Mercantil', 'NIF definitivo y alta censal', 'Alta de socios y trabajadores en la Seguridad Social', 'Licencia o declaración responsable en el ayuntamiento'] }
          ] },
          { t: 'nota', tipo: 'info', b: 'Cuota reducida para nuevas personas autónomas.', x: 'Quien se da de alta por primera vez (o no lo ha estado en los dos años anteriores) paga una cuota reducida durante los doce primeros meses; puede mantenerla otros doce si sus rendimientos netos no llegan al salario mínimo interprofesional. Su importe lo fija cada año la Ley de Presupuestos. Después, la cuota depende de los rendimientos netos.' },
          { t: 'nota', tipo: 't', b: { idi: 'En tu sector.', afa: 'En tu sector.', todos: 'Autorizaciones del sector.' }, x: { idi: 'Un centro de diagnóstico por imagen necesita, además, la autorización sanitaria de la Consejería de Salud y, por usar rayos X, la declaración e inscripción de la instalación de radiodiagnóstico en el registro correspondiente y un programa de protección radiológica.', afa: 'Una asesoría no necesita autorizaciones especiales, pero sí cumplir la protección de datos de sus clientes y, si presenta impuestos en su nombre, la colaboración social con la Agencia Tributaria.', todos: 'Algunas actividades necesitan autorizaciones propias: por ejemplo, un centro de diagnóstico por imagen necesita autorización sanitaria y registrar su instalación de rayos X. Elige tu ciclo arriba para ver el caso de tu sector.' } },
          { t: 'act', id: 'donde', h: '¿Dónde se hace?', ce: ['g'], modo: 'Individual · 10 min',
            campos: [
              { k: 'clas_tram', t: 'clas', cats: ['Hacienda', 'Seguridad Social', 'Notaría y Registro Mercantil', 'Ayuntamiento'], items: [
                { x: 'Declaración censal de inicio de actividad.', ok: 0, fb: 'Modelo 036.' },
                { x: 'Alta en el Régimen de Autónomos.', ok: 1, fb: 'Tesorería General de la Seguridad Social.' },
                { x: 'Escritura de constitución de la SL.', ok: 2, fb: 'Ante notario; después, inscripción.' },
                { x: 'Licencia de apertura o declaración responsable.', ok: 3, fb: 'Según la actividad y el municipio.' },
                { x: 'Obtener el NIF de la sociedad.', ok: 0, fb: 'Agencia Tributaria.' },
                { x: 'Dar de alta a la primera trabajadora contratada.', ok: 1, fb: 'Antes de que empiece a trabajar.' }
              ] },
              { k: 'tram_proy', t: 'filas', l: 'Trámites de vuestro proyecto', item: 'Trámite', min: 4, max: 10,
                cols: [
                  { k: 'tr', l: 'Trámite', ph: 'Qué hay que hacer' },
                  { k: 'org', l: 'Organismo', t: 'sel', ops: ['Hacienda', 'Seguridad Social', 'Notaría', 'Registro Mercantil', 'Ayuntamiento', 'Consejería', 'Otro'] },
                  { k: 'coste', l: 'Coste aproximado (€)', ph: '0' }
                ] }
            ] }
        ]
      },
      /* ---------------- PASO 3 ---------------- */
      {
        id: 'impuestos', t: 'Los impuestos de la empresa', d: 'IVA, IRPF, Impuesto sobre Sociedades e impuestos locales.', ce: ['g'], tiempo: '2 sesiones',
        bloques: [
          { t: 'tabla', cab: ['Impuesto', 'Qué grava', 'Quién y cómo'], filas: [
            ['IVA', 'El consumo. La empresa lo cobra a sus clientes (repercutido) y paga el de sus compras (soportado).', 'Cada trimestre entrega a Hacienda la diferencia (modelo 303) y hace un resumen anual (modelo 390). Tipos: 21 % general, 10 % reducido y 4 % superreducido.'],
            ['IRPF de la persona autónoma', 'El beneficio de su actividad, junto con el resto de sus rentas.', 'Pagos fraccionados trimestrales del 20 % del rendimiento neto (modelo 130), salvo que la mayoría de sus ingresos ya lleven retención. Declaración anual de la renta.'],
            ['Retenciones', 'Lo que la empresa descuenta de las nóminas, de las facturas de profesionales o de los alquileres.', 'Las ingresa en Hacienda cada trimestre (por ejemplo, modelo 111 para nóminas y profesionales) y hace un resumen anual.'],
            ['Impuesto sobre Sociedades', 'El beneficio de las sociedades.', 'Declaración anual (modelo 200) y, en su caso, pagos fraccionados. Tipos de la UD 8: 25 % general y 15 % para entidades de nueva creación.'],
            ['Impuesto sobre Actividades Económicas', 'Ejercer una actividad.', 'Están exentas las personas físicas y las sociedades con una cifra de negocios inferior a 1 millón de euros.'],
            ['Impuestos municipales', 'Inmuebles (IBI), vehículos, obras (construcciones, instalaciones y obras).', 'Ayuntamiento.']
          ] },
          { t: 'nota', tipo: 'warn', b: { idi: 'Asistencia sanitaria y IVA.', afa: 'Profesionales y retención.', todos: 'Casos especiales.' }, x: { idi: 'La asistencia sanitaria a personas prestada por profesionales sanitarios está <b>exenta de IVA</b>: el centro no cobra IVA en esos servicios, pero tampoco puede deducir el IVA que paga en sus compras, que se convierte en un coste más.', afa: 'Si trabajas como profesional para otras empresas, en tus facturas te practicarán una <b>retención del IRPF del 15 %</b>, o del 7 % el año de inicio de la actividad y los dos siguientes. Esas retenciones se descuentan de tus pagos fraccionados y de tu declaración anual.', todos: 'La asistencia sanitaria está exenta de IVA, y en las facturas de profesionales se practica una retención del IRPF (15 %, o 7 % en los primeros años). Elige tu ciclo arriba para ver el que te afecta.' } },
          { t: 'act', id: 'calc-iva', h: 'Calculadora: liquidación trimestral del IVA', ce: ['g'], modo: 'Individual o en pareja · 15 min',
            x: '<p>Escribe las <b>bases</b> (importes sin IVA) de las ventas y las compras del trimestre según su tipo.</p>',
            campos: [
              { k: 'iv_v21', t: 'texto', l: 'Ventas al 21 % (base, €)', ph: '24000' },
              { k: 'iv_v10', t: 'texto', l: 'Ventas al 10 % (base, €)', ph: '0' },
              { k: 'iv_v4', t: 'texto', l: 'Ventas al 4 % (base, €)', ph: '0' },
              { k: 'iv_c21', t: 'texto', l: 'Compras y gastos al 21 % (base, €)', ph: '8000' },
              { k: 'iv_c10', t: 'texto', l: 'Compras y gastos al 10 % (base, €)', ph: '0' },
              { k: 'iv_c4', t: 'texto', l: 'Compras y gastos al 4 % (base, €)', ph: '0' }
            ] },
          { t: 'vista', v: 'iva', doc: true },
          { t: 'act', id: 'calc-irpf', h: 'Calculadora: pago fraccionado del IRPF de una persona autónoma', ce: ['g'], modo: 'Individual o en pareja · 15 min',
            x: '<p>El pago fraccionado se calcula con los datos <b>acumulados</b> desde el 1 de enero hasta el final del trimestre.</p>',
            campos: [
              { k: 'ir_ing', t: 'texto', l: 'Ingresos acumulados (€)', ph: '30000' },
              { k: 'ir_gas', t: 'texto', l: 'Gastos deducibles acumulados (€)', ph: '12000' },
              { k: 'ir_ant', t: 'texto', l: 'Pagos fraccionados ya hechos en el año (€)', ph: '1800' },
              { k: 'ir_ret', t: 'texto', l: 'Retenciones que te han practicado en el año (€)', ph: '0' }
            ] },
          { t: 'vista', v: 'irpf', doc: true },
          { t: 'act', id: 'test-imp', h: 'Comprueba', ce: ['g'], modo: 'Individual · 5 min',
            campos: [
              { k: 'test_imp', t: 'test', items: [
                { q: 'Si el IVA repercutido es 5.040 € y el soportado 1.680 €, la empresa…', ops: ['Ingresa 3.360 €', 'Recibe 3.360 €', 'Ingresa 6.720 €', 'No paga nada'], ok: 0, fb: '5.040 − 1.680 = 3.360 a ingresar.' },
                { q: 'Una SL de nueva creación con 20.000 € de base imponible el primer año con beneficio paga de Impuesto sobre Sociedades…', ops: ['5.000 €', '3.000 €', '4.200 €', '0 €'], ok: 1, fb: '20.000 × 15 % = 3.000 €.' },
                { q: 'Una persona autónoma que empieza y factura 40.000 € al año paga IAE…', ops: ['Sí, siempre', 'No: está exenta', 'Solo el primer año', 'Depende del IVA'], ok: 1, fb: 'Las personas físicas están exentas.' }
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 4 ---------------- */
      {
        id: 'fiscalidad', t: 'Fiscalidad y viabilidad', d: 'El calendario de impuestos y su efecto en la tesorería y en el resultado.', ce: ['g'], tiempo: '1 sesión',
        bloques: [
          { t: 'tabla', cab: ['Cuándo', 'Qué se presenta (ejemplos)'], filas: [
            ['Del 1 al 20 de abril, de julio y de octubre', 'IVA trimestral, pagos fraccionados y retenciones del trimestre anterior.'],
            ['Hasta el 30 de enero', 'IVA, pagos fraccionados y retenciones del cuarto trimestre, y los resúmenes anuales.'],
            ['Abril a junio', 'Declaración anual de la renta (personas autónomas).'],
            ['Julio', 'Impuesto sobre Sociedades del año anterior (si el ejercicio coincide con el año natural).']
          ] },
          { t: 'claves', items: [
            { ic: 'clock', b: 'Tesorería', p: 'Los impuestos son pagos que se concentran en ciertos meses: el IVA y las retenciones cobradas no son tuyos y conviene apartarlos.' },
            { ic: 'chart', b: 'Resultado', p: 'El impuesto sobre el beneficio reduce lo que queda para reinvertir o repartir.' },
            { ic: 'scale', b: 'Forma jurídica', p: 'Con beneficios bajos suele compensar ser autónomo; con beneficios altos, el tipo fijo de Sociedades puede ser más ventajoso. Hay que hacer números.' },
            { ic: 'shield', b: 'Cumplimiento', p: 'Presentar fuera de plazo genera recargos e intereses. Muchas pymes contratan una asesoría.' }
          ] },
          { t: 'act', id: 'integra', h: 'Integra los impuestos en vuestra viabilidad', ce: ['g'], modo: 'En equipo · 25 min',
            campos: [
              { k: 'cal_fiscal', t: 'filas', l: 'Calendario fiscal de vuestro primer año', item: 'Obligación', min: 4, max: 10,
                cols: [
                  { k: 'imp', l: 'Impuesto u obligación', t: 'sel', ops: ['IVA trimestral', 'Pago fraccionado IRPF', 'Retenciones', 'Impuesto sobre Sociedades', 'Declaración de la renta', 'Resúmenes anuales', 'Impuestos municipales'] },
                  { k: 'mes', l: 'Mes', t: 'sel', ops: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'] },
                  { k: 'imp_eur', l: 'Importe estimado (€)', ph: '0' }
                ] },
              { k: 'efecto', t: 'area', l: '¿Cómo cambian los impuestos vuestro plan de tesorería y vuestra cuenta de resultados de la UD 8? ¿Sigue siendo viable el proyecto con la forma jurídica elegida?', rows: 5, min: 60 }
            ] }
        ]
      },
      /* ---------------- PASO 5 ---------------- */
      {
        id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas y tu autoevaluación.', ce: ['g'], tiempo: '20 min',
        bloques: [
          { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['g'], modo: 'Individual · 15 min',
            campos: [
              { k: 'test', t: 'test', items: [
                { q: 'La persona autónoma responde de las deudas de su negocio…', ops: ['Solo con lo invertido', 'Con todo su patrimonio presente y futuro', 'No responde', 'Hasta 3.000 €'], ok: 1, fb: 'Responsabilidad ilimitada.' },
                { q: 'El capital mínimo de una sociedad limitada es…', ops: ['3.000 €', '1 €', '60.000 €', '0 €'], ok: 1, fb: 'Con reglas especiales hasta llegar a 3.000 €.' },
                { q: 'El capital mínimo de una sociedad anónima es…', ops: ['3.000 €', '30.000 €', '60.000 €', '120.000 €'], ok: 2, fb: 'Sesenta mil euros.' },
                { q: 'Una cooperativa andaluza de primer grado necesita al menos…', ops: ['Una persona socia', 'Dos personas socias', 'Cinco personas socias', 'Diez personas socias'], ok: 1, fb: 'Dos personas socias comunes.' },
                { q: 'En una sociedad laboral, la mayoría del capital debe ser de…', ops: ['Inversores', 'Personas que trabajan en ella con contrato indefinido', 'El Estado', 'Un solo socio'], ok: 1, fb: 'Y nadie puede superar un tercio, salvo excepciones.' },
                { q: 'La escritura de constitución de una SL se firma ante…', ops: ['El ayuntamiento', 'Un notario', 'La Seguridad Social', 'Un banco'], ok: 1, fb: 'Después se inscribe en el Registro Mercantil.' },
                { q: 'La cuota reducida de las nuevas personas autónomas dura, con carácter general…', ops: ['Un mes', 'Doce meses', 'Cinco años', 'Toda la vida'], ok: 1, fb: 'Y puede ampliarse otros doce si los rendimientos no llegan al salario mínimo.' },
                { q: 'El IVA que cobra la empresa a sus clientes…', ops: ['Es un ingreso', 'Se entrega a Hacienda, descontado el IVA soportado', 'Es beneficio', 'No existe en servicios'], ok: 1, fb: 'La empresa recauda por cuenta de Hacienda.' },
                { q: 'El pago fraccionado del IRPF de una persona autónoma es, en general…', ops: ['El 20 % del rendimiento neto acumulado, menos lo ya pagado', 'El 21 % de las ventas', 'Una cuota fija', 'El 15 % de los gastos'], ok: 0, fb: 'Modelo 130.' },
                { q: 'Las personas físicas que ejercen una actividad pagan IAE…', ops: ['Siempre', 'Nunca: están exentas', 'Solo si contratan', 'Solo en Andalucía'], ok: 1, fb: 'También las sociedades con menos de 1 millón de euros de cifra de negocios.' }
              ] }
            ] },
          { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['g'], modo: 'Individual · 5 min',
            campos: [
              { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
                { c: 'Forma jurídica', d: ['Conozco algunas', 'Las comparo', 'Elijo y justifico con criterios', 'Además, valoro alternativas y su efecto fiscal'] },
                { c: 'Trámites', d: ['Conozco alguno', 'Sé dónde se hacen', 'Ordeno los trámites de mi proyecto', 'Además, incluyo autorizaciones del sector y costes'] },
                { c: 'Impuestos', d: ['Los nombro', 'Explico qué grava cada uno', 'Calculo IVA y pagos fraccionados', 'Además, planifico el calendario fiscal'] },
                { c: 'Viabilidad', d: ['No relaciono impuestos y viabilidad', 'Los relaciono', 'Integro los impuestos en tesorería y resultados', 'Además, concluyo sobre la viabilidad con la forma elegida'] }
              ] }
            ] }
        ]
      }
    ],

    fuentes: [
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2010-10544', x: 'Texto refundido de la Ley de Sociedades de Capital (BOE)', d: 'capital mínimo de la SL y la SA' },
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11071', x: 'Ley 44/2015, de Sociedades Laborales y Participadas (BOE)', d: 'sociedades laborales' },
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2012-877', x: 'Ley 14/2011, de Sociedades Cooperativas Andaluzas (BOE)', d: 'cooperativas en Andalucía' },
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-13409', x: 'Ley 20/2007, del Estatuto del trabajo autónomo (BOE)', d: 'cuota reducida por inicio de actividad' },
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328', x: 'Ley 27/2014, del Impuesto sobre Sociedades (BOE)', d: 'tipos de gravamen' },
      { u: 'https://sede.agenciatributaria.gob.es/', x: 'Sede electrónica de la Agencia Tributaria', d: 'modelos, plazos y calendario del contribuyente' },
      { u: 'https://paeelectronico.es/', x: 'Puntos de Atención al Emprendimiento (Ministerio de Industria y Turismo)', d: 'creación de empresas por internet' }
    ],
    docente: '<p>Tema interactivo para el CE g del RA 5 en la UD 9. Sigue los contenidos de la programación: formas jurídicas, trámites, impuestos y fiscalidad y viabilidad. Completa el tema de la UD 8: el paso 4 pide revisar la tesorería y la cuenta de resultados con los impuestos.</p><p>No incluye el importe de la cuota reducida de autónomos ni la tarifa del IRPF porque cambian cada año. Conviene revisar cada curso los tipos del Impuesto sobre Sociedades (en 2027 cambian los de microempresas y empresas de reducida dimensión) y los plazos del calendario del contribuyente.</p>'
  };
})();
