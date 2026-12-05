import { cacheLife } from "next/cache";
import { crearSupabase } from "./supabase";

export type Categoria = { slug: string; nombre: string; descripcion: string };

export type Receta = {
  id: number;
  slug: string;
  titulo: string;
  descripcion: string;
  minutos: number;
  porciones: number;
  ingredientes: string[];
  pasos: string[];
  categoria: Categoria;
};

export async function obtenerCategorias(): Promise<Categoria[]> {
  "use cache";
  cacheLife("hours");

  const { data, error } = await crearSupabase()
    .from("categorias")
    .select("slug, nombre, descripcion")
    .order("id");
  if (error) throw new Error(error.message);
  return data;
}

export async function obtenerRecetas(): Promise<Receta[]> {
  "use cache";
  cacheLife("hours");

  const { data, error } = await crearSupabase()
    .from("recetas")
    .select("*, categoria:categorias(slug, nombre, descripcion)")
    .order("id");
  if (error) throw new Error(error.message);
  return data;
}

export async function obtenerReceta(slug: string) {
  return (await obtenerRecetas()).find((receta) => receta.slug === slug);
}

const sinTildes = (texto: string) =>
  texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** Busca en el título, la descripción y los ingredientes. */
export async function buscarRecetas(texto: string, minutos?: number) {
  const buscado = sinTildes(texto.trim());

  return (await obtenerRecetas()).filter(
    (receta) =>
      (!minutos || receta.minutos <= minutos) &&
      sinTildes([receta.titulo, receta.descripcion, ...receta.ingredientes].join(" ")).includes(buscado),
  );
}
