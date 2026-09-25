import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { PageHero } from "@/components/site/PageHero";
import { FinalCta } from "@/components/site/FinalCta";
import { useSiteImg } from "@/lib/imagens-site";
import { estrutura } from "@/config/site";

export const Route = createFileRoute("/o-espaco")({
  head: () => ({
    meta: [
      { title: "O Espaço — Chácara para eventos em Campo Largo | Sonho Meu Eventos" },
      {
        name: "description",
        content:
          "Conheça a chácara Sonho Meu Eventos em Campo Largo: área externa para cerimônia, salão climatizado, pista de dança, paisagismo, estacionamento e segurança.",
      },
      { property: "og:title", content: "O Espaço — Sonho Meu Eventos" },
      {
        property: "og:description",
        content: "Um cenário pensado para momentos extraordinários em Campo Largo.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/o-espaco" },
    ],
    links: [{ rel: "canonical", href: "/o-espaco" }],
  }),
  component: OEspaco,
});

function montarAmbientes(img: ReturnType<typeof useSiteImg>) {
  return [
  {
    titulo: "Área externa",
    texto: "Gramado amplo, paisagismo e pérgola para cerimônias ao ar livre.",
    src: img.areaExterna,
    alt: "Área externa da chácara com jardim e pérgola",
  },
  {
    titulo: "Salão",
    texto: "Ambiente amplo e elegante, preparado para receber com conforto.",
    src: img.salao,
    alt: "Salão branco com lustres e mesas montadas",
  },
  {
    titulo: "Pista de dança",
    texto: "Estrutura de som e iluminação para uma festa que não para.",
    src: img.pista,
    alt: "Pista de dança iluminada durante um evento",
  },
  {
    titulo: "Mesas e decoração",
    texto: "Composições exclusivas para cada evento.",
    src: img.receptionTable,
    alt: "Mesa posta com louça dourada e cristais",
  },
  ];
}

function OEspaco() {
  const img = useSiteImg();
  const ambientes = montarAmbientes(img);
  return (
    <>
      <PageHero
        eyebrow="O Espaço"
        title="Um cenário pensado para momentos extraordinários."
        subtitle="Estrutura completa em meio à natureza, a poucos minutos de Campo Largo."
        image={img.hero}
        alt="Vista da chácara Sonho Meu Eventos ao entardecer"
      />

      <section className="bg-background py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] space-y-24 px-6 lg:px-10">
          {ambientes.map((a, i) => (
            <div
              key={a.titulo}
              className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
                i % 2 === 1 ? "lg:[&>figure]:order-2" : ""
              }`}
            >
              <Reveal as="div">
                <figure className="overflow-hidden">
                  <img
                    src={a.src}
                    alt={a.alt}
                    loading="lazy"
                    className="img-zoom w-full object-cover"
                  />
                </figure>
              </Reveal>
              <Reveal delay={100}>
                <span className="eyebrow">0{i + 1}</span>
                <h2 className="mt-5 text-[clamp(1.8rem,4vw,3rem)] leading-tight">{a.titulo}</h2>
                <span className="gold-line mt-6" />
                <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed font-light text-muted-foreground">
                  {a.texto}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-champagne/50 py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionHeading
            eyebrow="Estrutura completa"
            title="Tudo o que o seu evento precisa, em um só lugar."
          />
          <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {estrutura.map((item, i) => (
              <Reveal key={item.titulo} delay={i * 50} className="bg-background">
                <div className="h-full p-9">
                  <h3 className="text-[0.7rem] tracking-[0.25em] uppercase">{item.titulo}</h3>
                  <p className="mt-4 text-sm leading-relaxed font-light text-muted-foreground">
                    {item.texto}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
