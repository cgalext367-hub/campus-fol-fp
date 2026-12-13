# Campus FOL FP

Plataforma web educativa con cinco módulos de Formación Profesional:
**IPE I, IPE II, Sostenibilidad, FOL y Seguridad Vial.**

- **Web:** <https://cgalext367-hub.github.io/campus-fol-fp/>
- **Creadora y responsable:** Carmen Gálvez Extremera. Concibió, dirige y coordina el proyecto, y es la autora del
  diseño pedagógico y de los contenidos originales.
- **Finalidad:** educativa. Reúne y ordena, por módulo y unidad, materiales de clase de Formación Profesional en los
  ámbitos de Formación y Orientación Laboral y del Itinerario Personal para la Empleabilidad.
- **Herramientas:** desarrollo técnico y elaboración de determinados recursos con asistencia de inteligencia artificial,
  principalmente Claude (Anthropic). Lo explica el apartado [Autoría y licencias](#autoría-y-licencias).
- **Uso:** cada recurso tiene su propia licencia. No hay una licencia única para todo el repositorio
  (ver [LICENCIA-CONTENIDOS.md](LICENCIA-CONTENIDOS.md)).

Cada módulo es un «edificio» del campus. Dentro, cada unidad didáctica tiene cinco apartados:

| Apartado | Qué contiene |
|---|---|
| **Presentación** | Situación de partida y presentaciones de la unidad |
| **Aprende** | Mapa de la unidad (contenidos de la programación), ideas clave y materiales |
| **Practica** | Caso práctico con pistas y actividades |
| **Juega** | Juegos de la profesora y minijuego «Decide» |
| **Comprueba** | Criterios de evaluación de la unidad y autoevaluación |

Los títulos, el orden de las unidades, los resultados de aprendizaje (RA) y los criterios de evaluación (CE)
salen literalmente de las programaciones didácticas del centro. Los textos generados con Claude a partir de esas
programaciones llevan la etiqueta **«Creado por Claude»**.

## Cómo verla en tu ordenador

Haz doble clic en `index.html`: la web funciona sin instalar nada y sin conexión, salvo los enlaces externos
(Educaplay, Canva). Las tipografías van incluidas en `fonts/`.

Si algún navegador pone pegas al abrir archivos locales, sírvela desde esta carpeta con:

```bash
python3 -m http.server 8765
```

y abre <http://localhost:8765/>.

## Estructura

```
campus-fp/
├── index.html            Página única (la navegación va por #/…)
├── css/campus.css        Estilos
├── js/app.js             Toda la lógica: rutas, páginas, buscador, progreso, juegos «Decide» y autoevaluación
├── contenido/            DATOS (no hace falta tocar el código para cambiar contenidos)
│   ├── modulos.js        Los cinco módulos: nombre, colores, lema
│   ├── autoria.js        Aviso de autoría, tipos de autoría y licencias (se genera con las herramientas)
│   ├── ilustraciones.js  Textos alternativos de las ilustraciones
│   └── <módulo>/
│       ├── programacion.js   RA, unidades, CE y contenidos (de la programación del centro)
│       ├── recursos.js       Materiales de la profesora en cada unidad y apartado
│       └── claude.js         Contenidos «Creado por Claude»: ideas clave, caso, autoevaluación y «Decide»
├── img/                  Ilustraciones isométricas (SVG): campus, edificios, unidades y juegos
│   └── licencias/        Iconos oficiales de Creative Commons
└── recursos/<módulo>/    Copias de los materiales (PDF, vídeos, imágenes, juegos HTML)

LICENCIA-CONTENIDOS.md    Autoría y licencia de cada contenido
```

Los identificadores de los módulos son `ipe1`, `ipe2`, `sost`, `fol` y `rrsv`.

## Cómo cambiar contenidos

Todo está en `contenido/`. Son archivos JavaScript con datos: se editan con cualquier editor de texto,
respetando comillas, comas y llaves.

**Añadir un material a mano.** Copia el archivo en `recursos/<módulo>/` y añade una entrada en
`contenido/<módulo>/recursos.js`:

```js
{
  "ud": 3,                     // unidad (0 = «Para empezar el módulo»; [2, 3] = varias)
  "apartado": "aprende",       // presentacion | aprende | practica | juega
  "tipo": "apuntes",           // presentacion | canva | comic | apuntes | video | audio | infografia |
                               // actividad | casos | enlace | juego | imprimible
  "titulo": "Resumen de la unidad",
  "detalle": "PDF para estudiar",
  "archivo": "recursos/sost/ud3-resumen.pdf",    // o "enlace": "https://…" para una web externa
  "autoria": { "aut": "A", "lic": "cc-by" }       // tipo de autoría y licencia (ver LICENCIA-CONTENIDOS.md)
}
```

Si un recurso no lleva `autoria`, la web lo muestra como **«Pendiente de clasificar»** y sin licencia general.
Tipos (`aut`): `A` creación original de la autora, `B` creación de la autora con asistencia de IA, `C` generado
mediante IA con dirección humana, `canva`, `educaplay`, `E` recurso externo, `P` pendiente de clasificar.
Licencias (`lic`): `cc-by`, `consultar`, `canva`, `educaplay`. Otros campos: `herr` (herramientas), `terceros`
(piezas de otros o que quedan fuera de la licencia), `motivo`, `resp` e `ia`.

Si usas las herramientas de la carpeta `herramientas/` (fuera de este repositorio), `recursos.js` se vuelve a
generar solo. Lo explica `GUIA_ACTUALIZACION.md`.

**Ocultar un material sin borrarlo.** Añade `"oculto": true` a su entrada.

**Contenidos «Creado por Claude».** Cada unidad de `contenido/<módulo>/claude.js` tiene:
`lema`, `situacion`, `gancho`, `ideas` (4), `caso` (historia, 3 preguntas y 3 pistas), `autoeval`
(5 preguntas; `ok` es la posición de la respuesta correcta, empezando en 0) y, si la unidad no tiene ya un
juego de la profesora, `juego` (minijuego «Decide» de 4 decisiones; cada opción vale 2, 1 o 0 puntos).
En pantalla las opciones se muestran en un orden mezclado pero fijo, así que en los datos se pueden escribir
en cualquier orden.

**La programación** (`programacion.js`) se genera a partir de las programaciones del centro. Si cambia una
programación, es mejor regenerarla que editarla a mano.

## Progreso y privacidad

No hay cuentas ni registro. El progreso (apartados vistos y mejor resultado en cada autoevaluación) se guarda
solo en el navegador de cada dispositivo (`localStorage`, clave `campusfp.progreso.v1`) y no se envía a ningún
sitio. La web no recoge datos personales del alumnado.

## Publicación

La web está publicada con GitHub Pages:

- Web: <https://cgalext367-hub.github.io/campus-fol-fp/>
- Repositorio: <https://github.com/cgalext367-hub/campus-fol-fp>

GitHub Pages publica la rama `main` desde la raíz. Cada vez que se sube un cambio a `main`, la web se
actualiza sola en uno o dos minutos. El archivo `.nojekyll` evita que GitHub procese la web.

Límites a tener en cuenta: ningún archivo puede superar 100 MB, y conviene que el sitio entero no pase
de 1 GB. Ahora ocupa unos 360 MB, y el archivo más grande, 37 MB.

## Autoría y licencias

> © 2026 Campus FOL FP.
> Proyecto educativo concebido, dirigido y coordinado por Carmen Gálvez Extremera.
> Diseño pedagógico y contenidos originales: Carmen Gálvez Extremera.
> Desarrollo técnico y elaboración de determinados recursos con asistencia de inteligencia artificial (Claude, de Anthropic).
> Los contenidos originales de autoría humana están protegidos por la normativa de propiedad intelectual.
> Se permite utilizar, compartir y adaptar los recursos de elaboración propia en los términos de su licencia, siempre que se reconozca expresamente a Carmen Gálvez Extremera como autora de las aportaciones originales correspondientes y se cite Campus FOL FP como fuente.
> Los elementos de terceros y los contenidos generados mediante IA están sujetos a sus respectivas condiciones y a las limitaciones legales aplicables.

**Herramientas utilizadas.**
- Claude (Anthropic) ha asistido en la programación de la web, la elaboración y revisión de contenidos, el desarrollo
  técnico de juegos, el diseño de actividades digitales y la generación de ilustraciones e iconos. Es una herramienta:
  no es autor de las obras ni cotitular de derechos.
- En algunos materiales se han usado también NotebookLM (Google) y ChatGPT (OpenAI), y algunas actividades están
  hechas con Canva y Educaplay. La ficha «Autoría y licencia» de cada recurso dice cuál.

**Condiciones de utilización.** Se pueden usar, descargar, compartir, adaptar e incorporar a actividades docentes
los recursos que lo permiten según su licencia. Hay que reconocer a Carmen Gálvez Extremera como autora de las
aportaciones originales, citar Campus FOL FP, enlazar el recurso cuando sea posible, mantener los créditos e indicar
los cambios. No se puede presentar el trabajo original como propio ni quitar los créditos.

**Licencias aplicables.**
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es) solo en los materiales originales sobre los que la
  autora tiene derechos suficientes, y solo sobre sus aportaciones. Cada recurso lo indica.
- Sin licencia general: los recursos generados principalmente con IA, los pendientes de clasificar y los que, por
  decisión de la autora, no llevan licencia Creative Commons. Sus condiciones deben consultarse.
- Condiciones de Canva y de Educaplay en los recursos hechos con esas plataformas.
- Piezas de terceros: fotos de Unsplash (licencia Unsplash) en algunas presentaciones, tipografías Sora e Inter
  (SIL Open Font License 1.1; ver `fonts/OFL-*.txt`) y librerías Phaser, React y jsPDF (licencia MIT) en
  «Emprende o Fracasa».

El detalle, recurso por recurso, está en [LICENCIA-CONTENIDOS.md](LICENCIA-CONTENIDOS.md) y en la página
[Autoría, propiedad intelectual y condiciones de uso](https://cgalext367-hub.github.io/campus-fol-fp/#/autoria).

**Dónde se ve en la web.** El aviso de autoría está en el pie de todas las páginas. Cada recurso tiene su ficha
«Autoría y licencia», y los juegos y páginas HTML llevan un botón «© Autoría y licencia», que las herramientas
añaden a las copias de la web sin tocar los originales.
