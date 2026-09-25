import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { type Categoria, type Foto } from "@/config/images";
import { fotosQuery, toFotos, type FotoRow } from "@/lib/fotos";
import { getRouteApi } from "@tanstack/react-router";

const categorias: Array<Categoria | "Todas"> = ["Todas", "Casamentos", "15 Anos", "Bodas"];

export function Gallery({ fotos }: { fotos?: Foto[] }) {
  const [filtro, setFiltro] = useState<Categoria | "Todas">("Todas");
  const [index, setIndex] = useState<number | null>(null);
  const rootData = getRouteApi("__root__").useLoaderData() as
    | { fotos?: FotoRow[] }
    | undefined;
  const iniciais = rootData?.fotos ?? [];
  const { data } = useQuery({
    ...fotosQuery,
    ...(iniciais.length > 0 ? { initialData: iniciais } : {}),
  });
  const todas = fotos ?? toFotos(data ?? iniciais);

  const lista = filtro === "Todas" ? todas : todas.filter((f) => f.categoria === filtro);


  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((i) => (i === null ? i : (i + 1) % lista.length));
      if (e.key === "ArrowLeft")
        setIndex((i) => (i === null ? i : (i - 1 + lista.length) % lista.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, lista.length]);

  return (
    <div>
      <div className="mb-12 flex flex-wrap justify-center gap-2 sm:gap-3">
        {categorias.map((c) => (
          <button
            key={c}
            onClick={() => {
              setFiltro(c);
              setIndex(null);
            }}
            className={cn(
              "border px-5 py-2.5 text-[0.65rem] tracking-[0.22em] uppercase transition-all duration-500",
              filtro === c
                ? "border-gold bg-gold text-white"
                : "border-border text-muted-foreground hover:border-gold hover:text-gold-deep",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {lista.map((foto, i) => (
          <button
            key={foto.src + i}
            onClick={() => setIndex(i)}
            className="group mb-4 block w-full overflow-hidden bg-muted"
            aria-label={`Ampliar foto: ${foto.alt}`}
          >
            <span className="relative block overflow-hidden">
              <img
                src={foto.src}
                alt={foto.alt}
                loading="lazy"
                className="img-zoom w-full object-cover"
              />
              <span className="absolute inset-0 bg-foreground/0 transition-colors duration-700 group-hover:bg-foreground/15" />
              <span className="absolute bottom-4 left-4 translate-y-3 text-[0.6rem] tracking-[0.3em] text-white uppercase opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {foto.categoria}
              </span>
            </span>
          </button>
        ))}
      </div>

      {index !== null && lista[index] ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/95 p-4 backdrop-blur-sm"
          onClick={() => setIndex(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={() => setIndex(null)}
            aria-label="Fechar"
            className="absolute top-5 right-5 grid h-12 w-12 place-items-center text-white/80 transition-colors hover:text-white"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIndex((i) => (i === null ? i : (i - 1 + lista.length) % lista.length));
            }}
            aria-label="Foto anterior"
            className="absolute left-3 grid h-12 w-12 place-items-center text-white/70 transition-colors hover:text-white sm:left-8"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>
          <figure onClick={(e) => e.stopPropagation()} className="max-h-[88vh] max-w-5xl">
            <img
              src={lista[index].src}
              alt={lista[index].alt}
              className="max-h-[80vh] w-auto object-contain"
            />
            <figcaption className="mt-4 text-center text-xs font-light tracking-[0.18em] text-white/70 uppercase">
              {lista[index].categoria} — {index + 1} / {lista.length}
            </figcaption>
          </figure>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIndex((i) => (i === null ? i : (i + 1) % lista.length));
            }}
            aria-label="Próxima foto"
            className="absolute right-3 grid h-12 w-12 place-items-center text-white/70 transition-colors hover:text-white sm:right-8"
          >
            <ChevronRight className="h-8 w-8" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
