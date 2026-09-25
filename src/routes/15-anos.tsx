import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { PageHero } from "@/components/site/PageHero";
import { FinalCta } from "@/components/site/FinalCta";
import { PackageCard } from "@/components/site/PackageCard";
import { useQuote } from "@/components/site/QuoteProvider";
import { useSiteImg } from "@/lib/imagens-site";
import { pacotes15Anos } from "@/config/site";

export const Route = createFileRoute("/15-anos")({
  head: () => ({
    meta: [
      { title: "15 Anos — Espaço para festa de 15 anos em Campo Largo | Sonho Meu Eventos" },
      {
        name: "description",
        content:
          "Chácara para festa de 15 anos em Campo Largo. Espaço completo, decoração personalizada, buffet, DJ e cerimonial para uma noite inesquecível.",
      },
      { property: "og:title", content: "Festas de 15 Anos — Sonho Meu Eventos" },
      {
        property: "og:description",
        content: "Espaço para festa de 15 anos em Campo Largo com estrutura completa.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/15-anos" },
    ],
    links: [{ rel: "canonical", href: "/15-anos" }],
  }),
  component: QuinzeAnos,
});

const momentos = [
  { titulo: "Entrada", texto: "Uma chegada preparada para emocionar." },
  { titulo: "Valsa", texto: "Ensaio e condução para o momento mais aguardado." },
  { titulo: "Decoração", texto: "Projeto criado a partir do estilo da debutante." },
  { titulo: "Pista", texto: "DJ, som e iluminação cênica para a festa não parar." },
  { titulo: "Gastronomia", texto: "Buffet completo e mesa de doces." },
  { titulo: "Fotografia", texto: "Registros que ficam para a vida toda." },
];

function QuinzeAnos() {
  const { openQuote } = useQuote();
  const img = useSiteImg();

  return (
    <>
      <PageHero
        eyebrow="15 Anos"
        title="Uma noite para ser lembrada para sempre."
        subtitle="Um momento único merece uma celebração à altura. Criamos experiências personalizadas para transformar o sonho de cada debutante em uma noite inesquecível."
        image={img.quinzeEntrada}
        alt="Debutante em festa de 15 anos na Sonho Meu Eventos"
      />

      <section className="bg-background py-28 lg:py-36">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">
          <div className="flex flex-col justify-center">
            <SectionHeading
              align="left"
              eyebrow="A festa dos sonhos"
              title="Elegante, jovem e totalmente sua."
            />
            <Reveal delay={100} className="mt-8 space-y-6">
              <p className="text-[0.98rem] leading-relaxed font-light text-muted-foreground">
                Cada festa é construída a partir da personalidade da debutante: cores, música,
                decoração e roteiro pensados para uma noite única, do primeiro convidado ao último
                brinde.
              </p>
              <button onClick={openQuote} className="btn-base btn-gold">
                Planejar minha festa
              </button>
            </Reveal>
          </div>
          <Reveal delay={80} className="grid grid-cols-2 gap-4">
            <img
              src={img.pista}
              alt="Pista de dança iluminada durante festa de 15 anos"
              loading="lazy"
              className="col-span-2 h-[260px] w-full object-cover sm:h-[340px]"
            />
            <img
              src={img.doces}
              alt="Mesa de doces e bolo de 15 anos"
              loading="lazy"
              className="h-[190px] w-full object-cover sm:h-[250px]"
            />
            <img
              src={img.decoracao}
              alt="Decoração floral branca com detalhes dourados"
              loading="lazy"
              className="h-[190px] w-full object-cover sm:h-[250px]"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-champagne/50 py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionHeading eyebrow="Momentos" title="Cada etapa da noite, cuidada de perto." />
          <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {momentos.map((m, i) => (
              <Reveal key={m.titulo} delay={i * 60} className="bg-background">
                <div className="h-full p-9">
                  <span className="gold-line" />
                  <h3 className="mt-6 text-[0.7rem] tracking-[0.25em] uppercase">{m.titulo}</h3>
                  <p className="mt-4 text-sm leading-relaxed font-light text-muted-foreground">
                    {m.texto}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionHeading
            eyebrow="Pacotes"
            title="Escolha o pacote da sua festa."
            subtitle="Três opções completas, do essencial ao premium. Selecione um pacote e peça seu orçamento."
          />
          <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-3">
            {pacotes15Anos.map((p, i) => (
              <Reveal key={p.nome} delay={i * 100}>
                <PackageCard pacote={p} index={i} onSelect={openQuote} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>


      <FinalCta />
    </>
  );
}
