"use client";

import { catchError, type ErrorInfo } from "next/error";

/** Si falla una parte de la página, el resto sigue funcionando. */
export const LimiteError = catchError(function AvisoError(
  { mensaje }: { mensaje: string },
  { retry }: ErrorInfo,
) {
  return (
    <div role="alert">
      <p>{mensaje}</p>
      <button onClick={() => retry()}>Reintentar</button>
    </div>
  );
});
