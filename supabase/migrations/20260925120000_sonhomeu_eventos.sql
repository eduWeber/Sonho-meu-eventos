-- Sonho Meu Eventos — agenda de eventos (fichas de visita e contrato).
--
-- Dados de clientes (nomes, telefones, valores): leitura e escrita SOMENTE
-- para admins deste site. Nada aqui é público (anon não tem acesso).
-- Idempotente; depende de sonhomeu_is_admin() e sonhomeu_set_updated_at()
-- criados em 20260923120000_sonhomeu_schema.sql.

-- ---------------------------------------------------------------------------
-- Eventos
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.sonhomeu_eventos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  data_evento date NOT NULL,
  tipo text NOT NULL CHECK (tipo IN ('Casamento', '15 Anos', 'Bodas', 'Outro')),
  status text NOT NULL DEFAULT 'Orçamento'
    CHECK (status IN ('Orçamento', 'Fechado', 'Realizado', 'Cancelado')),

  -- Cliente
  nome_contato text,
  telefone text,
  homenageados text,            -- nome dos noivos / debutante / casal das bodas
  convidados integer CHECK (convidados IS NULL OR convidados >= 0),

  -- Visita / degustação
  data_visita date,
  data_degustacao date,

  -- Horários
  horario_convite time,
  inicio_cerimonia time,
  horario_final time,

  -- Cerimônia
  local_cerimonia text,         -- Capela, Gazebo ou outro local (ex.: Catedral de SJP)
  som_cerimonia text CHECK (som_cerimonia IS NULL OR som_cerimonia IN ('DJ', 'Músicos')),
  cadeiras_gazebo text CHECK (cadeiras_gazebo IS NULL OR cadeiras_gazebo IN ('Plástico', 'Ferro', 'Madeira')),
  mesa_marcada boolean,
  buque_incluso boolean,
  tapete_cerimonia text,

  -- Espaços / pacotes marcados na ficha de visita
  espacos text[] NOT NULL DEFAULT '{}',

  -- Valores
  desconto numeric(12, 2) NOT NULL DEFAULT 0 CHECK (desconto >= 0),
  valor_pessoa_extra numeric(12, 2),
  valor_bar_pessoa_extra numeric(12, 2),
  forma_pagamento text,         -- ex.: "8x de R$ 3.746,25 (1 + 7)"

  observacoes text,

  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS sonhomeu_eventos_data_idx ON public.sonhomeu_eventos (data_evento);

DROP TRIGGER IF EXISTS sonhomeu_eventos_updated_at ON public.sonhomeu_eventos;
CREATE TRIGGER sonhomeu_eventos_updated_at
  BEFORE UPDATE ON public.sonhomeu_eventos
  FOR EACH ROW EXECUTE FUNCTION public.sonhomeu_set_updated_at();

ALTER TABLE public.sonhomeu_eventos ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.sonhomeu_eventos FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.sonhomeu_eventos TO authenticated;
GRANT ALL ON public.sonhomeu_eventos TO service_role;

DROP POLICY IF EXISTS "sonhomeu: admins gerenciam eventos" ON public.sonhomeu_eventos;
CREATE POLICY "sonhomeu: admins gerenciam eventos"
  ON public.sonhomeu_eventos FOR ALL TO authenticated
  USING (public.sonhomeu_is_admin()) WITH CHECK (public.sonhomeu_is_admin());

-- ---------------------------------------------------------------------------
-- Itens do pacote e extras/adicionais de cada evento
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.sonhomeu_evento_itens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  evento_id uuid NOT NULL REFERENCES public.sonhomeu_eventos (id) ON DELETE CASCADE,
  secao text NOT NULL CHECK (secao IN ('pacote', 'extra')),
  descricao text NOT NULL,
  fornecedor text,
  valor numeric(12, 2) NOT NULL DEFAULT 0,
  ordem integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS sonhomeu_evento_itens_evento_idx
  ON public.sonhomeu_evento_itens (evento_id, secao, ordem);

ALTER TABLE public.sonhomeu_evento_itens ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.sonhomeu_evento_itens FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.sonhomeu_evento_itens TO authenticated;
GRANT ALL ON public.sonhomeu_evento_itens TO service_role;

DROP POLICY IF EXISTS "sonhomeu: admins gerenciam itens de eventos" ON public.sonhomeu_evento_itens;
CREATE POLICY "sonhomeu: admins gerenciam itens de eventos"
  ON public.sonhomeu_evento_itens FOR ALL TO authenticated
  USING (public.sonhomeu_is_admin()) WITH CHECK (public.sonhomeu_is_admin());
