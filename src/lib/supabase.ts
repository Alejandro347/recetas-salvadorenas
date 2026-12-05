import { createClient } from "@supabase/supabase-js";

/** Cliente para el servidor. El código de visitante permite cambiar sus propias reseñas. */
export function crearSupabase(visitante?: string) {
  const { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } = process.env;
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    throw new Error("Faltan SUPABASE_URL o SUPABASE_PUBLISHABLE_KEY");
  }

  return createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: visitante ? { "x-visitante": visitante } : {} },
  });
}
