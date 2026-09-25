REVOKE ALL ON public.fotos FROM anon;
GRANT SELECT ON public.fotos TO anon;
REVOKE ALL ON public.fotos FROM authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.fotos TO authenticated;

REVOKE ALL ON public.imagens_site FROM anon;
GRANT SELECT ON public.imagens_site TO anon;
REVOKE ALL ON public.imagens_site FROM authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.imagens_site TO authenticated;

REVOKE ALL ON public.user_roles FROM anon;
REVOKE ALL ON public.user_roles FROM authenticated;
GRANT SELECT ON public.user_roles TO authenticated;

GRANT ALL ON public.fotos TO service_role;
GRANT ALL ON public.imagens_site TO service_role;
GRANT ALL ON public.user_roles TO service_role;