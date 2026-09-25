import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Session } from "@supabase/supabase-js";
import { toast } from "sonner";
import { Loader2, LogOut, Trash2, Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { FOTOS_BUCKET } from "@/lib/storage";

import { CATEGORIAS, fotosQuery, type FotoRow } from "@/lib/fotos";
import { SLOTS, imagensSiteQuery, type ImagemSiteRow } from "@/lib/imagens-site";
import { img as imgPadrao } from "@/config/images";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PainelEventos } from "@/components/admin/PainelEventos";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Administração | Sonho Meu Eventos" },
      {
        name: "description",
        content:
          "Área restrita para gerenciar a agenda de eventos e as fotos do site Sonho Meu Eventos.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Administração — Sonho Meu Eventos" },
      {
        property: "og:description",
        content: "Área restrita de administração.",
      },
    ],
  }),
  component: AdminPage,
});

const PASTA_CATEGORIA: Record<string, string> = {
  Casamentos: "casamentos",
  "15 Anos": "15anos",
  Bodas: "bodas",
};

type CamposFoto = Partial<Pick<FotoRow, "categoria" | "ordem" | "alt">>;

function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setCarregando(false);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) {
      setIsAdmin(false);
      return;
    }
    let ativo = true;
    (async () => {
      const { data } = await supabase
        .from("sonhomeu_user_roles")
        .select("role")
        .eq("user_id", session.user.id)
        .eq("role", "admin")
        .maybeSingle();
      if (!ativo) return;
      setIsAdmin(Boolean(data));
    })();
    return () => {
      ativo = false;
    };
  }, [session]);

  if (carregando) {
    return (
      <div className="grid min-h-screen place-items-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!session) return <LoginCard />;
  if (!isAdmin) return <SemPermissao />;
  return <Painel email={session.user.email ?? ""} />;
}

function LoginCard() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [modo, setModo] = useState<"entrar" | "criar">("entrar");
  const [enviando, setEnviando] = useState(false);
  const [google, setGoogle] = useState(false);

  async function entrarComGoogle() {
    setGoogle(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/admin` },
    });
    if (error) {
      setGoogle(false);
      toast.error("Não foi possível entrar com o Google. Tente novamente.");
    }
    // Sem erro, o navegador é redirecionado para o Google.
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setEnviando(true);
    const fn =
      modo === "entrar"
        ? supabase.auth.signInWithPassword({ email, password: senha })
        : supabase.auth.signUp({ email, password: senha });
    const { error } = await fn;
    setEnviando(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(modo === "entrar" ? "Bem-vindo de volta!" : "Conta criada com sucesso.");
  }

  return (
    <div className="grid min-h-screen place-items-center bg-background px-6 pt-32 pb-20">
      <div className="w-full max-w-md border border-border p-8">
        <p className="text-[0.6rem] tracking-[0.3em] text-gold uppercase">Área restrita</p>
        <h1 className="mt-3 font-serif text-3xl font-light text-foreground">Administração</h1>
        <form onSubmit={onSubmit} className="mt-8 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="senha">Senha</Label>
            <Input
              id="senha"
              type="password"
              required
              minLength={6}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              autoComplete={modo === "entrar" ? "current-password" : "new-password"}
            />
          </div>
          <Button type="submit" disabled={enviando} className="w-full">
            {enviando ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {modo === "entrar" ? "Entrar" : "Criar conta"}
          </Button>
        </form>

        <div className="my-6 flex items-center gap-4">
          <span className="h-px flex-1 bg-border" />
          <span className="text-[0.6rem] tracking-[0.25em] text-muted-foreground uppercase">
            ou
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={google}
          onClick={entrarComGoogle}
        >
          {google ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3.01h3.88c2.27-2.09 3.58-5.17 3.58-8.82z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.96-1.08 7.94-2.91l-3.88-3.01c-1.08.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.11A12 12 0 0 0 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.29 14.28a7.2 7.2 0 0 1 0-4.56V6.61H1.28a12 12 0 0 0 0 10.78l4.01-3.11z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.18 15.23 0 12 0A12 12 0 0 0 1.28 6.61l4.01 3.11C6.23 6.86 8.88 4.75 12 4.75z"
              />
            </svg>
          )}
          Entrar com o Google
        </Button>

        <button
          type="button"
          onClick={() => setModo(modo === "entrar" ? "criar" : "entrar")}
          className="mt-6 text-xs tracking-[0.15em] text-muted-foreground uppercase transition-colors hover:text-gold-deep"
        >
          {modo === "entrar" ? "Criar a primeira conta" : "Já tenho conta — entrar"}
        </button>
      </div>
    </div>
  );
}

function SemPermissao() {
  return (
    <div className="grid min-h-screen place-items-center bg-background px-6 text-center">
      <div className="max-w-md">
        <h1 className="font-serif text-3xl font-light text-foreground">Acesso não autorizado</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Esta conta não tem permissão de administrador.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => supabase.auth.signOut()}>
          Sair
        </Button>
      </div>
    </div>
  );
}

const ABAS = [
  { id: "eventos", titulo: "Agenda de eventos" },
  { id: "fotos", titulo: "Fotos do site" },
] as const;

function Painel({ email }: { email: string }) {
  const [aba, setAba] = useState<(typeof ABAS)[number]["id"]>("eventos");

  return (
    <div className="min-h-screen bg-background px-6 pt-32 pb-24 lg:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-8">
          <div>
            <p className="text-[0.6rem] tracking-[0.3em] text-gold uppercase">Painel</p>
            <h1 className="mt-2 font-serif text-4xl font-light text-foreground">Administração</h1>
            <p className="mt-2 text-sm text-muted-foreground">{email}</p>
          </div>
          <Button variant="outline" onClick={() => supabase.auth.signOut()}>
            <LogOut className="h-4 w-4" /> Sair
          </Button>
        </div>

        <div className="mt-6 flex gap-6 border-b border-border" role="tablist">
          {ABAS.map((a) => (
            <button
              key={a.id}
              role="tab"
              aria-selected={aba === a.id}
              onClick={() => setAba(a.id)}
              className={
                "-mb-px border-b-2 pb-3 text-[0.7rem] tracking-[0.2em] uppercase transition-colors " +
                (aba === a.id
                  ? "border-gold text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground")
              }
            >
              {a.titulo}
            </button>
          ))}
        </div>

        {aba === "eventos" ? <PainelEventos /> : <PainelFotos />}
      </div>
    </div>
  );
}

function PainelFotos() {
  const qc = useQueryClient();
  const { data: fotos = [], isLoading } = useQuery(fotosQuery);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [categoriaUpload, setCategoriaUpload] = useState<string>("Casamentos");
  const [enviando, setEnviando] = useState(false);
  const [filtro, setFiltro] = useState<string>("Todas");

  const invalidar = () => qc.invalidateQueries({ queryKey: ["fotos"] });

  const atualizar = useMutation({
    mutationFn: async ({ id, campos }: { id: string; campos: CamposFoto }) => {
      const { error } = await supabase.from("sonhomeu_fotos").update(campos).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      invalidar();
      toast.success("Foto atualizada.");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const remover = useMutation({
    mutationFn: async (foto: FotoRow) => {
      const { error } = await supabase.from("sonhomeu_fotos").delete().eq("id", foto.id);
      if (error) throw error;
      await supabase.storage.from(FOTOS_BUCKET).remove([foto.storage_path]);
    },
    onSuccess: () => {
      invalidar();
      toast.success("Foto removida.");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  async function enviarArquivos(files: FileList) {
    setEnviando(true);
    const maiorOrdem = fotos
      .filter((f) => f.categoria === categoriaUpload)
      .reduce((max, f) => Math.max(max, f.ordem), 0);

    let i = 0;
    for (const file of Array.from(files)) {
      i += 1;
      const ext = file.name.split(".").pop() ?? "jpg";
      const path = `${PASTA_CATEGORIA[categoriaUpload] ?? "outras"}/${crypto.randomUUID()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from(FOTOS_BUCKET)
        .upload(path, file, { contentType: file.type, upsert: false });
      if (upErr) {
        toast.error(`${file.name}: ${upErr.message}`);
        continue;
      }
      const { error: insErr } = await supabase.from("sonhomeu_fotos").insert({
        categoria: categoriaUpload,
        ordem: maiorOrdem + i,
        storage_path: path,
      });
      if (insErr) {
        toast.error(`${file.name}: ${insErr.message}`);
        await supabase.storage.from(FOTOS_BUCKET).remove([path]);
      }
    }
    setEnviando(false);
    invalidar();
    toast.success("Envio concluído.");
  }

  const lista = filtro === "Todas" ? fotos : fotos.filter((f) => f.categoria === filtro);

  return (
    <>
      <SecaoImagensSite />

      <div className="mt-10 border border-border p-6">
        <h2 className="font-serif text-2xl font-light text-foreground">Adicionar fotos</h2>
        <div className="mt-5 flex flex-wrap items-end gap-4">
          <div className="space-y-2">
            <Label htmlFor="cat">Categoria</Label>
            <select
              id="cat"
              value={categoriaUpload}
              onChange={(e) => setCategoriaUpload(e.target.value)}
              className="h-10 border border-input bg-background px-3 text-sm"
            >
              {CATEGORIAS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.length) void enviarArquivos(e.target.files);
              e.target.value = "";
            }}
          />
          <Button onClick={() => inputRef.current?.click()} disabled={enviando}>
            {enviando ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
            Selecionar imagens
          </Button>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Você pode selecionar várias imagens de uma vez. Elas aparecem no site logo após o envio.
        </p>
      </div>

      <div className="mt-12 flex flex-wrap gap-2">
        {["Todas", ...CATEGORIAS].map((c) => (
          <button
            key={c}
            onClick={() => setFiltro(c)}
            className={
              "border px-4 py-2 text-[0.65rem] tracking-[0.2em] uppercase transition-colors " +
              (filtro === c
                ? "border-gold bg-gold text-white"
                : "border-border text-muted-foreground hover:border-gold")
            }
          >
            {c}
          </button>
        ))}
        <span className="self-center pl-2 text-xs text-muted-foreground">
          {lista.length} foto(s)
        </span>
      </div>

      {isLoading ? (
        <div className="mt-16 grid place-items-center">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((foto) => (
            <ItemFoto
              key={foto.id}
              foto={foto}
              onSalvar={(campos) => atualizar.mutate({ id: foto.id, campos })}
              onRemover={() => {
                if (confirm("Remover esta foto do site?")) remover.mutate(foto);
              }}
            />
          ))}
        </div>
      )}
    </>
  );
}

