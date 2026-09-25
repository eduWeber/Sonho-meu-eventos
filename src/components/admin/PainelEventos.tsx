import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ptBR } from "react-day-picker/locale";
import { toast } from "sonner";
import { AlertTriangle, CalendarPlus, Loader2, Plus, Trash2 } from "lucide-react";

import {
  CADEIRAS_GAZEBO,
  ESPACOS,
  LOCAIS_CERIMONIA,
  SONS_CERIMONIA,
  STATUS_EVENTO,
  TIPOS_EVENTO,
  dataIso,
  dataLocal,
  eventoVazio,
  eventosQuery,
  excluirEvento,
  formatarBRL,
  formatarData,
  salvarEvento,
  subtotal,
  totalEvento,
  type Evento,
  type EventoForm,
  type ItemEvento,
  type SecaoItem,
  type StatusEvento,
} from "@/lib/eventos";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const ITENS_PADRAO_PACOTE = [
  "Cerimonial",
  "Buffet e Decoração",
  "DJ",
  "Doces e Bolo",
  "Fotografia",
];

const COR_STATUS: Record<StatusEvento, string> = {
  Orçamento: "border-border text-muted-foreground",
  Fechado: "border-gold bg-gold text-white",
  Realizado: "border-foreground/30 text-foreground",
  Cancelado: "border-destructive/40 text-destructive line-through",
};

type Filtro = "Próximos" | "Passados" | "Todos";

