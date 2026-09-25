import type { SupabaseClient } from "@supabase/supabase-js";

/** Bucket público (só leitura por URL) com as fotos do site. */
export const FOTOS_BUCKET = "sonhomeu-fotos";

/**
 * URL pública calculada na hora a partir do storage_path.
 * Nunca salve essa URL no banco: ela depende do projeto Supabase atual.
 */
export function urlDoArquivo(client: Pick<SupabaseClient, "storage">, storagePath: string): string {
  return client.storage.from(FOTOS_BUCKET).getPublicUrl(storagePath).data.publicUrl;
}
