import { createFileRoute } from "@tanstack/react-router";
import { Gallery } from "@/components/site/Gallery";
import { SectionHeading } from "@/components/site/SectionHeading";
import { FinalCta } from "@/components/site/FinalCta";

export const Route = createFileRoute("/galeria")({
  head: () => ({
    meta: [
      { title: "Galeria — Fotos de casamentos, 15 anos e bodas | Sonho Meu Eventos" },
      {
        name: "description",
        content:
          "Galeria de fotos da Sonho Meu Eventos: casamentos, festas de 15 anos, bodas, decoração e o espaço da chácara em Piraquara.",
      },
      { property: "og:title", content: "Galeria — Sonho Meu Eventos" },
      {
        property: "og:description",
        content: "Casamentos, 15 anos, decoração e espaço em Campo Largo.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/galeria" },
    ],
    links: [{ rel: "canonical", href: "/galeria" }],
  }),
  component: GaleriaPage,
});

function GaleriaPage() {
  return (
    <>
      <section className="bg-background px-6 pt-40 pb-20 lg:px-10 lg:pt-52">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading
            as="h1"
            eyebrow="Galeria"
            title="Momentos que já aconteceram por aqui."
            subtitle="Casamentos, festas de 15 anos, bodas, decoração e cada canto do nosso espaço."
          />
        </div>
      </section>

      <section className="bg-background pb-28 lg:pb-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <Gallery />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
