# Guía de Git, GitHub y Vercel

El enunciado exige **entre 6 y 8 commits reales y progresivos**. No los falsees: haz cada commit cuando hayas terminado de probar esa parte.

## 1. Crear el repositorio

1. En https://github.com/new crea `bold-design` como **Public**, sin README ni .gitignore.
2. En la carpeta del proyecto:

```bash
git init -b main
git add index.html css js assets README.md
git commit -m "chore: estructura inicial de carpetas y archivos"
git remote add origin https://github.com/TU-USUARIO/bold-design.git
git push -u origin main
```

## 2. Secuencia de commits sugerida

Haz cada paso añadiendo y probando una parte distinta (puedes ir pegando el código por bloques):

| # | Mensaje | Contenido |
|---|---|---|
| 1 | `chore: estructura inicial de carpetas y archivos` | Archivos vacíos o con esqueleto |
| 2 | `feat: maquetación semántica en html` | `index.html` completo |
| 3 | `style: variables css, reset y layout mobile-first` | Variables, reset, header, hero |
| 4 | `style: catálogo, tabla, formulario y modo escritorio` | Componentes y `@media` |
| 5 | `feat: consumo de api dummyjson con async/await y try/catch` | `cargarProductos` y estados |
| 6 | `feat: buscador, filtros y ordenación en tiempo real` | `aplicarFiltros` |
| 7 | `feat: carrito, modo oscuro y tamaño de texto` | Carrito y preferencias |
| 8 | `docs: readme con planificación, capturas y declaración de ia` | README final |

## 3. Desplegar en Vercel

1. Entra en https://vercel.com con tu cuenta de GitHub.
2. **Add New → Project** e importa `bold-design`.
3. *Framework Preset*: **Other**. Deja vacíos *Build Command* y *Output Directory*.
4. Pulsa **Deploy**. Cada `git push` a `main` vuelve a desplegar automáticamente.
5. Copia la URL `https://…vercel.app` al README y a la tabla del documento Word.

## 4. Comprobación final

- [ ] El repositorio es público y los enlaces del README abren.
- [ ] La web de Vercel carga el catálogo (si no, abre la consola del navegador).
- [ ] Probado en móvil (modo responsive de DevTools) y en escritorio.
- [ ] Capturas añadidas a `assets/` y enlazadas en el README.
- [ ] Menú, carrito, tema, A−/A+, filtros y formulario funcionan.
