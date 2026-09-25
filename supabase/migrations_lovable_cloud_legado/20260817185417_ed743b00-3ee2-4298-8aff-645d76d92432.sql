DROP POLICY IF EXISTS "Admins inserem fotos" ON public.fotos;
DROP POLICY IF EXISTS "Admins atualizam fotos" ON public.fotos;
DROP POLICY IF EXISTS "Admins apagam fotos" ON public.fotos;

CREATE POLICY "Admins inserem fotos"
ON public.fotos FOR INSERT TO authenticated
WITH CHECK (EXISTS (
  SELECT 1 FROM public.user_roles
  WHERE user_id = auth.uid() AND role = 'admin'::public.app_role
));

CREATE POLICY "Admins atualizam fotos"
ON public.fotos FOR UPDATE TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.user_roles
  WHERE user_id = auth.uid() AND role = 'admin'::public.app_role
))
WITH CHECK (EXISTS (
  SELECT 1 FROM public.user_roles
  WHERE user_id = auth.uid() AND role = 'admin'::public.app_role
));

CREATE POLICY "Admins apagam fotos"
ON public.fotos FOR DELETE TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.user_roles
  WHERE user_id = auth.uid() AND role = 'admin'::public.app_role
));

DROP POLICY IF EXISTS "Admins inserem imagens do site" ON public.imagens_site;
DROP POLICY IF EXISTS "Admins atualizam imagens do site" ON public.imagens_site;
DROP POLICY IF EXISTS "Admins apagam imagens do site" ON public.imagens_site;

CREATE POLICY "Admins inserem imagens do site"
ON public.imagens_site FOR INSERT TO authenticated
WITH CHECK (EXISTS (
  SELECT 1 FROM public.user_roles
  WHERE user_id = auth.uid() AND role = 'admin'::public.app_role
));

CREATE POLICY "Admins atualizam imagens do site"
ON public.imagens_site FOR UPDATE TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.user_roles
  WHERE user_id = auth.uid() AND role = 'admin'::public.app_role
))
WITH CHECK (EXISTS (
  SELECT 1 FROM public.user_roles
  WHERE user_id = auth.uid() AND role = 'admin'::public.app_role
));

CREATE POLICY "Admins apagam imagens do site"
ON public.imagens_site FOR DELETE TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.user_roles
  WHERE user_id = auth.uid() AND role = 'admin'::public.app_role
));

DROP POLICY IF EXISTS "Admins gerenciam fotos storage insert" ON storage.objects;
DROP POLICY IF EXISTS "Admins gerenciam fotos storage update" ON storage.objects;
DROP POLICY IF EXISTS "Admins gerenciam fotos storage delete" ON storage.objects;
DROP POLICY IF EXISTS "Admins gerenciam fotos storage select" ON storage.objects;

CREATE POLICY "Admins gerenciam fotos storage insert"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'fotos' AND EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid() AND role = 'admin'::public.app_role
  )
);

CREATE POLICY "Admins gerenciam fotos storage update"
ON storage.objects FOR UPDATE TO authenticated
USING (
  bucket_id = 'fotos' AND EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid() AND role = 'admin'::public.app_role
  )
)
WITH CHECK (
  bucket_id = 'fotos' AND EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid() AND role = 'admin'::public.app_role
  )
);

CREATE POLICY "Admins gerenciam fotos storage delete"
ON storage.objects FOR DELETE TO authenticated
USING (
  bucket_id = 'fotos' AND EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid() AND role = 'admin'::public.app_role
  )
);

CREATE POLICY "Admins gerenciam fotos storage select"
ON storage.objects FOR SELECT TO authenticated
USING (
  bucket_id = 'fotos' AND EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid() AND role = 'admin'::public.app_role
  )
);

REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM authenticated;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM anon;