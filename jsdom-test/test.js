// Test jsdom de Tu Carrera Sí (durable: ~/workspace/pagina-web/jsdom-test/).
// Corre con: cd ~/workspace/pagina-web/jsdom-test && node test.js
// tras `npm run build` en ~/workspace/pagina-web.
// jsdom NO ejecuta scripts type="module": se inyectan los chunks de
// dist/_astro/ y los scripts en línea como <script> clásicos envueltos
// en IIFE. Sin IntersectionObserver, el script de animaciones retorna
// antes de esconder nada (sin .reveal), así que el revelado no se prueba
// aquí; se prueba su red de seguridad en el código.
const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const ROOT = "/home/hatch/workspace/pagina-web";
const DIST = path.join(ROOT, "dist");
const ASTRO = path.join(DIST, "_astro");

let total = 0;
let fallos = 0;
function check(name, ok, extra) {
  total++;
  if (ok) console.log("OK  " + name + (extra ? " — " + extra : ""));
  else {
    fallos++;
    console.log("FALLO  " + name + (extra ? " — " + extra : ""));
  }
}
function text(el) {
  return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
}
function click(win, el) {
  el.dispatchEvent(new win.MouseEvent("click", { bubbles: true, cancelable: true }));
}
function fireInput(win, el, value) {
  el.value = value;
  el.dispatchEvent(new win.Event("input", { bubbles: true }));
}
function fireChange(win, el, value) {
  el.value = value;
  el.dispatchEvent(new win.Event("change", { bubbles: true }));
}
function enviarForm(win, form) {
  form.dispatchEvent(new win.Event("submit", { bubbles: true, cancelable: true }));
}
function esperar(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
// Checks asíncronos (p. ej. envíos con fetch simulado): se registran
// aquí y el resumen final espera a que todos terminen.
const pendientes = [];
function asyncTest(fn) {
  pendientes.push(
    fn().catch((err) => {
      total++;
      fallos++;
      console.log("FALLO  test asíncrono: " + (err && err.stack ? err.stack : String(err)));
    }),
  );
}

// Carga una página del build y ejecuta sus scripts de cliente.
// `opciones.hoy` ("YYYY-MM-DD") fija la fecha que ve el cliente (para
// probar las alertas con un día concreto); `opciones.storage` siembra
// localStorage antes de que corra ningún script.
function loadPage(rel, opciones) {
  const file = rel === "/" ? "index.html" : rel.replace(/^\//, "").replace(/\/$/, "") + "/index.html";
  const html = fs.readFileSync(path.join(DIST, file), "utf8");
  const dom = new JSDOM(html, {
    url: "https://pagina-web.jerplay6.workers.dev" + (rel === "/" ? "/" : rel + "/"),
    runScripts: "dangerously",
    beforeParse(window) {
      const semillas = (opciones && opciones.storage) || {};
      for (const [k, v] of Object.entries(semillas)) window.localStorage.setItem(k, v);
      // jsdom no trae fetch: los tests que simulan envíos lo inyectan
      // con `opciones.fetch` (nunca se llama al Worker real).
      if (opciones && opciones.fetch) window.fetch = opciones.fetch;
    },
  });
  const win = dom.window;
  const doc = win.document;
  // Fecha fija para el cliente: `new Date()` y `Date.now()` devuelven
  // ese día a mediodía local; el resto de Date pasa tal cual.
  if (opciones && opciones.hoy) {
    const RealDate = win.Date;
    const [y, m, d] = opciones.hoy.split("-").map(Number);
    const fija = new RealDate(y, m - 1, d, 12, 0, 0);
    function Fecha(...args) {
      return args.length === 0 ? new RealDate(fija) : new RealDate(...args);
    }
    Fecha.now = () => fija.getTime();
    Fecha.parse = RealDate.parse.bind(RealDate);
    Fecha.UTC = RealDate.UTC.bind(RealDate);
    Object.setPrototypeOf(Fecha, RealDate);
    Fecha.prototype = RealDate.prototype;
    win.Date = Fecha;
  }
  win.Element.prototype.scrollIntoView = function () {};
  const scripts = [...doc.querySelectorAll('script[type="module"]')];
  for (const s of scripts) {
    let code = "";
    if (s.src) {
      const p = path.join(ASTRO, s.src.split("/").pop());
      if (!fs.existsSync(p)) continue;
      // Vite parte en chunks compartidos lo que usan varias entradas
      // (p. ej. src/lib/favoritas.ts): un chunk con `import` no corre
      // como script clásico, así que se resuelven los imports
      // estáticos en línea, recursivamente, y se quitan los `export`.
      code = resolverChunk(s.src.split("/").pop(), new Set());
      code = code.replace(/^export\s+(default\s+)?/gm, "");
      code = code.replace(/export\s*\{[^}]*\};?/g, "");
    } else {
      code = s.textContent;
    }
    if (!code.trim()) continue;
    const el = doc.createElement("script");
    el.textContent = "(function(){\n" + code + "\n})();";
    doc.body.appendChild(el);
  }
  return { dom, win, doc };
}

// Devuelve el código de un script de entrada de dist/_astro con sus
// imports estáticos relativos resueltos en línea y sin `export`.
// Cada chunk del árbol se emite UNA sola vez, en orden de dependencias,
// como `const __chunk_X = (() => {...})();` en el ámbito del script:
// así sus identificadores minificados (una letra) no chocan entre sí
// y un chunk compartido (p. ej. src/lib/i18n.ts, importado a la vez
// por un lib y por el cliente) se ejecuta una sola vez y todos sus
// importadores se ligan a la misma variable. El chunk de entrada se
// emite al final, sin envolver (loadPage quita sus `export`).
function resolverChunk(nombre, _vistos) {
  const orden = []; // chunks en post-orden: dependencias antes que dependientes
  const visitados = new Set();
  (function visitar(n) {
    if (visitados.has(n)) return;
    visitados.add(n);
    const code = fs.readFileSync(path.join(ASTRO, n), "utf8");
    for (const m of code.matchAll(
      /import\s*(?:([\w${},\s*]+?)\s*from\s*)?["']\.\/([^"']+)["'];?/g,
    )) {
      visitar(m[2]);
    }
    orden.push(n);
  })(nombre);
  const entrada = orden.pop();
  let salida = "";
  for (const chunk of orden) salida += emitirChunk(chunk) + "\n";
  salida += emitirEntrada(entrada);
  return salida;
}

// Variable que guarda los exports de un chunk en el ámbito del script.
function nombreVariable(chunk) {
  return "__chunk_" + chunk.replace(/[^a-zA-Z0-9]/g, "_");
}

// Mapa local -> exportado, del `export{a as b, c};` de un chunk.
function mapaExports(code) {
  const mapa = new Map();
  const exp = code.match(/export\s*\{([^}]*)\}/);
  if (exp) {
    for (const parte of exp[1].split(",")) {
      const m = parte.trim().match(/^([\w$]+)(?:\s+as\s+([\w$]+))?$/);
      if (m) mapa.set(m[1], m[2] || m[1]);
    }
  }
  return mapa;
}

// Sustituye los imports estáticos de un código por ligas a las
// variables de los chunks ya emitidos. Solo se soportan imports
// nombrados, que son los que emite Vite en este build.
function sustituirImports(code) {
  return code.replace(
    /import\s*(?:([\w${},\s*]+?)\s*from\s*)?["']\.\/([^"']+)["'];?/g,
    (_m, clause, dep) => ligarDesdeCache(nombreVariable(dep), clause),
  );
}

// Liga los nombres que pide un `import` desde la variable con los
// exports de un chunk ya emitido en este script.
function ligarDesdeCache(variable, clause) {
  if (!clause) return "";
  const nombres = clause.replace(/[{}]/g, "").split(",").map((s) => s.trim()).filter(Boolean);
  const ns = nombres.find((n) => n.startsWith("*"));
  if (ns) {
    const alias = ns.replace(/^\*\s+as\s+/, "").trim();
    return "const " + alias + " = " + variable + ";";
  }
  const ligas = nombres
    .map((n) => {
      const m = n.match(/^([\w$]+)(?:\s+as\s+([\w$]+))?$/);
      if (!m) return null;
      return (m[1] === "*" ? null : m[1]) + ":" + (m[2] || m[1]);
    })
    .filter(Boolean);
  return "const {" + ligas.join(",") + "} = " + variable + ";";
}

// Emite un chunk dependencia como IIFE que devuelve sus exports.
function emitirChunk(chunk) {
  let code = fs.readFileSync(path.join(ASTRO, chunk), "utf8");
  const mapa = mapaExports(code);
  code = sustituirImports(code);
  code = code.replace(/export\s*\{[^}]*\};?/g, "");
  const cuerpo =
    code + "\nreturn {" + [...mapa.entries()].map(([loc, exp]) => exp + ":" + loc).join(",") + "};";
  return "const " + nombreVariable(chunk) + " = (() => {\n" + cuerpo + "\n})();";
}

// Emite el chunk de entrada con sus imports ligados a las variables.
function emitirEntrada(chunk) {
  const code = fs.readFileSync(path.join(ASTRO, chunk), "utf8");
  return sustituirImports(code);
}

function cssCompilado() {
  const f = fs.readdirSync(ASTRO).find((n) => n.endsWith(".css"));
  return fs.readFileSync(path.join(ASTRO, f), "utf8");
}
const css = cssCompilado();

// ---------- Layout y diseño ----------
{
  const { doc } = loadPage("/");
  check("home: título", text(doc.querySelector("title")).includes("Tu Carrera Sí"));
  check(
    "home: meta Open Graph",
    !!doc.querySelector('meta[property="og:title"]') &&
      !!doc.querySelector('meta[property="og:description"]') &&
      (doc.querySelector('meta[property="og:description"]') || { content: "" }).content.length > 20,
  );
  check(
    "home: fuente Poppins",
    [...doc.querySelectorAll('link[href*="fonts.googleapis"]')].some((l) => l.href.includes("family=Poppins:wght@400;500;600;700;800")),
  );
  check("home: logo", text(doc.querySelector(".logo")).includes("Tu Carrera"));
  const nav = [...doc.querySelectorAll(".nav nav a")].map((a) => a.getAttribute("href"));
  check(
    "home: menú con 6 enlaces",
    ["/puntajes", "/pensum", "/universidades", "/becas", "/simulador", "/quienes-somos"].every((h) =>
      nav.includes(h),
    ),
    nav.join(","),
  );
  check("home: pie con copyright Juan Romero", text(doc.querySelector("footer")).includes("© 2026 Juan Romero"));
  check("home: sin emojis en títulos", !/[\u{1F300}-\u{1FAFF}]/u.test(text(doc.querySelector("main"))));
}
check("CSS compilado sin movimiento reducido (siempre prendido)", !css.includes("prefers-reduced-motion"));
check("CSS compilado con fondo oscuro #070d1a", css.includes("#070d1a") || css.includes("#070D1A"));
check("CSS compilado con animación de rejilla", css.includes("@keyframes pan-rejilla"));
check("CSS compilado con cinta en movimiento", css.includes("@keyframes cinta-mover"));
{
  const anim = fs.readFileSync(path.join(ASTRO, fs.readdirSync(ASTRO).find((n) => n.startsWith("Layout.astro"))), "utf8");
  check("home: red de seguridad del revelado", anim.includes(".reveal:not(.reveal-visible)"));
}

// ---------- Responsive + pantalla de carga ----------
{
  const rutas16 = ["/", "/becas", "/calendario", "/comparar", "/costos", "/donde-estudiar", "/favoritas", "/pensum", "/ponderado", "/preguntas-frecuentes", "/puntajes", "/quienes-somos", "/si-no-me-alcanza", "/simulador", "/test-vocacional", "/universidades"];
  // Loader y hamburguesa en las 16 páginas (van en Layout/Header).
  const sinLoader = [];
  const sinMenu = [];
  for (const r of rutas16) {
    const { doc } = loadPage(r);
    if (!doc.getElementById("cargando")) sinLoader.push(r);
    if (!doc.getElementById("menuBtn") || !doc.getElementById("menuMovil")) sinMenu.push(r);
  }
  check("responsive: loader en las 16 páginas", sinLoader.length === 0, sinLoader.join(",") || "16/16");
  check("responsive: botón hamburguesa y menú en las 16 páginas", sinMenu.length === 0, sinMenu.join(",") || "16/16");
  // Zoom con dos dedos bloqueado en las 16 páginas (responsive fijo).
  const sinBloqueoZoom = [];
  for (const r of rutas16) {
    const { doc } = loadPage(r);
    const vp = doc.querySelector('meta[name="viewport"]');
    const c = vp ? vp.getAttribute("content") || "" : "";
    if (!c.includes("maximum-scale=1") || !c.includes("user-scalable=no")) sinBloqueoZoom.push(r);
  }
  check("responsive: viewport sin zoom en las 16 páginas", sinBloqueoZoom.length === 0, sinBloqueoZoom.join(",") || "16/16");
  check("responsive: gesturestart cancelado (iOS)", fs.readFileSync(path.join(ASTRO, fs.readdirSync(ASTRO).find((f) => f.includes("Layout.astro_astro_type_script"))), "utf8").includes("gesturestart"));
  check("responsive: sin movimiento horizontal (overflow-x clip)", css.includes("overflow-x:clip"));
}

