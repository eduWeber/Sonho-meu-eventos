-- Sonho Meu Eventos — schema no Supabase compartilhado (wqkeuvzhaunbrdmdtqgu).
--
-- Este projeto Supabase também é usado pelo N@WEB Multimarcas. Tudo aqui é
-- prefixado com "sonhomeu_" (bucket "sonhomeu-fotos") para não colidir com
-- objetos do outro app (user_roles, has_role, app_role, update_updated_at_column...).
-- O script é idempotente e só cria/altera objetos com o prefixo sonhomeu.
--
-- URLs de imagem NÃO são salvas no banco: o app calcula a URL a partir de
-- storage_path + bucket na hora da leitura.

-- ---------------------------------------------------------------------------
-- Papéis (admin) deste site
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.sonhomeu_user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('admin')),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

ALTER TABLE public.sonhomeu_user_roles ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.sonhomeu_user_roles FROM anon, authenticated;
GRANT SELECT ON public.sonhomeu_user_roles TO authenticated;
GRANT ALL ON public.sonhomeu_user_roles TO service_role;

DROP POLICY IF EXISTS "sonhomeu: usuario le os proprios papeis" ON public.sonhomeu_user_roles;
CREATE POLICY "sonhomeu: usuario le os proprios papeis"
  ON public.sonhomeu_user_roles FOR SELECT TO authenticated
  USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.sonhomeu_is_admin()
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.sonhomeu_user_roles
    WHERE user_id = auth.uid() AND role = 'admin'
  )
$$;
REVOKE EXECUTE ON FUNCTION public.sonhomeu_is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.sonhomeu_is_admin() TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.sonhomeu_set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;
REVOKE EXECUTE ON FUNCTION public.sonhomeu_set_updated_at() FROM PUBLIC, anon, authenticated;

-- ---------------------------------------------------------------------------
-- Fotos da galeria
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.sonhomeu_fotos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  storage_path text NOT NULL,
  categoria text NOT NULL CHECK (categoria IN ('Casamentos', '15 Anos', 'Bodas')),
  alt text,
  destaque boolean NOT NULL DEFAULT false,
  ordem integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS sonhomeu_fotos_categoria_ordem_idx
  ON public.sonhomeu_fotos (categoria, ordem);

ALTER TABLE public.sonhomeu_fotos ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.sonhomeu_fotos FROM anon, authenticated;
GRANT SELECT ON public.sonhomeu_fotos TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.sonhomeu_fotos TO authenticated;
GRANT ALL ON public.sonhomeu_fotos TO service_role;

DROP POLICY IF EXISTS "sonhomeu: fotos sao publicas" ON public.sonhomeu_fotos;
DROP POLICY IF EXISTS "sonhomeu: admins inserem fotos" ON public.sonhomeu_fotos;
DROP POLICY IF EXISTS "sonhomeu: admins atualizam fotos" ON public.sonhomeu_fotos;
DROP POLICY IF EXISTS "sonhomeu: admins apagam fotos" ON public.sonhomeu_fotos;
CREATE POLICY "sonhomeu: fotos sao publicas"
  ON public.sonhomeu_fotos FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "sonhomeu: admins inserem fotos"
  ON public.sonhomeu_fotos FOR INSERT TO authenticated
  WITH CHECK (public.sonhomeu_is_admin());
CREATE POLICY "sonhomeu: admins atualizam fotos"
  ON public.sonhomeu_fotos FOR UPDATE TO authenticated
  USING (public.sonhomeu_is_admin()) WITH CHECK (public.sonhomeu_is_admin());
CREATE POLICY "sonhomeu: admins apagam fotos"
  ON public.sonhomeu_fotos FOR DELETE TO authenticated
  USING (public.sonhomeu_is_admin());

-- ---------------------------------------------------------------------------
-- Imagens fixas do site (override por slot)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.sonhomeu_imagens_site (
  slug text PRIMARY KEY,
  storage_path text NOT NULL,
  alt text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS sonhomeu_imagens_site_updated_at ON public.sonhomeu_imagens_site;
CREATE TRIGGER sonhomeu_imagens_site_updated_at
  BEFORE UPDATE ON public.sonhomeu_imagens_site
  FOR EACH ROW EXECUTE FUNCTION public.sonhomeu_set_updated_at();

ALTER TABLE public.sonhomeu_imagens_site ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.sonhomeu_imagens_site FROM anon, authenticated;
GRANT SELECT ON public.sonhomeu_imagens_site TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.sonhomeu_imagens_site TO authenticated;
GRANT ALL ON public.sonhomeu_imagens_site TO service_role;

DROP POLICY IF EXISTS "sonhomeu: imagens do site sao publicas" ON public.sonhomeu_imagens_site;
DROP POLICY IF EXISTS "sonhomeu: admins inserem imagens do site" ON public.sonhomeu_imagens_site;
DROP POLICY IF EXISTS "sonhomeu: admins atualizam imagens do site" ON public.sonhomeu_imagens_site;
DROP POLICY IF EXISTS "sonhomeu: admins apagam imagens do site" ON public.sonhomeu_imagens_site;
CREATE POLICY "sonhomeu: imagens do site sao publicas"
  ON public.sonhomeu_imagens_site FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "sonhomeu: admins inserem imagens do site"
  ON public.sonhomeu_imagens_site FOR INSERT TO authenticated
  WITH CHECK (public.sonhomeu_is_admin());
CREATE POLICY "sonhomeu: admins atualizam imagens do site"
  ON public.sonhomeu_imagens_site FOR UPDATE TO authenticated
  USING (public.sonhomeu_is_admin()) WITH CHECK (public.sonhomeu_is_admin());
CREATE POLICY "sonhomeu: admins apagam imagens do site"
  ON public.sonhomeu_imagens_site FOR DELETE TO authenticated
  USING (public.sonhomeu_is_admin());

-- ---------------------------------------------------------------------------
-- Storage: bucket público só para leitura por URL (fotos de um site público).
-- Listagem/escrita/remoção continuam restritas a admins via RLS.
-- ---------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('sonhomeu-fotos', 'sonhomeu-fotos', true, 20971520,
        ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'])
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "sonhomeu: admins leem arquivos" ON storage.objects;
DROP POLICY IF EXISTS "sonhomeu: admins enviam arquivos" ON storage.objects;
DROP POLICY IF EXISTS "sonhomeu: admins atualizam arquivos" ON storage.objects;
DROP POLICY IF EXISTS "sonhomeu: admins apagam arquivos" ON storage.objects;
CREATE POLICY "sonhomeu: admins leem arquivos"
  ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'sonhomeu-fotos' AND public.sonhomeu_is_admin());
CREATE POLICY "sonhomeu: admins enviam arquivos"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'sonhomeu-fotos' AND public.sonhomeu_is_admin());
CREATE POLICY "sonhomeu: admins atualizam arquivos"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'sonhomeu-fotos' AND public.sonhomeu_is_admin())
  WITH CHECK (bucket_id = 'sonhomeu-fotos' AND public.sonhomeu_is_admin());
CREATE POLICY "sonhomeu: admins apagam arquivos"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'sonhomeu-fotos' AND public.sonhomeu_is_admin());

-- ---------------------------------------------------------------------------
-- Primeiro admin: dono do projeto (se já tiver conta no auth compartilhado).
-- Contas do N@WEB NÃO viram admin daqui automaticamente.
-- ---------------------------------------------------------------------------
INSERT INTO public.sonhomeu_user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users WHERE lower(email) = 'dudusessiweber@gmail.com'
ON CONFLICT (user_id, role) DO NOTHING;
