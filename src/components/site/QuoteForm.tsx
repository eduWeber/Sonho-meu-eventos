import { useState, type FormEvent } from "react";
import { z } from "zod";
import { site, whatsappLink } from "@/config/site";

function formatarDataBR(valor: string) {
  const [ano, mes, dia] = valor.split("-");
  return ano && mes && dia ? `${dia}/${mes}/${ano}` : valor;
}

const schema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome").max(80, "Nome muito longo"),
  telefone: z.string().trim().min(8, "Informe um WhatsApp válido").max(20),
  email: z.string().trim().email("E-mail inválido").max(120).or(z.literal("")),
  tipo: z.enum(["Casamento", "Festa de 15 anos", "Bodas"]),
  data: z.string().trim().max(30),
  convidados: z.string().trim().max(10),
  mensagem: z.string().trim().max(600),
});

const field =
  "h-12 w-full rounded-none border border-input bg-background px-4 text-sm font-light text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-gold";

const labelCls =
  "mb-2 block text-[0.65rem] font-medium uppercase tracking-[0.22em] text-muted-foreground";

export function QuoteForm({ onSent, pacote }: { onSent?: () => void; pacote?: string | undefined }) {
  const [erro, setErro] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      nome: fd.get("nome"),
      telefone: fd.get("telefone"),
      email: fd.get("email") || "",
      tipo: fd.get("tipo"),
      data: fd.get("data") || "",
      convidados: fd.get("convidados") || "",
      mensagem: fd.get("mensagem") || "",
    });

    if (!parsed.success) {
      setErro(parsed.error.issues[0]?.message ?? "Verifique os dados informados.");
      return;
    }
    setErro(null);
    const d = parsed.data;
    const texto = [
      "Olá! Gostaria de solicitar um orçamento para meu evento.",
      "",
      `Nome: ${d.nome}`,
      `WhatsApp: ${d.telefone}`,
      d.email ? `E-mail: ${d.email}` : null,
      `Tipo de evento: ${d.tipo}`,
      d.data ? `Data: ${formatarDataBR(d.data)}` : null,
      d.convidados ? `Número de convidados: ${d.convidados}` : null,
      d.mensagem ? `Mensagem: ${d.mensagem}` : null,
      "",
      pacote ? `Pacote de interesse: ${pacote}` : null,
      `Gostaria de receber mais informações sobre os pacotes da ${site.nome}.`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(whatsappLink(texto), "_blank", "noopener,noreferrer");
    onSent?.();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-2 space-y-5" noValidate>
      <div>
        <label className={labelCls} htmlFor="nome">
          Nome
        </label>
        <input id="nome" name="nome" className={field} placeholder="Seu nome completo" required />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="telefone">
            WhatsApp
          </label>
          <input
            id="telefone"
            name="telefone"
            className={field}
            placeholder="(41) 90000-0000"
            required
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="email">
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={field}
            placeholder="seu@email.com"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="tipo">
            Tipo de evento
          </label>
          <select id="tipo" name="tipo" className={field} defaultValue="Casamento">
            <option>Casamento</option>
            <option>Festa de 15 anos</option>
            <option>Bodas</option>
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="data">
            Data desejada
          </label>
          <input id="data" name="data" type="date" className={field} />
        </div>
      </div>

      <div>
        <label className={labelCls} htmlFor="convidados">
          Número aproximado de convidados
        </label>
        <input
          id="convidados"
          name="convidados"
          inputMode="numeric"
          className={field}
          placeholder="Ex: 150"
        />
      </div>

      <div>
        <label className={labelCls} htmlFor="mensagem">
          Mensagem
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={4}
          className={`${field} h-auto py-3`}
          placeholder="Conte como você imagina esse dia"
        />
      </div>

      {erro ? <p className="text-sm text-destructive">{erro}</p> : null}

      <button type="submit" className="btn-base btn-gold w-full">
        Solicitar meu orçamento
      </button>
      <p className="text-center text-xs font-light text-muted-foreground">
        Você será direcionado ao WhatsApp com as informações preenchidas.
      </p>
    </form>
  );
}
