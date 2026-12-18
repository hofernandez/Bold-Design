/* ==========================================================
   Bold Design | main.js (JavaScript Vanilla, sin librerías)
   1 Configuración · 2 Utilidades · 3 API (fetch + try/catch)
   4 Catálogo y filtros · 5 Carrito · 6 Preferencias de vista
   7 Navegación · 8 Formulario · 9 Arranque
   ========================================================== */

"use strict";

/* ---------- 1. Configuración ---------- */
const API_BASE = "https://dummyjson.com/products/category/";
const CATEGORIAS_API = ["furniture", "home-decoration", "kitchen-accessories"];
const NOMBRES_CATEGORIA = {
  "furniture": "Mobiliario",
  "home-decoration": "Decoración",
  "kitchen-accessories": "Cocina",
};
const ESCALA = { min: 85, max: 140, paso: 10, defecto: 100 };

const estado = {
  productos: [],
  carrito: [], // [{ id, title, price, cantidad }]
};

/* ---------- 2. Utilidades ---------- */
const $ = (selector, ambito = document) => ambito.querySelector(selector);
const $$ = (selector, ambito = document) => [...ambito.querySelectorAll(selector)];

const formatoPrecio = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

function guardar(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch (error) {
    console.warn("No se pudo guardar en localStorage:", error);
  }
}

function leer(clave, porDefecto) {
  try {
    const bruto = localStorage.getItem(clave);
    return bruto === null ? porDefecto : JSON.parse(bruto);
  } catch (error) {
    return porDefecto;
  }
}

function normalizar(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/* ---------- 3. API externa asíncrona ---------- */
async function pedirCategoria(slug) {
  const respuesta = await fetch(`${API_BASE}${slug}`);
  if (!respuesta.ok) {
    throw new Error(`El servidor respondió con el código ${respuesta.status}.`);
  }
  const datos = await respuesta.json();
  if (!Array.isArray(datos.products)) {
    throw new Error("La respuesta del servidor no tiene el formato esperado.");
  }
  return datos.products;
}

async function cargarProductos() {
  mostrarCargando();
  try {
    const listas = await Promise.all(CATEGORIAS_API.map(pedirCategoria));
    estado.productos = listas.flat();
    if (estado.productos.length === 0) {
      throw new Error("El catálogo ha llegado vacío.");
    }
    rellenarCategorias();
    ocultarEstados();
    aplicarFiltros();
  } catch (error) {
    console.error("Error al cargar el catálogo:", error);
    mostrarError(
      error instanceof TypeError
        ? "No hay conexión con el servidor. Revisa tu red e inténtalo de nuevo."
        : `No hemos podido cargar el catálogo. ${error.message}`
    );
  }
}

function mostrarCargando() {
  $("#status-loading").hidden = false;
  $("#status-error").hidden = true;
  $("#status-empty").hidden = true;
  $("#product-grid").replaceChildren();
  $("#results-count").textContent = "";
}

function mostrarError(mensaje) {
  $("#status-loading").hidden = true;
  $("#status-error").hidden = false;
  $("#error-message").textContent = mensaje;
}

function ocultarEstados() {
  $("#status-loading").hidden = true;
  $("#status-error").hidden = true;
}

/* ---------- 4. Catálogo y filtros ---------- */
function rellenarCategorias() {
  const select = $("#category");
  const actual = select.value;
  select.replaceChildren(new Option("Todas las categorías", "todas"));
  CATEGORIAS_API.forEach((slug) => {
    select.append(new Option(NOMBRES_CATEGORIA[slug] || slug, slug));
  });
  select.value = actual && [...select.options].some((o) => o.value === actual) ? actual : "todas";
}

function aplicarFiltros() {
  const texto = normalizar($("#search").value.trim());
  const categoria = $("#category").value;
  const orden = $("#sort").value;

  let lista = estado.productos.filter((p) => {
    const coincideTexto = normalizar(`${p.title} ${p.description}`).includes(texto);
    const coincideCategoria = categoria === "todas" || p.category === categoria;
    return coincideTexto && coincideCategoria;
  });

  const ordenadores = {
    "precio-asc": (a, b) => a.price - b.price,
    "precio-desc": (a, b) => b.price - a.price,
    "valoracion": (a, b) => b.rating - a.rating,
  };
  if (ordenadores[orden]) lista = [...lista].sort(ordenadores[orden]);

  pintarProductos(lista);
}

function crearTarjeta(producto) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "card";

  const media = document.createElement("div");
  media.className = "card-media";
  const img = document.createElement("img");
  img.src = producto.thumbnail;
  img.alt = `${producto.title}, producto de ${NOMBRES_CATEGORIA[producto.category] || producto.category}`;
  img.width = 300;
  img.height = 300;
  img.loading = "lazy";
  media.append(img);

  const cuerpo = document.createElement("div");
  cuerpo.className = "card-body";

  const etiqueta = document.createElement("span");
  etiqueta.className = "card-category";
  etiqueta.textContent = NOMBRES_CATEGORIA[producto.category] || producto.category;

  const titulo = document.createElement("h3");
  titulo.textContent = producto.title;

  const meta = document.createElement("p");
  meta.className = "card-meta";
  const valoracion = document.createElement("span");
  valoracion.textContent = `Valoración ${producto.rating.toFixed(1)}/5`;
  const stock = document.createElement("span");
  stock.textContent = producto.stock > 0 ? `${producto.stock} en stock` : "Agotado";
  meta.append(valoracion, stock);

  const pie = document.createElement("div");
  pie.className = "card-footer";
  const precio = document.createElement("span");
  precio.className = "card-price";
  precio.textContent = formatoPrecio.format(producto.price);

  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "btn btn-primary";
  boton.dataset.add = producto.id;
  boton.textContent = "Añadir";
  boton.setAttribute("aria-label", `Añadir ${producto.title} al carrito`);
  if (producto.stock === 0) boton.disabled = true;

  pie.append(precio, boton);
  cuerpo.append(etiqueta, titulo, meta, pie);
  tarjeta.append(media, cuerpo);
  return tarjeta;
}

