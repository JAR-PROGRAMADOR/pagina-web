// Mis favoritas: carreras y universidades guardadas por el visitante.
// Se guarda solo en el navegador (localStorage, clave
// "tu-carrera-favoritas"): no hay cuentas ni servidor. Las funciones
// puras no tocan el DOM; las de pintado/inicialización sí.
// Las etiquetas de accesibilidad salen del diccionario, en el idioma
// de la página (<html lang>).
import { t, idiomaPagina } from "./i18n";
export type TipoFavorita = "carrera" | "universidad";

export interface Favorita {
  tipo: TipoFavorita;
  nombre: string;
  /** Ciudad de la universidad, cuando se conoce en el componente. */
  ciudad?: string;
}

export const CLAVE_FAVORITAS = "tu-carrera-favoritas";

/** Lee las favoritas guardadas; [] si no hay nada o el dato está roto. */
export function leerFavoritas(): Favorita[] {
  try {
    const raw = localStorage.getItem(CLAVE_FAVORITAS);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validas: Favorita[] = [];
    for (const f of parsed as Array<Record<string, unknown>>) {
      if (!f || typeof f !== "object") continue;
      if ((f.tipo === "carrera" || f.tipo === "universidad") && typeof f.nombre === "string" && f.nombre) {
        validas.push({
          tipo: f.tipo,
          nombre: f.nombre,
          ...(typeof f.ciudad === "string" && f.ciudad ? { ciudad: f.ciudad } : {}),
        });
      }
    }
    return validas;
  } catch {
    return [];
  }
}

export function guardarFavoritas(favoritas: Favorita[]): void {
  try {
    localStorage.setItem(CLAVE_FAVORITAS, JSON.stringify(favoritas));
  } catch {
    // Navegador sin almacenamiento: la estrella simplemente no persiste.
  }
}

export function esFavorita(favoritas: Favorita[], tipo: TipoFavorita, nombre: string): boolean {
  return favoritas.some((f) => f.tipo === tipo && f.nombre === nombre);
}

/** Agrega la favorita si no está, o la quita si ya está. Devuelve la lista nueva. */
export function alternarFavorita(favoritas: Favorita[], favorita: Favorita): Favorita[] {
  if (esFavorita(favoritas, favorita.tipo, favorita.nombre)) {
    return favoritas.filter((f) => !(f.tipo === favorita.tipo && f.nombre === favorita.nombre));
  }
  return [...favoritas, favorita];
}

// ---------- Cableado en el DOM (botones estrella) ----------

/** Pinta un botón estrella según esté guardado o no (fill guardada, regular no). */
export function pintarBotonFavorito(btn: HTMLElement): void {
  const tipo = btn.dataset.favTipo as TipoFavorita | undefined;
  const nombre = btn.dataset.favNombre ?? "";
  if (tipo !== "carrera" && tipo !== "universidad") return;
  const activa = esFavorita(leerFavoritas(), tipo, nombre);
  btn.classList.toggle("activa", activa);
  btn.innerHTML = activa
    ? '<i class="ph-fill ph-star" aria-hidden="true"></i>'
    : '<i class="ph ph-star" aria-hidden="true"></i>';
  btn.setAttribute("aria-pressed", activa ? "true" : "false");
  btn.setAttribute(
    "aria-label",
    t(activa ? "fav.aria.quitar" : "fav.aria.guardar", idiomaPagina(), { nombre }),
  );
}

/** Repinta todos los botones estrella dentro de `root` (por defecto, el documento). */
export function pintarBotonesFavoritos(root: Document | HTMLElement = document): void {
  root.querySelectorAll("[data-fav-tipo]").forEach((el) => pintarBotonFavorito(el as HTMLElement));
}

/**
 * Activa las estrellas de la página: pinta su estado inicial y escucha
 * los clics con delegación (así valen también los botones que el JS
 * renderiza después, como los resultados del simulador). Llamarlo una
 * sola vez por página; si se llama de nuevo, solo repinta.
 */
export function inicializarBotonesFavoritos(): void {
  if (document.documentElement.dataset.favInit) {
    pintarBotonesFavoritos();
    return;
  }
  document.documentElement.dataset.favInit = "1";
  pintarBotonesFavoritos();
  document.addEventListener("click", (e) => {
    const btn = (e.target as HTMLElement).closest("[data-fav-tipo]") as HTMLElement | null;
    if (!btn) return;
    const tipo = btn.dataset.favTipo as TipoFavorita | undefined;
    const nombre = btn.dataset.favNombre ?? "";
    if ((tipo !== "carrera" && tipo !== "universidad") || !nombre) return;
    const favorita: Favorita = {
      tipo,
      nombre,
      ...(btn.dataset.favCiudad ? { ciudad: btn.dataset.favCiudad } : {}),
    };
    guardarFavoritas(alternarFavorita(leerFavoritas(), favorita));
    pintarBotonesFavoritos();
    document.dispatchEvent(new CustomEvent("favoritas-cambio"));
  });
}
