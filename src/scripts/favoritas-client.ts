// Cableado de "Mis favoritas": lee lo guardado en localStorage y lo
// lista en dos grupos (Carreras y Universidades), resolviendo cada
// nombre contra los datos verificados que la página incrusta en
// #datos-favoritas. Cada elemento se puede quitar desde aquí.
// Textos en el idioma de la página (<html lang>); el área pasa por lp().
import { leerFavoritas, guardarFavoritas, type Favorita } from "../lib/favoritas";
import { t, lp, idiomaPagina, localizar } from "../lib/i18n";
import { esc } from "../lib/formato";

const lang = idiomaPagina();

interface CarreraDato {
  carrera: string;
  area: string;
  area_en?: string;
  area_fr?: string;
  rango: string;
}
interface UniversidadDato {
  nombre: string;
  ciudad: string;
  sector: string;
}

const lista = document.getElementById("listaFavoritas") as HTMLElement;
const datosEl = document.getElementById("datos-favoritas") as HTMLScriptElement | null;
const datos = JSON.parse(datosEl?.textContent ?? "{}") as {
  carreras: CarreraDato[];
  universidades: UniversidadDato[];
};
const carreras = datos.carreras ?? [];
const universidades = datos.universidades ?? [];

function enlaceCarrera(nombre: string): string {
  return localizar("/donde-estudiar", lang) + "?carrera=" + encodeURIComponent(nombre);
}

function sectorTraducido(sector: string): string {
  return t(sector === "Pública" ? "uniitem.sector.publica" : "uniitem.sector.privada", lang);
}

function render(): void {
  const favoritas = leerFavoritas();
  const favCarreras = favoritas.filter((f) => f.tipo === "carrera");
  const favUniversidades = favoritas.filter((f) => f.tipo === "universidad");
  const vacio = document.getElementById("sinFavoritas") as HTMLElement | null;
  if (vacio) vacio.classList.toggle("oculto", favoritas.length !== 0);

  let html = "";
  if (favCarreras.length) {
    html += '<div class="fav-grupo"><h3>' + esc(t("fav.grupoCarreras", lang, { n: favCarreras.length })) + "</h3>";
    for (const f of favCarreras) {
      const dato = carreras.find((c) => c.carrera === f.nombre);
      html +=
        '<div class="fav-item"><div><h4>' + esc(f.nombre) + "</h4>" +
        "<p>" +
        (dato
          ? t("fav.rango", lang, { area: esc(lp(dato, "area", lang)), rango: esc(dato.rango || t("fav.sinDato", lang)) })
          : esc(t("fav.carreraGuardada", lang))) +
        "</p>" +
        '<p class="fav-enlaces"><a href="' + enlaceCarrera(f.nombre) + '">' + esc(t("fav.donde", lang)) + ' <i class="ph ph-arrow-right" aria-hidden="true"></i></a> · <a href="' + localizar("/simulador", lang) + '">' + esc(t("fav.probar", lang)) + ' <i class="ph ph-arrow-right" aria-hidden="true"></i></a></p></div>' +
        '<button type="button" class="btn-quitar" data-quitar-tipo="carrera" data-quitar-nombre="' + esc(f.nombre) + '">' + esc(t("fav.quitar", lang)) + "</button></div>";
    }
    html += "</div>";
  }
  if (favUniversidades.length) {
    html += '<div class="fav-grupo"><h3>' + esc(t("fav.grupoUnis", lang, { n: favUniversidades.length })) + "</h3>";
    for (const f of favUniversidades) {
      const dato =
        universidades.find((u) => u.nombre === f.nombre && (!f.ciudad || u.ciudad === f.ciudad)) ??
        universidades.find((u) => u.nombre === f.nombre);
      html +=
        '<div class="fav-item"><div><h4>' + esc(f.nombre) + "</h4>" +
        "<p>" +
        (dato ? esc(dato.ciudad) + " · " + esc(sectorTraducido(dato.sector)) : esc(t("fav.uniGuardada", lang))) +
        "</p>" +
        '<p class="fav-enlaces"><a href="' + localizar("/universidades", lang) + '">' + esc(t("fav.verDir", lang)) + ' <i class="ph ph-arrow-right" aria-hidden="true"></i></a></p></div>' +
        '<button type="button" class="btn-quitar" data-quitar-tipo="universidad" data-quitar-nombre="' + esc(f.nombre) + '">' + esc(t("fav.quitar", lang)) + "</button></div>";
    }
    html += "</div>";
  }
  // Quita el contenido anterior sin tocar el aviso de vacío.
  lista.querySelectorAll(".fav-grupo").forEach((g) => g.remove());
  lista.insertAdjacentHTML("beforeend", html);
}

render();

// Quitar una favorita desde su botón.
lista.addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest("[data-quitar-tipo]") as HTMLElement | null;
  if (!btn) return;
  const tipo = btn.dataset.quitarTipo as Favorita["tipo"];
  const nombre = btn.dataset.quitarNombre ?? "";
  guardarFavoritas(leerFavoritas().filter((f) => !(f.tipo === tipo && f.nombre === nombre)));
  render();
});

// Si la estrella cambia en otra pestaña de la misma página, repintar.
document.addEventListener("favoritas-cambio", render);
