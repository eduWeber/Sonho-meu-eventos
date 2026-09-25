import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Instagram, MapPin, MessageCircle, Mail, Phone } from "lucide-react";
import { QuoteForm } from "@/components/site/QuoteForm";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { site, whatsappLink } from "@/config/site";
import { useSiteImg } from "@/lib/imagens-site";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato e orçamento — Sonho Meu Eventos | Campo Largo" },
      {
        name: "description",
        content:
          "Solicite um orçamento para seu casamento, festa de 15 anos ou bodas em Piraquara. Fale com a equipe da Sonho Meu Eventos pelo WhatsApp e agende uma visita.",
      },
      { property: "og:title", content: "Contato — Sonho Meu Eventos" },
      {
        property: "og:description",
        content: "Solicite seu orçamento e agende uma visita ao espaço.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/contato" },
    ],
    links: [{ rel: "canonical", href: "/contato" }],
  }),
  component: Contato,
});

function Contato() {
  const img = useSiteImg();
  return (
    <>
      <section className="bg-background px-6 pt-40 pb-20 lg:px-10 lg:pt-52">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Contato"
            title="Vamos falar sobre o seu evento."
            subtitle="Preencha o formulário e continue a conversa pelo WhatsApp, ou fale direto com a nossa equipe."
          />
        </div>
      </section>

      <section className="bg-background pb-28 lg:pb-40">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-24 lg:px-10">
          <Reveal>
            <div className="border border-border bg-ivory p-8 lg:p-12">
              <QuoteForm />
            </div>
          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-10">
            <img
              src={img.areaExterna}
              alt="Área externa da chácara Sonho Meu Eventos em Campo Largo"
              loading="lazy"
              className="w-full object-cover"
            />
            <ul className="space-y-6 text-sm font-light text-muted-foreground">
              <li className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{site.endereco}</span>
              </li>
              <li className="flex items-start gap-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`tel:${site.telefone.replace(/\D/g, "")}`}
                  className="transition-colors hover:text-gold-deep"
                >
                  {site.telefone}
                </a>
              </li>
              <li className="flex items-start gap-4">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold-deep"
                >
                  Falar pelo WhatsApp
                </a>
              </li>
              <li className="flex items-start gap-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-gold-deep">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-4">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold-deep"
                >
                  {site.instagramHandle}
                </a>
              </li>
              <li className="flex items-start gap-4">
                <Facebook className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold-deep"
                >
                  /sonhomeueventos.oficial
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
