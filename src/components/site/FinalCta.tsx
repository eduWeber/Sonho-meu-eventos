import { useSiteImg } from "@/lib/imagens-site";
import { Reveal } from "./Reveal";
import { useQuote } from "./QuoteProvider";

export function FinalCta() {
  const { openQuote } = useQuote();
  const img = useSiteImg();

  return (
    <section className="relative overflow-hidden">
      <img
        src={img.ctaNoite}
        alt="Chácara Sonho Meu Eventos iluminada à noite durante uma celebração"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-foreground/65" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 py-32 text-center lg:py-44">
        <Reveal className="flex flex-col items-center">
          <span className="gold-line" />
          <h2 className="mt-8 text-[clamp(2.2rem,5.5vw,4rem)] leading-[1.05] text-white">
            Seu grande momento começa aqui.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed font-light text-white/80">
            Conte para nós como você imagina esse dia. Nós cuidamos do cenário para transformar seu
            sonho em realidade.
          </p>
          <button onClick={openQuote} className="btn-base btn-gold mt-10">
            Solicitar orçamento
          </button>
        </Reveal>
      </div>
    </section>
  );
}
