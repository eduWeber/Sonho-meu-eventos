import { Reveal } from "./Reveal";
import { useQuote } from "./QuoteProvider";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  alt,
  cta = true,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
  alt: string;
  cta?: boolean;
}) {
  const { openQuote } = useQuote();

  return (
    <section className="relative flex min-h-[72vh] items-end overflow-hidden">
      <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/25 to-foreground/35" />
      <div className="relative mx-auto w-full max-w-[1400px] px-6 pt-40 pb-20 lg:px-10">
        <Reveal className="max-w-3xl">
          <span className="eyebrow text-gold-soft">{eyebrow}</span>
          <span className="gold-line mt-5" />
          <h1 className="mt-6 text-[clamp(2.4rem,6vw,4.6rem)] leading-[1.02] text-white">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-6 max-w-xl text-base leading-relaxed font-light text-white/85">
              {subtitle}
            </p>
          ) : null}
          {cta ? (
            <button onClick={openQuote} className="btn-base btn-outline-light mt-10">
              Solicitar orçamento
            </button>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