// ---------- Tipografía estilo Spotify (Poppins) + iconos Phosphor ----------
{
  const rutas16 = ["/", "/becas", "/calendario", "/comparar", "/costos", "/donde-estudiar", "/favoritas", "/pensum", "/ponderado", "/preguntas-frecuentes", "/puntajes", "/quienes-somos", "/si-no-me-alcanza", "/simulador", "/test-vocacional", "/universidades"];
  // (a) Google Fonts es Poppins 400-800; ni Cal Sans ni Inter como fuente principal.
  const { doc: home } = loadPage("/");
  const linkFuente = home.querySelector('link[href*="css2?family="]');
  const hrefFuente = linkFuente ? linkFuente.getAttribute("href") : "";
  check("fuente: Google Fonts es Poppins 400-800", hrefFuente.includes("family=Poppins:wght@400;500;600;700;800") && !hrefFuente.includes("Cal+Sans") && !hrefFuente.includes("family=Inter"), hrefFuente);
  check("fuente: Poppins en el CSS compilado y sin Cal Sans", css.includes("Poppins") && !css.includes("Cal Sans"));
  // (b) Hoja de Phosphor (regular + fill) enlazada en las 16 páginas.
  const sinPhosphor = [];
  for (const r of rutas16) {
    const { doc } = loadPage(r);
    if (doc.querySelectorAll('link[href*="phosphor-icons/web"]').length !== 2) sinPhosphor.push(r);
  }
  check("iconos: Phosphor regular + fill en las 16 páginas", sinPhosphor.length === 0, sinPhosphor.join(",") || "16/16");
  // (c) Los 6 enlaces del nav tienen icono en las 16 páginas; el activo usa fill.
  const rutasNav = { "/puntajes": 1, "/pensum": 1, "/universidades": 1, "/becas": 1, "/simulador": 1, "/quienes-somos": 1 };
  const navMal = [];
  for (const r of rutas16) {
    const { doc } = loadPage(r);
    const iconos = doc.querySelectorAll("#menuMovil a .ph, #menuMovil a .ph-fill").length;
    const rellenos = doc.querySelectorAll("#menuMovil a.activo .ph-fill").length;
    if (iconos !== 6 || rellenos !== (rutasNav[r] || 0)) navMal.push(`${r} (${iconos} iconos, ${rellenos} fill)`);
  }
  check("iconos: nav con 6 iconos y activo en fill en las 16 páginas", navMal.length === 0, navMal.join(", ") || "16/16");
  // (d) Sin "✓ Vigente" ni ★ como símbolo de interfaz en Becas, home y favoritas.
  const { doc: becasDoc } = loadPage("/becas");
  const { doc: favDoc } = loadPage("/favoritas");
  check("iconos: sin ✓ ni ★ en Becas, home y favoritas", !text(becasDoc.querySelector("#becas")).includes("✓") && !text(home.body).includes("★") && !text(home.body).includes("✓") && !text(favDoc.body).includes("★"));
  // Iconos en secciones clave: Explora (16 tarjetas), FAQ (12 carets), Seguir (campana).
  check("iconos: 16 tarjetas Explora con icono", home.querySelectorAll(".tarjeta.con-icono h3 .ph").length === 16, String(home.querySelectorAll(".tarjeta.con-icono h3 .ph").length));
  const { doc: faqDoc } = loadPage("/preguntas-frecuentes");
  check("iconos: 12 carets en FAQ", faqDoc.querySelectorAll(".faq summary .ph-caret-down").length === 12, String(faqDoc.querySelectorAll(".faq summary .ph-caret-down").length));
  const { doc: calDoc } = loadPage("/calendario");
  check("iconos: botón Seguir con campana", calDoc.querySelectorAll(".btn-seguir .ph-bell").length > 0, String(calDoc.querySelectorAll(".btn-seguir .ph-bell").length));
}
{
  const { doc } = loadPage("/");
  const loader = doc.getElementById("cargando");
  check("loader: existe con logo y texto en español", !!loader && text(loader).includes("Tu Carrera") && text(loader).includes("Cargando tu futuro"), text(loader).slice(0, 80));
  check("loader: role=status y barra de progreso", !!loader && loader.getAttribute("role") === "status" && !!loader.querySelector(".cargando-barra"));
  check("loader: visible al inicio (sin clase de oculto)", !!loader && !loader.classList.contains("cargando-listo") && loader.style.display !== "none");
  // Fallback sin JS: estático en el HTML y en el CSS compilado.
  const htmlHome = fs.readFileSync(path.join(DIST, "index.html"), "utf8");
  check("loader: <noscript> lo oculta sin JS", htmlHome.includes("<noscript>") && htmlHome.includes(".cargando{display:none"));
  check("loader: CSS con salida automática por tiempo", css.includes("@keyframes cargando-auto") && css.includes("animation:cargando-auto"));
  check("loader: CSS con barra animada ámbar→azul", css.includes("@keyframes cargando-progreso") && css.includes("cargando-barra"));
}
{
  // Reglas responsive en el CSS compilado.
  check("responsive: breakpoint 900px intacto (nav segunda fila)", css.includes("max-width:900px"));
  check("responsive: breakpoint 640px con menú desplegable", css.includes("max-width:640px") && css.includes(".nav nav.abierto"));
  check("responsive: breakpoint 480px", css.includes("max-width:480px"));
  check("responsive: nav de escritorio intacto (flex)", css.includes(".nav nav{display:flex"));
  check("responsive: botón hamburguesa oculto en escritorio", css.includes(".menu-btn{display:none"));
  check("responsive: banda en columna en móvil", css.includes(".banda{flex-direction:column"));
  check("responsive: botones del héroe a ancho completo en móvil", css.includes(".hero .acciones .btn{flex:1 1 100%"));
  check("responsive: fav-item en columna en móvil", css.includes(".fav-item{flex-direction:column"));
}
{
  // Tablas del catálogo con scroll horizontal en móvil.
  const { doc } = loadPage("/puntajes");
  const tablas = [...doc.querySelectorAll(".grupo-carreras table")];
  check(
    "responsive: las 11 tablas del catálogo van en .tabla-scroll",
    tablas.length === 11 && tablas.every((t) => t.parentElement && t.parentElement.classList.contains("tabla-scroll")),
    String(tablas.length),
  );
}
{
  // Menú hamburguesa: clic, teclado y cierre al elegir un enlace.
  const { win, doc } = loadPage("/");
  const btn = doc.getElementById("menuBtn");
  const menu = doc.getElementById("menuMovil");
  check("menu: botón con aria-expanded=false y aria-controls", btn.getAttribute("aria-expanded") === "false" && btn.getAttribute("aria-controls") === "menuMovil" && btn.getAttribute("aria-label") === "Abrir menú");
  check("menu: cerrado al inicio", !menu.classList.contains("abierto"));
  check("menu: sigue con los 6 enlaces", [...menu.querySelectorAll("a")].length === 6, String([...menu.querySelectorAll("a")].length));
  click(win, btn);
  check("menu: clic abre el menú y aria-expanded=true", menu.classList.contains("abierto") && btn.getAttribute("aria-expanded") === "true" && btn.getAttribute("aria-label") === "Cerrar menú");
  click(win, btn);
  check("menu: segundo clic lo cierra y aria-expanded=false", !menu.classList.contains("abierto") && btn.getAttribute("aria-expanded") === "false");
  btn.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
  check("menu: tecla Enter lo abre", menu.classList.contains("abierto") && btn.getAttribute("aria-expanded") === "true");
  btn.dispatchEvent(new win.KeyboardEvent("keydown", { key: " ", bubbles: true, cancelable: true }));
  check("menu: tecla Espacio lo cierra", !menu.classList.contains("abierto") && btn.getAttribute("aria-expanded") === "false");
  click(win, btn);
  const enlace = menu.querySelector("a");
  click(win, enlace);
  check("menu: al elegir un enlace se cierra solo", !menu.classList.contains("abierto") && btn.getAttribute("aria-expanded") === "false");
}
asyncTest(async () => {
  // El loader se desvanece tras la carga (mínimo ~500 ms + fade 500 ms).
  const { win, doc } = loadPage("/");
  const loader = doc.getElementById("cargando");
  check("loader: visible justo al cargar la página", !!loader && !loader.classList.contains("cargando-listo"));
  win.dispatchEvent(new win.Event("load"));
  // El ocultado es mínimo ~500 ms + fade 500 ms; se espera con sondeo
  // porque la creación de ventanas jsdom en paralelo puede retrasar
  // los temporizadores del bucle de eventos.
  for (let i = 0; i < 30 && loader.style.display !== "none"; i++) await esperar(100);
  check(
    "loader: oculto tras la carga (clase + display:none)",
    loader.classList.contains("cargando-listo") && loader.style.display === "none",
    loader.className + " / display:" + loader.style.display,
  );
  check("loader: aria-hidden tras la carga", loader.getAttribute("aria-hidden") === "true");
  check("loader: no intercepta clics tras la carga", loader.style.display === "none" || loader.classList.contains("cargando-listo"));
});

// ---------- Home ----------
{
  const { doc } = loadPage("/");
  check("home: héroe con título", text(doc.querySelector(".hero h1")).includes("Tu puntaje ICFES"));
  const stats = [...doc.querySelectorAll(".stat b")].map((b) => text(b));
  check("home: estadísticas 78/368/130", stats.join(",").includes("78") && stats.join(",").includes("368") && stats.join(",").includes("130"), stats.join(","));
  const tarjetas = [...doc.querySelectorAll("#inicio ~ section .tarjeta, .grid .tarjeta")].map((t) => text(t.querySelector("h3")));
  check("home: Explora con los 6 temas originales", ["Puntajes ICFES", "Pensum", "Universidades", "Becas y ayudas", "Quiénes somos", "Te ayudamos"].every((t) => tarjetas.includes(t)), tarjetas.join(" | "));
}

// ---------- Puntajes ----------
{
  const { doc } = loadPage("/puntajes");
  const bandas = [...doc.querySelectorAll(".banda .rango")].map((b) => text(b));
  check(
    "puntajes: 5 bandas",
    ["Menos de 250", "250 – 299", "300 – 349", "350 – 399", "400 – 500"].every((b) => bandas.includes(b)),
    bandas.join(","),
  );
  check("puntajes: fórmula del puntaje global", text(doc.querySelector(".formula")).includes("Lectura Crítica"));
  check("puntajes: aviso de mecanismos", text(doc.querySelector(".aviso")).includes("ponderado"));
  const filas = doc.querySelectorAll(".grupo-carreras tbody tr");
  check("puntajes: catálogo con 130 carreras", filas.length === 130, String(filas.length));
  const catalogo = [...doc.querySelectorAll(".grupo-carreras")].map((g) => text(g)).join(" ");
  check("puntajes: Medicina 420 – 469 en catálogo", catalogo.includes("420 – 469"));
  check("puntajes: Bacteriología 290 – 360 en catálogo", catalogo.includes("290 – 360"));
  check("puntajes: Astronomía 320 – 390 en catálogo", catalogo.includes("320 – 390"));
  check("puntajes: enlace al simulador", !!doc.querySelector('.grupo-carreras ~ .nota-pie a[href="/simulador"], .nota-pie a[href="/simulador"]'));
  // Buscador del catálogo (función 2)
  const { win: winP, doc: docP } = loadPage("/puntajes");
  check("puntajes: barrita de búsqueda del catálogo", !!docP.getElementById("buscarCarrera"));
  check("puntajes: contador inicial 130 carreras", text(docP.getElementById("contadorCarreras")) === "130 carreras");
  const filasVisibles = () =>
    [...docP.querySelectorAll(".grupo-carreras tbody tr")].filter((f) => !f.classList.contains("oculto"));
  fireInput(winP, docP.getElementById("buscarCarrera"), "medicina");
  check('puntajes: buscar "medicina" deja 2 carreras', filasVisibles().length === 2, filasVisibles().map((f) => text(f.querySelector("td"))).join(" | "));
  check('puntajes: contador dice "2 de 130 carreras"', text(docP.getElementById("contadorCarreras")) === "2 de 130 carreras");
  fireInput(winP, docP.getElementById("buscarCarrera"), "ingenieria");
  check('puntajes: buscar "ingenieria" (sin tilde) encuentra varias', filasVisibles().length > 10, String(filasVisibles().length));
  fireInput(winP, docP.getElementById("buscarCarrera"), "zzzsincoincidencia");
  check("puntajes: sin coincidencia muestra aviso", !docP.getElementById("sinCarreras").classList.contains("oculto"));
  check('puntajes: contador dice "0 de 130 carreras"', text(docP.getElementById("contadorCarreras")) === "0 de 130 carreras");
  fireInput(winP, docP.getElementById("buscarCarrera"), "");
  check("puntajes: al limpiar vuelven las 130", filasVisibles().length === 130, String(filasVisibles().length));
}

