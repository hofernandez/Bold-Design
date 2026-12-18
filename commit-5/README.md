# Bold Design

Tienda online de mobiliario y decoración de diseño con carácter. Proyecto del módulo **M04/0373 Lenguajes de marcas y sistemas de gestión de información** (La Salle FP Online), hecho solo con HTML5, CSS3 y JavaScript Vanilla.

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
| Nombre y URL API externa | DummyJSON, categorías `furniture`, `home-decoration` y `kitchen-accessories`: `https://dummyjson.com/products/category/{categoria}` |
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

## 5. Criterios técnicos cumplidos
- **HTML5 semántico:** `header`, `nav`, `main`, `section`, `aside`, `figure`, `footer`, `address`; jerarquía `h1 > h2 > h3`; `lang="es"`, `charset`, `viewport`, favicon y `script defer`; rutas relativas; imágenes con `alt`.
- **CSS:** Mobile-First con `@media (min-width: …)`; CSS Grid para la estructura global y Flexbox en componentes; variables en `:root` (colores, fuentes, espaciado, sombras); unidades relativas; separación mínima de 8 px y 16 px a los bordes; elementos táctiles de 48 px como mínimo; estados `hover`, `focus-visible`, `active`, `disabled`, válido e inválido; `prefers-reduced-motion`.

