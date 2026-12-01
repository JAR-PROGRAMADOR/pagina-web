// Cableado de las alertas de inscripciones en /calendario: calcula el
// estado de cada universidad con la fecha de hoy del navegador (ver
// src/lib/alertas.ts), pinta los grupos de alertas y "Mis alertas", y
// maneja los botones Seguir (localStorage, clave "tu-carrera-alertas").
import {
  agruparAlertas,
  estadoInscripcion,
  diasParaCierre,
  diasParaApertura,
  formatearFecha,
  formatearFechaLarga,
  textoCierre,
  textoApertura,
  leerSeguidas,
  guardarSeguidas,
  alternarSeguida,
  esSeguida,
  type EntradaCalendario,
  type EntradaConEstado,
} from "../lib/alertas";
import { ETIQUETA_VERIFICACION } from "../data/calendario";
import { esc } from "../lib/formato";

const datosEl = document.getElementById("datos-calendario") as HTMLScriptElement | null;
if (datosEl) {
  const entradas = JSON.parse(datosEl.textContent ?? "[]") as EntradaCalendario[];
  const hoy = new Date();
  const grupos = agruparAlertas(entradas, hoy);

  // Línea con la fecha de hoy.
  const lineaHoy = document.getElementById("linea-hoy");
  if (lineaHoy) {
    lineaHoy.textContent = `Hoy es ${formatearFechaLarga(hoy)} · Periodo 2027-1 · Los estados se calculan con la fecha de tu navegador.`;
  }

  const contenedor = document.getElementById("alertas");

  function mayus(s: string): string {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function botonSeguir(nombre: string): string {
    return `<button type="button" class="btn-seguir" data-seguir-nombre="${esc(nombre)}">Seguir</button>`;
  }

  function tarjetaAlerta(c: EntradaConEstado, urgencia: boolean): string {
    const e = c.entrada;
    const dias = c.diasCierre ?? 0;
    const lineaUrgencia = urgencia
      ? `<p class="alerta-urgencia${dias === 0 ? " alerta-urgencia--hoy" : ""}"><b>${mayus(textoCierre(dias))}</b> · cierra el ${esc(formatearFecha(e.cierre ?? ""))}</p>`
      : `<p><b>Abierta</b> · ${textoCierre(dias)} (cierra el ${esc(formatearFecha(e.cierre ?? ""))})</p>`;
    return (
      '<div class="tarjeta elevable">' +
      `<h3>${esc(e.universidad)}</h3>` +
      lineaUrgencia +
      `<p><b>Periodo:</b> ${esc(e.periodo)}</p>` +
      `<p><b>Abre:</b> ${e.apertura ? esc(formatearFecha(e.apertura)) : "fecha no publicada"}</p>` +
      `<p><b>Inscripciones:</b> ${esc(e.inscripciones)}</p>` +
      (e.verificacion !== "oficial" ? `<p><b>${esc(ETIQUETA_VERIFICACION[e.verificacion])}</b></p>` : "") +
      `<p class="accion"><a href="${esc(e.url)}" target="_blank" rel="noopener"><b>Ir a admisiones →</b></a> ${botonSeguir(e.universidad)}</p>` +
      "</div>"
    );
  }

  function tarjetaPorAbrir(c: EntradaConEstado): string {
    const e = c.entrada;
    const dias = c.diasApertura ?? 0;
    return (
      '<div class="tarjeta elevable">' +
      `<h3>${esc(e.universidad)}</h3>` +
      `<p><b>${mayus(textoApertura(dias))}</b> · abre el ${esc(formatearFecha(e.apertura ?? ""))}</p>` +
      `<p><b>Periodo:</b> ${esc(e.periodo)}</p>` +
      `<p><b>Cierra:</b> ${e.cierre ? esc(formatearFecha(e.cierre)) : "fecha no publicada"}</p>` +
      `<p><b>Inscripciones:</b> ${esc(e.inscripciones)}</p>` +
      (e.verificacion !== "oficial" ? `<p><b>${esc(ETIQUETA_VERIFICACION[e.verificacion])}</b></p>` : "") +
      `<p class="accion"><a href="${esc(e.url)}" target="_blank" rel="noopener"><b>Ir a admisiones →</b></a> ${botonSeguir(e.universidad)}</p>` +
      "</div>"
    );
  }

  function renderAlertas(): void {
    if (!contenedor) return;
    let html = "";
    if (grupos.cierranPronto.length) {
      html += `<h3 class="titulo-bloque">Cierran pronto (${grupos.cierranPronto.length})</h3><div class="grid grid-2 separacion">`;
      for (const c of grupos.cierranPronto) html += tarjetaAlerta(c, true);
      html += "</div>";
    }
    if (grupos.abiertas.length) {
      html += `<h3 class="titulo-bloque">Abiertas ahora (${grupos.abiertas.length})</h3><div class="grid grid-2 separacion">`;
      for (const c of grupos.abiertas) html += tarjetaAlerta(c, false);
      html += "</div>";
    }
    if (grupos.abrenPronto.length) {
      html += `<h3 class="titulo-bloque">Abren pronto (${grupos.abrenPronto.length})</h3><div class="grid grid-2 separacion">`;
      for (const c of grupos.abrenPronto) html += tarjetaPorAbrir(c);
      html += "</div>";
    }
    if (grupos.cerradas.length) {
      html += `<details class="alerta-cerradas"><summary><b>Ya cerraron (${grupos.cerradas.length})</b> — sus inscripciones 2027-1 ya terminaron</summary><ul class="alerta-lista-cerradas">`;
      for (const c of grupos.cerradas) {
        html += `<li><b>${esc(c.entrada.universidad)}</b> · cerró el ${esc(formatearFecha(c.entrada.cierre ?? ""))} · <a href="${esc(c.entrada.url)}" target="_blank" rel="noopener">Admisiones →</a></li>`;
      }
      html += "</ul></details>";
    }
    if (!html) {
      html = '<p class="fav-vacio">Ahora mismo no hay inscripciones abiertas ni por abrir en el periodo 2027-1. Cuando se publique el próximo periodo, aparecerán aquí.</p>';
    }
    contenedor.innerHTML = html;
    pintarBotonesSeguir();
  }

  // ---------- Mis alertas ----------

  const listaAlertas = document.getElementById("lista-alertas");
  const sinAlertas = document.getElementById("sin-alertas");

  function estadoSeguida(e: EntradaCalendario): string {
    const estado = estadoInscripcion(e, hoy);
    if (estado === "sin-fechas") return "Sin fecha de cierre publicada";
    if (estado === "cerrada") {
      const d = diasParaCierre(e, hoy);
      return `Cerrada · cerró el ${formatearFecha(e.cierre ?? "")}${d !== null && d < -1 ? ` (hace ${-d} días)` : ""}`;
    }
    if (estado === "por-abrir") {
      const d = diasParaApertura(e, hoy);
      return `Aún no abre · ${d !== null ? textoApertura(d) : ""} (abre el ${formatearFecha(e.apertura ?? "")})`;
    }
    const d = diasParaCierre(e, hoy);
    return `Abierta · ${d !== null ? textoCierre(d) : ""} (cierra el ${formatearFecha(e.cierre ?? "")})`;
  }

  function renderMisAlertas(): void {
    if (!listaAlertas) return;
    const seguidas = leerSeguidas();
    if (sinAlertas) sinAlertas.classList.toggle("oculto", seguidas.length !== 0);
    listaAlertas.querySelectorAll(".fav-item").forEach((g) => g.remove());
    let html = "";
    for (const nombre of seguidas) {
      const e = entradas.find((x) => x.universidad === nombre);
      html +=
        '<div class="fav-item"><div><h4>' + esc(nombre) + "</h4><p>" +
        (e ? `<b>${esc(estadoSeguida(e))}</b> · Periodo ${esc(e.periodo)}` : "Universidad guardada") +
        "</p>" +
        (e ? `<p class="fav-enlaces"><a href="${esc(e.url)}" target="_blank" rel="noopener">Ir a admisiones →</a></p>` : "") +
        `</div><button type="button" class="btn-quitar" data-quitar-alerta="${esc(nombre)}">Quitar</button></div>`;
    }
    listaAlertas.insertAdjacentHTML("beforeend", html);
  }

  // ---------- Botones Seguir (tarjetas y tabla) ----------

  function pintarBotonesSeguir(): void {
    const seguidas = leerSeguidas();
    document.querySelectorAll("[data-seguir-nombre]").forEach((el) => {
      const btn = el as HTMLElement;
      const activa = esSeguida(seguidas, btn.dataset.seguirNombre ?? "");
      btn.classList.toggle("activa", activa);
      btn.textContent = activa ? "Siguiendo" : "Seguir";
      btn.setAttribute("aria-pressed", activa ? "true" : "false");
      btn.setAttribute("aria-label", (activa ? "Dejar de seguir " : "Seguir ") + (btn.dataset.seguirNombre ?? ""));
    });
  }

  renderAlertas();
  renderMisAlertas();
  pintarBotonesSeguir();

  // Seguir / dejar de seguir (delegación: vale para tarjetas y tabla).
  document.addEventListener("click", (ev) => {
    const btn = (ev.target as HTMLElement).closest("[data-seguir-nombre]") as HTMLElement | null;
    if (btn) {
      const nombre = btn.dataset.seguirNombre ?? "";
      if (!nombre) return;
      guardarSeguidas(alternarSeguida(leerSeguidas(), nombre));
      pintarBotonesSeguir();
      renderMisAlertas();
      return;
    }
    const quitar = (ev.target as HTMLElement).closest("[data-quitar-alerta]") as HTMLElement | null;
    if (quitar) {
      const nombre = quitar.dataset.quitarAlerta ?? "";
      guardarSeguidas(leerSeguidas().filter((n) => n !== nombre));
      pintarBotonesSeguir();
      renderMisAlertas();
    }
  });
}
