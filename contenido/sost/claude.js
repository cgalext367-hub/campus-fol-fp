/* Sostenibilidad · Contenidos nuevos «Creado por Claude» para cada unidad.
   Hechos a partir de la programación del módulo (RA y CE de cada unidad), válidos para cualquier ciclo. */
CAMPUS.claude.sost = {
  1: {
    icono: 'globe',
    lema: 'Satisfacer nuestras necesidades sin robar las de quienes vendrán.',
    situacion: 'Una empresa presume de ser «sostenible» porque recicla papel, pero sus proveedores contaminan un río y su consejo de dirección no rinde cuentas a nadie. ¿Es sostenible de verdad?',
    gancho: 'Descubrirás qué es el desarrollo sostenible, la Agenda 2030 y cómo se miden los aspectos ambientales, sociales y de gobernanza (ASG).',
    ideas: [
      { t: 'Desarrollo sostenible', x: 'El que satisface las necesidades del presente sin comprometer las de las generaciones futuras (Informe Brundtland).' },
      { t: 'Agenda 2030 y ODS', x: 'Diecisiete Objetivos de Desarrollo Sostenible acordados por Naciones Unidas para erradicar la pobreza, proteger el planeta y asegurar la prosperidad.' },
      { t: 'ASG', x: 'Ambiental (emisiones, residuos), Social (personas, salud, igualdad) y Gobernanza (ética, transparencia, buen gobierno).' },
      { t: 'Medir y rendir cuentas', x: 'Las empresas informan de su sostenibilidad con estándares como GRI. La inversión socialmente responsable tiene en cuenta estos criterios.' }
    ],
    caso: {
      titulo: '¿Verde o pintada de verde?',
      historia: 'Una cadena de tiendas anuncia que es «100 % sostenible» porque usa bolsas de papel. Sin embargo, no publica datos de sus emisiones, tiene muchos accidentes laborales y ningún control sobre sus proveedores.',
      preguntas: ['Clasifica la información en aspectos ambientales, sociales y de gobernanza.', '¿Qué es el «lavado verde» y aparece en este caso?', '¿Qué debería publicar la empresa para rendir cuentas de verdad?'],
      pistas: ['Bolsas y emisiones: ambiental; accidentes: social; control de proveedores: gobernanza.', 'Presumir de sostenibilidad sin datos que lo demuestren.', 'Un informe de sostenibilidad con indicadores medibles según un estándar reconocido.']
    },
    autoeval: [
      { ce: 'CE a', p: 'El concepto de desarrollo sostenible se popularizó con…', o: ['El Informe Brundtland', 'El Estatuto de los Trabajadores', 'La Constitución española'], ok: 0, si: 'Correcto: Nuestro futuro común, conocido como Informe Brundtland.', no: 'Se popularizó con el Informe Brundtland («Nuestro futuro común»).' },
      { ce: 'CE b', p: 'La transparencia y la ética en la dirección de una empresa son aspectos…', o: ['Ambientales', 'Sociales', 'De gobernanza'], ok: 2, si: 'Bien: la G de ASG.', no: 'Son aspectos de gobernanza (la G de ASG).' },
      { ce: 'CE c', p: '¿Cuántos Objetivos de Desarrollo Sostenible tiene la Agenda 2030?', o: ['8', '17', '30'], ok: 1, si: 'Exacto: 17 ODS.', no: 'La Agenda 2030 tiene 17 ODS.' },
      { ce: 'CE d', p: 'Los grupos de interés de una empresa son…', o: ['Solo sus accionistas', 'Las personas y colectivos afectados por su actividad o que influyen en ella', 'Sus competidores'], ok: 1, si: 'Correcto: plantilla, clientes, proveedores, comunidad…', no: 'Son todos los que afectan o se ven afectados por la empresa: plantilla, clientes, proveedores, comunidad…' },
      { ce: 'CE f', p: 'La inversión socialmente responsable…', o: ['Solo mira la rentabilidad', 'Tiene en cuenta criterios ambientales, sociales y de gobernanza al invertir', 'Es una donación'], ok: 1, si: 'Bien: integra los criterios ASG.', no: 'Integra criterios ASG además de la rentabilidad.' }
    ],
    juego: {
      titulo: 'Consejo sostenible', rol: 'Responsable de sostenibilidad', indicador: 'Puntuación ASG',
      intro: 'Te incorporas a una empresa que quiere ser sostenible de verdad. Decide cómo empezar.',
      pasos: [
        { quien: 'Dirección', texto: '«Pon en la web que somos 100 % sostenibles».', opciones: [
          { t: 'Propongo medir primero y comunicar solo lo que podamos demostrar', v: 2, fb: 'Evitas el lavado verde y ganas credibilidad.' },
          { t: 'Lo publico: queda bien', v: 0, fb: 'Sin datos es lavado verde y daña la reputación.' },
          { t: 'Publico algo más suave', v: 1, fb: 'Mejor, pero sigue sin estar respaldado por datos.' }] },
        { quien: 'Plantilla', texto: 'Hay muchos accidentes en el almacén.', opciones: [
          { t: 'Es un aspecto social material: lo incluyo en el plan', v: 2, fb: 'La seguridad y la salud son clave en la S de ASG.' },
          { t: 'No tiene que ver con la sostenibilidad', v: 0, fb: 'Sí: las personas son la dimensión social.' },
          { t: 'Lo dejo para recursos humanos', v: 1, fb: 'Coordinarse está bien, pero forma parte de la estrategia ASG.' }] },
        { quien: 'Proveedores', texto: 'Un proveedor contamina un río.', opciones: [
          { t: 'Le exijo un plan de mejora o busco otro proveedor', v: 2, fb: 'La gobernanza incluye controlar la cadena de suministro.' },
          { t: 'No es mi empresa', v: 0, fb: 'Tu cadena de suministro también es responsabilidad tuya.' },
          { t: 'Lo comento en una reunión', v: 1, fb: 'Hay que pasar de las palabras a los compromisos.' }] },
        { quien: 'Informe', texto: '¿Cómo informas a la sociedad?', opciones: [
          { t: 'Con un informe basado en un estándar reconocido e indicadores', v: 2, fb: 'Transparencia y rendición de cuentas.' },
          { t: 'Con un vídeo bonito', v: 1, fb: 'Comunica, pero no rinde cuentas.' },
          { t: 'No informo', v: 0, fb: 'La transparencia es parte de la gobernanza.' }] }
      ],
      finales: { alto: 'Sostenibilidad real: medida, gestionada y comunicada.', medio: 'Buen comienzo; mide más y comunica solo lo demostrable.', bajo: 'Repasa los aspectos ASG y el lavado verde.' }
    }
  },
  2: {
    icono: 'factory',
    lema: 'Los grandes retos del planeta también se juegan en tu puesto de trabajo.',
    situacion: 'Una ola de calor obliga a parar una obra, un hospital dispara su consumo de energía y en tu ciudad hay alerta por contaminación. ¿Qué tienen en común?',
    gancho: 'Analizarás los retos ambientales y sociales, cómo afectan a las personas y a los sectores productivos y qué medidas y alianzas los afrontan.',
    ideas: [
      { t: 'Retos ambientales', x: 'Cambio climático, pérdida de biodiversidad, contaminación, escasez de agua y generación de residuos.' },
      { t: 'Retos sociales', x: 'Pobreza, desigualdad, trabajo precario, falta de acceso a la salud o a la educación.' },
      { t: 'Mitigar y adaptarse', x: 'Mitigar es reducir las causas (emisiones); adaptarse es prepararse para los efectos (calor, sequía).' },
      { t: 'Alianzas (ODS 17)', x: 'Ningún actor puede solo: administraciones, empresas, sociedad civil y personas deben coordinarse.' }
    ],
    caso: {
      titulo: 'Verano extremo',
      historia: 'Durante un verano muy caluroso, varias personas trabajadoras al aire libre sufren golpes de calor, una fábrica tiene que reducir la producción por falta de agua y los centros de salud se saturan.',
      preguntas: ['¿Qué retos ambientales y sociales aparecen?', '¿Cómo afectan a las personas y a los sectores productivos?', 'Propón una medida de mitigación, otra de adaptación y una alianza.'],
      pistas: ['Cambio climático, escasez de agua, salud.', 'Salud laboral, productividad, servicios públicos.', 'Reducir emisiones; cambiar horarios y crear zonas de sombra; colaboración entre ayuntamiento, empresas y centros de salud.']
    },
    autoeval: [
      { ce: 'CE a', p: '¿Cuál es un reto ambiental global?', o: ['El cambio climático', 'La subida de precios de un producto', 'El horario comercial'], ok: 0, si: 'Correcto.', no: 'El cambio climático es uno de los grandes retos ambientales.' },
      { ce: 'CE b', p: 'La quema de combustibles fósiles en la industria y el transporte se relaciona sobre todo con…', o: ['El aumento de gases de efecto invernadero', 'La mejora de la calidad del aire', 'La reducción de residuos'], ok: 0, si: 'Bien: es la principal causa del calentamiento global.', no: 'Emite gases de efecto invernadero que causan el calentamiento global.' },
      { ce: 'CE c', p: 'El estrés térmico en el trabajo es un impacto del cambio climático sobre…', o: ['Las personas y su salud laboral', 'Solo las plantas', 'Nada'], ok: 0, si: 'Exacto: afecta a la salud y a la productividad.', no: 'El calor extremo afecta a la salud de las personas trabajadoras.' },
      { ce: 'CE d', p: 'Instalar placas solares para reducir emisiones es una medida de…', o: ['Mitigación', 'Adaptación', 'Ninguna de las dos'], ok: 0, si: 'Correcto: actúa sobre las causas.', no: 'Reducir emisiones es mitigación.' },
      { ce: 'CE e', p: 'El ODS 17 trata de…', o: ['Las alianzas para lograr los objetivos', 'La vida submarina', 'El agua limpia'], ok: 0, si: 'Bien: colaboración entre todos los actores.', no: 'El ODS 17 se refiere a las alianzas para lograr los objetivos.' }
    ],
    juego: {
      titulo: 'Ola de calor', rol: 'Responsable de una empresa', indicador: 'Resiliencia',
      intro: 'Una ola de calor golpea tu ciudad. Toma decisiones para proteger a las personas y a tu actividad.',
      pasos: [
        { quien: 'Plantilla', texto: 'Hay personas trabajando al sol en las horas centrales.', opciones: [
          { t: 'Cambio horarios, doy agua y descansos a la sombra', v: 2, fb: 'Medidas de adaptación que protegen la salud.' },
          { t: 'Que sigan: hay que cumplir plazos', v: 0, fb: 'El estrés térmico puede ser mortal.' },
          { t: 'Les recomiendo beber agua', v: 1, fb: 'Ayuda, pero no basta.' }] },
        { quien: 'Energía', texto: 'La factura de climatización se dispara.', opciones: [
          { t: 'Mejoro el aislamiento e instalo renovables', v: 2, fb: 'Mitigas emisiones y ahorras.' },
          { t: 'Pongo el aire más fuerte', v: 0, fb: 'Más consumo y más emisiones.' },
          { t: 'Apago todo', v: 1, fb: 'Ahorras, pero pones en riesgo la salud.' }] },
        { quien: 'Agua', texto: 'Hay restricciones de agua.', opciones: [
          { t: 'Reutilizo agua en los procesos y reduzco el consumo', v: 2, fb: 'Uso eficiente de un recurso escaso.' },
          { t: 'Compro agua embotellada para todo', v: 0, fb: 'No resuelve el problema y genera residuos.' },
          { t: 'Espero a que llueva', v: 1, fb: 'Hay que planificar para los próximos veranos.' }] },
        { quien: 'Ayuntamiento', texto: 'Proponen un plan conjunto de empresas y vecinos.', opciones: [
          { t: 'Me sumo y comparto recursos', v: 2, fb: 'Alianzas: ODS 17 en acción.' },
          { t: 'No es asunto de mi empresa', v: 0, fb: 'Los retos globales necesitan colaboración.' },
          { t: 'Me sumo si no me cuesta nada', v: 1, fb: 'Colaborar exige compromiso.' }] }
      ],
      finales: { alto: 'Tu empresa protege a las personas, reduce su impacto y colabora.', medio: 'Respondes a la crisis; piensa también a largo plazo.', bajo: 'Repasa los retos ambientales y sociales y las medidas de mitigación y adaptación.' }
    }
  },
  3: {
    icono: 'check',
    lema: 'Lo sostenible empieza en lo que haces cada día.',
    situacion: 'En tu trabajo se imprimen informes que nadie lee, los equipos quedan encendidos toda la noche y se tiran residuos sin separar. ¿Qué puedes cambiar tú?',
    gancho: 'Identificarás los ODS más relacionados con tu profesión, sus riesgos y oportunidades y las acciones que puedes hacer en tu trabajo y en tu vida.',
    ideas: [
      { t: 'Los ODS en tu profesión', x: 'Cada sector se relaciona más con unos ODS: salud y bienestar, trabajo decente, consumo responsable, acción por el clima…' },
      { t: 'Riesgos y oportunidades', x: 'No actuar puede traer sanciones, costes y mala reputación; actuar abre ahorros, innovación y mejores empleos.' },
      { t: 'Acciones en el trabajo', x: 'Ahorrar energía y materiales, separar residuos, digitalizar, cuidar la salud de las personas y proponer mejoras.' },
      { t: 'Acciones personales', x: 'Movilidad sostenible, consumo responsable, menos desperdicio y participación en la comunidad.' }
    ],
    caso: {
      titulo: 'El servicio que derrochaba',
      historia: 'En un centro de trabajo se imprimen copias de todo, los equipos y luces quedan encendidos por la noche, se usan muchos materiales de un solo uso y no hay contenedores para separar residuos.',
      preguntas: ['¿Qué ODS se relacionan con este centro?', '¿Qué riesgos y oportunidades tiene para la empresa actuar o no actuar?', 'Propón tres acciones desde tu puesto y una desde tu vida personal.'],
      pistas: ['Piensa en el ODS 7 (energía), el 12 (consumo responsable) y el 13 (clima).', 'Costes, reputación, normativa, ahorro, innovación.', 'Apagar equipos, digitalizar, separar residuos; movilidad o consumo responsable.']
    },
    autoeval: [
      { ce: 'CE a', p: '¿Qué ODS se relaciona directamente con producir y consumir de forma responsable?', o: ['ODS 12', 'ODS 4', 'ODS 16'], ok: 0, si: 'Correcto: producción y consumo responsables.', no: 'Es el ODS 12: producción y consumo responsables.' },
      { ce: 'CE b', p: 'Para una empresa, ignorar los ODS puede suponer…', o: ['Riesgos de costes, sanciones y pérdida de reputación', 'Siempre más beneficios', 'Ningún efecto'], ok: 0, si: 'Bien: también hay riesgos por no actuar.', no: 'No actuar implica riesgos económicos, legales y de reputación.' },
      { ce: 'CE b', p: 'Una oportunidad de los ODS para las empresas es…', o: ['Innovar y ahorrar costes', 'Gastar más energía', 'Tener menos clientes'], ok: 0, si: 'Correcto.', no: 'Los ODS abren oportunidades de innovación, ahorro y nuevos mercados.' },
      { ce: 'CE c', p: '¿Qué acción profesional reduce el impacto ambiental?', o: ['Dejar los equipos encendidos', 'Apagar equipos y luces que no se usan', 'Imprimir todo por duplicado'], ok: 1, si: 'Bien: ahorro de energía sencillo y eficaz.', no: 'Apagar lo que no se usa reduce consumo y emisiones.' },
      { ce: 'CE c', p: 'Una acción sostenible en tu entorno personal es…', o: ['Usar transporte público, bici o compartir coche', 'Comprar más de lo que necesitas', 'Tirar la comida que sobra'], ok: 0, si: 'Correcto: movilidad sostenible.', no: 'Moverte en transporte público, bici o coche compartido reduce emisiones.' }
    ],
    juego: {
      titulo: 'Un día sostenible', rol: 'Profesional del sector', indicador: 'Huella del día',
      intro: 'Vive un día de trabajo tomando decisiones sostenibles.',
      pasos: [
        { quien: 'Mañana', texto: '¿Cómo vas al trabajo?', opciones: [
          { t: 'Transporte público, bici o coche compartido', v: 2, fb: 'Movilidad sostenible.' },
          { t: 'En coche, solo', v: 0, fb: 'Más emisiones por persona.' },
          { t: 'En coche, pero agrupo recados', v: 1, fb: 'Mejor, aunque hay opciones más sostenibles.' }] },
        { quien: 'Oficina', texto: 'Hay que repartir un informe.', opciones: [
          { t: 'Lo comparto en digital', v: 2, fb: 'Ahorras papel y tiempo.' },
          { t: 'Imprimo una copia por persona', v: 0, fb: 'Mucho papel que acabará en la basura.' },
          { t: 'Imprimo a doble cara', v: 1, fb: 'Mejor, pero el digital ahorra más.' }] },
        { quien: 'Residuos', texto: 'Se acumulan envases y papel.', opciones: [
          { t: 'Propongo contenedores para separar y los uso', v: 2, fb: 'Facilitas el reciclaje.' },
          { t: 'Todo al mismo cubo', v: 0, fb: 'Se pierde la posibilidad de reciclar.' },
          { t: 'Separo solo el papel', v: 1, fb: 'Bien, pero puedes hacer más.' }] },
        { quien: 'Tarde', texto: 'Te vas a casa.', opciones: [
          { t: 'Apago equipos y luces', v: 2, fb: 'Pequeño gesto, gran ahorro acumulado.' },
          { t: 'Dejo todo encendido para mañana', v: 0, fb: 'Consumo inútil toda la noche.' },
          { t: 'Apago solo la luz', v: 1, fb: 'Los equipos en espera también consumen.' }] }
      ],
      finales: { alto: 'Día de huella mínima: lo sostenible ya es tu costumbre.', medio: 'Buen día; aún puedes reducir tu huella.', bajo: 'Repasa las acciones sostenibles en el trabajo y en casa.' }
    }
  },
  4: {
    icono: 'recycle',
    lema: 'En la naturaleza no existe la basura: todo vuelve a empezar.',
    situacion: 'Tu móvil tiene dos años y ya «no vale». ¿Qué pasa con sus materiales? ¿Podría haberse diseñado para durar más?',
    gancho: 'Compararás el modelo lineal con la economía verde y circular, y aplicarás el ecodiseño y el ciclo de vida del producto.',
    ideas: [
      { t: 'Modelo lineal', x: 'Extraer, fabricar, usar y tirar: agota recursos y genera residuos.' },
      { t: 'Economía circular', x: 'Mantener productos y materiales en uso: reducir, reutilizar, reparar, remanufacturar y reciclar.' },
      { t: 'Ecodiseño', x: 'Diseñar pensando en todo el ciclo de vida: menos materiales, sin sustancias peligrosas, fácil de reparar y reciclar.' },
      { t: 'Ciclo de vida', x: 'Del origen de las materias primas a la gestión del residuo: se analiza el impacto de cada etapa.' }
    ],
    caso: {
      titulo: 'La silla que vuelve',
      historia: 'Una empresa de mobiliario vende sillas de oficina que se rompen pronto y no se pueden reparar. Plantea un nuevo modelo: sillas modulares, con piezas recambiables, materiales reciclados y recogida al final de su vida útil.',
      preguntas: ['Compara el modelo antiguo y el nuevo: ¿lineal o circular?', '¿Qué principios de ecodiseño aplica el nuevo modelo?', 'Describe el ciclo de vida de la nueva silla.'],
      pistas: ['Uno acaba en el vertedero; el otro vuelve al ciclo.', 'Modularidad, reparabilidad, materiales reciclados, recogida.', 'Materias primas, fabricación, distribución, uso, reparación y fin de vida.']
    },
    autoeval: [
      { ce: 'CE a', p: 'El modelo de producción «extraer, fabricar, usar y tirar» es…', o: ['Lineal', 'Circular', 'Colaborativo'], ok: 0, si: 'Correcto.', no: 'Es el modelo lineal.' },
      { ce: 'CE b', p: '¿Cuál es un principio de la economía circular?', o: ['Diseñar sin residuos y mantener los materiales en uso', 'Producir más para vender más', 'Usar productos de un solo uso'], ok: 0, si: 'Bien.', no: 'La economía circular elimina residuos y mantiene materiales en uso.' },
      { ce: 'CE c', p: 'Un beneficio de la economía circular frente al modelo clásico es…', o: ['Menor dependencia de materias primas y menos residuos', 'Más residuos', 'Productos que duran menos'], ok: 0, si: 'Exacto.', no: 'Reduce la dependencia de materias primas y los residuos.' },
      { ce: 'CE d', p: 'Diseñar un producto para que se pueda desmontar y reparar es…', o: ['Ecodiseño', 'Obsolescencia programada', 'Publicidad'], ok: 0, si: 'Correcto.', no: 'Es ecodiseño.' },
      { ce: 'CE e', p: 'El análisis del ciclo de vida estudia…', o: ['Solo la fase de venta', 'El impacto de un producto desde la materia prima hasta su residuo', 'Solo el precio'], ok: 1, si: 'Bien: «de la cuna a la tumba».', no: 'Estudia todas las etapas, de la materia prima al fin de vida.' }
    ],
    juego: {
      titulo: 'Diseña en circular', rol: 'Equipo de diseño', indicador: 'Circularidad',
      intro: 'Vas a rediseñar un producto para que sea circular. Cada decisión cuenta.',
      pasos: [
        { quien: 'Materiales', texto: '¿Qué materiales eliges?', opciones: [
          { t: 'Reciclados y fáciles de separar', v: 2, fb: 'Cierras el círculo desde el diseño.' },
          { t: 'Los más baratos, mezclados y pegados', v: 0, fb: 'Difíciles de reciclar al final.' },
          { t: 'Nuevos pero de buena calidad', v: 1, fb: 'Duran más, pero mejor si son reciclados.' }] },
        { quien: 'Uniones', texto: '¿Cómo unes las piezas?', opciones: [
          { t: 'Con tornillos para desmontar y reparar', v: 2, fb: 'Reparabilidad: el producto dura más.' },
          { t: 'Con pegamento permanente', v: 0, fb: 'Impide reparar y reciclar.' },
          { t: 'Con encajes a presión', v: 1, fb: 'Puede funcionar si se desmontan sin romperse.' }] },
        { quien: 'Uso', texto: 'Se rompe una pieza.', opciones: [
          { t: 'Vendemos recambios y explicamos cómo cambiarla', v: 2, fb: 'Alargar la vida útil es circularidad.' },
          { t: 'Que compren uno nuevo', v: 0, fb: 'Modelo lineal: más residuos.' },
          { t: 'Lo reparamos solo en fábrica', v: 1, fb: 'Mejor que tirarlo, pero más difícil para el cliente.' }] },
        { quien: 'Fin de vida', texto: 'El producto ya no sirve.', opciones: [
          { t: 'Lo recogemos y aprovechamos sus materiales', v: 2, fb: 'Los materiales vuelven al ciclo.' },
          { t: 'Al contenedor general', v: 0, fb: 'Acaba en el vertedero.' },
          { t: 'Pedimos al cliente que lo lleve a un punto limpio', v: 1, fb: 'Bien, pero recogerlo tú cierra mejor el círculo.' }] }
      ],
      finales: { alto: '¡Producto circular! Diseñado para durar, reparar y volver al ciclo.', medio: 'Vas hacia lo circular; revisa materiales o fin de vida.', bajo: 'Repasa los principios de la economía circular y el ecodiseño.' }
    }
  },
  5: {
    icono: 'leaf',
    lema: 'Lo que no se mide no se puede mejorar: calcula tu huella.',
    situacion: 'Tu centro de trabajo quiere reducir su impacto ambiental. ¿Cómo sabe cuánto contamina y qué normas debe cumplir?',
    gancho: 'Evaluarás el impacto de las actividades, calcularás la huella de carbono y aplicarás estrategias sostenibles y la normativa ambiental.',
    ideas: [
      { t: 'Evaluar el impacto', x: 'Identificar qué recursos consume una actividad y qué emisiones y residuos genera.' },
      { t: 'Huella de carbono', x: 'Total de gases de efecto invernadero emitidos por una actividad, producto u organización, en toneladas de CO₂ equivalente.' },
      { t: 'Estrategias sostenibles', x: 'Eficiencia energética, energías renovables, reducción de residuos, compra verde y sistemas de gestión ambiental.' },
      { t: 'Normativa ambiental', x: 'Leyes sobre residuos, emisiones o envases que las empresas deben cumplir. Los sistemas de gestión ayudan a hacerlo con orden.' }
    ],
    caso: {
      titulo: 'Medir para mejorar',
      historia: 'Una empresa quiere calcular su huella de carbono. Tiene una flota de furgonetas diésel, oficinas con aire acondicionado todo el año y genera muchos residuos de envases. Le piden cumplir la normativa de residuos.',
      preguntas: ['¿Qué fuentes de emisiones tiene la empresa?', 'Propón una estrategia sostenible para cada una.', '¿Cómo le ayudaría un sistema de gestión ambiental a cumplir la normativa?'],
      pistas: ['Combustible de la flota, electricidad, residuos.', 'Vehículos eléctricos o rutas optimizadas, eficiencia y renovables, reducción y separación de envases.', 'Ordena procesos, responsables, objetivos y controles, y facilita la mejora continua.']
    },
    autoeval: [
      { ce: 'CE d', p: 'Para evaluar el impacto de una actividad hay que identificar…', o: ['Recursos consumidos, emisiones y residuos', 'Solo el precio', 'Solo el número de clientes'], ok: 0, si: 'Correcto.', no: 'Se identifican los recursos que consume y las emisiones y residuos que genera.' },
      { ce: 'CE d', p: 'La huella de carbono se expresa en…', o: ['Toneladas de CO₂ equivalente', 'Euros', 'Litros de agua'], ok: 0, si: 'Bien.', no: 'Se expresa en toneladas de CO₂ equivalente.' },
      { ce: 'CE f', p: '¿Qué estrategia reduce las emisiones de una flota de reparto?', o: ['Optimizar rutas y usar vehículos de bajas emisiones', 'Hacer más viajes', 'Usar vehículos más viejos'], ok: 0, si: 'Exacto.', no: 'Rutas optimizadas y vehículos de bajas emisiones reducen la huella.' },
      { ce: 'CE i', p: 'La normativa ambiental sobre residuos obliga a las empresas a…', o: ['Gestionar correctamente sus residuos', 'Tirarlos donde quieran', 'Nada'], ok: 0, si: 'Correcto.', no: 'Deben gestionar sus residuos conforme a la normativa vigente.' },
      { ce: 'CE f', p: 'Un sistema de gestión ambiental como ISO 14001 sirve para…', o: ['Organizar y mejorar de forma continua el desempeño ambiental', 'Calcular nóminas', 'Vender más'], ok: 0, si: 'Bien: mejora continua.', no: 'Organiza la gestión ambiental y busca la mejora continua.' }
    ],
    juego: {
      titulo: 'Operación huella cero', rol: 'Técnico/a de medio ambiente', indicador: 'Reducción de la huella',
      intro: 'Tu empresa quiere reducir su huella de carbono. Elige bien las medidas.',
      pasos: [
        { quien: 'Diagnóstico', texto: '¿Por dónde empiezas?', opciones: [
          { t: 'Mido consumos y emisiones de cada área', v: 2, fb: 'Medir es la base para decidir.' },
          { t: 'Planto árboles', v: 1, fb: 'Compensar ayuda, pero primero hay que reducir.' },
          { t: 'No hago nada hasta que obliguen', v: 0, fb: 'Anticiparse ahorra costes y sanciones.' }] },
        { quien: 'Energía', texto: 'La electricidad es la mayor fuente de emisiones.', opciones: [
          { t: 'Eficiencia y renovables', v: 2, fb: 'Reduce consumo y emisiones.' },
          { t: 'Cambio de compañía por precio', v: 1, fb: 'Puede ahorrar, pero revisa si es energía renovable.' },
          { t: 'Nada: es necesaria', v: 0, fb: 'Hay muchas formas de reducirla.' }] },
        { quien: 'Flota', texto: 'Las furgonetas consumen mucho.', opciones: [
          { t: 'Optimizo rutas y renuevo la flota con vehículos de bajas emisiones', v: 2, fb: 'Menos kilómetros y menos emisiones.' },
          { t: 'Más viajes cortos', v: 0, fb: 'Aumenta el consumo.' },
          { t: 'Formación en conducción eficiente', v: 1, fb: 'Buena medida; combínala con otras.' }] },
        { quien: 'Normativa', texto: 'Una inspección revisa los residuos.', opciones: [
          { t: 'Tengo un sistema de gestión con registros al día', v: 2, fb: 'Cumples y demuestras que cumples.' },
          { t: 'Lo arreglo esa mañana', v: 0, fb: 'La improvisación no sirve ante una inspección.' },
          { t: 'Separo algunos residuos', v: 1, fb: 'Hay que cumplir la normativa completa.' }] }
      ],
      finales: { alto: 'Huella medida, reducida y bajo control.', medio: 'Has reducido tu huella; sigue midiendo y mejorando.', bajo: 'Repasa la huella de carbono y las estrategias sostenibles.' }
    }
  },
  6: {
    icono: 'task',
    lema: 'Un plan convierte las buenas intenciones en resultados medibles.',
    situacion: 'La dirección de una empresa te pide un plan de sostenibilidad. Clientes, plantilla, vecinos y proveedores esperan cosas distintas. ¿A quién escuchas primero?',
    gancho: 'Identificarás los grupos de interés, los aspectos ASG materiales y las acciones, métricas e informe de un plan de sostenibilidad.',
    ideas: [
      { t: 'Grupos de interés', x: 'Plantilla, clientes, proveedores, accionistas, administraciones y comunidad local: cada uno con sus expectativas.' },
      { t: 'Materialidad', x: 'Los aspectos ASG materiales son los más importantes para la empresa y para sus grupos de interés. Se priorizan con una matriz.' },
      { t: 'Acciones y métricas', x: 'Cada aspecto material necesita acciones concretas e indicadores para medir su avance.' },
      { t: 'Informe de sostenibilidad', x: 'Comunica el plan, los indicadores y los resultados siguiendo estándares reconocidos.' }
    ],
    caso: {
      titulo: 'El plan de una pyme',
      historia: 'Una empresa de limpieza industrial quiere su primer plan de sostenibilidad. La plantilla pide mejores turnos y seguridad, los clientes quieren productos menos tóxicos, el ayuntamiento vigila sus vertidos y los bancos le piden información ASG para financiarla.',
      preguntas: ['Identifica los grupos de interés y sus expectativas.', 'Elige los tres aspectos ASG más materiales y justifica tu elección.', 'Propón una acción y un indicador para cada aspecto.'],
      pistas: ['Plantilla, clientes, ayuntamiento, bancos…', 'Piensa en lo importante para la empresa y para ellos: seguridad, productos químicos, vertidos.', 'Ejemplo: sustituir productos tóxicos → porcentaje de productos ecológicos.']
    },
    autoeval: [
      { ce: 'CE a', p: '¿Cuál de estos es un grupo de interés de una empresa?', o: ['Su plantilla', 'Un planeta lejano', 'Una película'], ok: 0, si: 'Correcto.', no: 'La plantilla es uno de los principales grupos de interés.' },
      { ce: 'CE b', p: 'Un aspecto ASG es «material» cuando…', o: ['Es importante para la empresa y para sus grupos de interés', 'Se puede tocar', 'Es barato'], ok: 0, si: 'Bien.', no: 'Es material si es relevante para la empresa y sus grupos de interés.' },
      { ce: 'CE c', p: 'Sustituir productos químicos peligrosos por otros más seguros es una acción para…', o: ['Minimizar un impacto negativo', 'Aumentar residuos', 'Nada'], ok: 0, si: 'Exacto.', no: 'Minimiza impactos ambientales y de salud.' },
      { ce: 'CE d', p: 'Un indicador de desempeño debe ser…', o: ['Medible y comparable en el tiempo', 'Una opinión', 'Secreto'], ok: 0, si: 'Correcto.', no: 'Debe poder medirse y compararse.' },
      { ce: 'CE e', p: 'El informe de sostenibilidad…', o: ['Comunica el plan, los indicadores y los resultados', 'Es un anuncio publicitario', 'Solo incluye beneficios económicos'], ok: 0, si: 'Bien.', no: 'Comunica el plan, los indicadores y los resultados ASG.' }
    ],
    juego: {
      titulo: 'Tu primer plan', rol: 'Consultor/a de sostenibilidad', indicador: 'Calidad del plan',
      intro: 'Una pyme te encarga su plan de sostenibilidad. Constrúyelo paso a paso.',
      pasos: [
        { quien: 'Inicio', texto: '¿Con quién hablas primero?', opciones: [
          { t: 'Con los grupos de interés: plantilla, clientes, vecinos, proveedores', v: 2, fb: 'Escuchar es el inicio de la materialidad.' },
          { t: 'Solo con la dirección', v: 1, fb: 'Importante, pero no suficiente.' },
          { t: 'Con nadie: copio el plan de otra empresa', v: 0, fb: 'Cada empresa tiene aspectos materiales propios.' }] },
        { quien: 'Prioridades', texto: 'Hay veinte temas posibles.', opciones: [
          { t: 'Hago una matriz de materialidad y priorizo', v: 2, fb: 'Te centras en lo que de verdad importa.' },
          { t: 'Intento abordarlos todos a la vez', v: 0, fb: 'Sin prioridades no se avanza.' },
          { t: 'Elijo los más fáciles', v: 1, fb: 'Pueden no ser los importantes.' }] },
        { quien: 'Acciones', texto: 'Hay que definir medidas.', opciones: [
          { t: 'Acciones concretas, con responsable, plazo e indicador', v: 2, fb: 'Así se puede medir el avance.' },
          { t: 'Buenas intenciones generales', v: 0, fb: 'Sin concreción no hay resultados.' },
          { t: 'Acciones sin indicadores', v: 1, fb: 'Falta medir.' }] },
        { quien: 'Informe', texto: '¿Cómo lo comunicas?', opciones: [
          { t: 'Con un informe basado en estándares y datos', v: 2, fb: 'Transparente y comparable.' },
          { t: 'Con una nota de prensa', v: 1, fb: 'Comunica, pero no rinde cuentas.' },
          { t: 'No lo comunico', v: 0, fb: 'La transparencia genera confianza.' }] }
      ],
      finales: { alto: 'Plan sólido: material, medible y transparente.', medio: 'Tu plan tiene base; afina prioridades e indicadores.', bajo: 'Repasa grupos de interés, materialidad e indicadores.' }
    }
  }
};
