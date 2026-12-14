/* Campus FOL FP · TÉCNICAS DE ESTUDIO · contenidos
   Cada técnica sigue cinco pasos: ¿En qué consiste? · ¿Para qué sirve? · ¿Cómo se aplica? · ¡Pruébala! · Comprueba.
   Los ejemplos de los módulos usan las ideas clave ya publicadas en cada unidad del campus. Los casos y personajes son ficticios. */
(function () {
  'use strict';
  var TE = window.TE;

  TE.bloques = [
    /* ================= BLOQUE 1 ================= */
    {
      n: 1, t: 'Organiza tu estudio', ic: 'calendar', color: '#2F6FDB', etiquetas: ['Planificador', 'Metas', 'Prioridades'],
      lema: 'Planifica tu semana, divide los temas y decide qué va primero.',
      intro: 'Organizarse no es hacer un horario bonito: es saber <b>qué</b> vas a hacer, <b>cuándo</b> y <b>en qué orden</b>, con el tiempo que tienes de verdad.',
      tecnicas: [
        {
          id: 'planificador', t: 'Planificador semanal', tool: 'planificador', claves: 'horario semana tareas tiempo disponible plan',
          consiste: 'Repartir el tiempo que de verdad tienes cada día entre las tareas de tus módulos, en bloques cortos con descansos.',
          sirve: 'Para dejar de improvisar, ver de un vistazo qué toca cada día y evitar que todo se acumule al final.',
          pasos: ['Anota tus módulos y las tareas pendientes.', 'Calcula el tiempo real libre de cada día (descuenta clases, trabajo, transporte y descanso).', 'Estima cuánto te llevará cada tarea y márcale importancia y dificultad.', 'Reparte primero lo importante y lo difícil, en bloques de 25 a 50 minutos con pausas.', 'Al final de la semana, revisa: ¿se cumplió? ¿Qué ajustas?'],
          cuando: 'Al empezar cada semana o cuando notes que se te acumulan las tareas.',
          prueba: 'Escribe tus módulos, tus tareas y los minutos que tienes cada día. El planificador te propone un plan visual que puedes descargar en PDF.',
          comprueba: [
            { tipo: 'opcion', q: 'Para calcular el tiempo disponible de cada día cuentas…', ops: ['Todas las horas en que estás despierto', 'El tiempo libre real, descontando obligaciones y descanso', 'Solo el fin de semana'], ok: 1, fb: 'Un plan con tiempo que no tienes falla el primer día. Sé realista.' },
            { tipo: 'orden', q: 'Ordena los pasos para planificar tu semana.', items: ['Anotar módulos y tareas', 'Calcular el tiempo disponible', 'Estimar duración, importancia y dificultad', 'Repartir en bloques con descansos', 'Revisar el plan al final de la semana'], fb: 'Primero sabes qué hay que hacer y cuánto tiempo tienes; después repartes y, al final, revisas.' },
            { tipo: 'vf', q: 'Un buen plan no se cambia nunca, aunque veas que no funciona.', ok: false, fb: 'Un plan es una herramienta: se revisa y se ajusta cada semana.' }
          ]
        },
        {
          id: 'divide', t: 'Metas diarias y semanales: divide un tema', tool: 'divide', claves: 'objetivos metas dividir trocear tema diario semanal',
          consiste: 'Convertir «estudiar el tema» en pequeñas metas concretas que puedes terminar en una sesión.',
          sirve: 'Una meta pequeña y clara se empieza antes y se termina más. Además, ves tu avance y eso motiva.',
          pasos: ['Elige el tema y mira sus apartados.', 'Trocea: una parte por sesión (entender, hacer el esquema, practicar preguntas, repasar).', 'Escribe cada meta con un verbo de acción: «hacer el esquema de…», «responder 10 preguntas de…».', 'Reparte las metas entre los días de la semana.', 'Tacha lo que terminas.'],
          cuando: 'Cuando un tema te parece enorme y no sabes por dónde empezar.',
          prueba: 'Escribe un tema y sus apartados (o carga un ejemplo de tus módulos). La herramienta los convierte en metas diarias y en un objetivo semanal.',
          comprueba: [
            { tipo: 'opcion', q: '¿Cuál de estas metas está mejor formulada?', ops: ['Estudiar mucho Sostenibilidad', 'Hacer el esquema del apartado «Economía circular» y explicarlo sin mirar', 'Mirar los apuntes un rato'], ok: 1, fb: 'Una buena meta es concreta, se puede terminar y sabes cuándo la has cumplido.' },
            { tipo: 'vf', q: 'Dividir un tema en partes pequeñas ayuda a empezar antes.', ok: true, fb: 'Las tareas pequeñas dan menos pereza y se terminan más.' }
          ]
        },
        {
          id: 'prioriza', t: 'Prioriza por importancia y dificultad', tool: 'clasificar', claves: 'prioridad importante dificil urgente matriz',
          consiste: 'Ordenar tus tareas según lo importantes que son (cuánto cuentan, cuándo vencen) y lo difíciles que te resultan.',
          sirve: 'Para dedicar tu mejor energía a lo que más lo necesita y no gastar la tarde en lo fácil y poco importante.',
          pasos: ['Haz la lista de tareas.', 'Pregúntate de cada una: ¿es importante (cuenta para la nota o vence pronto)? ¿Me resulta difícil?', 'Lo importante y difícil, al principio de la sesión, con la mente fresca.', 'Lo importante y fácil, después o en ratos cortos.', 'Lo menos importante, cuando quede tiempo.'],
          cuando: 'Cuando tienes muchas cosas a la vez y no sabes por cuál empezar.',
          prueba: 'Clasifica las tareas de Nerea. Toca una tarjeta y después la casilla donde va.',
          cfg: {
            cats: [{ t: 'Importante y difícil', d: 'Primero, con la mente fresca' }, { t: 'Importante y fácil', d: 'Después o en ratos cortos' }, { t: 'Menos importante y difícil', d: 'Planifícalo con calma' }, { t: 'Menos importante y fácil', d: 'Cuando quede tiempo' }],
            items: [
              { x: 'Preparar el examen de FOL del jueves; el tema le cuesta mucho', c: 0, fb: 'Cuenta para la nota, vence pronto y le cuesta.' },
              { x: 'Terminar el plan de sostenibilidad que se entrega el lunes y todavía no entiende', c: 0, fb: 'Es evaluable, tiene plazo y le resulta difícil.' },
              { x: 'Entregar mañana un ejercicio de IPE II que ya sabe hacer', c: 1, fb: 'Es importante por el plazo, pero lo domina.' },
              { x: 'Repasar 10 minutos unas definiciones fáciles que entran el jueves', c: 1, fb: 'Importante por el examen, pero rápido y sencillo.' },
              { x: 'Un reto voluntario de lógica que le cuesta y no cuenta para nota', c: 2, fb: 'Le exige esfuerzo, pero no tiene plazo ni nota.' },
              { x: 'Investigar por curiosidad un tema complicado, sin fecha', c: 2, fb: 'Difícil, pero sin plazo: puede esperar.' },
              { x: 'Ordenar las fotos del móvil', c: 3, fb: 'No es urgente ni difícil: para un hueco libre.' },
              { x: 'Pasar a limpio unos apuntes que nadie le ha pedido', c: 3, fb: 'Puede esperar a que haya tiempo.' }
            ]
          },
          comprueba: [
            { tipo: 'opcion', q: '¿Cuándo conviene hacer la tarea importante y difícil?', ops: ['Al final, cuando ya estás cansado', 'Al principio de la sesión, con la mente fresca', 'Cuando te apetezca'], ok: 1, fb: 'Lo que más esfuerzo exige, cuando más energía tienes.' },
            { tipo: 'vf', q: 'Empezar siempre por lo fácil es buena idea aunque luego no te dé tiempo a lo importante.', ok: false, fb: 'Puedes empezar con algo breve para arrancar, pero lo importante no puede quedarse sin hacer.' }
          ]
        },
        {
          id: 'cuentaatras', t: 'El tiempo antes de un examen', tool: 'cuentaatras', claves: 'antelacion cuando empezar examen sesiones dias',
          consiste: 'Calcular cuántas sesiones necesitas para un examen y empezar con margen para repartirlas en varios días.',
          sirve: 'Repartir el estudio en varios días hace que recuerdes mucho más que concentrándolo en la víspera, y llegas con menos estrés.',
          pasos: ['Apunta la fecha del examen en cuanto la sepas.', 'Cuenta los temas y estima cuántas sesiones necesita cada uno (más si es difícil).', 'Reserva el último día para un repaso ligero y para descansar.', 'Cuenta hacia atrás y empieza con margen.', 'Combina estudio nuevo con repasos de lo anterior.'],
          prueba: 'Indica la fecha del examen, cuántos temas entran y cuántas sesiones puedes hacer al día. Te diremos si llegas y cuándo deberías empezar.',
          comprueba: [
            { tipo: 'vf', q: 'Estudiar seis horas seguidas el día antes rinde igual que repartir esas seis horas en varios días.', ok: false, fb: 'Repartir el estudio (práctica espaciada) produce un recuerdo más duradero.' },
            { tipo: 'opcion', q: 'El día antes del examen conviene…', ops: ['Empezar los temas que no has mirado', 'Hacer un repaso ligero, preparar el material y dormir bien', 'Quedarte despierto hasta tarde'], ok: 1, fb: 'Dormir bien ayuda a consolidar lo aprendido.' }
          ]
        },
        {
          id: 'semana', t: 'Reto: organiza la semana de Iker', reto: true, retoT: 'Organiza la semana de Iker', tool: 'agenda', claves: 'reto semana horario caso organizar',
          sub: 'Caso práctico de organización semanal con dos niveles de dificultad.',
          prueba: 'Iker estudia un ciclo y entrena por las tardes. Toca una tarea y después el hueco del horario donde la pondrías. Cuando termines, comprueba si cumples todas las reglas.',
          cfg: {
            niveles: [
              {
                titulo: 'Nivel 1 · Una semana tranquila', dias: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'], franjas: ['17:00', '18:00'],
                ocupado: { '1-0': 'Entreno', '3-0': 'Entreno' },
                tareas: [
                  { id: 'a', t: 'Ejercicio de IPE I', d: 'Entrega: martes', col: '#1F5BC4', limite: 0 },
                  { id: 'b', t: 'Esquema de Sostenibilidad', d: 'Entrega: jueves', col: '#1D7A4B', limite: 2 },
                  { id: 'c', t: 'Repaso de FOL (1)', d: 'Examen: viernes', col: '#8C2A4E', limite: 3, grupo: 'fol' },
                  { id: 'd', t: 'Repaso de FOL (2)', d: 'Examen: viernes', col: '#8C2A4E', limite: 3, grupo: 'fol' },
                  { id: 'e', t: 'Preparar la exposición de IPE II', d: 'Entrega: viernes', col: '#B8401A', limite: 3 }
                ],
                reglas: ['limite', 'espaciado'],
                intro: 'Cada tarea ocupa una hora. Las entregas y los exámenes son por la mañana, en clase: termina cada tarea antes de ese día. Reparte los dos repasos de FOL en días distintos.'
              },
              {
                titulo: 'Nivel 2 · Semana de exámenes', dias: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'], franjas: ['16:00', '17:00', '18:00'],
                ocupado: { '1-1': 'Entreno', '1-2': 'Entreno', '3-1': 'Entreno', '3-2': 'Entreno', '5-0': 'Trabajo', '5-1': 'Trabajo' },
                tareas: [
                  { id: 'a', t: 'Repaso de Seguridad Vial (1)', d: 'Examen: miércoles', col: '#875800', limite: 1, grupo: 'rrsv' },
                  { id: 'b', t: 'Repaso de Seguridad Vial (2)', d: 'Examen: miércoles', col: '#875800', limite: 1, grupo: 'rrsv' },
                  { id: 'c', t: 'Preguntas de práctica de FOL (1)', d: 'Examen: sábado', col: '#8C2A4E', limite: 4, grupo: 'fol' },
                  { id: 'd', t: 'Preguntas de práctica de FOL (2)', d: 'Examen: sábado', col: '#8C2A4E', limite: 4, grupo: 'fol' },
                  { id: 'e', t: 'Preguntas de práctica de FOL (3)', d: 'Examen: sábado', col: '#8C2A4E', limite: 4, grupo: 'fol' },
                  { id: 'f', t: 'Informe de IPE II', d: 'Entrega: jueves', col: '#B8401A', limite: 2, dificil: true },
                  { id: 'g', t: 'Lectura de Sostenibilidad', d: 'Entrega: viernes', col: '#1D7A4B', limite: 3 }
                ],
                reglas: ['limite', 'espaciado', 'maxDia', 'dificilPronto'], max: 2,
                intro: 'Ahora hay más reglas: como mucho dos tareas al día (necesitas descansar) y la tarea difícil, no a última hora, cuando estás más cansado.'
              }
            ]
          }
        }
      ]
    },
    /* ================= BLOQUE 2 ================= */
    {
      n: 2, t: 'Aprende a recordar', ic: 'brain', color: '#5E43B5', etiquetas: ['Tarjetas', 'Memoria', 'Repaso espaciado'],
      lema: 'Recordar es una habilidad que se entrena: intenta recordar sin mirar y repasa a tiempo.',
      intro: 'Releer da sensación de saber, pero se olvida pronto. Lo que más ayuda a recordar es <b>intentar recuperar la información sin mirar</b> y <b>repartir los repasos</b> en el tiempo.',
      tecnicas: [
        {
          id: 'recupera', t: 'Práctica de recuperación: intenta recordar', tool: 'memoria', claves: 'recordar memoria recuperacion sin mirar evocar',
          consiste: 'Cerrar los apuntes e intentar recordar lo estudiado: escribirlo, decirlo en voz alta o responder preguntas. Después compruebas y corriges.',
          sirve: 'Es una de las técnicas con más respaldo científico. Cada vez que recuperas algo de tu memoria lo refuerzas, y además descubres qué sabes de verdad.',
          pasos: ['Estudia un apartado corto.', 'Cierra los apuntes.', 'Escribe o di todo lo que recuerdes, o responde preguntas.', 'Abre y compara: marca lo que faltaba o estaba mal.', 'Vuelve a intentarlo más tarde o al día siguiente.'],
          cuando: 'Siempre: al final de cada sesión y al empezar la siguiente.',
          prueba: 'Entrenador de memoria: mira la lista, se ocultará, y escribe todo lo que recuerdes. Si aciertas casi todo, sube de nivel.',
          cfg: {
            niveles: [
              { t: 'Sostenibilidad · UD 4', d: 'Acciones de la economía circular', seg: 12, items: [{ t: 'Reducir', k: ['reduc'] }, { t: 'Reutilizar', k: ['reutiliz'] }, { t: 'Reparar', k: ['repar'] }, { t: 'Remanufacturar', k: ['remanufactur'] }, { t: 'Reciclar', k: ['recicl'] }] },
              { t: 'IPE II · UD 6', d: 'Las 4 P y otras decisiones del marketing', seg: 12, items: [{ t: 'Producto', k: ['producto'] }, { t: 'Precio', k: ['precio'] }, { t: 'Promoción', k: ['promoc'] }, { t: 'Distribución', k: ['distribu', 'place'] }, { t: 'Segmentar', k: ['segment'] }, { t: 'Posicionar', k: ['posicion'] }] },
              { t: 'IPE II · UD 5', d: 'Los factores del análisis PESTEL', seg: 10, items: [{ t: 'Políticos', k: ['politic'] }, { t: 'Económicos', k: ['economic'] }, { t: 'Sociales', k: ['social'] }, { t: 'Tecnológicos', k: ['tecnolog'] }, { t: 'Ecológicos', k: ['ecolog', 'ambient'] }, { t: 'Legales', k: ['legal'] }] },
              { t: 'FOL · UD 2', d: 'Fuentes del Derecho del Trabajo', seg: 9, items: [{ t: 'Constitución', k: ['constituc'] }, { t: 'Normas de la Unión Europea', k: ['europ', 'ue'] }, { t: 'Leyes', k: ['ley', 'estatuto'] }, { t: 'Convenios colectivos', k: ['convenio'] }, { t: 'Contrato', k: ['contrato'] }, { t: 'Costumbre', k: ['costumbre'] }] },
              { t: 'Seguridad Vial · UD 2', d: 'Factores de riesgo en la conducción', seg: 8, items: [{ t: 'Alcohol', k: ['alcohol'] }, { t: 'Drogas', k: ['droga'] }, { t: 'Fármacos', k: ['farmac', 'medicament'] }, { t: 'Sueño', k: ['sueño', 'sueno', 'dormi'] }, { t: 'Fatiga', k: ['fatiga', 'cansanc'] }, { t: 'Distracciones', k: ['distrac', 'movil'] }, { t: 'Velocidad', k: ['velocidad'] }] }
            ]
          },
          comprueba: [
            { tipo: 'opcion', q: 'Después de intentar recordar, lo más útil es…', ops: ['Pasar a otro tema sin mirar', 'Comprobar con los apuntes y corregir lo que faltaba', 'Releerlo todo tres veces'], ok: 1, fb: 'Comprobar y corregir cierra el ciclo: sabes qué te falta.' },
            { tipo: 'vf', q: 'Si al intentar recordar te equivocas, has perdido el tiempo.', ok: false, fb: 'Equivocarse y corregir después también ayuda a aprender.' },
            { tipo: 'varias', q: 'Marca las formas de practicar la recuperación.', ops: ['Responder preguntas sin mirar', 'Escribir lo que recuerdas en una hoja en blanco', 'Releer subrayando', 'Explicárselo a otra persona sin apuntes'], ok: [0, 1, 3], fb: 'Releer no obliga a recordar: las otras tres, sí.' }
          ]
        },
        {
          id: 'tarjetas', t: 'Tarjetas de memoria', tool: 'tarjetas', claves: 'flashcards tarjetas pregunta respuesta leitner cajas',
          consiste: 'Tarjetas con una pregunta por delante y la respuesta por detrás. Lees la pregunta, respondes de memoria y giras para comprobar.',
          sirve: 'Combinan dos técnicas muy eficaces: recordar sin mirar y repasar espaciado. Las que fallas vuelven antes; las que sabes, más tarde.',
          pasos: ['Una sola idea por tarjeta, con una pregunta clara.', 'Responde en voz alta o por escrito antes de girar.', 'Sé sincero: ¿lo sabías, dudaste o no lo sabías?', 'Las que no sabías vuelven a la caja 1; las que sabes suben de caja y se repasan menos.', 'Haz tus propias tarjetas: prepararlas ya es estudiar.'],
          prueba: 'Crea tus tarjetas o carga un mazo de ejemplo de tus módulos. Después practica en modo repaso. También puedes descargarlas en PDF para imprimirlas.',
          cfg: {
            mazos: [
              { t: 'IPE I · Prevención de riesgos (UD 1 y UD 3)', c: [
                ['¿Qué es un riesgo laboral?', 'La posibilidad de sufrir un daño por el trabajo. Se valora por la probabilidad de que ocurra y por la gravedad del daño.'],
                ['¿En qué se diferencian el accidente de trabajo y la enfermedad profesional?', 'El accidente es una lesión repentina; la enfermedad profesional aparece poco a poco por exposición a un agente recogido en la lista oficial.'],
                ['¿En qué orden se aplican las medidas preventivas?', 'Primero, actuar en el origen del riesgo; si no basta, protección colectiva y, en último lugar, equipos de protección individual (EPI).'],
                ['¿Qué significa PAS?', 'Proteger el lugar, Avisar al 112 y Socorrer a la víctima.']] },
              { t: 'Sostenibilidad · UD 1 y UD 4', c: [
                ['¿Qué es el desarrollo sostenible?', 'El que satisface las necesidades del presente sin comprometer las de las generaciones futuras (Informe Brundtland).'],
                ['¿Qué significan las siglas ASG?', 'Ambiental, Social y Gobernanza.'],
                ['¿Cuántos Objetivos de Desarrollo Sostenible tiene la Agenda 2030?', '17.'],
                ['¿Qué es el modelo lineal?', 'Extraer, fabricar, usar y tirar: agota recursos y genera residuos.'],
                ['¿Qué es el ecodiseño?', 'Diseñar pensando en todo el ciclo de vida: menos materiales, sin sustancias peligrosas, fácil de reparar y reciclar.']] },
              { t: 'IPE II · El marketing (UD 6)', c: [
                ['¿Cuáles son las 4 P del marketing?', 'Producto, Precio, Promoción y distribución (Place).'],
                ['¿Qué es segmentar?', 'Elegir a qué grupo de clientes te diriges.'],
                ['¿Qué es posicionar?', 'Decidir qué lugar quieres ocupar en la mente del cliente frente a la competencia.'],
                ['¿Qué es un producto mínimo viable?', 'Una versión sencilla para comprobar que la solución encaja con el problema antes de invertir más.']] },
              { t: 'FOL · La relación laboral (UD 2)', c: [
                ['¿Qué rasgos tiene una relación laboral?', 'Trabajo voluntario, personal, retribuido, por cuenta ajena y bajo la dirección de la empresa.'],
                ['Cita las fuentes del Derecho del Trabajo.', 'Constitución, normas de la Unión Europea, leyes como el Estatuto de los Trabajadores, convenios colectivos, contrato y costumbre.'],
                ['Cita los principios del Derecho del Trabajo.', 'Norma mínima, norma más favorable, condición más beneficiosa e irrenunciabilidad de derechos.']] },
              { t: 'Seguridad Vial · Factores de riesgo (UD 2)', c: [
                ['¿Por qué es tan peligroso mirar el móvil al volante?', 'Mirarlo unos segundos equivale a recorrer muchos metros «a ciegas».'],
                ['¿Qué elimina el sueño y la fatiga al volante?', 'Solo el descanso: el café o abrir la ventanilla no bastan.'],
                ['¿Qué ocurre al aumentar la velocidad?', 'Aumenta la distancia de detención y las lesiones son más graves.']] }
            ]
          },
          comprueba: [
            { tipo: 'varias', q: 'Marca las características de una buena tarjeta.', ops: ['Una sola idea por tarjeta', 'Un párrafo entero copiado del libro', 'Una pregunta clara', 'Una respuesta breve que puedas comprobar'], ok: [0, 2, 3], fb: 'Tarjetas cortas, claras y comprobables.' },
            { tipo: 'vf', q: 'Conviene girar la tarjeta enseguida, sin intentar responder.', ok: false, fb: 'El esfuerzo de intentar recordar es lo que hace que funcione.' }
          ]
        },
        {
          id: 'espaciado', t: 'Repaso espaciado', tool: 'espaciado', claves: 'repaso espaciado olvido calendario repasos',
          consiste: 'Repasar lo mismo varias veces, dejando cada vez más días entre un repaso y otro, en lugar de hacerlo todo de golpe.',
          sirve: 'Olvidamos rápido lo que acabamos de estudiar. Un repaso a tiempo frena ese olvido y hace que el recuerdo dure más.',
          pasos: ['Estudia el tema por primera vez (día 0).', 'Haz el primer repaso al día siguiente.', 'Deja cada vez más días: a los 3, a los 7, a los 14…', 'En cada repaso, intenta recordar antes de mirar.', 'Si hay examen, ajusta los repasos para que el último caiga uno o dos días antes.'],
          prueba: 'Programa tus repasos: escribe qué estudias, cuándo empezaste y, si quieres, la fecha del examen. Puedes marcar los repasos hechos y descargar el calendario.',
          comprueba: [
            { tipo: 'orden', q: 'Ordena los repasos de un plan espaciado, del primero al último.', items: ['Al día siguiente', 'A los 3 días', 'A la semana', 'A las dos semanas'], fb: 'La distancia entre repasos va creciendo.' },
            { tipo: 'opcion', q: '¿Qué haces en cada repaso para que sea más eficaz?', ops: ['Releer deprisa', 'Intentar recordar antes de mirar', 'Subrayar otra vez'], ok: 1, fb: 'Repasar recordando (no releyendo) es lo que fortalece la memoria.' }
          ]
        },
        {
          id: 'explica', t: 'Explícalo con palabras sencillas', tool: 'explica', claves: 'explicar autoexplicacion palabras sencillas ejemplo',
          consiste: 'Explicar un concepto como si se lo contaras a alguien que no sabe nada del tema, con tus palabras y con un ejemplo. Donde te atascas, está lo que aún no entiendes.',
          sirve: 'Explicar te obliga a entender y a relacionar ideas (autoexplicación). Además, descubres tus lagunas antes del examen.',
          pasos: ['Elige un concepto.', 'Explícalo sin mirar, por escrito o en voz alta, con palabras sencillas.', 'Añade un ejemplo de tu vida o de tu profesión.', 'Revisa qué no supiste explicar y vuelve a los apuntes solo para eso.', 'Explícalo otra vez, más claro y más corto.'],
          prueba: 'Reto: elige un concepto y explícaselo a alguien de 12 años. Después compara con las ideas clave y revisa tu explicación.',
          cfg: {
            conceptos: [
              { m: 'Sostenibilidad · UD 4', t: 'Economía circular', claves: [{ t: 'Mantener productos y materiales en uso', k: ['uso', 'usar', 'durar', 'dure', 'mantener', 'aprovechar'] }, { t: 'Reducir, reutilizar, reparar o reciclar', k: ['reduc', 'reutiliz', 'repar', 'recicl', 'arregl'] }, { t: 'Lo contrario de usar y tirar', k: ['tirar', 'tiren', 'tira ', 'tiramos', 'lineal', 'residuo', 'basura', 'desech'] }],
                modelo: 'Normalmente compramos, usamos y tiramos. La economía circular intenta que las cosas y los materiales sigan sirviendo el mayor tiempo posible: gastando menos, reutilizando, arreglando lo que se rompe y, al final, reciclando. Por ejemplo, reparar el móvil en vez de comprar otro.' },
              { m: 'IPE I · UD 1', t: 'Riesgo laboral', claves: [{ t: 'Posibilidad de sufrir un daño', k: ['posib', 'puede', 'pueda', 'podria'] }, { t: 'Por el trabajo', k: ['trabaj'] }, { t: 'Se valora por probabilidad y gravedad', k: ['probab', 'grave'] }],
                modelo: 'Un riesgo laboral es la posibilidad de hacerte daño por tu trabajo. Para saber si es grande, se mira lo probable que es que pase y lo grave que sería el daño. Por ejemplo, subirse a una escalera mal apoyada puede provocar una caída.' },
              { m: 'IPE I · UD 4', t: 'Convenio colectivo', claves: [{ t: 'Lo negocian representantes de trabajadores y empresas', k: ['represent', 'sindicat', 'negoci', 'acuerdo'] }, { t: 'Mejora o concreta la ley', k: ['ley', 'mejor', 'concret'] }, { t: 'Regula salario, jornada, descansos o permisos', k: ['salario', 'sueldo', 'jornada', 'horario', 'descanso', 'permiso', 'vacacion'] }],
                modelo: 'Es un acuerdo que negocian los representantes de los trabajadores y de las empresas. Concreta o mejora lo que dice la ley en cosas como el sueldo, el horario o los permisos. Por ejemplo, el convenio de tu sector puede fijar qué pluses cobras.' },
              { m: 'IPE II · UD 8', t: 'Umbral de rentabilidad', claves: [{ t: 'Ventas mínimas', k: ['vend', 'venta', 'minim'] }, { t: 'Cubrir todos los costes', k: ['coste', 'gasto', 'cubr', 'pagar'] }, { t: 'Por encima, beneficio; por debajo, pérdidas', k: ['benefici', 'ganar', 'gana', 'perdid', 'pierde', 'perder'] }],
                modelo: 'Es lo que necesita vender un negocio para pagar todos sus gastos. Si vende menos, pierde dinero; si vende más, empieza a ganar. Por ejemplo, un puesto de zumos tiene que vender cierto número de vasos al mes para pagar el alquiler y la fruta.' },
              { m: 'Seguridad Vial · UD 2', t: 'Sueño y fatiga al volante', claves: [{ t: 'Reacciones más lentas', k: ['lent', 'reacc', 'reflej', 'tarda'] }, { t: 'Microsueños', k: ['microsueñ', 'microsuen', 'dorm', 'apag'] }, { t: 'Solo el descanso lo soluciona', k: ['descans', 'parar', 'para '] }],
                modelo: 'Cuando conduces cansado, reaccionas más despacio y puedes quedarte «dormido» unos segundos sin darte cuenta: son los microsueños. El café o abrir la ventanilla no lo arreglan; lo único que funciona es parar y descansar.' }
            ]
          },
          comprueba: [
            { tipo: 'opcion', q: 'Si al explicar un concepto te atascas, significa que…', ops: ['La técnica no funciona', 'Has encontrado algo que todavía no entiendes: repásalo', 'Debes memorizar la definición palabra por palabra'], ok: 1, fb: 'El atasco es una pista valiosa: te dice qué repasar.' },
            { tipo: 'vf', q: 'Añadir un ejemplo propio ayuda a entender y a recordar.', ok: true, fb: 'Relacionar lo nuevo con lo que ya conoces lo hace más significativo.' }
          ]
        },
        {
          id: 'parejas', t: 'Reto de memoria: parejas de conceptos', reto: true, retoT: 'Parejas de conceptos', tool: 'parejas', claves: 'reto memoria parejas cartas concepto definicion',
          sub: 'Juego de memoria con tres niveles: encuentra cada concepto y su definición.',
          prueba: 'Da la vuelta a dos cartas: si son concepto y definición de la misma idea, se quedan boca arriba. Cuantos menos intentos, mejor.'
        }
      ]
    },
    /* ================= BLOQUE 3 ================= */
    {
      n: 3, t: 'Organiza la información', ic: 'map', color: '#0E7C86', etiquetas: ['Esquemas', 'Mapas', 'Cuadros'],
      lema: 'Esquemas, mapas y cuadros: ordena las ideas para entenderlas.',
      intro: 'Organizar la información te obliga a distinguir lo principal de lo secundario y a ver cómo se relacionan las ideas. Después, para fijarla, <b>intenta rehacerla de memoria</b>.',
      tecnicas: [
        {
          id: 'formas', t: 'Ocho formas de organizar la información', tool: 'galeria', claves: 'esquema mapa conceptual mapa mental resumen cuadro comparativo diagrama linea del tiempo tabla',
          consiste: 'Esquemas, mapas conceptuales, mapas mentales, resúmenes, cuadros comparativos, diagramas de flujo, líneas del tiempo y tablas. Cada una encaja mejor con un tipo de contenido.',
          sirve: 'Organizar te ayuda a entender, a separar lo principal de lo secundario y a ver relaciones. Elegir la forma adecuada ahorra tiempo.',
          pasos: ['Lee el texto completo para tener una idea general.', 'Busca la idea principal y las secundarias.', 'Elige la forma según el contenido: jerarquía, relaciones, comparación, proceso o fechas.', 'Hazlo con tus palabras y pocas palabras.', 'Rehazlo sin mirar para comprobar que lo sabes.'],
          prueba: 'Explora las ocho formas y después relaciona cada contenido con la forma que mejor le va.',
          comprueba: [
            { tipo: 'opcion', q: 'Para comparar dos tipos de contrato según varios criterios, lo más útil es…', ops: ['Una línea del tiempo', 'Un cuadro comparativo', 'Un mapa mental'], ok: 1, fb: 'El cuadro comparativo pone los criterios en filas y lo que comparas en columnas.' },
            { tipo: 'opcion', q: 'Para estudiar los pasos de un procedimiento, mejor…', ops: ['Un diagrama de flujo', 'Un resumen', 'Una tabla de datos'], ok: 0, fb: 'Los procesos se ven claros en un diagrama de flujo, paso a paso.' }
          ]
        },
        {
          id: 'esquema', t: 'Constructor de esquemas', tool: 'esquema', claves: 'esquema jerarquia niveles sangria',
          consiste: 'Un esquema ordena las ideas de la más general a la más concreta, en niveles (1, 1.1, 1.1.1).',
          sirve: 'Te da la estructura del tema de un vistazo y es perfecto para repasar tapando partes.',
          pasos: ['Escribe el título del tema.', 'Añade las ideas principales (primer nivel).', 'Debajo de cada una, las secundarias, con sangría.', 'Usa palabras clave, no frases largas.', 'Repásalo tapando los niveles de abajo e intentando recordarlos.'],
          prueba: 'Construye tu esquema: escribe, sube o baja de nivel con las flechas de sangría y descárgalo en PDF. Puedes cargar un ejemplo de IPE II.',
          comprueba: [
            { tipo: 'vf', q: 'En un esquema conviene copiar frases largas del libro.', ok: false, fb: 'Mejor palabras clave con tus palabras: el esquema debe ser breve.' },
            { tipo: 'orden', q: 'Ordena de lo más general a lo más concreto.', items: ['El marketing', 'Las 4 P', 'Precio', 'Precio de lanzamiento de un producto'], fb: 'Del tema al apartado, al concepto y al ejemplo.' }
          ]
        },
        {
          id: 'textoesquema', t: 'Del texto al esquema', tool: 'textoesquema', claves: 'subrayar idea principal secundaria detalle texto',
          consiste: 'Subrayar con criterio: distinguir la idea principal, las ideas secundarias y los detalles o ejemplos, y pasarlas a un esquema.',
          sirve: 'Subrayar casi todo no sirve de mucho. Subrayar poco y bien, y convertirlo en esquema, te obliga a entender.',
          pasos: ['Lee una vez sin subrayar.', 'Pregúntate de qué trata: esa es la idea principal.', 'Marca las ideas que la desarrollan: las secundarias.', 'Los ejemplos y datos son detalles.', 'Pasa lo marcado a un esquema con tus palabras.'],
          prueba: 'Elige un rotulador (principal, secundaria o detalle) y toca cada frase del texto. Al comprobar, verás tu esquema y lo que hay que corregir.',
          comprueba: [
            { tipo: 'opcion', q: '¿Qué pregunta te ayuda a encontrar la idea principal?', ops: ['¿Cuántas palabras tiene?', '¿De qué trata el texto en una frase?', '¿Qué ejemplo es más curioso?'], ok: 1, fb: 'La idea principal resume todo el texto.' },
            { tipo: 'vf', q: 'Cuanto más subrayas, mejor estudias.', ok: false, fb: 'Subrayar casi todo no distingue lo importante. Subraya poco y con criterio.' }
          ]
        },
        {
          id: 'mapa', t: 'Completa el mapa conceptual', tool: 'mapa', claves: 'mapa conceptual palabras de enlace relaciones',
          consiste: 'Un mapa conceptual une conceptos con líneas y palabras de enlace que forman frases: «el riesgo laboral → se valora por → la gravedad».',
          sirve: 'Muestra cómo se relacionan las ideas, no solo una lista. Construirlo te obliga a entender las conexiones.',
          pasos: ['Pon el concepto principal arriba.', 'Debajo, los conceptos relacionados, de lo general a lo concreto.', 'Une con líneas y escribe palabras de enlace (es, tiene, se divide en, puede causar…).', 'Lee cada rama como una frase: si no tiene sentido, corrige.', 'Añade ejemplos al final de las ramas.'],
          prueba: 'Toca una palabra del banco y después el hueco del mapa donde va. Hay dos niveles.',
          comprueba: [
            { tipo: 'opcion', q: '¿Qué tiene un mapa conceptual que no tiene una lista?', ops: ['Colores', 'Palabras de enlace que explican cómo se relacionan los conceptos', 'Más texto'], ok: 1, fb: 'Las palabras de enlace convierten cada rama en una frase con sentido.' },
            { tipo: 'vf', q: 'Cada rama de un mapa conceptual debería poder leerse como una frase.', ok: true, fb: 'Concepto + enlace + concepto = una proposición con sentido.' }
          ]
        },
        {
          id: 'elige', t: 'Reto: ¿qué técnica uso?', reto: true, retoT: '¿Qué técnica uso?', tool: 'elige', claves: 'reto elegir tecnica situacion organizar',
          sub: 'Doce situaciones en tres niveles: elige la mejor forma de organizar cada contenido.',
          prueba: 'Lee cada situación y elige la forma de organizar la información que mejor encaja. Cada nivel es un poco más difícil.'
        }
      ]
    },
    /* ================= BLOQUE 4 ================= */
    {
      n: 4, t: 'Prepara tus exámenes', ic: 'exam', color: '#B8401A', etiquetas: ['Planificador', 'Simulacro', 'Errores'],
      lema: 'Planifica, practica con preguntas y aprende de tus errores.',
      intro: 'Un examen se prepara con tiempo, <b>practicando con preguntas</b> como las del examen real y <b>analizando los errores</b> para no repetirlos.',
      tecnicas: [
        {
          id: 'planexamen', t: 'Planificador de exámenes', tool: 'planexamen', claves: 'plan examen fecha temas calendario',
          consiste: 'A partir de la fecha del examen y de los temas, repartir sesiones de estudio, de práctica con preguntas y de repaso, dejando el último día para algo ligero.',
          sirve: 'Llegas habiendo visto cada tema varias veces, sin atracones y sabiendo qué te falta.',
          pasos: ['Pon la fecha del examen y la lista de temas.', 'Marca los más difíciles: necesitan más sesiones.', 'Primero, estudio y esquema de cada tema.', 'Después, sesiones de preguntas de práctica que mezclen temas.', 'Último día: repaso ligero, material preparado y dormir bien.'],
          prueba: 'Escribe tu examen y sus temas. El planificador propone un plan día a día que puedes descargar en PDF.',
          comprueba: [
            { tipo: 'orden', q: 'Ordena las fases de la preparación.', items: ['Estudiar y hacer el esquema de cada tema', 'Practicar con preguntas mezclando temas', 'Repasar lo que fallaste', 'Repaso ligero y descanso la víspera'], fb: 'Entender, practicar, corregir y llegar descansado.' },
            { tipo: 'vf', q: 'Un tema difícil necesita las mismas sesiones que uno fácil.', ok: false, fb: 'Dedica más sesiones a lo que más te cuesta.' }
          ]
        },
        {
          id: 'simulacro', t: 'Simulador de examen', tool: 'simulacro', claves: 'simulacro examen preguntas practica test',
          consiste: 'Hacer un examen de prueba en condiciones parecidas a las reales: sin apuntes, con tiempo y con preguntas variadas.',
          sirve: 'Practicar con preguntas es de lo más eficaz: entrenas el recuerdo, gestionas el tiempo y descubres qué tienes que repasar.',
          pasos: ['Prepara preguntas de distintos tipos (test, verdadero o falso, ordenar, completar, respuesta corta).', 'Hazlo sin apuntes y con tiempo.', 'Corrige con la plantilla.', 'Analiza tus fallos: ¿no lo sabía, no leí bien, me faltó tiempo?', 'Repasa lo que fallaste y repite otro día.'],
          prueba: 'Haz este simulacro sobre las técnicas de estudio de esta sección. Tiene siete tipos de preguntas y, al final, un informe con lo que debes repasar.',
          comprueba: [
            { tipo: 'varias', q: 'Marca los tipos de error que conviene analizar después de un simulacro.', ops: ['No lo sabía', 'No leí bien el enunciado', 'Me faltó tiempo', 'El color del papel'], ok: [0, 1, 2], fb: 'Cada tipo de error tiene su solución: repasar, leer mejor o gestionar el tiempo.' }
          ]
        },
        {
          id: 'errores', t: 'Detecta y corrige errores', tool: 'errores', claves: 'errores examen enunciado tiempo revisar',
          consiste: 'Revisar un plan de estudio o unas respuestas de examen buscando los fallos típicos y proponiendo cómo corregirlos.',
          sirve: 'Si aprendes a ver los errores en otros, los evitas tú: leer mal el enunciado, no gestionar el tiempo o estudiar solo releyendo.',
          pasos: ['Lee el enunciado completo y subraya qué te piden.', 'Reparte el tiempo según el valor de cada pregunta.', 'Empieza por lo que mejor sabes.', 'Responde exactamente a lo que se pregunta.', 'Reserva unos minutos para revisar.'],
          prueba: 'Toca las frases que contienen un error y después elige la mejor corrección. Dos niveles: el plan de Dani y su examen.',
          comprueba: [
            { tipo: 'opcion', q: 'En el examen, lo primero es…', ops: ['Empezar a escribir cuanto antes', 'Leer todas las preguntas y repartir el tiempo', 'Responder la pregunta más larga'], ok: 1, fb: 'Una visión general te permite planificar el tiempo.' }
          ]
        },
        {
          id: 'variostemas', t: 'Reto: reparte varios temas', reto: true, retoT: 'Reparte varios temas antes del examen', tool: 'agenda', claves: 'reto temas examen repartir intercalar',
          sub: 'Desafío de organización: cuatro temas, seis días y unas reglas basadas en lo que funciona.',
          prueba: 'Marta tiene examen de IPE I el domingo con las UD 4, 5, 6 y 7. Coloca sus sesiones respetando las reglas.',
          cfg: {
            niveles: [{
              titulo: 'Examen el domingo', dias: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'], franjas: ['Tarde 1', 'Tarde 2', 'Tarde 3'],
              ocupado: { '2-2': 'Trabajo', '4-1': 'Familia', '4-2': 'Familia' },
              tareas: [
                { id: 'a1', t: 'UD 4 · estudio', d: 'Derechos y deberes', col: '#1F5BC4', grupo: 'u4', limite: 5 },
                { id: 'a2', t: 'UD 4 · preguntas', d: 'Derechos y deberes', col: '#1F5BC4', grupo: 'u4', limite: 5 },
                { id: 'b1', t: 'UD 5 · estudio', d: 'El contrato de trabajo', col: '#B8401A', grupo: 'u5', limite: 5, dificil: true },
                { id: 'b2', t: 'UD 5 · preguntas', d: 'El contrato de trabajo', col: '#B8401A', grupo: 'u5', limite: 5 },
                { id: 'c1', t: 'UD 6 · estudio', d: 'Salario y Seguridad Social', col: '#1D7A4B', grupo: 'u6', limite: 5, dificil: true },
                { id: 'c2', t: 'UD 6 · preguntas', d: 'Salario y Seguridad Social', col: '#1D7A4B', grupo: 'u6', limite: 5 },
                { id: 'd1', t: 'UD 7 · estudio', d: 'Mi sector profesional', col: '#8C2A4E', grupo: 'u7', limite: 5 },
                { id: 'd2', t: 'UD 7 · preguntas', d: 'Mi sector profesional', col: '#8C2A4E', grupo: 'u7', limite: 5 },
                { id: 'r', t: 'Repaso ligero general', d: 'Víspera', col: '#5E43B5', ligero: true, limite: 5 }
              ],
              reglas: ['limite', 'espaciado', 'maxDia', 'dificilPronto', 'ultimoLigero', 'ordenEstudio'], max: 2,
              intro: 'Cada UD necesita una sesión de estudio y otra de preguntas, en días distintos y con el estudio antes. Máximo dos sesiones al día, lo difícil no a última hora y el sábado solo el repaso ligero.'
            }]
          }
        }
      ]
    },
    /* ================= BLOQUE 5 ================= */
    {
      n: 5, t: 'Concentración y atención', ic: 'focus', color: '#1D7A4B', etiquetas: ['Temporizador', 'Distracciones', 'Tu espacio'],
      lema: 'Prepara tu entorno y tu tiempo para que concentrarte sea más fácil.',
      intro: 'Perder la concentración es normal: no es un defecto tuyo. El móvil, las notificaciones y el ruido están pensados para llamar la atención. Lo que sí puedes hacer es <b>preparar tu entorno</b> y <b>organizar tu tiempo</b> para que te ayuden.',
      tecnicas: [
        {
          id: 'temporizador', t: 'Temporizador de estudio por bloques', tool: 'temporizador', claves: 'temporizador bloques descansos concentracion tiempo',
          consiste: 'Estudiar en bloques de tiempo fijos (por ejemplo, de 25 a 50 minutos) con descansos cortos programados entre ellos.',
          sirve: 'Un bloque con final claro ayuda a empezar, a mantener la atención y a descansar antes de agotarte.',
          pasos: ['Decide qué vas a hacer en el bloque: una meta concreta.', 'Aparta el móvil y cierra lo que no necesites.', 'Pon el temporizador y trabaja solo en eso.', 'Al sonar, descansa de verdad: muévete, bebe agua y, si puedes, sin pantallas.', 'Tras varios bloques, haz un descanso más largo.'],
          prueba: 'Configura tus bloques y pulsa empezar. Suena un aviso suave al cambiar de fase (puedes quitarlo). Funciona mientras tengas esta página abierta.',
          comprueba: [
            { tipo: 'opcion', q: 'En el descanso entre bloques conviene…', ops: ['Mirar redes sociales un buen rato', 'Levantarte, moverte y beber agua', 'Seguir estudiando sin parar'], ok: 1, fb: 'Un descanso activo y sin pantallas ayuda a volver con energía.' },
            { tipo: 'vf', q: 'La duración ideal de un bloque es la misma para todo el mundo.', ok: false, fb: 'Prueba y ajusta: hay quien rinde mejor en 25 minutos y quien prefiere 45 o 50.' }
          ]
        },
        {
          id: 'cazad', t: 'Reto: caza distracciones', reto: true, retoT: 'Caza distracciones', tool: 'cazad', claves: 'distracciones movil notificaciones ruido reto',
          sub: 'Juego isométrico: encuentra lo que roba la atención a Leo y elige cómo solucionarlo.',
          prueba: 'Busca en la habitación las seis cosas que pueden distraer a Leo. Cuidado: algunas cosas ayudan. Para cada distracción, elige la mejor solución.'
        },
        {
          id: 'espacio', t: 'Diseña tu espacio de estudio', tool: 'espacio', claves: 'espacio lugar estudio luz ruido mesa',
          consiste: 'Preparar el lugar donde estudias para que te ayude a concentrarte: buena luz, mesa despejada, móvil lejos y todo lo necesario a mano.',
          sirve: 'Cada decisión que tomas antes de empezar es una distracción menos durante el estudio.',
          pasos: ['Busca un sitio con buena luz y una silla cómoda.', 'Deja en la mesa solo lo que necesitas para esta sesión.', 'Pon el móvil en silencio y lejos de la vista.', 'Ten a mano agua y el material.', 'Deja a la vista tu meta de la sesión.'],
          prueba: 'Elige las opciones de tu espacio: la habitación cambia y el medidor te dice cuánto ayuda a concentrarte. Descarga tu lista para prepararlo en casa.',
          comprueba: [
            { tipo: 'varias', q: 'Marca lo que ayuda a concentrarte.', ops: ['Móvil en silencio y fuera de la vista', 'La tele encendida de fondo', 'Mesa con solo el material necesario', 'Buena luz'], ok: [0, 2, 3], fb: 'Menos estímulos que compitan por tu atención y buenas condiciones físicas.' }
          ]
        },
        {
          id: 'habitos', t: 'Autoevaluación de hábitos de concentración', tool: 'habitos', claves: 'habitos concentracion autoevaluacion cuestionario',
          consiste: 'Revisar con sinceridad tus hábitos antes y durante el estudio para descubrir qué ya haces bien y qué puedes probar.',
          sirve: 'No se trata de culparte: se trata de encontrar uno o dos cambios pequeños que te faciliten concentrarte.',
          pasos: ['Responde pensando en las últimas dos semanas.', 'No hay respuestas buenas ni malas.', 'Mira tus puntos fuertes: mantenlos.', 'Elige solo uno o dos cambios para probar esta semana.', 'Vuelve a hacer la autoevaluación dentro de un mes.'],
          prueba: 'Responde las diez preguntas. Recibirás un resumen con tus puntos fuertes y propuestas concretas, que puedes descargar.',
          comprueba: [
            { tipo: 'opcion', q: 'Después de la autoevaluación, ¿cuántos cambios conviene probar a la vez?', ops: ['Todos los que salgan', 'Uno o dos', 'Ninguno: basta con saberlo'], ok: 1, fb: 'Pocos cambios a la vez son más fáciles de convertir en hábito.' },
            { tipo: 'vf', q: 'Si te distraes a menudo es porque no tienes fuerza de voluntad.', ok: false, fb: 'Distraerse es normal. Preparar el entorno y trabajar en bloques ayuda mucho más que culparse.' }
          ]
        }
      ]
    },
    /* ================= BLOQUE 6 ================= */
    {
      n: 6, t: 'Descubre cómo estudias mejor', ic: 'compass', color: '#8C2A4E', etiquetas: ['Reflexión', 'Recomendaciones', 'Diario'],
      lema: 'Piensa sobre tu forma de estudiar y decide qué cambiar. Sin etiquetas.',
      intro: 'Aprender a aprender empieza por observarte: <b>planificar</b>, <b>comprobar cómo vas</b> y <b>ajustar</b>. Aquí no te vamos a decir que eres «visual» o «auditivo»: esas etiquetas no tienen respaldo científico. Lo útil es saber qué técnicas usas y cuáles te faltan.',
      tecnicas: [
        {
          id: 'reflexion', t: 'Cuestionario: ¿cómo estudias?', tool: 'reflexion', claves: 'cuestionario reflexion metacognicion recomendaciones',
          consiste: 'Responder con sinceridad unas preguntas sobre cómo estudias para descubrir qué haces bien y qué puedes mejorar. No es un test de personalidad: no te pone ninguna etiqueta.',
          sirve: 'Pensar sobre tu forma de aprender (metacognición) es el primer paso para regularte: planificar, controlar cómo vas y ajustar.',
          pasos: ['Responde pensando en cómo estudias de verdad, no en cómo te gustaría.', 'Lee tus resultados por áreas.', 'Elige una recomendación y pruébala una semana.', 'Observa si te funciona.', 'Repite el cuestionario más adelante.'],
          cuando: '¿Y los estilos de aprendizaje visual, auditivo o kinestésico? La investigación no ha encontrado que estudiar según un «estilo» mejore los resultados. Lo que funciona es elegir la técnica según el contenido y combinar palabras con imágenes.',
          prueba: 'Responde las doce preguntas. Recibirás recomendaciones personalizadas que enlazan con las técnicas de esta sección.',
          comprueba: [
            { tipo: 'vf', q: 'Conocer tu «estilo de aprendizaje» (visual, auditivo o kinestésico) te dice qué técnica usar.', ok: false, fb: 'No hay pruebas de que funcione. Elige la técnica según el contenido y combina palabras con imágenes.' },
            { tipo: 'opcion', q: '¿Qué es la metacognición?', ops: ['Memorizar más rápido', 'Pensar sobre tu forma de aprender para planificar, controlar y ajustar', 'Un tipo de inteligencia que se tiene o no se tiene'], ok: 1, fb: 'Es observar cómo aprendes para decidir qué cambiar.' }
          ]
        },
        {
          id: 'diario', t: 'Antes, durante y después: tu diario de estudio', tool: 'diario', claves: 'diario autorregulacion planificar evaluar prediccion',
          consiste: 'Antes de estudiar, fijas una meta y predices cuánto sabrás; después, compruebas con preguntas y comparas. Así ajustas tu forma de estudiar.',
          sirve: 'Muchas veces creemos que sabemos más de lo que sabemos. Comparar tu predicción con el resultado te ayuda a calibrar y a estudiar mejor.',
          pasos: ['Antes: meta concreta, técnica que usarás y tiempo.', 'Predice del 1 al 10 cuánto sabrás al terminar.', 'Durante: trabaja en bloques y apunta las distracciones.', 'Después: comprueba con preguntas y anota tu resultado real.', 'Compara predicción y resultado, y decide qué cambiar.'],
          prueba: 'Registra una sesión de estudio en dos momentos: antes y después. Se guarda en este dispositivo y puedes descargar tu diario.',
          comprueba: [
            { tipo: 'orden', q: 'Ordena los momentos de una sesión bien regulada.', items: ['Fijar una meta y predecir cuánto sabrás', 'Estudiar en bloques', 'Comprobar con preguntas sin mirar', 'Comparar predicción y resultado, y decidir qué cambiar'], fb: 'Antes, durante y después.' },
            { tipo: 'opcion', q: 'Predijiste un 8 y en las preguntas sacaste un 5. ¿Qué te indica?', ops: ['Que el examen será fácil', 'Que creías saber más de lo que sabías: ponte a prueba antes de darlo por sabido', 'Nada: las predicciones no sirven'], ok: 1, fb: 'Releer da sensación de saber. Las preguntas te muestran lo que sabes de verdad.' }
          ]
        }
      ]
    },
    /* ================= BLOQUE 7 ================= */
    {
      n: 7, t: 'Mitos del estudio', ic: 'myth', color: '#9A6200', etiquetas: ['Verdadero o falso', 'Situaciones reales'],
      lema: 'Releer, subrayar todo, darse un atracón… ¿funciona? Ponlo a prueba.',
      intro: 'Muchas costumbres de estudio parecen lógicas pero rinden poco. Otras, que parecen más incómodas, funcionan mejor. Aquí las ponemos a prueba con lo que dice la investigación.',
      tecnicas: [
        {
          id: 'mitos', t: 'Verdadero o falso: mitos del estudio', tool: 'mitos', claves: 'mitos verdadero falso releer subrayar atracon neuromitos',
          consiste: 'Afirmaciones frecuentes sobre cómo estudiar. Decide si son verdaderas o falsas y lee la explicación.',
          sirve: 'Saber qué funciona y qué no te ahorra horas de estudio poco eficaz.',
          pasos: ['Lee la afirmación.', 'Decide: ¿verdadero o falso?', 'Lee la explicación, aciertes o no.', 'Piensa si tú lo haces así.', 'Elige un mito que vayas a dejar de seguir.'],
          prueba: 'Juega en tres niveles. Cada respuesta tiene su explicación.',
          comprueba: [
            { tipo: 'opcion', q: '¿Por qué releer da la sensación de que ya te sabes un tema?', ops: ['Porque el texto te resulta familiar, aunque no sepas recordarlo', 'Porque releer es la técnica más eficaz', 'Porque el cerebro memoriza todo lo que lee dos veces'], ok: 0, fb: 'Reconocer no es recordar.' },
            { tipo: 'varias', q: 'Marca las dos afirmaciones que son mitos.', ops: ['Solo usamos el 10 % del cerebro', 'Dormir bien ayuda a la memoria', 'Hay que estudiar según tu estilo visual, auditivo o kinestésico', 'Repartir el estudio en varios días ayuda a recordar'], ok: [0, 2], fb: 'El 10 % del cerebro y los estilos de aprendizaje son neuromitos.' }
          ]
        },
        {
          id: 'situaciones', t: 'Reto: situaciones de la vida real', reto: true, retoT: 'Situaciones de la vida real', tool: 'situaciones', claves: 'situaciones decisiones razonamiento reto vida real',
          sub: 'Decide qué harías en situaciones habituales del estudio y descubre las consecuencias.',
          prueba: 'Lee cada situación y elige qué harías. Cada opción tiene consecuencias: piensa antes de decidir.'
        }
      ]
    }
  ];

  /* ---------- Juegos y retos ---------- */
  TE.juegos = [
    { id: 'escape', t: 'Escape room: la sala de estudio', d: 'Te has quedado en la sala de estudio y la puerta tiene un candado. Resuelve seis retos de técnicas de estudio para conseguir el código.', mec: 'Escape room isométrico', nivel: 'De fácil a difícil', ic: 'key', color: '#47308F', h: '#/tecnicas/juegos/escape', tool: 'escape', ancho: true },
    { id: 'cazad-j', t: 'Caza distracciones', d: 'Encuentra en la habitación de Leo lo que le roba la atención y elige cómo solucionarlo.', mec: 'Buscar en la escena', ic: 'eye', color: '#1D7A4B', h: '#/tecnicas/b/5/cazad' },
    { id: 'parejas-j', t: 'Parejas de conceptos', d: 'Juego de memoria con conceptos y definiciones de tus módulos.', mec: 'Memoria', nivel: '3 niveles', ic: 'cards', color: '#5E43B5', h: '#/tecnicas/b/2/parejas' },
    { id: 'memoria-j', t: 'Entrenador de memoria', d: 'Mira, oculta y recuerda. Cada nivel tiene más elementos y menos tiempo.', mec: 'Recordar sin mirar', nivel: '5 niveles', ic: 'brain', color: '#5E43B5', h: '#/tecnicas/b/2/recupera' },
    { id: 'pasos', t: 'Ordena los pasos', d: 'Pon en orden los pasos de varias técnicas: cada secuencia es más larga.', mec: 'Ordenar', nivel: '4 niveles', ic: 'list', color: '#0E7C86', h: '#/tecnicas/juegos/pasos', tool: 'pasos' },
    { id: 'semana-j', t: 'Organiza la semana de Iker', d: 'Coloca las tareas en el horario respetando plazos, descansos y repasos.', mec: 'Organizar el tiempo', nivel: '2 niveles', ic: 'calendar', color: '#2F6FDB', h: '#/tecnicas/b/1/semana' },
    { id: 'temas-j', t: 'Reparte varios temas', d: 'Cuatro unidades, seis días y unas reglas basadas en lo que funciona.', mec: 'Organizar el tiempo', ic: 'calendar', color: '#B8401A', h: '#/tecnicas/b/4/variostemas' },
    { id: 'elige-j', t: '¿Qué técnica uso?', d: 'Doce situaciones para elegir la mejor forma de organizar la información.', mec: 'Clasificar y razonar', nivel: '3 niveles', ic: 'map', color: '#0E7C86', h: '#/tecnicas/b/3/elige' },
    { id: 'errores-j', t: 'Caza el error', d: 'Encuentra los errores en el plan de estudio y en el examen de Dani, y corrígelos.', mec: 'Detectar errores', nivel: '2 niveles', ic: 'pencil', color: '#B8401A', h: '#/tecnicas/b/4/errores' },
    { id: 'situaciones-j', t: 'Situaciones de la vida real', d: '¿Qué harías? Decisiones de todos los días y sus consecuencias.', mec: 'Decidir', ic: 'chat', color: '#9A6200', h: '#/tecnicas/b/7/situaciones' },
    { id: 'mitos-j', t: 'Mitos del estudio', d: 'Verdadero o falso con explicaciones basadas en la investigación.', mec: 'Verdadero o falso', nivel: '3 niveles', ic: 'myth', color: '#9A6200', h: '#/tecnicas/b/7/mitos' },
    { id: 'simulacro-j', t: 'Simulacro de examen', d: 'Siete tipos de preguntas, tiempo opcional y un informe de errores al final.', mec: 'Simulación de examen', ic: 'exam', color: '#B8401A', h: '#/tecnicas/b/4/simulacro' }
  ];

  /* ---------- Fuentes ---------- */
  TE.fuentes = [
    { a: 'Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J. y Willingham, D. T. (2013).', t: 'Improving students’ learning with effective learning techniques. Psychological Science in the Public Interest, 14(1), 4-58.', u: 'https://doi.org/10.1177/1529100612453266', d: 'Revisión de diez técnicas: la práctica con preguntas y el repaso espaciado son las de mayor utilidad; releer y subrayar, de las de menor.' },
    { a: 'Roediger, H. L. y Karpicke, J. D. (2006).', t: 'Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249-255.', u: 'https://doi.org/10.1111/j.1467-9280.2006.01693.x', d: 'Práctica de recuperación: intentar recordar mejora el recuerdo a largo plazo más que volver a estudiar.' },
    { a: 'Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T. y Rohrer, D. (2006).', t: 'Distributed practice in verbal recall tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3), 354-380.', u: 'https://doi.org/10.1037/0033-2909.132.3.354', d: 'Repartir el estudio en varias sesiones mejora el recuerdo frente a concentrarlo.' },
    { a: 'Bisra, K., Liu, Q., Nesbit, J. C., Salimi, F. y Winne, P. H. (2018).', t: 'Inducing self-explanation: A meta-analysis. Educational Psychology Review, 30(3), 703-725.', u: 'https://doi.org/10.1007/s10648-018-9434-x', d: 'Explicarse a uno mismo lo que se aprende mejora la comprensión.' },
    { a: 'Nesbit, J. C. y Adesope, O. O. (2006).', t: 'Learning with concept and knowledge maps: A meta-analysis. Review of Educational Research, 76(3), 413-448.', u: 'https://doi.org/10.3102/00346543076003413', d: 'Construir y estudiar mapas conceptuales ayuda a retener información.' },
    { a: 'Zimmerman, B. J. (2002).', t: 'Becoming a self-regulated learner: An overview. Theory Into Practice, 41(2), 64-70.', u: 'https://doi.org/10.1207/s15430421tip4102_2', d: 'Autorregulación: planificar, supervisar y reflexionar sobre el propio aprendizaje.' },
    { a: 'Education Endowment Foundation (2025).', t: 'Metacognition and self-regulated learning. Guidance report (2.ª ed.).', u: 'https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/metacognition', d: 'Recomendaciones para enseñar a planificar, supervisar y evaluar el propio aprendizaje.' },
    { a: 'Pashler, H., McDaniel, M., Rohrer, D. y Bjork, R. (2008).', t: 'Learning styles: Concepts and evidence. Psychological Science in the Public Interest, 9(3), 105-119.', u: 'https://doi.org/10.1111/j.1539-6053.2009.01038.x', d: 'No hay pruebas sólidas de que adaptar la enseñanza a un «estilo de aprendizaje» mejore los resultados.' },
    { a: 'Dekker, S., Lee, N. C., Howard-Jones, P. y Jolles, J. (2012).', t: 'Neuromyths in education: Prevalence and predictors of misconceptions among teachers. Frontiers in Psychology, 3, 429.', u: 'https://doi.org/10.3389/fpsyg.2012.00429', d: 'Neuromitos frecuentes, como el del 10 % del cerebro o los estilos de aprendizaje.' },
    { a: 'Diekelmann, S. y Born, J. (2010).', t: 'The memory function of sleep. Nature Reviews Neuroscience, 11(2), 114-126.', u: 'https://doi.org/10.1038/nrn2762', d: 'El sueño ayuda a consolidar lo aprendido.' },
    { a: 'Rubinstein, J. S., Meyer, D. E. y Evans, J. E. (2001).', t: 'Executive control of cognitive processes in task switching. Journal of Experimental Psychology: Human Perception and Performance, 27(4), 763-797.', u: 'https://doi.org/10.1037/0096-1523.27.4.763', d: 'Cambiar de una tarea a otra tiene un coste de tiempo y de errores.' }
  ];
})();