// ---------- Simulador ----------
// Texto de la sección "Becas según tu puntaje" dentro de un resultado.
function seccionBecas(res) {
  const g = [...res.querySelectorAll(".grupo-resultados")].find((x) =>
    text(x.querySelector("h3")).includes("Becas según tu puntaje"),
  );
  return g ? text(g) : "";
}

function simular(win, doc, puntaje, ciudad, sueno) {
  const p = doc.getElementById("puntaje");
  p.value = String(puntaje);
  fireChange(win, doc.getElementById("ciudadSim"), ciudad);
  fireChange(win, doc.getElementById("sueno"), sueno || "");
  click(win, doc.getElementById("btnSimular"));
  return doc.getElementById("resultado");
}
{
  const { win, doc } = loadPage("/simulador");
  check("sim: campo puntaje", !!doc.getElementById("puntaje"));
  check("sim: 78 ciudades + todas", doc.getElementById("ciudadSim").querySelectorAll("option").length === 79, String(doc.getElementById("ciudadSim").querySelectorAll("option").length));
  check("sim: 130 carreras soñadas + vacía", doc.getElementById("sueno").querySelectorAll("option").length === 131, String(doc.getElementById("sueno").querySelectorAll("option").length));
  // Puntaje inválido
  doc.getElementById("puntaje").value = "600";
  click(win, doc.getElementById("btnSimular"));
  check("sim: puntaje inválido muestra error", !doc.getElementById("errorSim").classList.contains("oculto"));
  // Puntaje 320, todas las ciudades, sin sueño
  const res = simular(win, doc, 320, "todas", "");
  check("sim: 320 muestra oportunidades directas", text(res).includes("Oportunidades directas"));
  check("sim: 320 muestra veredicto", !!res.querySelector(".veredicto"));
  check("sim: 320 muestra plan (motivación)", text(res).includes("Tu plan desde hoy"));
  // Becas según tu puntaje (función 3)
  check("sim: 320 muestra sección Becas según tu puntaje", text(res).includes("Becas según tu puntaje"));
  check("sim: 320 incluye Icesi 285", text(res).includes("Icesi") && text(res).includes("285"));
  check("sim: 320 incluye becas por puesto (Andrés Bello)", text(res).includes("Andrés Bello"));
  check("sim: 320 NO incluye Ecopetrol en becas (pide más de 350)", !seccionBecas(res).includes("Ecopetrol"));
  check("sim: becas enlazan a /becas", !!res.querySelector('a[href="/becas"]'));
  check("sim: 320 muestra nota de cortes", text(res).includes("cambian cada semestre"));
  // Compartir por WhatsApp (función 1)
  const btnWa = res.querySelector('a[href^="https://wa.me/?text="]');
  check("sim: botón Compartir por WhatsApp", !!btnWa && text(btnWa).includes("Compartir por WhatsApp"));
  if (btnWa) {
    const msg = decodeURIComponent(btnWa.getAttribute("href").split("text=")[1]);
    check("sim: WhatsApp lleva el puntaje 320", msg.includes("320"), msg.slice(0, 120));
    check("sim: WhatsApp lleva una opción directa", msg.includes("Puedo estudiar:"), msg.slice(0, 200));
    check("sim: WhatsApp lleva la URL del sitio", msg.includes("pagina-web.jerplay6.workers.dev/simulador"));
  }
  // Pensum toggle en la primera opción
  const btnPensum = res.querySelector("[data-pensum]");
  check("sim: botón Ver pensum presente", !!btnPensum);
  if (btnPensum) {
    const panel = btnPensum.closest(".opcion").nextElementSibling;
    check("sim: panel de pensum oculto al inicio", panel.classList.contains("oculto"));
    click(win, btnPensum);
    check("sim: Ver pensum muestra el panel", !panel.classList.contains("oculto"));
    check("sim: botón cambia a Ocultar pensum", text(btnPensum) === "Ocultar pensum");
    click(win, btnPensum);
    check("sim: Ocultar pensum lo esconde", panel.classList.contains("oculto"));
  }
  // Carrera soñada Medicina con 320
  const res2 = simular(win, doc, 320, "todas", "Medicina");
  check("sim: Medicina 320 dice que faltan puntos", text(res2).includes("Te faltan") || text(res2).includes("faltan"));
  check("sim: Medicina 320 muestra parecidas", text(res2).includes("parecidas"));
  // Puntaje bajo sin opciones directas (100: por debajo del menor rango, 150)
  const res3 = simular(win, doc, 100, "todas", "");
  check("sim: 100 muestra mensaje sin opciones", text(res3).includes("no encontramos cortes publicados"));
  check("sim: 100 dice que aún no alcanza becas por puntaje", text(res3).includes("aún no alcanzas los mínimos de becas"));
  check("sim: 100 NO incluye Icesi", !text(res3).includes("Icesi"));
  check("sim: 100 sí incluye becas por puesto", text(res3).includes("Mejores Resultados Saber 11"));
  const btnWa3 = res3.querySelector('a[href^="https://wa.me/?text="]');
  if (btnWa3) {
    const msg3 = decodeURIComponent(btnWa3.getAttribute("href").split("text=")[1]);
    check("sim: WhatsApp sin opciones menciona rutas (SENA)", msg3.includes("SENA"), msg3.slice(0, 160));
  } else {
    check("sim: WhatsApp sin opciones menciona rutas (SENA)", false);
  }
  // Puntaje 400: todas las becas por umbral
  const res4 = simular(win, doc, 400, "todas", "");
  check("sim: 400 incluye Ecopetrol", text(res4).includes("Ecopetrol"));
  check("sim: 400 incluye Sergio Arboleda", text(res4).includes("Sergio Arboleda"));
}
{
  // Pensum real de Medicina en el panel
  const { win, doc } = loadPage("/simulador");
  const res = simular(win, doc, 450, "todas", "Medicina");
  const btn = [...res.querySelectorAll("[data-pensum]")].find((b) => {
    const h4 = b.closest(".opcion").querySelector("h4");
    return h4 && h4.childNodes[0] && h4.childNodes[0].textContent.trim() === "Medicina";
  });
  check("sim: hay opción Medicina con 450", !!btn);
  if (btn) {
    click(win, btn);
    const panel = btn.closest(".opcion").nextElementSibling;
    check("sim: Ver pensum muestra el pensum de Medicina", text(panel).includes("UNAL") || text(panel).includes("12 sem"));
  }
}

// ---------- Universidades ----------
{
  const { win, doc } = loadPage("/universidades");
  check("uni: 78 ciudades en el datalist", doc.querySelectorAll("#listaCiudades option").length === 78, String(doc.querySelectorAll("#listaCiudades option").length));
  const bloques = [...doc.querySelectorAll(".ciudad-bloque")];
  check("uni: 78 bloques de ciudad", bloques.length === 78, String(bloques.length));
  check("uni: primer bloque Aguachica (orden alfabético)", text(bloques[0].querySelector("h3")).startsWith("Aguachica"));
  check("uni: 368 instituciones", doc.querySelectorAll(".uni-nombre").length === 368, String(doc.querySelectorAll(".uni-nombre").length));
  // Filtro por ciudad
  fireInput(win, doc.getElementById("filtroCiudad"), "santa");
  const visibles = [...doc.querySelectorAll(".ciudad-bloque")].filter((b) => !b.classList.contains("oculto"));
  check('uni: filtro "santa" deja 2 ciudades', visibles.length === 2, visibles.map((b) => text(b.querySelector("h3"))).join(" | "));
  fireInput(win, doc.getElementById("filtroCiudad"), "bogotá");
  const visBog = [...doc.querySelectorAll(".ciudad-bloque")].filter((b) => !b.classList.contains("oculto"));
  check('uni: filtro "bogotá" deja 1 ciudad', visBog.length === 1);
  fireInput(win, doc.getElementById("filtroCiudad"), "zzzsincoincidencia");
  check("uni: sin coincidencia muestra aviso", !doc.getElementById("sinResultados").classList.contains("oculto"));
  fireInput(win, doc.getElementById("filtroCiudad"), "");
  // Buscar universidad por nombre
  fireInput(win, doc.getElementById("buscarUni"), "Magdalena");
  const visMag = [...doc.querySelectorAll(".ciudad-bloque")].filter((b) => !b.classList.contains("oculto"));
  check('uni: buscar "Magdalena" encuentra bloques', visMag.length >= 1, String(visMag.length));
  fireInput(win, doc.getElementById("buscarUni"), "");
  // Ver info
  const btnInfo = doc.querySelector("[data-info]");
  check("uni: botón Ver info presente", !!btnInfo);
  if (btnInfo) {
    const panel = btnInfo.parentElement.querySelector(".uni-info");
    check("uni: ficha oculta al inicio", panel.classList.contains("oculto"));
    click(win, btnInfo);
    check("uni: Ver info muestra la ficha", !panel.classList.contains("oculto"));
    check("uni: ficha con sector y carácter", text(panel).includes("Pública") || text(panel).includes("Privada"));
    check("uni: botón cambia a Ocultar info", text(btnInfo) === "Ocultar info");
  }
  const ficha = text(doc.querySelector(".uni-info"));
  check("uni: ficha con Ingreso", ficha.includes("Ingreso"));
  check("uni: ficha con Ayudas para estudiantes", ficha.includes("Ayudas para estudiantes"));
}

// ---------- Becas ----------
{
  const { doc } = loadPage("/becas");
  const becas = text(doc.querySelector("#becas"));
  check("becas: Puedo Estudiar presente", becas.includes("Puedo Estudiar"));
  check("becas: 6 tarjetas de becas", doc.querySelectorAll(".beca").length === 6, String(doc.querySelectorAll(".beca").length));
  check("becas: etiqueta Vigente con icono check", doc.querySelectorAll("#becas .tag .ph-check").length === 6 && becas.includes("Vigente") && !becas.includes("✓"), String(doc.querySelectorAll("#becas .tag .ph-check").length));
  check("becas: aviso Ser Pilo Paga cerrado", becas.includes("Ser Pilo Paga"));
  check("becas: Icesi 285 y Ecopetrol 350", becas.includes("285") && becas.includes("350"));
}

// ---------- Guía "Si no me alcanza" (función 5) ----------
{
  const { doc } = loadPage("/si-no-me-alcanza");
  const guia = text(doc.querySelector("main"));
  check("guia: 6 rutas presentes", ["SENA", "Tecnólogo", "Repetir el ICFES", "Sedes regionales", "cambio de carrera", "dinero"].every((r) => guia.includes(r)), guia.slice(0, 200));
  check("guia: ejemplo UTP 399 / 472", guia.includes("399") && guia.includes("472"));
  check("guia: enlaza a Becas", !!doc.querySelector('a[href="/becas"]'));
  check("guia: enlaza al simulador", !!doc.querySelector('a[href="/simulador"]'));
  check("guia: cita de Juan (puntaje es un dato)", guia.includes("El puntaje es un dato"));
  const { doc: home } = loadPage("/");
  check("guia: Explora tiene la tarjeta Si no me alcanza", !!home.querySelector('a[href="/si-no-me-alcanza"]'));
  const nav = [...home.querySelectorAll(".nav nav a")].map((a) => a.getAttribute("href"));
  check("guia: NO está en el menú principal", !nav.includes("/si-no-me-alcanza"), nav.join(","));
}
{
  // El simulador enlaza la guía cuando no hay opciones o la soñada no alcanza
  const { win, doc } = loadPage("/simulador");
  const res100 = simular(win, doc, 100, "todas", "");
  check("guia: simulador 100 enlaza la guía", !!res100.querySelector('a[href="/si-no-me-alcanza"]'));
  const resMed = simular(win, doc, 320, "todas", "Medicina");
  check("guia: Medicina 320 (no alcanza) enlaza la guía", !!resMed.querySelector('a[href="/si-no-me-alcanza"]'));
  const res320 = simular(win, doc, 320, "todas", "");
  check("guia: 320 sin sueño NO muestra la guía", !res320.querySelector('a[href="/si-no-me-alcanza"]'));
}

