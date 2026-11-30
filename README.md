# Tu Carrera Sí

Orientación gratuita para aspirantes a la universidad en Colombia: puntajes
ICFES, pensum, universidades por ciudad, becas y un simulador ("Te ayudamos")
que muestra qué carreras y universidades puedes alcanzar con tu puntaje.

Proyecto construido con [Astro](https://astro.build) (sitio estático, sin
backend). La página se compila a HTML + CSS + JS en `dist/`.

## Estructura

```
src/
  pages/
    index.astro            Página principal (compone todas las secciones)
  layouts/
    Layout.astro           Estructura base: head, fuentes, header y footer
  components/              Una sección por archivo
    Header.astro           Menú superior
    Hero.astro             Portada
    Puntajes.astro         Cómo funciona el puntaje ICFES
    Pensum.astro           Qué es el pensum + ejemplos reales
    Universidades.astro    Directorio de universidades por ciudad
    Becas.astro            Becas y ayudas vigentes
    Simulador.astro        Formulario "Te ayudamos"
    Motivacion.astro       Recomendaciones para no desmotivarse
    Footer.astro           Pie de página y fuentes
  styles/
    global.css             TODOS los estilos (ningún componente lleva CSS)
  data/                    TODOS los datos, un archivo por tema
    universidades.ts       Universidades por ciudad (públicas y privadas)
    cortes.ts              Puntajes de corte en escala global 0–500
    revisar.ts             Universidades que admiten por ponderado o examen propio
    rangos.ts              Rangos referenciales por carrera
    parecidas.ts           Carreras parecidas (alternativas)
    tipos.ts               Tipos TypeScript de los datos
  lib/                     Lógica, un archivo por responsabilidad
    formato.ts             Escape de HTML
    simulador.ts           Lógica del simulador (clasificación + render de resultados)
    universidades.ts       Filtro del directorio de universidades
  scripts/                 Cableado de cliente (importa la lógica de src/lib)
    universidades-client.ts
    simulador-client.ts
public/
  favicon.svg
```

Regla del proyecto: el HTML vive en los componentes, el CSS vive solo en
`src/styles/global.css` y las funciones viven en `src/lib` (los scripts de
cliente solo las conectan con la página). Así cada cambio futuro toca un
solo archivo.

## Comandos

```bash
npm install   # instalar dependencias
npm run dev   # servidor local con recarga
npm run build # compilar a dist/
```

## Datos

Los puntajes de corte son de referencia: corresponden al último admitido de
la convocatoria indicada y cambian cada semestre. Las fuentes están en el
pie de la página.
