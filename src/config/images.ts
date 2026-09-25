// Fotos reais da Sonho Meu Eventos, hospedadas no CDN.
// Para adicionar novas fotos: envie o arquivo para src/assets/fotos/ como .asset.json
// (casamento-XX.jpg.asset.json ou 15anos-XX.jpg.asset.json) — a galeria atualiza sozinha.

type Pointer = { url: string };

const modules = import.meta.glob<{ default: Pointer }>("../assets/fotos/*.asset.json", {
  eager: true,
});

function collect(prefix: string): string[] {
  return Object.entries(modules)
    .filter(([path]) => path.includes(`/${prefix}-`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, mod]) => mod.default.url);
}

export const fotosCasamento = collect("casamento");
export const fotos15Anos = collect("15anos");
export const fotosBodas = collect("bodas");

const c = (i: number) => fotosCasamento[i % fotosCasamento.length]!;
const q = (i: number) => fotos15Anos[i % fotos15Anos.length]!;
const b = (i: number) =>
  fotosBodas.length > 0 ? fotosBodas[i % fotosBodas.length]! : fotosCasamento[(i + 6) % fotosCasamento.length]!;

export const img = {
  hero: c(0),
  weddingCeremony: c(1),
  receptionTable: c(2),
  quinzeEntrada: q(0),
  salao: c(3),
  pista: q(1),
  decoracao: c(4),
  ctaNoite: q(2),
  areaExterna: c(5),
  doces: q(3),
  bodasHero: b(0),
  bodasBrinde: b(1),
  bodasMesa: b(2),
  bodasCasal: b(3),
};

export type Categoria = "Casamentos" | "15 Anos" | "Bodas";

export type Foto = { src: string; alt: string; categoria: Categoria };

export const galeria: Foto[] = [
  ...fotosCasamento.map((src, i) => ({
    src,
    alt: `Casamento realizado na chácara Sonho Meu Eventos em Piraquara — foto ${i + 1}`,
    categoria: "Casamentos" as const,
  })),
  ...fotos15Anos.map((src, i) => ({
    src,
    alt: `Festa de 15 anos realizada na chácara Sonho Meu Eventos em Piraquara — foto ${i + 1}`,
    categoria: "15 Anos" as const,
  })),
  ...fotosBodas.map((src, i) => ({
    src,
    alt: `Bodas celebradas na chácara Sonho Meu Eventos em Piraquara — foto ${i + 1}`,
    categoria: "Bodas" as const,
  })),
];
