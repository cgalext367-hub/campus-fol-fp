/* Seguridad Vial · Contenidos nuevos «Creado por Claude» para cada unidad.
   Hechos a partir de la programación del módulo (RA y CE de cada unidad).
   Las unidades 3 y 4 no llevan minijuego: ya cuentan con el juego «Centro de Control». */
CAMPUS.claude.rrsv = {
  1: {
    icono: 'bulb',
    lema: 'Detrás de cada volante hay una mente que percibe, decide y actúa.',
    situacion: 'Dos repartidores hacen la misma ruta con la misma furgoneta. Uno nunca tiene incidentes; el otro, uno al mes. ¿Qué los hace diferentes?',
    gancho: 'Analizarás la conducción como tarea, los procesos psicológicos que intervienen y los modelos que explican el comportamiento de quien conduce.',
    ideas: [
      { t: 'Sistema persona-vehículo-vía', x: 'La seguridad depende de los tres elementos y de cómo interactúan. El factor humano está presente en la mayoría de los siniestros.' },
      { t: 'Procesos psicológicos', x: 'Percepción, atención, memoria, toma de decisiones, motivación y emociones influyen en cada maniobra.' },
      { t: 'Percepción del riesgo', x: 'Lo que la persona cree que arriesga no siempre coincide con el riesgo real: el exceso de confianza es peligroso.' },
      { t: 'Modelos explicativos', x: 'Modelos como el jerárquico (estratégico, táctico, operativo), el de homeostasis del riesgo o el de riesgo cero explican cómo decidimos al volante.' }
    ],
    caso: {
      titulo: 'Dos conductores, una ruta',
      historia: 'Pedro planifica la ruta, sale con tiempo y respeta la distancia de seguridad. Iván sale tarde, conduce con prisa y adelanta en cuanto puede porque «controla». Los dos usan el mismo vehículo y la misma carretera.',
      preguntas: ['¿Qué procesos psicológicos intervienen en sus decisiones?', '¿Cómo percibe Iván el riesgo?', 'Explica su comportamiento con el modelo jerárquico: nivel estratégico, táctico y operativo.'],
      pistas: ['Percepción, atención, toma de decisiones, motivación (la prisa).', 'Lo subestima por exceso de confianza.', 'Estratégico: planificar la ruta y la hora; táctico: adelantar o no; operativo: manejar el vehículo.']
    },
    autoeval: [
      { ce: 'CE a', p: 'El proceso que permite seleccionar los estímulos importantes de la vía es…', o: ['La atención', 'La memoria a largo plazo', 'El olfato'], ok: 0, si: 'Correcto.', no: 'Es la atención.' },
      { ce: 'CE a', p: 'Tomar una decisión al volante depende de…', o: ['Percibir la situación, valorar el riesgo y elegir una respuesta', 'Solo de la potencia del vehículo', 'La suerte'], ok: 0, si: 'Bien.', no: 'Depende de percibir, valorar el riesgo y elegir una respuesta.' },
      { ce: 'CE b', p: 'En el modelo jerárquico, planificar la ruta y la hora de salida corresponde al nivel…', o: ['Estratégico', 'Táctico', 'Operativo'], ok: 0, si: 'Correcto.', no: 'Es el nivel estratégico.' },
      { ce: 'CE b', p: 'El modelo de homeostasis del riesgo sostiene que…', o: ['Cada conductor ajusta su comportamiento para mantener el nivel de riesgo que acepta', 'El riesgo no existe', 'Solo importa el vehículo'], ok: 0, si: 'Bien.', no: 'Sostiene que cada conductor ajusta su conducta para mantener un nivel de riesgo aceptado.' },
      { ce: 'CE c', p: 'Una similitud entre los modelos explicativos es que…', o: ['Todos dan importancia a cómo la persona percibe y valora el riesgo', 'Ninguno habla del conductor', 'Todos dicen lo mismo'], ok: 0, si: 'Correcto.', no: 'Todos dan un papel central a la percepción y valoración del riesgo.' }
    ],
    juego: {
      titulo: 'Mente al volante', rol: 'Conductor/a profesional', indicador: 'Conducción consciente',
      intro: 'Empiezas tu jornada de reparto. Cada decisión depende de cómo percibes el riesgo.',
      pasos: [
        { quien: 'Planificación', texto: 'Tienes muchas entregas hoy.', opciones: [
          { t: 'Planifico la ruta y los descansos antes de salir', v: 2, fb: 'Decisión estratégica que reduce la presión.' },
          { t: 'Salgo y ya veré', v: 0, fb: 'La improvisación aumenta la prisa y el riesgo.' },
          { t: 'Miro solo la primera entrega', v: 1, fb: 'Mejor planificar toda la jornada.' }] },
        { quien: 'Vía', texto: 'Un camión lento delante en una carretera con curvas.', opciones: [
          { t: 'Espero a tener visibilidad suficiente para adelantar', v: 2, fb: 'Decisión táctica segura.' },
          { t: 'Adelanto: controlo', v: 0, fb: 'El exceso de confianza no cambia la física.' },
          { t: 'Me pego al camión para presionar', v: 0, fb: 'Sin distancia de seguridad no hay margen de reacción.' }] },
        { quien: 'Emoción', texto: 'Otro conductor te pita de forma agresiva.', opciones: [
          { t: 'Respiro y sigo conduciendo con calma', v: 2, fb: 'Controlar las emociones protege tus decisiones.' },
          { t: 'Le persigo', v: 0, fb: 'La ira deteriora la percepción del riesgo.' },
          { t: 'Le hago un gesto', v: 1, fb: 'Mejor no entrar en el conflicto.' }] },
        { quien: 'Rutina', texto: 'Llevas años haciendo la misma ruta.', opciones: [
          { t: 'Mantengo la atención como el primer día', v: 2, fb: 'La rutina reduce la percepción del riesgo.' },
          { t: 'Voy en piloto automático', v: 0, fb: 'La falta de atención provoca muchos siniestros.' },
          { t: 'Voy más rápido porque la conozco', v: 1, fb: 'Conocer la ruta no elimina los imprevistos.' }] }
      ],
      finales: { alto: 'Conducción consciente: percibes y gestionas bien el riesgo.', medio: 'Vas bien; vigila el exceso de confianza.', bajo: 'Repasa los procesos psicológicos y la percepción del riesgo.' }
    }
  },
  2: {
    icono: 'warn',
    lema: 'Lo que crees que arriesgas no siempre es lo que arriesgas de verdad.',
    situacion: '«Solo una cerveza», «un momento para mirar el móvil», «diez minutos más y descanso»… ¿Cuánto riesgo real hay detrás de esas frases?',
    gancho: 'Valorarás el riesgo real del alcohol, las drogas, los fármacos, el sueño y la fatiga, las distracciones y la velocidad, comparándolo con tu percepción en una escala tipo Likert.',
    ideas: [
      { t: 'Alcohol, drogas y fármacos', x: 'Alteran la percepción, la atención, el tiempo de reacción y la valoración del riesgo. Algunos fármacos advierten de que no se debe conducir.' },
      { t: 'Sueño y fatiga', x: 'Producen microsueños y reacciones más lentas. Solo el descanso los elimina: el café o abrir la ventanilla no bastan.' },
      { t: 'Distracciones', x: 'Mirar el móvil unos segundos equivale a recorrer muchos metros «a ciegas».' },
      { t: 'Velocidad y escala Likert', x: 'A más velocidad, más distancia de detención y lesiones más graves. Con una escala Likert comparamos la percepción subjetiva y el riesgo objetivo.' }
    ],
    caso: {
      titulo: 'La última entrega',
      historia: 'Son las once de la noche. Carla, conductora de una empresa de paquetería, lleva muchas horas trabajando, se tomó un antigripal al mediodía, va con prisa y recibe mensajes de la empresa en el móvil mientras conduce.',
      preguntas: ['¿Qué factores de riesgo concurren?', 'Valora del 1 (nada) al 5 (muchísimo) el riesgo que percibiría Carla y el riesgo real de cada factor.', '¿Qué medidas debería tomar la empresa?'],
      pistas: ['Fatiga, fármaco, velocidad por prisa, distracción por el móvil.', 'Es probable que perciba menos riesgo del real, sobre todo por la suma de factores.', 'Organizar horarios y descansos, no enviar mensajes durante la conducción, formar sobre fármacos.']
    },
    autoeval: [
      { ce: 'CE d', p: 'El alcohol al volante…', o: ['Mejora los reflejos', 'Aumenta el tiempo de reacción y la sensación de falsa seguridad', 'No afecta si se come algo'], ok: 1, si: 'Correcto.', no: 'Aumenta el tiempo de reacción y da una falsa sensación de seguridad.' },
      { ce: 'CE f', p: 'Si un fármaco puede afectar a la conducción…', o: ['Lo indica su prospecto o envase', 'Nunca afecta', 'Solo si se toma con zumo'], ok: 0, si: 'Bien: consulta el prospecto y al personal sanitario.', no: 'El prospecto y el envase lo advierten.' },
      { ce: 'CE g', p: 'Ante la somnolencia al volante, lo eficaz es…', o: ['Parar y descansar', 'Subir la música', 'Abrir la ventanilla'], ok: 0, si: 'Correcto.', no: 'Solo parar y descansar es eficaz.' },
      { ce: 'CE h', p: 'Mirar el móvil mientras conduces…', o: ['Es seguro si es un segundo', 'Supone recorrer metros sin mirar la vía', 'Mejora la atención'], ok: 1, si: 'Bien.', no: 'Durante ese tiempo recorres metros sin mirar la vía.' },
      { ce: 'CE i', p: 'Una escala tipo Likert sirve para…', o: ['Valorar el grado de acuerdo o la intensidad con varias opciones ordenadas', 'Medir la velocidad', 'Calcular multas'], ok: 0, si: 'Correcto.', no: 'Mide el grado de acuerdo o de intensidad con opciones ordenadas.' }
    ],
    juego: {
      titulo: 'Riesgo real', rol: 'Conductor/a de reparto', indicador: 'Riesgo bajo control',
      intro: 'Una jornada larga de reparto. Evita los factores que convierten un trayecto en un siniestro.',
      pasos: [
        { quien: 'Comida', texto: 'Tus compañeros toman una cerveza en la comida.', opciones: [
          { t: 'Tomo una bebida sin alcohol', v: 2, fb: 'Alcohol y conducción no son compatibles.' },
          { t: 'Una sola no hace nada', v: 0, fb: 'Incluso poca cantidad afecta a la conducción.' },
          { t: 'Me la tomo y espero un rato', v: 1, fb: 'Mejor no beber si vas a conducir.' }] },
        { quien: 'Fármaco', texto: 'Tienes catarro y vas a tomar un antigripal.', opciones: [
          { t: 'Leo el prospecto y consulto si puedo conducir', v: 2, fb: 'Algunos fármacos producen somnolencia.' },
          { t: 'Me lo tomo sin leer', v: 0, fb: 'Podría afectar a tu atención.' },
          { t: 'Tomo el doble para curarme antes', v: 0, fb: 'Nunca superes la dosis indicada.' }] },
        { quien: 'Móvil', texto: 'Suena un mensaje de la empresa.', opciones: [
          { t: 'Lo miro cuando esté parado en un lugar seguro', v: 2, fb: 'La distracción por el móvil es muy peligrosa.' },
          { t: 'Lo leo en un semáforo', v: 1, fb: 'Aun así te distraes.' },
          { t: 'Respondo mientras conduzco', v: 0, fb: 'Conduces a ciegas varios segundos.' }] },
        { quien: 'Cansancio', texto: 'Notas que se te cierran los ojos.', opciones: [
          { t: 'Paro en un área segura y descanso', v: 2, fb: 'Solo el descanso elimina la fatiga.' },
          { t: 'Pongo música alta', v: 0, fb: 'No evita los microsueños.' },
          { t: 'Acelero para llegar antes', v: 0, fb: 'Más velocidad y más fatiga: combinación muy peligrosa.' }] }
      ],
      finales: { alto: 'Jornada sin riesgos innecesarios. Tu percepción coincide con el riesgo real.', medio: 'Has evitado algunos riesgos; revisa los demás.', bajo: 'Repasa los factores de riesgo y su efecto real en la conducción.' }
    }
  },
  3: {
    icono: 'truck',
    lema: 'Un vehículo de empresa es un equipo de trabajo: hay que mantenerlo y evaluarlo.',
    situacion: 'La furgoneta de reparto tiene los neumáticos gastados y nadie sabe cuándo le toca la ITV. ¿De quién es la responsabilidad?',
    gancho: 'Estudiarás el vehículo como equipo de trabajo: normativa, formación, documentación, mantenimiento, ITV y evaluación de riesgos de la flota.',
    ideas: [
      { t: 'Equipo de trabajo', x: 'La normativa de prevención considera el vehículo un equipo de trabajo: la empresa debe garantizar que es seguro y adecuado.' },
      { t: 'Formación', x: 'Cada vehículo exige su permiso. Los conductores profesionales necesitan además la formación CAP.' },
      { t: 'Documentación', x: 'Del vehículo (permiso de circulación, ficha técnica, ITV, seguro) y de la persona conductora (permiso, CAP cuando proceda).' },
      { t: 'Mantenimiento y evaluación', x: 'Un mantenimiento planificado y la ITV en su frecuencia evitan fallos. La evaluación de riesgos de la flota planifica las medidas.' }
    ],
    caso: {
      titulo: 'La flota olvidada',
      historia: 'Una empresa de mantenimiento tiene cinco furgonetas. Una tiene la ITV caducada, otra los neumáticos desgastados y un trabajador recién contratado conduce un vehículo para el que no está seguro de tener el permiso adecuado.',
      preguntas: ['¿Qué normativa considera el vehículo un equipo de trabajo?', '¿Qué documentación debe revisar la empresa?', 'Propón tres medidas de la evaluación de riesgos de la flota.'],
      pistas: ['La de prevención de riesgos laborales y la de equipos de trabajo.', 'ITV, seguro, permiso de circulación y permisos de conducción.', 'Plan de mantenimiento, control de fechas de ITV, comprobación de permisos y formación.']
    },
    autoeval: [
      { ce: 'CE a', p: 'Un vehículo de empresa usado para trabajar es, a efectos preventivos…', o: ['Un equipo de trabajo', 'Un objeto personal', 'Nada especial'], ok: 0, si: 'Correcto.', no: 'Es un equipo de trabajo.' },
      { ce: 'CE b', p: 'La formación CAP la necesitan…', o: ['Conductores profesionales de determinados vehículos', 'Todas las personas con coche', 'Solo los ciclistas'], ok: 0, si: 'Bien.', no: 'La necesitan los conductores profesionales de determinados vehículos.' },
      { ce: 'CE c', p: '¿Cuál es un documento del vehículo?', o: ['La tarjeta de inspección técnica (ficha técnica)', 'La nómina', 'El currículum'], ok: 0, si: 'Correcto.', no: 'La ficha técnica es un documento del vehículo.' },
      { ce: 'CE d', p: 'Unos neumáticos desgastados…', o: ['Aumentan la distancia de frenado', 'Mejoran el agarre', 'No influyen'], ok: 0, si: 'Bien.', no: 'Aumentan la distancia de frenado y el riesgo de aquaplaning.' },
      { ce: 'CE e', p: 'La frecuencia de la ITV depende de…', o: ['La antigüedad y el tipo de vehículo', 'El color', 'La marca'], ok: 0, si: 'Correcto.', no: 'Depende de la antigüedad y del tipo de vehículo.' }
    ]
  },
  4: {
    icono: 'gauge',
    lema: 'El tacógrafo cuenta la verdad de cada jornada al volante.',
    situacion: 'Un camionero dice que conduce «lo que haga falta». El tacógrafo dice otra cosa. ¿Qué registra y qué consecuencias tiene?',
    gancho: 'Conocerás el tacógrafo analógico y digital, los tiempos de conducción y descanso, las tarjetas y la descarga de datos, y las infracciones.',
    ideas: [
      { t: 'Analógico y digital', x: 'El analógico registra en discos de papel; el digital guarda los datos en su memoria y en tarjetas.' },
      { t: 'Tiempos de conducción y descanso', x: 'La normativa europea limita la conducción continuada, diaria, semanal y bisemanal y fija pausas y descansos.' },
      { t: 'Tarjetas y descarga', x: 'Tarjetas de conductor, empresa, control y taller. La empresa debe descargar y conservar los datos periódicamente.' },
      { t: 'Infracciones', x: 'Superar los tiempos, no usar la tarjeta, manipular el aparato… Son hechos sancionables para conductor y empresa.' }
    ],
    caso: {
      titulo: 'La jornada de Jaime',
      historia: 'Jaime, conductor de camión, conduce muchas horas seguidas sin hacer la pausa obligatoria. Su empresa no descarga los datos de su tarjeta desde hace meses. En un control de carretera revisan el tacógrafo.',
      preguntas: ['¿Qué registra el tacógrafo digital?', '¿Qué infracciones pueden detectarse?', '¿Quién puede ser sancionado?'],
      pistas: ['Tiempos de conducción, pausas, descansos, otros trabajos y velocidad.', 'No respetar las pausas y no descargar los datos.', 'El conductor y también la empresa.']
    },
    autoeval: [
      { ce: 'CE g', p: 'El tacógrafo digital guarda los datos en…', o: ['Su memoria y en las tarjetas', 'Discos de papel', 'Ningún sitio'], ok: 0, si: 'Correcto.', no: 'En su memoria y en las tarjetas.' },
      { ce: 'CE g', p: 'Los tiempos de conducción y descanso se regulan en…', o: ['Un reglamento europeo', 'El código civil', 'Una ordenanza municipal'], ok: 0, si: 'Bien: Reglamento (CE) 561/2006.', no: 'Los regula un reglamento europeo, el 561/2006.' },
      { ce: 'CE h', p: '¿Quién debe descargar periódicamente los datos de la tarjeta del conductor?', o: ['La empresa', 'El taller', 'Nadie'], ok: 0, si: 'Correcto.', no: 'La empresa debe descargarlos y conservarlos.' },
      { ce: 'CE i', p: 'En un disco de tacógrafo analógico se interpreta…', o: ['La actividad del conductor y la velocidad', 'La temperatura del motor', 'El color del camión'], ok: 0, si: 'Bien.', no: 'Se interpreta la actividad del conductor, la velocidad y la distancia.' },
      { ce: 'CE j', p: 'Manipular el tacógrafo es…', o: ['Una infracción muy grave', 'Algo habitual sin consecuencias', 'Obligatorio'], ok: 0, si: 'Correcto.', no: 'Es una infracción muy grave.' }
    ]
  },
  5: {
    icono: 'road',
    lema: 'La ruta más corta no siempre es la más segura.',
    situacion: 'Tienes que enviar un camión a otra ciudad y luego a otro país. ¿Autovía o carretera convencional? ¿Qué riesgos tiene cada tramo?',
    gancho: 'Valorarás la influencia de la vía y del tráfico en la seguridad, usarás el Mapa de Tráfico y elaborarás mapas de riesgo para elegir la ruta más segura.',
    ideas: [
      { t: 'La vía', x: 'Trazado (curvas, pendientes, cruces), firme y señalización influyen en la seguridad.' },
      { t: 'Ingeniería del tráfico', x: 'Intensidad (vehículos por hora), densidad (vehículos por kilómetro), capacidad y composición (porcentaje de pesados).' },
      { t: 'Mapa de Tráfico', x: 'El Ministerio de Transportes y Movilidad Sostenible publica datos de intensidad de tráfico por tramos.' },
      { t: 'Mapas de riesgo', x: 'Señalan tramos peligrosos, condiciones meteorológicas, zonas de descanso y diferencias normativas en otros países.' }
    ],
    caso: {
      titulo: 'Ruta a Europa',
      historia: 'Una empresa de Linares envía un camión a una ciudad europea. Hay dos rutas: una más corta por carreteras secundarias de montaña y otra más larga por autovías con áreas de descanso.',
      preguntas: ['¿Qué factores de la vía influyen en la seguridad de cada ruta?', '¿Qué información obtendrías del Mapa de Tráfico?', '¿Qué riesgos añade circular por otros países?'],
      pistas: ['Trazado, pendientes, firme, señalización, intensidad de tráfico.', 'La intensidad media de vehículos y el porcentaje de pesados por tramo.', 'Normas distintas, idioma, clima, documentación y restricciones a pesados.']
    },
    autoeval: [
      { ce: 'CE a', p: 'Un tramo con curvas cerradas y pendientes pronunciadas…', o: ['Aumenta el riesgo', 'Lo reduce', 'No influye'], ok: 0, si: 'Correcto.', no: 'El trazado exigente aumenta el riesgo.' },
      { ce: 'CE b', p: 'La intensidad de tráfico es…', o: ['El número de vehículos que pasan por un punto en un tiempo', 'La velocidad máxima', 'El ancho de la vía'], ok: 0, si: 'Bien.', no: 'Es el número de vehículos que pasan por un punto en un periodo de tiempo.' },
      { ce: 'CE c', p: 'El Mapa de Tráfico del Ministerio ofrece…', o: ['Datos de intensidad de tráfico por tramos', 'Horarios de autobús', 'Precios de peajes solo'], ok: 0, si: 'Correcto.', no: 'Ofrece datos de intensidad de tráfico por tramos.' },
      { ce: 'CE d', p: 'Al circular por otro país hay que tener en cuenta…', o: ['Sus normas, restricciones y documentación', 'Nada distinto', 'Solo el idioma'], ok: 0, si: 'Bien.', no: 'Hay que conocer sus normas, restricciones y documentación.' },
      { ce: 'CE f', p: 'La ruta más segura es…', o: ['La que tiene menos riesgos según el mapa de riesgos', 'Siempre la más corta', 'La más rápida'], ok: 0, si: 'Correcto.', no: 'Es la que presenta menos riesgos según el análisis.' }
    ],
    juego: {
      titulo: 'Traza la ruta segura', rol: 'Responsable de logística', indicador: 'Seguridad de la ruta',
      intro: 'Planifica el viaje de un camión de tu empresa eligiendo la ruta más segura.',
      pasos: [
        { quien: 'Datos', texto: '¿Con qué información empiezas?', opciones: [
          { t: 'Consulto el Mapa de Tráfico y el estado de las vías', v: 2, fb: 'Los datos reales guían la decisión.' },
          { t: 'Uso solo el navegador del móvil', v: 1, fb: 'Útil, pero no basta para valorar el riesgo.' },
          { t: 'Le pregunto al conductor qué prefiere', v: 0, fb: 'Hay que analizar la ruta de forma objetiva.' }] },
        { quien: 'Ruta', texto: 'Una ruta más corta por montaña o una más larga por autovía.', opciones: [
          { t: 'Comparo ambas en un mapa de riesgos', v: 2, fb: 'Valoras trazado, tráfico, clima y descansos.' },
          { t: 'La más corta, siempre', v: 0, fb: 'La más corta puede ser la más peligrosa.' },
          { t: 'La más larga, sin analizar', v: 1, fb: 'Puede ser buena, pero justifica tu decisión.' }] },
        { quien: 'Clima', texto: 'Hay previsión de nieve en un puerto de montaña.', opciones: [
          { t: 'Cambio la ruta o el horario', v: 2, fb: 'Evitas un riesgo previsible.' },
          { t: 'Que lleve cadenas y siga', v: 1, fb: 'Mejor evitar el tramo si hay alternativa.' },
          { t: 'No lo tengo en cuenta', v: 0, fb: 'La meteorología forma parte del mapa de riesgos.' }] },
        { quien: 'Extranjero', texto: 'La ruta cruza otro país.', opciones: [
          { t: 'Reviso normas, restricciones a pesados y documentación', v: 2, fb: 'Cada país tiene sus normas.' },
          { t: 'Funcionará igual que en España', v: 0, fb: 'Las normas y restricciones cambian.' },
          { t: 'Le doy al conductor un teléfono de contacto', v: 1, fb: 'Ayuda, pero hay que prepararlo antes.' }] }
      ],
      finales: { alto: 'Ruta segura planificada con datos.', medio: 'Ruta aceptable; añade más factores al mapa de riesgos.', bajo: 'Repasa la vía, el tráfico y los mapas de riesgo.' }
    }
  },
  6: {
    icono: 'scales',
    lema: 'En la carretera también rigen las leyes: y la empresa también responde.',
    situacion: 'Un repartidor tiene un accidente durante su jornada. ¿Es un accidente de trabajo? ¿Quién responde y de qué tipo de responsabilidad hablamos?',
    gancho: 'Identificarás la normativa de tráfico, los tipos de responsabilidad, las normas sobre mercancías peligrosas y la legislación laboral aplicable a la seguridad vial.',
    ideas: [
      { t: 'Normativa de tráfico', x: 'La Ley sobre Tráfico y sus reglamentos fijan normas de circulación, conductores y vehículos.' },
      { t: 'Responsabilidades', x: 'Administrativa (sanciones), civil (reparar el daño), penal (delitos contra la seguridad vial) y laboral (deberes de empresa y trabajadores).' },
      { t: 'Mercancías peligrosas', x: 'El acuerdo ADR regula su transporte: clasificación, envases, señalización (paneles naranjas), documentación y formación.' },
      { t: 'Accidente laboral de tráfico', x: 'En misión (durante el trabajo) o in itinere (al ir o volver del trabajo). La empresa debe evaluar y prevenir estos riesgos.' }
    ],
    caso: {
      titulo: 'El reparto de la tarde',
      historia: 'Un repartidor de una empresa química sufre un accidente durante una entrega. Transportaba envases con mercancía peligrosa sin señalizar y circulaba por encima de la velocidad permitida.',
      preguntas: ['¿Es un accidente de trabajo? ¿De qué tipo?', '¿Qué responsabilidades pueden derivarse y para quién?', '¿Qué incumplimientos hay respecto a las mercancías peligrosas?'],
      pistas: ['Sí, en misión: ocurre durante su trabajo.', 'Administrativa y quizá penal para el conductor; civil y laboral para la empresa.', 'Falta de señalización y probablemente de documentación y formación ADR.']
    },
    autoeval: [
      { ce: 'CE a', p: 'Las normas de circulación se recogen en…', o: ['La Ley sobre Tráfico y sus reglamentos', 'El convenio colectivo', 'Un contrato privado'], ok: 0, si: 'Correcto.', no: 'En la Ley sobre Tráfico y sus reglamentos.' },
      { ce: 'CE b', p: 'La obligación de reparar los daños causados a otra persona es responsabilidad…', o: ['Civil', 'Penal', 'Administrativa'], ok: 0, si: 'Bien.', no: 'Es responsabilidad civil.' },
      { ce: 'CE c', p: 'El transporte de mercancías peligrosas por carretera se regula en…', o: ['El acuerdo ADR', 'La normativa de pesca', 'Ninguna norma'], ok: 0, si: 'Correcto.', no: 'Se regula en el acuerdo ADR.' },
      { ce: 'CE d', p: 'Un accidente al ir desde casa al trabajo es un accidente…', o: ['In itinere', 'En misión', 'Doméstico'], ok: 0, si: 'Bien.', no: 'Es un accidente in itinere.' },
      { ce: 'CE e', p: 'Una empresa de reparto debe…', o: ['Evaluar y prevenir los riesgos laborales de tráfico', 'Ignorar los desplazamientos', 'Solo pagar multas'], ok: 0, si: 'Correcto.', no: 'Debe evaluar y prevenir los riesgos de tráfico de su plantilla.' }
    ],
    juego: {
      titulo: 'Juicio en carretera', rol: 'Técnico/a de prevención', indicador: 'Cumplimiento legal',
      intro: 'Revisas la situación legal de una empresa de transporte. Decide qué norma se aplica en cada caso.',
      pasos: [
        { quien: 'Accidente', texto: 'Un conductor sufre un accidente durante una entrega.', opciones: [
          { t: 'Lo trato como accidente de trabajo en misión', v: 2, fb: 'Ocurre durante el trabajo.' },
          { t: 'Es un accidente privado', v: 0, fb: 'Estaba trabajando.' },
          { t: 'Es in itinere', v: 1, fb: 'In itinere es al ir o volver del trabajo.' }] },
        { quien: 'Mercancía', texto: 'Se transportan productos inflamables.', opciones: [
          { t: 'Compruebo señalización, documentación y formación ADR', v: 2, fb: 'El ADR exige todo esto.' },
          { t: 'Basta con cerrar bien los envases', v: 0, fb: 'Hay muchas más obligaciones.' },
          { t: 'Pongo un cartel de «peligro» a mano', v: 1, fb: 'La señalización ADR está normalizada.' }] },
        { quien: 'Responsabilidad', texto: 'El conductor iba bebido.', opciones: [
          { t: 'Puede haber responsabilidad administrativa y penal', v: 2, fb: 'Según la tasa y los hechos, puede ser delito.' },
          { t: 'Solo una multa pequeña', v: 0, fb: 'Puede ser delito contra la seguridad vial.' },
          { t: 'No pasa nada si no hubo heridos', v: 0, fb: 'La conducción bajo los efectos del alcohol se sanciona igualmente.' }] },
        { quien: 'Empresa', texto: '¿Qué debe hacer la empresa a partir de ahora?', opciones: [
          { t: 'Incluir el riesgo vial en la evaluación y formar a la plantilla', v: 2, fb: 'Prevención integrada.' },
          { t: 'Despedir al conductor y olvidarse', v: 0, fb: 'La prevención es obligación de la empresa.' },
          { t: 'Pegar un cartel en el almacén', v: 1, fb: 'Insuficiente.' }] }
      ],
      finales: { alto: 'Empresa en regla y riesgos bajo control.', medio: 'Has identificado lo básico; repasa las responsabilidades.', bajo: 'Repasa la normativa de tráfico y laboral aplicable.' }
    }
  },
  7: {
    icono: 'search',
    lema: 'Investigar un accidente no es buscar culpables: es evitar el siguiente.',
    situacion: 'Una furgoneta de empresa se ha salido de la vía en una curva. ¿Qué datos recoges para saber qué pasó?',
    gancho: 'Aplicarás los conceptos básicos de la investigación de accidentes laborales de tráfico: recogida de datos, víctimas, vehículo y escenario.',
    ideas: [
      { t: 'El accidente', x: 'Fases: percepción del peligro, decisión, conflicto (impacto) y posición final. Tipos: salida de vía, colisión, atropello, vuelco…' },
      { t: 'Recogida de datos', x: 'Fotografías, croquis, mediciones, declaraciones de testigos, datos del vehículo y del conductor. Todo se registra con orden.' },
      { t: 'Víctimas y biomecánica', x: 'Las lesiones dependen de la energía del impacto, la posición y el uso del cinturón y otros sistemas de retención.' },
      { t: 'Vehículo y escenario', x: 'Exterior (deformaciones, neumáticos, luces) e interior (cinturones, airbag, tacógrafo). Escenario: vía, señales, visibilidad, huellas y restos.' }
    ],
    caso: {
      titulo: 'Salida de vía',
      historia: 'Una furgoneta de una empresa de mantenimiento se sale de la vía en una curva una noche de lluvia. El conductor tiene lesiones leves. Hay huellas de frenada en el asfalto y la furgoneta tiene un neumático desgastado.',
      preguntas: ['¿Qué datos recogerías en el lugar?', '¿Qué analizarías del vehículo y del escenario?', '¿Qué te dicen las lesiones sobre el uso del cinturón?'],
      pistas: ['Fotos, croquis, medidas de huellas, condiciones meteorológicas, declaraciones.', 'Neumáticos, frenos, luces, tacógrafo; trazado, firme mojado, señalización, iluminación.', 'Lesiones leves en una salida de vía suelen indicar que llevaba el cinturón.']
    },
    autoeval: [
      { ce: 'CE a', p: 'La posición final de los vehículos es una fase del accidente que…', o: ['Ocurre después del impacto', 'Ocurre antes de percibir el peligro', 'No existe'], ok: 0, si: 'Correcto.', no: 'Es la fase posterior al impacto.' },
      { ce: 'CE b', p: 'Para registrar el lugar del accidente se usan…', o: ['Fotografías, croquis y mediciones', 'Solo la memoria', 'Redes sociales'], ok: 0, si: 'Bien.', no: 'Fotografías, croquis y mediciones.' },
      { ce: 'CE c', p: 'El cinturón de seguridad…', o: ['Reduce la gravedad de las lesiones', 'Aumenta las lesiones', 'Solo sirve en ciudad'], ok: 0, si: 'Correcto.', no: 'Reduce la gravedad de las lesiones.' },
      { ce: 'CE d', p: 'Un aspecto del interior del vehículo que se analiza es…', o: ['El estado de los cinturones y airbags', 'El color de la carrocería', 'La marca de la radio'], ok: 0, si: 'Bien.', no: 'Cinturones, airbags y tacógrafo, entre otros.' },
      { ce: 'CE e', p: 'Las huellas de frenada en la calzada forman parte del análisis…', o: ['Del escenario', 'De las víctimas', 'Del seguro'], ok: 0, si: 'Correcto.', no: 'Forman parte del análisis del escenario.' }
    ],
    juego: {
      titulo: 'Investiga el accidente', rol: 'Investigador/a de accidentes', indicador: 'Calidad de la investigación',
      intro: 'Llegas al lugar de un accidente laboral de tráfico. Recoge las pruebas correctas.',
      pasos: [
        { quien: 'Lugar', texto: 'Llegas al lugar del accidente.', opciones: [
          { t: 'Me aseguro de que la zona es segura antes de investigar', v: 2, fb: 'Primero la seguridad.' },
          { t: 'Empiezo a hacer fotos en mitad de la vía', v: 0, fb: 'Te pones en peligro.' },
          { t: 'Espero en el coche', v: 1, fb: 'Hay que actuar, pero con seguridad.' }] },
        { quien: 'Datos', texto: 'Hay huellas de frenada y restos.', opciones: [
          { t: 'Fotografío, mido y hago un croquis antes de que se borren', v: 2, fb: 'Las pruebas desaparecen pronto.' },
          { t: 'Lo recuerdo de memoria', v: 0, fb: 'Sin registro no hay investigación.' },
          { t: 'Solo hago una foto', v: 1, fb: 'Faltan mediciones y croquis.' }] },
        { quien: 'Vehículo', texto: 'Revisas la furgoneta.', opciones: [
          { t: 'Analizo neumáticos, frenos, luces, interior y tacógrafo', v: 2, fb: 'Análisis completo.' },
          { t: 'Miro solo los golpes', v: 1, fb: 'Faltan elementos importantes.' },
          { t: 'Nada: la culpa fue del conductor', v: 0, fb: 'No hay que sacar conclusiones antes de investigar.' }] },
        { quien: 'Testigos', texto: 'Hay dos testigos.', opciones: [
          { t: 'Recojo sus declaraciones por separado', v: 2, fb: 'Así evitas que se influyan.' },
          { t: 'Les pregunto juntos', v: 1, fb: 'Pueden influirse.' },
          { t: 'No les pregunto', v: 0, fb: 'Sus declaraciones aportan información.' }] }
      ],
      finales: { alto: 'Investigación rigurosa: datos completos para prevenir.', medio: 'Buena investigación; completa la recogida de datos.', bajo: 'Repasa las fases de la investigación de accidentes.' }
    }
  },
  8: {
    icono: 'doc',
    lema: 'La física no miente: cada huella cuenta la velocidad.',
    situacion: 'Hay una huella de frenada de varios metros. ¿A qué velocidad circulaba el vehículo? ¿Cómo se demuestra ante un juez?',
    gancho: 'Aplicarás fórmulas básicas de reconstrucción, examinarás informes periciales, redactarás uno y conocerás los programas de reconstrucción.',
    ideas: [
      { t: 'Distancia de reacción', x: 'Lo que recorres antes de empezar a frenar: velocidad × tiempo de reacción. A 90 km/h (25 m/s) y 1 s de reacción, recorres 25 m.' },
      { t: 'Distancia de frenado', x: 'Depende del cuadrado de la velocidad y de la adherencia: d = v² / (2·μ·g). Si duplicas la velocidad, la distancia de frenado se multiplica por cuatro.' },
      { t: 'Informe pericial', x: 'Objeto, antecedentes, datos recogidos, metodología, análisis, conclusiones y anexos (fotos, croquis, cálculos).' },
      { t: 'Programas de reconstrucción', x: 'Simulan el accidente con los datos recogidos y permiten comprobar hipótesis de velocidad y trayectoria.' }
    ],
    caso: {
      titulo: 'La huella de frenada',
      historia: 'Un camión de reparto deja una huella de frenada antes de chocar con un vehículo parado. El conductor declara que iba a la velocidad permitida. El firme estaba seco.',
      preguntas: ['¿Qué datos necesitas para calcular la velocidad?', '¿Qué fórmula relaciona la huella con la velocidad?', '¿Qué apartados tendría tu informe pericial?'],
      pistas: ['Longitud de la huella y coeficiente de adherencia del firme.', 'v = √(2·μ·g·d).', 'Objeto, antecedentes, datos, metodología, análisis, conclusiones y anexos.']
    },
    autoeval: [
      { ce: 'CE f', p: 'Si duplicas la velocidad, la distancia de frenado…', o: ['Se duplica', 'Se multiplica por cuatro', 'No cambia'], ok: 1, si: 'Correcto: depende del cuadrado de la velocidad.', no: 'Se multiplica por cuatro, porque depende de v².' },
      { ce: 'CE f', p: 'A 25 m/s con un tiempo de reacción de 1 segundo, la distancia de reacción es…', o: ['25 m', '2,5 m', '250 m'], ok: 0, si: 'Bien: 25 × 1 = 25 m.', no: 'Distancia = velocidad × tiempo = 25 m.' },
      { ce: 'CE g', p: 'Las conclusiones de un informe pericial deben…', o: ['Basarse en los datos y el análisis', 'Ser una opinión sin pruebas', 'Copiarse de otro informe'], ok: 0, si: 'Correcto.', no: 'Deben basarse en los datos y en el análisis.' },
      { ce: 'CE h', p: 'En el anexo de un informe pericial suelen incluirse…', o: ['Fotografías, croquis y cálculos', 'El currículum del perito', 'Nada'], ok: 0, si: 'Bien.', no: 'Fotografías, croquis y cálculos.' },
      { ce: 'CE i', p: 'Un programa de reconstrucción de accidentes sirve para…', o: ['Simular el accidente y comprobar hipótesis', 'Poner multas', 'Diseñar coches'], ok: 0, si: 'Correcto.', no: 'Sirve para simular el accidente y comprobar hipótesis.' }
    ],
    juego: {
      titulo: 'Perito por un día', rol: 'Perito/a de accidentes', indicador: 'Solidez del informe',
      intro: 'Te encargan un informe pericial sobre un accidente laboral de tráfico.',
      pasos: [
        { quien: 'Datos', texto: '¿Qué necesitas para calcular la velocidad?', opciones: [
          { t: 'Longitud de la huella y adherencia del firme', v: 2, fb: 'Son los datos de la fórmula.' },
          { t: 'Lo que dice el conductor', v: 0, fb: 'Hay que basarse en datos objetivos.' },
          { t: 'El modelo del vehículo', v: 1, fb: 'Ayuda, pero faltan los datos principales.' }] },
        { quien: 'Cálculo', texto: 'La velocidad calculada supera la permitida.', opciones: [
          { t: 'Lo recojo con el cálculo detallado', v: 2, fb: 'Transparencia en la metodología.' },
          { t: 'Lo redondeo para que no se note', v: 0, fb: 'Un perito debe ser objetivo.' },
          { t: 'Lo pongo sin explicar cómo', v: 1, fb: 'Hay que justificar el cálculo.' }] },
        { quien: 'Simulación', texto: 'Tienes un programa de reconstrucción.', opciones: [
          { t: 'Lo uso para contrastar mi hipótesis', v: 2, fb: 'La simulación refuerza tus conclusiones.' },
          { t: 'Lo uso como única prueba', v: 1, fb: 'Debe combinarse con los datos de campo.' },
          { t: 'No lo uso', v: 0, fb: 'Es una herramienta útil.' }] },
        { quien: 'Informe', texto: 'Redactas las conclusiones.', opciones: [
          { t: 'Conclusiones claras y basadas en los datos y el análisis', v: 2, fb: 'Informe sólido.' },
          { t: 'Mi opinión personal', v: 0, fb: 'Un informe pericial no es una opinión.' },
          { t: 'Conclusiones sin anexos', v: 1, fb: 'Los anexos sostienen las conclusiones.' }] }
      ],
      finales: { alto: 'Informe pericial sólido y objetivo.', medio: 'Buen informe; justifica más tus cálculos.', bajo: 'Repasa las fórmulas y la estructura del informe pericial.' }
    }
  },
  9: {
    icono: 'chart',
    lema: 'La seguridad vial de una empresa se gestiona, se mide y se mejora.',
    situacion: 'Una empresa de servicios tiene muchos incidentes con sus vehículos, pero nadie los registra. ¿Cómo convertirlos en información para prevenir?',
    gancho: 'Realizarás evaluaciones de riesgos de tráfico, diseñarás medidas y protocolos, crearás una base de datos de incidentes y elaborarás un informe de gestión.',
    ideas: [
      { t: 'Evaluación de riesgos de tráfico', x: 'Identifica desplazamientos, vehículos, rutas, horarios y personas expuestas, y valora cada riesgo.' },
      { t: 'Medidas y efectividad', x: 'Medidas organizativas, técnicas y formativas, con indicadores para comprobar si funcionan.' },
      { t: 'Protocolos', x: 'Qué hacer ante un accidente: proteger, avisar, socorrer, comunicar a la empresa y registrar e investigar.' },
      { t: 'Datos e informe', x: 'Una base de datos de incidentes y accidentes permite calcular indicadores, detectar tendencias y elaborar el informe de gestión.' }
    ],
    caso: {
      titulo: 'La flota que no aprende',
      historia: 'Una empresa de asistencia a domicilio tiene veinte vehículos. El último año hubo varios golpes leves en aparcamientos y dos accidentes en carretera, pero no hay ningún registro ni protocolo.',
      preguntas: ['¿Qué datos registrarías de cada incidente?', 'Propón tres medidas preventivas y un indicador para medir su efectividad.', '¿Qué pasos incluiría el protocolo ante un accidente?'],
      pistas: ['Fecha, hora, lugar, vehículo, conductor (sin datos innecesarios), tipo de incidente, causas y consecuencias.', 'Formación, planificación de rutas, mantenimiento; número de incidentes por kilómetros recorridos.', 'Proteger, avisar, socorrer, comunicar, registrar e investigar.']
    },
    autoeval: [
      { ce: 'CE a', p: 'Una evaluación de riesgos de tráfico tiene en cuenta…', o: ['Desplazamientos, vehículos, rutas y personas expuestas', 'Solo el precio del combustible', 'El color de los vehículos'], ok: 0, si: 'Correcto.', no: 'Tiene en cuenta desplazamientos, vehículos, rutas, horarios y personas expuestas.' },
      { ce: 'CE b', p: 'Planificar rutas evitando horas punta es una medida…', o: ['Organizativa', 'Individual', 'Penal'], ok: 0, si: 'Bien.', no: 'Es una medida organizativa.' },
      { ce: 'CE c', p: 'Para evaluar si una medida funciona se usan…', o: ['Indicadores comparados antes y después', 'Opiniones sin datos', 'Nada'], ok: 0, si: 'Correcto.', no: 'Indicadores medidos antes y después de la medida.' },
      { ce: 'CE d', p: 'El primer paso de un protocolo ante un accidente es…', o: ['Proteger la zona', 'Buscar al culpable', 'Llamar al seguro'], ok: 0, si: 'Bien: conducta PAS.', no: 'Lo primero es proteger la zona.' },
      { ce: 'CE f', p: 'El número de accidentes por cada millón de kilómetros recorridos es…', o: ['Un indicador estadístico', 'Una sanción', 'Un permiso'], ok: 0, si: 'Correcto.', no: 'Es un indicador estadístico.' }
    ],
    juego: {
      titulo: 'Plan de movilidad segura', rol: 'Responsable de seguridad vial', indicador: 'Gestión de la seguridad vial',
      intro: 'Te encargan la gestión de la seguridad vial de una empresa con flota. Toma decisiones.',
      pasos: [
        { quien: 'Diagnóstico', texto: 'No hay datos de incidentes.', opciones: [
          { t: 'Creo una base de datos y empiezo a registrar', v: 2, fb: 'Sin datos no se puede gestionar.' },
          { t: 'Pregunto de memoria a los conductores', v: 1, fb: 'Útil al principio, pero hay que registrar.' },
          { t: 'No hace falta', v: 0, fb: 'Los datos guían la prevención.' }] },
        { quien: 'Evaluación', texto: 'Hay muchos golpes en aparcamientos.', opciones: [
          { t: 'Analizo causas y propongo medidas', v: 2, fb: 'Prevención basada en datos.' },
          { t: 'Sanciono a los conductores', v: 0, fb: 'Primero hay que entender las causas.' },
          { t: 'Pongo un cartel', v: 1, fb: 'Insuficiente sin otras medidas.' }] },
        { quien: 'Medidas', texto: '¿Cómo sabes si las medidas funcionan?', opciones: [
          { t: 'Comparo indicadores antes y después', v: 2, fb: 'Evaluación de la efectividad.' },
          { t: 'Por intuición', v: 0, fb: 'Hay que medir.' },
          { t: 'Pregunto si están contentos', v: 1, fb: 'La opinión ayuda, pero los datos mandan.' }] },
        { quien: 'Dirección', texto: 'Te piden un informe anual.', opciones: [
          { t: 'Elaboro un informe con datos, medidas, resultados y propuestas', v: 2, fb: 'Gestión global de la seguridad vial.' },
          { t: 'Un resumen de una línea', v: 0, fb: 'La dirección necesita información para decidir.' },
          { t: 'Solo los accidentes graves', v: 1, fb: 'Los incidentes leves también son información.' }] }
      ],
      finales: { alto: 'Seguridad vial gestionada con datos y mejora continua.', medio: 'Has puesto en marcha la gestión; mide más.', bajo: 'Repasa la evaluación de riesgos, los protocolos y los indicadores.' }
    }
  }
};