function ItemFoto({
  foto,
  onSalvar,
  onRemover,
}: {
  foto: FotoRow;
  onSalvar: (campos: CamposFoto) => void;
  onRemover: () => void;
}) {
  const [categoria, setCategoria] = useState(foto.categoria);
  const [ordem, setOrdem] = useState(String(foto.ordem));
  const [alt, setAlt] = useState(foto.alt ?? "");

  const alterado =
    categoria !== foto.categoria || Number(ordem) !== foto.ordem || alt !== (foto.alt ?? "");

  return (
    <div className="border border-border">
      <img src={foto.url} alt={foto.alt ?? ""} className="aspect-[4/3] w-full object-cover" />
      <div className="space-y-3 p-4">
        <div className="flex gap-3">
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value as FotoRow["categoria"])}
            className="h-9 flex-1 border border-input bg-background px-2 text-xs"
          >
            {CATEGORIAS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <Input
            type="number"
            value={ordem}
            onChange={(e) => setOrdem(e.target.value)}
            className="h-9 w-20"
            aria-label="Ordem"
          />
        </div>
        <Input
          value={alt}
          onChange={(e) => setAlt(e.target.value)}
          placeholder="Descrição da foto (acessibilidade)"
          className="h-9 text-xs"
        />
        <div className="flex gap-2">
          <Button
            size="sm"
            disabled={!alterado}
            onClick={() => onSalvar({ categoria, ordem: Number(ordem) || 0, alt: alt || null })}
            className="flex-1"
          >
            Salvar
          </Button>
          <Button size="sm" variant="outline" onClick={onRemover} aria-label="Remover foto">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function SecaoImagensSite() {
  const qc = useQueryClient();
  const { data: rows = [] } = useQuery(imagensSiteQuery);
  const mapa = new Map(rows.map((r) => [r.slug, r]));

  const invalidar = () => qc.invalidateQueries({ queryKey: ["imagens-site"] });

  async function trocar(slug: string, file: File) {
    const ext = file.name.split(".").pop() ?? "jpg";
    const path = `site/${slug}-${crypto.randomUUID()}.${ext}`;
    const { error: upErr } = await supabase.storage
      .from(FOTOS_BUCKET)
      .upload(path, file, { contentType: file.type, upsert: false });
    if (upErr) {
      toast.error(upErr.message);
      return;
    }
    const anterior = mapa.get(slug);
    const { error } = await supabase
      .from("sonhomeu_imagens_site")
      .upsert({ slug, storage_path: path }, { onConflict: "slug" });
    if (error) {
      toast.error(error.message);
      await supabase.storage.from(FOTOS_BUCKET).remove([path]);
      return;
    }
    if (anterior?.storage_path) {
      await supabase.storage.from(FOTOS_BUCKET).remove([anterior.storage_path]);
    }
    invalidar();
    toast.success("Imagem do site atualizada.");
  }

  async function restaurar(slug: string) {
    const anterior = mapa.get(slug);
    const { error } = await supabase.from("sonhomeu_imagens_site").delete().eq("slug", slug);
    if (error) {
      toast.error(error.message);
      return;
    }
    if (anterior?.storage_path) {
      await supabase.storage.from(FOTOS_BUCKET).remove([anterior.storage_path]);
    }
    invalidar();
    toast.success("Imagem original restaurada.");
  }

  return (
    <div className="mt-10 border border-border p-6">
      <h2 className="font-serif text-2xl font-light text-foreground">Imagens do site</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Troque a capa da página inicial e as fotos fixas de cada seção. A alteração aparece no site
        imediatamente.
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SLOTS.map((slot) => (
          <SlotImagem
            key={slot.slug}
            titulo={slot.titulo}
            onde={slot.onde}
            url={mapa.get(slot.slug)?.url ?? imgPadrao[slot.slug]}
            personalizada={mapa.has(slot.slug)}
            onTrocar={(file) => trocar(slot.slug, file)}
            onRestaurar={() => restaurar(slot.slug)}
          />
        ))}
      </div>
    </div>
  );
}

