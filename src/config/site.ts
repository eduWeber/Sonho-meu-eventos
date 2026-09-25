/**
 * CONTEÚDO EDITÁVEL DO SITE
 * Altere aqui textos, contatos, pacotes, depoimentos e FAQ.
 */

export const site = {
  nome: "Sonho Meu Eventos",
  cidade: "Piraquara",
  estado: "PR",
  endereco: "R. Heitor Pallú, 1398 — Jardim dos Estados, Piraquara — PR, 83411-0500",
  // Número no formato internacional, apenas dígitos: 55 + DDD + número
  whatsapp: "5541998167878",
  telefone: "(41) 99816-7878",
  mensagemWhatsapp:
    "Olá! Conheci a Sonho Meu Eventos pelo site e gostaria de receber informações sobre os pacotes para meu evento.",
  instagram: "https://www.instagram.com/sonhomeueventos.oficial/",
  instagramHandle: "@sonhomeueventos.oficial",
  facebook: "https://www.facebook.com/sonhomeueventos.oficial/",
  email: "contato@sonhomeueventos.com.br",
} as const;

export const whatsappLink = (mensagem: string = site.mensagemWhatsapp) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;

export const menu = [
  { label: "Início", to: "/" },
  { label: "O Espaço", to: "/o-espaco" },
  { label: "Casamentos", to: "/casamentos" },
  { label: "15 Anos", to: "/15-anos" },
  { label: "Bodas", to: "/bodas" },
  { label: "Galeria", to: "/galeria" },
  { label: "Contato", to: "/contato" },
] as const;

export const estrutura = [
  {
    titulo: "Espaço",
    texto: "Ambientes preparados para receber seu evento com conforto, beleza e elegância.",
    icone: "landmark",
  },
  {
    titulo: "Buffet",
    texto: "Gastronomia pensada para tornar cada momento ainda mais especial.",
    icone: "utensils",
  },
  {
    titulo: "Decoração",
    texto: "Projetos personalizados de acordo com o estilo e a personalidade de cada evento.",
    icone: "flower",
  },
  {
    titulo: "DJ e estrutura de som",
    texto: "Música, iluminação e estrutura para uma festa inesquecível.",
    icone: "music",
  },
  {
    titulo: "Fotografia",
    texto: "Registro dos momentos que você vai querer reviver para sempre.",
    icone: "camera",
  },
  {
    titulo: "Cerimonial",
    texto: "Organização e acompanhamento para que tudo aconteça no momento certo.",
    icone: "clipboard",
  },
  {
    titulo: "Doces e bolo",
    texto: "Detalhes que completam a experiência.",
    icone: "cake",
  },
  {
    titulo: "Estacionamento e segurança",
    texto: "Estrutura e tranquilidade para receber seus convidados.",
    icone: "shield",
  },
] as const;

export type Pacote = {
  nome: string;
  descricao: string;
  itens: string[];
  destaque: string;
  /** Deixe null para exibir "Sob consulta" */
  preco: string | null;
};

/** Itens por nível — do mais em conta ao mais completo. */
const itensEssencial = [
  "Decoração elegante temática",
  "Buffet completo com seleção de pratos",
  "DJ com som e iluminação básica",
  "Cobertura fotográfica do evento",
  "Cerimonial básico",
  "Mesa de doces e bolo personalizado",
  "Pista de LED infinity",
  "Coordenação básica do evento",
  "Montagem e desmontagem",
];

const itensCompleto = [
  "Decoração elegante personalizada",
  "Buffet completo com variedade de pratos",
  "DJ profissional com som e iluminação",
  "Cobertura fotográfica completa",
  "Cerimonial especializado",
  "Mesa de doces temática e bolo personalizado",
  "Pista de LED infinity para dança",
  "Coordenação do evento",
  "Montagem e desmontagem",
  "Assessoria durante todo o evento",
];