function pintarProductos(lista) {
  const rejilla = $("#product-grid");
  rejilla.replaceChildren(...lista.map(crearTarjeta));
  $("#status-empty").hidden = lista.length > 0;
  const total = estado.productos.length;
  $("#results-count").textContent =
    lista.length === 1
      ? `1 pieza de ${total}`
      : `${lista.length} piezas de ${total}`;
}

function iniciarCatalogo() {
  const formulario = $("#filters");
  formulario.addEventListener("input", aplicarFiltros);
  formulario.addEventListener("submit", (e) => e.preventDefault());
  formulario.addEventListener("reset", () => {
    // El reset vacía los campos después del evento: esperamos un ciclo.
    setTimeout(aplicarFiltros, 0);
  });
  $("#retry").addEventListener("click", cargarProductos);

  $("#product-grid").addEventListener("click", (e) => {
    const boton = e.target.closest("[data-add]");
    if (!boton) return;
    anadirAlCarrito(Number(boton.dataset.add));
  });
}

/* ---------- 5. Carrito ---------- */
function anadirAlCarrito(id) {
  const producto = estado.productos.find((p) => p.id === id);
  if (!producto) return;
  const existente = estado.carrito.find((l) => l.id === id);
  if (existente) {
    existente.cantidad += 1;
  } else {
    estado.carrito.push({ id, title: producto.title, price: producto.price, cantidad: 1 });
  }
  guardar("bold-carrito", estado.carrito);
  pintarCarrito();
}

function quitarDelCarrito(id) {
  estado.carrito = estado.carrito.filter((l) => l.id !== id);
  guardar("bold-carrito", estado.carrito);
  pintarCarrito();
}

