import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { PageHero } from "@/components/site/PageHero";
import { FinalCta } from "@/components/site/FinalCta";
import { PackageCard } from "@/components/site/PackageCard";
import { useQuote } from "@/components/site/QuoteProvider";
import { useSiteImg } from "@/lib/imagens-site";
import { pacotesBodas } from "@/config/site";

export const Route = createFileRoute("/bodas")({
  head: () => ({
    meta: [
      { title: "Bodas — Espaço para aniversário de casamento | Sonho Meu Eventos" },
      {
        name: "description",
        content:
          "Chácara para bodas em Piraquara e região de Curitiba. Renovação de votos, buffet, decoração, cerimonial e estrutura completa para celebrar seu aniversário de casamento.",
      },
      { property: "og:title", content: "Bodas — Sonho Meu Eventos" },
      {
        property: "og:description",
        content:
          "Espaço completo para bodas e renovação de votos, com buffet, decoração e cerimonial.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/bodas" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/bodas" }],
  }),
  component: Bodas,
});

const tiposBodas = [
  { titulo: "Bodas de Prata", texto: "25 anos de história celebrados com elegância." },
  { titulo: "Bodas de Ouro", texto: "50 anos de vida a dois, em uma festa à altura." },
  { titulo: "Bodas de Pérola", texto: "30 anos com a família e os amigos de sempre." },
  { titulo: "Bodas de Rubi", texto: "40 anos de parceria, brindados como merecem." },
  { titulo: "Renovação de votos", texto: "Uma nova cerimônia para o mesmo sim." },
  { titulo: "Outras datas", texto: "Qualquer aniversário de casamento é motivo de festa." },
];

function Bodas() {
  const { openQuote } = useQuote();
  const img = useSiteImg();

  return (
    <>
      <PageHero
        eyebrow="Bodas"
        title="Uma história que merece ser celebrada de novo."
        subtitle="Bodas de prata, ouro, pérola ou renovação de votos: preparamos uma celebração completa para marcar mais um capítulo da sua vida a dois."
        image={img.bodasHero}
        alt="Casal celebrando suas bodas na chácara Sonho Meu Eventos"
      />

      <section className="bg-background py-28 lg:py-36">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">
          <div className="flex flex-col justify-center">
            <SectionHeading
              align="left"
              eyebrow="O amor que atravessa o tempo"
              title="Cada ano vivido, um novo motivo para brindar."
            />
            <Reveal delay={100} className="mt-8 space-y-6">
              <p className="text-[0.98rem] leading-relaxed font-light text-muted-foreground">
                Reunimos cerimônia, recepção, gastronomia, decoração e cerimonial em um só lugar
                para que vocês e seus convidados vivam a noite com tranquilidade — do primeiro
                brinde ao último abraço.
              </p>
              <p className="text-[0.98rem] leading-relaxed font-light text-muted-foreground">
                A celebração é montada a partir da história do casal: fotos, músicas e detalhes que
                contam o caminho percorrido até aqui.
              </p>
              <button onClick={openQuote} className="btn-base btn-gold">
                Celebrar nossas bodas
              </button>
            </Reveal>
          </div>

          <Reveal delay={80} className="grid grid-cols-2 gap-4">
            <img
              src={img.bodasCasal}
              alt="Casal durante a cerimônia de renovação de votos"
              loading="lazy"
              className="col-span-2 h-[260px] w-full object-cover sm:h-[340px]"
            />
            <img
              src={img.bodasBrinde}
              alt="Brinde entre convidados na festa de bodas"
              loading="lazy"
              className="h-[190px] w-full object-cover sm:h-[250px]"
            />
            <img
              src={img.bodasMesa}
              alt="Mesa posta para a recepção das bodas"
              loading="lazy"
              className="h-[190px] w-full object-cover sm:h-[250px]"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-champagne/50 py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionHeading
            eyebrow="Tipos de bodas"
            title="Celebramos todos os capítulos da sua história."
          />
          <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {tiposBodas.map((m, i) => (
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
            title="Escolha o pacote das suas bodas."
            subtitle="Três opções completas, do essencial ao premium. Selecione um pacote e peça seu orçamento."
          />
          <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-3">
            {pacotesBodas.map((p, i) => (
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
