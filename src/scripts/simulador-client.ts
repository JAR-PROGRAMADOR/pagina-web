// Cableado del simulador "Te ayudamos": lee el formulario, valida el
// puntaje y llama a la lógica de src/lib/simulador.ts. No contiene lógica
// de clasificación ni de render.
import { simular, renderResultados } from "../lib/simulador";
import { inicializarBotonesFavoritos, pintarBotonesFavoritos } from "../lib/favoritas";
import { t, idiomaPagina } from "../lib/i18n";

// Las estrellas de los resultados se pintan con delegación (los
// resultados se renderizan por JS), así que valen también al re-simular.
inicializarBotonesFavoritos();

const puntajeInput = document.getElementById("puntaje") as HTMLInputElement;
const ciudadSelect = document.getElementById("ciudadSim") as HTMLSelectElement;
const suenoSelect = document.getElementById("sueno") as HTMLSelectElement;
const boton = document.getElementById("btnSimular") as HTMLButtonElement;
const error = document.getElementById("errorSim") as HTMLElement;
const resultado = document.getElementById("resultado") as HTMLElement;

function ejecutar() {
  const lang = idiomaPagina();
  error.classList.add("oculto");
  resultado.innerHTML = "";
  const puntaje = parseInt(puntajeInput.value, 10);
  if (isNaN(puntaje) || puntaje < 0 || puntaje > 500) {
    error.textContent = t("sim.errorPuntaje", lang);
    error.classList.remove("oculto");
    return;
  }
  const r = simular(puntaje, ciudadSelect.value, suenoSelect.value, lang);
  resultado.innerHTML = renderResultados(r, lang);
  pintarBotonesFavoritos(resultado);
  resultado.scrollIntoView({ behavior: "smooth", block: "start" });
}

boton.addEventListener("click", ejecutar);
puntajeInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") ejecutar();
});

// Cada opción tiene un botón "Ver pensum" que despliega el pensum de esa
// carrera justo debajo, sin salir de los resultados.
resultado.addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest("[data-pensum]") as HTMLButtonElement | null;
  if (!btn) return;
  const opcion = btn.closest(".opcion");
  const panel = opcion?.nextElementSibling as HTMLElement | null;
  if (!panel || !panel.classList.contains("pensum-panel")) return;
  const abierto = panel.classList.toggle("oculto") === false;
  btn.textContent = abierto ? t("sim.pensum.ocultar", idiomaPagina()) : t("sim.pensum.ver", idiomaPagina());
});
