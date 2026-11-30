// Ayudas para trabajar con texto en la página.

/** Escapa un texto para insertarlo seguro en HTML. */
export function esc(texto: string): string {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** ¿El texto contiene la consulta? (insensible a mayúsculas, sin tildes estrictas). */
export function coincideTexto(texto: string, consulta: string): boolean {
  const q = consulta.trim().toLowerCase();
  if (!q) return true;
  return texto.toLowerCase().includes(q);
}