// ---------- ¿Dónde puedo estudiar? (función 6) ----------
{
  const { win, doc } = loadPage("/donde-estudiar");
  check("donde: 83 carreras con dato + placeholder", doc.getElementById("carreraDonde").querySelectorAll("option").length === 84, String(doc.getElementById("carreraDonde").querySelectorAll("option").length));
  check("donde: estado inicial pide elegir carrera", text(doc.getElementById("resultadoDonde")).includes("Elige una carrera"));
  check("donde: Astronomía NO está (sin dato publicado)", ![...doc.getElementById("carreraDonde").querySelectorAll("option")].some((o) => o.value === "Astronomía"));
  check("donde: aviso solo dato publicado", text(doc.querySelector("main")).includes("solo aparecen las universidades con dato publicado"));
  fireChange(win, doc.getElementById("carreraDonde"), "Medicina");
  const res = doc.getElementById("resultadoDonde");
  check("donde: Medicina muestra UTP", text(res).includes("Universidad Tecnológica de Pereira"));
  check("donde: Medicina muestra Unimagdalena", text(res).includes("Universidad del Magdalena"));
  check("donde: Medicina muestra UIS (ponderado)", text(res).includes("Universidad Industrial de Santander"));
  check("donde: Medicina etiqueta corte global", text(res).includes("Corte global ICFES (0–500)"));
  check("donde: Medicina etiqueta ponderado", text(res).includes("Ponderado"));
  const nMed = parseInt((text(res.querySelector("h3")).match(/(\d+)/) || ["0"])[0], 10);
  check("donde: Medicina con 5+ universidades", nMed >= 5, String(nMed));
  const { doc: home } = loadPage("/");
  check("donde: Explora tiene la tarjeta ¿Dónde puedo estudiar?", !!home.querySelector('a[href="/donde-estudiar"]'));
  const { doc: docP } = loadPage("/puntajes");
  check("donde: Puntajes enlaza a dónde estudiar", !!docP.querySelector('a[href="/donde-estudiar"]'));
}

// ---------- Pensum y Quiénes somos ----------
{
  const { doc } = loadPage("/pensum");
  check("pensum: ejemplo Medicina UNAL", text(doc.querySelector("main")).includes("Medicina"));
  const { doc: doc2 } = loadPage("/quienes-somos");
  check("quienes: historia de Juan Andrés Romero", text(doc2.querySelector("main")).includes("Juan Andrés Romero"));
  check("quienes: 4 lecciones", text(doc2.querySelector("main")).includes("El puntaje es un dato"));
}

// ---------- Calculadora de ponderado (función 4) ----------
function ponderar(win, doc, areas, universidad, programa) {
  doc.getElementById("pondLc").value = String(areas.lc);
  doc.getElementById("pondMat").value = String(areas.mat);
  doc.getElementById("pondSoc").value = String(areas.soc);
  doc.getElementById("pondCn").value = String(areas.cn);
  doc.getElementById("pondIng").value = String(areas.ing);
  fireChange(win, doc.getElementById("pondUni"), universidad);
  fireChange(win, doc.getElementById("pondProg"), programa);
  click(win, doc.getElementById("btnPonderado"));
  return doc.getElementById("resultadoPonderado");
}
{
  const { win, doc } = loadPage("/ponderado");
  check("pond: título de la página", text(doc.querySelector("h2")).includes("puntaje ponderado"));
  check("pond: fórmula visible", text(doc.querySelector(".formula")).includes("Ponderado"));
  check("pond: 5 campos de área", ["pondLc", "pondMat", "pondSoc", "pondCn", "pondIng"].every((id) => !!doc.getElementById(id)));
  check("pond: 3 universidades", doc.getElementById("pondUni").querySelectorAll("option").length === 3, String(doc.getElementById("pondUni").querySelectorAll("option").length));
  check("pond: Univalle con 60 programas", doc.getElementById("pondProg").querySelectorAll("option").length === 61, String(doc.getElementById("pondProg").querySelectorAll("option").length));
  // Medicina Univalle 2026-2: 92,54 (corte 93,10 → faltan 0,56)
  const rMed = ponderar(win, doc, { lc: 90, mat: 92, soc: 88, cn: 95, ing: 100 }, "Universidad del Valle", "Medicina (diurna)");
  check("pond: Medicina Univalle da 92,54", text(rMed).includes("92,54"), text(rMed).slice(0, 160));
  check("pond: Medicina Univalle dice que faltan 0,56", text(rMed).includes("0,56"));
  check("pond: Medicina muestra el desglose por área", text(rMed).includes("Lectura Crítica") && text(rMed).includes("30%"));
  // Ing. de Sistemas Univalle: 93,27 ≥ corte 78,6 → alcanza
  const rSis = ponderar(win, doc, { lc: 90, mat: 92, soc: 88, cn: 95, ing: 100 }, "Universidad del Valle", "Ing. de Sistemas (diurna)");
  check("pond: Sistemas Univalle da 93,27", text(rSis).includes("93,27"));
  check("pond: Sistemas Univalle alcanza el corte", text(rSis).includes("Alcanzas el corte"));
  // Arquitectura: prueba específica 50% → sin comparación con corte
  const rArq = ponderar(win, doc, { lc: 90, mat: 92, soc: 88, cn: 95, ing: 100 }, "Universidad del Valle", "Arquitectura (diurna)");
  check("pond: Arquitectura advierte prueba específica", text(rArq).includes("prueba específica"));
  check("pond: Arquitectura NO compara con corte", !text(rArq).includes("Alcanzas el corte"));
  check("pond: Arquitectura dice su parte del ICFES de 50", text(rArq).includes("45,6 de 50"));
  check("pond: Arquitectura muestra la fila de prueba específica", text(rArq).includes("Prueba específica") && text(rArq).includes("Parte del ICFES"));
  // Distrital Sistemas: todo 70 → ponderado 70, referencia 73,65
  const rDis = ponderar(win, doc, { lc: 70, mat: 70, soc: 70, cn: 70, ing: 70 }, "Universidad Distrital", "Ingeniería de Sistemas");
  check("pond: Distrital Sistemas da 70", text(rDis).includes("Tu ponderado es 70"));
  check("pond: Distrital muestra referencia (no corte)", text(rDis).includes("73,65") && text(rDis).includes("referencia"));
  // Córdoba Enfermería: 70,25 (corte 70,75 → faltan 0,5)
  const rCor = ponderar(win, doc, { lc: 70, mat: 60, soc: 65, cn: 80, ing: 55 }, "Universidad de Córdoba", "Enfermería");
  check("pond: Córdoba Enfermería da 70,25", text(rCor).includes("70,25"), text(rCor).slice(0, 160));
  check("pond: Córdoba Enfermería dice que faltan 0,5", text(rCor).includes("0,5"));
  // Área vacía → error
  doc.getElementById("pondLc").value = "";
  click(win, doc.getElementById("btnPonderado"));
  check("pond: área vacía muestra error", !doc.getElementById("errorPonderado").classList.contains("oculto"));
  // Tarjeta informativa Cartagena (sin pesos)
  check("pond: Cartagena como informativa (sin pesos)", text(doc.querySelector("main")).includes("sin ponderación por área"));
  check("pond: Cartagena enlaza a su simulador oficial", !!doc.querySelector('a[href*="unicartagena.edu.co"]'));
  // Enlaces a la calculadora desde Puntajes y el simulador
  const { doc: docP } = loadPage("/puntajes");
  check("pond: Puntajes enlaza a la calculadora", !!docP.querySelector('a[href="/ponderado"]'));
}

// ---------- Calculadora de puntaje global (en /ponderado) ----------
function calcularGlobal(win, doc, areas) {
  doc.getElementById("globLc").value = String(areas.lc);
  doc.getElementById("globMat").value = String(areas.mat);
  doc.getElementById("globSoc").value = String(areas.soc);
  doc.getElementById("globCn").value = String(areas.cn);
  doc.getElementById("globIng").value = String(areas.ing);
  click(win, doc.getElementById("btnGlobal"));
  return doc.getElementById("resultadoGlobal");
}
{
  const { win, doc } = loadPage("/ponderado");
  check("glob: 5 campos propios (glob*)", ["globLc", "globMat", "globSoc", "globCn", "globIng"].every((id) => !!doc.getElementById(id)));
  check("glob: fórmula oficial visible", text(doc.querySelector("main")).includes("÷ 13 × 5"));
  // 72,68,65,70,58 → (216+204+195+210+58)/13*5 = 339,6 → 340
  const r340 = calcularGlobal(win, doc, { lc: 72, mat: 68, soc: 65, cn: 70, ing: 58 });
  check("glob: 72/68/65/70/58 da 340", text(r340).includes("340"), text(r340).slice(0, 140));
  check("glob: 340 es Por encima de la media", text(r340).includes("Por encima de la media"));
  check("glob: banda etiquetada como orientativa, no oficial", text(r340).includes("orientativa") && text(r340).includes("no oficial"));
  check("glob: desglose con pesos × 3 y × 1", text(r340).includes("× 3") && text(r340).includes("× 1"));
  check("glob: enlaza al simulador", !!r340.querySelector('a[href="/simulador"]'));
  // Todo 100 → 500, banda Alto
  const r500 = calcularGlobal(win, doc, { lc: 100, mat: 100, soc: 100, cn: 100, ing: 100 });
  check("glob: todo 100 da 500", text(r500).includes("500"));
  check("glob: 500 es banda Alto", text(r500).includes("Alto"));
  // Todo 50 → 250 exacto, banda 250–299 Alrededor de la media
  const r250 = calcularGlobal(win, doc, { lc: 50, mat: 50, soc: 50, cn: 50, ing: 50 });
  check("glob: todo 50 da 250", text(r250).includes("250"));
  check("glob: 250 es Alrededor de la media", text(r250).includes("Alrededor de la media"));
  // Todo 30 → 150, banda baja
  const r150 = calcularGlobal(win, doc, { lc: 30, mat: 30, soc: 30, cn: 30, ing: 30 });
  check("glob: todo 30 da 150 y es Por debajo de la media", text(r150).includes("150") && text(r150).includes("Por debajo de la media"));
  // Área vacía → error
  doc.getElementById("globLc").value = "";
  click(win, doc.getElementById("btnGlobal"));
  check("glob: área vacía muestra error", !doc.getElementById("errorGlobal").classList.contains("oculto"));
  // La calculadora de ponderado sigue intacta en la misma página
  check("glob: ponderado sigue presente (btnPonderado)", !!doc.getElementById("btnPonderado"));
}

// ---------- Test vocacional ----------
{
  const { win, doc } = loadPage("/test-vocacional");
  check("test: 9 preguntas dibujadas", doc.querySelectorAll(".pregunta-test").length === 9, String(doc.querySelectorAll(".pregunta-test").length));
  check("test: 4 opciones por pregunta", doc.querySelectorAll(".pregunta-test")[0].querySelectorAll(".opcion-test").length === 4);
  check("test: progreso inicial 0 de 9", text(doc.getElementById("progresoTest")).includes("0 de 9"));
  check("test: aviso de orientación, no examen", text(doc.querySelector("main")).includes("no un examen ni un diagnóstico"));
  // Sin responder → error
  click(win, doc.getElementById("btnTest"));
  check("test: sin respuestas muestra error", !doc.getElementById("errorTest").classList.contains("oculto"));
  // Responder la primera opción de cada pregunta
  const preguntas = [...doc.querySelectorAll(".pregunta-test")];
  preguntas.forEach((p) => click(win, p.querySelector(".opcion-test")));
  check("test: progreso 9 de 9 tras responder todo", text(doc.getElementById("progresoTest")).includes("9 de 9"));
  click(win, doc.getElementById("btnTest"));
  const res = doc.getElementById("resultadoTest");
  // Primera opción de cada pregunta: Salud 11, Básicas 3, Ingenierías 2
  check("test: top 1 es Salud", text(res).includes("Salud"));
  check("test: top incluye Ciencias Básicas e Ingenierías", text(res).includes("Ciencias Básicas") && text(res).includes("Ingenierías"));
  check("test: ejemplo Medicina con su rango 420 – 469", text(res).includes("Medicina") && text(res).includes("420 – 469"));
  check("test: ejemplo Ingeniería Civil con su rango", text(res).includes("Ingeniería Civil") && text(res).includes("370 – 455"));
  check("test: enlace a dónde estudiar Medicina", !!res.querySelector('a[href^="/donde-estudiar?carrera=Medicina"]'));
  check("test: enlaza al simulador", !!res.querySelector('a[href="/simulador"]'));
  check("test: resultado repite que es orientación", text(res).includes("solo una orientación"));
  // Volver a hacer el test
  const btnRep = doc.getElementById("btnRepetir");
  check("test: botón Volver a hacer el test", !!btnRep);
  if (btnRep) {
    click(win, btnRep);
    check("test: al repetir, progreso vuelve a 0 de 9", text(doc.getElementById("progresoTest")).includes("0 de 9"));
    check("test: al repetir, resultado vacío", text(doc.getElementById("resultadoTest")) === "");
  }
  const { doc: home } = loadPage("/");
  check("test: Explora tiene la tarjeta Test vocacional", !!home.querySelector('a[href="/test-vocacional"]'));
}

