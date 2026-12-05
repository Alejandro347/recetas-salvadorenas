"use server";

import { randomUUID } from "node:crypto";
import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { COOKIE_VISITANTE } from "./resenas";
import { crearSupabase } from "./supabase";

export type EstadoResena = {
  error?: string;
  valores?: { nombre: string; estrellas: number; comentario: string };
};

export async function guardarResena(
  recetaId: number,
  _estado: EstadoResena,
  datos: FormData,
): Promise<EstadoResena> {
  const valores = {
    nombre: String(datos.get("nombre") ?? "").trim(),
    estrellas: Number(datos.get("estrellas")),
    comentario: String(datos.get("comentario") ?? "").trim(),
  };

  const error = validar(valores);
  if (error) return { error, valores };

  const visitante = await obtenerOCrearVisitante();
  const resenas = crearSupabase(visitante).from("resenas");

  // La base de datos permite una reseña por visitante. Si ya existe, RLS rechaza
  // cambiar las ajenas, así que esta edición solo afecta la propia.
  const { error: errorAlCrear } = await resenas.insert({ receta_id: recetaId, ...valores });
  const yaExiste = errorAlCrear?.code === "23505";
  const { error: errorFinal } = yaExiste
    ? await resenas.update(valores).eq("receta_id", recetaId)
    : { error: errorAlCrear };

  if (errorFinal) {
    console.error(errorFinal);
    return { error: "No se pudo guardar la reseña. Inténtalo de nuevo.", valores };
  }

  refresh();
  return {};
}

export async function eliminarResena(recetaId: number): Promise<EstadoResena> {
  const visitante = (await cookies()).get(COOKIE_VISITANTE)?.value;
  const { error } = await crearSupabase(visitante).from("resenas").delete().eq("receta_id", recetaId);

  if (error) {
    console.error(error);
    return { error: "No se pudo eliminar la reseña. Inténtalo de nuevo." };
  }

  refresh();
  return {};
}

function validar({ nombre, estrellas, comentario }: NonNullable<EstadoResena["valores"]>) {
  if (!nombre || nombre.length > 60) return "Escribe tu nombre, de 60 caracteres como máximo.";
  if (!Number.isInteger(estrellas) || estrellas < 1 || estrellas > 5) return "Elige de 1 a 5 estrellas.";
  if (!comentario || comentario.length > 500) return "Escribe un comentario de 500 caracteres como máximo.";
}

async function obtenerOCrearVisitante() {
  const almacen = await cookies();
  const actual = almacen.get(COOKIE_VISITANTE)?.value;
  if (actual) return actual;

  const nuevo = randomUUID();
  almacen.set(COOKIE_VISITANTE, nuevo, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 365,
  });
  return nuevo;
}
