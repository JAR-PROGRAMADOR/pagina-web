// Cableado del directorio de universidades: lee los controles y llama a la
// lógica de src/lib/universidades.ts. No contiene lógica de filtrado.
import { aplicarFiltroUniversidades } from "../lib/universidades";

const filtro = document.getElementById("filtroCiudad") as HTMLSelectElement;
const buscar = document.getElementById("buscarUni") as HTMLInputElement;
const lista = document.getElementById("listaUniversidades") as HTMLElement;
const sinResultados = document.getElementById("sinResultados") as HTMLElement;

function actualizar() {
  aplicarFiltroUniversidades(lista, sinResultados, filtro.value, buscar.value);
}

filtro.addEventListener("change", actualizar);
buscar.addEventListener("input", actualizar);