// ---------- Comparar carreras ----------
{
  const { win, doc } = loadPage("/comparar");
  check("comp: 3 selectores", ["compCarrera1", "compCarrera2", "compCarrera3"].every((id) => !!doc.getElementById(id)));
  check("comp: 130 carreras + placeholder por selector", doc.getElementById("compCarrera1").querySelectorAll("option").length === 131, String(doc.getElementById("compCarrera1").querySelectorAll("option").length));
  // Solo 1 carrera → error
  fireChange(win, doc.getElementById("compCarrera1"), "Medicina");
  click(win, doc.getElementById("btnComparar"));
  check("comp: 1 carrera muestra error", !doc.getElementById("errorComparar").classList.contains("oculto"));
  // Misma carrera 2 veces → error
  fireChange(win, doc.getElementById("compCarrera2"), "Medicina");
  click(win, doc.getElementById("btnComparar"));
  check("comp: carrera repetida muestra error", !doc.getElementById("errorComparar").classList.contains("oculto"));
  // Medicina vs Astronomía
  fireChange(win, doc.getElementById("compCarrera2"), "Astronomía");
  click(win, doc.getElementById("btnComparar"));
  const res = doc.getElementById("resultadoComparar");
  check("comp: tabla con Medicina y Astronomía", text(res).includes("Medicina") && text(res).includes("Astronomía"));
  check("comp: áreas Salud y Ciencias Básicas", text(res).includes("Salud") && text(res).includes("Ciencias Básicas"));
  check("comp: rangos 420 – 469 y 320 – 390", text(res).includes("420 – 469") && text(res).includes("320 – 390"));
  check("comp: corte UTP Medicina 399", text(res).includes("Universidad Tecnológica de Pereira") && text(res).includes("399"));
  check("comp: Astronomía sin corte publicado", text(res).includes("sin corte publicado"));
  check("comp: NO muestra duración ni costos", !/duración|costo/i.test(text(res)));
  check("comp: enlace a dónde estudiar Medicina", !!res.querySelector('a[href="/donde-estudiar?carrera=Medicina"]'));
  check("comp: enlaza al simulador", !!res.querySelector('a[href="/simulador"]'));
  // 3 carreras: Medicina, Derecho, Psicología
  fireChange(win, doc.getElementById("compCarrera3"), "Derecho");
  fireChange(win, doc.getElementById("compCarrera2"), "Psicología");
  click(win, doc.getElementById("btnComparar"));
  const res3 = doc.getElementById("resultadoComparar");
  check("comp: 3 carreras en la tabla", text(res3).includes("Medicina") && text(res3).includes("Psicología") && text(res3).includes("Derecho"));
  check("comp: Derecho y Psicología con sus rangos", text(res3).includes("347 – 448") && text(res3).includes("320 – 380"));
  const { doc: home } = loadPage("/");
  check("comp: Explora tiene la tarjeta Comparar carreras", !!home.querySelector('a[href="/comparar"]'));
}

// ---------- Mis favoritas ----------
{
  // Tarjeta en Explora (home)
  const { doc: home } = loadPage("/");
  check("fav: Explora tiene la tarjeta Mis favoritas", !!home.querySelector('a[href="/favoritas"]'));
}
{
  // Página /favoritas vacía
  const { doc } = loadPage("/favoritas");
  check("fav: etiqueta Mis favoritas", text(doc.querySelector("#favoritas .etiqueta")).includes("Mis favoritas"));
  check("fav: estado vacío visible", !doc.getElementById("sinFavoritas").classList.contains("oculto"));
  check("fav: estado vacío dice Aún no tienes favoritas", text(doc.getElementById("sinFavoritas")).includes("Aún no tienes favoritas"));
  check("fav: vacío enlaza a puntajes, universidades y simulador", !!doc.querySelector('a[href="/puntajes"]') && !!doc.querySelector('a[href="/universidades"]') && !!doc.querySelector('a[href="/simulador"]'));
  check("fav: sin grupos al inicio", doc.querySelectorAll(".fav-grupo").length === 0);
}
{
  // Estrella en el catálogo de Puntajes: guardar y quitar
  const { win, doc } = loadPage("/puntajes");
  const estrellas = doc.querySelectorAll(".grupo-carreras [data-fav-tipo='carrera']");
  check("fav: catálogo con 130 estrellas", estrellas.length === 130, String(estrellas.length));
  const primera = estrellas[0];
  check("fav: estrella inicial regular y no guardada", !!primera.querySelector("i.ph.ph-star") && !primera.querySelector("i.ph-fill") && primera.getAttribute("aria-pressed") === "false");
  click(win, primera);
  check("fav: clic guarda la estrella (fill)", !!primera.querySelector("i.ph-fill.ph-star") && primera.getAttribute("aria-pressed") === "true");
  const guardadas = JSON.parse(win.localStorage.getItem("tu-carrera-favoritas") || "[]");
  check("fav: localStorage guarda Medicina como carrera", guardadas.some((f) => f.tipo === "carrera" && f.nombre === "Medicina"), JSON.stringify(guardadas));
  click(win, primera);
  check("fav: segundo clic la quita (regular)", !!primera.querySelector("i.ph.ph-star") && !primera.querySelector("i.ph-fill"));
  check("fav: localStorage queda vacío al quitar", JSON.parse(win.localStorage.getItem("tu-carrera-favoritas") || "[]").length === 0);
}
{
  // Estrella en el directorio de universidades, con su ciudad
  const { win, doc } = loadPage("/universidades");
  const estrellas = doc.querySelectorAll("[data-fav-tipo='universidad']");
  check("fav: directorio con 368 estrellas", estrellas.length === 368, String(estrellas.length));
  const primera = estrellas[0];
  check("fav: estrella de universidad lleva su ciudad", primera.dataset.favCiudad === "Aguachica", primera.dataset.favCiudad);
  click(win, primera);
  check("fav: clic guarda la universidad (fill)", !!primera.querySelector("i.ph-fill.ph-star"));
  const guardadas = JSON.parse(win.localStorage.getItem("tu-carrera-favoritas") || "[]");
  check("fav: localStorage guarda la universidad con ciudad", guardadas.some((f) => f.tipo === "universidad" && f.ciudad === "Aguachica"), JSON.stringify(guardadas));
}
{
  // Estrella en los resultados del simulador (render dinámico)
  const { win, doc } = loadPage("/simulador");
  const res = simular(win, doc, 320, "todas", "");
  const estrellas = res.querySelectorAll("[data-fav-tipo='carrera']");
  check("fav: resultados del simulador con estrellas", estrellas.length > 0, String(estrellas.length));
  const primera = estrellas[0];
  click(win, primera);
  check("fav: estrella del simulador se guarda (fill)", !!primera.querySelector("i.ph-fill.ph-star"));
  const guardadas = JSON.parse(win.localStorage.getItem("tu-carrera-favoritas") || "[]");
  check("fav: simulador guarda la carrera en localStorage", guardadas.some((f) => f.tipo === "carrera" && f.nombre === primera.dataset.favNombre), JSON.stringify(guardadas));
}
{
  // Página /favoritas con datos guardados: grupos, rangos y quitar
  const { win, doc } = loadPage("/favoritas");
  win.localStorage.setItem(
    "tu-carrera-favoritas",
    JSON.stringify([
      { tipo: "carrera", nombre: "Medicina" },
      { tipo: "universidad", nombre: "Universidad del Magdalena", ciudad: "Santa Marta" },
    ]),
  );
  doc.dispatchEvent(new win.Event("favoritas-cambio"));
  check("fav: con datos, el vacío se oculta", doc.getElementById("sinFavoritas").classList.contains("oculto"));
  check("fav: grupo Carreras (1)", text(doc.querySelector("#listaFavoritas")).includes("Carreras (1)"));
  check("fav: grupo Universidades (1)", text(doc.querySelector("#listaFavoritas")).includes("Universidades (1)"));
  check("fav: Medicina con su rango 420 – 469", text(doc.querySelector("#listaFavoritas")).includes("Medicina") && text(doc.querySelector("#listaFavoritas")).includes("420 – 469"));
  check("fav: Medicina enlaza a dónde estudiar", !!doc.querySelector('#listaFavoritas a[href="/donde-estudiar?carrera=Medicina"]'));
  check("fav: Medicina enlaza al simulador", !!doc.querySelector('#listaFavoritas a[href="/simulador"]'));
  check("fav: universidad con ciudad y sector", text(doc.querySelector("#listaFavoritas")).includes("Santa Marta") && text(doc.querySelector("#listaFavoritas")).includes("Pública"));
  check("fav: universidad enlaza al directorio", !!doc.querySelector('#listaFavoritas a[href="/universidades"]'));
  const btnQuitar = doc.querySelector('[data-quitar-nombre="Medicina"]');
  check("fav: botón Quitar en Medicina", !!btnQuitar);
  if (btnQuitar) {
    click(win, btnQuitar);
    check("fav: Quitar saca a Medicina de la lista", !text(doc.querySelector("#listaFavoritas")).includes("Medicina"));
    const quedan = JSON.parse(win.localStorage.getItem("tu-carrera-favoritas") || "[]");
    check("fav: Quitar la saca de localStorage", quedan.length === 1 && quedan[0].tipo === "universidad", JSON.stringify(quedan));
  }
  const btnQuitarUni = doc.querySelector('[data-quitar-nombre="Universidad del Magdalena"]');
  if (btnQuitarUni) {
    click(win, btnQuitarUni);
    check("fav: al quitar todo, vuelve el estado vacío", !doc.getElementById("sinFavoritas").classList.contains("oculto"));
  } else {
    check("fav: al quitar todo, vuelve el estado vacío", false);
  }
}

// ---------- ¿Cuánto cuesta estudiar? ----------
{
  // Tarjetas en Explora (home)
  const { doc: home } = loadPage("/");
  check("costos: Explora tiene la tarjeta ¿Cuánto cuesta estudiar?", !!home.querySelector('a[href="/costos"]'));
  check("calend: Explora tiene la tarjeta Calendario de inscripciones", !!home.querySelector('a[href="/calendario"]'));
}
{
  const { doc } = loadPage("/costos");
  check("costos: etiqueta Costos", text(doc.querySelector(".etiqueta")).includes("Costos"));
  check("costos: título ¿Cuánto cuesta estudiar?", text(doc.querySelector("h2")).includes("¿Cuánto cuesta estudiar?"));
  check("costos: aviso valores de referencia 2026", text(doc.querySelector(".aviso")).includes("Valores de referencia, no precios fijos") && text(doc.querySelector(".aviso")).includes("confirma el valor en la página oficial"));
  check("costos: Puedo Estudiar 100% en 67 IES", text(doc.body).includes("Puedo Estudiar") && text(doc.body).includes("67 instituciones") && text(doc.body).includes("Ley 2307 de 2023"));
  check("costos: UNAL PBM sin valor en pesos", text(doc.body).includes("Puntaje Básico de Matrícula") && text(doc.body).includes("no se pudo verificar"));
  check("costos: UdeA máximo $19.259.955", text(doc.body).includes("$19.259.955") && text(doc.body).includes("$146.980"));
  check("costos: UNAD crédito $170.000", text(doc.body).includes("$170.000"));
  check("costos: Uniandes $38.220.000 Medicina", text(doc.body).includes("$38.220.000"));
  check("costos: Rosario Medicina $37.881.000", text(doc.body).includes("$37.881.000"));
  check("costos: Sabana Medicina nuevos $34.419.000", text(doc.body).includes("$34.419.000"));
  check("costos: Uninorte Medicina $19.022.300 con discrepancia $28.431.000", text(doc.body).includes("$19.022.300") && text(doc.body).includes("$28.431.000") && text(doc.body).includes("Discrepancia sin resolver"));
  check("costos: Sergio Arboleda Santa Marta $4.799.300", text(doc.body).includes("$4.799.300"));
  check("costos: UPB Trabajo Social $7.251.200", text(doc.body).includes("$7.251.200"));
  check("costos: inscripción UdeA $90.800 y EAFIT $224.300", text(doc.body).includes("$90.800") && text(doc.body).includes("$224.300"));
  check("costos: inscripción Uninorte $150.000 con discrepancia $115.500", text(doc.body).includes("$150.000") && text(doc.body).includes("$115.500"));
  check("costos: sostenimiento etiquetado como referencia no oficial", text(doc.body).includes("estimaciones de referencia") && text(doc.body).includes("no cifras oficiales"));
  check("costos: enlace a /becas", !!doc.querySelector('a[href="/becas"]'));
  check("costos: NO publica valores no verificados (El Bosque, CES)", !/El Bosque|CES \$25\.300\.000/.test(text(doc.body)));
}