const itensPremium = [
  "Decoração elegante premium personalizada",
  "Buffet completo gourmet com variedade de pratos",
  "DJ profissional com som e iluminação especial",
  "Cobertura fotográfica completa profissional",
  "Filmagem em HD do evento completo",
  "Cerimonial especializado",
  "Mesa de doces temática e bolo personalizado",
  "Pista de LED infinity para dança",
  "Bartender profissional",
  "Cascata de chocolate",
  "Cabine fotográfica com props",
  "Plataforma 360° para fotos e vídeos",
  "Coordenação completa do evento",
  "Montagem e desmontagem profissional",
  "Assessoria VIP durante todo o evento",
];

export const pacotesCasamento: Pacote[] = [
  {
    nome: "Casamento Prata",
    descricao:
      "O necessário para uma celebração bonita e bem conduzida, com estrutura completa no mesmo lugar.",
    itens: itensEssencial,
    destaque: "Melhor custo-benefício",
    preco: null,
  },
  {
    nome: "Casamento Ouro",
    descricao:
      "Mais personalização, assessoria durante todo o evento e uma experiência ainda mais cuidada.",
    itens: itensCompleto,
    destaque: "Mais escolhido pelos noivos",
    preco: null,
  },
  {
    nome: "Casamento Diamante",
    descricao:
      "A experiência mais completa: gourmet, filmagem em HD, atrações extras e assessoria VIP.",
    itens: itensPremium,
    destaque: "Experiência exclusiva",
    preco: null,
  },
];

export const pacotes15Anos: Pacote[] = [
  {
    nome: "15 Anos Prata",
    descricao:
      "Uma festa completa e elegante, com tudo o que a debutante precisa para celebrar em grande estilo.",
    itens: itensEssencial,
    destaque: "Melhor custo-benefício",
    preco: null,
  },
  {
    nome: "15 Anos Ouro",
    descricao:
      "Decoração personalizada, cerimonial especializado e assessoria durante toda a noite.",
    itens: itensCompleto,
    destaque: "Mais escolhido",
    preco: null,
  },
  {
    nome: "15 Anos Diamante",
    descricao:
      "Tudo pensado nos mínimos detalhes: filmagem, cabine fotográfica, plataforma 360° e assessoria VIP.",
    itens: itensPremium,
    destaque: "Experiência exclusiva",
    preco: null,
  },
];

export const pacotesBodas: Pacote[] = [
  {
    nome: "Bodas Prata",
    descricao:
      "Uma celebração bonita e bem conduzida para reunir família e amigos em torno da sua história.",
    itens: itensEssencial,
    destaque: "Melhor custo-benefício",
    preco: null,
  },
  {
    nome: "Bodas Ouro",
    descricao:
      "Decoração personalizada, cerimonial especializado e assessoria durante toda a celebração.",
    itens: itensCompleto,
    destaque: "Mais escolhido pelos casais",
    preco: null,
  },
  {
    nome: "Bodas Diamante",
    descricao:
      "A experiência mais completa: gourmet, filmagem em HD, atrações extras e assessoria VIP.",
    itens: itensPremium,
    destaque: "Experiência exclusiva",
    preco: null,
  },
];

export const pacotes: Pacote[] = [
  {
    nome: "Pacote Casamento",
    descricao:
      "Estrutura completa para cerimônia e recepção em um único lugar, com três níveis de pacote para escolher.",
    itens: [
      "Espaço para cerimônia e recepção",
      "Buffet completo",
      "Decoração personalizada",
      "DJ, som e iluminação",
      "Fotografia",
      "Cerimonial",
      "Doces e bolo",
      "Estacionamento e segurança",
    ],
    destaque: "Mais escolhido pelos noivos",
    preco: null,
  },
  {
    nome: "Pacote 15 Anos",
    descricao:
      "Uma celebração planejada nos mínimos detalhes, com três níveis de pacote para escolher.",
    itens: [
      "Espaço completo para a festa",
      "Buffet completo",
      "Decoração temática personalizada",
      "DJ, som e iluminação cênica",
      "Fotografia",
      "Cerimonial e ensaio da valsa",
      "Doces e bolo",
      "Estacionamento e segurança",
    ],
    destaque: "Experiência personalizada",
    preco: null,
  },
  {
    nome: "Pacote Bodas",
    descricao:
      "A renovação de votos e a comemoração de uma história de amor, com três níveis de pacote para escolher.",
    itens: [
      "Espaço para cerimônia e recepção",
      "Buffet completo",
      "Decoração personalizada",
      "DJ, som e iluminação",
      "Fotografia",
      "Cerimonial e renovação de votos",
      "Doces e bolo",
      "Estacionamento e segurança",
    ],
    destaque: "Para celebrar cada aniversário de casamento",
    preco: null,
  },
];


