// Animaciones de Tu Carrera Sí: revelado al hacer scroll, contadores del
// héroe y micro-interacciones. Sin dependencias, solo CSS + este script.
// Dirección ui-ux-pro-max (gsap: Scroll Reveal sutil + Stagger List):
// fundido + subida pequeña (12-14px), 300-450ms, stagger ~70ms.
// La página se ve completa sin JS, sin IntersectionObserver o con
// movimiento reducido: en esos casos el script no esconde nada.
(function () {
  var doc = document;

  function movimientoReducido() {
    try {
      return (
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    } catch (e) {
      return false;
    }
  }

  // Sin movimiento reducido, sin observer o sin JS: todo visible y quieto.
  if (movimientoReducido()) return;
  if (typeof window.IntersectionObserver === "undefined") return;

  doc.documentElement.classList.add("animaciones");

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

  // ---------- Resultados del simulador (se renderizan al pulsar el botón) ----------
  // Sin tocar la lógica del simulador: se observan los nodos nuevos que
  // aparecen dentro de #resultado y se les aplica el mismo revelado.
  var resultado = doc.getElementById("resultado");
  if (resultado && typeof window.MutationObserver !== "undefined") {
    var observadorResultados = new MutationObserver(function () {
      var nuevos = resultado.querySelectorAll(
        ".opcion:not(.reveal), .veredicto:not(.reveal), .motivacion:not(.reveal)"
      );
      nuevos.forEach(function (el) {
        revelar(el);
      });
    });
    observadorResultados.observe(resultado, { childList: true, subtree: false });
  }
})();
