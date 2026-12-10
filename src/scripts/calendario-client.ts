// Cableado de las alertas de inscripciones en /calendario: calcula el
// estado de cada universidad con la fecha de hoy del navegador (ver
// src/lib/alertas.ts), pinta los grupos de alertas y "Mis alertas", y
// maneja los botones Seguir (localStorage, clave "tu-carrera-alertas").
// Textos en el idioma de la página (<html lang>); los campos de datos
// (inscripciones, examen, nota) pasan por lp().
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
import { t, lp, idiomaPagina } from "../lib/i18n";
import { esc } from "../lib/formato";

const lang = idiomaPagina();

const datosEl = document.getElementById("datos-calendario") as HTMLScriptElement | null;
if (datosEl) {
  const entradas = JSON.parse(datosEl.textContent ?? "[]") as EntradaCalendario[];
  const hoy = new Date();
  const grupos = agruparAlertas(entradas, hoy);

  // Línea con la fecha de hoy.
  const lineaHoy = document.getElementById("linea-hoy");
  if (lineaHoy) {
    lineaHoy.textContent = t("cal.lineaHoy", lang, { fecha: formatearFechaLarga(hoy, lang) });
  }

  const contenedor = document.getElementById("alertas");

  function mayus(s: string): string {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function botonSeguir(nombre: string): string {
    return `<button type="button" class="btn-seguir" data-seguir-nombre="${esc(nombre)}"><i class="ph ph-bell" aria-hidden="true"></i>${esc(t("cal.seguir", lang))}</button>`;
  }

  function tarjetaAlerta(c: EntradaConEstado, urgencia: boolean): string {
    const e = c.entrada;
    const dias = c.diasCierre ?? 0;
    const lineaUrgencia = urgencia
      ? `<p class="alerta-urgencia${dias === 0 ? " alerta-urgencia--hoy" : ""}"><b>${mayus(textoCierre(dias, lang))}</b> · ${esc(t("cal.tarjeta.cierraEl", lang, { fecha: formatearFecha(e.cierre ?? "", lang) }))}</p>`
      : `<p><b>${esc(t("cal.tarjeta.abierta", lang))}</b> · ${textoCierre(dias, lang)} (${esc(t("cal.tarjeta.cierraEl", lang, { fecha: formatearFecha(e.cierre ?? "", lang) }))})</p>`;
    return (
      '<div class="tarjeta elevable">' +
      `<h3>${esc(e.universidad)}</h3>` +
      lineaUrgencia +
      `<p><b>${esc(t("cal.tarjeta.periodo", lang))}</b> ${esc(e.periodo)}</p>` +
      `<p><b>${esc(t("cal.tarjeta.abre", lang))}</b> ${e.apertura ? esc(formatearFecha(e.apertura, lang)) : esc(t("cal.tarjeta.fechaNoPublicada", lang))}</p>` +
      `<p><b>${esc(t("cal.tarjeta.inscripciones", lang))}</b> ${esc(lp(e, "inscripciones", lang))}</p>` +
      (e.verificacion !== "oficial" ? `<p><b>${esc(t(`cal.verif.${e.verificacion}`, lang))}</b></p>` : "") +
      `<p class="accion"><a href="${esc(e.url)}" target="_blank" rel="noopener"><b>${esc(t("cal.tarjeta.irAdmisiones", lang))} <i class="ph ph-arrow-right" aria-hidden="true"></i></b></a> ${botonSeguir(e.universidad)}</p>` +
      "</div>"
    );
  }

  function tarjetaPorAbrir(c: EntradaConEstado): string {
    const e = c.entrada;
    const dias = c.diasApertura ?? 0;
    return (
      '<div class="tarjeta elevable">' +
      `<h3>${esc(e.universidad)}</h3>` +
      `<p><b>${mayus(textoApertura(dias, lang))}</b> · ${esc(t("cal.tarjeta.abreEl", lang, { fecha: formatearFecha(e.apertura ?? "", lang) }))}</p>` +
      `<p><b>${esc(t("cal.tarjeta.periodo", lang))}</b> ${esc(e.periodo)}</p>` +
      `<p><b>${esc(t("cal.tarjeta.cierra", lang))}</b> ${e.cierre ? esc(formatearFecha(e.cierre, lang)) : esc(t("cal.tarjeta.fechaNoPublicada", lang))}</p>` +
      `<p><b>${esc(t("cal.tarjeta.inscripciones", lang))}</b> ${esc(lp(e, "inscripciones", lang))}</p>` +
      (e.verificacion !== "oficial" ? `<p><b>${esc(t(`cal.verif.${e.verificacion}`, lang))}</b></p>` : "") +
      `<p class="accion"><a href="${esc(e.url)}" target="_blank" rel="noopener"><b>${esc(t("cal.tarjeta.irAdmisiones", lang))} <i class="ph ph-arrow-right" aria-hidden="true"></i></b></a> ${botonSeguir(e.universidad)}</p>` +
      "</div>"
    );
  }

  function renderAlertas(): void {
    if (!contenedor) return;
    let html = "";
    if (grupos.cierranPronto.length) {
      html += `<h3 class="titulo-bloque">${esc(t("cal.grupo.cierran", lang, { n: grupos.cierranPronto.length }))}</h3><div class="grid grid-2 separacion">`;
      for (const c of grupos.cierranPronto) html += tarjetaAlerta(c, true);
      html += "</div>";
    }
    if (grupos.abiertas.length) {
      html += `<h3 class="titulo-bloque">${esc(t("cal.grupo.abiertas", lang, { n: grupos.abiertas.length }))}</h3><div class="grid grid-2 separacion">`;
      for (const c of grupos.abiertas) html += tarjetaAlerta(c, false);
      html += "</div>";
    }
    if (grupos.abrenPronto.length) {
      html += `<h3 class="titulo-bloque">${esc(t("cal.grupo.abren", lang, { n: grupos.abrenPronto.length }))}</h3><div class="grid grid-2 separacion">`;
      for (const c of grupos.abrenPronto) html += tarjetaPorAbrir(c);
      html += "</div>";
    }
    if (grupos.cerradas.length) {
      html += `<details class="alerta-cerradas"><summary><b>${esc(t("cal.grupo.cerradas", lang, { n: grupos.cerradas.length }))}</b> ${esc(t("cal.grupo.cerradasNota", lang))}</summary><ul class="alerta-lista-cerradas">`;
      for (const c of grupos.cerradas) {
        html += `<li><b>${esc(c.entrada.universidad)}</b> · ${esc(t("cal.tarjeta.cerroEl", lang, { fecha: formatearFecha(c.entrada.cierre ?? "", lang) }))} · <a href="${esc(c.entrada.url)}" target="_blank" rel="noopener">${esc(t("cal.tarjeta.admisiones", lang))} <i class="ph ph-arrow-right" aria-hidden="true"></i></a></li>`;
      }
      html += "</ul></details>";
    }
    if (!html) {
      html = `<p class="fav-vacio">${esc(t("cal.grupo.vacio", lang))}</p>`;
    }
    contenedor.innerHTML = html;
    pintarBotonesSeguir();
  }

  // ---------- Mis alertas ----------

  const listaAlertas = document.getElementById("lista-alertas");
  const sinAlertas = document.getElementById("sin-alertas");

  function estadoSeguida(e: EntradaCalendario): string {
    const estado = estadoInscripcion(e, hoy);
    if (estado === "sin-fechas") return t("cal.seguida.sinFechas", lang);
    if (estado === "cerrada") {
      const d = diasParaCierre(e, hoy);
      return t("cal.seguida.cerrada", lang, { fecha: formatearFecha(e.cierre ?? "", lang) }) + (d !== null && d < -1 ? t("cal.seguida.cerradaHace", lang, { n: -d }) : "");
    }
    if (estado === "por-abrir") {
      const d = diasParaApertura(e, hoy);
      return t("cal.seguida.porAbrir", lang, { texto: d !== null ? textoApertura(d, lang) : "", fecha: formatearFecha(e.apertura ?? "", lang) });
    }
    const d = diasParaCierre(e, hoy);
    return t("cal.seguida.abierta", lang, { texto: d !== null ? textoCierre(d, lang) : "", fecha: formatearFecha(e.cierre ?? "", lang) });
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
        (e ? `<b>${esc(estadoSeguida(e))}</b> · ${esc(t("cal.seguida.periodo", lang))} ${esc(e.periodo)}` : esc(t("cal.seguida.guardada", lang))) +
        "</p>" +
        (e ? `<p class="fav-enlaces"><a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(t("cal.tarjeta.irAdmisiones", lang))} <i class="ph ph-arrow-right" aria-hidden="true"></i></a></p>` : "") +
        `</div><button type="button" class="btn-quitar" data-quitar-alerta="${esc(nombre)}">${esc(t("cal.seguida.quitar", lang))}</button></div>`;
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
      btn.innerHTML = activa
        ? '<i class="ph-fill ph-bell" aria-hidden="true"></i>' + esc(t("cal.siguiendo", lang))
        : '<i class="ph ph-bell" aria-hidden="true"></i>' + esc(t("cal.seguir", lang));
      btn.setAttribute("aria-pressed", activa ? "true" : "false");
      btn.setAttribute("aria-label", t(activa ? "cal.dejarAria" : "cal.seguirAria", lang, { nombre: btn.dataset.seguirNombre ?? "" }));
    });
  }

  renderAlertas();
  renderMisAlertas();
  pintarBotonesSeguir();

  // ---------- Avisos por correo (formulario de suscripción) ----------
  // POST a https://tu-carrera-alertas.jerplay6.workers.dev/api/suscribir
  // con { email, universidades: "todas" | string[] }. La suscripción se
  // guarda en localStorage ("tu-carrera-alertas-email") para precargar
  // el formulario al volver. El Worker (parte B) es quien envía los
  // correos; aquí solo se registra la suscripción.

  const URL_SUSCRIBIR = "https://tu-carrera-alertas.jerplay6.workers.dev/api/suscribir";
  const CLAVE_ALERTAS_EMAIL = "tu-carrera-alertas-email";

  type SuscripcionEmail = { email: string; universidades: "todas" | string[] };

  function leerSuscripcionEmail(): SuscripcionEmail | null {
    try {
      const raw = localStorage.getItem(CLAVE_ALERTAS_EMAIL);
      if (!raw) return null;
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      const { email, universidades } = parsed as { email?: unknown; universidades?: unknown };
      if (typeof email !== "string" || !email) return null;
      if (universidades === "todas") return { email, universidades: "todas" };
      if (Array.isArray(universidades) && universidades.every((u) => typeof u === "string")) {
        return { email, universidades: universidades as string[] };
      }
      return null;
    } catch {
      return null;
    }
  }

  function guardarSuscripcionEmail(s: SuscripcionEmail): void {
    try {
      localStorage.setItem(CLAVE_ALERTAS_EMAIL, JSON.stringify(s));
    } catch {
      // Sin almacenamiento: la suscripción queda registrada en el servidor.
    }
  }

  const formCorreo = document.getElementById("form-alertas-correo") as HTMLFormElement | null;
  if (formCorreo) {
    const emailInput = formCorreo.querySelector("#email-alertas") as HTMLInputElement | null;
    const todasInput = formCorreo.querySelector("#alertas-todas") as HTMLInputElement | null;
    const uniInputs = [...formCorreo.querySelectorAll('input[name="universidades"]')] as HTMLInputElement[];
    const msgEl = formCorreo.querySelector("#msg-alertas-correo") as HTMLElement | null;
    const estadoEl = formCorreo.querySelector("#suscripcion-actual") as HTMLElement | null;
    const btnEnviar = formCorreo.querySelector("#btn-alertas-correo") as HTMLButtonElement | null;

    function mostrarMensaje(texto: string, tipo: "exito" | "error"): void {
      if (!msgEl) return;
      msgEl.textContent = texto;
      msgEl.classList.remove("oculto", "msg-correo--exito", "msg-correo--error");
      msgEl.classList.add(tipo === "exito" ? "msg-correo--exito" : "msg-correo--error");
    }

    function ocultarMensaje(): void {
      if (!msgEl) return;
      msgEl.textContent = "";
      msgEl.classList.add("oculto");
      msgEl.classList.remove("msg-correo--exito", "msg-correo--error");
    }

    function pintarEstadoSuscripcion(s: SuscripcionEmail): void {
      if (!estadoEl) return;
      const alcance =
        s.universidades === "todas"
          ? t("cal.correo.alcanceTodas", lang)
          : s.universidades.length === 1
            ? t("cal.correo.alcance1", lang)
            : t("cal.correo.alcanceN", lang, { n: s.universidades.length });
      estadoEl.textContent = t("cal.correo.activa", lang, { email: s.email, alcance });
      estadoEl.classList.remove("oculto");
    }

    function aplicarSeleccion(universidades: "todas" | string[]): void {
      if (!todasInput) return;
      if (universidades === "todas") {
        todasInput.checked = true;
        for (const c of uniInputs) c.checked = false;
        return;
      }
      todasInput.checked = false;
      const elegidas = new Set(universidades);
      for (const c of uniInputs) c.checked = elegidas.has(c.value);
    }

    function leerSeleccion(): "todas" | string[] | null {
      if (todasInput?.checked) return "todas";
      const elegidas = uniInputs.filter((c) => c.checked).map((c) => c.value);
      return elegidas.length ? elegidas : null;
    }

    // Estado inicial: la suscripción guardada si existe; si no, las
    // universidades seguidas en este navegador; si no sigue ninguna,
    // "Todas las universidades".
    const guardada = leerSuscripcionEmail();
    if (guardada) {
      if (emailInput) emailInput.value = guardada.email;
      aplicarSeleccion(guardada.universidades);
      pintarEstadoSuscripcion(guardada);
    } else {
      const seguidas = leerSeguidas();
      aplicarSeleccion(seguidas.length ? seguidas : "todas");
    }

    todasInput?.addEventListener("change", () => {
      if (todasInput.checked) for (const c of uniInputs) c.checked = false;
    });
    for (const c of uniInputs) {
      c.addEventListener("change", () => {
        if (c.checked && todasInput) todasInput.checked = false;
      });
    }

    formCorreo.addEventListener("submit", (ev) => {
      ev.preventDefault();
      ocultarMensaje();
      const email = emailInput?.value.trim() ?? "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        mostrarMensaje(t("cal.correo.errEmail", lang), "error");
        return;
      }
      const universidades = leerSeleccion();
      if (universidades === null) {
        mostrarMensaje(t("cal.correo.errUnis", lang), "error");
        return;
      }
      if (typeof fetch !== "function") {
        mostrarMensaje(t("cal.correo.errNavegador", lang), "error");
        return;
      }
      if (btnEnviar) {
        btnEnviar.disabled = true;
        btnEnviar.textContent = t("cal.correo.btnEnviando", lang);
      }
      fetch(URL_SUSCRIBIR, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, universidades }),
      })
        .then(async (res) => {
          let datos: unknown = null;
          try {
            datos = await res.json();
          } catch {
            datos = null;
          }
          if (!res.ok || !datos || typeof datos !== "object" || (datos as { ok?: unknown }).ok !== true) {
            throw new Error("respuesta no ok");
          }
          const suscripcion: SuscripcionEmail = { email, universidades };
          guardarSuscripcionEmail(suscripcion);
          pintarEstadoSuscripcion(suscripcion);
          mostrarMensaje(t("cal.correo.exito", lang, { email }), "exito");
        })
        .catch(() => {
          mostrarMensaje(t("cal.correo.errEnvio", lang), "error");
        })
        .finally(() => {
          if (btnEnviar) {
            btnEnviar.disabled = false;
            btnEnviar.textContent = t("cal.correo.btn", lang);
          }
        });
    });
  }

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