// ---------- Calendario de inscripciones ----------
{
  const { doc } = loadPage("/calendario");
  check("calend: etiqueta Calendario", text(doc.querySelector(".etiqueta")).includes("Calendario"));
  check("calend: título Calendario de inscripciones 2027-1", text(doc.querySelector("h2")).includes("Calendario de inscripciones 2027-1"));
  check("calend: aviso verifica siempre en la página oficial", text(doc.querySelector(".aviso")).includes("Verifica siempre en la página oficial"));
  check("calend: 5 universidades aún abiertas", text(doc.body).includes("Universidad del Cauca") && text(doc.body).includes("Universidad de Pamplona") && text(doc.body).includes("Universidad del Tolima") && text(doc.body).includes("Universidad del Quindío") && text(doc.body).includes("IPRED"));
  const tablas = doc.querySelectorAll(".tabla-scroll table");
  check("calend: tabla principal con 21 filas", tablas[0].querySelectorAll("tbody tr").length === 21, String(tablas[0].querySelectorAll("tbody tr").length));
  check("calend: UNAL 6 jul – 24 ago 2026", text(doc.body).includes("6 jul – 24 ago 2026"));
  check("calend: Pamplona hasta 30 dic 2026", text(doc.body).includes("30 dic 2026"));
  check("calend: UNAL etiquetada Según prensa", text(doc.body).includes("Según prensa"));
  check("calend: Quindío etiquetada según redes sociales, pendiente de confirmar", text(doc.body).includes("Según redes sociales, pendiente de confirmar"));
  check("calend: Cundinamarca con verificación débil", text(doc.body).includes("Universidad de Cundinamarca") && text(doc.body).includes("no muestra el calendario de fechas"));
  const filaCartagena = [...tablas[0].querySelectorAll("tbody tr")].find((tr) => text(tr).includes("Cartagena"));
  check("calend: Cartagena con fechas oficiales, sin ampliación de redes", !!filaCartagena && text(filaCartagena).includes("23 nov 2026") && !/17 nov|18 nov/.test(text(filaCartagena)));
  check("calend: nota Cartagena dice que la ampliación NO está confirmada", text(doc.body).includes("NO está confirmada en la página oficial"));
  check("calend: enlace oficial UNAL", !!doc.querySelector('a[href="https://admisiones.unal.edu.co"]'));
  check("calend: enlace oficial UTP", !!doc.querySelector('a[href="https://registro.utp.edu.co/calendario-vigente/calendario-inscripciones-primer-semestre-de-2027/"]'));
  check("calend: sin fechas — UPN aún no publica fechas", text(doc.body).includes("Universidad Pedagógica Nacional") && text(doc.body).includes("Aún no publica fechas"));
  check("calend: sin fechas — 9 universidades en la tabla", tablas[1].querySelectorAll("tbody tr").length === 9, String(tablas[1].querySelectorAll("tbody tr").length));
  check("calend: enlace a si-no-me-alcanza", !!doc.querySelector('a[href="/si-no-me-alcanza"]'));
}

// ---------- Alertas de inscripciones: funciones puras con fechas fijas ----------
{
  const esbuild = require("/home/hatch/workspace/pagina-web/node_modules/esbuild");
  const tmpAlertas = "/tmp/alertas-test.cjs";
  const tmpCalend = "/tmp/calendario-test.cjs";
  esbuild.buildSync({ entryPoints: [path.join(ROOT, "src/lib/alertas.ts")], bundle: true, format: "cjs", outfile: tmpAlertas, logLevel: "silent" });
  esbuild.buildSync({ entryPoints: [path.join(ROOT, "src/data/calendario.ts")], bundle: true, format: "cjs", outfile: tmpCalend, logLevel: "silent" });
  // localStorage mínimo en Node para leerSeguidas/guardarSeguidas.
  const store = {};
  global.localStorage = {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: (k) => { delete store[k]; },
  };
  const A = require(tmpAlertas);
  const CAL = require(tmpCalend).CALENDARIO;
  const cauca = CAL.find((e) => e.universidad.includes("Cauca"));
  const unal = CAL.find((e) => e.universidad.includes("Nacional"));
  const d = (y, m, dia) => new Date(y, m - 1, dia);
  check("alertas: 21 entradas con cierre ISO", CAL.length === 21 && CAL.every((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.cierre || "")), String(CAL.filter((e) => e.cierre).length));
  check("alertas: 19 con apertura, solo Magdalena y Pamplona sin ella", CAL.filter((e) => e.apertura).length === 19 && !CAL.find((e) => e.universidad.includes("Magdalena")).apertura && !CAL.find((e) => e.universidad.includes("Pamplona")).apertura, String(CAL.filter((e) => e.apertura).length));
  check("alertas: sin campo estado congelado", CAL.every((e) => !("estado" in e)));
  check("alertas: Cauca abierta el 20 nov (diasCierre 21)", A.estadoInscripcion(cauca, d(2026, 11, 20)) === "abierta" && A.diasParaCierre(cauca, d(2026, 11, 20)) === 21, String(A.diasParaCierre(cauca, d(2026, 11, 20))));
  check("alertas: Cauca por-abrir el 10 nov (diasApertura 7)", A.estadoInscripcion(cauca, d(2026, 11, 10)) === "por-abrir" && A.diasParaApertura(cauca, d(2026, 11, 10)) === 7, String(A.diasParaApertura(cauca, d(2026, 11, 10))));
  check("alertas: Cauca cierra hoy el 11 dic (diasCierre 0)", A.estadoInscripcion(cauca, d(2026, 12, 11)) === "abierta" && A.diasParaCierre(cauca, d(2026, 12, 11)) === 0);
  check("alertas: Cauca cierra en 3 días el 8 dic", A.diasParaCierre(cauca, d(2026, 12, 8)) === 3);
  check("alertas: UNAL cerrada el 1 dic", A.estadoInscripcion(unal, d(2026, 12, 1)) === "cerrada" && (A.diasParaCierre(unal, d(2026, 12, 1)) || 0) < 0, String(A.diasParaCierre(unal, d(2026, 12, 1))));
  const sinFechas = { universidad: "X", periodo: "2027-1", inscripciones: "", examen: "", admitidos: "", url: "", verificacion: "oficial" };
  check("alertas: sin cierre = sin-fechas", A.estadoInscripcion(sinFechas, d(2026, 12, 1)) === "sin-fechas" && A.diasParaCierre(sinFechas, d(2026, 12, 1)) === null);
  const soloCierre = { ...sinFechas, cierre: "2026-12-10" };
  check("alertas: sin apertura y hoy ≤ cierre = abierta", A.estadoInscripcion(soloCierre, d(2026, 12, 1)) === "abierta" && A.diasParaCierre(soloCierre, d(2026, 12, 1)) === 9);
  check("alertas: formatearFecha 10 dic 2026", A.formatearFecha("2026-12-10") === "10 dic 2026", A.formatearFecha("2026-12-10"));
  check("alertas: formatearFechaLarga 1 de diciembre de 2026", A.formatearFechaLarga(d(2026, 12, 1)) === "1 de diciembre de 2026", A.formatearFechaLarga(d(2026, 12, 1)));
  check("alertas: textoCierre hoy/mañana/3 días", A.textoCierre(0) === "cierra hoy" && A.textoCierre(1) === "cierra mañana" && A.textoCierre(3) === "faltan 3 días");
  check("alertas: textoApertura hoy/mañana/5 días", A.textoApertura(0) === "abre hoy" && A.textoApertura(1) === "abre mañana" && A.textoApertura(5) === "abre en 5 días");
  const g1 = A.agruparAlertas(CAL, d(2026, 12, 1));
  check("alertas: 1 dic — 0 cierran pronto, 5 abiertas, 0 abren pronto, 16 cerradas", g1.cierranPronto.length === 0 && g1.abiertas.length === 5 && g1.abrenPronto.length === 0 && g1.cerradas.length === 16, `${g1.cierranPronto.length}/${g1.abiertas.length}/${g1.abrenPronto.length}/${g1.cerradas.length}`);
  const g5 = A.agruparAlertas(CAL, d(2026, 12, 5));
  check("alertas: 5 dic — cierran pronto 3 (IPRED, Cauca, Quindío en ese orden)", g5.cierranPronto.length === 3 && g5.cierranPronto[0].entrada.universidad.includes("IPRED") && g5.cierranPronto[1].entrada.universidad.includes("Cauca") && g5.cierranPronto[2].entrada.universidad.includes("Quindío"), g5.cierranPronto.map((c) => c.entrada.universidad).join(" | "));
  check("alertas: 5 dic — abiertas 2 (Tolima, Pamplona)", g5.abiertas.length === 2 && g5.abiertas[0].entrada.universidad.includes("Tolima") && g5.abiertas[1].entrada.universidad.includes("Pamplona"));
  const porAbrirCerca = { ...sinFechas, universidad: "Y", apertura: "2026-12-10", cierre: "2026-12-20" };
  const porAbrirLejos = { ...sinFechas, universidad: "Z", apertura: "2026-12-20", cierre: "2027-01-10" };
  const g2 = A.agruparAlertas([porAbrirCerca, porAbrirLejos], d(2026, 12, 1));
  check("alertas: abren pronto solo ≤ 14 días (9 sí, 19 no)", g2.abrenPronto.length === 1 && g2.abrenPronto[0].entrada.universidad === "Y", String(g2.abrenPronto.length));
  check("alertas: alternarSeguida agrega y quita", JSON.stringify(A.alternarSeguida([], "X")) === '["X"]' && JSON.stringify(A.alternarSeguida(["X"], "X")) === "[]");
  check("alertas: esSeguida", A.esSeguida(["X", "Y"], "Y") && !A.esSeguida(["X"], "Y"));
  A.guardarSeguidas(["Universidad del Cauca (Unicauca)"]);
  check("alertas: guardar/leer seguidas persiste en localStorage", JSON.stringify(A.leerSeguidas()) === '["Universidad del Cauca (Unicauca)"]');
  store[A.CLAVE_ALERTAS] = "esto no es json";
  check("alertas: leerSeguidas con dato roto devuelve []", JSON.stringify(A.leerSeguidas()) === "[]");
}

// ---------- Alertas: render en /calendario y Mis alertas ----------
// Fecha fijada al 1 dic 2026: estos checks describen el estado de ese
// día (5 abiertas, IPRED faltan 9 días...); sin fijarla, el paso del
// tiempo los rompería (ya fallaban el 7 dic por deriva de fecha).
{
  const { doc, win } = loadPage("/calendario", { hoy: "2026-12-01" });
  check("alertas-dom: línea de hoy 1 de diciembre de 2026", text(doc.querySelector("#linea-hoy")).includes("Hoy es 1 de diciembre de 2026"), text(doc.querySelector("#linea-hoy")));
  check("alertas-dom: Abiertas ahora (5) con IPRED, Cauca, Quindío, Tolima y Pamplona", text(doc.querySelector("#alertas")).includes("Abiertas ahora (5)") && ["IPRED", "Cauca", "Quindío", "Tolima", "Pamplona"].every((n) => text(doc.querySelector("#alertas")).includes(n)));
  check("alertas-dom: IPRED faltan 9 días, Cauca 10, Tolima 17, Pamplona 29", text(doc.querySelector("#alertas")).includes("faltan 9 días") && text(doc.querySelector("#alertas")).includes("faltan 10 días") && text(doc.querySelector("#alertas")).includes("faltan 17 días") && text(doc.querySelector("#alertas")).includes("faltan 29 días"));
  check("alertas-dom: Cierran pronto no se muestra el 1 dic (grupo vacío)", !text(doc.querySelector("#alertas")).includes("Cierran pronto"));
  check("alertas-dom: Abren pronto no se muestra el 1 dic (grupo vacío)", !text(doc.querySelector("#alertas")).includes("Abren pronto"));
  check("alertas-dom: Ya cerraron (16) colapsado", !!doc.querySelector("details.alerta-cerradas") && text(doc.querySelector("details.alerta-cerradas summary")).includes("Ya cerraron (16)") && doc.querySelectorAll("details.alerta-cerradas li").length === 16, String(doc.querySelectorAll("details.alerta-cerradas li").length));
  check("alertas-dom: 21 botones Seguir en la tabla", doc.querySelectorAll("table [data-seguir-nombre]").length === 21, String(doc.querySelectorAll("table [data-seguir-nombre]").length));
  check("alertas-dom: Mis alertas vacío al inicio", text(doc.querySelector("#sin-alertas")).includes("Aún no sigues ninguna universidad"));
  // Seguir Cauca desde la tabla.
  const filaCauca = [...doc.querySelectorAll("table tbody tr")].find((tr) => text(tr).includes("Cauca"));
  const btnCauca = filaCauca.querySelector("[data-seguir-nombre]");
  click(win, btnCauca);
  check("alertas-dom: Seguir Cauca → botón Siguiendo", text(btnCauca) === "Siguiendo" && btnCauca.classList.contains("activa"));
  check("alertas-dom: Mis alertas lista Cauca con faltan 10 días", text(doc.querySelector("#lista-alertas")).includes("Universidad del Cauca (Unicauca)") && text(doc.querySelector("#lista-alertas")).includes("faltan 10 días"));
  check("alertas-dom: localStorage guarda la seguida", (win.localStorage.getItem("tu-carrera-alertas") || "").includes("Universidad del Cauca (Unicauca)"), win.localStorage.getItem("tu-carrera-alertas"));
  click(win, btnCauca);
  check("alertas-dom: Dejar de seguir Cauca → botón Seguir y lista vacía", text(btnCauca) === "Seguir" && !btnCauca.classList.contains("activa") && !text(doc.querySelector("#lista-alertas")).includes("Universidad del Cauca"));
}
{
  // Con una seguida ya guardada, al cargar se refleja en Mis alertas y en el botón.
  const { doc } = loadPage("/calendario", { hoy: "2026-12-01", storage: { "tu-carrera-alertas": JSON.stringify(["Universidad del Tolima (UT)"]) } });
  check("alertas-dom: seguida guardada aparece en Mis alertas con faltan 17 días", text(doc.querySelector("#lista-alertas")).includes("Universidad del Tolima (UT)") && text(doc.querySelector("#lista-alertas")).includes("faltan 17 días"));
  const filaTolima = [...doc.querySelectorAll("table tbody tr")].find((tr) => text(tr).includes("Tolima"));
  check("alertas-dom: seguida guardada pinta el botón Siguiendo en la tabla", text(filaTolima.querySelector("[data-seguir-nombre]")) === "Siguiendo");
  const btnQuitar = doc.querySelector('[data-quitar-alerta="Universidad del Tolima (UT)"]');
  check("alertas-dom: Quitar en Mis alertas existe", !!btnQuitar);
}
{
  // Con fecha fija 5 dic: Cierran pronto se renderiza con sus días.
  const { doc } = loadPage("/calendario", { hoy: "2026-12-05" });
  check("alertas-dom: 5 dic — línea de hoy 5 de diciembre de 2026", text(doc.querySelector("#linea-hoy")).includes("Hoy es 5 de diciembre de 2026"));
  check("alertas-dom: 5 dic — Cierran pronto (3) con Faltan 5 y 6 días", text(doc.querySelector("#alertas")).includes("Cierran pronto (3)") && text(doc.querySelector("#alertas")).includes("Faltan 5 días") && text(doc.querySelector("#alertas")).includes("Faltan 6 días"));
  check("alertas-dom: 5 dic — Abiertas ahora (2)", text(doc.querySelector("#alertas")).includes("Abiertas ahora (2)"));
}

