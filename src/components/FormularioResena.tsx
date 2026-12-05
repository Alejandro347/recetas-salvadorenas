"use client";

import { useActionState } from "react";
import { eliminarResena, guardarResena } from "@/lib/acciones";
import type { Resena } from "@/lib/resenas";

export function FormularioResena({ recetaId, propia }: { recetaId: number; propia?: Resena }) {
  const [estado, guardar, guardando] = useActionState(guardarResena.bind(null, recetaId), {});
  const [borrado, eliminar, eliminando] = useActionState(eliminarResena.bind(null, recetaId), {});
  const valores = estado.valores ?? propia;
  const ocupado = guardando || eliminando;
  const error = estado.error ?? borrado.error;

  return (
    <form action={guardar} className="formulario">
      <h3>{propia ? "Edita tu reseña" : "Escribe una reseña"}</h3>

      <label>
        Nombre
        <input name="nombre" required maxLength={60} autoComplete="name" defaultValue={valores?.nombre} />
      </label>

      <label>
        Estrellas
        <select key={valores?.estrellas} name="estrellas" required defaultValue={valores?.estrellas ?? 5}>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {"★".repeat(n)} {n} de 5
            </option>
          ))}
        </select>
      </label>

      <label>
        Comentario
        <textarea name="comentario" required maxLength={500} rows={4} defaultValue={valores?.comentario} />
      </label>

      {error && <p className="error" role="alert">{error}</p>}

      <div className="botones">
        <button disabled={ocupado}>{guardando ? "Guardando…" : "Guardar reseña"}</button>
        {propia && (
          <button formAction={eliminar} formNoValidate disabled={ocupado} className="secundario">
            {eliminando ? "Eliminando…" : "Eliminar reseña"}
          </button>
        )}
      </div>
    </form>
  );
}
