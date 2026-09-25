import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { PageHero } from "@/components/site/PageHero";
import { FinalCta } from "@/components/site/FinalCta";
import { PackageCard } from "@/components/site/PackageCard";
import { useQuote } from "@/components/site/QuoteProvider";
import { useSiteImg } from "@/lib/imagens-site";
import { pacotesCasamento } from "@/config/site";

export const Route = createFileRoute("/casamentos")({
  head: () => ({
    meta: [
      { title: "Casamentos — Chácara para casamento em Campo Largo | Sonho Meu Eventos" },
      {
        name: "description",
        content:
          "Espaço para casamento em Campo Largo com cerimônia ao ar livre, recepção, buffet, decoração e cerimonial. Conheça os pacotes da Sonho Meu Eventos.",
      },
      { property: "og:title", content: "Casamentos — Sonho Meu Eventos" },
      {
        property: "og:description",
        content: "Chácara para casamento em Campo Largo com estrutura completa e sofisticada.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/casamentos" },
    ],
    links: [{ rel: "canonical", href: "/casamentos" }],
  }),
  component: Casamentos,
});

const destaques = [
  { titulo: "Cerimônia", texto: "Cenário ao ar livre com paisagismo e iluminação cuidadosa." },
  { titulo: "Recepção", texto: "Ambiente elegante e climatizado para receber seus convidados." },
  { titulo: "Gastronomia", texto: "Menu completo, servido com apresentação impecável." },
  { titulo: "Decoração", texto: "Projeto exclusivo, criado a partir do estilo do casal." },
  { titulo: "Música", texto: "DJ, som e iluminação cênica para a pista." },
  { titulo: "Fotografia", texto: "Registro sensível de cada instante do dia." },
  { titulo: "Cerimonial", texto: "Condução do roteiro para que tudo aconteça no tempo certo." },
];

function Casamentos() {
  const { openQuote } = useQuote();
  const img = useSiteImg();

  return (
    <>
      <PageHero
        eyebrow="Casamentos"
        title="O começo de uma nova história merece ser inesquecível."
        subtitle="Cada detalhe é pensado para transformar o seu casamento em uma experiência única, elegante e inesquecível."
        image={img.weddingCeremony}
        alt="Cerimônia de casamento ao ar livre na chácara Sonho Meu Eventos"
      />

      <section className="bg-background py-28 lg:py-36">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">
          <Reveal>
            <img
              src={img.receptionTable}
              alt="Mesa de recepção de casamento com louça dourada e flores brancas"
              loading="lazy"
              className="w-full object-cover"
            />
          </Reveal>
          <div className="flex flex-col justify-center">
            <SectionHeading
              align="left"
              eyebrow="Do sim à última música"
              title="Uma celebração conduzida em cada detalhe."
            />
            <Reveal delay={100} className="mt-8 space-y-6">
              <p className="text-[0.98rem] leading-relaxed font-light text-muted-foreground">
                Da cerimônia à pista de dança, tudo acontece no mesmo lugar — sem deslocamentos,
                sem preocupações, com uma equipe acompanhando cada etapa do seu casamento.
              </p>
              <button onClick={openQuote} className="btn-base btn-gold">
                Solicitar orçamento
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-champagne/50 py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionHeading eyebrow="Destaques" title="O que faz parte da experiência." />
          <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {destaques.map((d, i) => (
              <Reveal key={d.titulo} delay={i * 60} className="bg-background">
                <div className="h-full p-9">
                  <span className="gold-line" />
                  <h3 className="mt-6 text-[0.7rem] tracking-[0.25em] uppercase">{d.titulo}</h3>
                  <p className="mt-4 text-sm leading-relaxed font-light text-muted-foreground">
                    {d.texto}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-4 md:grid-cols-3">
            <Reveal className="md:col-span-2">
              <img
                src={img.salao}
                alt="Salão branco montado para recepção de casamento"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[460px]"
              />
            </Reveal>
            <Reveal delay={100}>
              <img
                src={img.decoracao}
                alt="Arranjo floral branco com detalhes dourados"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[460px]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-champagne/50 py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionHeading
            eyebrow="Pacotes"
            title="Escolha o pacote do seu casamento."
            subtitle="Três opções completas, do essencial ao premium. Selecione um pacote e peça seu orçamento."
          />
          <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-3">
            {pacotesCasamento.map((p, i) => (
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
