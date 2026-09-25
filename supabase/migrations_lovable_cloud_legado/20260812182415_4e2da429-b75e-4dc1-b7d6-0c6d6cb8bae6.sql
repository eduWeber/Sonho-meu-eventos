CREATE POLICY "Admins gerenciam fotos storage select" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'fotos' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins gerenciam fotos storage insert" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'fotos' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins gerenciam fotos storage update" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'fotos' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins gerenciam fotos storage delete" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'fotos' AND public.has_role(auth.uid(), 'admin'));

CREATE OR REPLACE FUNCTION public.claim_admin()
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  existing integer;
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN false;
  END IF;
  SELECT count(*) INTO existing FROM public.user_roles WHERE role = 'admin';
  IF existing > 0 THEN
    RETURN public.has_role(auth.uid(), 'admin');
  END IF;
  INSERT INTO public.user_roles (user_id, role) VALUES (auth.uid(), 'admin')
  ON CONFLICT DO NOTHING;
  RETURN true;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.claim_admin() FROM anon, PUBLIC;
GRANT EXECUTE ON FUNCTION public.claim_admin() TO authenticated;