// ---------- Alertas por correo: endpoint calendario.json ----------
{
  const rutaJson = path.join(DIST, "calendario.json");
  check("correo-json: dist/calendario.json existe", fs.existsSync(rutaJson));
  let datos = null;
  try {
    datos = JSON.parse(fs.readFileSync(rutaJson, "utf8"));
  } catch (e) {
    datos = null;
  }
  check("correo-json: JSON válido con 21 entradas", Array.isArray(datos) && datos.length === 21, datos ? String(datos.length) : "inválido");
  if (Array.isArray(datos)) {
    check(
      "correo-json: cada entrada con universidad, periodo, apertura, cierre, url y verificacion",
      datos.every(
        (e) =>
          typeof e.universidad === "string" &&
          typeof e.periodo === "string" &&
          (typeof e.apertura === "string" || e.apertura === null) &&
          typeof e.cierre === "string" &&
          typeof e.url === "string" &&
          ["oficial", "prensa", "redes"].includes(e.verificacion),
      ),
    );
    check(
      "correo-json: sin campos extra (inscripciones, examen, costo, nota)",
      datos.every((e) => !("inscripciones" in e) && !("examen" in e) && !("costo" in e) && !("nota" in e)),
    );
    check("correo-json: todos los cierres ISO", datos.every((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.cierre)));
    check(
      "correo-json: aperturas ISO o null",
      datos.every((e) => e.apertura === null || /^\d{4}-\d{2}-\d{2}$/.test(e.apertura)),
    );
    const sinApertura = datos.filter((e) => e.apertura === null).map((e) => e.universidad);
    check(
      "correo-json: apertura null solo en Magdalena y Pamplona",
      sinApertura.length === 2 &&
        sinApertura.some((n) => n.includes("Magdalena")) &&
        sinApertura.some((n) => n.includes("Pamplona")),
      sinApertura.join(" | "),
    );
    // Orden y valores iguales a la fuente (src/data/calendario.ts).
    const esbuild = require("/home/hatch/workspace/pagina-web/node_modules/esbuild");
    const tmpCalend = "/tmp/calendario-test.cjs";
    esbuild.buildSync({ entryPoints: [path.join(ROOT, "src/data/calendario.ts")], bundle: true, format: "cjs", outfile: tmpCalend, logLevel: "silent" });
    const CAL = require(tmpCalend).CALENDARIO;
    check(
      "correo-json: mismo orden y nombres que CALENDARIO",
      datos.map((e) => e.universidad).join("|") === CAL.map((e) => e.universidad).join("|"),
    );
    check(
      "correo-json: periodo, url y verificacion iguales a la fuente",
      datos.every((e, i) => e.periodo === CAL[i].periodo && e.url === CAL[i].url && e.verificacion === CAL[i].verificacion),
    );
    check(
      "correo-json: apertura/cierre iguales a la fuente (null si no hay)",
      datos.every((e, i) => e.apertura === (CAL[i].apertura ?? null) && e.cierre === (CAL[i].cierre ?? null)),
    );
  }
  check("correo-json: src/pages/calendario.json.ts existe", fs.existsSync(path.join(ROOT, "src/pages/calendario.json.ts")));
  const srcJson = fs.readFileSync(path.join(ROOT, "src/pages/calendario.json.ts"), "utf8");
  check(
    "correo-json: endpoint exporta GET y responde application/json",
    (srcJson.includes("export function GET") || srcJson.includes("export const GET")) &&
      srcJson.includes("application/json"),
  );
  check("correo-json: endpoint importa CALENDARIO", srcJson.includes("CALENDARIO"));
}

// ---------- Alertas por correo: formulario en /calendario ----------
{
  // Interacción síncrona Todas <-> lista de universidades.
  const { win, doc } = loadPage("/calendario");
  const todas = doc.getElementById("alertas-todas");
  const checks = [...doc.querySelectorAll('#form-alertas-correo input[name="universidades"]')];
  const primera = checks[0];
  primera.checked = true;
  primera.dispatchEvent(new win.Event("change", { bubbles: true }));
  check("correo-form: marcar una universidad desmarca Todas", todas.checked === false);
  todas.checked = true;
  todas.dispatchEvent(new win.Event("change", { bubbles: true }));
  check(
    "correo-form: marcar Todas desmarca las universidades",
    [...doc.querySelectorAll('#form-alertas-correo input[name="universidades"]:checked')].length === 0,
  );
}
asyncTest(async () => {
  // Render y valores por defecto sin nada guardado: "Todas".
  const { doc } = loadPage("/calendario");
  const form = doc.getElementById("form-alertas-correo");
  check("correo-form: formulario presente en Mis alertas", !!form);
  const email = doc.getElementById("email-alertas");
  check("correo-form: campo email type=email y required", !!email && email.type === "email" && email.required);
  check(
    "correo-form: botón Avisarme por correo",
    !!doc.getElementById("btn-alertas-correo") && text(doc.getElementById("btn-alertas-correo")) === "Avisarme por correo",
  );
  check(
    "correo-form: nota solo cuando abre o por cerrar",
    text(form).includes("Solo te escribimos cuando una de tus universidades abre inscripciones o está por cerrar"),
  );
  check(
    "correo-form: nota de baja en cada correo",
    text(form).includes("Date de baja cuando quieras con el enlace de cada correo"),
  );
  const nombres = [...doc.querySelectorAll('#form-alertas-correo input[name="universidades"]')].map((c) => c.value);
  check("correo-form: 21 casillas, una por universidad", nombres.length === 21, String(nombres.length));
  const esperados = JSON.parse(fs.readFileSync(path.join(DIST, "calendario.json"), "utf8")).map((e) => e.universidad);
  check(
    "correo-form: casillas con los nombres exactos del calendario",
    JSON.stringify(nombres) === JSON.stringify(esperados),
    nombres.slice(0, 2).join(" | "),
  );
  check("correo-form: sin seguidas, Todas marcada por defecto", doc.getElementById("alertas-todas").checked === true);
  check(
    "correo-form: sin seguidas, ninguna universidad marcada",
    [...doc.querySelectorAll('#form-alertas-correo input[name="universidades"]')].every((c) => !c.checked),
  );
});
asyncTest(async () => {
  // Con seguidas guardadas, el formulario las trae marcadas por defecto.
  const { doc } = loadPage("/calendario", {
    storage: { "tu-carrera-alertas": JSON.stringify(["Universidad del Cauca (Unicauca)", "Universidad del Tolima (UT)"]) },
  });
  check("correo-form: con seguidas, Todas desmarcada", doc.getElementById("alertas-todas").checked === false);
  const marcadas = [...doc.querySelectorAll('#form-alertas-correo input[name="universidades"]:checked')].map((c) => c.value);
  check(
    "correo-form: con seguidas, marcadas Cauca y Tolima",
    marcadas.length === 2 &&
      marcadas.includes("Universidad del Cauca (Unicauca)") &&
      marcadas.includes("Universidad del Tolima (UT)"),
    marcadas.join(" | "),
  );
});
asyncTest(async () => {
  // Envío con "Todas": payload {email, universidades:"todas"}, éxito
  // con confirmación y persistencia en localStorage.
  const llamadas = [];
  const { win, doc } = loadPage("/calendario", {
    fetch: async (url, opciones) => {
      llamadas.push({ url, opciones });
      return { ok: true, status: 200, json: async () => ({ ok: true }) };
    },
  });
  doc.getElementById("email-alertas").value = "juan@ejemplo.com";
  enviarForm(win, doc.getElementById("form-alertas-correo"));
  await esperar(30);
  check(
    "correo-form: envío Todas llama al Worker con POST JSON",
    llamadas.length === 1 &&
      llamadas[0].url === "https://tu-carrera-alertas.jerplay6.workers.dev/api/suscribir" &&
      llamadas[0].opciones.method === "POST" &&
      llamadas[0].opciones.headers["Content-Type"] === "application/json",
    JSON.stringify(llamadas.map((l) => l.url)),
  );
  const cuerpo = JSON.parse(llamadas[0].opciones.body);
  check(
    'correo-form: payload Todas {email, universidades:"todas"}',
    cuerpo.email === "juan@ejemplo.com" && cuerpo.universidades === "todas",
    llamadas[0].opciones.body,
  );
  const msg = doc.getElementById("msg-alertas-correo");
  check(
    "correo-form: éxito muestra confirmación con el correo",
    !msg.classList.contains("oculto") && msg.classList.contains("msg-correo--exito") && text(msg).includes("juan@ejemplo.com"),
    text(msg),
  );
  const guardado = JSON.parse(win.localStorage.getItem("tu-carrera-alertas-email") || "null");
  check(
    "correo-form: éxito guarda la suscripción en localStorage",
    !!guardado && guardado.email === "juan@ejemplo.com" && guardado.universidades === "todas",
    win.localStorage.getItem("tu-carrera-alertas-email"),
  );
  check("correo-form: tras éxito, el correo sigue escrito", doc.getElementById("email-alertas").value === "juan@ejemplo.com");
  check(
    "correo-form: tras éxito, el botón vuelve a Avisarme por correo",
    text(doc.getElementById("btn-alertas-correo")) === "Avisarme por correo" && !doc.getElementById("btn-alertas-correo").disabled,
  );
  check(
    "correo-form: tras éxito, se muestra la suscripción activa",
    !doc.getElementById("suscripcion-actual").classList.contains("oculto") &&
      text(doc.getElementById("suscripcion-actual")).includes("juan@ejemplo.com"),
    text(doc.getElementById("suscripcion-actual")),
  );
});
asyncTest(async () => {
  // Envío con lista: payload con los nombres exactos; al volver, la
  // suscripción se precarga (correo + selección + estado).
  const llamadas = [];
  const { win, doc } = loadPage("/calendario", {
    fetch: async (url, opciones) => {
      llamadas.push({ url, opciones });
      return { ok: true, status: 200, json: async () => ({ ok: true }) };
    },
  });
  const todas = doc.getElementById("alertas-todas");
  todas.checked = false;
  todas.dispatchEvent(new win.Event("change", { bubbles: true }));
  const checks = [...doc.querySelectorAll('#form-alertas-correo input[name="universidades"]')];
  const cauca = checks.find((c) => c.value.includes("Cauca"));
  const tolima = checks.find((c) => c.value.includes("Tolima"));
  cauca.checked = true;
  cauca.dispatchEvent(new win.Event("change", { bubbles: true }));
  tolima.checked = true;
  tolima.dispatchEvent(new win.Event("change", { bubbles: true }));
  doc.getElementById("email-alertas").value = "linda@ejemplo.com";
  enviarForm(win, doc.getElementById("form-alertas-correo"));
  await esperar(30);
  const cuerpo = JSON.parse(llamadas[0].opciones.body);
  check(
    "correo-form: payload lista con los nombres exactos",
    cuerpo.email === "linda@ejemplo.com" &&
      Array.isArray(cuerpo.universidades) &&
      cuerpo.universidades.length === 2 &&
      cuerpo.universidades.includes("Universidad del Cauca (Unicauca)") &&
      cuerpo.universidades.includes("Universidad del Tolima (UT)"),
    llamadas[0].opciones.body,
  );
  const guardado = JSON.parse(win.localStorage.getItem("tu-carrera-alertas-email") || "null");
  check(
    "correo-form: éxito con lista guarda la lista en localStorage",
    !!guardado && Array.isArray(guardado.universidades) && guardado.universidades.length === 2,
  );
  const { doc: doc2 } = loadPage("/calendario", {
    storage: { "tu-carrera-alertas-email": win.localStorage.getItem("tu-carrera-alertas-email") },
  });
  check("correo-form: al volver, el correo está precargado", doc2.getElementById("email-alertas").value === "linda@ejemplo.com");
  const marcadas2 = [...doc2.querySelectorAll('#form-alertas-correo input[name="universidades"]:checked')].map((c) => c.value);
  check(
    "correo-form: al volver, la lista está precargada",
    marcadas2.length === 2 &&
      marcadas2.includes("Universidad del Cauca (Unicauca)") &&
      marcadas2.includes("Universidad del Tolima (UT)"),
    marcadas2.join(" | "),
  );
  check("correo-form: al volver, Todas desmarcada", doc2.getElementById("alertas-todas").checked === false);
  check(
    "correo-form: al volver, se muestra la suscripción activa",
    !doc2.getElementById("suscripcion-actual").classList.contains("oculto") &&
      text(doc2.getElementById("suscripcion-actual")).includes("linda@ejemplo.com"),
    text(doc2.getElementById("suscripcion-actual")),
  );
});
asyncTest(async () => {
  // Respuesta no ok: error visible, sin borrar lo escrito ni guardar.
  const { win, doc } = loadPage("/calendario", {
    fetch: async () => ({ ok: false, status: 500, json: async () => ({ ok: false, error: "falla" }) }),
  });
  doc.getElementById("email-alertas").value = "juan@ejemplo.com";
  enviarForm(win, doc.getElementById("form-alertas-correo"));
  await esperar(30);
  const msg = doc.getElementById("msg-alertas-correo");
  check(
    "correo-form: respuesta no ok muestra error",
    !msg.classList.contains("oculto") && msg.classList.contains("msg-correo--error"),
    text(msg),
  );
  check("correo-form: error no borra el correo escrito", doc.getElementById("email-alertas").value === "juan@ejemplo.com");
  check("correo-form: error no borra la selección (Todas sigue marcada)", doc.getElementById("alertas-todas").checked === true);
  check("correo-form: error no guarda suscripción", win.localStorage.getItem("tu-carrera-alertas-email") === null);
  check("correo-form: tras error, el botón se reactiva", !doc.getElementById("btn-alertas-correo").disabled);
});
asyncTest(async () => {
  // Error de red (fetch rechaza): mismo comportamiento.
  const { win, doc } = loadPage("/calendario", {
    fetch: async () => {
      throw new Error("red caída");
    },
  });
  doc.getElementById("email-alertas").value = "juan@ejemplo.com";
  enviarForm(win, doc.getElementById("form-alertas-correo"));
  await esperar(30);
  const msg = doc.getElementById("msg-alertas-correo");
  check(
    "correo-form: error de red muestra error sin borrar el correo",
    !msg.classList.contains("oculto") &&
      msg.classList.contains("msg-correo--error") &&
      doc.getElementById("email-alertas").value === "juan@ejemplo.com",
    text(msg),
  );
  check("correo-form: error de red no guarda suscripción", win.localStorage.getItem("tu-carrera-alertas-email") === null);
});
asyncTest(async () => {
  // Correo inválido: no se llama al Worker y se muestra error.
  const llamadas = [];
  const { win, doc } = loadPage("/calendario", {
    fetch: async (url, opciones) => {
      llamadas.push({ url, opciones });
      return { ok: true, status: 200, json: async () => ({ ok: true }) };
    },
  });
  doc.getElementById("email-alertas").value = "no-es-correo";
  enviarForm(win, doc.getElementById("form-alertas-correo"));
  await esperar(30);
  check(
    "correo-form: correo inválido no llama al Worker y muestra error",
    llamadas.length === 0 && !doc.getElementById("msg-alertas-correo").classList.contains("oculto"),
    text(doc.getElementById("msg-alertas-correo")),
  );
});

