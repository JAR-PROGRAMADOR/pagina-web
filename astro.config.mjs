// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Dominio actual del sitio (Worker de Cloudflare). Cuando eu.org apruebe
  // tucarrera.eu.org y se añada como dominio personalizado del Worker,
  // cambiar `site` a https://tucarrera.eu.org (los canonical y el JSON-LD
  // usan Astro.site, así que se actualizan solos).
  site: "https://pagina-web.jerplay6.workers.dev",
});
