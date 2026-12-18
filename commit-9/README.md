# Bold Design

Tienda online de mobiliario y decoración de diseño con carácter. Proyecto del módulo **M04/0373 Lenguajes de marcas y sistemas de gestión de información** (La Salle FP Online), hecho solo con HTML5, CSS3 y JavaScript Vanilla, sin librerías ni frameworks.

- **Web publicada:** https://TU-PROYECTO.vercel.app
- **Repositorio:** https://github.com/hofernandez/Bold-Design.git

> Sustituye `TU-PROYECTO` y `TU-USUARIO` por tus datos reales antes de entregar y comprueba que ambos enlaces abren.

## 1. Tabla de planificación

| Requisito | Respuesta |
|---|---|
| Temática | Tienda online de mobiliario y objetos de decoración de diseño (mesas, sillas, lámparas, cocina). |
| Objetivo | Permitir al usuario buscar y filtrar el catálogo en tiempo real, añadir piezas a un carrito y pedir presupuesto de una pieza a medida mediante un formulario. |
| Target | Personas de 25 a 45 años que amueblan su primera vivienda o renuevan su casa y valoran el diseño. |
| Alcance | Nacional (España). |
| Nombre del sitio | Bold Design |
| Logo del sitio | [`assets/logo.svg`](assets/logo.svg) |
| Paleta de colores | Primario cobalto `#2230E8` · Acento amarillo `#FFD400` · Acento rosa `#FF4D8D` · Texto `#0A1033` · Fondo `#F4F5FB` · Superficie alterna `#E8EAF8` |
| Nombre y URL API externa | DummyJSON, categorías `furniture`, `home-decoration` y `kitchen-accessories`: `https://dummyjson.com/products/category` |
| Tipografía principal | Archivo Black (títulos). H1 clamp 40–88 px, H2 clamp 28–44 px, H3 18 px. |
| Tipografía secundaria | Work Sans (párrafos y formularios). Tamaño de párrafo 16 px (1 rem). |
| Repositorio GitHub | https://github.com/hofernandez/Bold-Design.git |
| Despliegue Vercel | https://bold-design-nine.vercel.app?_vercel_share=hSYJiOdzOmcVuYdnCDSq9JO8hlRdJWMd |

## 2. Bocetos

| Móvil (Mobile-First) | Escritorio |
|---|---|
| ![Boceto móvil](assets/boceto-mobile.png) | ![Boceto escritorio](assets/boceto-desktop.png) |

## 3. Estructura del proyecto

```
/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── assets/
    ├── logo.svg
    ├── favicon.svg
    ├── materiales.svg
    ├── boceto-mobile.png / .svg
    └── boceto-desktop.png / .svg
```

## 4. Cómo funciona

1. **Inicio.** Cabecera fija con logo, navegación y controles. El enlace de la sección visible se marca en azul (`IntersectionObserver`).
2. **Catálogo.** Al cargar, la web pide a DummyJSON tres categorías con `fetch()` y `async/await` dentro de `try...catch`. Mientras responde se muestra un indicador de carga; si falla, un aviso con el botón «Reintentar». El usuario puede:
   - buscar por nombre o descripción (sin tildes ni mayúsculas) mientras escribe,
   - filtrar por categoría,
   - ordenar por precio o valoración,
   - añadir piezas al carrito.
3. **Materiales.** Tabla accesible con `caption`, `scope` y desplazamiento horizontal en pantallas pequeñas.
4. **Encargos.** Formulario con cinco campos, un `<select>`, etiquetas asociadas con `for`/`id` y validación nativa. Cada campo se marca en verde o rojo en tiempo real con su mensaje de error, y el botón de envío permanece desactivado hasta que todo es válido.

### Controles interactivos (JavaScript)

| Control | Qué hace |
|---|---|
| Botón hamburguesa | Colapsa y despliega el menú en móvil (`aria-expanded`). También se cierra con `Esc`. |
| Botón Carrito | Despliega y pliega el panel del carrito. |
| Botón de tema | Alterna modo claro y oscuro. Respeta `prefers-color-scheme` y recuerda la elección. |
| A− / A+ | Reduce o aumenta el tamaño de texto de toda la web (85 % a 140 %). |

El carrito, el tema y el tamaño de texto se guardan en `localStorage`.

### Capturas de pantalla

Añade aquí tus capturas una vez desplegada la web (carpeta `assets/`):

```markdown
![Inicio](assets/captura-inicio.png)
![Catálogo con filtros](assets/captura-catalogo.png)
![Modo oscuro](assets/captura-oscuro.png)
![Formulario con validación](assets/captura-formulario.png)
![Vista móvil](assets/captura-movil.png)
```

## 5. Criterios técnicos cumplidos

- **HTML5 semántico:** `header`, `nav`, `main`, `section`, `aside`, `figure`, `footer`, `address`; jerarquía `h1 > h2 > h3`; `lang="es"`, `charset`, `viewport`, favicon y `script defer`; rutas relativas; imágenes con `alt`.
- **CSS:** Mobile-First con `@media (min-width: …)`; CSS Grid para la estructura global y Flexbox en componentes; variables en `:root` (colores, fuentes, espaciado, sombras); unidades relativas; separación mínima de 8 px y 16 px a los bordes; elementos táctiles de 48 px como mínimo; estados `hover`, `focus-visible`, `active`, `disabled`, válido e inválido; `prefers-reduced-motion`.
- **JavaScript:** sin dependencias, DOM creado con `createElement`, eventos delegados, `fetch` con `async/await` y `try...catch`, estados de carga, error y vacío.

## 6. Declaración transparente de IA

Herramienta consultada: **Claude (Anthropic)**.

- Generación de la primera versión del código HTML, CSS y JavaScript.
- Propuesta de identidad visual, paleta y tipografías.
- Generación de los bocetos (SVG) y de este README.

> Revisa este apartado y ajústalo con total honestidad a lo que hayas hecho tú: qué has entendido, modificado y probado por tu cuenta.

## 7. Despliegue y control de versiones

Consulta [`GUIA-DESPLIEGUE.md`](GUIA-DESPLIEGUE.md) para los comandos de Git y los pasos de Vercel.
