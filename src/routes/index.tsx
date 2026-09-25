import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Landmark,
  Utensils,
  Flower2,
  Music4,
  Camera,
  ClipboardList,
  CakeSlice,
  ShieldCheck,
  Star,
  ArrowRight,
  Instagram,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { FinalCta } from "@/components/site/FinalCta";
import { useQuote } from "@/components/site/QuoteProvider";
import { useGaleriaFotos } from "@/lib/fotos";
import { useSiteImg } from "@/lib/imagens-site";
import { depoimentos, estrutura, faq, pacotes, site } from "@/config/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Sonho Meu Eventos — Chácara para casamento, 15 anos e bodas",
      },
      {
        name: "description",
        content:
          "Chácara para casamento, festa de 15 anos e bodas em Piraquara e região de Curitiba. Espaço completo, sofisticado e com estrutura para transformar seu grande dia em uma experiência inesquecível.",
      },
      {
        property: "og:title",
        content: "Sonho Meu Eventos — Chácara para casamento, 15 anos e bodas",
      },
      {
        property: "og:description",
        content:
          "Espaço completo e sofisticado para casamentos, festas de 15 anos e bodas em Piraquara.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const icones = {
  landmark: Landmark,
  utensils: Utensils,
  flower: Flower2,
  music: Music4,
  camera: Camera,
  clipboard: ClipboardList,
  cake: CakeSlice,
  shield: ShieldCheck,
} as const;

