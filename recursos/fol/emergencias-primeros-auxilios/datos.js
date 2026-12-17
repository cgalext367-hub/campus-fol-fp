/* Tema interactivo · FOL (1.º Cuidados Auxiliares de Enfermería) · UD 9 «La organización de la prevención y actuación en caso de emergencia»
   CT 1 (criterio 1.3) y CT 2 (criterios 2.1, 2.2 y 2.3). Contenidos de la programación didáctica de FOL.
   Normas comprobadas en el BOE en diciembre de 2026: Ley 31/1995, Real Decreto 39/1997 (Reglamento de los Servicios de Prevención)
   y Orden INT/1068/2026 (Directriz Básica de Planificación de Protección Civil de autoprotección, que sustituye a la Norma Básica de 2007).
   Primeros auxilios según las recomendaciones generales de soporte vital básico para población general.
   La técnica (criterio 2.3) se practica en el aula con maniquí y la observa el profesorado: este tema prepara y registra esa práctica.
   Textos, casos y actividades originales. Personas y centros ficticios.
   Lo que escribe el alumnado se guarda solo en su navegador (ver recursos/cuadernos/cuaderno.js). */
window.CDATOS = {
  id: 'fol-emergencias-primeros-auxilios',
  modulo: { k: 'fol', nombre: 'FOL', largo: 'Formación y Orientación Laboral', color: '#8C2A4E', dark: '#6B1F3B', t: '#F6E6EC', t2: '#EDD0DB' },
  ud: { n: 9, t: 'La organización de la prevención y actuación en caso de emergencia', tab: 'aprende' },
  titulo: 'Tema interactivo: cuando pasa algo, organización, emergencias y primeros auxilios',
  tipo: 'Tema interactivo',
  icono: 'heart',
  lema: 'Quién organiza la prevención en tu centro, qué hacer si suena la alarma de incendio y cómo actuar ante una o varias personas heridas: proteger, avisar, socorrer, en el orden correcto.',
  ra: { n: '1 y 2', x: 'CT 1: Detectar las situaciones de riesgo más habituales en el ámbito laboral que puedan afectar a su salud y aplicar las medidas de protección y prevención correspondientes. CT 2: Aplicar las medidas sanitarias básicas inmediatas en el lugar del accidente en situaciones simuladas.' },
  ce: [
    { l: '1.3', x: 'Identificar las medidas de protección y prevención en función de la situación de riesgo.' },
    { l: '2.1', x: 'Identificar la prioridad de intervención en el supuesto de varios lesionados o de múltiples lesionados, conforme al criterio de mayor riesgo vital intrínseco de lesiones.' },
    { l: '2.2', x: 'Identificar la secuencia de medidas que deben ser aplicadas en función de las lesiones existentes.' },
    { l: '2.3', x: 'Realizar la ejecución de las técnicas sanitarias (RCP, inmovilización, traslado...), aplicando los protocolos establecidos.' }
  ],
  entrega: {
    t: 'Tu protocolo de emergencias en PDF',
    x: 'Al terminar, abre «Mi cuaderno», descárgalo en PDF y entrégalo en Classroom. Incluye la organización preventiva de tu caso, el plan ante un incendio, el triaje, las secuencias de actuación y tu registro de la práctica de RCP, inmovilización y traslado.'
  },
  privacidad: 'No escribas nombres reales de pacientes ni de compañeros en los casos ni en el registro de la práctica.',

  pasos: [
    /* ---------------- PASO 1 ---------------- */
    {
      id: 'organizar', t: 'Quién organiza la prevención', d: 'Modalidades, auditorías y niveles de cualificación.', ce: ['1.3'], tiempo: '1 sesión',
      bloques: [
        { t: 'tabla', cab: ['Modalidad', 'Cuándo se puede usar'], filas: [
          ['La empresaria o el empresario asume la prevención', 'Empresas de hasta 10 personas (o hasta 25 con un solo centro), sin actividades especialmente peligrosas, si trabaja habitualmente en el centro y tiene la formación. La vigilancia de la salud se contrata fuera.'],
          ['Designa a trabajadoras o trabajadores', 'Personas de la plantilla con formación que dedican parte de su tiempo a la prevención.'],
          ['Servicio de prevención propio', 'Obligatorio en empresas de más de 500 personas, o de 250 a 500 con actividades especialmente peligrosas, o si lo decide la autoridad laboral. Un hospital grande suele tenerlo.'],
          ['Servicio de prevención ajeno', 'Una entidad especializada acreditada que la empresa contrata. Es lo habitual en clínicas y residencias pequeñas y medianas.'],
          ['Servicio de prevención mancomunado', 'Lo comparten empresas de un mismo centro, polígono o grupo.']
        ] },
        { t: 'claves', items: [
          { ic: 'search', b: 'Auditoría', p: 'Si la empresa no lo encarga todo a un servicio ajeno, una auditoría externa revisa su sistema de prevención: la primera en los doce meses siguientes a su puesta en marcha y luego cada cuatro años (cada dos en actividades especialmente peligrosas).' },
          { ic: 'layers', b: 'Niveles de cualificación', p: '<b>Básico</b> (un curso de 30 o 50 horas, o el título de técnico superior en prevención de riesgos profesionales): evaluaciones sencillas, orden y limpieza, primeros auxilios. <b>Intermedio</b> (300 horas): evaluaciones y planes. <b>Superior</b> (titulación universitaria con formación específica de posgrado): seguridad, higiene, ergonomía y psicosociología. La vigilancia de la salud corresponde a medicina y enfermería del trabajo.' }
        ] },
        { t: 'act', id: 'mod', h: '¿Qué modalidad corresponde?', ce: ['1.3'], modo: 'En pareja · 10 min',
          campos: [
            { k: 'test_mod', t: 'test', items: [
              { q: 'Una clínica dental con 6 personas, cuya titular trabaja en ella y tiene formación básica en prevención.', ops: ['Debe tener servicio propio', 'Puede asumir la prevención ella misma', 'No necesita prevención', 'Solo designar a una persona'], ok: 1, fb: 'Contratando fuera la vigilancia de la salud.' },
              { q: 'Un hospital privado con 900 personas en plantilla.', ops: ['Servicio de prevención propio', 'Asunción por la dirección', 'No hace falta nada', 'Solo un delegado'], ok: 0, fb: 'Más de 500 personas.' },
              { q: 'Una residencia con 80 personas que contrata toda la prevención a una entidad acreditada.', ops: ['Necesita auditoría externa', 'No necesita auditoría', 'Debe tener servicio propio', 'Es ilegal'], ok: 1, fb: 'Si todo lo hace un servicio ajeno, no se exige auditoría.' }
            ] },
            { k: 'org_caso', t: 'area', l: 'Averigua (o imagina, si no lo sabes) cómo se organiza la prevención en tu centro de prácticas: modalidad, quién es el delegado o delegada de prevención y si hay comité de seguridad y salud.', rows: 4, min: 40 }
          ] }
      ]
    },
    /* ---------------- PASO 2 ---------------- */
    {
      id: 'autoproteccion', t: 'Plan de autoprotección e incendios', d: 'Qué hacer si suena la alarma en un centro con personas que no pueden salir solas.', ce: ['1.3'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Los centros donde una emergencia puede afectar a muchas personas (hospitales, residencias grandes, centros de día…) tienen un <b>plan de autoprotección</b>: analiza sus riesgos, sus medios, quién hace qué en una emergencia y cómo se evacúa. Se mantiene vivo con formación y <b>simulacros, al menos uno al año</b>. Desde octubre de 2026 su contenido lo marca una nueva directriz básica estatal de protección civil.' },
        { t: 'tabla', cab: ['Clase de fuego', 'Qué arde', 'Cómo se apaga'], filas: [
          ['A', 'Sólidos: papel, ropa de cama, colchones, madera.', 'Agua, espuma, polvo polivalente ABC.'],
          ['B', 'Líquidos o sólidos que se licúan: alcohol, disolventes.', 'Espuma, polvo, CO2. Nunca chorro de agua.'],
          ['C', 'Gases: butano, gas natural. El oxígeno medicinal no arde, pero aviva cualquier fuego.', 'Cortar la fuente de gas; polvo.'],
          ['D', 'Metales.', 'Polvos especiales.'],
          ['F', 'Aceites de cocina.', 'Extintor específico o tapar. Nunca agua.']
        ] },
        { t: 'nota', tipo: 'warn', b: 'Fuego con equipos eléctricos.', x: 'Corta la corriente si puedes y usa extintor de CO2 (o de polvo). Nunca agua.' },
        { t: 'flujo', rutas: [
          { b: 'Si descubres un incendio en una planta', pasos: ['Da la alarma (pulsador y teléfono de emergencias interno)', 'Pon a salvo a quien esté en peligro inmediato', 'Si es pequeño y sabes, intenta apagarlo con el extintor adecuado, con la salida a tu espalda', 'Cierra puertas y ventanas para confinar el humo', 'Evacúa en horizontal al sector de incendio contiguo; luego, si se ordena, en vertical', 'Nunca uses los ascensores. Con humo, agáchate', 'Recuenta en el punto de reunión y comunica quién falta'] }
        ] },
        { t: 'act', id: 'inc', h: 'Simulacro en la residencia', ce: ['1.3'], modo: 'En grupo · 20 min',
          x: '<p>Son las 3 de la madrugada. En la habitación 214 de la Residencia Olivar Alto sale humo de un cargador de móvil. En la planta hay 22 residentes: 8 caminan solos, 9 necesitan silla de ruedas y 5 están encamados. Estáis dos TCAE.</p>',
          campos: [
            { k: 'inc_ext', t: 'radio', l: '¿Qué extintor usáis si el fuego es pequeño?', ops: ['Agua', 'CO2 o polvo, tras cortar la corriente si se puede', 'Una manta húmeda sobre el enchufe', 'Ninguno: hay que abrir la ventana'] },
            { k: 'inc_plan', t: 'area', l: 'Escribid los pasos en orden, quién hace cada uno y en qué orden evacuáis a los residentes (pensad en quién está más cerca del fuego y quién puede moverse).', rows: 7, min: 90 }
          ] }
      ]
    },
    /* ---------------- PASO 3 ---------------- */
    {
      id: 'pas', t: 'Primeros auxilios: PAS y valoración', d: 'Proteger, avisar, socorrer; cadena de supervivencia; valoración primaria y secundaria.', ce: ['2.2'], tiempo: '1 sesión',
      bloques: [
        { t: 'claves', items: [
          { ic: 'shield', b: 'Proteger', p: 'A ti, a la víctima y a los demás. Si el lugar no es seguro, no entres. Guantes si hay sangre.' },
          { ic: 'chat', b: 'Avisar', p: 'Al 112 (o al sistema interno del centro): qué ha pasado, dónde exactamente, cuántas personas y cómo están, y no cuelgues hasta que te lo digan.' },
          { ic: 'heart', b: 'Socorrer', p: 'Primero lo que amenaza la vida; no muevas a la víctima si no es imprescindible; no des de beber ni medicamentos.' }
        ] },
        { t: 'flujo', rutas: [
          { b: 'Cadena de supervivencia (parada cardiaca)', pasos: ['Reconocer la parada y llamar al 112', 'RCP precoz', 'Desfibrilación precoz con DEA', 'Soporte vital avanzado', 'Cuidados tras la reanimación'] },
          { b: 'Valoración primaria (lo que amenaza la vida)', pasos: ['¿Responde? Háblale y toca sus hombros', 'Abre la vía aérea: frente-mentón', '¿Respira con normalidad? Mira, escucha y siente, no más de 10 segundos', '¿Sangra mucho?'] },
          { b: 'Valoración secundaria (cuando no hay riesgo vital)', pasos: ['Pregunta qué ha pasado, alergias, medicación', 'Revisa de la cabeza a los pies', 'Signos: pulso, respiración, color y temperatura de la piel', 'Vigila hasta que llegue la ayuda'] }
        ] },
        { t: 'act', id: 'pas_a', h: 'Ordena la actuación', ce: ['2.2'], modo: 'Individual · 10 min',
          campos: [
            { k: 'clas_pas', t: 'clas', cats: ['Proteger', 'Avisar', 'Socorrer'], items: [
              { x: 'Ponerte guantes antes de atender a un compañero que sangra.', ok: 0, fb: 'Te proteges de un riesgo biológico.' },
              { x: 'Indicar al 112 la dirección exacta y el número de heridos.', ok: 1, fb: 'Datos clave del aviso.' },
              { x: 'Desconectar la corriente antes de tocar a quien ha recibido una descarga.', ok: 0, fb: 'Si no, la víctima serías tú.' },
              { x: 'Comprimir una herida que sangra.', ok: 2, fb: 'Medida inmediata.' },
              { x: 'Pulsar el timbre de emergencia de la habitación.', ok: 1, fb: 'Aviso al equipo.' },
              { x: 'Comprobar si respira.', ok: 2, fb: 'Valoración primaria.' }
            ] }
          ] }
      ]
    },
    /* ---------------- PASO 4 ---------------- */
    {
      id: 'triaje', t: 'Varios heridos: ¿a quién primero?', d: 'Triaje por riesgo vital.', ce: ['2.1'], tiempo: '1 sesión',
      bloques: [
        { t: 'p', x: 'Cuando hay más heridos que personas para ayudar, se <b>clasifica</b> rápidamente a cada víctima según su riesgo vital (triaje), sin pararse a tratar salvo maniobras de segundos: abrir la vía aérea o comprimir una hemorragia. Un método sencillo y muy usado es el <b>START</b>.' },
        { t: 'flujo', rutas: [
          { b: 'Método START', pasos: ['¿Camina? → VERDE (leve, puede esperar)', '¿Respira? Si no, abre la vía aérea: si sigue sin respirar → NEGRO; si respira → ROJO', 'Respira más de 30 veces por minuto → ROJO', 'Relleno capilar de más de 2 segundos o sin pulso en la muñeca → ROJO', 'No obedece órdenes sencillas → ROJO', 'Si todo lo anterior es normal → AMARILLO (grave, pero puede esperar un poco)'] }
        ] },
        { t: 'act', id: 'tri', h: 'Accidente en la entrada del hospital', ce: ['2.1'], modo: 'En pareja · 20 min',
          x: '<p>Un coche ha chocado contra la marquesina de la entrada de urgencias. Sois las primeras personas en llegar. Clasifica a cada víctima con el método START.</p>',
          campos: [
            { k: 'clas_tri', t: 'clas', cats: ['Rojo (inmediato)', 'Amarillo (urgente)', 'Verde (leve)', 'Negro'], items: [
              { x: 'Hombre que camina hacia ti con un corte en la frente.', ok: 2, fb: 'Camina: verde.' },
              { x: 'Mujer en el suelo, respira 36 veces por minuto.', ok: 0, fb: 'Más de 30: rojo.' },
              { x: 'Joven que no respira ni tras abrirle la vía aérea.', ok: 3, fb: 'Negro: no se le dedican recursos en la primera clasificación.' },
              { x: 'Señora sentada, no puede andar por un dolor en la pierna; respira 18 por minuto, buen pulso y responde bien.', ok: 1, fb: 'Todo normal salvo que no camina: amarillo.' },
              { x: 'Hombre inconsciente que empieza a respirar al abrirle la vía aérea.', ok: 0, fb: 'Rojo y colócalo en posición lateral de seguridad.' },
              { x: 'Niña que respira bien pero no obedece órdenes sencillas.', ok: 0, fb: 'Alteración de la consciencia: rojo.' }
            ] },
            { k: 'tri_orden', t: 'area', l: 'Explica en qué orden atenderíais a las víctimas en rojo si solo sois dos y qué maniobras haríais mientras llega la ayuda.', rows: 4, min: 50 }
          ] }
      ]
    },
    /* ---------------- PASO 5 ---------------- */
    {
      id: 'lesiones', t: 'Qué hacer ante cada lesión', d: 'Soporte vital básico, hemorragias, heridas, quemaduras, fracturas, atragantamiento.', ce: ['2.2'], tiempo: '2 sesiones',
      bloques: [
        { t: 'flujo', rutas: [
          { b: 'Soporte vital básico en una persona adulta', pasos: ['Lugar seguro', 'No responde y no respira con normalidad', 'Llama al 112 y pide un DEA', '30 compresiones en el centro del pecho: 5 a 6 cm de profundidad, 100 a 120 por minuto', '2 ventilaciones (si sabes y quieres hacerlas)', 'Enciende el DEA en cuanto llegue y sigue sus instrucciones', 'No pares hasta que llegue ayuda, la persona respire con normalidad o te agotes'] }
        ] },
        { t: 'tabla', cab: ['Lesión', 'Qué hacer', 'Qué no hacer'], filas: [
          ['Hemorragia externa', 'Presión directa con gasas o un paño limpio; si empapa, pon más encima sin quitar lo anterior. Torniquete solo en una extremidad si la presión no la controla y la vida corre peligro.', 'Quitar las gasas empapadas; aflojar la presión para mirar.'],
          ['Herida leve', 'Lavar con agua y jabón o suero, de dentro hacia fuera; antiséptico; cubrir.', 'Usar algodón; soplar.'],
          ['Quemadura', 'Enfriar con agua a temperatura ambiente unos 20 minutos; quitar anillos y relojes; cubrir con apósito limpio y húmedo.', 'Hielo, pomadas, pasta de dientes; reventar ampollas; quitar ropa pegada.'],
          ['Fractura o luxación', 'Inmovilizar la zona tal como está, incluyendo las articulaciones de arriba y abajo; vigilar circulación.', 'Intentar colocar el hueso; mover a la víctima sin necesidad.'],
          ['Sospecha de lesión de columna', 'No mover; sujetar la cabeza alineada con el cuerpo; llamar al 112.', 'Sentarla o levantarla.'],
          ['Atragantamiento', 'Si tose, anímala a toser. Si no puede: 5 golpes en la espalda y 5 compresiones abdominales, alternando. Si pierde la consciencia: RCP.', 'Darle agua; meter los dedos a ciegas.'],
          ['Persona inconsciente que respira', 'Posición lateral de seguridad y vigilar la respiración.', 'Dejarla boca arriba sola.']
        ] },
        { t: 'act', id: 'secuencias', h: 'Elige la secuencia correcta', ce: ['2.2'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test_les', t: 'test', items: [
              { q: 'Un residente se desploma en el comedor; no responde y no respira con normalidad.', ops: ['Darle agua', 'Llamar al 112, pedir el DEA y empezar compresiones', 'Ponerlo en posición lateral de seguridad', 'Esperar a la enfermera'], ok: 1, fb: 'Cada minuto sin RCP reduce la supervivencia.' },
              { q: 'Una compañera se quema la mano con agua hirviendo en la cocina.', ops: ['Hielo directo', 'Agua a temperatura ambiente unos 20 minutos', 'Pomada y vendaje apretado', 'Reventar las ampollas'], ok: 1, fb: 'Enfriar sin dañar más la piel.' },
              { q: 'Un residente se atraganta, no puede toser ni hablar.', ops: ['Darle agua', '5 golpes en la espalda y 5 compresiones abdominales, alternando', 'Tumbarlo', 'Esperar'], ok: 1, fb: 'Obstrucción grave de la vía aérea.' },
              { q: 'Corte profundo en el antebrazo que sangra mucho.', ops: ['Torniquete de entrada', 'Presión directa firme y avisar', 'Lavar con agua a presión', 'Levantar las gasas para mirar'], ok: 1, fb: 'El torniquete, solo si la presión no basta.' },
              { q: 'Un hombre ha caído de una escalera y le duele mucho el cuello.', ops: ['Sentarlo', 'No moverlo, sujetar la cabeza alineada y llamar al 112', 'Llevarlo en brazos a urgencias', 'Darle un analgésico'], ok: 1, fb: 'Sospecha de lesión de columna.' }
            ] },
            { k: 'caso_sec', t: 'area', l: 'Caso: en la lavandería, una compañera recibe una descarga al tocar una lavadora con el cable pelado y queda en el suelo, inconsciente. Escribe la secuencia completa de actuación, de la protección al traspaso a los servicios de emergencia.', rows: 6, min: 80 }
          ] }
      ]
    },
    /* ---------------- PASO 6 ---------------- */
    {
      id: 'practica', t: 'Práctica con maniquí: RCP, inmovilización y traslado', d: 'Lista de comprobación para la sesión práctica.', ce: ['2.3'], tiempo: '2 sesiones prácticas',
      bloques: [
        { t: 'nota', tipo: 'info', b: 'Esto se aprende haciendo.', x: 'Las técnicas se ensayan en el aula con maniquí, férulas, mantas y camilla, por parejas o tríos, y las observa el profesorado. Aquí tienes los pasos para ensayar y un registro para anotar cómo te ha ido.' },
        { t: 'act', id: 'rcp', h: 'RCP y DEA en maniquí', ce: ['2.3'], modo: 'En pareja · práctica',
          campos: [
            { k: 'cr_rcp', t: 'crono', id: 'rcp', min: 2, l: 'Dos minutos de compresiones (unos cinco ciclos de 30:2) y relevo con tu pareja.' },
            { k: 'esc_rcp', t: 'escala', l: 'Marca cómo lo has hecho', niv: ['Aún no', 'Con ayuda', 'Bien'], items: [
              'Compruebo que el lugar es seguro.',
              'Compruebo si responde y abro la vía aérea con la maniobra frente-mentón.',
              'Valoro la respiración en no más de 10 segundos.',
              'Pido ayuda: 112 y DEA.',
              'Coloco las manos en el centro del pecho, brazos rectos.',
              'Comprimo 5–6 cm, a 100–120 por minuto, dejando que el pecho vuelva.',
              'Alterno 30 compresiones y 2 ventilaciones con interrupciones cortas.',
              'Coloco los parches del DEA como indica y me aparto en el análisis y la descarga.'
            ] }
          ] },
        { t: 'act', id: 'inmov', h: 'Inmovilización y posición lateral de seguridad', ce: ['2.3'], modo: 'En pareja · práctica',
          campos: [
            { k: 'esc_inm', t: 'escala', l: 'Marca cómo lo has hecho', niv: ['Aún no', 'Con ayuda', 'Bien'], items: [
              'Coloco a una persona inconsciente que respira en posición lateral de seguridad.',
              'Inmovilizo un antebrazo con férula o cartón y cabestrillo, incluyendo muñeca y codo.',
              'Inmovilizo una pierna, incluyendo las articulaciones de arriba y abajo.',
              'Compruebo color, temperatura y sensibilidad de los dedos tras inmovilizar.',
              'Sujeto la cabeza alineada ante una posible lesión de columna.'
            ] }
          ] },
        { t: 'act', id: 'trasl', h: 'Traslado', ce: ['2.3'], modo: 'En trío · práctica',
          campos: [
            { k: 'esc_tr', t: 'escala', l: 'Marca cómo lo has hecho', niv: ['Aún no', 'Con ayuda', 'Bien'], items: [
              'Solo traslado si hay peligro en el lugar o lo indican los servicios de emergencia.',
              'Hago un arrastre de emergencia (por las axilas o con manta) protegiendo la cabeza.',
              'Hago una silla de dos o de cuatro manos con mi equipo.',
              'Colocamos a la víctima en camilla en bloque, coordinados por quien sujeta la cabeza.',
              'Cuido mi espalda: piernas flexionadas, carga cerca, sin girar el tronco.'
            ] },
            { k: 'refl_pr', t: 'area', l: '¿Qué te ha costado más en la práctica y qué vas a repasar?', rows: 3, min: 30 }
          ] }
      ]
    },
    /* ---------------- PASO 7 ---------------- */
    {
      id: 'comprueba', t: 'Comprueba lo aprendido', d: 'Diez preguntas y tu autoevaluación.', ce: ['1.3', '2.1', '2.2', '2.3'], tiempo: '20 min',
      bloques: [
        { t: 'act', id: 'test', h: 'Diez preguntas', ce: ['1.3', '2.1', '2.2', '2.3'], modo: 'Individual · 15 min',
          campos: [
            { k: 'test', t: 'test', items: [
              { q: 'Una empresa de 600 personas debe tener…', ops: ['Asunción por la dirección', 'Servicio de prevención propio', 'Solo una persona designada', 'Nada'], ok: 1, fb: 'Más de 500 personas.' },
              { q: 'El nivel intermedio de prevención exige…', ops: ['30 horas', '50 horas', '300 horas', 'Un máster'], ok: 2, fb: 'El básico, 30 o 50 horas.' },
              { q: 'Los simulacros del plan de autoprotección se hacen…', ops: ['Nunca', 'Al menos una vez al año', 'Cada diez años', 'Solo si hay inspección'], ok: 1, fb: 'Y se evalúan.' },
              { q: 'Un fuego en la freidora de la cocina es de clase…', ops: ['A', 'B', 'D', 'F'], ok: 3, fb: 'Aceites de cocina. Nunca agua.' },
              { q: 'En un hospital, la primera evacuación suele ser…', ops: ['Por el ascensor', 'Horizontal, al sector de incendio contiguo', 'Por la ventana', 'Al sótano'], ok: 1, fb: 'Muchos pacientes no pueden bajar escaleras.' },
              { q: 'PAS significa…', ops: ['Parar, Atender, Salir', 'Proteger, Avisar, Socorrer', 'Pulso, Aire, Sangre', 'Prevenir, Actuar, Seguir'], ok: 1, fb: 'En ese orden.' },
              { q: 'En el triaje START, una víctima que camina es…', ops: ['Roja', 'Amarilla', 'Verde', 'Negra'], ok: 2, fb: 'Puede esperar.' },
              { q: 'Una víctima que respira 35 veces por minuto es…', ops: ['Verde', 'Amarilla', 'Roja', 'Negra'], ok: 2, fb: 'Más de 30: inmediata.' },
              { q: 'Las compresiones torácicas en una persona adulta…', ops: ['2 cm a 60 por minuto', '5–6 cm a 100–120 por minuto', '10 cm a 150 por minuto', 'Solo si hay DEA'], ok: 1, fb: '30 compresiones y 2 ventilaciones.' },
              { q: 'Una quemadura se enfría…', ops: ['Con hielo', 'Con agua a temperatura ambiente unos 20 minutos', 'Con aceite', 'No se enfría'], ok: 1, fb: 'Y se cubre con un apósito limpio.' }
            ] }
          ] },
        { t: 'act', id: 'auto', h: 'Autoevaluación', ce: ['1.3', '2.1', '2.2', '2.3'], modo: 'Individual · 5 min',
          campos: [
            { k: 'rub', t: 'rub', l: 'Rúbrica del tema', niv: ['Inicial', 'En desarrollo', 'Logrado', 'Excelente'], crit: [
              { c: 'Organización y emergencias (1.3)', d: ['Conozco alguna modalidad', 'Elijo la modalidad de un caso', 'Sé actuar ante un incendio', 'Además, organizo una evacuación con residentes dependientes'] },
              { c: 'Prioridad con varios heridos (2.1)', d: ['Sé que hay que priorizar', 'Conozco los colores', 'Clasifico con START', 'Además, justifico el orden de atención'] },
              { c: 'Secuencia según la lesión (2.2)', d: ['Conozco PAS', 'Sé la secuencia de algunas lesiones', 'Elijo la secuencia correcta en cada caso', 'Además, resuelvo casos combinados'] },
              { c: 'Técnicas (2.3)', d: ['Conozco los pasos', 'Los hago con ayuda', 'Los hago bien en maniquí', 'Además, coordino al equipo'] }
            ] }
          ] }
      ]
    }
  ],

  fuentes: [
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1997-1853', x: 'Real Decreto 39/1997, Reglamento de los Servicios de Prevención (BOE)', d: 'modalidades, auditorías y niveles de cualificación' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-21144', x: 'Orden INT/1068/2026, Directriz Básica de Planificación de Protección Civil de autoprotección (BOE)', d: 'plan de autoprotección y simulacros' },
    { u: 'https://www.boe.es/buscar/act.php?id=BOE-A-1995-24292', x: 'Ley 31/1995, de Prevención de Riesgos Laborales (BOE)', d: 'emergencias y primeros auxilios en la empresa' },
    { u: 'https://www.insst.es/', x: 'Instituto Nacional de Seguridad y Salud en el Trabajo (INSST)', d: 'guías sobre emergencias y primeros auxilios' }
  ],
  docente: '<p>Tema interactivo de FOL (1.º Cuidados Auxiliares de Enfermería) para los criterios 1.3, 2.1, 2.2 y 2.3 en la UD 9. Sigue los contenidos de la programación: organización de la prevención, auditorías y niveles de cualificación, plan de autoprotección y fuego, PAS y cadena de supervivencia, valoración y triaje, soporte vital básico y lesiones, inmovilización y traslado.</p><p><b>Criterio 2.3:</b> la ejecución de las técnicas exige práctica presencial con maniquí y la observación del profesorado. El paso 6 ofrece la lista de comprobación y un cronómetro para ensayar, y el alumnado registra su autoevaluación; la calificación del criterio depende de la observación en el aula.</p><p>Las cifras de soporte vital siguen las recomendaciones generales para población general vigentes en diciembre de 2026; conviene revisarlas cuando se publiquen nuevas guías. La Norma Básica de Autoprotección de 2007 dejó de aplicarse con la directriz de octubre de 2026.</p>'
};
