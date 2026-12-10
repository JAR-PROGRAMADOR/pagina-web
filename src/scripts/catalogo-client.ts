// Cableado del buscador del catálogo de carreras: filtra las 130
// carreras por nombre o por área mientras se escribe, con contador
// de resultados y estado vacío.
import { inicializarBotonesFavoritos } from "../lib/favoritas";
import { t, idiomaPagina } from "../lib/i18n";

inicializarBotonesFavoritos();

const buscar = document.getElementById("buscarCarrera") as HTMLInputElement;
const contador = document.getElementById("contadorCarreras") as HTMLElement;
const sinResultados = document.getElementById("sinCarreras") as HTMLElement;
const grupos = [...document.querySelectorAll(".grupo-carreras")] as HTMLElement[];
const TOTAL = 130;

/** Minúsculas sin tildes, para que "ingenieria" encuentre "Ingeniería". */
function normalizar(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function actualizar() {
  const lang = idiomaPagina();
  const q = normalizar(buscar.value.trim());
  let visibles = 0;
  for (const grupo of grupos) {
    const area = normalizar(grupo.querySelector("h3")?.textContent ?? "");
    let enGrupo = 0;
    for (const fila of [...grupo.querySelectorAll("tbody tr")] as HTMLElement[]) {
      const nombre = normalizar(fila.querySelector("td")?.textContent ?? "");
      const coincide = q === "" || nombre.includes(q) || area.includes(q);
      fila.classList.toggle("oculto", !coincide);
      if (coincide) enGrupo++;
    }
    grupo.classList.toggle("oculto", enGrupo === 0);
    visibles += enGrupo;
  }
  contador.textContent = visibles === TOTAL
    ? t("cat.contador.total", lang, { total: TOTAL })
    : t("cat.contador.parcial", lang, { visibles, total: TOTAL });
  sinResultados.classList.toggle("oculto", visibles !== 0);
}

buscar.addEventListener("input", actualizar);
actualizar();