function Home() {
  const { openQuote } = useQuote();
  const img = useSiteImg();
  const previa = useGaleriaFotos().slice(0, 6);


  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden">
        <img
          src={img.hero}
          alt="Chácara Sonho Meu Eventos ao entardecer com cerimônia montada no gramado"
          width={1920}
          height={1200}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/45 via-foreground/25 to-foreground/60" />

        <div className="relative mx-auto w-full max-w-[1400px] px-6 pt-32 pb-28 lg:px-10">
          <Reveal className="max-w-3xl">
            <span className="eyebrow text-white/90">{site.nome}</span>
            <span className="gold-line mt-6" />
            <h1 className="mt-8 text-[clamp(2.6rem,7vw,5.4rem)] leading-[1.02] text-white">
              O cenário perfeito para o seu grande dia.
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed font-light text-white/85 sm:text-lg">
              Casamentos, festas de 15 anos e bodas em um espaço completo, sofisticado e preparado para
              transformar momentos especiais em experiências inesquecíveis.
            </p>
            <div className="mt-12 flex flex-col gap-4 sm:flex-row">
              <button onClick={openQuote} className="btn-base btn-gold">
                Solicitar orçamento
              </button>
              <Link to="/o-espaco" className="btn-base btn-outline-light">
                Conheça o espaço
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3">
          <span className="text-[0.55rem] tracking-[0.4em] text-white/60 uppercase">Role</span>
          <span className="animate-scroll-hint block h-10 w-px bg-gradient-to-b from-white/70 to-transparent" />
        </div>
      </section>

      {/* EXPERIÊNCIA COMPLETA */}
      <section className="bg-background py-28 lg:py-40">
        <div className="mx-auto grid max-w-[1400px] items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">
          <Reveal className="relative">
            <img
              src={img.areaExterna}
              alt="Área externa da chácara com jardim e pérgola para cerimônias"
              loading="lazy"
              width={1400}
              height={1000}
              className="w-full object-cover"
            />
            <span className="absolute -right-3 -bottom-3 hidden h-24 w-24 border-r border-b border-gold lg:block" />
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="O seu momento merece o cenário perfeito"
              title="Mais do que um espaço. Uma experiência completa."
            />
            <Reveal delay={120} className="mt-8 space-y-6">
              <p className="text-[0.98rem] leading-relaxed font-light text-muted-foreground">
                A Sonho Meu Eventos foi pensada para receber momentos que merecem ser inesquecíveis.
              </p>
              <p className="text-[0.98rem] leading-relaxed font-light text-muted-foreground">
                Nossa estrutura completa reúne tudo o que você precisa para realizar seu casamento
                sua festa de 15 anos ou suas bodas em um único lugar, com conforto, elegância e praticidade.
              </p>
              <Link
                to="/o-espaco"
                className="group inline-flex items-center gap-3 text-[0.7rem] tracking-[0.25em] text-gold-deep uppercase"
              >
                Conheça o espaço
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CASAMENTOS */}
      <section className="bg-champagne/50 py-28 lg:py-40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionHeading
            eyebrow="Casamentos"
            title="O começo de uma nova história merece ser inesquecível."
            subtitle="Cada detalhe é pensado para transformar o seu casamento em uma experiência única, elegante e inesquecível."
          />

          <div className="mt-20 grid gap-4 md:grid-cols-3">
            <Reveal className="md:col-span-2">
              <img
                src={img.weddingCeremony}
                alt="Cerimônia de casamento ao ar livre com arco de flores brancas"
                loading="lazy"
                className="h-[280px] w-full object-cover sm:h-[440px]"
              />
            </Reveal>
            <Reveal delay={100}>
              <img
                src={img.decoracao}
                alt="Decoração de casamento com rosas brancas e detalhes dourados"
                loading="lazy"
                className="h-[280px] w-full object-cover sm:h-[440px]"
              />
            </Reveal>
            <Reveal delay={60}>
              <img
                src={img.receptionTable}
                alt="Mesa de recepção posta com louça dourada e cristais"
                loading="lazy"
                className="h-[240px] w-full object-cover sm:h-[320px]"
              />
            </Reveal>
            <Reveal delay={120}>
              <img
                src={img.salao}
                alt="Salão de recepção decorado em branco com lustres"
                loading="lazy"
                className="h-[240px] w-full object-cover sm:h-[320px]"
              />
            </Reveal>
            <Reveal delay={180}>
              <img
                src={img.pista}
                alt="Convidados dançando na pista durante a festa de casamento"
                loading="lazy"
                className="h-[240px] w-full object-cover sm:h-[320px]"
              />
            </Reveal>
          </div>

          <Reveal className="mt-16 flex flex-wrap justify-center gap-x-10 gap-y-4">
            {[
              "Cerimônia",
              "Recepção",
              "Gastronomia",
              "Decoração",
              "Música",
              "Fotografia",
              "Cerimonial",
            ].map((item) => (
              <span
                key={item}
                className="text-[0.65rem] tracking-[0.28em] text-muted-foreground uppercase"
              >
                {item}
              </span>
            ))}
          </Reveal>

          <Reveal className="mt-14 flex justify-center">
            <Link to="/casamentos" className="btn-base btn-outline-gold">
              Quero conhecer os pacotes
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 15 ANOS */}
      <section className="bg-background py-28 lg:py-40">
        <div className="mx-auto grid max-w-[1400px] items-center gap-16 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-24 lg:px-10">
          <div>
            <SectionHeading
              align="left"
              eyebrow="15 Anos"
              title="Uma noite para ser lembrada para sempre."
              subtitle="Um momento único merece uma celebração à altura. Criamos experiências personalizadas para transformar o sonho de cada debutante em uma noite inesquecível."
            />
            <Reveal delay={120} className="mt-10">
              <ul className="grid grid-cols-2 gap-y-3">
                {[
                  "Entrada da debutante",
                  "Decoração",
                  "Mesa principal",
                  "Pista de dança",
                  "Iluminação cênica",
                  "Valsa",
                  "Família",
                  "Convidados",
                ].map((i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-sm font-light text-muted-foreground"
                  >
                    <span className="h-px w-4 bg-gold" />
                    {i}
                  </li>
                ))}
              </ul>
              <Link to="/15-anos" className="btn-base btn-outline-gold mt-12">
                Planejar minha festa
              </Link>
            </Reveal>
          </div>

          <Reveal delay={80} className="grid grid-cols-2 gap-4">
            <img
              src={img.quinzeEntrada}
              alt="Entrada da debutante em festa de 15 anos"
              loading="lazy"
              className="col-span-2 h-[340px] w-full object-cover sm:h-[460px]"
            />
            <img
              src={img.pista}
              alt="Pista de dança iluminada durante festa de 15 anos"
              loading="lazy"
              className="h-[180px] w-full object-cover sm:h-[240px]"
            />
            <img
              src={img.doces}
              alt="Mesa de doces e bolo da festa de 15 anos"
              loading="lazy"
              className="h-[180px] w-full object-cover sm:h-[240px]"
            />
          </Reveal>
        </div>
      </section>

      {/* BODAS */}
      <section className="bg-champagne/50 py-28 lg:py-40">
        <div className="mx-auto grid max-w-[1400px] items-center gap-16 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-24 lg:px-10">
          <Reveal className="grid grid-cols-2 gap-4">
            <img
              src={img.bodasHero}
              alt="Casal celebrando suas bodas na chácara Sonho Meu Eventos"
              loading="lazy"
              className="col-span-2 h-[340px] w-full object-cover sm:h-[460px]"
            />
            <img
              src={img.bodasBrinde}
              alt="Brinde entre convidados na festa de bodas"
              loading="lazy"
              className="h-[180px] w-full object-cover sm:h-[240px]"
            />
            <img
              src={img.bodasMesa}
              alt="Mesa posta para a recepção das bodas"
              loading="lazy"
              className="h-[180px] w-full object-cover sm:h-[240px]"
            />
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="Bodas"
              title="Uma história que merece ser celebrada de novo."
              subtitle="Bodas de prata, ouro, pérola ou renovação de votos: uma celebração completa para marcar mais um capítulo da sua vida a dois."
            />
            <Reveal delay={120} className="mt-10">
              <ul className="grid grid-cols-2 gap-y-3">
                {[
                  "Renovação de votos",
                  "Cerimonial",
                  "Buffet completo",
                  "Decoração",
                  "DJ e iluminação",
                  "Fotografia",
                  "Bolo e doces",
                  "Família e amigos",
                ].map((i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-sm font-light text-muted-foreground"
                  >
                    <span className="h-px w-4 bg-gold" />
                    {i}
                  </li>
                ))}
              </ul>
              <Link to="/bodas" className="btn-base btn-outline-gold mt-12">
                Conhecer as bodas
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ESTRUTURA */}
      <section className="bg-champagne/50 py-28 lg:py-40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionHeading
            eyebrow="Estrutura completa"
            title="Tudo em um único lugar."
            subtitle="Do espaço ao último detalhe: cuidamos de cada etapa para que você viva o momento com tranquilidade."
          />

          <div className="mt-20 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {estrutura.map((item, i) => {
              const Icon = icones[item.icone];
              return (
                <Reveal key={item.titulo} delay={i * 60} className="bg-background">
                  <div className="group h-full p-9 transition-colors duration-500 hover:bg-ivory">
                    <Icon
                      className="h-6 w-6 text-gold transition-transform duration-500 group-hover:-translate-y-1"
                      strokeWidth={1}
                    />
                    <h3 className="mt-7 text-[0.7rem] tracking-[0.25em] text-foreground uppercase">
                      {item.titulo}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed font-light text-muted-foreground">
                      {item.texto}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* EXPERIÊNCIA */}
      <section className="relative overflow-hidden">
        <img
          src={img.receptionTable}
          alt="Detalhe de mesa posta em recepção de casamento"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/70" />
        <div className="relative mx-auto max-w-[1400px] px-6 py-32 text-center lg:py-44 lg:px-10">
          <Reveal className="flex flex-col items-center">
            <div className="space-y-2 font-display text-[clamp(2rem,6vw,4.4rem)] leading-[1.08] font-light text-white">
              <p>Seu dia.</p>
              <p className="text-white/70">Seu estilo.</p>
              <p>Sua história.</p>
              <p className="text-white/70">Seu momento.</p>
            </div>
            <span className="gold-line mt-12" />
            <p className="mt-10 max-w-lg text-sm tracking-[0.18em] text-white/80 uppercase">
              Nós cuidamos do cenário. Você vive o momento.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PACOTES */}
      <section id="pacotes" className="bg-background py-28 lg:py-40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionHeading
            eyebrow="Pacotes Sonho Meu"
            title="Tudo o que você precisa para celebrar sem preocupações."
          />

          <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {pacotes.map((p, i) => (
              <Reveal key={p.nome} delay={i * 120}>
                <article className="flex h-full flex-col border border-border bg-ivory p-10 transition-all duration-700 hover:border-gold/60 hover:shadow-[0_30px_70px_-50px_rgba(120,95,40,0.65)] lg:p-14">
                  <span className="eyebrow">{p.destaque}</span>
                  <h3 className="mt-5 text-4xl font-light">{p.nome}</h3>
                  <span className="gold-line mt-6" />
                  <p className="mt-6 text-sm leading-relaxed font-light text-muted-foreground">
                    {p.descricao}
                  </p>
                  <ul className="mt-8 flex-1 space-y-3">
                    {p.itens.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm font-light text-foreground/80"
                      >
                        <span className="mt-2.5 h-px w-3 shrink-0 bg-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-10 font-display text-2xl font-light text-gold-deep">
                    {p.preco ?? "Sob consulta"}
                  </p>
                  <button onClick={openQuote} className="btn-base btn-gold mt-6 w-full">
                    Solicitar orçamento
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="bg-champagne/50 py-28 lg:py-40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionHeading eyebrow="Depoimentos" title="Histórias que já fazem parte da nossa." />

          <div className="mt-20 grid gap-8 md:grid-cols-3">
            {depoimentos.map((d, i) => (
              <Reveal key={i} delay={i * 100}>
                <article className="flex h-full flex-col border border-border bg-background p-9">
                  <div className="flex gap-1">
                    {Array.from({ length: d.nota }).map((_, s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-gold text-gold" strokeWidth={0} />
                    ))}
                  </div>
                  <p className="mt-7 flex-1 font-display text-lg leading-relaxed font-light text-foreground/85">
                    “{d.texto}”
                  </p>
                  <div className="mt-8 border-t border-border pt-6">
                    <p className="text-[0.7rem] tracking-[0.22em] text-foreground uppercase">
                      {d.nome}
                    </p>
                    <p className="mt-2 text-xs font-light text-muted-foreground">
                      {d.evento} · {d.data}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="bg-background py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <SectionHeading eyebrow={site.instagramHandle} title="Momentos que você pode viver aqui." />
          <div className="mt-16 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {previa.map((f, i) => (
              <Reveal key={i} delay={i * 60} className="overflow-hidden">
                <img
                  src={f.src}
                  alt={f.alt}
                  loading="lazy"
                  className="img-zoom aspect-square w-full object-cover"
                />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 flex justify-center">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-outline-gold"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.4} />
              Siga a Sonho Meu Eventos
            </a>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-champagne/50 py-28 lg:py-36">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading eyebrow="Dúvidas frequentes" title="Perguntas frequentes." />
          <Reveal className="mt-14">
            <Accordion type="single" collapsible className="w-full">
              {faq.map((q, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-border">
                  <AccordionTrigger className="py-6 text-left font-display text-xl font-light hover:text-gold-deep hover:no-underline">
                    {q.pergunta}
                  </AccordionTrigger>
                  <AccordionContent className="pb-7 text-sm leading-relaxed font-light text-muted-foreground">
                    {q.resposta}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
