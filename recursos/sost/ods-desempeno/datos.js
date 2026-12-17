/* Tema interactivo · Sostenibilidad Aplicada al Sistema Productivo (1.º IDI y 1.º PRP) · UD 3 «Sostenibilidad en el desempeño profesional y personal»
   RA 3, criterios a, b y c. La programación sitúa esta unidad en la fase de formación en empresa (FFEOE): el tema sirve de guía de observación y diario.
   Textos, casos y actividades originales. Empresas y personas ficticias.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
window.CDATOS = {
  id: 'sost-ods-desempeno',
  modulo: { k: 'sost', nombre: 'Sostenibilidad', largo: 'Sostenibilidad Aplicada al Sistema Productivo', color: '#1D7A4B', dark: '#155C38', t: '#E3F2E9', t2: '#CBE7D6' },
  ud: { n: 3, t: 'Sostenibilidad en el desempeño profesional y personal', tab: 'aprende' },
  titulo: 'Tema interactivo: los ODS en tu puesto, diario de sostenibilidad',
  tipo: 'Tema interactivo',
  icono: 'target',
  lema: 'En la empresa, mira tu trabajo con los ODS: cuáles te tocan de cerca, qué riesgos y oportunidades traen y qué puedes cambiar tú, en el puesto y en casa.',
  perfiles: [
    { k: 'idi', t: 'Imagen para el Diagnóstico y Medicina Nuclear', corto: 'IDI' },
    { k: 'prp', t: 'Prevención de Riesgos Profesionales', corto: 'PRP' }
  ],
  ra: { n: 3, x: 'Establece la aplicación de criterios de sostenibilidad en el desempeño profesional y personal, identificando los elementos necesarios.' },
  ce: [
    { l: 'a', x: 'Se han identificado los ODS más relevantes para la actividad profesional que realiza.' },
    { l: 'b', x: 'Se han analizado los riesgos y oportunidades que representan los ODS.' },
    { l: 'c', x: 'Se han identificado las acciones necesarias para atender algunos de los retos ambientales y sociales desde la actividad profesional y el entorno personal.' }
  ],
  entrega: {
    t: 'Tu diario de sostenibilidad en PDF',
    x: 'Rellénalo durante tu estancia en la empresa. Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom.'
  },
  privacidad: 'No escribas el nombre de la empresa si no te autorizan, ni datos de pacientes, clientes o personas de la plantilla. Usa solo información que la empresa pueda compartir.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'observa', t: 'Observa tu empresa', d: 'Qué hace la empresa y qué usa.', ce: ['a'], tiempo: 'Primera semana',
      bloques: [
        { t: 'p', x: 'Durante la primera semana, observa sin juzgar. Fíjate en lo que entra (energía, agua, materiales, productos), en lo que sale (residuos, emisiones, servicios) y en cómo se trabaja (turnos, igualdad, formación, seguridad).' },
        { t: 'act', id: 'obs', h: 'Ficha de observación', ce: ['a'], modo: 'Individual · durante la semana',
          campos: [
            { k: 'act_emp', t: 'area', l: '¿A qué se dedica la empresa o el servicio y qué haces tú en él?', rows: 3, min: 30 },
            { k: 'chk_obs', t: 'chk', l: '¿Qué has observado?', ops: ['Equipos encendidos sin uso', 'Separación de residuos por tipos', 'Uso de papel que podría ser digital', 'Climatización excesiva', 'Plan de igualdad o protocolo de acoso visible', 'Formación del personal en horario de trabajo', 'Registro de consumos (luz, agua)', 'Política o certificado ambiental (por ejemplo, ISO 14001)', 'Compras con criterios ambientales', 'Desplazamientos compartidos o en transporte público'] },
            { k: 'obs_nota', t: 'area', l: 'Describe dos situaciones concretas que te hayan llamado la atención (positivas o negativas).', rows: 4, min: 50 }
          ] }
      ]
    },
    /* ---------------- PASO 2 ---------------- */
    {
      id: 'ods', t: 'Los ODS de tu puesto', d: 'Elige y justifica los más relevantes.', ce: ['a'], tiempo: '30 min',
      bloques: [
        { t: 'nota', tipo: 'info', b: 'Pistas.', x: { idi: 'En un servicio de diagnóstico por imagen suelen ser relevantes el ODS 3 (salud), el 5 (igualdad), el 7 (energía), el 8 (trabajo decente), el 9 (innovación tecnológica), el 12 (residuos y consumo) y el 13 (clima).', prp: 'En prevención suelen ser relevantes el ODS 3 (salud), el 5 (igualdad), el 8 (trabajo decente, el núcleo de tu profesión), el 9 (innovación), el 12 (sustancias peligrosas y residuos) y el 13 (riesgos climáticos para quien trabaja).', todos: 'Elige tu ciclo arriba para ver pistas de tu sector.' } },
        { t: 'act', id: 'ods_sel', h: 'Tus ODS', ce: ['a'], modo: 'Individual · 30 min',
          campos: [
            { k: 'ods_f', t: 'filas', l: 'Los tres a cinco ODS más relevantes para tu actividad', item: 'ODS', min: 3, max: 5,
              cols: [
                { k: 'ods', l: 'ODS', t: 'sel', ops: ['1 Fin de la pobreza', '2 Hambre cero', '3 Salud y bienestar', '4 Educación de calidad', '5 Igualdad de género', '6 Agua limpia', '7 Energía asequible y no contaminante', '8 Trabajo decente y crecimiento económico', '9 Industria, innovación e infraestructura', '10 Reducción de las desigualdades', '11 Ciudades sostenibles', '12 Producción y consumo responsables', '13 Acción por el clima', '14 Vida submarina', '15 Vida de ecosistemas terrestres', '16 Paz, justicia e instituciones sólidas', '17 Alianzas'] },
                { k: 'por', l: 'Por qué es relevante en tu puesto', ph: 'Ej.: los equipos consumen mucha energía' }
              ] }
          ] }
      ]
    },
    /* ---------------- PASO 3 ---------------- */
    {
      id: 'riesgos', t: 'Riesgos y oportunidades', d: 'Qué puede perder o ganar la empresa con cada ODS.', ce: ['b'], tiempo: '30 min',
      bloques: [
        { t: 'p', x: 'Cada ODS trae <b>riesgos</b> si la empresa no actúa (costes, sanciones, mala reputación, perder clientes o personal) y <b>oportunidades</b> si actúa (ahorro, nuevos servicios, atraer talento, mejor imagen, acceso a ayudas y financiación).' },
        { t: 'ej', s: 'Ejemplo resuelto', x: { idi: '<p><b>ODS 7 en un servicio de radiología.</b> Riesgo: la factura eléctrica sube y la resonancia consume incluso en espera. Oportunidad: activar modos de ahorro y programar el encendido reduce el gasto, y el ahorro puede invertirse en formación.</p>', prp: '<p><b>ODS 13 en un servicio de prevención.</b> Riesgo: más accidentes por calor y sanciones a las empresas clientes. Oportunidad: ofrecer un servicio especializado de planes frente a temperaturas extremas.</p>', todos: '<p>Elige tu ciclo para ver el ejemplo de tu sector.</p>' } },
        { t: 'act', id: 'ro', h: 'Tu análisis', ce: ['b'], modo: 'Individual · 30 min',
          campos: [
            { k: 'ro_f', t: 'filas', l: 'Riesgo y oportunidad de cada ODS que has elegido', item: 'ODS', min: 3, max: 5,
              cols: [
                { k: 'ods', l: 'ODS', ph: 'Ej.: 12' },
                { k: 'riesgo', l: 'Riesgo si no se actúa', ph: 'Ej.: sanción por mala gestión de residuos' },
                { k: 'oport', l: 'Oportunidad si se actúa', ph: 'Ej.: menos coste de retirada' }
              ] }
          ] }
      ]
    },
    /* ---------------- PASO 4 ---------------- */
    {
      id: 'acciones', t: 'Acciones en el puesto y en casa', d: 'Compromisos concretos y su seguimiento.', ce: ['c'], tiempo: 'Durante la estancia',
      bloques: [
        { t: 'act', id: 'acc', h: 'Tus compromisos', ce: ['c'], modo: 'Individual',
          campos: [
            { k: 'acc_f', t: 'filas', l: 'Acciones que puedes hacer tú', item: 'Acción', min: 4, max: 8,
              cols: [
                { k: 'accion', l: 'Acción', ph: 'Ej.: apagar los monitores de la sala al final del turno' },
                { k: 'ambito', l: 'Ámbito', t: 'sel', ops: ['Profesional', 'Personal'] },
                { k: 'reto', l: 'Reto que atiende', ph: 'Ej.: consumo de energía' },
                { k: 'como', l: 'Cómo comprobarás que la cumples', ph: 'Ej.: lista de cierre del turno' }
              ] },
            { k: 'seg', t: 'escala', l: 'Seguimiento al final de la estancia', niv: ['No lo he hecho', 'A veces', 'Casi siempre', 'Siempre'], items: ['Mi primera acción profesional', 'Mi segunda acción profesional', 'Mi primera acción personal', 'Mi segunda acción personal'] },
            { k: 'propuesta', t: 'area', l: 'Una propuesta de mejora que podrías presentar a tu tutor o tutora de empresa, con lo que costaría y lo que se ganaría.', rows: 4, min: 50 }
          ] }
      ]
    },
    /* ---------------- PASO 5 ---------------- */
    {
      id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Seis preguntas y tu autoevaluación.', ce: ['a', 'b', 'c'], tiempo: '15 min',
      bloques: [
        { t: 'act', id: 'test', h: 'Seis preguntas', ce: ['a', 'b', 'c'], modo: 'Individual · 10 min',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: 'El ODS que trata del trabajo decente es el…', ops: ['3', '8', '12', '17'], ok: 1, fb: 'Trabajo decente y crecimiento económico.' },
              { q: 'Separar bien los residuos del servicio contribuye sobre todo al ODS…', ops: ['5', '12', '16', '2'], ok: 1, fb: 'Producción y consumo responsables.' },
              { q: 'Un riesgo de ignorar un ODS es…', ops: ['Ahorrar dinero', 'Sanciones y pérdida de reputación', 'Atraer talento', 'Ninguno'], ok: 1, fb: 'Las oportunidades aparecen cuando se actúa.' },
              { q: 'Una oportunidad de actuar en igualdad de género es…', ops: ['Perder personal', 'Atraer y retener talento', 'Más multas', 'Ninguna'], ok: 1, fb: 'Mejor clima laboral.' },
              { q: 'Ir en transporte público a la empresa es una acción…', ops: ['Profesional', 'Personal con efecto en la huella de la empresa', 'Sin efecto', 'De gobernanza'], ok: 1, fb: 'Cuenta en el alcance 3 de la empresa.' },
              { q: 'Para saber si cumples tus compromisos necesitas…', ops: ['Nada', 'Un modo de comprobarlo', 'Que te lo diga otra persona', 'Esperar un año'], ok: 1, fb: 'Lo que no se mide no se mejora.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['a', 'b', 'c'], modo: 'Individual · 5 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
              { c: 'ODS relevantes (a)', d: ['Nombro alguno', 'Elijo los de mi puesto', 'Justifico cada uno con lo observado', 'Además, los relaciono entre sí'] },
              { c: 'Riesgos y oportunidades (b)', d: ['Nombro alguno', 'Distingo riesgos y oportunidades', 'Los analizo para cada ODS', 'Además, los cuantifico o pongo ejemplos reales'] },
              { c: 'Acciones (c)', d: ['Propongo alguna', 'Distingo profesionales y personales', 'Las cumplo y hago seguimiento', 'Además, presento una mejora a la empresa'] }
            ] }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.un.org/sustainabledevelopment/es/objetivos-de-desarrollo-sostenible/', x: 'Naciones Unidas: Objetivos de Desarrollo Sostenible', d: 'los 17 ODS y sus metas' },
    { u: 'https://www.pactomundial.org/', x: 'Red Española del Pacto Mundial', d: 'empresas y ODS' }
  ],
  docente: '<p>Tema interactivo de Sostenibilidad Aplicada al Sistema Productivo (UD 3) para los criterios a, b y c del RA 3. La programación sitúa la unidad en la fase de formación en empresa: el tema funciona como guía de observación y diario, y el alumnado lo entrega en PDF al terminar la estancia. Complementa la presentación de la unidad.</p>'
};
