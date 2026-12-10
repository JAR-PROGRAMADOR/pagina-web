// Cableado del directorio de universidades: lee los controles y llama a la
// lógica de src/lib/universidades.ts. No contiene lógica de filtrado.
import { aplicarFiltroUniversidades } from "../lib/universidades";
import { inicializarBotonesFavoritos } from "../lib/favoritas";
import { t, idiomaPagina } from "../lib/i18n";

inicializarBotonesFavoritos();

const filtro = document.getElementById("filtroCiudad") as HTMLInputElement;
const buscar = document.getElementById("buscarUni") as HTMLInputElement;
const lista = document.getElementById("listaUniversidades") as HTMLElement;
const sinResultados = document.getElementById("sinResultados") as HTMLElement;

function actualizar() {
  aplicarFiltroUniversidades(lista, sinResultados, filtro.value, buscar.value);
}

// La ciudad se busca escribiendo: el filtro se estrecha mientras se escribe.
filtro.addEventListener("input", actualizar);
buscar.addEventListener("input", actualizar);

// Cada universidad tiene un botón "Ver info" que despliega su ficha con
// el resumen, sin salir del directorio.
lista.addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest("[data-info]") as HTMLButtonElement | null;
  if (!btn) return;
  const panel = btn.parentElement?.querySelector(".uni-info") as HTMLElement | null;
  if (!panel) return;
  const abierto = panel.classList.toggle("oculto") === false;
  btn.textContent = abierto ? t("uniitem.ocultar", idiomaPagina()) : t("uniitem.verInfo", idiomaPagina());
});