function pintarCarrito() {
  const lista = $("#cart-list");
  const unidades = estado.carrito.reduce((suma, l) => suma + l.cantidad, 0);
  const total = estado.carrito.reduce((suma, l) => suma + l.cantidad * l.price, 0);

  lista.replaceChildren(
    ...estado.carrito.map((linea) => {
      const li = document.createElement("li");
      li.className = "cart-item";
      const nombre = document.createElement("span");
      nombre.className = "cart-item-name";
      nombre.textContent = `${linea.cantidad} × ${linea.title}`;
      const precio = document.createElement("span");
      precio.textContent = formatoPrecio.format(linea.cantidad * linea.price);
      const quitar = document.createElement("button");
      quitar.type = "button";
      quitar.className = "btn btn-secondary btn-icon";
      quitar.dataset.remove = linea.id;
      quitar.textContent = "✕";
      quitar.setAttribute("aria-label", `Quitar ${linea.title} del carrito`);
      li.append(nombre, precio, quitar);
      return li;
    })
  );

  const contador = $("#cart-count");
  contador.textContent = unidades;
  contador.setAttribute("aria-label", `${unidades} ${unidades === 1 ? "producto" : "productos"}`);
  $("#cart-total").textContent = formatoPrecio.format(total);
  $("#cart-empty").hidden = unidades > 0;
  $("#cart-clear").disabled = unidades === 0;
}

function iniciarCarrito() {
  estado.carrito = leer("bold-carrito", []);
  if (!Array.isArray(estado.carrito)) estado.carrito = [];

  const boton = $("#cart-toggle");
  const panel = $("#cart-panel");
  boton.addEventListener("click", () => {
    const abierto = boton.getAttribute("aria-expanded") === "true";
    boton.setAttribute("aria-expanded", String(!abierto));
    panel.hidden = abierto;
  });

  $("#cart-list").addEventListener("click", (e) => {
    const quitar = e.target.closest("[data-remove]");
    if (quitar) quitarDelCarrito(Number(quitar.dataset.remove));
  });

  $("#cart-clear").addEventListener("click", () => {
    estado.carrito = [];
    guardar("bold-carrito", estado.carrito);
    pintarCarrito();
  });

  pintarCarrito();
}

/* ---------- 6. Preferencias de vista (tema y tamaño de texto) ---------- */
function aplicarTema(tema) {
  document.documentElement.dataset.theme = tema;
  const oscuro = tema === "dark";
  const boton = $("#theme-toggle");
  boton.setAttribute("aria-pressed", String(oscuro));
  boton.setAttribute("aria-label", oscuro ? "Activar modo claro" : "Activar modo oscuro");
  $("#theme-icon").textContent = oscuro ? "☀" : "◐";
  guardar("bold-tema", tema);
}

function aplicarEscala(valor) {
  const escala = Math.min(ESCALA.max, Math.max(ESCALA.min, valor));
  document.documentElement.style.setProperty("--scale", `${escala}%`);
  $("#font-down").disabled = escala <= ESCALA.min;
  $("#font-up").disabled = escala >= ESCALA.max;
  guardar("bold-escala", escala);
  return escala;
}