// ---------- Alertas: franja en el inicio ----------
// Fecha fijada al 1 dic 2026 (mismo motivo que el bloque anterior).
{
  const { doc } = loadPage("/", { hoy: "2026-12-01" });
  const franja = doc.querySelector("#franja-alertas");
  check("franja: visible el 1 dic con 5 inscripciones abiertas ahora", franja && !franja.hasAttribute("hidden") && text(franja).includes("5 inscripciones abiertas ahora") && !!franja.querySelector('a[href="/calendario"]'), text(franja));
  check("franja: Explora tiene la tarjeta Alertas de inscripciones", !!doc.querySelector('a[href="/calendario"]') && text(doc.body).includes("Alertas de inscripciones"));
}
{
  const { doc } = loadPage("/", { hoy: "2026-12-05" });
  check("franja: 5 dic — 3 inscripciones cierran en los próximos 7 días", !doc.querySelector("#franja-alertas").hasAttribute("hidden") && text(doc.querySelector("#franja-alertas")).includes("3 inscripciones cierran en los próximos 7 días"), text(doc.querySelector("#franja-alertas")));
}
{
  const { doc } = loadPage("/", { hoy: "2027-02-01" });
  check("franja: 1 feb 2027 — oculta cuando ya cerró todo", doc.querySelector("#franja-alertas").hasAttribute("hidden"));
}

// ---------- Preguntas frecuentes + glosario y SEO técnico ----------
{
  // Tarjetas y enlaces
  const { doc: home } = loadPage("/");
  check("faq: Explora tiene la tarjeta Preguntas frecuentes y glosario", !!home.querySelector('a[href="/preguntas-frecuentes"]'));
  check("faq: footer enlaza a preguntas frecuentes", !!home.querySelector('footer a[href="/preguntas-frecuentes"]'));
}
{
  const { doc } = loadPage("/preguntas-frecuentes");
  check("faq: etiqueta Preguntas frecuentes", text(doc.querySelector(".etiqueta")).includes("Preguntas frecuentes"));
  check("faq: título Preguntas frecuentes y glosario", text(doc.querySelector("h2")).includes("Preguntas frecuentes y glosario"));
  check("faq: 12 preguntas", doc.querySelectorAll("details.faq").length === 12, String(doc.querySelectorAll("details.faq").length));
  check("faq: primera pregunta abierta por defecto", doc.querySelector("details.faq").hasAttribute("open"));
  const cuerpo = text(doc.body);
  check("faq: repetir ICFES las veces que quieras y mejor resultado", cuerpo.includes("las veces que quieras") && cuerpo.includes("mejor resultado"));
  check("faq: puntaje global 0 a 500 y promedio 250 y 260", cuerpo.includes("0 a 500") && cuerpo.includes("250 y 260"));
  check("faq: ponderado 0 a 100 y UIS/UPTC/Univalle", cuerpo.includes("0 a 100") && cuerpo.includes("UIS") && cuerpo.includes("Univalle"));
  check("faq: corte es el último admitido", cuerpo.includes("último admitido"));
  check("faq: SNIES registro oficial del MEN", cuerpo.includes("Sistema Nacional de Información de la Educación Superior"));
  check("faq: registro calificado autorización del MEN", cuerpo.includes("autorización que el Ministerio de Educación Nacional"));
  check("faq: acreditación voluntaria", cuerpo.includes("voluntaria"));
  check("faq: Sisbén grupos A, B y C", cuerpo.includes("grupos A, B y C del Sisbén IV"));
  check("faq: gratuidad Ley 2307 de 2023 y 67 instituciones", cuerpo.includes("Ley 2307 de 2023") && cuerpo.includes("67 instituciones públicas"));
  check("faq: si no alcanza enlaza a si-no-me-alcanza", !!doc.querySelector('a[href="/si-no-me-alcanza"]'));
  check("faq: cuánto cuesta enlaza a costos y cita $38.220.000", !!doc.querySelector('a[href="/costos"]') && cuerpo.includes("$38.220.000"));
  check("faq: inscripciones enlaza a calendario y cita 1 de diciembre de 2026", !!doc.querySelector('a[href="/calendario"]') && cuerpo.includes("1 de diciembre de 2026"));
  check("faq: glosario con 17 términos", doc.querySelectorAll(".glosario dt").length === 17, String(doc.querySelectorAll(".glosario dt").length));
  check("faq: glosario tiene PBM, PIN, percentil y homologación", cuerpo.includes("Puntaje Básico de Matrícula") && cuerpo.includes("código de pago de la inscripción") && cuerpo.includes("percentil 70") && cuerpo.includes("reconocimiento de materias ya cursadas"));
  check("faq: aviso de verificar en el portal oficial", cuerpo.includes("verifica los requisitos y fechas en el portal de admisiones"));
  check("faq: enlaza al simulador", !!doc.querySelector('a[href="/simulador"]'));
  // JSON-LD FAQPage válido
  const ld = doc.querySelector('script[type="application/ld+json"]');
  let json = null;
  try { json = ld ? JSON.parse(ld.textContent) : null; } catch (e) { json = null; }
  check("faq: JSON-LD presente y JSON válido", !!json);
  check("faq: JSON-LD es FAQPage con 12 preguntas", !!json && json["@type"] === "FAQPage" && Array.isArray(json.mainEntity) && json.mainEntity.length === 12, json ? String(json.mainEntity && json.mainEntity.length) : "sin JSON");
  check("faq: JSON-LD incluye gratuidad y corte", !!json && json.mainEntity.some((e) => e.name.includes("gratuidad")) && json.mainEntity.some((e) => e.name.includes("corte")));
}
{
  // Sitemap y robots en dist/
  check("seo: sitemap.xml existe en dist/", fs.existsSync(path.join(DIST, "sitemap.xml")));
  check("seo: robots.txt existe en dist/", fs.existsSync(path.join(DIST, "robots.txt")));
  const sitemap = fs.readFileSync(path.join(DIST, "sitemap.xml"), "utf8");
  const rutas = ["/", "/becas", "/calendario", "/comparar", "/costos", "/donde-estudiar", "/favoritas", "/pensum", "/ponderado", "/preguntas-frecuentes", "/puntajes", "/quienes-somos", "/si-no-me-alcanza", "/simulador", "/test-vocacional", "/universidades"];
  check("seo: sitemap con las 16 páginas", rutas.every((r) => sitemap.includes("<loc>https://pagina-web.jerplay6.workers.dev" + (r === "/" ? "/" : r) + "</loc>")), String((sitemap.match(/<loc>/g) || []).length) + " loc");
  const robots = fs.readFileSync(path.join(DIST, "robots.txt"), "utf8");
  check("seo: robots permite todo y apunta al sitemap", robots.includes("User-agent: *") && robots.includes("Allow: /") && robots.includes("Sitemap: https://pagina-web.jerplay6.workers.dev/sitemap.xml"));
  // Meta description propia en las 16 páginas
  const descripciones = {
    "/": "simula con tu puntaje",
    "/becas": "Puedo Estudiar, ICETEX, SENA, Renta Joven",
    "/calendario": "Fechas de inscripción y admisión 2027-1",
    "/comparar": "Compara 2 o 3 carreras lado a lado",
    "/costos": "Cuánto cuesta estudiar en Colombia",
    "/donde-estudiar": "Elige una carrera y mira en qué universidades",
    "/favoritas": "Tus carreras y universidades favoritas",
    "/pensum": "qué materias se cursan en las carreras más pedidas",
    "/ponderado": "Calcula tu puntaje ponderado 0–100",
    "/preguntas-frecuentes": "Respuestas cortas sobre el ICFES",
    "/puntajes": "puntaje global ICFES Saber 11 (0–500)",
    "/quienes-somos": "historia de Juan Andrés Romero",
    "/si-no-me-alcanza": "rutas reales paso a paso",
    "/simulador": "Pon tu puntaje ICFES y tu ciudad",
    "/test-vocacional": "Responde 9 preguntas cortas",
    "/universidades": "Directorio de 368 instituciones",
  };
  for (const [ruta, frase] of Object.entries(descripciones)) {
    const { doc } = loadPage(ruta);
    const meta = doc.querySelector('meta[name="description"]');
    check("seo: meta description en " + ruta, !!meta && meta.getAttribute("content").includes(frase), meta ? meta.getAttribute("content").slice(0, 60) + "…" : "sin meta");
  }
}

Promise.all(pendientes).then(() => {
  console.log(`\n${total - fallos} OK, ${fallos} fallos`);
  process.exit(fallos ? 1 : 0);
});
