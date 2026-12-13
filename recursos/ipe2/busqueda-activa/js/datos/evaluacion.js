/* Evaluación inicial («Punto de partida») y caso final («Tu primera semana buscando empleo»). Situaciones originales. */
(function () {
  'use strict';
  var D = BAE.datos;

  D.inicial = {
    intro: 'Diez situaciones reales de búsqueda de empleo, una por cada módulo. No es un examen y no cuenta para nota: sirve para que veas qué dominas ya y por dónde te conviene empezar. Al terminar verás tu mapa de partida.',
    items: [
      { area: 'auto', tipo: 'elige', q: 'En una ficha de orientación te piden tus tres puntos fuertes para el empleo. ¿Qué escribes?',
        opciones: [
          { t: 'Atención a las personas (la practiqué cuatro meses en la formación en empresa), manejo de la hoja de cálculo y puntualidad: no falté ni un día en el curso.', ok: true, fb: 'Competencias concretas y, cada una, con una prueba.' },
          { t: 'Responsable, trabajador y buen compañero.', fb: 'Son adjetivos que escribe casi todo el mundo; sin una prueba no te diferencian.' },
          { t: 'Lo dejo en blanco y le pregunto a mi tutor qué pongo.', fb: 'Tu tutor puede ayudarte, pero nadie te conoce mejor que tú: empieza por pensar en lo que has hecho.' }] },
      { area: 'mercado', tipo: 'motivo', q: 'Un amigo termina un ciclo de Sanidad y quiere saber qué ocupaciones de su familia profesional se contratan más en su provincia. ¿Dónde le dices que mire?',
        opciones: [
          { t: 'En los informes del mercado de trabajo que publica el SEPE.', ok: true, fb: 'Es una fuente oficial con datos de contratación por territorio y ocupación.' },
          { t: 'En lo que comenta la gente en un foro de empleo.', fb: 'Puede dar pistas, pero son opiniones sin datos contrastados.' },
          { t: 'En el vídeo de un influencer que dice qué trabajos «tienen futuro».', fb: 'No sabes de dónde salen sus afirmaciones.' }],
        motivos: [{ t: 'Porque son datos oficiales y actualizados, no opiniones.', ok: true, fb: 'Exacto: contrasta siempre con fuentes oficiales.' }, { t: 'Porque es lo más rápido de consultar.', fb: 'La rapidez no garantiza que la información sea fiable.' }, { t: 'Porque todo lo que sale en internet es verdad.', fb: 'Ni mucho menos: comprueba la fuente.' }] },
      { area: 'canales', tipo: 'clasifica', q: '¿Mercado visible (ofertas publicadas) u oculto (puestos que se cubren sin publicarse)?', cats: ['Visible', 'Oculto'],
        items: [
          { t: 'Una oferta en un portal de empleo.', c: 0, fb: 'Publicada y abierta a cualquiera.' },
          { t: 'Contarle a tu tutora de prácticas que estás buscando.', c: 1, fb: 'La red de contactos activa oportunidades que no se publican.' },
          { t: 'Llevar tu CV a una empresa que no ha publicado ofertas.', c: 1, fb: 'Autocandidatura: te adelantas a la vacante.' },
          { t: 'Una oferta en la web del servicio público de empleo.', c: 0, fb: 'Es una oferta publicada.' }] },
      { area: 'ofertas', tipo: 'detecta', q: 'Marca lo que te haría desconfiar en este anuncio.', marco: 'Anuncio visto en una red social',
        frases: [
          { t: 'Se busca auxiliar administrativo para oficina en el centro.', fb: 'Dato normal de una oferta.' },
          { t: 'Imprescindible chica joven y de buena presencia.', mal: true, fb: 'Exigir un sexo o una edad sin justificación es discriminatorio.' },
          { t: 'Antes de empezar debes pagar 60 € por el curso de formación.', mal: true, fb: 'Pedir dinero para acceder a un empleo es una señal clara de fraude.' },
          { t: 'Jornada completa de lunes a viernes.', fb: 'Condición concreta: es buena señal.' },
          { t: 'Escríbenos solo por mensajería y no preguntes por la empresa.', mal: true, fb: 'Una empresa real se identifica y tiene canales de contacto verificables.' }] },
      { area: 'cv', tipo: 'vf', q: '¿Verdadero o falso?',
        items: [
          { t: 'Un mismo CV, sin cambios, sirve igual para todas las ofertas.', v: false, fb: 'Adaptarlo a cada oferta aumenta mucho sus posibilidades.' },
          { t: 'La formación en empresa del ciclo se puede incluir en el CV como experiencia formativa.', v: true, fb: 'Es experiencia real en un puesto, aunque no sea un empleo.' },
          { t: 'Es obligatorio poner una fotografía en el CV.', v: false, fb: 'No hay ninguna norma que lo obligue; es una decisión tuya.' }] },
      { area: 'carta', tipo: 'elige', q: '¿Qué primera frase de una carta de presentación engancha más?',
        opciones: [
          { t: '«En mis prácticas en una residencia aprendí a acompañar a personas mayores con paciencia; por eso me ha ilusionado su oferta de auxiliar en la Residencia Alcorón.»', ok: true, fb: 'Conecta una experiencia concreta con la empresa y el puesto.' },
          { t: '«Me dirijo a ustedes para presentar mi candidatura al puesto que ofertan.»', fb: 'Correcta, pero es la frase que usa casi todo el mundo.' },
          { t: '«Necesito este trabajo urgentemente.»', fb: 'Habla de tu necesidad, no de lo que aportas.' }] },
      { area: 'digital', tipo: 'elige', q: 'Vas a empezar a enviar candidaturas. ¿Qué haces con tu presencia en internet?',
        opciones: [
          { t: 'Busco mi nombre en internet, reviso la privacidad de mis redes y actualizo un perfil profesional coherente con mi CV.', ok: true, fb: 'Las empresas pueden buscarte: conviene que encuentren algo que sume.' },
          { t: 'Nada: mis redes son personales y no tienen que ver con el trabajo.', fb: 'Son personales, pero lo que es público puede verlo cualquiera.' },
          { t: 'Borro todas mis redes para no tener problemas.', fb: 'No hace falta desaparecer: basta con revisar lo público y cuidar tu perfil profesional.' }] },
      { area: 'seleccion', tipo: 'relaciona', q: 'Relaciona cada prueba de selección con lo que suele valorar.',
        pares: [
          ['Test psicotécnico', 'Aptitudes como el razonamiento o la atención', 'Mide capacidades con ejercicios cronometrados.'],
          ['Dinámica de grupo', 'Cómo te relacionas y trabajas con otras personas', 'Se observan comunicación, liderazgo y cooperación.'],
          ['Prueba profesional', 'Si sabes hacer las tareas del puesto', 'Una tarea real o simulada del trabajo.'],
          ['Entrevista por competencias', 'Cómo actuaste en situaciones reales', 'Te piden ejemplos concretos.']] },
      { area: 'entrevista', tipo: 'elige', q: 'Te preguntan en una entrevista: «Cuéntame una vez que trabajaste en equipo». ¿Qué respuesta convence más?',
        opciones: [
          { t: '«En el proyecto final del ciclo, éramos cuatro. Yo organicé las tareas en un calendario compartido y revisé el trabajo de todos antes de entregar. Lo presentamos a tiempo y sacamos la mejor nota del grupo.»', ok: true, fb: 'Situación, lo que hizo y el resultado: es una respuesta completa.' },
          { t: '«Se me da genial trabajar en equipo, me adapto a todo.»', fb: 'Afirma, pero no demuestra nada.' },
          { t: '«En clase hacíamos muchos trabajos en grupo.»', fb: 'Demasiado general: falta qué hiciste tú y cómo salió.' }] },
      { area: 'plan', tipo: 'motivo', q: 'Llevas un mes enviando candidaturas y nadie te llama. ¿Qué haces primero?',
        opciones: [
          { t: 'Reviso si mi CV y mi carta están adaptados a cada oferta y si cumplo los requisitos.', ok: true, fb: 'Si no te llaman, el atasco suele estar en los documentos o en la elección de ofertas.' },
          { t: 'Envío el doble de candidaturas, iguales que las anteriores.', fb: 'Más de lo mismo suele dar el mismo resultado.' },
          { t: 'Dejo de buscar hasta dentro de unos meses.', fb: 'Parar no soluciona el problema; ajustar la estrategia, sí.' }],
        motivos: [{ t: 'Porque los resultados indican dónde está el problema y hay que ajustar el plan.', ok: true, fb: 'Exacto: es la mejora continua del módulo 10.' }, { t: 'Porque es cuestión de suerte.', fb: 'Hay factores que no controlas, pero muchos sí.' }, { t: 'Porque no hay trabajo.', fb: 'Antes de concluirlo, revisa lo que depende de ti.' }] }]
  };

  D.casoFinal = {
    t: 'Tu primera semana buscando empleo', quien: 'tu',
    intro: '<p>Acabas de terminar el <b>ciclo de grado superior de Administración y Finanzas</b>. Hiciste la formación en empresa en una gestoría, tienes un nivel B1 de inglés y no tienes carné de conducir. Buscas un puesto de <b>administrativo/a</b> en tu ciudad o alrededores.</p><p>Esta semana vas a poner en práctica todo lo que has aprendido. Cada día, una decisión.</p>',
    items: [
      { tipo: 'motivo', etq: 'Lunes · canales', q: 'Tienes ocho horas esta semana. ¿Cómo empiezas?',
        opciones: [
          { t: 'Actualizo mi demanda en el servicio público de empleo, configuro alertas en dos portales, escribo a mi tutora de la gestoría y hago una lista de diez asesorías y empresas de la zona.', ok: true, fb: 'Combinas mercado visible y oculto desde el primer día.' },
          { t: 'Me apunto a todas las ofertas de administración del portal más grande.', fb: 'Un solo canal y sin adaptar: dejas fuera muchas oportunidades.' },
          { t: 'Espero a que el servicio público de empleo me llame.', fb: 'Es un canal útil, pero la búsqueda activa depende de ti.' }],
        motivos: [{ t: 'Porque combinar canales cubre más oportunidades, también las que no se publican.', ok: true, fb: 'Exacto.' }, { t: 'Porque cuantas más ofertas, mejor.', fb: 'La cantidad sin estrategia rinde poco.' }, { t: 'Porque así hago lo mínimo.', fb: 'No es lo que buscamos.' }] },
      { tipo: 'clasifica', etq: 'Martes · la oferta', ctx: '<div class="offer"><b>Administrativo/a contable · Asesoría Merino y Paredes</b><br>Requisitos: Técnico Superior en Administración y Finanzas. Manejo de hoja de cálculo. Se valorará experiencia en programas de contabilidad e inglés.<br>Ofrecemos: contrato y salario según convenio. Jornada de mañana.<br>Envía tu CV a la dirección de empleo de nuestra web.</div>',
        q: 'Compara cada punto de la oferta con tu perfil.', cats: ['Lo cumplo', 'Valorable: puedo destacarlo', 'Señal de alerta'],
        items: [
          { t: 'Técnico Superior en Administración y Finanzas.', c: 0, fb: 'Es tu título: requisito cumplido.' },
          { t: 'Manejo de hoja de cálculo.', c: 0, fb: 'Lo trabajaste en el ciclo y en la gestoría: menciónalo con un ejemplo.' },
          { t: 'Experiencia en programas de contabilidad.', c: 1, fb: 'No es obligatorio; si los usaste en la gestoría, destácalo.' },
          { t: 'Inglés.', c: 1, fb: 'Tienes un B1: indícalo con su nivel.' },
          { t: 'Contrato y salario según convenio, jornada de mañana.', c: 0, fb: 'Condiciones claras: no hay señales de alerta en esta oferta.' }] },
      { tipo: 'detecta', etq: 'Miércoles · tu CV', q: 'Antes de enviarlo, revisas tu CV. Marca lo que debes corregir.', marco: 'Tu currículum (borrador)',
        frases: [
          { t: 'Correo: reinadelasfiestas2005@…', mal: true, fb: 'Usa un correo profesional con tu nombre.' },
          { t: 'Técnico Superior en Administración y Finanzas, IES Reyes de España (Linares).', fb: 'Correcto: título y centro.' },
          { t: 'Experiencia: «Prácticas».', mal: true, fb: 'Detalla dónde, cuánto tiempo y qué tareas hiciste en la gestoría.' },
          { t: 'Idiomas: inglés, nivel B1 (MCER).', fb: 'Correcto y concreto.' },
          { t: 'Perfil: «Soy una persona muy trabajadora y responsable».', mal: true, fb: 'Frase vacía: cámbiala por lo que sabes hacer y una prueba.' },
          { t: 'Carné de conducir: B.', mal: true, fb: '¡No lo tienes! Nunca pongas en el CV algo que no es verdad.' }] },
      { tipo: 'elige', etq: 'Jueves · el envío', q: '¿Cómo envías tu candidatura a la asesoría?',
        opciones: [
          { t: 'Desde mi correo profesional, con el asunto «Candidatura: Administrativo/a contable», un mensaje breve y el CV y la carta adaptados en PDF con mi nombre.', ok: true, fb: 'Todo lo necesario y nada que sobre.' },
          { t: 'Sin asunto ni mensaje, solo con el CV adjunto.', fb: 'Un correo vacío parece descuidado y puede perderse.' },
          { t: 'Con el CV en un archivo editable llamado «cv_final_definitivo2».', fb: 'Usa PDF y un nombre profesional.' }] },
      { tipo: 'escribe', etq: 'Viernes · la entrevista', q: 'Te llaman de la asesoría para una entrevista. Te preguntan: «¿Por qué quieres trabajar con nosotros?». Escribe tu respuesta.',
        pistas: 'Usa algo que sepas de la asesoría y conéctalo con tu experiencia y con lo que quieres aprender.',
        checks: [{ re: 'asesoria|empresa|vuestr|su (empresa|asesoria|equipo)|clientes|contabilidad', si: 'Hablas de la empresa y del puesto.', no: 'Menciona algo concreto de la asesoría o del puesto.' }, { re: 'practicas|gestoria|formacion en empresa|ciclo|aprendi', si: 'Lo conectas con tu experiencia.', no: 'Conéctalo con tu formación en empresa.' }],
        modelo: '«Porque llevan la contabilidad de muchos pequeños negocios de la zona, que es justo lo que más me gustó de mis prácticas en una gestoría: allí registraba facturas y preparaba la documentación trimestral. Quiero seguir aprendiendo en ese tipo de trabajo y creo que puedo aportar desde el primer día.»' },
      { tipo: 'elige', multi: true, etq: 'Sábado · revisas el plan', ctx: '<b>Tus indicadores de la semana:</b> 6 candidaturas enviadas (2 adaptadas), 1 respuesta, 1 entrevista conseguida gracias a tu tutora, 0 visitas a empresas.',
        q: '¿Qué ajustes haces para la próxima semana?',
        opciones: [
          { t: 'Adaptar todas las candidaturas, aunque envíe menos.', ok: true, fb: 'Solo dos de seis estaban adaptadas: es el primer ajuste.' },
          { t: 'Dedicar un rato a visitar o escribir a empresas de mi lista.', ok: true, fb: 'El mercado oculto ya te ha dado una entrevista: actívalo más.' },
          { t: 'Dejar de escribir a mi red, porque ya me consiguió una entrevista.', ok: false, fb: 'Al contrario: es el canal que mejor te ha funcionado.' },
          { t: 'Duplicar los envíos en portales sin cambiar nada.', ok: false, fb: 'Repetir lo que no funciona no mejora los resultados.' }] }]
  };
})();