export function PainelEventos() {
  const { data: eventos = [], isLoading, error } = useQuery(eventosQuery);
  const [mes, setMes] = useState(() => new Date());
  const [diaSelecionado, setDiaSelecionado] = useState<Date | undefined>();
  const [filtro, setFiltro] = useState<Filtro>("Próximos");
  const [editando, setEditando] = useState<{ id: string | null; form: EventoForm } | null>(null);

  const hoje = dataIso(new Date());

  const { diasFechados, diasOrcamento } = useMemo(() => {
    const ativos = eventos.filter((e) => e.status !== "Cancelado");
    return {
      diasFechados: ativos
        .filter((e) => e.status !== "Orçamento")
        .map((e) => dataLocal(e.data_evento)),
      diasOrcamento: ativos
        .filter((e) => e.status === "Orçamento")
        .map((e) => dataLocal(e.data_evento)),
    };
  }, [eventos]);

  const lista = useMemo(() => {
    if (diaSelecionado) {
      const iso = dataIso(diaSelecionado);
      return eventos.filter((e) => e.data_evento === iso);
    }
    if (filtro === "Próximos") return eventos.filter((e) => e.data_evento >= hoje);
    if (filtro === "Passados") return [...eventos].filter((e) => e.data_evento < hoje).reverse();
    return eventos;
  }, [eventos, diaSelecionado, filtro, hoje]);

  function novo(data?: Date) {
    setEditando({ id: null, form: eventoVazio(dataIso(data ?? diaSelecionado ?? new Date())) });
  }

  function abrir(ev: Evento) {
    const { id, created_at: _c, updated_at: _u, ...form } = ev;
    setEditando({ id, form: structuredClone(form) });
  }

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-light text-foreground">Agenda de eventos</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Datas, tipos de evento, fichas de visita e valores do contrato. Visível só para
            administradores.
          </p>
        </div>
        <Button onClick={() => novo()}>
          <Plus className="h-4 w-4" /> Novo evento
        </Button>
      </div>

      {error ? (
        <div className="mt-6 border border-destructive/40 p-4 text-sm text-destructive">
          Não foi possível carregar os eventos: {(error as Error).message}. Se a tabela ainda não
          existe, rode a migração <code>20260925120000_sonhomeu_eventos.sql</code> no Supabase.
        </div>
      ) : null}

      <div className="mt-6 grid gap-8 lg:grid-cols-[auto_1fr]">
        <div className="border border-border p-2 self-start">
          <Calendar
            mode="single"
            locale={ptBR}
            month={mes}
            onMonthChange={setMes}
            selected={diaSelecionado}
            onSelect={setDiaSelecionado}
            modifiers={{ fechado: diasFechados, orcamento: diasOrcamento }}
            modifiersClassNames={{
              fechado:
                "after:pointer-events-none after:absolute after:bottom-1 after:left-1/2 after:h-1.5 after:w-1.5 after:-translate-x-1/2 after:rounded-full after:bg-gold",
              orcamento:
                "before:pointer-events-none before:absolute before:bottom-1 before:left-[calc(50%+5px)] before:h-1.5 before:w-1.5 before:rounded-full before:border before:border-muted-foreground",
            }}
            className="[--cell-size:2.6rem]"
          />
          <div className="flex flex-wrap gap-4 px-3 pb-2 text-[0.65rem] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Fechado / realizado
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full border border-muted-foreground" /> Orçamento
            </span>
          </div>
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {diaSelecionado ? (
              <>
                <span className="text-sm text-foreground">
                  {diaSelecionado.toLocaleDateString("pt-BR", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
                <Button size="sm" variant="outline" onClick={() => setDiaSelecionado(undefined)}>
                  Ver todos
                </Button>
                <Button size="sm" onClick={() => novo(diaSelecionado)}>
                  <CalendarPlus className="h-4 w-4" /> Novo evento neste dia
                </Button>
              </>
            ) : (
              (["Próximos", "Passados", "Todos"] as Filtro[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFiltro(f)}
                  className={
                    "border px-4 py-2 text-[0.65rem] tracking-[0.2em] uppercase transition-colors " +
                    (filtro === f
                      ? "border-gold bg-gold text-white"
                      : "border-border text-muted-foreground hover:border-gold")
                  }
                >
                  {f}
                </button>
              ))
            )}
            <span className="self-center pl-2 text-xs text-muted-foreground">
              {lista.length} evento(s)
            </span>
          </div>

          {isLoading ? (
            <div className="mt-12 grid place-items-center">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : lista.length === 0 ? (
            <p className="mt-8 text-sm text-muted-foreground">Nenhum evento aqui.</p>
          ) : (
            <ul className="mt-5 divide-y divide-border border border-border">
              {lista.map((ev) => (
                <li key={ev.id}>
                  <button
                    onClick={() => abrir(ev)}
                    className="flex w-full flex-wrap items-center gap-x-5 gap-y-2 px-4 py-4 text-left transition-colors hover:bg-secondary"
                  >
                    <div className="w-16 shrink-0 text-center">
                      <p className="font-serif text-3xl leading-none font-light text-foreground">
                        {formatarData(ev.data_evento, { day: "2-digit" })}
                      </p>
                      <p className="mt-1 text-[0.6rem] tracking-[0.2em] text-muted-foreground uppercase">
                        {formatarData(ev.data_evento, { month: "short", year: "2-digit" })}
                      </p>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.6rem] tracking-[0.25em] text-gold-deep uppercase">
                        {ev.tipo}
                        {ev.convidados ? ` · ${ev.convidados} convidados` : ""}
                      </p>
                      <p className="mt-1 truncate text-sm text-foreground">
                        {ev.homenageados || ev.nome_contato || "Sem nome"}
                      </p>
                      {ev.telefone ? (
                        <p className="text-xs text-muted-foreground">{ev.telefone}</p>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-4">
                      {ev.itens.length ? (
                        <span className="text-sm text-foreground tabular-nums">
                          {formatarBRL(totalEvento(ev))}
                        </span>
                      ) : null}
                      <span
                        className={
                          "border px-2.5 py-1 text-[0.6rem] tracking-[0.15em] uppercase " +
                          COR_STATUS[ev.status]
                        }
                      >
                        {ev.status}
                      </span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <Sheet open={editando !== null} onOpenChange={(aberto) => !aberto && setEditando(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-2xl">
          {editando ? (
            <EditorEvento
              key={editando.id ?? "novo"}
              id={editando.id}
              inicial={editando.form}
              eventos={eventos}
              onFechar={() => setEditando(null)}
            />
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function EditorEvento({
  id,
  inicial,
  eventos,
  onFechar,
}: {
  id: string | null;
  inicial: EventoForm;
  eventos: Evento[];
  onFechar: () => void;
}) {
  const qc = useQueryClient();
  const [f, setF] = useState<EventoForm>(inicial);

  const set = <K extends keyof EventoForm>(campo: K, valor: EventoForm[K]) =>
    setF((atual) => ({ ...atual, [campo]: valor }));
  const texto = (v: string) => (v.trim() ? v : null);
  const numero = (v: string) => (v === "" ? null : Number(v));

  const salvar = useMutation({
    mutationFn: () => salvarEvento(id, f),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["eventos"] });
      toast.success(id ? "Evento atualizado." : "Evento cadastrado.");
      onFechar();
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const excluir = useMutation({
    mutationFn: () => excluirEvento(id!),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["eventos"] });
      toast.success("Evento excluído.");
      onFechar();
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const conflitos = eventos.filter(
    (e) => e.id !== id && e.data_evento === f.data_evento && e.status !== "Cancelado",
  );

  function setItem(itemId: string, campos: Partial<ItemEvento>) {
    set(
      "itens",
      f.itens.map((i) => (i.id === itemId ? { ...i, ...campos } : i)),
    );
  }
  function addItem(secao: SecaoItem, descricao = "") {
    return { id: crypto.randomUUID(), secao, descricao, fornecedor: null, valor: 0 };
  }

  const subPacote = subtotal(f.itens, "pacote");
  const subExtras = subtotal(f.itens, "extra");
  const total = subPacote + subExtras - (f.desconto || 0);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        salvar.mutate();
      }}
      className="pb-10"
    >
      <SheetHeader>
        <SheetTitle className="font-serif text-2xl font-light">
          {id ? "Editar evento" : "Novo evento"}
        </SheetTitle>
        <SheetDescription>Ficha de visita e contrato do cliente.</SheetDescription>
      </SheetHeader>

      <Secao titulo="Evento">
        <div className="grid gap-4 sm:grid-cols-3">
          <Campo label="Data do evento">
            <Input
              type="date"
              required
              value={f.data_evento}
              onChange={(e) => set("data_evento", e.target.value)}
            />
          </Campo>
          <Campo label="Tipo">
            <Select
              value={f.tipo}
              opcoes={TIPOS_EVENTO}
              onChange={(v) => set("tipo", v as EventoForm["tipo"])}
            />
          </Campo>
          <Campo label="Status">
            <Select
              value={f.status}
              opcoes={STATUS_EVENTO}
              onChange={(v) => set("status", v as EventoForm["status"])}
            />
          </Campo>
        </div>
        {conflitos.length ? (
          <p className="mt-3 flex items-start gap-2 text-xs text-destructive">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Já existe evento nesta data:{" "}
            {conflitos
              .map(
                (c) =>
                  `${c.tipo} — ${c.homenageados || c.nome_contato || "sem nome"} (${c.status})`,
              )
              .join("; ")}
          </p>
        ) : null}
        <div className="mt-4 grid gap-4 sm:grid-cols-4">
          <Campo label="Nº de convidados">
            <Input
              type="number"
              min={0}
              value={f.convidados ?? ""}
              onChange={(e) => set("convidados", numero(e.target.value))}
            />
          </Campo>
          <Campo label="Horário do convite">
            <Input
              type="time"
              value={f.horario_convite?.slice(0, 5) ?? ""}
              onChange={(e) => set("horario_convite", texto(e.target.value))}
            />
          </Campo>
          <Campo label="Início da cerimônia">
            <Input
              type="time"
              value={f.inicio_cerimonia?.slice(0, 5) ?? ""}
              onChange={(e) => set("inicio_cerimonia", texto(e.target.value))}
            />
          </Campo>
          <Campo label="Final">
            <Input
              type="time"
              value={f.horario_final?.slice(0, 5) ?? ""}
              onChange={(e) => set("horario_final", texto(e.target.value))}
            />
          </Campo>
        </div>
      </Secao>

      <Secao titulo="Cliente">
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo label="Nome do contato">
            <Input
              value={f.nome_contato ?? ""}
              onChange={(e) => set("nome_contato", texto(e.target.value))}
            />
          </Campo>
          <Campo label="Celular">
            <Input
              type="tel"
              value={f.telefone ?? ""}
              onChange={(e) => set("telefone", texto(e.target.value))}
              placeholder="41 99999-9999"
            />
          </Campo>
          <Campo label="Nome da debutante / noivos" className="sm:col-span-2">
            <Input
              value={f.homenageados ?? ""}
              onChange={(e) => set("homenageados", texto(e.target.value))}
            />
          </Campo>
          <Campo label="Dia da visita">
            <Input
              type="date"
              value={f.data_visita ?? ""}
              onChange={(e) => set("data_visita", texto(e.target.value))}
            />
          </Campo>
          <Campo label="Degustação">
            <Input
              type="date"
              value={f.data_degustacao ?? ""}
              onChange={(e) => set("data_degustacao", texto(e.target.value))}
            />
          </Campo>
        </div>
      </Secao>

      <Secao titulo="Espaços e pacotes">
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-4">
          {ESPACOS.map((esp) => (
            <label key={esp} className="flex items-center gap-2 text-sm text-foreground">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[var(--gold)]"
                checked={f.espacos.includes(esp)}
                onChange={(e) =>
                  set(
                    "espacos",
                    e.target.checked ? [...f.espacos, esp] : f.espacos.filter((x) => x !== esp),
                  )
                }
              />
              {esp}
            </label>
          ))}
        </div>
      </Secao>

      <Secao titulo="Cerimônia">
        <div className="grid gap-4 sm:grid-cols-3">
          <Campo label="Local da cerimônia">
            <Input
              list="locais-cerimonia"
              value={f.local_cerimonia ?? ""}
              onChange={(e) => set("local_cerimonia", texto(e.target.value))}
              placeholder="Capela, Gazebo ou outro"
            />
            <datalist id="locais-cerimonia">
              {LOCAIS_CERIMONIA.map((l) => (
                <option key={l} value={l} />
              ))}
            </datalist>
          </Campo>
          <Campo label="Som da cerimônia">
            <Select
              value={f.som_cerimonia ?? ""}
              opcoes={SONS_CERIMONIA}
              vazio
              onChange={(v) => set("som_cerimonia", texto(v))}
            />
          </Campo>
          <Campo label="Cadeiras do gazebo">
            <Select
              value={f.cadeiras_gazebo ?? ""}
              opcoes={CADEIRAS_GAZEBO}
              vazio
              onChange={(v) => set("cadeiras_gazebo", texto(v))}
            />
          </Campo>
          <Campo label="Mesa marcada">
            <SimNao value={f.mesa_marcada} onChange={(v) => set("mesa_marcada", v)} />
          </Campo>
          <Campo label="Buquê incluso">
            <SimNao value={f.buque_incluso} onChange={(v) => set("buque_incluso", v)} />
          </Campo>
          <Campo label="Tapete da cerimônia">
            <Input
              value={f.tapete_cerimonia ?? ""}
              onChange={(e) => set("tapete_cerimonia", texto(e.target.value))}
            />
          </Campo>
        </div>
      </Secao>

      {(["pacote", "extra"] as SecaoItem[]).map((secao) => {
        const itens = f.itens.filter((i) => i.secao === secao);
        return (
          <Secao key={secao} titulo={secao === "pacote" ? "Pacote" : "Extras / adicionais"}>
            {itens.length ? (
              <div className="space-y-2">
                <div className="hidden grid-cols-[1fr_1fr_8rem_2.25rem] gap-2 text-[0.6rem] tracking-[0.2em] text-muted-foreground uppercase sm:grid">
                  <span>Item</span>
                  <span>Fornecedor</span>
                  <span>Valor (R$)</span>
                </div>
                {itens.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-[1fr_8rem_2.25rem] gap-2 sm:grid-cols-[1fr_1fr_8rem_2.25rem]"
                  >
                    <Input
                      value={item.descricao}
                      onChange={(e) => setItem(item.id, { descricao: e.target.value })}
                      placeholder="Item"
                      aria-label="Item"
                    />
                    <Input
                      value={item.fornecedor ?? ""}
                      onChange={(e) => setItem(item.id, { fornecedor: e.target.value })}
                      placeholder="Fornecedor"
                      aria-label="Fornecedor"
                      className="col-span-3 row-start-2 sm:col-span-1 sm:row-start-auto"
                    />
                    <Input
                      type="number"
                      step="0.01"
                      min={0}
                      value={item.valor || ""}
                      onChange={(e) => setItem(item.id, { valor: Number(e.target.value) || 0 })}
                      placeholder="0,00"
                      aria-label="Valor"
                      className="text-right tabular-nums"
                    />
                    <Button
                      type="button"
                      size="icon"
                      variant="outline"
                      aria-label="Remover item"
                      onClick={() =>
                        set(
                          "itens",
                          f.itens.filter((i) => i.id !== item.id),
                        )
                      }
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : null}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => set("itens", [...f.itens, addItem(secao)])}
              >
                <Plus className="h-4 w-4" /> Adicionar item
              </Button>
              {secao === "pacote" && itens.length === 0 ? (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    set("itens", [
                      ...f.itens,
                      ...ITENS_PADRAO_PACOTE.map((d) => addItem("pacote", d)),
                    ])
                  }
                >
                  Usar itens padrão do pacote
                </Button>
              ) : null}
              <span className="ml-auto text-sm text-muted-foreground tabular-nums">
                Subtotal: {formatarBRL(secao === "pacote" ? subPacote : subExtras)}
              </span>
            </div>
          </Secao>
        );
      })}

      <Secao titulo="Valores e pagamento">
        <div className="grid gap-4 sm:grid-cols-3">
          <Campo label="Desconto (R$)">
            <Input
              type="number"
              step="0.01"
              min={0}
              value={f.desconto || ""}
              onChange={(e) => set("desconto", Number(e.target.value) || 0)}
            />
          </Campo>
          <Campo label="Valor por pessoa extra">
            <Input
              type="number"
              step="0.01"
              min={0}
              value={f.valor_pessoa_extra ?? ""}
              onChange={(e) => set("valor_pessoa_extra", numero(e.target.value))}
              placeholder="149,00"
            />
          </Campo>
          <Campo label="Bar por pessoa extra">
            <Input
              type="number"
              step="0.01"
              min={0}
              value={f.valor_bar_pessoa_extra ?? ""}
              onChange={(e) => set("valor_bar_pessoa_extra", numero(e.target.value))}
              placeholder="25,00"
            />
          </Campo>
          <Campo label="Forma de pagamento" className="sm:col-span-3">
            <Input
              value={f.forma_pagamento ?? ""}
              onChange={(e) => set("forma_pagamento", texto(e.target.value))}
              placeholder="Ex.: 8x de R$ 3.746,25 (entrada + 7)"
            />
          </Campo>
        </div>
        <dl className="mt-5 space-y-1 border-t border-border pt-4 text-sm tabular-nums">
          <Linha rotulo="Pacote" valor={subPacote} />
          <Linha rotulo="Extras" valor={subExtras} />
          {f.desconto ? <Linha rotulo="Desconto" valor={-f.desconto} /> : null}
          <div className="flex justify-between pt-2 text-base text-foreground">
            <dt className="font-serif text-xl font-light">Valor total do contrato</dt>
            <dd className="font-medium">{formatarBRL(total)}</dd>
          </div>
        </dl>
      </Secao>

      <Secao titulo="Observações">
        <Textarea
          rows={5}
          value={f.observacoes ?? ""}
          onChange={(e) => set("observacoes", texto(e.target.value))}
          placeholder="Anotações da visita, bem-casados, pista, contatos de fornecedores..."
        />
      </Secao>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button type="submit" disabled={salvar.isPending} className="flex-1">
          {salvar.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {id ? "Salvar alterações" : "Cadastrar evento"}
        </Button>
        {id ? (
          <Button
            type="button"
            variant="outline"
            disabled={excluir.isPending}
            onClick={() => {
              if (confirm("Excluir este evento e todos os itens dele?")) excluir.mutate();
            }}
          >
            <Trash2 className="h-4 w-4" /> Excluir
          </Button>
        ) : null}
      </div>
    </form>
  );
}

function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="mt-8 border-t border-border pt-6">
      <h3 className="mb-4 text-[0.65rem] tracking-[0.3em] text-gold-deep uppercase">{titulo}</h3>
      {children}
    </section>
  );
}

function Campo({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={"space-y-2 " + (className ?? "")}>
      <Label className="text-xs text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

function Select({
  value,
  opcoes,
  vazio,
  onChange,
}: {
  value: string;
  opcoes: readonly string[];
  vazio?: boolean;
  onChange: (v: string) => void;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-10 w-full border border-input bg-background px-3 text-sm"
    >
      {vazio ? <option value="">—</option> : null}
      {opcoes.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

function SimNao({
  value,
  onChange,
}: {
  value: boolean | null;
  onChange: (v: boolean | null) => void;
}) {
  return (
    <select
      value={value === null ? "" : value ? "sim" : "nao"}
      onChange={(e) => onChange(e.target.value === "" ? null : e.target.value === "sim")}
      className="h-10 w-full border border-input bg-background px-3 text-sm"
    >
      <option value="">—</option>
      <option value="sim">Sim</option>
      <option value="nao">Não</option>
    </select>
  );
}

function Linha({ rotulo, valor }: { rotulo: string; valor: number }) {
  return (
    <div className="flex justify-between text-muted-foreground">
      <dt>{rotulo}</dt>
      <dd>{formatarBRL(valor)}</dd>
    </div>
  );
}