function SlotImagem({
  titulo,
  onde,
  url,
  personalizada,
  onTrocar,
  onRestaurar,
}: {
  titulo: string;
  onde: string;
  url: string;
  personalizada: boolean;
  onTrocar: (file: File) => Promise<void>;
  onRestaurar: () => Promise<void>;
}) {
  const ref = useRef<HTMLInputElement | null>(null);
  const [ocupado, setOcupado] = useState(false);

  return (
    <div className="border border-border">
      <img src={url} alt={titulo} className="aspect-[4/3] w-full object-cover" />
      <div className="space-y-3 p-4">
        <div>
          <p className="text-sm font-medium text-foreground">{titulo}</p>
          <p className="mt-1 text-xs text-muted-foreground">{onde}</p>
        </div>
        <input
          ref={ref}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (!file) return;
            setOcupado(true);
            await onTrocar(file);
            setOcupado(false);
          }}
        />
        <div className="flex gap-2">
          <Button
            size="sm"
            className="flex-1"
            disabled={ocupado}
            onClick={() => ref.current?.click()}
          >
            {ocupado ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
            Trocar
          </Button>
          {personalizada && (
            <Button
              size="sm"
              variant="outline"
              disabled={ocupado}
              onClick={async () => {
                setOcupado(true);
                await onRestaurar();
                setOcupado(false);
              }}
            >
              Restaurar
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
