import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type EventoDb = Database["public"]["Tables"]["sonhomeu_eventos"]["Row"];
type ItemDb = Database["public"]["Tables"]["sonhomeu_evento_itens"]["Row"];

export const TIPOS_EVENTO = ["Casamento", "15 Anos", "Bodas", "Outro"] as const;
export const STATUS_EVENTO = ["Orçamento", "Fechado", "Realizado", "Cancelado"] as const;
export const ESPACOS = [
  "Salão Master",
  "Salão Junior",
  "Capela",
  "Gazebo",
  "Campo de Futebol",
  "Costela Fogo de Chão",
  "Pacote 1",
  "Pacote 2",
] as const;
export const LOCAIS_CERIMONIA = ["Capela", "Gazebo"] as const;
export const SONS_CERIMONIA = ["DJ", "Músicos"] as const;
export const CADEIRAS_GAZEBO = ["Plástico", "Ferro", "Madeira"] as const;

export type TipoEvento = (typeof TIPOS_EVENTO)[number];
export type StatusEvento = (typeof STATUS_EVENTO)[number];
export type SecaoItem = "pacote" | "extra";

export type ItemEvento = Pick<ItemDb, "id" | "descricao" | "fornecedor" | "valor"> & {
  secao: SecaoItem;
};

export type Evento = Omit<EventoDb, "tipo" | "status"> & {
  tipo: TipoEvento;
  status: StatusEvento;
  itens: ItemEvento[];
};

/** Campos editáveis de um evento (sem id/datas de controle). */
export type EventoForm = Omit<Evento, "id" | "created_at" | "updated_at">;

export async function buscarEventos(): Promise<Evento[]> {
  const { data, error } = await supabase
    .from("sonhomeu_eventos")
    .select("*, itens:sonhomeu_evento_itens(id, secao, descricao, fornecedor, valor, ordem)")
    .order("data_evento", { ascending: true });
  if (error) throw error;

  return (data ?? []).map(({ itens, ...ev }) => ({
    ...ev,
    tipo: ev.tipo as TipoEvento,
    status: ev.status as StatusEvento,
    desconto: Number(ev.desconto),
    valor_pessoa_extra: ev.valor_pessoa_extra == null ? null : Number(ev.valor_pessoa_extra),
    valor_bar_pessoa_extra:
      ev.valor_bar_pessoa_extra == null ? null : Number(ev.valor_bar_pessoa_extra),
    itens: [...(itens ?? [])]
      .sort((a, b) => a.ordem - b.ordem)
      .map(({ ordem: _ordem, ...i }) => ({
        ...i,
        secao: i.secao as SecaoItem,
        valor: Number(i.valor),
      })),
  }));
}

export const eventosQuery = queryOptions({
  queryKey: ["eventos"],
  queryFn: buscarEventos,
});

/**
 * Cria ou atualiza o evento e sincroniza os itens: grava os itens atuais
 * primeiro e só depois remove os que saíram, para não perder dados se algo falhar.
 */
export async function salvarEvento(id: string | null, form: EventoForm): Promise<string> {
  const { itens, ...campos } = form;

  let eventoId = id;
  if (eventoId) {
    const { error } = await supabase.from("sonhomeu_eventos").update(campos).eq("id", eventoId);
    if (error) throw error;
  } else {
    const { data, error } = await supabase
      .from("sonhomeu_eventos")
      .insert(campos)
      .select("id")
      .single();
    if (error) throw error;
    eventoId = data.id;
  }

  const linhas = itens
    .filter((i) => i.descricao.trim())
    .map((i, ordem) => ({
      id: i.id,
      evento_id: eventoId,
      secao: i.secao,
      descricao: i.descricao.trim(),
      fornecedor: i.fornecedor?.trim() || null,
      valor: i.valor || 0,
      ordem,
    }));

  if (linhas.length) {
    const { error } = await supabase.from("sonhomeu_evento_itens").upsert(linhas);
    if (error) throw error;
  }

  let remover = supabase.from("sonhomeu_evento_itens").delete().eq("evento_id", eventoId);
  if (linhas.length) remover = remover.not("id", "in", `(${linhas.map((l) => l.id).join(",")})`);
  const { error: errRemover } = await remover;
  if (errRemover) throw errRemover;

  return eventoId;
}

export async function excluirEvento(id: string) {
  const { error } = await supabase.from("sonhomeu_eventos").delete().eq("id", id);
  if (error) throw error;
}

export function subtotal(itens: ItemEvento[], secao?: SecaoItem) {
  return itens
    .filter((i) => !secao || i.secao === secao)
    .reduce((soma, i) => soma + (Number(i.valor) || 0), 0);
}

export function totalEvento(ev: Pick<Evento, "itens" | "desconto">) {
  return subtotal(ev.itens) - (Number(ev.desconto) || 0);
}

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const formatarBRL = (valor: number) => brl.format(valor);

/** "2026-10-24" -> Date local (sem o deslocamento de fuso de new Date("2026-10-24")). */
export function dataLocal(iso: string) {
  const [a = 0, m = 1, d = 1] = iso.split("-").map(Number);
  return new Date(a, m - 1, d);
}

/** Date -> "2026-10-24" no fuso local. */
export function dataIso(d: Date) {
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}

export function formatarData(iso: string | null, opcoes?: Intl.DateTimeFormatOptions) {
  if (!iso) return "";
  return dataLocal(iso).toLocaleDateString("pt-BR", opcoes);
}

export function eventoVazio(data_evento: string): EventoForm {
  return {
    data_evento,
    tipo: "Casamento",
    status: "Orçamento",
    nome_contato: null,
    telefone: null,
    homenageados: null,
    convidados: null,
    data_visita: null,
    data_degustacao: null,
    horario_convite: null,
    inicio_cerimonia: null,
    horario_final: null,
    local_cerimonia: null,
    som_cerimonia: null,
    cadeiras_gazebo: null,
    mesa_marcada: null,
    buque_incluso: null,
    tapete_cerimonia: null,
    espacos: [],
    desconto: 0,
    valor_pessoa_extra: null,
    valor_bar_pessoa_extra: null,
    forma_pagamento: null,
    observacoes: null,
    itens: [],
  };
}