export type Depoimento = {
  nome: string;
  evento: string;
  data: string;
  texto: string;
  nota: number;
};

/** Avaliações reais recebidas no Google. */
export const depoimentos: Depoimento[] = [
  {
    nome: "Mônica Dantas Trevisan",
    evento: "Casamento",
    data: "Avaliação no Google",
    texto:
      "Me casei neste fim de semana e parecia um conto de fadas. A equipe Sonho Meu desde o início nos acolheu com muita responsabilidade, comprometimento e serenidade. Todos os detalhes foram me passados ao longo de 3 meses. Sempre me orientaram em todas as minhas dúvidas e o final foi perfeito. É impossível organizar um casamento sozinhos e a assessoria da Sonho Meu foi fundamental. Agradeço a toda a equipe pelo empenho, cuidado e comprometimento para que ao final fosse perfeito. E FOI!",
    nota: 5,
  },
  {
    nome: "Carol Feltrin Bernardes",
    evento: "Casamento",
    data: "Avaliação no Google",
    texto:
      "Nossa festa de casamento não poderia ter acontecido em outro lugar. Desde a primeira conversa sentimos o profissionalismo e empenho de todos. Buscávamos alguns elementos diferentes para o nosso dia e Tati e Luana trouxeram a solução para o que pedíamos. Fechamos o pacote de festa, o que possibilitou um ano de preparo leve e sem problemas. Indico de olhos fechados, pois todos os elementos da nossa festa foram perfeitos. Toda a equipe que trabalhou foi excepcional! Somos muito gratos por todos.",
    nota: 5,
  },
  {
    nome: "Eliezer França",
    evento: "Casamento",
    data: "Avaliação no Google",
    texto:
      "Com toda a certeza do mundo eu posso dizer: meu casamento foi perfeito com a Sonho Meu. Desde o planejamento até o grande dia, equipe super atenciosa, profissionais que abraçaram nosso sonho e fizeram o impossível para que tudo fosse do jeitinho que sonhamos. Foi simplesmente lindo e abençoado. Comida e doces deliciosos, todos os convidados amaram. Obrigada mesmo, vocês são nota 1000!",
    nota: 5,
  },
];


export const faq = [
  {
    pergunta: "Quais eventos vocês realizam?",
    resposta: "Realizamos casamentos, festas de 15 anos e bodas (aniversários de casamento e renovação de votos).",
  },
  {
    pergunta: "A Sonho Meu oferece pacote completo?",
    resposta:
      "Sim. Trabalhamos com estrutura completa para proporcionar praticidade e uma experiência diferenciada aos nossos clientes.",
  },
  {
    pergunta: "Posso personalizar meu evento?",
    resposta:
      "Sim. Os detalhes podem ser personalizados de acordo com o estilo e as necessidades de cada evento.",
  },
  {
    pergunta: "Como faço para solicitar um orçamento?",
    resposta:
      "Entre em contato pelo WhatsApp e nossa equipe apresentará as opções disponíveis.",
  },
  {
    pergunta: "Posso conhecer o espaço pessoalmente?",
    resposta:
      "Sim. O contato pode ser feito pelo WhatsApp para verificar disponibilidade e agendar uma visita.",
  },
];
