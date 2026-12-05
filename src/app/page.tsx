import Link from "next/link";
import { Buscador } from "@/components/Buscador";
import { ListaRecetas } from "@/components/ListaRecetas";
import { obtenerCategorias, obtenerRecetas } from "@/lib/recetas";

export default async function Inicio() {
  const [categorias, recetas] = await Promise.all([obtenerCategorias(), obtenerRecetas()]);
  // Dos platos de cada categoría para la portada.
  const destacadas = categorias.flatMap(({ slug }) =>
    recetas.filter((receta) => receta.categoria.slug === slug).slice(0, 2),
  );

  return (
    <>
      <section className="portada mantel">
        <div className="individual">
          <h1>¿Qué cocinamos hoy?</h1>
          <p>Recetas de El Salvador explicadas paso a paso, desde las pupusas hasta el atol de elote.</p>
          <Buscador />
        </div>
        <ListaRecetas recetas={destacadas} />
      </section>

      <section className="menu">
        <h2>El menú</h2>
        <ul>
          {categorias.map(({ slug, nombre, descripcion }) => (
            <li key={slug}>
              <Link href={`/categorias/${slug}`}>{nombre}</Link>
              <p>{descripcion}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
