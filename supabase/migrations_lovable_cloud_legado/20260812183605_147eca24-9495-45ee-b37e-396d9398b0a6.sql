CREATE TABLE public.imagens_site (
  slug text PRIMARY KEY,
  url text NOT NULL,
  alt text,
  storage_path text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.imagens_site TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.imagens_site TO authenticated;
GRANT ALL ON public.imagens_site TO service_role;

ALTER TABLE public.imagens_site ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Imagens do site sao publicas" ON public.imagens_site FOR SELECT USING (true);
CREATE POLICY "Admins inserem imagens do site" ON public.imagens_site FOR INSERT TO authenticated WITH CHECK (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins atualizam imagens do site" ON public.imagens_site FOR UPDATE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins apagam imagens do site" ON public.imagens_site FOR DELETE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_imagens_site_updated_at BEFORE UPDATE ON public.imagens_site
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();