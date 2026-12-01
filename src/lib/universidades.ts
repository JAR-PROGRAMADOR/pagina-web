// Filtro del directorio de universidades.
// Trabaja sobre los bloques ya renderizados en la página (por Astro en el
// servidor): muestra u oculta bloques, listas y universidades según la
// ciudad elegida y el texto buscado. Devuelve cuántos bloques quedan visibles.
export function aplicarFiltroUniversidades(
  lista: HTMLElement,
  sinResultados: HTMLElement,
  ciudad: string,
  consulta: string,
): number {
  const q = consulta.trim().toLowerCase();
  // La ciudad se busca por texto: vacía (o "todas") muestra todo; si no,
  // el bloque coincide cuando su ciudad contiene lo escrito.
  const qc = ciudad.trim().toLowerCase();
  let bloquesVisibles = 0;

  lista.querySelectorAll<HTMLElement>(".ciudad-bloque").forEach((bloque) => {
    const enCiudad =
      qc === "" ||
      qc === "todas" ||
      (bloque.dataset.ciudad ?? "").toLowerCase().includes(qc);

    let visiblesEnBloque = 0;
    // Solo las li de primer nivel (cada universidad); las li anidadas de
    // requisitos no participan en el filtro.
    bloque.querySelectorAll<HTMLLIElement>("ul.pub > li, ul.priv > li").forEach((li) => {
      // El buscador compara solo con el nombre, no con el resumen de la ficha.
      const nombre = li.querySelector(".uni-nombre")?.textContent ?? li.textContent ?? "";
      const coincide = !q || nombre.toLowerCase().includes(q);
      li.classList.toggle("oculto", !coincide);
      if (coincide) visiblesEnBloque++;
    });

    // Oculta el encabezado de una lista (Públicas/Privadas) si quedó vacía.
    bloque.querySelectorAll<HTMLHeadingElement>("h4").forEach((h4) => {
      const ul = h4.nextElementSibling as HTMLUListElement | null;
      const hayVisible = ul
        ? [...ul.querySelectorAll(":scope > li")].some((li) => !li.classList.contains("oculto"))
        : false;
      h4.classList.toggle("oculto", !hayVisible);
      if (ul) ul.classList.toggle("oculto", !hayVisible);
    });

    const visible = enCiudad && visiblesEnBloque > 0;
    bloque.classList.toggle("oculto", !visible);
    if (visible) bloquesVisibles++;
  });

  sinResultados.classList.toggle("oculto", bloquesVisibles > 0);
  return bloquesVisibles;
}