function iniciarPreferencias() {
  const prefiereOscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
  aplicarTema(leer("bold-tema", prefiereOscuro ? "dark" : "light"));

  let escala = aplicarEscala(leer("bold-escala", ESCALA.defecto));

  $("#theme-toggle").addEventListener("click", () => {
    aplicarTema(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
  $("#font-up").addEventListener("click", () => {
    escala = aplicarEscala(escala + ESCALA.paso);
  });
  $("#font-down").addEventListener("click", () => {
    escala = aplicarEscala(escala - ESCALA.paso);
  });
}

/* ---------- 7. Navegación (menú colapsable e indicador activo) ---------- */
function iniciarNavegacion() {
  const boton = $("#nav-toggle");
  const menu = $("#main-nav");

  const alternarMenu = (abrir) => {
    menu.classList.toggle("is-open", abrir);
    boton.setAttribute("aria-expanded", String(abrir));
    boton.setAttribute("aria-label", abrir ? "Cerrar menú de navegación" : "Abrir menú de navegación");
  };

  boton.addEventListener("click", () => {
    alternarMenu(boton.getAttribute("aria-expanded") !== "true");
  });
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) alternarMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") alternarMenu(false);
  });

  const enlaces = $$("[data-section]", menu);
  const marcarActivo = (id) => {
    enlaces.forEach((enlace) => {
      const activo = enlace.dataset.section === id;
      enlace.classList.toggle("is-active", activo);
      if (activo) enlace.setAttribute("aria-current", "true");
      else enlace.removeAttribute("aria-current");
    });
  };

  const secciones = $$("main section[id]");
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) marcarActivo(entrada.target.id);
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  secciones.forEach((s) => observador.observe(s));
  marcarActivo("inicio");

  // La última sección puede no llegar a la franja central: al final de la página la marcamos igualmente.
  window.addEventListener(
    "scroll",
    () => {
      const alFinal = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (alFinal) marcarActivo(secciones[secciones.length - 1].id);
    },
    { passive: true }
  );
}

/* ---------- 8. Formulario con validación en tiempo real ---------- */
function iniciarFormulario() {
  const formulario = $("#order-form");
  const enviar = $("#order-submit");
  const campos = $$("input:not([type=checkbox]), select, textarea, input[type=checkbox]", formulario);

  const mensajeDeError = (campo) => {
    const v = campo.validity;
    if (v.valueMissing) return "Este campo es obligatorio.";
    if (v.typeMismatch) return "Introduce un correo con formato nombre@dominio.es.";
    if (v.tooShort) return `Escribe al menos ${campo.minLength} caracteres.`;
    if (v.rangeUnderflow) return `El importe mínimo es ${campo.min} €.`;
    if (v.rangeOverflow) return `El importe máximo es ${campo.max} €.`;
    if (v.stepMismatch) return `Usa múltiplos de ${campo.step} €.`;
    return campo.validationMessage;
  };

  const validar = (campo, mostrar) => {
    const error = $(`#${campo.id}-error`);
    if (!error) return; // el textarea es opcional y no tiene mensaje de error
    const valido = campo.checkValidity();
    if (mostrar) {
      campo.classList.toggle("is-valid", valido);
      campo.classList.toggle("is-invalid", !valido);
      campo.setAttribute("aria-invalid", String(!valido));
      error.textContent = valido ? "" : mensajeDeError(campo);
    }
  };

  const actualizarBoton = () => {
    enviar.disabled = !formulario.checkValidity();
  };

  campos.forEach((campo) => {
    campo.addEventListener("input", () => {
      validar(campo, true);
      actualizarBoton();
    });
    campo.addEventListener("blur", () => validar(campo, true));
  });

  formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!formulario.checkValidity()) {
      campos.forEach((c) => validar(c, true));
      return;
    }
    const nombre = $("#nombre").value.trim().split(" ")[0];
    formulario.reset();
    campos.forEach((c) => {
      c.classList.remove("is-valid", "is-invalid");
      c.removeAttribute("aria-invalid");
      const error = $(`#${c.id}-error`);
      if (error) error.textContent = "";
    });
    actualizarBoton();
    $("#form-feedback").textContent = `Gracias, ${nombre}. Hemos recibido tu encargo y te responderemos en dos días laborables.`;
  });

  actualizarBoton();
}

/* ---------- 9. Arranque ---------- */
document.addEventListener("DOMContentLoaded", () => {
  iniciarPreferencias();
  iniciarNavegacion();
  iniciarCatalogo();
  iniciarCarrito();
  iniciarFormulario();
  cargarProductos();
});
