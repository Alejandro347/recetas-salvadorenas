"use client";

import { useEffect } from "react";

export default function ErrorPagina({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);

  return (
    <div className="aviso">
      <h1>No pudimos cargar esta página</h1>
      <p>Revisa tu conexión y vuelve a intentarlo.</p>
      <button onClick={() => retry()}>Reintentar</button>
    </div>
  );
}
