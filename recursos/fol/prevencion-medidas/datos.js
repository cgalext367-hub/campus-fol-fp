/* Tema interactivo · FOL (1.º Cuidados Auxiliares de Enfermería) · UD 8 «Prevención de riesgos laborales»
   CT 1, criterios 1.1, 1.2 y 1.3. Contenidos de la programación didáctica de FOL.
   Incluye una matriz de evaluación de riesgos (probabilidad × consecuencias, método general de evaluación divulgado por el INSST)
   que ordena los riesgos por prioridad y sale en el PDF.
   Normas comprobadas en el BOE en diciembre de 2026: Ley 31/1995, Real Decreto 485/1997 (señalización) y Real Decreto 773/1997 (EPI).
   Textos, casos y actividades originales. Personas y centros ficticios.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
(function () {
  var PROB = ['Baja', 'Media', 'Alta'], CONS = ['Ligeramente dañino', 'Dañino', 'Extremadamente dañino'];
  var NIV = [['Trivial', 'Tolerable', 'Moderado'], ['Tolerable', 'Moderado', 'Importante'], ['Moderado', 'Importante', 'Intolerable']];
  var ORD = { Trivial: 0, Tolerable: 1, Moderado: 2, Importante: 3, Intolerable: 4 };
  var ACC = {
    Trivial: 'No hace falta una acción específica.',
    Tolerable: 'No hacen falta medidas nuevas, pero sí comprobar que las existentes funcionan y valorar mejoras sin coste importante.',
    Moderado: 'Hay que reducirlo en un plazo fijado, con las medidas y su presupuesto planificados.',
    Importante: 'No se debe empezar el trabajo hasta reducirlo. Si ya se está haciendo, hay que actuar con urgencia.',
    Intolerable: 'No se debe empezar ni seguir el trabajo hasta reducirlo. Si no es posible, hay que prohibir ese trabajo.'
  };
  var COL = { Trivial: 'ok', Tolerable: 'ok', Moderado: 'info', Importante: 'warn', Intolerable: 'warn' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var vistas = {
    matriz: function (R) {
      var filas = (R.ev || []).map(function (r) {
        var p = PROB.indexOf(r && r.prob), c = CONS.indexOf(r && r.cons);
        if (!r || !String(r.riesgo || '').trim() || p < 0 || c < 0) return null;
        var n = NIV[p][c]; return { r: r.riesgo, p: r.prob, c: r.cons, n: n, o: ORD[n], m: r.medida || '' };
      }).filter(Boolean).sort(function (a, b) { return b.o - a.o; });
      if (!filas.length) return '<div class="note t"><b>Matriz de riesgos.</b> <span>Escribe cada riesgo y elige su probabilidad y sus consecuencias: verás su nivel y la prioridad de actuación.</span></div>';
      var h = '<div class="tw"><table class="escala"><thead><tr><th>Prioridad</th><th>Riesgo</th><th>Probabilidad</th><th>Consecuencias</th><th>Nivel</th><th>Medida propuesta</th></tr></thead><tbody>' +
        filas.map(function (f, i) { return '<tr><td>' + (i + 1) + '</td><td>' + esc(f.r) + '</td><td>' + f.p + '</td><td>' + f.c + '</td><td><b>' + f.n + '</b></td><td>' + esc(f.m) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      var vistos = {};
      filas.forEach(function (f) { if (!vistos[f.n]) { vistos[f.n] = 1; h += '<div class="note ' + COL[f.n] + '"><b>' + f.n + '.</b> <span>' + ACC[f.n] + '</span></div>'; } });
      return h;
    }
  };

  window.CDATOS = {
    id: 'fol-prevencion-medidas',
    modulo: { k: 'fol', nombre: 'FOL', largo: 'Formación y Orientación Laboral', color: '#8C2A4E', dark: '#6B1F3B', t: '#F6E6EC', t2: '#EDD0DB' },
    ud: { n: 8, t: 'Prevención de riesgos laborales', tab: 'aprende' },
    titulo: 'Tema interactivo: evalúa y protege, medidas de prevención en sanidad',
    tipo: 'Tema interactivo',
    icono: 'shield',
    lema: 'Evalúa los riesgos de un puesto de TCAE, decide qué atacar primero y elige la medida adecuada: eliminar, proteger a todo el equipo, señalizar o, como último recurso, el equipo de protección individual.',
    ra: { n: 1, x: 'CT 1: Detectar las situaciones de riesgo más habituales en el ámbito laboral que puedan afectar a su salud y aplicar las medidas de protección y prevención correspondientes.' },
    ce: [
      { l: '1.1', x: 'Identificar, en situaciones de trabajo tipo, los factores de riesgo existentes.' },
      { l: '1.2', x: 'Describir los daños a la salud en función de los factores de riesgo que los generan.' },
      { l: '1.3', x: 'Identificar las medidas de protección y prevención en función de la situación de riesgo.' }
    ],
    entrega: {
      t: 'Tu evaluación de riesgos en PDF',
      x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Incluye la matriz de riesgos de un puesto de TCAE con sus medidas, la selección de EPI y las señales.'
    },
    privacidad: 'Si evalúas tu centro de prácticas, no escribas nombres de personas.',

    pasos: [
      /* ---------------- PASO 1 ---------------- */
      {
        id: 'principios', t: 'Principios y técnicas de prevención', d: 'El orden en que se actúa frente a un riesgo.', ce: ['1.3'], tiempo: '1 sesión',
        bloques: [
          { t: 'flujo', rutas: [ { b: 'Los principios de la acción preventiva', pasos: ['Evitar los riesgos', 'Evaluar los que no se pueden evitar', 'Combatirlos en su origen', 'Adaptar el trabajo a la persona', 'Tener en cuenta la evolución de la técnica', 'Sustituir lo peligroso por lo que entrañe poco o ningún peligro', 'Planificar la prevención', 'Anteponer la protección colectiva a la individual', 'Dar las debidas instrucciones'] } ] },
          { t: 'tabla', cab: ['Técnica', 'Se ocupa de…', 'Ejemplo'], filas: [
            ['Seguridad en el trabajo', 'Evitar accidentes.', 'Orden y limpieza, mantenimiento de camas y grúas.'],
            ['Higiene industrial', 'Evitar enfermedades por agentes físicos, químicos y biológicos.', 'Medir la exposición a desinfectantes, ventilar, contenedores de residuos.'],
            ['Ergonomía', 'Adaptar el trabajo a la persona.', 'Camas regulables en altura, grúas, formación en movilización.'],
            ['Psicosociología aplicada', 'Organización del trabajo y relaciones.', 'Cuadrantes con descansos, protocolo frente a agresiones, apoyo emocional.'],
            ['Vigilancia de la salud', 'Detectar a tiempo los daños.', 'Reconocimientos médicos, vacunación frente a la hepatitis B.']
          ] },
          { t: 'act', id: 'orden', h: '¿Qué principio aplica?', ce: ['1.3'], modo: 'Individual · 10 min',
            campos: [
              { k: 'clas_pr', t: 'clas', cats: ['Evitar o sustituir', 'Protección colectiva', 'Protección individual', 'Formación e información'], items: [
                { x: 'Cambiar los guantes de látex por guantes de nitrilo sin polvo.', ok: 0, fb: 'Se sustituye un producto que causa alergias.' },
                { x: 'Instalar grúas de techo en las habitaciones.', ok: 1, fb: 'Protege a todo el equipo.' },
                { x: 'Usar mascarilla FFP2 en la habitación de un paciente con tuberculosis.', ok: 2, fb: 'Protege a quien la lleva.' },
                { x: 'Curso práctico de movilización de pacientes.', ok: 3, fb: 'Complementa las demás medidas.' },
                { x: 'Usar agujas con dispositivo de seguridad.', ok: 0, fb: 'Combate el riesgo en su origen.' },
                { x: 'Ventilación forzada en el almacén de productos de limpieza.', ok: 1, fb: 'Protección colectiva.' }
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 2 ---------------- */
      {
        id: 'evaluar', t: 'Evalúa los riesgos de un puesto', d: 'Probabilidad, consecuencias, nivel y prioridad.', ce: ['1.1', '1.2', '1.3'], tiempo: '2 sesiones',
        bloques: [
          { t: 'p', x: 'Evaluar un riesgo es estimar su <b>probabilidad</b> (que ocurra el daño) y sus <b>consecuencias</b> (lo grave que sería). Con las dos se obtiene el <b>nivel de riesgo</b>, que dice qué hay que hacer y con qué urgencia. Es el método general que divulga el Instituto Nacional de Seguridad y Salud en el Trabajo.' },
          { t: 'tabla', cab: ['Probabilidad / consecuencias', 'Ligeramente dañino', 'Dañino', 'Extremadamente dañino'], filas: [
            ['Baja', 'Trivial', 'Tolerable', 'Moderado'],
            ['Media', 'Tolerable', 'Moderado', 'Importante'],
            ['Alta', 'Moderado', 'Importante', 'Intolerable']
          ] },
          { t: 'nota', tipo: 'info', b: 'Pistas para estimar.', x: '<b>Probabilidad alta:</b> el daño ocurrirá siempre o casi siempre. <b>Media:</b> ocurrirá en algunas ocasiones. <b>Baja:</b> raras veces. <b>Ligeramente dañino:</b> cortes y molestias leves. <b>Dañino:</b> esguinces, quemaduras, lumbalgias, dermatitis, lesiones que causan baja. <b>Extremadamente dañino:</b> lesiones graves, enfermedades crónicas o mortales (por ejemplo, una infección por VIH o hepatitis C).' },
          { t: 'act', id: 'ev_d', h: 'Tu matriz de riesgos', ce: ['1.1', '1.2', '1.3'], modo: 'En pareja · 40 min',
            x: '<p>Elige un puesto: <b>TCAE de planta de hospitalización</b>, <b>TCAE de residencia</b> o <b>auxiliar de ayuda a domicilio</b>. Evalúa al menos seis riesgos de tipos distintos y propone una medida para cada uno.</p>',
            campos: [
              { k: 'puesto', t: 'sel', l: 'Puesto evaluado', ops: ['TCAE de planta de hospitalización', 'TCAE de residencia', 'Auxiliar de ayuda a domicilio', 'TCAE de mi centro de prácticas'] },
              { k: 'ev', t: 'filas', l: 'Riesgos evaluados', item: 'Riesgo', min: 6, max: 10,
                cols: [
                  { k: 'riesgo', l: 'Riesgo (factor → daño)', ph: 'Ej.: movilizar sin grúa → lumbalgia' },
                  { k: 'prob', l: 'Probabilidad', t: 'sel', ops: PROB },
                  { k: 'cons', l: 'Consecuencias', t: 'sel', ops: CONS },
                  { k: 'medida', l: 'Medida preventiva o de protección', ph: 'Ej.: grúa y trabajo en pareja' }
                ] }
            ] },
          { t: 'vista', v: 'matriz', doc: true },
          { t: 'act', id: 'ev_c', h: 'Tu conclusión', ce: ['1.3'], modo: 'En pareja · 10 min',
            campos: [
              { k: 'concl', t: 'area', l: '¿Qué riesgo tiene más prioridad y por qué? ¿Tu medida combate el riesgo en su origen o solo protege a la persona? ¿Cómo podrías mejorarla?', rows: 4, min: 50 }
            ] }
        ]
      },
      /* ---------------- PASO 3 ---------------- */
      {
        id: 'medidas', t: 'Medidas para cada riesgo del sector', d: 'Protección colectiva y medidas organizativas en sanidad.', ce: ['1.3'], tiempo: '1 sesión',
        bloques: [
          { t: 'tabla', cab: ['Riesgo', 'Medidas preventivas y de protección colectiva'], filas: [
            ['Biológico', 'Vacunación (hepatitis B, gripe), precauciones estándar (higiene de manos, no reencapuchar agujas, contenedores rígidos para cortantes), dispositivos de bioseguridad, aislamientos, protocolo tras un pinchazo o una salpicadura.'],
            ['Ergonómico', 'Grúas, sábanas deslizantes y tablas de transferencia, camas regulables, trabajo en pareja con pacientes dependientes, formación práctica, rotación de tareas.'],
            ['Psicosocial', 'Plantilla suficiente, cuadrantes con descansos y rotación razonable, protocolo frente a agresiones (aviso, acompañamiento, registro), formación en manejo de conductas difíciles, apoyo psicológico.'],
            ['Químico', 'Sustituir por productos menos peligrosos, leer la etiqueta y la ficha de datos de seguridad, no mezclar productos, ventilar, dosificadores.'],
            ['Seguridad', 'Orden y limpieza, señalizar el suelo mojado, recoger cables, mantenimiento de equipos eléctricos, calzado cerrado y antideslizante.'],
            ['Radiaciones ionizantes', 'Distancia, tiempo mínimo de exposición y blindaje; salir de la habitación durante una radiografía portátil o usar delantal plomado si hay que sujetar al paciente; señalización de zonas.']
          ] },
          { t: 'act', id: 'med', h: 'Elige la mejor medida', ce: ['1.3'], modo: 'En pareja · 15 min',
            campos: [
              { k: 'test_med', t: 'test', items: [
                { q: 'Tras retirar una vía, una TCAE se pincha con la aguja. ¿Qué hace primero?', ops: ['Nada, es un pinchazo', 'Dejar sangrar, lavar con agua y jabón y comunicarlo de inmediato para seguir el protocolo', 'Chupar la herida', 'Poner lejía'], ok: 1, fb: 'El protocolo tras exposición tiene que empezar cuanto antes.' },
                { q: 'Un residente de 90 kg debe pasar de la cama a la silla.', ops: ['Levantarlo a pulso', 'Usar la grúa o la tabla de transferencia y, si hace falta, pedir ayuda', 'Pedir a la familia que lo haga', 'Dejarlo en la cama'], ok: 1, fb: 'Ayudas mecánicas antes que fuerza.' },
                { q: 'Un familiar amenaza a una TCAE en el pasillo.', ops: ['Responder con firmeza', 'Mantener la distancia, pedir ayuda, avisar a seguridad o a la persona responsable y registrar el incidente', 'Ignorarlo', 'Llamarle la atención delante de otros'], ok: 1, fb: 'Siguiendo el protocolo de agresiones.' }
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 4 ---------------- */
      {
        id: 'epi', t: 'Equipos de protección individual', d: 'Cuándo se usan y cuáles en el ámbito sanitario.', ce: ['1.3'], tiempo: '1 sesión',
        bloques: [
          { t: 'p', x: 'Un <b>equipo de protección individual (EPI)</b> lo lleva la persona trabajadora para protegerse de uno o varios riesgos. Se usa <b>cuando los riesgos no se pueden evitar o limitar lo suficiente</b> con medidas colectivas u organizativas. La empresa los da gratis, forma en su uso y los repone; tú debes usarlos bien, cuidarlos e informar si se estropean.' },
          { t: 'tabla', cab: ['EPI', 'Protege frente a', 'Cuándo lo usa una TCAE'], filas: [
            ['Guantes de protección (nitrilo, vinilo)', 'Contacto con sangre, fluidos y productos químicos.', 'Higiene de pacientes, manipular residuos o productos de limpieza.'],
            ['Mascarilla autofiltrante FFP2 o FFP3', 'Agentes biológicos que se transmiten por el aire.', 'Aislamiento respiratorio (tuberculosis, sarampión, otros virus respiratorios).'],
            ['Gafas o pantalla facial', 'Salpicaduras de fluidos o productos.', 'Vaciar cuñas, limpiar material, procedimientos con riesgo de salpicadura.'],
            ['Bata impermeable', 'Salpicaduras y contacto con fluidos.', 'Aislamientos de contacto, aseos con riesgo de mancharse.'],
            ['Delantal y protector de tiroides plomados', 'Radiaciones ionizantes.', 'Sujetar a un paciente durante una radiografía, si no puede hacerlo otra persona o un dispositivo.'],
            ['Calzado de seguridad', 'Resbalones y golpes.', 'Cocina, lavandería, almacén.']
          ] },
          { t: 'nota', tipo: 'warn', b: 'Mascarilla quirúrgica y FFP2 no son lo mismo.', x: 'La mascarilla quirúrgica es un producto sanitario: evita que quien la lleva contagie a otras personas. La FFP2 o FFP3 es un EPI: protege a quien la lleva, siempre que ajuste bien a la cara.' },
          { t: 'act', id: 'epi_a', h: 'Elige el EPI', ce: ['1.3'], modo: 'Individual · 10 min',
            campos: [
              { k: 'chk_epi', t: 'chk', l: 'Vas a hacer el aseo de un paciente con aislamiento de contacto y diarrea. ¿Qué te pones?', ops: ['Guantes', 'Bata', 'Mascarilla FFP3', 'Delantal plomado', 'Gafas si hay riesgo de salpicadura', 'Calzado de seguridad'] },
              { k: 'epi_orden', t: 'area', l: 'Explica en qué orden te pones y te quitas el equipo y por qué es importante (piensa en no contaminarte al quitártelo).', rows: 4, min: 40 }
            ] }
        ]
      },
      /* ---------------- PASO 5 ---------------- */
      {
        id: 'senal', t: 'La señalización de seguridad', d: 'Colores, formas y qué significan.', ce: ['1.3'], tiempo: '30 min',
        bloques: [
          { t: 'tabla', cab: ['Tipo de señal', 'Forma y color', 'Ejemplo en un centro sanitario'], filas: [
            ['Prohibición', 'Redonda, pictograma negro sobre blanco, borde y banda rojos.', 'Prohibido fumar; prohibido el paso a personas no autorizadas.'],
            ['Advertencia', 'Triangular, pictograma negro sobre amarillo, borde negro.', 'Riesgo biológico; radiaciones ionizantes; suelo resbaladizo.'],
            ['Obligación', 'Redonda, pictograma blanco sobre azul.', 'Uso obligatorio de guantes; protección respiratoria obligatoria.'],
            ['Salvamento o socorro', 'Rectangular o cuadrada, pictograma blanco sobre verde.', 'Salida de emergencia, botiquín, desfibrilador, ducha lavaojos.'],
            ['Equipos de lucha contra incendios', 'Rectangular o cuadrada, pictograma blanco sobre rojo.', 'Extintor, boca de incendio, pulsador de alarma.']
          ] },
          { t: 'act', id: 'sen', h: 'Clasifica las señales', ce: ['1.3'], modo: 'Individual · 10 min',
            campos: [
              { k: 'clas_s', t: 'clas', cats: ['Prohibición', 'Advertencia', 'Obligación', 'Salvamento', 'Contra incendios'], items: [
                { x: 'Triángulo amarillo con el símbolo de riesgo biológico en la puerta del almacén de residuos.', ok: 1, fb: 'Advierte de un peligro.' },
                { x: 'Círculo azul con unas manos con guantes.', ok: 2, fb: 'Obliga a usar guantes.' },
                { x: 'Cuadrado verde con un corazón y un rayo.', ok: 3, fb: 'Desfibrilador.' },
                { x: 'Círculo con borde rojo y un cigarrillo tachado.', ok: 0, fb: 'Prohibido fumar.' },
                { x: 'Cuadrado rojo con un extintor.', ok: 4, fb: 'Equipo de lucha contra incendios.' }
              ] }
            ] }
        ]
      },
      /* ---------------- PASO 6 ---------------- */
      {
        id: 'participar', t: 'Tu voz en la prevención', d: 'Delegados de prevención y comité de seguridad y salud.', ce: ['1.3'], tiempo: '30 min',
        bloques: [
          { t: 'tabla', cab: ['Órgano', 'Cómo se elige', 'Qué hace'], filas: [
            ['Delegados y delegadas de prevención', 'Los elige la representación del personal entre sus miembros: hasta 30 personas en plantilla, es el delegado de personal; de 31 a 49, uno; de 50 a 100, dos; de 101 a 500, tres… hasta ocho.', 'Colaboran con la empresa, son consultados, vigilan el cumplimiento, acompañan a técnicos e Inspección en sus visitas y pueden proponer la paralización de trabajos con riesgo grave e inminente.'],
            ['Comité de seguridad y salud', 'Obligatorio desde 50 personas: los delegados de prevención y el mismo número de representantes de la empresa.', 'Se reúne al menos cada tres meses; participa en los planes y programas de prevención y analiza los daños para proponer mejoras.']
          ] },
          { t: 'act', id: 'part', h: 'Participa', ce: ['1.3'], modo: 'Individual · 10 min',
            campos: [
              { k: 'propuesta', t: 'area', l: 'Eres delegada o delegado de prevención en una residencia. Redacta una propuesta breve al comité de seguridad y salud para reducir el riesgo que más prioridad tenía en tu matriz.', rows: 5, min: 60 }
            ] }
        ]
      },
      /* ---------------- PASO 7 ---------------- */
      {
        id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas y tu autoevaluación.', ce: ['1.1', '1.2', '1.3'], tiempo: '20 min',
        bloques: [
          { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['1.1', '1.2', '1.3'], modo: 'Individual · 15 min',
            campos: [
              { k: 'test', t: 'test', items: [
                { q: 'El primer principio de la acción preventiva es…', ops: ['Usar EPI', 'Evitar los riesgos', 'Señalizar', 'Formar'], ok: 1, fb: 'Y evaluar los que no se pueden evitar.' },
                { q: 'La protección colectiva…', ops: ['Va después de la individual', 'Se antepone a la individual', 'Es lo mismo', 'Es voluntaria'], ok: 1, fb: 'Protege a todo el equipo.' },
                { q: 'Probabilidad media y consecuencias extremadamente dañinas dan un riesgo…', ops: ['Tolerable', 'Moderado', 'Importante', 'Trivial'], ok: 2, fb: 'No se empieza el trabajo hasta reducirlo.' },
                { q: 'Ante un riesgo intolerable…', ops: ['Se sigue trabajando con cuidado', 'No se empieza ni se sigue hasta reducirlo', 'Basta con señalizarlo', 'Se pone un EPI y se sigue'], ok: 1, fb: 'Si no se puede reducir, se prohíbe el trabajo.' },
                { q: 'Reencapuchar agujas…', ops: ['Es una buena práctica', 'Debe evitarse: aumenta los pinchazos', 'Es obligatorio', 'Solo con guantes'], ok: 1, fb: 'Contenedor rígido junto al punto de uso.' },
                { q: 'Una grúa de movilización es…', ops: ['Un EPI', 'Una medida de protección colectiva o ayuda técnica', 'Una señal', 'Un riesgo'], ok: 1, fb: 'Reduce la carga para todo el equipo.' },
                { q: 'La mascarilla que protege a quien la lleva frente a la tuberculosis es…', ops: ['La quirúrgica', 'La FFP2 o FFP3', 'La de tela', 'Ninguna'], ok: 1, fb: 'Es un EPI.' },
                { q: 'Una señal redonda azul indica…', ops: ['Prohibición', 'Advertencia', 'Obligación', 'Salvamento'], ok: 2, fb: 'Pictograma blanco sobre azul.' },
                { q: 'La señal del desfibrilador es…', ops: ['Roja', 'Amarilla', 'Azul', 'Verde'], ok: 3, fb: 'Salvamento o socorro.' },
                { q: 'El comité de seguridad y salud es obligatorio a partir de…', ops: ['6 personas', '30 personas', '50 personas', '250 personas'], ok: 2, fb: 'Con reuniones trimestrales.' }
              ] }
            ] },
          { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['1.1', '1.2', '1.3'], modo: 'Individual · 5 min',
            campos: [
              { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
                { c: 'Identificar riesgos (1.1)', d: ['Nombro alguno', 'Los clasifico', 'Los identifico en un puesto', 'Además, evalúo su nivel'] },
                { c: 'Relacionar con daños (1.2)', d: ['Nombro daños', 'Los relaciono con su factor', 'Estimo su gravedad', 'Además, justifico la prioridad'] },
                { c: 'Medidas de prevención y protección (1.3)', d: ['Conozco alguna', 'Distingo colectivas e individuales', 'Propongo la adecuada a cada riesgo', 'Además, sigo el orden de los principios y elijo EPI y señales'] }
              ] }
            ] }
        ]
      }
    ],

    vistas: vistas,
    fuentes: [
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1995-24292', x: 'Ley 31/1995, de Prevención de Riesgos Laborales (BOE)', d: 'principios de la acción preventiva, EPI, delegados de prevención y comité' },
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1997-8668', x: 'Real Decreto 485/1997, sobre señalización de seguridad y salud en el trabajo (BOE)', d: 'señales' },
      { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1997-12735', x: 'Real Decreto 773/1997, sobre equipos de protección individual (BOE)', d: 'EPI' },
      { u: 'https://www.insst.es/', x: 'Instituto Nacional de Seguridad y Salud en el Trabajo (INSST)', d: 'evaluación de riesgos, guías y notas técnicas sobre el sector sanitario' }
    ],
    docente: '<p>Tema interactivo de FOL (1.º Cuidados Auxiliares de Enfermería) para los criterios 1.1, 1.2 y 1.3 en la UD 8. Sigue los contenidos de la programación: factores de riesgo, principios y técnicas de prevención, protección colectiva, EPI del ámbito sanitario, señalización y representación en prevención.</p><p>La matriz usa el método general de evaluación de riesgos que divulga el INSST (probabilidad por consecuencias). Es una herramienta didáctica: la evaluación real de un centro la hace su servicio de prevención.</p>'
  };
})();
