/* Módulo 9 · La entrevista de trabajo */
BAE.mod({
  n: 9, bloque: 3, escena: 'm9', min: 75, ce: ['a', 'c'], piezas: [7],
  titulo: 'La entrevista de trabajo', corto: 'Entrevista', lema: 'Tu momento para demostrar quién eres.',
  desc: 'Preparación, comunicación, preguntas habituales y difíciles, entrevistas virtuales y seguimiento. Con simulador.', act: 'Simulador de entrevista',
  arranque: {
    quien: 'nadia', gesto: 'duda', capT: 'antes, durante y después',
    html: '<p>Nadia tiene mañana su primera entrevista en una clínica. Esta noche se ha preguntado tres cosas: qué se va a poner, qué le van a preguntar y qué hace si se queda en blanco.</p><p>Su amiga le ha dicho: «Tú sé tú misma». Su tío: «Diles que eres perfeccionista, que eso queda bien». Ninguno de los dos consejos la ha tranquilizado.</p>',
    q: '¿Qué le aconsejarías a Nadia para esta noche?',
    capsula: [
      { pic: 'esc:m9', t: 'Una entrevista es una conversación con un objetivo: que la empresa compruebe si encajas y que tú compruebes si te interesa.' },
      { pic: 'info:entrevista', t: 'Se gana antes, durante y después: preparación, comunicación y seguimiento.' },
      { pic: 'av:rrhh', t: 'Detrás de cada pregunta hay algo que la empresa quiere saber. Si lo descubres, sabrás qué contar.' },
      { pic: 'av:nadia', t: 'Y la mejor forma de responder es con ejemplos reales: situación, lo que hiciste y el resultado.' },
      { pic: 'esc:m9', t: 'En este módulo prepararás tu entrevista (pieza 7) y practicarás en un simulador con entrevistadores distintos.' }]
  },
  objetivos: [
    'Preparar una entrevista: investigar la empresa, el puesto y la logística.',
    'Cuidar la comunicación verbal y no verbal, en persona y por videollamada.',
    'Responder a las preguntas habituales con ejemplos estructurados, también sin experiencia.',
    'Reconocer y gestionar preguntas difíciles y preguntas improcedentes.',
    'Hacer preguntas a la empresa y un seguimiento adecuado después de la entrevista.'],
  aprende: [
    { t: 'Antes: prepara la entrevista', fig: 'info:entrevista', cap: 'Antes, durante y después.',
      html: '<p>La mayor parte de una buena entrevista se hace antes de entrar. Prepara tres cosas:</p><ul><li><b>La empresa:</b> a qué se dedica, sus servicios o productos, sus clientes, su tamaño, sus valores, alguna noticia reciente. Su web, sus redes y conocidos que trabajen allí son buenas fuentes.</li><li><b>El puesto:</b> relee la oferta y tu análisis del módulo 4. Para cada requisito, piensa en una prueba tuya.</li><li><b>Tú:</b> tu presentación de un minuto, tres o cuatro ejemplos de situaciones reales y las preguntas que quieres hacer.</li></ul><p>Y la <b>logística</b>: dirección y cómo llegar (calcula el tiempo con margen), nombre de quien te entrevista, qué llevar (copia del CV, documentos que te hayan pedido, algo para tomar notas) y un teléfono para avisar si surge un imprevisto.</p>' },
    { t: 'Puntualidad y presentación profesional',
      html: '<p>Llega <b>unos minutos antes</b>, no demasiado: lo ideal es entrar entre cinco y diez minutos antes de la hora. Si te vas a retrasar por algo inevitable, avisa en cuanto lo sepas.</p><p>La <b>presentación</b> depende del sector: no se viste igual para una entrevista en un taller que en una asesoría. La regla: ve un poco más arreglado de lo que irías el primer día de trabajo, limpio, cómodo y sin nada que distraiga. Si dudas, pregunta a alguien del sector o mira cómo visten en la empresa.</p><p>La entrevista empieza en la puerta: saluda con educación a todas las personas, también en recepción. Apaga o silencia el móvil antes de entrar.</p>' },
    { t: 'Comunicación verbal y no verbal',
      html: '<p><b>Verbal:</b> habla con claridad, a un ritmo tranquilo, con frases completas y vocabulario profesional. Escucha la pregunta entera antes de responder; si no la entiendes, pide que te la repitan. Responde a lo que te preguntan, ni más ni menos: entre uno y dos minutos por respuesta suele ser adecuado.</p><p><b>No verbal:</b> saludo cordial, <b>mirada</b> a quien te habla (en un tribunal, a todas las personas), postura erguida y relajada, manos visibles y quietas, sonrisa natural. Evita cruzar los brazos, mirar el móvil o el reloj, o jugar con un bolígrafo.</p><p>Los nervios son normales y quien entrevista lo sabe. Respirar despacio antes de entrar y tomarte un segundo para pensar una respuesta son señales de calma, no de inseguridad.</p>' },
    { t: 'Detrás de cada pregunta hay algo que buscan',
      html: '<p>Las preguntas habituales buscan siempre lo mismo: si <b>puedes</b> hacer el trabajo, si <b>quieres</b> hacerlo y si <b>encajas</b> en el equipo.</p><ul><li>«Háblame de ti»: tu presentación profesional, no tu vida. Usa tu perfil del módulo 1.</li><li>«¿Por qué quieres trabajar aquí?»: si has investigado la empresa y si tu interés es real.</li><li>«¿Cuál es tu principal fortaleza?»: si te conoces y puedes demostrarlo.</li><li>«¿Y un aspecto que mejorar?»: tu autocrítica y si tienes un plan.</li><li>«Cuéntame una situación en la que…»: cómo actuaste de verdad (son las preguntas por competencias).</li><li>«¿Qué harías si…?»: tu criterio ante un caso hipotético.</li></ul><p>Antes de responder, pregúntate: ¿qué quieren saber con esto?</p>' },
    { t: 'Hablar de tus competencias: el método SAR',
      html: '<p>Cuando te pidan un ejemplo, estructura la respuesta en tres partes:</p><ul><li><b>Situación:</b> dónde y cuándo, con el contexto justo. «En mis prácticas en una residencia, una tarde faltó una compañera…»</li><li><b>Acción:</b> lo que hiciste <b>tú</b>, en primera persona. «Reorganicé con la enfermera las tareas de la planta y me encargué de…»</li><li><b>Resultado:</b> qué pasó y qué aprendiste. «Terminamos a tiempo y la supervisora nos pidió que lo dejáramos por escrito como protocolo.»</li></ul><p>Prepara tres o cuatro ejemplos que sirvan para varias preguntas: trabajo en equipo, un problema resuelto, un error del que aprendiste, una situación con un cliente o paciente difícil. Con esos ejemplos cubres la mayoría de las preguntas por competencias.</p>' },
    { t: 'Responder cuando no tienes experiencia',
      html: '<p>Si te preguntan por experiencia que no tienes, no te disculpes ni lo ocultes: <b>reconócelo y tiende un puente</b>.</p><ol><li>Reconoce con naturalidad: «Todavía no he trabajado con contrato en este sector».</li><li>Aporta lo que sí tienes: «pero en mi formación en empresa hice…», «en el proyecto del ciclo…», «en mi voluntariado…».</li><li>Conecta con el puesto: «…y eso es justo lo que piden para este puesto».</li><li>Muestra cómo aprenderías: «Aprendo rápido; por ejemplo, en dos semanas de prácticas ya llevaba yo solo…».</li></ol><p>Las empresas que contratan a personas que empiezan saben que no tienes años de experiencia. Lo que quieren ver es <b>actitud, base técnica y capacidad de aprender</b>.</p>' },
    { t: 'Tus preguntas a la empresa',
      html: '<p>Casi todas las entrevistas terminan con «¿Tienes alguna pregunta?». Decir «no» es una oportunidad perdida. Prepara dos o tres preguntas que demuestren interés por el trabajo:</p><ul><li>«¿Cómo es un día normal en este puesto?»</li><li>«¿Cómo es el equipo con el que trabajaría?»</li><li>«¿Qué formación inicial ofrecen?»</li><li>«¿Qué esperan que haya conseguido la persona que entre en sus primeros meses?»</li><li>«¿Cuáles son los siguientes pasos del proceso?»</li></ul><p>Puedes preguntar por las condiciones (horario, tipo de contrato, salario) si no han salido, con naturalidad y preferiblemente hacia el final o cuando el proceso avanza. Lo que no conviene es que sean tus únicas preguntas.</p>' },
    { t: 'Preguntas improcedentes',
      html: '<p>Hay preguntas que <b>no deberían hacerse</b> porque se refieren a circunstancias por las que la ley prohíbe discriminar: estado de salud, embarazo o planes de tener hijos, religión, orientación sexual, origen, ideología o afiliación sindical, entre otras. La ley establece expresamente que quien contrata no puede preguntar por las condiciones de salud de la persona aspirante.</p><p>Si te hacen una, puedes:</p><ul><li><b>Redirigir con educación</b> hacia lo profesional: «Prefiero centrarme en lo que puedo aportar al puesto. Tengo total disponibilidad para el horario que plantean».</li><li><b>Preguntar</b> qué relación tiene con el puesto.</li><li>No responder, y valorar si quieres trabajar en una empresa que pregunta eso.</li></ul><p>No tienes obligación de dar esa información. Si sufres discriminación en un proceso, puedes informarte y denunciarla ante la Inspección de Trabajo.</p>',
      rig: { tipo: 'norma', x: 'Ley 15/2022 (motivos de discriminación y prohibición de preguntar por la salud), LO 3/2007 (el trato desfavorable por embarazo o maternidad es discriminación directa por razón de sexo) y RGPD (categorías especiales de datos).', f: [{ t: 'Ley 15/2022 (BOE)', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-11589' }, { t: 'LO 3/2007 (BOE)', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-6115' }, { t: 'RGPD (BOE)', u: 'https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807' }] } },
    { t: 'Entrevistas presenciales y virtuales',
      html: '<p>Las entrevistas pueden ser <b>individuales</b>, con <b>varias personas</b> (panel o tribunal), <b>telefónicas</b> o por <b>videollamada</b>. Algunas son <b>en diferido</b>: grabas tus respuestas a preguntas que aparecen en pantalla.</p><p>En una videollamada:</p><ul><li>Prueba antes la plataforma, la cámara, el micrófono y la conexión. Ten el móvil cargado como plan B.</li><li>Busca un lugar tranquilo, con luz de frente y fondo neutro. Avisa a quien viva contigo.</li><li>Mira a la cámara cuando hables, no a tu imagen.</li><li>Conéctate unos minutos antes, con un nombre de usuario profesional.</li><li>Si se corta, vuelve a conectarte con calma y, si no puedes, escribe o llama enseguida.</li></ul><p>En un <b>tribunal</b>, saluda a todos, mira a quien pregunta y también al resto, y trata de usted salvo que te indiquen lo contrario.</p>' },
    { t: 'Después: errores frecuentes y seguimiento',
      html: '<p>Errores que pesan mucho: llegar tarde sin avisar, no saber nada de la empresa, hablar mal de anteriores empresas o compañeros, mentir, responder con monosílabos o con discursos interminables, mirar el móvil, no preguntar nada.</p><p><b>Después de la entrevista:</b></p><ul><li>Anota lo que te preguntaron, cómo respondiste y qué mejorarías.</li><li>Envía, si encaja con el estilo de la empresa, un mensaje breve de <b>agradecimiento</b> el mismo día o al siguiente, recordando tu interés.</li><li>Si te dieron un plazo y pasa sin noticias, haz un <b>seguimiento</b> educado preguntando por el estado del proceso.</li><li>Registra todo en tu tablero de candidaturas (módulo 10).</li></ul><p>Cada entrevista, también las que no salen, es un entrenamiento para la siguiente.</p>' }],
  esquema: {
    t: 'Antes, durante y después', info: 'entrevista',
    pie: 'Una entrevista se prepara, se conversa y se cierra. En cada momento hay cosas que dependen solo de ti.',
    lectura: ['Antes: investigar la empresa y el puesto, preparar ejemplos y preguntas, resolver la logística.', 'Durante: puntualidad, presentación, comunicación verbal y no verbal, respuestas con el método SAR, tus preguntas.', 'Después: anotar, agradecer, hacer seguimiento y registrar la candidatura.']
  },
  ejemplos: [
    { quien: 'lucia', t: 'Lucía responde sin experiencia', html: '<p>Le preguntaron: «¿Has trabajado ya en una residencia?».</p>', ab: ['«No, nunca. Lo siento.»', '«Con contrato todavía no, pero hice mi formación en empresa en una residencia durante 400 horas: apoyé en la higiene, la alimentación y la movilización de residentes con grúa. Me gustó tanto que es lo que busco ahora.»'] },
    { quien: 'ivan', t: 'Iván usa el método SAR', html: '<p>Le pidieron un ejemplo de un problema que hubiera resuelto.</p>', ab: ['«Pues soy muy resolutivo, siempre soluciono los problemas.»', '«En mis prácticas en la asesoría, un cliente tenía facturas duplicadas (situación). Revisé con mi tutora las de los tres últimos meses y creé una hoja de control (acción). Encontramos seis duplicados y la hoja se sigue usando en la asesoría (resultado).»'] },
    { quien: 'malak', t: 'Malak ante una pregunta improcedente', html: '<p>En una entrevista le preguntaron: «¿Llevas el pañuelo por motivos religiosos?».</p>', ab: ['Se quedó en silencio, incómoda, y respondió con monosílabos el resto de la entrevista.', '«Prefiero centrarme en lo profesional. Si les parece, les cuento el proyecto de accesibilidad que hice, que tiene mucho que ver con lo que buscan.»'] }],
  practica: {
    intro: 'Tres situaciones antes del simulador.',
    items: [
      { tipo: 'relaciona', q: 'Relaciona cada pregunta con lo que busca quien entrevista.',
        pares: [
          ['Háblame de ti.', 'Tu presentación profesional en un minuto', 'No tu biografía: quién eres profesionalmente.'],
          ['¿Por qué quieres trabajar aquí?', 'Si has investigado la empresa y tu interés es real', 'Responde con un dato concreto.'],
          ['Cuéntame una vez que trabajaste en equipo.', 'Cómo actuaste de verdad en una situación', 'Pregunta por competencias: usa el método SAR.'],
          ['¿Qué harías si un cliente se enfada contigo?', 'Tu criterio ante un caso hipotético', 'Pregunta situacional.'],
          ['¿Tienes alguna pregunta?', 'Tu interés y tu preparación', 'Ten dos o tres preparadas.']] },
      { tipo: 'detecta', q: 'Marca lo que resta en esta respuesta a «¿Cuál es tu mayor defecto?».', marco: 'Respuesta de un candidato',
        frases: [
          { t: 'Soy demasiado perfeccionista.', mal: true, fb: 'Es un «falso defecto» muy repetido: suena preparado y poco sincero.' },
          { t: 'Me costaba organizarme cuando tenía varias tareas a la vez.', fb: 'Defecto real y relacionado con el trabajo.' },
          { t: 'En mis prácticas empecé a usar una lista de prioridades cada mañana.', fb: 'Muestra un plan de mejora concreto.' },
          { t: 'Y bueno, mi anterior jefe tampoco ayudaba mucho, era un desastre.', mal: true, fb: 'Hablar mal de otras personas resta siempre.' },
          { t: 'Ahora termino las tareas a tiempo y lo reviso al final del día.', fb: 'Resultado de la mejora.' }] },
      { tipo: 'elige', q: 'En una entrevista por videollamada se congela la imagen a mitad de tu respuesta. ¿Qué haces?',
        opciones: [
          { t: 'Esperas unos segundos; si no se resuelve, sales y vuelves a entrar, y si no puedes, avisas por teléfono o correo enseguida.', ok: true, fb: 'Calma y solución: es lo que se valora ante un imprevisto.' },
          { t: 'Sigues hablando como si nada.', fb: 'Quizá no te están oyendo: comprueba la conexión.' },
          { t: 'Cierras y esperas a que te vuelvan a llamar.', fb: 'Toma tú la iniciativa de reconectar o avisar.' },
          { t: 'Te disculpas muchas veces y pierdes el hilo.', fb: 'No es culpa tuya: una disculpa breve y continúa.' }] }]
  },
  actividad: {
    intro: 'Primero prepara tu entrevista (pieza 7). Después practica en el simulador: cada sesión tiene preguntas distintas según el entrevistador y el puesto. El simulador no usa inteligencia artificial: revisa la estructura de tus respuestas y te muestra qué buscaba cada pregunta.',
    partes: [{ tipo: 'preparacion', t: 'Prepara tu entrevista' }, { tipo: 'entrevista', t: 'Simulador' }]
  },
  sintesis: {
    ideas: [
      { ic: 'search', t: '<b>Antes</b>: investiga la empresa y el puesto, prepara ejemplos y resuelve la logística.' },
      { ic: 'clock', t: 'Puntualidad, presentación adecuada al sector y educación con todas las personas.' },
      { ic: 'eye', t: 'Comunicación: escuchar la pregunta, responder con claridad, <b>mirada, postura y calma</b>.' },
      { ic: 'list', t: 'Ejemplos con el método <b>SAR</b>: situación, acción (tú) y resultado.' },
      { ic: 'shield', t: 'Preguntas <b>improcedentes</b>: no tienes que responder; redirige a lo profesional.' },
      { ic: 'mail', t: '<b>Después</b>: anota, agradece, haz seguimiento y regístralo.' }],
    auto: ['Tengo preparada mi presentación de un minuto.', 'Tengo tres ejemplos con situación, acción y resultado.', 'Sé responder a una pregunta improcedente sin perder la calma.', 'He hecho al menos dos sesiones en el simulador.']
  },
  comprueba: [
    { tipo: 'elige', q: 'Te preguntan: «¿Por qué quieres trabajar en nuestro taller?». ¿Qué respuesta es mejor?', repasa: 'Aprende · tarjeta 4',
      opciones: [
        { t: '«Porque trabajan con vehículos híbridos, que es lo que más disfruté en mis prácticas, y me gusta cómo explican cada reparación a sus clientes.»', ok: true, fb: 'Interés concreto y conectado con su perfil.' },
        { t: '«Porque necesito trabajar y me pilla cerca de casa.»', fb: 'Puede ser verdad, pero habla solo de su necesidad.' },
        { t: '«Porque es una empresa líder del sector.»', fb: 'Elogio genérico que valdría para cualquiera.' },
        { t: '«Porque me han dicho que pagan bien.»', fb: 'Transmite que solo le interesa el salario.' }] },
    { tipo: 'ordena', q: 'Ordena esta respuesta según el método SAR.', repasa: 'Aprende · tarjeta 5',
      pasos: ['En mis prácticas en cocina, un sábado se averió la cámara de frío a mediodía.', 'Avisé al jefe de cocina y trasladé el género a la cámara de reserva por orden de caducidad.', 'No se perdió ningún producto y el jefe me encargó revisar las temperaturas el resto de las prácticas.'],
      cierre: 'Situación, acción y resultado: una respuesta breve, concreta y creíble.' },
    { tipo: 'clasifica', q: '¿Pregunta legítima o improcedente?', cats: ['Legítima', 'Improcedente'], repasa: 'Aprende · tarjeta 8',
      items: [
        { t: '¿Tienes disponibilidad para trabajar a turnos?', c: 0, fb: 'Está relacionada con el puesto.' },
        { t: '¿Piensas tener hijos pronto?', c: 1, fb: 'Afecta a la vida familiar y puede encubrir discriminación por razón de sexo.' },
        { t: '¿Tienes alguna enfermedad?', c: 1, fb: 'La ley prohíbe preguntar por las condiciones de salud del aspirante.' },
        { t: '¿Tienes el carné de conducir que pide la oferta?', c: 0, fb: 'Es un requisito del puesto.' },
        { t: '¿De qué religión eres?', c: 1, fb: 'No tiene relación con el puesto y es un motivo protegido.' },
        { t: '¿Cómo resolverías un conflicto con un compañero?', c: 0, fb: 'Pregunta por competencias.' }] },
    { tipo: 'escribe', q: 'Responde a «¿Tienes experiencia en este puesto?» sin experiencia laboral, tendiendo un puente.', repasa: 'Aprende · tarjeta 6',
      checks: [{ re: 'todavia|aun no|no he trabajado|con contrato', si: 'Lo reconoces con naturalidad.', no: 'Reconoce con naturalidad que aún no tienes experiencia laboral.' }, { re: 'practicas|formacion en empresa|proyecto|voluntari', si: 'Aportas lo que sí tienes.', no: 'Tiende un puente con tus prácticas, proyectos o voluntariado.' }],
      modelo: '«Con contrato todavía no, pero hice 370 horas de formación en empresa en una asesoría, donde registraba facturas y conciliaba cuentas cada semana. Es muy parecido a lo que piden aquí, y aprendo rápido.»' }]
});
