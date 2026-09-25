ALTER TABLE public.fotos DROP CONSTRAINT IF EXISTS fotos_categoria_check;
ALTER TABLE public.fotos ADD CONSTRAINT fotos_categoria_check CHECK (categoria IN ('Casamentos','15 Anos','Bodas'));