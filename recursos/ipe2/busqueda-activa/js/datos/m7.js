/* Módulo 7 · Identidad digital y marca personal */
BAE.mod({
  n: 7, bloque: 2, escena: 'm7', min: 55, ce: ['d'], piezas: [6],
  titulo: 'Identidad digital y marca personal', corto: 'Identidad digital', lema: 'Antes de conocerte, te buscan.',
  desc: 'Huella y reputación digital, marca personal, privacidad, perfil profesional y red de contactos.', act: 'Scroll de reclutador',
  arranque: {
    quien: 'malak', capT: 'lo que dice internet de ti',
    html: '<p>Antes de llamar a Malak para una entrevista, la responsable de selección escribió su nombre en un buscador. Encontró su perfil profesional con tres proyectos, un artículo suyo sobre accesibilidad en un blog de su instituto… y una cuenta pública de hace años con comentarios de mal gusto sobre un antiguo profesor.</p><p>Malak ni se acordaba de esa cuenta.</p>',
    q: 'Si alguien buscara tu nombre ahora mismo, ¿qué encontraría? ¿Te ayudaría a conseguir un empleo?',
    capsula: [
      { pic: 'esc:m7', t: 'Tu identidad digital es la imagen de ti que se forma con todo lo que hay en internet: lo que publicas tú y lo que publican otros.' },
      { pic: 'info:huella', t: 'Cada publicación, comentario, foto o «me gusta» deja huella. Y esa huella no siempre se borra.' },
      { pic: 'av:rrhh', t: 'Muchas personas que seleccionan buscan el nombre de los candidatos en internet antes de llamarles.' },
      { pic: 'av:malak', t: 'La buena noticia: puedes gestionar tu huella y construir una marca personal que hable bien de ti.' },
      { pic: 'esc:m7', t: 'En este módulo analizarás cinco perfiles como si fueras reclutador y crearás tu perfil profesional digital: la pieza 6.' }]
  },
  objetivos: [
    'Explicar qué son la identidad, la huella y la reputación digital, y cómo influyen en tu empleabilidad.',
    'Revisar y gestionar tu huella digital y la privacidad de tus redes.',
    'Conocer tus derechos sobre tus datos personales en internet.',
    'Definir tu marca personal: qué te diferencia y qué aportas.',
    'Crear un perfil profesional digital eficaz y empezar a construir tu red de contactos.'],
  aprende: [
    { t: 'Identidad, huella y reputación digital', fig: 'info:huella', cap: 'Huella activa y pasiva: lo que publicas y lo que otros publican de ti.',
      html: '<p>Tu <b>identidad digital</b> es el conjunto de información sobre ti que existe en internet. Se forma con dos tipos de rastro:</p><ul><li><b>Huella activa:</b> lo que publicas tú: fotos, comentarios, vídeos, perfiles, reseñas.</li><li><b>Huella pasiva:</b> lo que otros publican de ti (etiquetas, fotos de grupo, noticias) y los datos que dejas sin darte cuenta al navegar o usar aplicaciones.</li></ul><p>La <b>reputación digital</b> es la opinión que los demás se forman de ti a partir de esa información. No la controlas del todo, pero sí puedes influir mucho en ella.</p><p>Lo que se publica en internet puede copiarse, reenviarse y quedar guardado aunque lo borres. Por eso conviene pensar antes de publicar.</p>' },
    { t: 'Redes sociales y empleabilidad',
      html: '<p>Hoy es frecuente que quien selecciona busque el nombre de los candidatos en internet y revise sus perfiles públicos. No es una norma ni lo hacen todas las empresas, pero conviene contar con ello.</p><p>Lo que <b>resta</b>: insultos o comentarios ofensivos, contenido violento o discriminatorio, críticas a empresas o jefes, fotos que no querrías que viera tu futura empresa, información confidencial de un empleo anterior.</p><p>Lo que <b>suma</b>: un perfil profesional completo, proyectos y trabajos que muestran lo que sabes hacer, participación respetuosa en temas de tu sector, recomendaciones de profesores o tutores.</p><p>No se trata de desaparecer de internet: se trata de que lo que se encuentre de ti sea coherente con la profesional o el profesional que quieres ser.</p>' },
    { t: 'Privacidad y protección de datos',
      html: '<p>Tienes derecho a decidir quién ve tu información. Algunas medidas básicas:</p><ul><li>Configura la <b>privacidad</b> de tus redes personales: quién ve tus publicaciones, quién puede etiquetarte, si tu perfil aparece en buscadores.</li><li>Revisa las <b>publicaciones antiguas</b> y las etiquetas.</li><li>No publiques datos sensibles: dirección, documentos, ubicación en tiempo real.</li><li>Usa contraseñas distintas y robustas y activa la verificación en dos pasos.</li></ul><p>La ley española de protección de datos reconoce el <b>derecho al olvido</b> en buscadores (que se eliminen de los resultados enlaces con información tuya inadecuada, inexacta o no actualizada) y en redes sociales (que se supriman los datos que facilitaste para su publicación). La Agencia Española de Protección de Datos explica cómo ejercerlos.</p>',
      rig: { tipo: 'norma', x: 'La LOPDGDD reconoce el derecho al olvido en búsquedas de internet y en servicios de redes sociales.', f: [{ t: 'LOPDGDD (BOE)', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673' }, { t: 'AEPD · guías', u: 'https://www.aepd.es/guias-y-herramientas/guias' }, { t: 'INCIBE · ciudadanía', u: 'https://www.incibe.es/ciudadania' }] } },
    { t: 'Haz tu propia auditoría',
      html: '<p>Una vez al trimestre, haz esta revisión:</p><ol><li><b>Busca tu nombre</b> (con y sin apellidos, entre comillas) en un buscador, también en imágenes y vídeos. Prueba en una ventana privada para ver lo que ve cualquiera.</li><li><b>Revisa tus redes</b>: perfiles públicos, fotos, publicaciones antiguas, etiquetas.</li><li><b>Decide</b>: lo que no quieres que se vea, ocúltalo, bórralo o pide que lo retiren; lo que habla bien de ti, hazlo visible.</li><li><b>Separa</b> tu vida personal de tu presencia profesional si te sientes más cómodo así.</li></ol><p>Si alguien publica información tuya sin permiso o se hace pasar por ti, puedes pedir ayuda a la línea 017 de INCIBE.</p>',
      rig: { tipo: 'recom', x: 'INCIBE ofrece una línea gratuita de ayuda en ciberseguridad (017).', f: [{ t: 'INCIBE · 017', u: 'https://www.incibe.es/linea-de-ayuda-en-ciberseguridad' }] } },
    { t: 'Marca personal',
      html: '<p>La <b>marca personal</b> es la idea que los demás tienen de ti como profesional: qué haces bien, cómo trabajas, qué te diferencia. Todo el mundo tiene una, la cuide o no; la pregunta es si la gestionas tú.</p><p>Construirla es responder con claridad a tres preguntas, que ya empezaste a contestar en el módulo 1:</p><ul><li><b>¿Qué sé hacer?</b> Tus competencias, con pruebas.</li><li><b>¿Qué me diferencia?</b> Una especialidad, una combinación poco habitual, un valor que se nota en tu trabajo.</li><li><b>¿A quién le aporto valor?</b> Qué tipo de empresa o de cliente necesita lo que ofreces.</li></ul><p>Y después, ser <b>coherente</b>: que tu CV, tu carta, tus redes y tu forma de comportarte cuenten la misma historia. La marca personal no es aparentar: es mostrar lo que eres y lo que haces.</p>' },
    { t: 'Tu perfil profesional digital',
      html: '<p>Las redes profesionales, como LinkedIn, funcionan como un CV vivo y un espacio para conectar con empresas y profesionales. Un perfil eficaz tiene:</p><ul><li><b>Foto</b> reconocible y adecuada, y una imagen de fondo sencilla.</li><li><b>Titular:</b> no solo «Estudiante»: tu perfil y lo que aportas. «Técnica en Cuidados Auxiliares de Enfermería · Atención a personas mayores · Movilización segura».</li><li><b>Extracto:</b> tu perfil profesional en primera persona, más cercano que en el CV.</li><li><b>Experiencia y formación</b> coherentes con tu CV, con logros.</li><li><b>Aptitudes:</b> las que pide tu sector, con las palabras que usan las ofertas.</li><li><b>Proyectos</b>, certificados y recomendaciones.</li></ul><p>Revisa la configuración: qué es público, si quieres que las empresas sepan que buscas empleo y qué notificaciones envías a tus contactos cuando actualizas el perfil.</p>' },
    { t: 'Networking digital: construir tu red',
      html: '<p>Una red profesional no se mide por el número de contactos, sino por su <b>calidad</b>: personas de tu sector con las que tienes alguna relación.</p><ul><li>Empieza por quien ya conoces: profesorado, compañeros, tutores de prácticas, antiguos jefes.</li><li>Sigue a las empresas que te interesan y a profesionales de tu sector.</li><li>Cuando pidas conectar con alguien, <b>personaliza el mensaje</b>: quién eres, por qué le escribes y qué te interesa. Breve y sin pedir trabajo en la primera línea.</li><li>Participa con respeto: comenta, comparte algo útil, felicita un logro.</li><li>Da antes de pedir: una red funciona en las dos direcciones.</li></ul>',
      piensa: { q: '¿Qué escribirías para conectar con alguien que trabaja en la empresa donde te gustaría entrar?', a: 'Algo breve y honesto: «Hola, Ana. Soy técnico en Electromecánica y he visto que trabajas en el taller de una empresa de autobuses de la provincia. Me interesa mucho ese tipo de mantenimiento; me encantaría seguir tu trabajo. Gracias».' } },
    { t: 'Comportamiento digital responsable',
      html: '<p>Tu comportamiento en internet también es parte de tu marca:</p><ul><li><b>Respeta</b> a los demás: lo que no dirías en persona, no lo escribas.</li><li><b>No publiques</b> fotos ni datos de otras personas sin su permiso, y menos de menores, pacientes, clientes o compañeros de trabajo.</li><li>Cuida la <b>confidencialidad</b>: lo que ves en tus prácticas o en tu trabajo (datos de pacientes, clientes, proyectos) no se publica.</li><li><b>Comprueba</b> antes de compartir: no difundas bulos.</li><li>Recuerda que las capturas de pantalla existen: los mensajes «privados» pueden dejar de serlo.</li></ul><p>En sectores como la sanidad o la atención a personas, publicar una foto en el trabajo puede vulnerar la intimidad de otras personas y tener consecuencias graves.</p>' }],
  esquema: {
    t: 'Tu huella digital', info: 'huella',
    pie: 'Tu reputación digital se forma con lo que publicas tú y con lo que otros publican de ti. Gestionarla es revisar, proteger y mostrar lo mejor de tu perfil profesional.',
    lectura: ['Huella activa: lo que publicas (perfiles, fotos, comentarios, proyectos).', 'Huella pasiva: lo que otros publican de ti y los datos que dejas al navegar.', 'Reputación: la opinión que se forma quien te busca.', 'Gestión: auditar, configurar la privacidad, ejercer tus derechos y crear presencia profesional.']
  },
  ejemplos: [
    { quien: 'malak', t: 'Malak limpia y construye', html: '<p>Malak cerró su antigua cuenta, pidió al buscador que dejara de mostrar un enlace a ella y dedicó una tarde a su perfil profesional: titular claro, extracto, tres proyectos con enlace y una recomendación de su tutora de prácticas.</p>' },
    { quien: 'lucia', t: 'Lucía y la foto de la residencia', html: '<p>Durante sus prácticas, a Lucía le apeteció subir una foto de la fiesta de cumpleaños de una residente. Se acordó de lo que había aprendido: era la imagen de una persona mayor, en un centro sanitario, sin su permiso. No la publicó.</p>' },
    { quien: 'javier', t: 'El titular de Javier', html: '<p>Javier creó su perfil profesional para su nueva etapa.</p>', ab: ['«Javier Soto · Buscando trabajo»', '«Ayudante de cocina · Técnico en Cocina y Gastronomía · Experiencia en entornos de alta exigencia y seguridad»'] }],
  practica: {
    intro: 'Tres situaciones sobre tu huella digital.',
    items: [
      { tipo: 'clasifica', q: '¿Huella activa o pasiva?', cats: ['Activa', 'Pasiva'],
        items: [
          { t: 'Una reseña que escribiste de un restaurante.', c: 0, fb: 'La publicaste tú.' },
          { t: 'Una foto de un partido en la que te etiquetó un amigo.', c: 1, fb: 'La publicó otra persona.' },
          { t: 'Tu perfil en una red profesional.', c: 0, fb: 'Lo creaste tú.' },
          { t: 'Una noticia del periódico local sobre tu equipo de fútbol, con tu nombre.', c: 1, fb: 'La publicó un medio.' },
          { t: 'Los datos de navegación que recogen las páginas que visitas.', c: 1, fb: 'Los dejas sin publicarlos activamente.' }] },
      { tipo: 'motivo', q: 'Iván encuentra al buscar su nombre un enlace a una lista antigua de una competición deportiva con datos suyos ya desactualizados. ¿Qué puede hacer?',
        opciones: [
          { t: 'Pedir al buscador que deje de mostrar ese enlace en los resultados de su nombre.', ok: true, fb: 'Es el derecho al olvido en búsquedas de internet.' },
          { t: 'Nada: lo que está en internet no se puede quitar nunca.', fb: 'No siempre se puede borrar del todo, pero hay derechos y herramientas para limitarlo.' },
          { t: 'Crear otra cuenta con su nombre para tapar el resultado.', fb: 'No resuelve el problema y puede confundir.' }],
        motivos: [
          { t: 'La ley reconoce el derecho a que se eliminen de los resultados enlaces con información inadecuada, inexacta o no actualizada.', ok: true, fb: 'Así lo recoge la Ley Orgánica de Protección de Datos.' },
          { t: 'Porque los buscadores borran todo lo que se les pide.', fb: 'Valoran cada caso según los criterios de la ley.' },
          { t: 'Porque es menor de edad.', fb: 'El derecho no depende de la edad.' }] },
      { tipo: 'detecta', q: '¿Qué publicaciones de este perfil personal le pueden restar ante una empresa?', marco: 'Perfil público de Javier',
        frases: [
          { t: 'Foto de un plato que preparó en sus prácticas, con la explicación de la receta.', fb: 'Suma: muestra su trabajo.' },
          { t: 'Comentario: «Mi antiguo encargado es un inútil, no sé cómo no han cerrado la obra».', mal: true, fb: 'Criticar a antiguos jefes resta: la empresa piensa que podría hacerlo de ella.' },
          { t: 'Vídeo de una fiesta de madrugada con imágenes de otras personas sin su permiso.', mal: true, fb: 'Resta, y además publica imágenes de otros sin permiso.' },
          { t: 'Publicación compartiendo un curso de manipulación de alimentos que terminó.', fb: 'Suma.' },
          { t: 'Foto de la cocina del restaurante de prácticas con la carta y los proveedores a la vista.', mal: true, fb: 'Puede revelar información interna de la empresa: confidencialidad.' }] }]
  },
  actividad: {
    intro: 'Primero te pones en la piel de quien selecciona: revisas cinco perfiles y decides. Después creas tu perfil profesional digital y tu primer mensaje de contacto (pieza 6).',
    partes: [{ tipo: 'scroll', t: 'Scroll de reclutador' }, { tipo: 'perfildigital', t: 'Tu perfil profesional' }]
  },
  sintesis: {
    ideas: [
      { ic: 'eye', t: 'Tu identidad digital es <b>lo que se encuentra de ti</b>: huella activa y pasiva.' },
      { ic: 'search', t: '<b>Audita</b> tu nombre en buscadores y tus redes con regularidad.' },
      { ic: 'shield', t: '<b>Privacidad</b> configurada, contraseñas robustas y verificación en dos pasos. Tienes <b>derecho al olvido</b>.' },
      { ic: 'star', t: 'Marca personal: <b>qué sabes hacer, qué te diferencia y a quién aportas</b>, con coherencia.' },
      { ic: 'user', t: 'Perfil profesional: <b>titular, extracto, aptitudes y proyectos</b> coherentes con tu CV.' },
      { ic: 'users', t: 'Red de calidad: <b>mensajes personalizados</b> y dar antes de pedir.' }],
    auto: ['He buscado mi nombre en internet y sé lo que aparece.', 'He revisado la privacidad de mis redes personales.', 'Tengo un titular y un extracto profesionales.', 'Sé escribir un mensaje personalizado para conectar con un profesional.']
  },
  comprueba: [
    { tipo: 'elige', q: '¿Cuál es el mejor titular para el perfil profesional de Nadia?', repasa: 'Aprende · tarjeta 6',
      opciones: [
        { t: 'Técnica en Imagen para el Diagnóstico · Radiología convencional y TAC · Trato cercano al paciente', ok: true, fb: 'Dice quién es, en qué se especializa y qué aporta, con palabras que buscan las clínicas.' },
        { t: 'Estudiante', fb: 'No dice nada de lo que sabe hacer.' },
        { t: 'Buscando mi primera oportunidad', fb: 'Habla de lo que necesita, no de lo que aporta.' },
        { t: 'Apasionada de la vida, viajera y amante de los animales', fb: 'Es un titular personal, no profesional.' }] },
    { tipo: 'vf', q: '¿Verdadero o falso?', repasa: 'Aprende · tarjetas 1, 3 y 8',
      items: [
        { t: 'Si borras una publicación, desaparece por completo de internet.', v: false, fb: 'Puede haberse copiado, reenviado o capturado.' },
        { t: 'Puedes pedir que se supriman de una red social los datos que facilitaste para su publicación.', v: true, fb: 'Es el derecho al olvido en redes sociales.' },
        { t: 'Publicar una foto de un paciente durante tus prácticas no tiene importancia si no se le ve la cara.', v: false, fb: 'Puede identificarse por otros detalles, y vulnera su intimidad y la confidencialidad.' },
        { t: 'Tu marca personal debe ser coherente en tu CV, tu carta y tus redes.', v: true, fb: 'La coherencia la hace creíble.' }] },
    { tipo: 'ordena', q: 'Ordena los pasos de una auditoría de tu identidad digital.', repasa: 'Aprende · tarjeta 4',
      pasos: ['Buscar tu nombre en una ventana privada, también en imágenes.', 'Revisar tus perfiles, publicaciones antiguas y etiquetas.', 'Ocultar, borrar o pedir la retirada de lo que no quieres que se vea.', 'Configurar la privacidad de tus redes personales.', 'Completar y hacer visible tu perfil profesional.'] },
    { tipo: 'escribe', q: 'Escribe un mensaje breve para conectar con la tutora de tus prácticas en una red profesional.', repasa: 'Aprende · tarjeta 7',
      checks: [{ re: 'hola|buenos|estimad', si: 'Saludas.', no: 'Empieza con un saludo y su nombre.' }, { re: 'practicas|formacion en empresa|aprendi|gracias|agradec', si: 'Personalizas: mencionas lo que compartisteis.', no: 'Recuerda dónde os conocisteis.' }],
      modelo: '«Hola, Marta: Gracias de nuevo por todo lo que aprendí contigo en las prácticas del laboratorio. Me gustaría seguir en contacto y estar al tanto de las novedades del sector. ¡Un saludo!»' }]
});
