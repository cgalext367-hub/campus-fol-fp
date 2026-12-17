/* Tema interactivo · IPE I · UD 6 «El salario y la Seguridad Social»
   RA 3, CE d, f, g. Contenidos de la programación didáctica de IPE I, contrastados con la unidad equivalente del libro del módulo.
   Textos, nóminas, casos y actividades originales. Personas y empresas ficticias.
   Cifras comprobadas en el BOE en diciembre de 2026: SMI 2026 y 2027, Orden de cotización de 2026, Ley General de la Seguridad Social
   (incapacidad temporal, desempleo, jubilación) y la ampliación del permiso por nacimiento de noviembre de 2026.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
window.CDATOS = {
  id: 'salario-seguridad-social',
  modulo: { k: 'ipe1', nombre: 'IPE I', largo: 'Itinerario personal para la empleabilidad I', color: '#1F5BC4', dark: '#17479B', t: '#E6EEFB', t2: '#D3E1F8' },
  ud: { n: 6, t: 'El salario y la Seguridad Social', tab: 'aprende' },
  titulo: 'Tema interactivo: tu nómina, tu finiquito y tu Seguridad Social',
  tipo: 'Tema interactivo',
  icono: 'doc',
  lema: 'Qué es el salario y cómo se protege, cómo se lee y se calcula una nómina, qué cobras al terminar un contrato y qué hace por ti la Seguridad Social cuando no puedes trabajar.',
  ra: { n: 3, x: 'Analiza sus condiciones laborales como persona trabajadora por cuenta ajena identificándolas en los principales tipos de cambios y vicisitudes relevantes que se pueden presentar en la relación laboral en la normativa laboral y especialmente en el convenio colectivo del sector.' },
  ce: [
    { l: 'd', x: 'Se han identificado los diferentes componentes del recibo de salario.' },
    { l: 'f', x: 'Se ha valorado el papel de la Seguridad Social como pilar esencial para la mejora de la calidad de vida de los ciudadanos.' },
    { l: 'g', x: 'Se han analizado las principales prestaciones derivadas de la suspensión y extinción de la relación laboral.' }
  ],
  entrega: {
    t: 'Tu tema en PDF',
    x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Reúne tu clasificación de conceptos, la nómina que has calculado, el finiquito, tu valoración de la Seguridad Social y los casos de prestaciones.'
  },
  privacidad: 'No escribas tu salario real ni datos de tu nómina o de la de tu familia. Usa siempre los datos de los casos.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'salario', t: 'El salario y sus garantías', d: 'Qué es salario y qué no, cómo se estructura y qué te protege si la empresa no paga.', ce: ['d'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'El <b>salario</b> es todo lo que recibes, en dinero o en especie, por tu trabajo y por los descansos que cuentan como trabajo (vacaciones, festivos, permisos retribuidos). El salario en especie (por ejemplo, la comida en el comedor del hospital) no puede superar el <b>30 %</b> de las percepciones salariales ni rebajar el salario mínimo en dinero.' },
        { t: 'h', x: 'Cómo se forma el salario' },
        { t: 'claves', items: [
          { ic: 'doc', b: 'Salario base', p: 'La cantidad fija por unidad de tiempo (mes o día) que marca el convenio para tu grupo profesional.' },
          { ic: 'user', b: 'Complementos personales', p: 'Dependen de ti: antigüedad, idiomas, titulaciones.' },
          { ic: 'brief', b: 'Complementos de puesto', p: 'Dependen del puesto: nocturnidad, turnicidad, peligrosidad, plus por trabajar con radiaciones ionizantes, guardias.' },
          { ic: 'trend', b: 'Por cantidad o calidad', p: 'Incentivos, primas, horas extraordinarias.' },
          { ic: 'cal', b: 'Pagas extraordinarias', p: 'Al menos <b>dos al año</b>, una en Navidad y otra cuando diga el convenio. El convenio puede repartirlas (prorratearlas) en las doce nóminas.' }
        ] },
        { t: 'p', x: '<b>No son salario</b> (percepciones no salariales) las cantidades que te compensan gastos del trabajo (dietas, gastos de locomoción, desgaste de ropa o herramientas), las prestaciones de la Seguridad Social y las indemnizaciones por traslados, suspensiones o despidos.' },
        { t: 'h', x: 'El salario mínimo interprofesional' },
        { t: 'p', x: 'El Gobierno fija cada año un <b>salario mínimo interprofesional (SMI)</b>, por debajo del cual no puede cobrar nadie a jornada completa. En 2026 es de <b>1.221 euros al mes en 14 pagas</b> y desde enero de 2027 será de <b>1.286 euros al mes</b>. Tu convenio colectivo puede (y suele) fijar salarios más altos.' },
        { t: 'h', x: 'Las garantías del salario' },
        { t: 'tabla', cab: ['Garantía', 'Qué te protege'], filas: [
          ['Pago puntual y documentado', 'El salario se paga en la fecha y lugar convenidos y con un <b>recibo de salario</b> (la nómina). Si la empresa se retrasa, debe pagar un interés del 10 % de lo que debe.'],
          ['Salario inembargable', 'La cuantía del SMI no se puede embargar, salvo para pagar pensiones de alimentos.'],
          ['Crédito preferente', 'Si la empresa tiene deudas, los salarios de los últimos 30 días (hasta el doble del SMI) se cobran antes que otras deudas.'],
          ['Fondo de Garantía Salarial (FOGASA)', 'Organismo público que paga los salarios y las indemnizaciones pendientes, con unos límites, cuando la empresa es insolvente o está en concurso.']
        ] },
        { t: 'act', id: 'conceptos', h: '¿Salario, no salarial o descuento?', ce: ['d'], modo: 'Individual · 10 min',
          x: '<p>Clasifica cada concepto de la nómina de una técnica de radiodiagnóstico.</p>',
          campos: [
            { k: 'clas_con', t: 'clas', cats: ['Devengo salarial', 'Devengo no salarial', 'Deducción'], items: [
              { x: 'Salario base del convenio.', ok: 0, fb: 'Es la parte fija del salario.' },
              { x: 'Plus de nocturnidad por las guardias de noche.', ok: 0, fb: 'Complemento de puesto: es salario.' },
              { x: 'Dietas por asistir a un curso en otra ciudad.', ok: 1, fb: 'Compensa un gasto: no es salario.' },
              { x: 'Cotización por contingencias comunes.', ok: 2, fb: 'Es tu aportación a la Seguridad Social.' },
              { x: 'Retención del IRPF.', ok: 2, fb: 'Es un adelanto de tu impuesto sobre la renta.' },
              { x: 'Antigüedad (trienios).', ok: 0, fb: 'Complemento personal: es salario.' },
              { x: 'Compensación por el desgaste del uniforme propio.', ok: 1, fb: 'Compensa un gasto: no es salario.' },
              { x: 'Parte proporcional de las pagas extra.', ok: 0, fb: 'Las pagas extra son salario.' },
              { x: 'Cotización por desempleo.', ok: 2, fb: 'Es una cotización de recaudación conjunta.' }
            ] },
            { k: 'garantia', t: 'area', l: 'Una clínica cierra y deja a deber dos nóminas a su plantilla. ¿Qué garantías del salario pueden ayudarles a cobrarlas?', rows: 3, min: 30 }
          ] }
      ]
    },
    /* ---------------- PASO 2 ---------------- */
    {
      id: 'nomina', t: 'La nómina paso a paso', d: 'Las partes del recibo de salario y cómo se pasa del total devengado al líquido a percibir.', ce: ['d'], tiempo: '2 sesiones',
      bloques: [
        { t: 'p', x: 'La nómina tiene un modelo oficial con cuatro partes. Aprender a leerla te permite comprobar que cobras lo que dice tu contrato y tu convenio.' },
        { t: 'flujo', rutas: [
          { b: 'Las partes de la nómina', pasos: ['Encabezado: datos de la empresa y de la persona trabajadora, grupo profesional y periodo', 'I. Devengos: percepciones salariales y no salariales', 'II. Deducciones: cotizaciones a la Seguridad Social, IRPF y anticipos', 'Líquido total a percibir = total devengado − total a deducir', 'Bases de cotización y aportación de la empresa (al pie)'] }
        ] },
        { t: 'h', x: 'Las bases de cotización' },
        { t: 'p', x: 'Las cotizaciones no se calculan sobre el total devengado, sino sobre una <b>base de cotización</b>. En una nómina sencilla, la <b>base de contingencias comunes</b> es la remuneración salarial del mes (sin horas extra) más la <b>prorrata de las pagas extra</b> si no se cobran prorrateadas. Las dietas exentas no cotizan. La base tiene un mínimo y un máximo para cada grupo de cotización.' },
        { t: 'h', x: 'Qué te descuentan en 2026' },
        { t: 'tabla', cab: ['Cotización de la persona trabajadora', 'Tipo en 2026', 'Para qué sirve'], filas: [
          ['Contingencias comunes', '4,70 %', 'Enfermedad común, accidente no laboral, jubilación, nacimiento…'],
          ['Mecanismo de equidad intergeneracional (MEI)', '0,15 %', 'Un fondo de reserva para las pensiones futuras.'],
          ['Desempleo', '1,55 % (contrato indefinido) o 1,60 % (contrato de duración determinada)', 'La protección por desempleo.'],
          ['Formación profesional', '0,10 %', 'La formación para el empleo.'],
          ['Horas extraordinarias', '4,70 % (2 % si son por fuerza mayor)', 'Se cotizan aparte.']
        ] },
        { t: 'p', x: 'Además, la empresa retiene un porcentaje de <b>IRPF</b> a cuenta de tu declaración de la renta. Depende de tu salario anual y de tu situación personal y familiar; si te retienen de más o de menos, se ajusta en la declaración.' },
        { t: 'h', x: 'Una nómina resuelta' },
        { t: 'nota', tipo: 't', b: 'Caso ficticio: la nómina de Lucía.', x: 'Lucía es técnica superior en Imagen para el Diagnóstico en una clínica privada, con contrato indefinido. Este mes cobra 1.350 € de salario base, 120 € de plus de radiaciones y 60 € de plus de nocturnidad. Tiene dos pagas extra al año de 1.350 € cada una, que cobra en junio y en diciembre. Ha ido a un curso fuera y cobra 53,34 € de dietas exentas. Su retención de IRPF es del 10 %.' },
        { t: 'tabla', cab: ['Concepto', 'Cálculo', 'Importe'], filas: [
          ['Devengos salariales', '1.350 + 120 + 60', '1.530,00 €'],
          ['Devengos no salariales', 'Dietas exentas', '53,34 €'],
          ['<b>Total devengado</b>', '1.530,00 + 53,34', '<b>1.583,34 €</b>'],
          ['Prorrata de pagas extra', '1.350 × 2 ÷ 12', '225,00 €'],
          ['<b>Base de contingencias comunes</b>', '1.530,00 + 225,00 (las dietas exentas no cotizan)', '<b>1.755,00 €</b>'],
          ['Contingencias comunes', '1.755,00 × 4,70 %', '82,49 €'],
          ['MEI', '1.755,00 × 0,15 %', '2,63 €'],
          ['Desempleo', '1.755,00 × 1,55 %', '27,20 €'],
          ['Formación profesional', '1.755,00 × 0,10 %', '1,76 €'],
          ['Total Seguridad Social', '', '114,08 €'],
          ['IRPF', '1.530,00 × 10 % (las dietas exentas no tributan)', '153,00 €'],
          ['<b>Total a deducir</b>', '114,08 + 153,00', '<b>267,08 €</b>'],
          ['<b>Líquido a percibir</b>', '1.583,34 − 267,08', '<b>1.316,26 €</b>']
        ] },
        { t: 'nota', tipo: 'info', b: 'Comprueba siempre tres cosas.', x: 'Que el salario base y los pluses coinciden con tu convenio; que la base de cotización no es inferior a lo que cobras; y que el líquido coincide con lo que llega a tu cuenta.' },
        { t: 'act', id: 'calcula', h: 'Calcula la nómina de Pablo', ce: ['d'], modo: 'Individual · 25 min',
          x: '<p>Pablo, técnico en otra clínica, tiene contrato de duración determinada. Cobra 1.400 € de salario base y 100 € de plus de turnicidad. Sus dos pagas extra, de 1.400 € cada una, se cobran aparte. Su retención de IRPF es del 8 %. Calcula y elige.</p>',
          campos: [
            { k: 'test_nom', t: 'test', items: [
              { q: 'Total devengado:', ops: ['1.400,00 €', '1.500,00 €', '1.733,33 €', '1.800,00 €'], ok: 1, fb: '1.400 + 100 = 1.500,00 €. Las pagas extra no se cobran este mes.' },
              { q: 'Prorrata mensual de las pagas extra:', ops: ['116,67 €', '233,33 €', '1.400,00 €', '0 €'], ok: 1, fb: '1.400 × 2 ÷ 12 = 233,33 €.' },
              { q: 'Base de contingencias comunes:', ops: ['1.500,00 €', '1.733,33 €', '1.633,33 €', '2.900,00 €'], ok: 1, fb: '1.500,00 + 233,33 = 1.733,33 €.' },
              { q: 'Tipo de desempleo que le corresponde:', ops: ['1,55 %', '1,60 %', '4,70 %', '0,10 %'], ok: 1, fb: 'Su contrato es de duración determinada: 1,60 %.' },
              { q: 'Total de cotizaciones de Pablo (4,70 + 0,15 + 1,60 + 0,10 = 6,55 % de 1.733,33):', ops: ['98,25 €', '113,53 €', '120,00 €', '81,47 €'], ok: 1, fb: '1.733,33 × 6,55 % = 113,53 €.' },
              { q: 'Retención de IRPF:', ops: ['120,00 €', '138,67 €', '112,00 €', '150,00 €'], ok: 0, fb: '1.500,00 × 8 % = 120,00 €.' },
              { q: 'Líquido a percibir:', ops: ['1.266,47 €', '1.380,00 €', '1.500,00 €', '1.386,47 €'], ok: 0, fb: '1.500,00 − (113,53 + 120,00) = 1.266,47 €.' }
            ] },
            { k: 'explica_nom', t: 'area', l: 'Explica a Pablo, con tus palabras, por qué su base de cotización es mayor que lo que cobra este mes.', rows: 3, min: 30 }
          ] }
      ]
    },
    /* ---------------- PASO 3 ---------------- */
    {
      id: 'finiquito', t: 'El finiquito', d: 'Qué cobras cuando termina tu contrato y cómo comprobarlo antes de firmar.', ce: ['d'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Cuando termina la relación laboral, por la causa que sea, la empresa debe <b>liquidar</b> lo que te debe. El documento en el que se recoge esa liquidación se llama <b>finiquito</b>. Puede incluir:' },
        { t: 'claves', items: [
          { ic: 'cal', b: 'Salario de los días trabajados', p: 'Los días del último mes que aún no has cobrado.' },
          { ic: 'doc', b: 'Parte proporcional de pagas extra', p: 'Lo generado y no cobrado de las pagas extra (si no las cobras prorrateadas).' },
          { ic: 'clock', b: 'Vacaciones no disfrutadas', p: 'Son al menos 30 días naturales al año. Si no las has disfrutado, se pagan; es el único caso en que se pueden cambiar por dinero.' },
          { ic: 'scale', b: 'Indemnización, si corresponde', p: 'Depende de la causa: por ejemplo, 12 días de salario por año trabajado al terminar un contrato de duración determinada. La viste en la UD del contrato de trabajo.' }
        ] },
        { t: 'nota', tipo: 'warn', b: 'Antes de firmar.', x: 'Revisa las cuentas con calma. Puedes pedir que esté presente un representante de la plantilla y firmar con la expresión <b>«no conforme»</b> si no estás de acuerdo: así conservas la posibilidad de reclamar.' },
        { t: 'nota', tipo: 't', b: 'Caso ficticio: el finiquito de Lucía.', x: 'Lucía ha trabajado seis meses con un contrato de duración determinada que termina el día 15. Cobra las pagas extra prorrateadas, así que su salario mensual es de 1.755 € (58,50 € al día). En esos seis meses ha generado 15 días de vacaciones y solo ha disfrutado 5.' },
        { t: 'tabla', cab: ['Concepto', 'Cálculo', 'Importe bruto'], filas: [
          ['Días trabajados del último mes', '15 × 58,50', '877,50 €'],
          ['Vacaciones no disfrutadas', '10 × 58,50', '585,00 €'],
          ['Pagas extra pendientes', 'Las cobraba prorrateadas', '0 €'],
          ['Indemnización por fin de contrato', '12 días × 0,5 años = 6 días; salario día = 1.755 × 12 ÷ 365 = 57,70 €; 6 × 57,70', '346,20 €'],
          ['<b>Total bruto</b>', '', '<b>1.808,70 €</b>']
        ] },
        { t: 'p', x: 'Al salario y a las vacaciones se les aplican las cotizaciones y el IRPF como en una nómina. La indemnización legal no cotiza ni tributa.' },
        { t: 'act', id: 'fin', h: 'Revisa el finiquito de Marta', ce: ['d'], modo: 'Individual · 15 min',
          x: '<p>Marta termina su contrato de duración determinada el día 20. Gana 60 € al día con prorrata incluida, ha generado 12 días de vacaciones y ha disfrutado 4.</p>',
          campos: [
            { k: 'test_fin', t: 'test', items: [
              { q: 'Salario de los días trabajados del último mes:', ops: ['600 €', '1.200 €', '1.800 €', '60 €'], ok: 1, fb: '20 × 60 = 1.200 €.' },
              { q: 'Vacaciones no disfrutadas:', ops: ['720 €', '480 €', '240 €', '0 €'], ok: 1, fb: '(12 − 4) × 60 = 480 €.' },
              { q: '¿Le corresponde parte proporcional de pagas extra en el finiquito?', ops: ['Sí, siempre', 'No: ya las cobraba prorrateadas', 'Solo si la despiden', 'Solo en diciembre'], ok: 1, fb: 'Si están prorrateadas, ya las ha cobrado mes a mes.' },
              { q: 'Si no está de acuerdo con las cuentas, ¿qué puede hacer?', ops: ['No firmar nunca nada', 'Firmar «no conforme» y reclamar', 'Firmar y olvidarlo', 'Pedírselo al SEPE'], ok: 1, fb: 'Así conserva su derecho a reclamar.' }
            ] }
          ] }
      ]
    },
    /* ---------------- PASO 4 ---------------- */
    {
      id: 'seguridad-social', t: 'La Seguridad Social', d: 'Para qué sirve, cómo se organiza y se financia y qué obligaciones tiene la empresa.', ce: ['f'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'La <b>Seguridad Social</b> es el sistema público que protege a las personas y a sus familias cuando no pueden obtener ingresos del trabajo o tienen gastos especiales: enfermedad, accidente, nacimiento de un hijo, desempleo, incapacidad, jubilación o fallecimiento. Es uno de los pilares del <b>Estado del bienestar</b>, junto con la sanidad, la educación y los servicios sociales.' },
        { t: 'claves', items: [
          { ic: 'users', b: 'Solidaridad', p: 'Quienes trabajan hoy financian las pensiones de hoy (sistema de reparto) y quienes más ganan aportan más.' },
          { ic: 'globe', b: 'Universalidad', p: 'Protege a toda la población que reside legalmente en España, cotice o no, con distinto nivel de protección.' },
          { ic: 'scale', b: 'Igualdad y suficiencia', p: 'Las mismas reglas para todos y prestaciones suficientes ante situaciones de necesidad.' }
        ] },
        { t: 'h', x: 'Tres niveles de protección' },
        { t: 'tabla', cab: ['Nivel', 'Quién', 'Cómo se financia'], filas: [
          ['Contributivo', 'Quienes han trabajado y cotizado el tiempo mínimo exigido.', 'Cotizaciones de empresas y personas trabajadoras.'],
          ['No contributivo (asistencial)', 'Quienes no han cotizado lo suficiente y no tienen recursos: pensiones no contributivas, ingreso mínimo vital, subsidio por desempleo.', 'Impuestos (presupuestos del Estado).'],
          ['Complementario (libre)', 'Quien quiere mejorar su protección.', 'Planes de pensiones y seguros privados o de empresa.']
        ] },
        { t: 'h', x: 'Regímenes y organismos' },
        { t: 'p', x: 'El <b>Régimen General</b> incluye a la mayoría de las personas que trabajan por cuenta ajena (con sistemas especiales para el trabajo agrario y el del hogar). Hay <b>regímenes especiales</b> para el trabajo autónomo (RETA), el del mar y la minería del carbón. Los <b>autónomos</b> cotizan según sus rendimientos netos reales, por tramos, y pagan ellos mismos su cuota.' },
        { t: 'p', x: 'La gestionan el <b>INSS</b> (prestaciones económicas), la <b>Tesorería General</b> (afiliación, altas, bajas y cobro de cuotas), el <b>SEPE</b> (desempleo), el IMSERSO y el Instituto Social de la Marina. Colaboran las <b>mutuas</b>, que gestionan los accidentes de trabajo y las enfermedades profesionales y pueden gestionar la incapacidad temporal por enfermedad común.' },
        { t: 'h', x: 'Obligaciones de la empresa' },
        { t: 'flujo', rutas: [
          { b: 'Paso a paso', pasos: ['Inscribirse como empresa (código de cuenta de cotización)', 'Afiliarte si es tu primer trabajo (número de afiliación, uno para toda la vida)', 'Darte de alta <b>antes</b> de que empieces a trabajar', 'Cotizar cada mes (su parte y la tuya, que te descuenta en la nómina)', 'Darte de baja cuando termine la relación laboral (en un plazo de 3 días naturales)'] }
        ] },
        { t: 'tabla', cab: ['Cotización de la empresa por Lucía (base 1.755 €)', 'Tipo en 2026', 'Importe'], filas: [
          ['Contingencias comunes', '23,60 %', '414,18 €'],
          ['MEI', '0,75 %', '13,16 €'],
          ['Desempleo (contrato indefinido)', '5,50 %', '96,53 €'],
          ['FOGASA', '0,20 %', '3,51 €'],
          ['Formación profesional', '0,60 %', '10,53 €'],
          ['Accidentes de trabajo y enfermedades profesionales', 'Según la tarifa de la actividad', 'Variable'],
          ['<b>Total (sin accidentes de trabajo)</b>', '30,65 %', '<b>537,91 €</b>']
        ] },
        { t: 'nota', tipo: 'info', b: 'Tu protección cuesta más de lo que ves.', x: 'Por Lucía se ingresan cada mes 114,08 € que salen de su nómina y otros 537,91 € como mínimo que paga la empresa.' },
        { t: 'act', id: 'valora', h: 'Valora la Seguridad Social', ce: ['f'], modo: 'Individual o en pareja · 20 min',
          campos: [
            { k: 'test_ss', t: 'test', items: [
              { q: 'Una persona que nunca ha cotizado y no tiene recursos…', ops: ['No tiene ninguna protección', 'Puede acceder al nivel no contributivo', 'Cobra la pensión contributiva', 'Debe contratar un seguro privado'], ok: 1, fb: 'El nivel no contributivo se financia con impuestos.' },
              { q: '¿Quién te da de alta en la Seguridad Social cuando te contratan?', ops: ['Tú mismo', 'La empresa, antes de que empieces', 'El SEPE', 'El sindicato'], ok: 1, fb: 'Es una obligación de la empresa.' },
              { q: 'Trabajar sin estar de alta…', ops: ['No tiene consecuencias', 'Te deja sin protección si tienes un accidente o pierdes el empleo', 'Te hace cobrar más', 'Es legal si lo aceptas'], ok: 1, fb: 'Además, es una infracción grave de la empresa.' }
            ] },
            { k: 'sin_ss', t: 'area', l: 'Imagina que no existiera la Seguridad Social. Describe qué le pasaría a una técnica que se rompe una pierna, a una familia que tiene un bebé y a una persona de 70 años. ¿Por qué decimos que es un pilar de la calidad de vida?', rows: 6, min: 80 },
            { k: 'cuota', t: 'area', l: 'Lucía piensa que «la Seguridad Social le quita dinero». Respóndele usando los datos del cuadro de cotizaciones.', rows: 4, min: 40 }
          ] }
      ]
    },
    /* ---------------- PASO 5 ---------------- */
    {
      id: 'prestaciones', t: 'Las prestaciones', d: 'Qué cobras cuando el contrato se suspende o se extingue.', ce: ['g'], tiempo: '2 sesiones',
      bloques: [
        { t: 'p', x: 'Cuando el contrato se <b>suspende</b>, dejas de trabajar y de cobrar salario durante un tiempo pero conservas el puesto. Cuando se <b>extingue</b>, la relación laboral termina. En ambos casos la Seguridad Social puede sustituir tu salario con una prestación.' },
        { t: 'h', x: 'Mientras el contrato está suspendido' },
        { t: 'tabla', cab: ['Prestación', 'Cuándo', 'Requisitos y cuantía'], filas: [
          ['Incapacidad temporal por enfermedad común o accidente no laboral', 'Estás de baja y no puedes trabajar.', '180 días cotizados en los últimos 5 años (el accidente no laboral no exige cotización previa). Días 1 a 3: nada (salvo mejora del convenio). Días 4 a 20: 60 % de la base reguladora; desde el día 21: 75 %. Del día 4 al 15 paga la empresa.'],
          ['Incapacidad temporal por accidente de trabajo o enfermedad profesional', 'Baja por un daño del trabajo.', 'Sin cotización previa. 75 % de la base reguladora desde el día siguiente a la baja (el día de la baja lo paga la empresa entero).'],
          ['Duración de la incapacidad temporal', '', 'Hasta 365 días, prorrogables 180 más si se espera la curación.'],
          ['Nacimiento y cuidado de menor', 'Nacimiento, adopción, guarda o acogimiento.', '100 % de la base reguladora. <b>20 semanas</b> para cada progenitor en los nacimientos desde el 26 de noviembre de 2026 (34 en familias monoparentales); la semana nueva se puede pedir a partir del 1 de marzo de 2027. En los nacimientos anteriores son 19 semanas. Las 6 primeras tras el parto son obligatorias e ininterrumpidas; 3 de ellas (2 en los nacimientos anteriores) se pueden guardar hasta que el menor cumpla 8 años.'],
          ['Riesgo durante el embarazo o la lactancia', 'El puesto es peligroso para el embarazo o la lactancia y no se puede adaptar ni cambiar.', '100 % de la base reguladora. Muy importante en puestos con radiaciones ionizantes.']
        ] },
        { t: 'nota', tipo: 'info', b: 'La base reguladora.', x: 'En la incapacidad temporal y en el nacimiento se calcula, en general, dividiendo la base de cotización del mes anterior entre 30. Con la base de Lucía: 1.755 ÷ 30 = 58,50 € al día.' },
        { t: 'h', x: 'Cuando el contrato se extingue' },
        { t: 'tabla', cab: ['Prestación', 'Cuándo', 'Lo esencial'], filas: [
          ['Desempleo (nivel contributivo)', 'Pierdes el empleo sin quererlo (fin de contrato, despido) y puedes y quieres trabajar.', 'Al menos 360 días cotizados en los 6 años anteriores. Dura de 120 a 720 días según lo cotizado. Cobras el 70 % de la base reguladora los primeros 180 días y el 60 % después, con un mínimo y un máximo. Hay que inscribirse como demandante de empleo y firmar el acuerdo de actividad.'],
          ['Subsidio por desempleo (nivel asistencial)', 'No tienes derecho a la prestación o la has agotado.', 'Exige no superar un límite de rentas. La cuantía es un porcentaje del IPREM (un índice público).'],
          ['Jubilación', 'Dejas de trabajar por edad.', 'En 2026, a los 66 años y 10 meses, o a los 65 con 38 años y 3 meses cotizados. Desde 2027, 67 años, o 65 con 38 años y 6 meses cotizados. Se exigen al menos 15 años cotizados.'],
          ['Incapacidad permanente', 'Tras la incapacidad temporal quedan secuelas que reducen o anulan tu capacidad.', 'Grados: parcial, total (para tu profesión), absoluta (para cualquier trabajo) y gran incapacidad (necesitas ayuda para la vida diaria).'],
          ['Muerte y supervivencia', 'Fallecimiento.', 'Viudedad, orfandad y auxilio por defunción para la familia.']
        ] },
        { t: 'tabla', cab: ['Días cotizados en los últimos 6 años', 'Días de prestación'], filas: [
          ['De 360 a 539', '120'], ['De 540 a 719', '180'], ['De 720 a 899', '240'], ['De 900 a 1.079', '300'], ['De 1.080 a 1.259', '360'], ['…cada 180 días más', '+60'], ['Desde 2.160', '720 (máximo)']
        ] },
        { t: 'act', id: 'casos_p', h: '¿Qué prestación corresponde?', ce: ['g'], modo: 'Individual · 20 min',
          campos: [
            { k: 'clas_pres', t: 'clas', cats: ['Incapacidad temporal', 'Nacimiento y cuidado de menor', 'Riesgo durante el embarazo', 'Desempleo', 'Jubilación'], items: [
              { x: 'Andrea, técnica de radiología, se rompe el tobillo esquiando un domingo.', ok: 0, fb: 'Accidente no laboral: incapacidad temporal por contingencias comunes.' },
              { x: 'Rubén tiene una hija y quiere quedarse en casa a cuidarla.', ok: 1, fb: 'Permiso y prestación por nacimiento y cuidado de menor.' },
              { x: 'Sara, embarazada, trabaja en radiología intervencionista y la clínica no puede cambiarla de puesto.', ok: 2, fb: 'Si no se puede adaptar ni cambiar el puesto, se suspende el contrato con esta prestación.' },
              { x: 'Termina el contrato de Iván después de dos años en la clínica.', ok: 3, fb: 'Pérdida involuntaria del empleo con más de 360 días cotizados.' },
              { x: 'Manuel cumple 65 años con 40 años cotizados y deja de trabajar.', ok: 4, fb: 'Con más de 38 años y 3 meses cotizados se puede jubilar a los 65 en 2026.' },
              { x: 'Lola se lesiona la espalda moviendo a un paciente durante su turno.', ok: 0, fb: 'Accidente de trabajo: incapacidad temporal por contingencias profesionales.' }
            ] },
            { k: 'test_pres', t: 'test', items: [
              { q: 'Lucía (base reguladora 58,50 € al día) está 10 días de baja por una gripe. ¿Cuánto cobra en total por esa baja?', ops: ['585,00 €', '245,70 €', '438,75 €', '0 €'], ok: 1, fb: 'Días 1 a 3: nada. Días 4 a 10: 7 × 58,50 × 60 % = 245,70 €, que paga la empresa.' },
              { q: 'Iván ha cotizado 730 días en los últimos 6 años. ¿Cuántos días de prestación por desempleo tiene?', ops: ['120', '180', '240', '730'], ok: 2, fb: 'De 720 a 899 días cotizados corresponden 240 días.' },
              { q: 'Si Lola se lesiona en el trabajo, ¿desde cuándo cobra la prestación?', ops: ['Desde el día 4', 'Desde el día siguiente a la baja', 'Desde el día 16', 'Desde el día 21'], ok: 1, fb: 'En el accidente de trabajo, desde el día siguiente; el de la baja lo paga la empresa entero.' }
            ] }
          ] }
      ]
    },
    /* ---------------- PASO 6 ---------------- */
    {
      id: 'comprueba', t: 'Caso final y comprueba lo aprendido', d: 'Un caso que reúne todo el tema, diez preguntas y tu autoevaluación.', ce: ['d', 'f', 'g'], tiempo: '1 sesión',
      bloques: [
        { t: 'nota', tipo: 't', b: 'Caso ficticio.', x: 'Las personas y la clínica no existen.' },
        { t: 'p', x: '<b>Nerea</b> empieza a trabajar en una clínica de diagnóstico por imagen con contrato de duración determinada. Su convenio fija 1.380 € de salario base y un plus de radiaciones de 90 €; tiene dos pagas extra de 1.380 € que cobra en junio y diciembre, y una retención de IRPF del 9 %. Su compañero le dice que «no hace falta que la den de alta la primera semana, que es de prueba». A los cuatro meses se queda embarazada y su puesto la expone a radiación dispersa. Al terminar el contrato, la clínica le entrega un finiquito y le pide que firme «en el acto».' },
        { t: 'act', id: 'casofinal', h: 'Analiza el caso', ce: ['d', 'f', 'g'], modo: 'En pareja · 35 min',
          campos: [
            { k: 'c1', t: 'filas', l: 'Calcula la nómina mensual de Nerea', item: 'Línea', min: 6, max: 10,
              help: 'Escribe cada concepto con su cálculo e importe: total devengado, prorrata, base, cotizaciones, IRPF y líquido.',
              cols: [
                { k: 'concepto', l: 'Concepto', ph: 'Por ejemplo: base de contingencias comunes' },
                { k: 'calculo', l: 'Cálculo', ph: 'Operación' },
                { k: 'importe', l: 'Importe', ph: '€' }
              ] },
            { k: 'c2', t: 'area', l: '¿Tiene razón su compañero sobre el alta? ¿Qué riesgos tendría Nerea y qué obligación incumpliría la empresa? (CE f)', rows: 3, min: 30 },
            { k: 'c3', t: 'area', l: '¿Qué debe hacer la clínica al saber que está embarazada y qué prestación puede corresponderle? (CE g)', rows: 3, min: 30 },
            { k: 'c4', t: 'area', l: '¿Qué conceptos debe incluir su finiquito y qué le aconsejas antes de firmarlo? (CE d)', rows: 3, min: 30 },
            { k: 'c5', t: 'area', l: 'Al terminar el contrato, ¿qué prestación puede pedir y qué necesita para tener derecho a ella? (CE g)', rows: 3, min: 30 }
          ] },
        { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['d', 'f', 'g'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: 'El salario en especie…', ops: ['Puede ser todo el salario', 'No puede superar el 30 % de las percepciones salariales', 'No existe', 'No cotiza nunca'], ok: 1, fb: 'Y no puede rebajar el SMI en dinero.' },
              { q: 'Las dietas exentas son…', ops: ['Un complemento salarial', 'Una percepción no salarial', 'Una deducción', 'Una paga extra'], ok: 1, fb: 'Compensan gastos del trabajo.' },
              { q: 'El líquido a percibir es…', ops: ['El total devengado', 'El total devengado menos el total a deducir', 'La base de cotización', 'El salario base'], ok: 1, fb: 'Es lo que llega a tu cuenta.' },
              { q: 'La prorrata de pagas extra se suma…', ops: ['Al líquido', 'A la base de cotización cuando las pagas no se cobran prorrateadas', 'A las deducciones', 'Al IRPF'], ok: 1, fb: 'Así se cotiza cada mes por lo que se generará en las pagas.' },
              { q: 'En el finiquito, las vacaciones no disfrutadas…', ops: ['Se pierden', 'Se pagan', 'Se pasan al año siguiente', 'Las paga el SEPE'], ok: 1, fb: 'Es el único caso en que se cambian por dinero.' },
              { q: 'El nivel no contributivo se financia con…', ops: ['Cotizaciones', 'Impuestos', 'Planes de pensiones', 'Cuotas sindicales'], ok: 1, fb: 'Con los presupuestos del Estado.' },
              { q: 'El alta en la Seguridad Social debe hacerse…', ops: ['Al mes de empezar', 'Antes de empezar a trabajar', 'Al terminar el periodo de prueba', 'Solo si lo pides'], ok: 1, fb: 'Es una obligación de la empresa.' },
              { q: 'En una baja por enfermedad común, del día 4 al 15 paga…', ops: ['El INSS', 'La empresa', 'Nadie', 'El SEPE'], ok: 1, fb: 'A partir del día 16 paga el INSS o la mutua.' },
              { q: 'Para un bebé nacido desde el 26 de noviembre de 2026, el permiso por nacimiento y cuidado de menor de cada progenitor es de…', ops: ['16 semanas', '19 semanas', '20 semanas', '12 meses'], ok: 2, fb: '20 semanas; la semana nueva se puede pedir a partir del 1 de marzo de 2027. Si nació antes, 19 semanas.' },
              { q: 'Para cobrar la prestación contributiva por desempleo hace falta haber cotizado al menos…', ops: ['90 días', '180 días', '360 días', '15 años'], ok: 2, fb: '360 días en los 6 años anteriores.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['d', 'f', 'g'], modo: 'Individual · 5 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
              { c: 'Componentes de la nómina (CE d)', d: ['Reconozco devengos y deducciones', 'Clasifico los conceptos', 'Calculo una nómina sencilla y un finiquito', 'Además, detecto errores y explico cada cálculo'] },
              { c: 'Papel de la Seguridad Social (CE f)', d: ['Sé que existe', 'Explico sus niveles y su financiación', 'Valoro su papel con ejemplos', 'Además, argumento con datos de cotización reales'] },
              { c: 'Prestaciones (CE g)', d: ['Nombro alguna', 'Distingo suspensión y extinción', 'Elijo la prestación de cada caso y sus requisitos', 'Además, calculo la cuantía o la duración en casos sencillos'] }
            ] }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430', x: 'Estatuto de los Trabajadores (BOE)', d: 'salario, pagas extra, garantías del salario, vacaciones' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11724', x: 'Ley General de la Seguridad Social (BOE)', d: 'incapacidad temporal, nacimiento, desempleo, jubilación' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-3815', x: 'Real Decreto 126/2026: salario mínimo interprofesional para 2026 (BOE)' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-24189', x: 'Real Decreto 1013/2026: salario mínimo interprofesional para 2027 (BOE)' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-7296', x: 'Orden PJC/297/2026: normas de cotización para 2026 (BOE)' },
    { u: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24700', x: 'Real Decreto-ley 42/2026: ampliación del permiso por nacimiento y cuidado de menor (BOE)' },
    { u: 'https://www.seg-social.es/', x: 'Seguridad Social: información y simuladores oficiales' },
    { u: 'https://www.sepe.es/', x: 'Servicio Público de Empleo Estatal (SEPE)' }
  ],
  docente: '<p>Tema interactivo para los CE d, f y g del RA 3 (UD 6). Sigue los contenidos de la programación: recibo de salario, devengos, deducciones, líquido, finiquito, garantías del salario, Seguridad Social y prestaciones.</p><p>Cifras comprobadas en el BOE en diciembre de 2026: SMI de 2026 (1.221 €) y de 2027 (1.286 €); tipos de cotización de 2026 (Orden PJC/297/2026), con el MEI al 0,15 % para la persona trabajadora; permiso por nacimiento de 20 semanas para los nacimientos desde el 26 de noviembre de 2026 (la semana nueva se puede pedir a partir del 1 de marzo de 2027) y de 19 semanas para los anteriores. El libro de texto usa los tipos de 2025 (MEI 0,13 %). Las cifras de cotización deberán actualizarse cuando se publique la orden de cotización de 2027.</p><p>Evidencias: CE d, pasos 1 a 3; CE f, paso 4; CE g, paso 5; y el caso final del paso 6 para los tres.</p>'
};
