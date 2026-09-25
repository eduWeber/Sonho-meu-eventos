GRANT SELECT ON public.fotos TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.fotos TO authenticated;
GRANT ALL ON public.fotos TO service_role;

GRANT SELECT ON public.imagens_site TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.imagens_site TO authenticated;
GRANT ALL ON public.imagens_site TO service_role;

GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;