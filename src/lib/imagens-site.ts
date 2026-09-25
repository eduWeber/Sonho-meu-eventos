import { queryOptions, useQuery } from "@tanstack/react-query";
import { getRouteApi } from "@tanstack/react-router";
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { img } from "@/config/images";
import { fotosQuery, type FotoRow } from "@/lib/fotos";
import { urlDoArquivo } from "@/lib/storage";

export type SlugImagem = keyof typeof img;


export const SLOTS: { slug: SlugImagem; titulo: string; onde: string }[] = [
  { slug: "hero", titulo: "Capa principal (Hero)", onde: "Início — primeira imagem do site" },
  { slug: "areaExterna", titulo: "Área externa", onde: "Início, O Espaço e Contato" },
  { slug: "weddingCeremony", titulo: "Cerimônia de casamento", onde: "Início e Casamentos (capa)" },
  { slug: "receptionTable", titulo: "Mesa de recepção", onde: "Início, Casamentos e O Espaço" },
  { slug: "salao", titulo: "Salão", onde: "Início, Casamentos e O Espaço" },
  { slug: "pista", titulo: "Pista de dança", onde: "Início, 15 Anos e O Espaço" },
  { slug: "decoracao", titulo: "Decoração", onde: "Início, Casamentos e 15 Anos" },
  { slug: "quinzeEntrada", titulo: "Entrada da debutante", onde: "Início e 15 Anos (capa)" },
  { slug: "doces", titulo: "Mesa de doces", onde: "Início e 15 Anos" },
  { slug: "bodasHero", titulo: "Capa de Bodas", onde: "Bodas (capa da página)" },
  { slug: "bodasBrinde", titulo: "Brinde das bodas", onde: "Início e Bodas" },
  { slug: "bodasMesa", titulo: "Mesa das bodas", onde: "Bodas" },
  { slug: "bodasCasal", titulo: "Casal nas bodas", onde: "Início e Bodas" },
  { slug: "ctaNoite", titulo: "Chamada final (noite)", onde: "Rodapé de todas as páginas" },
];

export type ImagemSiteRow = {
  slug: string;
  /** Calculada a partir de storage_path na leitura — não existe no banco. */
  url: string;
  alt: string | null;
  storage_path: string;
};

export async function buscarImagensSite(
  client: SupabaseClient<Database>,
): Promise<ImagemSiteRow[]> {
  const { data, error } = await client
    .from("sonhomeu_imagens_site")
    .select("slug, alt, storage_path");
  if (error) throw error;
  return (data ?? [])
    .filter((r) => Boolean(r.storage_path))
    .map((r) => ({ ...r, url: urlDoArquivo(client, r.storage_path) }));
}

export function fetchImagensSite(): Promise<ImagemSiteRow[]> {
  return buscarImagensSite(supabase);
}

export const imagensSiteQuery = queryOptions({
  queryKey: ["imagens-site"],
  queryFn: fetchImagensSite,
  staleTime: 60_000,
});

/** Base das imagens fixas usando as fotos cadastradas no painel (banco do site). */
function baseDasFotos(fotos: FotoRow[]): Record<string, string> {
  const mapa = { ...img } as Record<string, string>;
  if (fotos.length === 0) return mapa;

  const porCat = (cat: string) => fotos.filter((f) => f.categoria === cat).map((f) => f.url);
  const casamentos = porCat("Casamentos");
  const quinze = porCat("15 Anos");
  const bodas = porCat("Bodas");
  const pick = (lista: string[], i: number, alt: string) =>
    lista.length > 0 ? lista[i % lista.length]! : alt;

  const c = (i: number) => pick(casamentos, i, mapa["hero"]!);
  const q = (i: number) => pick(quinze, i, c(i));
  const b = (i: number) => pick(bodas, i, c(i + 6));

  return {
    ...mapa,
    hero: c(0),
    weddingCeremony: c(1),
    receptionTable: c(2),
    salao: c(3),
    decoracao: c(4),
    areaExterna: c(5),
    quinzeEntrada: q(0),
    pista: q(1),
    ctaNoite: q(2),
    doces: q(3),
    bodasHero: b(0),
    bodasBrinde: b(1),
    bodasMesa: b(2),
    bodasCasal: b(3),
  };
}

/** Imagens fixas do site, com override vindo do painel admin (já resolvido no SSR). */
export function useSiteImg(): typeof img {
  const rootData = getRouteApi("__root__").useLoaderData() as
    | { imagens?: ImagemSiteRow[]; fotos?: FotoRow[] }
    | undefined;
  const iniciais = rootData?.imagens ?? [];
  const { data } = useQuery({
    ...imagensSiteQuery,
    ...(iniciais.length > 0 ? { initialData: iniciais } : {}),
  });
  const fotosIniciais = rootData?.fotos ?? [];
  const { data: fotosData } = useQuery({
    ...fotosQuery,
    ...(fotosIniciais.length > 0 ? { initialData: fotosIniciais } : {}),
  });

  const rows = data ?? iniciais;
  const mapa = baseDasFotos(fotosData ?? fotosIniciais);
  for (const row of rows) {
    if (row.url) mapa[row.slug] = row.url;
  }
  return mapa as typeof img;

}

