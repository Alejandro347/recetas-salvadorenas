import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { crearSupabase } from "./supabase";

export const COOKIE_VISITANTE = "visitante";

export type Resena = {
  id: number;
  nombre: string;
  estrellas: number;
  comentario: string;
  creada_en: string;
  propia: boolean;
};

export async function obtenerResenas(recetaId: number): Promise<Resena[]> {
  const visitante = (await cookies()).get(COOKIE_VISITANTE)?.value;
  const hash = visitante && createHash("sha256").update(visitante).digest("hex");

  const { data, error } = await crearSupabase()
    .from("resenas")
    .select("id, nombre, estrellas, comentario, creada_en, autor_hash")
    .eq("receta_id", recetaId)
    .order("creada_en", { ascending: false })
    .limit(50);
  if (error) throw new Error(error.message);

  return data.map(({ autor_hash, ...resena }) => ({ ...resena, propia: autor_hash === hash }));
}
