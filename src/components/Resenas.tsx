import { obtenerResenas } from "@/lib/resenas";
import { FormularioResena } from "./FormularioResena";

const fecha = new Intl.DateTimeFormat("es-SV", { dateStyle: "long", timeZone: "America/El_Salvador" });

export async function Resenas({ recetaId }: { recetaId: number }) {
  const resenas = await obtenerResenas(recetaId);
  const propia = resenas.find((resena) => resena.propia);

  return (
    <>
      {resenas.length === 0 && <p>Nadie ha opinado todavía. Cuéntanos cómo te quedó.</p>}
      <ul className="resenas">
        {resenas.map((resena) => (
          <li key={resena.id}>
            <p>
              <strong>{resena.nombre}</strong>{" "}
              <span className="estrellas" role="img" aria-label={`${resena.estrellas} de 5 estrellas`}>
                {"★".repeat(resena.estrellas)}
              </span>
            </p>
            <p>{resena.comentario}</p>
            <time dateTime={resena.creada_en}>{fecha.format(new Date(resena.creada_en))}</time>
          </li>
        ))}
      </ul>
      <FormularioResena key={propia?.id ?? "nueva"} recetaId={recetaId} propia={propia} />
    </>
  );
}
