// Animaciones de Tu Carrera Sí: revelado al hacer scroll, contadores del
// héroe, micro-interacciones y movimiento constante del héroe (partículas,
// parallax con el mouse, barra de progreso y cinta). Sin dependencias,
// solo CSS + este script.
// Dirección ui-ux-pro-max (gsap: Scroll Reveal sutil + Stagger List):
// fundido + subida pequeña (12-14px), 300-450ms, stagger ~70ms.
// El movimiento SIEMPRE está prendido (decisión de Juan): el script no
// consulta el ajuste de movimiento reducido del sistema y las animaciones
// cargan siempre. Sin JS o sin IntersectionObserver, la página se ve
// completa y el fondo del héroe se mueve igual por CSS.
import { t, idiomaPagina, esLang, rutaBase, localizar, CLAVE_IDIOMA } from "../lib/i18n";

(function () {
  var doc = document;

  // ---------- Idioma guardado (selector ES/EN/FR del Header) ----------
  // Al hacer clic en un idioma se guarda la elección (el enlace ya lleva
  // a la versión de esa página). Al cargar, si hay un idioma guardado
  // distinto al de la página actual, se redirige a la versión equivalente
  // (misma ruta, misma query y mismo hash). Defensivo: si no hay nada
  // guardado, o el valor no es válido, no se hace nada.
  try {
    var guardado = window.localStorage.getItem(CLAVE_IDIOMA);
    var actual = idiomaPagina();
    if (guardado && esLang(guardado) && guardado !== actual) {
      var destino = localizar(rutaBase(window.location.pathname), guardado);
      window.location.replace(destino + window.location.search + window.location.hash);
    }
  } catch {
    // Sin almacenamiento: la página se queda en su idioma.
  }
  doc.addEventListener("click", function (e) {
    var enlace = (e.target as HTMLElement).closest("[data-idioma]") as HTMLElement | null;
    if (!enlace) return;
    var elegido = enlace.getAttribute("data-idioma");
    if (!elegido || !esLang(elegido)) return;
    try {
      window.localStorage.setItem(CLAVE_IDIOMA, elegido);
    } catch {
      // Sin almacenamiento: la navegación sigue igual.
    }
  });

  // ---------- Sin zoom con dos dedos (decisión de Juan) ----------
  // El responsive es fijo: el gesto de pellizcar para ampliar/achicar no
  // debe cambiar la escala de la página. El meta viewport con
  // user-scalable=no lo bloquea en Chrome/Android; iOS Safari ignora ese
  // meta desde iOS 10, así que también se cancela el gesto pinch
  // (gesturestart). No toca el scroll ni los toques con un dedo.
  doc.addEventListener("gesturestart", function (e) {
    e.preventDefault();
  });

  // ---------- Pantalla de carga ----------
  // El loader está en el HTML desde el primer instante (Layout.astro).
  // Se desvanece cuando la página está lista o a los 2,5 s como máximo,
  // con un mínimo visible de ~500 ms para que no parpadee. Si el JS no
  // corre, el CSS lo esconde solo (animación cargando-auto) y el
  // <noscript> lo oculta de inmediato: la página nunca queda en blanco.
  var inicioCarga = Date.now();
  var cargando = doc.getElementById("cargando") as HTMLElement | null;
  var ocultarCargando = function () {
    if (!cargando || cargando.dataset.oculto) return;
    cargando.dataset.oculto = "1";
    var esperar = Math.max(0, 500 - (Date.now() - inicioCarga));
    window.setTimeout(function () {
      if (!cargando) return;
      cargando.classList.add("cargando-listo");
      cargando.setAttribute("aria-hidden", "true");
      window.setTimeout(function () {
        if (cargando) cargando.style.display = "none";
      }, 500);
    }, esperar);
  };
  if (cargando) {
    if (doc.readyState === "complete") ocultarCargando();
    else window.addEventListener("load", ocultarCargando);
    window.setTimeout(ocultarCargando, 2500);
  }

  // ---------- Menú móvil (hamburguesa) ----------
  // Botón nativo: el clic cubre ratón y teclado (Enter/Espacio disparan
  // click en un <button>). El keydown asegura la activación por teclado
  // donde no se dispare el click y evita el doble cambio con una
  // ventana de 350 ms. Al elegir un enlace el menú se cierra solo.
  var btnMenu = doc.getElementById("menuBtn") as HTMLElement | null;
  var menuMovil = doc.getElementById("menuMovil") as HTMLElement | null;
  if (btnMenu && menuMovil) {
    var ultimoTeclaMenu = 0;
    var cambiarMenu = function (abrir?: boolean) {
      var nuevo =
        typeof abrir === "boolean"
          ? abrir
          : !menuMovil.classList.contains("abierto");
      menuMovil.classList.toggle("abierto", nuevo);
      btnMenu.setAttribute("aria-expanded", nuevo ? "true" : "false");
      btnMenu.setAttribute("aria-label", nuevo ? t("header.cerrarMenu", idiomaPagina()) : t("header.abrirMenu", idiomaPagina()));
    };
    btnMenu.addEventListener("click", function () {
      if (Date.now() - ultimoTeclaMenu < 350) return;
      cambiarMenu();
    });
    btnMenu.addEventListener("keydown", function (e) {
      var tecla = (e as KeyboardEvent).key;
      if (tecla === "Enter" || tecla === " ") {
        e.preventDefault();
        ultimoTeclaMenu = Date.now();
        cambiarMenu();
      }
    });
    Array.prototype.slice
      .call(menuMovil.querySelectorAll("a"))
      .forEach(function (a) {
        a.addEventListener("click", function () {
          cambiarMenu(false);
        });
      });
  }

  // Sin observer o sin JS: todo visible y quieto (las animaciones de JS
  // no pueden correr, pero el fondo del héroe se mueve igual por CSS).
  if (typeof window.IntersectionObserver === "undefined") return;

  doc.documentElement.classList.add("animaciones");

  // Red de seguridad: si el observador no dispara para algún elemento
  // (pestaña en segundo plano, navegador raro, error posterior), todo
  // se muestra a los 2,5 s. El contenido nunca puede quedarse invisible.
  if (typeof window.setTimeout === "function") {
    window.setTimeout(function () {
      Array.prototype.slice
        .call(doc.querySelectorAll(".reveal:not(.reveal-visible)"))
        .forEach(function (el) {
          el.classList.add("reveal-visible");
        });
    }, 2500);
  }

  // ---------- Revelado al hacer scroll ----------
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  function revelar(el: Element) {
    el.classList.add("reveal");
    observer.observe(el);
  }

  var objetivos = Array.prototype.slice.call(
    doc.querySelectorAll("section:not(.hero), .tarjeta, .banda, .ciudad-bloque, .beca")
  ) as Element[];

  // Stagger corto solo en grupos pequeños (.grid y .bandas): 70ms por
  // elemento, tope de 350ms. Las listas largas no se escalonan.
  var contadores = new Map<Element, number>();
  objetivos.forEach(function (el) {
    var padre = el.parentElement;
    if (
      padre &&
      (padre.classList.contains("grid") || padre.classList.contains("bandas"))
    ) {
      var n = contadores.get(padre) || 0;
      contadores.set(padre, n + 1);
      if (n > 0) {
        (el as HTMLElement).style.transitionDelay = Math.min(n, 5) * 70 + "ms";
      }
    }
    revelar(el);
  });

  // ---------- Contadores animados del héroe (78 / 368 / 130 / ~256) ----------
  var cifras = Array.prototype.slice.call(
    doc.querySelectorAll(".hero .stat b")
  ) as HTMLElement[];
  var cajaStats = doc.querySelector(".hero .stats");
  if (cifras.length > 0 && cajaStats) {
    var observadorCifras = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          observadorCifras.disconnect();
          cifras.forEach(function (b, i) {
            var texto = b.textContent || "";
            var m = texto.match(/^([^0-9]*)([0-9]+)(.*)$/);
            if (!m) return;
            var prefijo = m[1];
            var objetivo = parseInt(m[2], 10);
            var sufijo = m[3];
            if (typeof window.requestAnimationFrame !== "function") return;
            var inicio: number | null = null;
            var duracion = 900 + i * 90;
            var paso = function (ts: number) {
              if (inicio === null) inicio = ts;
              var p = Math.min((ts - inicio) / duracion, 1);
              var e = 1 - Math.pow(1 - p, 3);
              b.textContent = prefijo + String(Math.round(objetivo * e)) + sufijo;
              if (p < 1) window.requestAnimationFrame(paso);
            };
            window.requestAnimationFrame(paso);
          });
        });
      },
      { threshold: 0.3 }
    );
    observadorCifras.observe(cajaStats);
  }

  // ---------- Movimiento constante del héroe ----------
  // Fondo vivo: partículas (canvas ligero), parallax con el mouse,
  // barra de progreso de scroll y cinta en movimiento. Todo corre solo
  // cuando hay IntersectionObserver y sin movimiento reducido (las
  // guardas de arriba ya lo garantizan); la rejilla, los orbes y el
  // degradado del título son CSS puro y se mueven hasta sin JS.
  var hero = doc.querySelector(".hero") as HTMLElement | null;

  // Partículas flotantes (canvas): puntos ámbar/celeste/blanco que
  // suben despacio y titilan. El bucle se detiene cuando el héroe no
  // está en pantalla o la pestaña está oculta.
  if (hero) {
    var canvas = doc.createElement("canvas");
    canvas.className = "particulas";
    canvas.setAttribute("aria-hidden", "true");
    hero.insertBefore(canvas, hero.firstChild);
    var ctx = canvas.getContext ? canvas.getContext("2d") : null;
    if (ctx && typeof window.requestAnimationFrame === "function") {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var coloresParticulas = ["#fbbf24", "#38bdf8", "#e2e8f0"];
      var puntos: {
        x: number;
        y: number;
        r: number;
        vy: number;
        fase: number;
        vel: number;
        color: string;
      }[] = [];
      var anchoHeroe = 0;
      var altoHeroe = 0;
      var heroeVisible = true;
      var bucleActivo = false;
      var dimensionar = function () {
        anchoHeroe = hero.offsetWidth;
        altoHeroe = hero.offsetHeight;
        canvas.width = Math.max(1, Math.floor(anchoHeroe * dpr));
        canvas.height = Math.max(1, Math.floor(altoHeroe * dpr));
        var n = Math.max(18, Math.min(42, Math.floor(anchoHeroe / 26)));
        puntos = [];
        for (var i = 0; i < n; i++) {
          puntos.push({
            x: Math.random() * anchoHeroe,
            y: Math.random() * altoHeroe,
            r: 0.8 + Math.random() * 1.6,
            vy: 0.06 + Math.random() * 0.2,
            fase: Math.random() * Math.PI * 2,
            vel: 0.004 + Math.random() * 0.01,
            color: coloresParticulas[i % coloresParticulas.length],
          });
        }
      };
      dimensionar();
      window.addEventListener("resize", dimensionar);
      var observadorHeroe = new IntersectionObserver(function (entries) {
        heroeVisible = entries[0] ? entries[0].isIntersecting : true;
        pedirBucle();
      });
      observadorHeroe.observe(hero);
      var dibujar = function () {
        bucleActivo = false;
        if (!heroeVisible || doc.hidden) return;
        bucleActivo = true;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, anchoHeroe, altoHeroe);
        puntos.forEach(function (p) {
          p.y -= p.vy;
          p.fase += p.vel;
          if (p.y < -6) {
            p.y = altoHeroe + 6;
            p.x = Math.random() * anchoHeroe;
          }
          ctx.globalAlpha = 0.35 + 0.35 * Math.sin(p.fase);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x + Math.sin(p.fase * 0.7) * 8, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
        window.requestAnimationFrame(dibujar);
      };
      var pedirBucle = function () {
        if (!bucleActivo && heroeVisible && !doc.hidden) {
          dibujar();
        }
      };
      doc.addEventListener("visibilitychange", pedirBucle);
      pedirBucle();
    }
  }

  // Parallax suave del fondo con el mouse (solo puntero fino): mueve
  // la rejilla y los orbes en direcciones opuestas con interpolación.
  if (
    hero &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(pointer:fine)").matches &&
    typeof window.requestAnimationFrame === "function"
  ) {
    var objetivoX = 0;
    var objetivoY = 0;
    var actualX = 0;
    var actualY = 0;
    var rafParallax: number | null = null;
    var aplicarParallax = function () {
      rafParallax = null;
      actualX += (objetivoX - actualX) * 0.08;
      actualY += (objetivoY - actualY) * 0.08;
      hero.style.setProperty("--mx", actualX.toFixed(3));
      hero.style.setProperty("--my", actualY.toFixed(3));
      if (
        Math.abs(objetivoX - actualX) > 0.001 ||
        Math.abs(objetivoY - actualY) > 0.001
      ) {
        rafParallax = window.requestAnimationFrame(aplicarParallax);
      }
    };
    var pedirParallax = function () {
      if (rafParallax === null) {
        rafParallax = window.requestAnimationFrame(aplicarParallax);
      }
    };
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      if (r.width === 0) return;
      objetivoX = ((e.clientX - r.left) / r.width - 0.5) * 2;
      objetivoY = ((e.clientY - r.top) / r.height - 0.5) * 2;
      pedirParallax();
    });
    hero.addEventListener("mouseleave", function () {
      objetivoX = 0;
      objetivoY = 0;
      pedirParallax();
    });
  }

  // Barra de progreso de scroll + encabezado más sólido al bajar.
  if (typeof window.requestAnimationFrame === "function") {
    var barra = doc.createElement("div");
    barra.className = "progreso-scroll";
    barra.setAttribute("aria-hidden", "true");
    doc.body.insertBefore(barra, doc.body.firstChild);
    var encabezado = doc.querySelector("header");
    var enCola = false;
    var alDesplazar = function () {
      if (enCola) return;
      enCola = true;
      window.requestAnimationFrame(function () {
        enCola = false;
        var max = doc.documentElement.scrollHeight - window.innerHeight;
        var p = max > 0 ? window.scrollY / max : 0;
        barra.style.transform = "scaleX(" + p.toFixed(3) + ")";
        if (encabezado) {
          encabezado.classList.toggle("con-scroll", window.scrollY > 12);
        }
      });
    };
    window.addEventListener("scroll", alDesplazar, { passive: true });
    alDesplazar();
  }

  // Cinta en movimiento bajo el héroe (solo home, donde hay .hero).
  if (hero) {
    var cinta = doc.createElement("div");
    cinta.className = "cinta";
    cinta.setAttribute("aria-hidden", "true");
    var pista = doc.createElement("div");
    pista.className = "cinta-pista";
    var frases = t("hero.cinta", idiomaPagina());
    for (var k = 0; k < 2; k++) {
      var tramo = doc.createElement("span");
      tramo.textContent = frases;
      pista.appendChild(tramo);
    }
    cinta.appendChild(pista);
    hero.insertAdjacentElement("afterend", cinta);
  }
})();
