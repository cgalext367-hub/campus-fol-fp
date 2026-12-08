# Campus FOL FP

Plataforma web educativa con cinco módulos de Formación Profesional:
**IPE I, IPE II, Sostenibilidad, FOL y Seguridad Vial.**

Cada módulo es un «edificio» del campus. Dentro, cada unidad didáctica tiene cinco apartados:

| Apartado | Qué contiene |
|---|---|
| **Presentación** | Situación de partida y presentaciones de la unidad |
| **Aprende** | Mapa de la unidad (contenidos de la programación), ideas clave y materiales |
| **Practica** | Caso práctico con pistas y actividades |
| **Juega** | Juegos de la profesora y minijuego «Decide» |
| **Comprueba** | Criterios de evaluación de la unidad y autoevaluación |

Los títulos, el orden de las unidades, los resultados de aprendizaje (RA) y los criterios de evaluación (CE)
salen literalmente de las programaciones didácticas del centro. Los contenidos nuevos que no son de la profesora
llevan la etiqueta **«Creado por Claude»**.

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
│   ├── ilustraciones.js  Textos alternativos de las ilustraciones
│   └── <módulo>/
│       ├── programacion.js   RA, unidades, CE y contenidos (de la programación del centro)
│       ├── recursos.js       Materiales de la profesora en cada unidad y apartado
│       └── claude.js         Contenidos «Creado por Claude»: ideas clave, caso, autoevaluación y «Decide»
├── img/                  Ilustraciones isométricas (SVG): campus, edificios, unidades y juegos
└── recursos/<módulo>/    Copias de los materiales (PDF, vídeos, imágenes, juegos HTML)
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
  "archivo": "recursos/sost/ud3-resumen.pdf"     // o "enlace": "https://…" para una web externa
}
```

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

## Autoría

- Materiales, presentaciones, juegos y actividades enlazadas: de la profesora del módulo.
- Ilustraciones isométricas, diseño y código de la web, y contenidos marcados «Creado por Claude»:
  elaborados con Claude (Anthropic) a partir de las programaciones didácticas.
- Tipografías Sora e Inter (licencia SIL Open Font License; ver `fonts/OFL-*.txt`), incluidas en la web.
