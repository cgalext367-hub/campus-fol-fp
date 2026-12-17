/* Tema interactivo · IPE II · UD 8 «Viabilidad económica y financiera»
   RA 5, CE g. Contenidos de la programación didáctica de IPE II.
   Incluye calculadoras (umbral de rentabilidad, inversión y financiación, préstamo, cuenta de resultados, tesorería y ratios)
   que se recalculan con lo que escribe el alumnado; los resultados salen también en el PDF.
   Válido para 2.º Imagen para el Diagnóstico y Medicina Nuclear (IDI) y 2.º Administración y Finanzas (AFA).
   Textos, casos y actividades originales. Empresas ficticias. Tipos del Impuesto sobre Sociedades comprobados en el BOE (diciembre de 2026).
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
(function () {
  /* ---------- utilidades de cálculo ---------- */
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
  function pct(n) { return isFinite(n) ? fmt(n * 100, 1) + ' %' : '—'; }
  function suma(arr, k) { return (arr || []).reduce(function (s, r) { var v = num(r && r[k]); return s + (isFinite(v) ? v : 0); }, 0); }
  function tabla(filas) {
    return '<div class="tw"><table class="escala"><tbody>' + filas.map(function (f) {
      return '<tr><td>' + f[0] + '</td><td style="text-align:right;white-space:nowrap">' + (f[2] ? '<b>' + f[1] + '</b>' : f[1]) + '</td></tr>';
    }).join('') + '</tbody></table></div>';
  }
  function nota(tipo, b, x) { return '<div class="note ' + tipo + '"><b>' + b + '</b> <span>' + x + '</span></div>'; }
  function falta(que) { return nota('t', 'Calculadora.', 'Escribe ' + que + ' para ver el resultado. Usa solo números, sin el símbolo €.'); }

  var vistas = {
    umbral: function (R) {
      var cf = num(R.u_cf), p = num(R.u_p), cv = num(R.u_cv), q = num(R.u_q);
      if (!(cf > 0 && p > 0 && cv >= 0)) return falta('los costes fijos, el precio y el coste variable por unidad');
      var m = p - cv;
      if (m <= 0) return nota('warn', 'Sin margen.', 'El precio no cubre el coste variable: cuanto más vendas, más pierdes. Revisa el precio o los costes.');
      var u = cf / m, uc = Math.ceil(u);
      var h = tabla([
        ['Margen por unidad (precio − coste variable)', eur(m)],
        ['Umbral de rentabilidad en unidades al año', fmt(uc, 0) + ' unidades', true],
        ['Umbral de rentabilidad en euros (facturación mínima)', eur(uc * p), true],
        ['Unidades al mes para llegar al umbral', fmt(Math.ceil(uc / 12), 0)]
      ]);
      if (q > 0) {
        var b = q * m - cf;
        h += tabla([['Resultado con las ventas previstas (' + fmt(q, 0) + ' unidades)', eur(b), true], ['Margen de seguridad', pct((q - u) / q)]]);
        h += b >= 0 ? nota('ok', 'Por encima del umbral.', 'Con las ventas previstas hay beneficio. El margen de seguridad indica cuánto podrían caer las ventas antes de entrar en pérdidas.')
          : nota('warn', 'Por debajo del umbral.', 'Con las ventas previstas habría pérdidas. Revisa el precio, los costes o la previsión de ventas.');
      }
      return h;
    },
    inversion: function (R) {
      var ti = suma(R.inv, 'imp'), tf = suma(R.fin, 'imp');
      if (!ti && !tf) return falta('los importes de las inversiones y de la financiación');
      var propia = (R.fin || []).reduce(function (s, r) { var v = num(r && r.imp); return s + (isFinite(v) && /Aportación|Capitalización|Subvención/.test(r.f || '') ? v : 0); }, 0);
      var h = tabla([['Total de inversiones y gastos iniciales', eur(ti), true], ['Total de financiación', eur(tf), true], ['Financiación propia (aportaciones, capitalización y subvenciones)', tf ? pct(propia / tf) : '—'], ['Financiación ajena', tf ? pct((tf - propia) / tf) : '—']]);
      var d = tf - ti;
      if (Math.abs(d) < 0.5) h += nota('ok', 'Cuadra.', 'Todo lo que necesitáis está financiado.');
      else if (d < 0) h += nota('warn', 'Falta financiación.', 'Os faltan ' + eur(-d) + '. Buscad otra fuente o reducid la inversión.');
      else h += nota('info', 'Sobra financiación.', 'Hay ' + eur(d) + ' de más: añadidlos como «colchón de tesorería» en las inversiones o pedid menos préstamo.');
      return h;
    },
    prestamo: function (R) {
      var c = num(R.p_imp), t = num(R.p_tipo), a = num(R.p_anos);
      if (!(c > 0 && t >= 0 && a > 0)) return falta('el importe, el tipo de interés anual y los años');
      var i = t / 100 / 12, n = Math.round(a * 12);
      var cuota = i > 0 ? c * i / (1 - Math.pow(1 + i, -n)) : c / n;
      return tabla([['Cuota mensual', eur(cuota), true], ['Número de cuotas', fmt(n, 0)], ['Total que devolveréis', eur(cuota * n)], ['Intereses totales (gasto financiero)', eur(cuota * n - c), true], ['Intereses aproximados del primer año', eur(primerAnio(c, i, n, cuota))]]);
    },
    pyg: function (R) {
      var ing = num(R.r_ing);
      if (!(ing > 0)) return falta('al menos los ingresos por ventas');
      var g = function (k) { var v = num(R[k]); return isFinite(v) ? v : 0; };
      var ap = g('r_apro'), pe = g('r_pers'), ot = g('r_otros'), am = g('r_amort'), fi = g('r_fin'), tipo = g('r_tipo');
      var baii = ing - ap - pe - ot - am, bai = baii - fi, imp = bai > 0 ? bai * tipo / 100 : 0, bn = bai - imp;
      var h = tabla([
        ['Ingresos por ventas o servicios', eur(ing)],
        ['− Aprovisionamientos (compras, consumibles)', eur(ap)],
        ['− Gastos de personal (sueldos y Seguridad Social)', eur(pe)],
        ['− Otros gastos de explotación (alquiler, suministros, seguros…)', eur(ot)],
        ['− Amortizaciones', eur(am)],
        ['= Resultado de explotación (BAII)', eur(baii), true],
        ['− Gastos financieros (intereses)', eur(fi)],
        ['= Resultado antes de impuestos (BAI)', eur(bai), true],
        ['− Impuesto sobre beneficios (' + fmt(tipo, 0) + ' %)', eur(imp)],
        ['= Resultado del ejercicio (beneficio neto)', eur(bn), true],
        ['Rentabilidad sobre ventas (beneficio neto / ingresos)', pct(bn / ing)]
      ]);
      h += bn > 0 ? nota('ok', 'Beneficio.', 'El proyecto gana dinero en el año previsto. Comprueba ahora que la tesorería aguanta.') : nota('warn', 'Pérdidas.', 'El primer año puede haberlas, pero debes explicar cuándo llegarán los beneficios y cómo se cubrirán las pérdidas.');
      return h;
    },
    tesoreria: function (R) {
      var s = num(R.t_ini); if (!isFinite(s)) s = 0;
      var filas = (R.tes || []).filter(function (r) { return r && (r.mes || r.cob || r.pag); });
      if (!filas.length) return falta('el saldo inicial y los cobros y pagos de cada mes');
      var neg = [], h = '<div class="tw"><table class="escala"><thead><tr><th>Mes</th><th>Cobros</th><th>Pagos</th><th>Saldo final</th></tr></thead><tbody>';
      filas.forEach(function (r, i) {
        var c = num(r.cob), p = num(r.pag); c = isFinite(c) ? c : 0; p = isFinite(p) ? p : 0; s = s + c - p;
        if (s < 0) neg.push(r.mes || ('fila ' + (i + 1)));
        h += '<tr><td>' + (r.mes || ('Fila ' + (i + 1))) + '</td><td>' + eur(c) + '</td><td>' + eur(p) + '</td><td><b' + (s < 0 ? ' style="color:var(--ko-ink)"' : '') + '>' + eur(s) + '</b></td></tr>';
      });
      h += '</tbody></table></div>';
      h += neg.length ? nota('warn', 'Tesorería negativa en: ' + neg.join(', ') + '.', 'Ese mes no podríais pagar. Soluciones: más aportación inicial, una póliza de crédito, aplazar pagos o adelantar cobros.')
        : nota('ok', 'Sin meses en negativo.', 'La empresa puede atender sus pagos en el periodo previsto.');
      return h;
    },
    ratios: function (R) {
      var g = function (k) { return num(R[k]); };
      var anc = g('b_anc'), ac = g('b_ac'), pn = g('b_pn'), pnc = g('b_pnc'), pc = g('b_pc'), baii = g('b_baii'), bn = g('b_bn');
      if (![anc, ac, pn, pnc, pc].every(isFinite)) return falta('las cinco masas del balance');
      var A = anc + ac, P = pn + pnc + pc, h = '';
      if (Math.abs(A - P) > 0.5) h += nota('warn', 'El balance no cuadra.', 'Activo = ' + eur(A) + ' y patrimonio neto + pasivo = ' + eur(P) + '. Revisa las cifras: siempre deben coincidir.');
      var liq = pc ? ac / pc : NaN, end = P ? (pnc + pc) / P : NaN;
      h += tabla([
        ['Fondo de maniobra (activo corriente − pasivo corriente)', eur(ac - pc), true],
        ['Liquidez (activo corriente / pasivo corriente)', fmt(liq, 2)],
        ['Endeudamiento (pasivo / total patrimonio neto y pasivo)', pct(end)],
        ['Rentabilidad económica (BAII / activo)', isFinite(baii) && A ? pct(baii / A) : '—'],
        ['Rentabilidad financiera (beneficio neto / patrimonio neto)', isFinite(bn) && pn ? pct(bn / pn) : '—']
      ]);
      var obs = [];
      obs.push(ac - pc >= 0 ? 'Fondo de maniobra positivo: el activo corriente cubre las deudas a corto plazo.' : 'Fondo de maniobra negativo: riesgo de no poder pagar las deudas a corto plazo.');
      if (isFinite(liq)) obs.push(liq < 1 ? 'Liquidez baja (menos de 1).' : liq > 2.5 ? 'Liquidez muy alta: puede haber recursos ociosos.' : 'Liquidez razonable.');
      if (isFinite(end)) obs.push(end > 0.7 ? 'Endeudamiento alto: depende mucho de terceros.' : end < 0.3 ? 'Endeudamiento bajo: mucha autonomía financiera.' : 'Endeudamiento moderado.');
      h += nota('info', 'Lectura orientativa.', obs.join(' ') + ' Los valores adecuados dependen del sector.');
      return h;
    }
  };
  function primerAnio(c, i, n, cuota) { var s = c, t = 0; for (var k = 0; k < Math.min(12, n); k++) { var int = s * i; t += int; s -= (cuota - int); } return t; }

  window.CDATOS = {
    id: 'viabilidad',
    modulo: { k: 'ipe2', nombre: 'IPE II', largo: 'Itinerario personal para la empleabilidad II', color: '#B8401A', dark: '#8F3013', t: '#FBEAE2', t2: '#F5D5C7' },
    ud: { n: 8, t: 'Viabilidad económica y financiera', tab: 'aprende' },
    titulo: 'Tema interactivo: ¿salen los números? Plan de viabilidad',
    tipo: 'Tema interactivo',
    icono: 'chart',
    lema: 'Una buena idea solo es un buen proyecto si los números salen. Aprende a calcular cuánto tienes que vender, cuánto necesitas invertir, cómo financiarlo, si ganarás dinero y si podrás pagar cada mes. Con calculadoras que hacen las cuentas contigo.',
    perfiles: [
      { k: 'idi', t: 'Imagen para el Diagnóstico y Medicina Nuclear', corto: 'IDI' },
      { k: 'afa', t: 'Administración y Finanzas', corto: 'AFA' }
    ],
    ra: { n: 5, x: 'Desarrolla un proyecto emprendedor de innovación social y/o tecnológica aplicada en colaboración con el entorno.' },
    ce: [
      { l: 'g', x: 'Se han aplicado las estrategias necesarias para analizar la viabilidad del proyecto emprendedor.' }
    ],
    entrega: {
      t: 'Tu plan de viabilidad en PDF',
      x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Incluye tus datos y los resultados de cada calculadora: umbral de rentabilidad, inversión y financiación, préstamo, cuenta de resultados, tesorería, ratios y tu conclusión sobre la viabilidad del proyecto.'
    },
    privacidad: 'Usa cifras de vuestro proyecto o estimaciones razonadas. No escribas datos económicos reales de tu empresa de prácticas ni de personas.',
    vistas: vistas,

    pasos: [
      /* ---------------- PASO 1 ---------------- */
      {
        id: 'operaciones', t: 'El plan de operaciones', d: 'Cómo se produce o se presta el servicio y qué recursos hacen falta.', ce: ['g'], tiempo: '1 sesión',
        bloques: [
          { t: 'p', x: 'Antes de hacer números hay que saber <b>cómo funcionará</b> el proyecto: qué pasos sigue el servicio, qué recursos necesita y cuántos clientes puede atender. De ahí salen las inversiones y los costes.' },
          { t: 'claves', items: [
            { ic: 'route', b: 'Proceso', p: 'Los pasos desde que llega el cliente hasta que recibe el servicio.' },
            { ic: 'home', b: 'Local y ubicación', p: 'Dónde, cuántos metros, qué permisos y adaptaciones.' },
            { ic: 'tool', b: 'Equipos y tecnología', p: 'Comprar, alquilar (renting) o usar en leasing.' },
            { ic: 'users', b: 'Personas', p: 'Cuántas, con qué cualificación y en qué horario.' },
            { ic: 'link', b: 'Proveedores', p: 'Quién suministra, en qué plazos y condiciones.' },
            { ic: 'target', b: 'Capacidad y calidad', p: 'Cuántos servicios caben al día y cómo se garantiza la calidad.' }
          ] },
          { t: 'ej', s: { idi: 'Ejemplo: centro de ecografía y radiología «Imagen Sierra»', afa: 'Ejemplo: gestoría «Olivar»', todos: 'Ejemplos de plan de operaciones' }, x: {
            idi: '<p><b>Proceso</b>: cita en línea o por teléfono → recepción y verificación de la petición → preparación del paciente → estudio → control de calidad de la imagen → envío al radiólogo para el informe → entrega del informe en 48 horas.</p><p><b>Recursos</b>: local de 140 m² con sala plomada; un equipo de radiología digital y un ecógrafo; dos técnicos superiores y una persona administrativa; contrato con radiólogos para los informes. <b>Capacidad</b>: unos 30 estudios al día.</p>',
            afa: '<p><b>Proceso</b>: alta del cliente → recogida mensual de facturas y justificantes por una plataforma → registro contable → preparación de impuestos y nóminas → revisión → presentación → informe trimestral al cliente.</p><p><b>Recursos</b>: oficina de 60 m²; equipos informáticos y programa de contabilidad en la nube; dos técnicos superiores y una persona de apoyo. <b>Capacidad</b>: unos 180 clientes con el equipo actual.</p>',
            todos: '<p>Elige tu ciclo arriba para ver un ejemplo de tu sector.</p>' } },
          { t: 'act', id: 'plan-op', h: 'El plan de operaciones de vuestro proyecto', ce: ['g'], modo: 'En equipo · 30 min',
            campos: [
              { k: 'proceso', t: 'area', l: 'Proceso del servicio o producto, paso a paso', rows: 4, min: 50 },
              { k: 'recursos', t: 'filas', l: 'Recursos necesarios', item: 'Recurso', min: 4, max: 10,
                cols: [
                  { k: 'tipo', l: 'Tipo', t: 'sel', ops: ['Local', 'Equipo o tecnología', 'Personal', 'Proveedor', 'Otro'] },
                  { k: 'que', l: 'Qué y cuánto', ph: 'Ej.: ecógrafo, 1 unidad' },
                  { k: 'como', l: 'Cómo se obtiene', t: 'sel', ops: ['Compra', 'Alquiler o renting', 'Leasing', 'Contratación', 'Subcontratación', 'Aportación de los socios'] }
                ] },
              { k: 'capacidad', t: 'area', l: 'Capacidad (servicios o clientes que podéis atender) y cómo garantizaréis la calidad', rows: 3, min: 30 }
            ] }
        ]
      },
      /* ---------------- PASO 2 ---------------- */
      {
        id: 'costes', t: 'Costes y umbral de rentabilidad', d: 'Costes fijos y variables y cuánto hay que vender para no perder dinero.', ce: ['g'], tiempo: '2 sesiones',
        bloques: [
          { t: 'claves', items: [
            { ic: 'home', b: 'Costes fijos', p: 'No cambian con lo que vendes: alquiler, sueldos, seguros, cuotas de software, amortizaciones.' },
            { ic: 'layers', b: 'Costes variables', p: 'Aumentan con cada unidad vendida: materiales, consumibles, comisiones, envíos.' },
            { ic: 'scale', b: 'Margen por unidad', p: 'Precio de venta menos coste variable por unidad. Es lo que cada venta aporta para pagar los fijos.' },
            { ic: 'target', b: 'Umbral de rentabilidad', p: 'Las unidades que hay que vender para cubrir todos los costes. Ni se gana ni se pierde.' }
          ] },
          { t: 'nota', tipo: 't', b: 'Fórmula.', x: 'Umbral de rentabilidad (unidades) = costes fijos ÷ (precio − coste variable por unidad). Por encima del umbral, cada unidad vendida deja beneficio; por debajo, hay pérdidas.' },
          { t: 'ej', abierto: true, s: { idi: 'Ejemplo resuelto: «Imagen Sierra»', afa: 'Ejemplo resuelto: gestoría «Olivar»', todos: 'Ejemplos resueltos' }, x: {
            idi: '<p>Costes fijos al año: alquiler 18.000 €, personal 96.000 €, amortización de equipos 24.000 €, seguros y otros 12.000 € → <b>150.000 €</b>. Precio medio por estudio: <b>60 €</b>. Coste variable por estudio (consumibles, energía, informe externo): <b>20 €</b>.</p><p>Margen por estudio = 60 − 20 = 40 €. Umbral = 150.000 ÷ 40 = <b>3.750 estudios al año</b> (unos 15 por día laborable). Facturación mínima = 3.750 × 60 = 225.000 €. Si prevén 5.000 estudios: beneficio = 5.000 × 40 − 150.000 = <b>50.000 €</b>.</p>',
            afa: '<p>Costes fijos al año: alquiler 9.600 €, personal 66.000 €, software 4.800 €, otros 9.600 € → <b>90.000 €</b>. Precio medio por cliente: 80 € al mes, <b>960 €</b> al año. Coste variable por cliente (plataforma, comisiones, material): <b>160 €</b> al año.</p><p>Margen por cliente = 960 − 160 = 800 €. Umbral = 90.000 ÷ 800 = 112,5 → <b>113 clientes</b>. Facturación mínima = 113 × 960 = 108.480 €. Si prevén 150 clientes: beneficio = 150 × 800 − 90.000 = <b>30.000 €</b>.</p>',
            todos: '<p>Elige tu ciclo arriba para ver un ejemplo resuelto de tu sector.</p>' } },
          { t: 'act', id: 'fijo-var', h: '¿Fijo o variable?', ce: ['g'], modo: 'Individual · 5 min',
            campos: [
              { k: 'clas_cos', t: 'clas', cats: ['Coste fijo', 'Coste variable'], items: [
                { x: 'Alquiler del local.', ok: 0, fb: 'Se paga igual vendas o no.' },
                { x: 'Gel y material desechable de cada ecografía.', ok: 1, fb: 'Depende del número de estudios.' },
                { x: 'Sueldo de la plantilla fija.', ok: 0, fb: 'No cambia con las ventas a corto plazo.' },
                { x: 'Comisión que cobra la pasarela de pago por cada cobro.', ok: 1, fb: 'Una por operación.' },
                { x: 'Cuota anual del programa de contabilidad.', ok: 0, fb: 'Importe fijo.' },
                { x: 'Informe de un radiólogo externo pagado por estudio.', ok: 1, fb: 'Se paga por unidad.' }
              ] }
          ] },
          { t: 'act', id: 'calc-umbral', h: 'Calculadora: vuestro umbral de rentabilidad', ce: ['g'], modo: 'En equipo · 20 min',
            campos: [
              { k: 'u_cf', t: 'texto', l: 'Costes fijos anuales (€)', ph: { idi: '150000', afa: '90000', todos: '150000' } },
              { k: 'u_p', t: 'texto', l: 'Precio de venta por unidad (€)', ph: { idi: '60', afa: '960', todos: '60' } },
              { k: 'u_cv', t: 'texto', l: 'Coste variable por unidad (€)', ph: { idi: '20', afa: '160', todos: '20' } },
              { k: 'u_q', t: 'texto', l: 'Ventas previstas al año (unidades)', ph: { idi: '5000', afa: '150', todos: '5000' } }
            ] },
          { t: 'vista', v: 'umbral', doc: true },
          { t: 'act', id: 'umbral-con', h: 'Interpreta el resultado', ce: ['g'], modo: 'En equipo · 10 min',
            campos: [
              { k: 'u_interp', t: 'area', l: '¿Es realista alcanzar el umbral? Compáralo con vuestra capacidad del paso 1. ¿Qué haríais para bajarlo (precio, costes fijos, costes variables)?', rows: 4, min: 50 }
            ] }
        ]
      },
      /* ---------------- PASO 3 ---------------- */
      {
        id: 'inversion', t: 'Inversión y financiación', d: 'Cuánto hace falta para empezar y de dónde sale.', ce: ['g'], tiempo: '2 sesiones',
        bloques: [
          { t: 'p', x: 'La <b>inversión inicial</b> es todo lo que necesitáis antes de facturar el primer euro. La <b>financiación</b> es de dónde sale ese dinero. Las dos cantidades tienen que coincidir.' },
          { t: 'tabla', cab: ['Inversión inicial', 'Ejemplos'], filas: [
            ['Inmovilizado (bienes duraderos)', 'Reforma del local, equipos, mobiliario, ordenadores, programas, vehículos.'],
            ['Gastos de puesta en marcha', 'Notaría, registro, licencias, fianza del alquiler, web, publicidad de lanzamiento.'],
            ['Existencias iniciales', 'Consumibles y material para empezar.'],
            ['Colchón de tesorería', 'Dinero para pagar los gastos de los primeros meses mientras llegan los cobros (se recomienda cubrir al menos tres meses de gastos fijos).']
          ] },
          { t: 'tabla', cab: ['Financiación', 'Fuentes'], filas: [
            ['Propia', 'Aportaciones de los socios o de la persona emprendedora, capitalización de la prestación por desempleo, subvenciones de capital.'],
            ['Ajena a largo plazo', 'Préstamos, leasing (alquiler con opción de compra), microcréditos.'],
            ['Ajena a corto plazo', 'Póliza de crédito, aplazamiento de pago a proveedores.'],
            ['Alternativa', 'Micromecenazgo, inversión de impacto, business angels (ver la UD 7).']
          ] },
          { t: 'nota', tipo: 'info', b: 'Leasing y renting.', x: 'En el <b>leasing</b> alquilas un bien con opción de comprarlo al final; en el <b>renting</b> lo alquilas con mantenimiento incluido y lo devuelves. Los dos evitan una gran inversión inicial en equipos que se quedan anticuados.' },
          { t: 'act', id: 'calc-inv', h: 'Calculadora: inversión y financiación', ce: ['g'], modo: 'En equipo · 30 min',
            campos: [
              { k: 'inv', t: 'filas', l: 'Inversiones y gastos iniciales', item: 'Inversión', min: 3, max: 12,
                cols: [
                  { k: 'c', l: 'Concepto', ph: 'Ej.: ecógrafo, ordenadores, fianza…' },
                  { k: 'imp', l: 'Importe (€)', ph: '0' }
                ] },
              { k: 'fin', t: 'filas', l: 'Fuentes de financiación', item: 'Fuente', min: 2, max: 8,
                cols: [
                  { k: 'f', l: 'Fuente', t: 'sel', ops: ['Aportación de los socios o promotores', 'Capitalización del desempleo', 'Subvención', 'Préstamo bancario', 'Microcrédito', 'Leasing', 'Micromecenazgo', 'Otra'] },
                  { k: 'imp', l: 'Importe (€)', ph: '0' }
                ] }
            ] },
          { t: 'vista', v: 'inversion', doc: true },
          { t: 'act', id: 'calc-prestamo', h: 'Calculadora: ¿cuánto cuesta el préstamo?', ce: ['g'], modo: 'En equipo · 10 min',
            x: '<p>Los préstamos se devuelven normalmente en cuotas mensuales iguales que incluyen una parte del capital y los intereses.</p>',
            campos: [
              { k: 'p_imp', t: 'texto', l: 'Importe del préstamo (€)', ph: '30000' },
              { k: 'p_tipo', t: 'texto', l: 'Tipo de interés anual (%)', ph: '6' },
              { k: 'p_anos', t: 'texto', l: 'Plazo (años)', ph: '5' }
            ] },
          { t: 'vista', v: 'prestamo', doc: true }
        ]
      },
      /* ---------------- PASO 4 ---------------- */
      {
        id: 'balance', t: 'El balance de situación', d: 'Qué tiene la empresa, qué debe y qué es de sus propietarios.', ce: ['g'], tiempo: '1 sesión',
        bloques: [
          { t: 'p', x: 'El <b>balance</b> es una foto del patrimonio de la empresa en una fecha. A la izquierda, el <b>activo</b>: lo que tiene (sus inversiones). A la derecha, de dónde sale: el <b>patrimonio neto</b> (lo que es de los propietarios) y el <b>pasivo</b> (lo que debe). Siempre se cumple: <b>activo = patrimonio neto + pasivo</b>.' },
          { t: 'tabla', cab: ['Activo (lo que tiene)', 'Patrimonio neto y pasivo (de dónde sale)'], filas: [
            ['<b>Activo no corriente</b>: permanece más de un año. Local, equipos, mobiliario, programas.', '<b>Patrimonio neto</b>: capital aportado, reservas, resultado del ejercicio, subvenciones de capital.'],
            ['<b>Activo corriente</b>: se convierte en dinero en menos de un año. Existencias, clientes que deben pagar, dinero en el banco y en caja.', '<b>Pasivo no corriente</b>: deudas a más de un año (préstamo a largo plazo).'],
            ['', '<b>Pasivo corriente</b>: deudas a menos de un año (proveedores, Hacienda, Seguridad Social, cuotas del préstamo de este año).']
          ] },
          { t: 'p', x: 'Vuestro <b>balance inicial</b> sale del paso anterior: las inversiones son el activo y las fuentes de financiación son el patrimonio neto y el pasivo.' },
          { t: 'act', id: 'masas', h: 'Coloca cada elemento', ce: ['g'], modo: 'Individual · 10 min',
            campos: [
              { k: 'clas_bal', t: 'clas', cats: ['Activo no corriente', 'Activo corriente', 'Patrimonio neto', 'Pasivo no corriente', 'Pasivo corriente'], items: [
                { x: 'Equipo de radiología digital.', ok: 0, fb: 'Bien duradero.' },
                { x: 'Dinero en la cuenta del banco.', ok: 1, fb: 'Es dinero disponible.' },
                { x: 'Capital aportado por las socias.', ok: 2, fb: 'Es de las propietarias.' },
                { x: 'Préstamo a devolver en cinco años (parte a más de un año).', ok: 3, fb: 'Deuda a largo plazo.' },
                { x: 'Factura de un proveedor a pagar en 30 días.', ok: 4, fb: 'Deuda a corto plazo.' },
                { x: 'Facturas emitidas a clientes pendientes de cobro.', ok: 1, fb: 'Se cobrarán pronto.' },
                { x: 'Programa informático de gestión (licencia indefinida).', ok: 0, fb: 'Inmovilizado intangible.' },
                { x: 'Beneficio del año que aún no se ha repartido.', ok: 2, fb: 'Pertenece a los propietarios.' }
              ] }
          ] }
        ]
      },
      /* ---------------- PASO 5 ---------------- */
      {
        id: 'resultados', t: 'La cuenta de resultados', d: 'Si el proyecto gana o pierde dinero en un año.', ce: ['g'], tiempo: '2 sesiones',
        bloques: [
          { t: 'p', x: 'La <b>cuenta de resultados</b> (o de pérdidas y ganancias) compara los <b>ingresos</b> y los <b>gastos</b> de un año. Su resultado es el beneficio o la pérdida. La previsional se hace para los tres primeros años.' },
          { t: 'claves', items: [
            { ic: 'users', b: 'Gastos de personal', p: 'Sueldo bruto más la cotización de la empresa a la Seguridad Social: en 2026, un 30,65 % del salario para un contrato indefinido, más la cotización por accidentes de trabajo, que depende de la actividad.' },
            { ic: 'clock', b: 'Amortización', p: 'El desgaste anual de los equipos. Un equipo de 60.000 € que dura ocho años supone 7.500 € de gasto cada año, aunque no se pague nada ese año.' },
            { ic: 'chart', b: 'Gastos financieros', p: 'Solo los intereses del préstamo. La devolución del capital no es un gasto.' },
            { ic: 'scale', b: 'Impuesto sobre beneficios', p: 'Las sociedades pagan el Impuesto sobre Sociedades; las personas autónomas tributan sus beneficios en el IRPF.' }
          ] },
          { t: 'tabla', cab: ['Impuesto sobre Sociedades (períodos que empiezan en 2026)', 'Tipo'], filas: [
            ['Tipo general', '25 %'],
            ['Entidades de nueva creación: el primer período con beneficio y el siguiente', '15 %'],
            ['Microempresas (cifra de negocios del año anterior inferior a 1 millón de euros)', '19 % hasta 50.000 € de base y 21 % el resto (en 2027: 17 % y 20 %)'],
            ['Empresas de reducida dimensión', '23 % (en 2027: 22 %)']
          ] },
          { t: 'nota', tipo: 'warn', b: 'Ingreso no es cobro y gasto no es pago.', x: 'Si facturas en diciembre y cobras en febrero, el ingreso es de diciembre y el cobro, de febrero. La cuenta de resultados mide si ganas; la tesorería (paso siguiente), si puedes pagar.' },
          { t: 'act', id: 'calc-pyg', h: 'Calculadora: cuenta de resultados previsional del primer año', ce: ['g'], modo: 'En equipo · 30 min',
            campos: [
              { k: 'r_ing', t: 'texto', l: 'Ingresos por ventas o servicios (€)', ph: { idi: '300000', afa: '144000', todos: '300000' } },
              { k: 'r_apro', t: 'texto', l: 'Aprovisionamientos: compras y consumibles (€)', ph: { idi: '100000', afa: '24000', todos: '100000' } },
              { k: 'r_pers', t: 'texto', l: 'Gastos de personal: sueldos y Seguridad Social a cargo de la empresa (€)', ph: { idi: '96000', afa: '66000', todos: '96000' } },
              { k: 'r_otros', t: 'texto', l: 'Otros gastos: alquiler, suministros, seguros, publicidad… (€)', ph: { idi: '30000', afa: '21000', todos: '30000' } },
              { k: 'r_amort', t: 'texto', l: 'Amortizaciones (€)', ph: { idi: '24000', afa: '3000', todos: '24000' } },
              { k: 'r_fin', t: 'texto', l: 'Gastos financieros: intereses (€)', ph: '1700' },
              { k: 'r_tipo', t: 'texto', l: 'Tipo del impuesto sobre beneficios (%)', ph: '15' }
            ] },
          { t: 'vista', v: 'pyg', doc: true }
        ]
      },
      /* ---------------- PASO 6 ---------------- */
      {
        id: 'tesoreria', t: 'El plan de tesorería', d: 'Si habrá dinero para pagar cada mes.', ce: ['g'], tiempo: '1 o 2 sesiones',
        bloques: [
          { t: 'p', x: 'Muchas empresas con beneficios cierran porque se quedan sin dinero. El <b>plan de tesorería</b> prevé, mes a mes, los <b>cobros</b> y los <b>pagos</b> reales y el saldo que queda.' },
          { t: 'tabla', cab: ['Cobro sin ingreso o pago sin gasto', 'Ingreso o gasto sin cobro o pago'], filas: [
            ['Recibir el préstamo (cobro, no es ingreso).', 'La amortización (gasto, no se paga).'],
            ['Devolver el capital del préstamo (pago, no es gasto).', 'Una venta que se cobrará más adelante (ingreso, aún no cobrado).'],
            ['Pagar la compra de un equipo (pago; se convierte en gasto poco a poco).', 'Una compra a proveedores con pago aplazado.'],
            ['Cobrar y pagar el IVA (no es ingreso ni gasto: se liquida con Hacienda).', '']
          ] },
          { t: 'act', id: 'cobro-ingreso', h: '¿Afecta a la tesorería del mes?', ce: ['g'], modo: 'Individual · 5 min',
            campos: [
              { k: 'clas_tes', t: 'clas', cats: ['Cobro o pago del mes', 'No mueve dinero este mes'], items: [
                { x: 'El banco ingresa en la cuenta el préstamo de 30.000 €.', ok: 0, fb: 'Es un cobro.' },
                { x: 'La amortización mensual de los equipos.', ok: 1, fb: 'Es un gasto que no se paga.' },
                { x: 'Pagas la cuota del préstamo (capital e intereses).', ok: 0, fb: 'Es un pago.' },
                { x: 'Emites una factura que el cliente pagará a 60 días.', ok: 1, fb: 'Se cobrará dentro de dos meses.' },
                { x: 'Pagas el alquiler del mes.', ok: 0, fb: 'Es un pago.' }
              ] }
          ] },
          { t: 'act', id: 'calc-tes', h: 'Calculadora: vuestro plan de tesorería', ce: ['g'], modo: 'En equipo · 30 min',
            x: '<p>Haced al menos los seis primeros meses. En cobros, lo que entra de verdad cada mes (ventas cobradas, préstamo, aportaciones, subvenciones); en pagos, lo que sale (inversiones, sueldos, Seguridad Social, alquiler, proveedores, cuotas del préstamo, impuestos).</p>',
            campos: [
              { k: 't_ini', t: 'texto', l: 'Saldo inicial de tesorería (€)', ph: '0' },
              { k: 'tes', t: 'filas', l: 'Cobros y pagos mensuales', item: 'Mes', min: 6, max: 12,
                cols: [
                  { k: 'mes', l: 'Mes', t: 'sel', ops: ['Mes 1', 'Mes 2', 'Mes 3', 'Mes 4', 'Mes 5', 'Mes 6', 'Mes 7', 'Mes 8', 'Mes 9', 'Mes 10', 'Mes 11', 'Mes 12'] },
                  { k: 'cob', l: 'Cobros (€)', ph: '0' },
                  { k: 'pag', l: 'Pagos (€)', ph: '0' }
                ] }
            ] },
          { t: 'vista', v: 'tesoreria', doc: true }
        ]
      },
      /* ---------------- PASO 7 ---------------- */
      {
        id: 'analisis', t: 'El análisis del balance', d: 'Ratios para saber si la empresa puede pagar, cuánto depende de terceros y si es rentable.', ce: ['g'], tiempo: '1 o 2 sesiones',
        bloques: [
          { t: 'tabla', cab: ['Indicador', 'Cálculo', 'Qué dice'], filas: [
            ['Fondo de maniobra', 'Activo corriente − pasivo corriente', 'Si es positivo, lo que se cobrará pronto cubre lo que hay que pagar pronto.'],
            ['Liquidez', 'Activo corriente ÷ pasivo corriente', 'Capacidad de pagar a corto plazo. Por debajo de 1, riesgo.'],
            ['Endeudamiento', 'Pasivo ÷ (patrimonio neto + pasivo)', 'Cuánto depende la empresa de terceros.'],
            ['Rentabilidad económica', 'Resultado de explotación ÷ activo', 'Lo que rinden las inversiones.'],
            ['Rentabilidad financiera', 'Beneficio neto ÷ patrimonio neto', 'Lo que rinde el dinero de los propietarios.']
          ] },
          { t: 'act', id: 'calc-ratios', h: 'Calculadora: ratios del balance', ce: ['g'], modo: 'En equipo · 20 min',
            x: '<p>Usad el balance previsto al final del primer año. Si aún no lo tenéis, probad con el ejemplo de los marcadores.</p>',
            campos: [
              { k: 'b_anc', t: 'texto', l: 'Activo no corriente (€)', ph: '90000' },
              { k: 'b_ac', t: 'texto', l: 'Activo corriente (€)', ph: '40000' },
              { k: 'b_pn', t: 'texto', l: 'Patrimonio neto (€)', ph: '65000' },
              { k: 'b_pnc', t: 'texto', l: 'Pasivo no corriente (€)', ph: '40000' },
              { k: 'b_pc', t: 'texto', l: 'Pasivo corriente (€)', ph: '25000' },
              { k: 'b_baii', t: 'texto', l: 'Resultado de explotación del año (€)', ph: '18000' },
              { k: 'b_bn', t: 'texto', l: 'Beneficio neto del año (€)', ph: '13000' }
            ] },
          { t: 'vista', v: 'ratios', doc: true }
        ]
      },
      /* ---------------- PASO 8 ---------------- */
      {
        id: 'comprueba', t: '¿Es viable? Comprueba lo aprendido', d: 'Tu conclusión sobre la viabilidad, diez preguntas y tu autoevaluación.', ce: ['g'], tiempo: '30 min',
        bloques: [
          { t: 'act', id: 'veredicto', h: 'Conclusión de viabilidad', ce: ['g'], modo: 'En equipo · 15 min',
            campos: [
              { k: 'chk_v', t: 'chk', l: 'Marca lo que cumple vuestro proyecto', ops: ['Las ventas previstas superan el umbral de rentabilidad', 'La inversión está totalmente financiada', 'La cuota del préstamo es asumible', 'Hay beneficio el primer año o se explica cuándo llegará', 'Ningún mes la tesorería es negativa', 'El fondo de maniobra es positivo', 'El endeudamiento es razonable'] },
              { k: 'concl', t: 'area', l: '¿Es viable vuestro proyecto desde el punto de vista económico y financiero? Justificadlo con los resultados de las calculadoras y proponed dos medidas para mejorarlo.', rows: 6, min: 80 }
            ] },
          { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['g'], modo: 'Individual · 10 min',
            campos: [
              { k: 'test', t: 'test', items: [
                { q: 'El alquiler del local es un coste…', ops: ['Variable', 'Fijo', 'Financiero', 'Extraordinario'], ok: 1, fb: 'No depende de las ventas.' },
                { q: 'Con costes fijos de 40.000 €, precio de 50 € y coste variable de 30 €, el umbral es…', ops: ['800 unidades', '2.000 unidades', '1.333 unidades', '4.000 unidades'], ok: 1, fb: '40.000 ÷ (50 − 30) = 2.000.' },
                { q: 'El colchón de tesorería sirve para…', ops: ['Pagar dividendos', 'Pagar los gastos de los primeros meses mientras llegan los cobros', 'Comprar equipos', 'Pagar el impuesto'], ok: 1, fb: 'Al menos tres meses de gastos fijos.' },
                { q: 'En el balance, el dinero del banco es…', ops: ['Activo no corriente', 'Activo corriente', 'Patrimonio neto', 'Pasivo corriente'], ok: 1, fb: 'Disponible a corto plazo.' },
                { q: 'Siempre se cumple que…', ops: ['Activo = pasivo', 'Activo = patrimonio neto + pasivo', 'Pasivo = beneficio', 'Activo = ventas'], ok: 1, fb: 'Ecuación fundamental del patrimonio.' },
                { q: 'La devolución del capital de un préstamo…', ops: ['Es un gasto', 'Es un pago, pero no un gasto', 'Es un ingreso', 'No se anota'], ok: 1, fb: 'Solo los intereses son gasto.' },
                { q: 'Una sociedad de nueva creación tributa, el primer año con beneficio y el siguiente, al…', ops: ['25 %', '15 %', '21 %', '0 %'], ok: 1, fb: 'Tipo reducido para entidades de nueva creación.' },
                { q: 'Una empresa con beneficios puede cerrar si…', ops: ['Paga impuestos', 'Se queda sin tesorería para pagar', 'Tiene amortizaciones', 'Tiene clientes'], ok: 1, fb: 'Por eso se hace el plan de tesorería.' },
                { q: 'Un fondo de maniobra negativo indica…', ops: ['Mucha rentabilidad', 'Riesgo de no poder pagar las deudas a corto plazo', 'Que no hay deudas', 'Que el balance no cuadra'], ok: 1, fb: 'El activo corriente no cubre el pasivo corriente.' },
                { q: 'La rentabilidad financiera mide…', ops: ['Lo que rinde el dinero de los propietarios', 'Las ventas', 'El endeudamiento', 'La liquidez'], ok: 0, fb: 'Beneficio neto ÷ patrimonio neto.' }
              ] }
            ] },
          { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['g'], modo: 'Individual · 5 min',
            campos: [
              { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
                { c: 'Operaciones y costes', d: ['Distingo costes', 'Calculo el umbral', 'Interpreto el umbral frente a la capacidad', 'Además, propongo cómo mejorarlo'] },
                { c: 'Inversión y financiación', d: ['Hago una lista', 'Cuadro inversión y financiación', 'Calculo el coste del préstamo', 'Además, justifico la mezcla de fuentes'] },
                { c: 'Estados financieros', d: ['Conozco el balance y la cuenta de resultados', 'Los completo con ayuda', 'Los completo y los explico', 'Además, distingo resultado y tesorería con soltura'] },
                { c: 'Análisis y conclusión', d: ['Calculo algún ratio', 'Calculo los ratios', 'Los interpreto', 'Además, concluyo sobre la viabilidad con argumentos y propuestas'] }
              ] }
            ] }
        ]
      }
    ],

    fuentes: [
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328', x: 'Ley 27/2014, del Impuesto sobre Sociedades, texto consolidado (BOE)', d: 'tipos de gravamen' },
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-19966', x: 'Real Decreto 1515/2007, Plan General de Contabilidad de Pymes (BOE)', d: 'balance y cuenta de resultados' },
      { u: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7296', x: 'Orden PJC/297/2026, de cotización a la Seguridad Social para 2026 (BOE)', d: 'tipos de cotización de la empresa' },
      { u: 'https://plataformapyme.es/', x: 'Plataforma PYME (Ministerio de Industria y Turismo)', d: 'herramientas para crear empresas y plan de empresa' }
    ],
    docente: '<p>Tema interactivo para el CE g del RA 5 en la UD 8. Sigue los contenidos de la programación: plan de producción, costes y umbral, inversión, financiación, balance, cuenta de resultados, tesorería y análisis del balance. Sirve para los dos ciclos: cambian los ejemplos y las cifras de los marcadores de las calculadoras.</p><p>Las calculadoras se recalculan al escribir y sus resultados salen en el PDF. Están pensadas para que el alumnado trabaje con los datos de su proyecto emprendedor. Los tipos del Impuesto sobre Sociedades son los vigentes para los períodos que empiezan en 2026 y deben revisarse cada año.</p>'
  };
})();
