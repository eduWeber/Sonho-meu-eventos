import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { buscarImagensSite, type ImagemSiteRow } from "@/lib/imagens-site";
import { buscarFotos, type FotoRow } from "@/lib/fotos";

// Busca direta com a chave pública do Supabase: roda no navegador e no build
// (prerender), então o site funciona como estático, sem servidor Node.js.
export async function getSiteData() {
  const url = import.meta.env["VITE_SUPABASE_URL"] as string | undefined;
  const key = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string | undefined;

  const empty = { imagens: [] as ImagemSiteRow[], fotos: [] as FotoRow[] };
  if (!url || !key) return empty;

  const supabase = createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
  });

  const [imagens, fotos] = await Promise.all([
    buscarImagensSite(supabase).catch((e) => {
      console.error("[getSiteData] sonhomeu_imagens_site:", e);
      return empty.imagens;
    }),
    buscarFotos(supabase).catch((e) => {
      console.error("[getSiteData] sonhomeu_fotos:", e);
      return empty.fotos;
    }),
  ]);

  return { imagens, fotos };
}
