// Endpoint JSON con las fechas de inscripción 2027-1 (ver
// src/data/calendario.ts). Lo consume el Worker de alertas por correo
// (tu-carrera-alertas) para saber qué universidades abren inscripciones
// o están por cerrar. Se genera estático en el build: dist/calendario.json.
// Solo las 21 entradas, en el mismo orden que CALENDARIO; apertura es
// null cuando no se publicó (Magdalena y Pamplona).
import type { APIRoute } from "astro";
import { CALENDARIO } from "../data/calendario";

export const GET: APIRoute = () => {
  const datos = CALENDARIO.map((e) => ({
    universidad: e.universidad,
    periodo: e.periodo,
    apertura: e.apertura ?? null,
    cierre: e.cierre ?? null,
    url: e.url,
    verificacion: e.verificacion,
  }));
  return new Response(JSON.stringify(datos), {
    headers: { "Content-Type": "application/json" },
  });
};
