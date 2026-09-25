import { queryOptions, useQuery } from "@tanstack/react-query";
import { getRouteApi } from "@tanstack/react-router";
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { galeria, type Categoria, type Foto } from "@/config/images";
import { urlDoArquivo } from "@/lib/storage";

export type FotoRow = {
  id: string;
  /** Calculada a partir de storage_path na leitura — não existe no banco. */
  url: string;
  storage_path: string;
  categoria: Categoria;
  alt: string | null;
  ordem: number;
  created_at: string;
};

export const CATEGORIAS: Categoria[] = ["Casamentos", "15 Anos", "Bodas"];

export async function buscarFotos(client: SupabaseClient<Database>): Promise<FotoRow[]> {
  const { data, error } = await client
    .from("sonhomeu_fotos")
    .select("id, storage_path, categoria, alt, ordem, created_at")
    .order("categoria", { ascending: true })
    .order("ordem", { ascending: true });

  if (error) throw error;
  return (data ?? [])
    .filter((r) => Boolean(r.storage_path))
    .map((r) => ({
      ...r,
      categoria: r.categoria as Categoria,
      url: urlDoArquivo(client, r.storage_path),
    }));
}

export function fetchFotos(): Promise<FotoRow[]> {
  return buscarFotos(supabase);
}

export const fotosQuery = queryOptions({
  queryKey: ["fotos"],
  queryFn: fetchFotos,
  staleTime: 60_000,
});

export function toFotos(rows: FotoRow[] | undefined): Foto[] {
  if (!rows || rows.length === 0) return galeria;
  return rows.map((r, i) => ({
    src: r.url,
    alt:
      r.alt ??
      `${r.categoria === "Casamentos" ? "Casamento" : r.categoria === "Bodas" ? "Bodas" : "Festa de 15 anos"} na chácara Sonho Meu Eventos em Piraquara — foto ${i + 1}`,
    categoria: r.categoria,
  }));
}

/** Fotos da galeria vindas do banco (já resolvidas no SSR pelo loader raiz). */
export function useGaleriaFotos(): Foto[] {
  const rootData = getRouteApi("__root__").useLoaderData() as
    | { fotos?: FotoRow[] }
    | undefined;
  const iniciais = rootData?.fotos ?? [];
  const { data } = useQuery({
    ...fotosQuery,
    ...(iniciais.length > 0 ? { initialData: iniciais } : {}),
  });
  return toFotos(data ?? iniciais);
}
