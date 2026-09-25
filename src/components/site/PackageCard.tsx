import type { Pacote } from "@/config/site";

const tiers = ["prata", "ouro", "diamante"] as const;

type Tier = (typeof tiers)[number];

function getTier(index: number): Tier {
  return tiers[index] ?? "prata";
}

interface PackageCardProps {
  pacote: Pacote;
  index: number;
  onSelect: (nome: string) => void;
}

export function PackageCard({ pacote, index, onSelect }: PackageCardProps) {
  const tier = getTier(index);

  const theme: Record<
    Tier,
    {
      border: string;
      header: string;
      headerText: string;
      badge: string;
      icon: string;
      line: string;
      button: string;
      shadow: string;
    }
  > = {
    prata: {
      border: "bg-gradient-to-br from-[oklch(0.85_0.005_80)] via-[oklch(0.64_0.008_80)] to-[oklch(0.85_0.005_80)]",
      header: "bg-gradient-silver",
      headerText: "text-white",
      badge: "bg-white/90 shadow-[0_0_0_2px_oklch(0.55_0.006_70/0.25)]",
      icon: "bg-[oklch(0.62_0.008_80)]",
      line: "bg-gradient-silver",
      button:
        "border border-[oklch(0.78_0.005_80)] text-foreground hover:bg-[oklch(0.97_0.004_85)] hover:border-[oklch(0.62_0.006_80)]",
      shadow: "shadow-[0_20px_55px_-32px_oklch(0.55_0.006_70/0.45)]",
    },
    ouro: {
      border: "bg-gradient-to-br from-[oklch(0.86_0.05_82)] via-[oklch(0.68_0.075_82)] to-[oklch(0.86_0.05_82)]",
      header: "bg-gradient-gold",
      headerText: "text-white",
      badge: "bg-white shadow-[0_0_0_2px_oklch(0.74_0.07_82/0.35)]",
      icon: "bg-gold",
      line: "bg-gradient-gold",
      button: "btn-gold",
      shadow: "shadow-[0_24px_60px_-34px_oklch(0.63_0.07_76/0.65)]",
    },
    diamante: {
      border: "bg-gradient-to-br from-[oklch(1_0_0)] via-[oklch(0.82_0.04_88)] via-40% via-[oklch(0.96_0.012_88)] via-75% to-[oklch(1_0_0)]",
      header: "bg-gradient-diamond",
      headerText: "text-[oklch(0.35_0.02_82)]",
      badge: "bg-white shadow-[0_0_0_2px_oklch(0.74_0.04_82/0.3)]",
      icon: "bg-gold",
      line: "bg-gradient-gold",
      button:
        "border border-gold/50 text-foreground hover:bg-champagne/60 hover:border-gold",
      shadow: "shadow-[0_20px_55px_-32px_oklch(0.55_0.03_70/0.4)]",
    },
  };

  const t = theme[tier];

  return (
    <article
      className={`
        group relative flex h-full flex-col overflow-hidden rounded-[var(--radius)]
        p-[3px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
        hover:-translate-y-2 ${t.shadow}
        ${tier === "ouro" ? "scale-[1.02]" : ""}
        ${t.border}
      `}
    >
      {/* Hover light sweep */}
      <div
        className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 transition-all duration-1000 group-hover:translate-x-full group-hover:opacity-100"
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full flex-col bg-white">
        {/* Colored header band */}
        <div className={`${t.header} px-9 pt-8 pb-6 lg:px-11`}>
          <div className="flex items-center justify-between gap-4">
            <span className={`eyebrow ${t.headerText} opacity-90`}>{pacote.destaque}</span>
            <span
              className={`
                inline-flex h-10 w-10 items-center justify-center rounded-full
                ${t.badge}
              `}
              aria-hidden="true"
            >
              {tier === "prata" && (
                <span className={`h-3.5 w-3.5 rounded-full ${t.icon}`} />
              )}
              {tier === "ouro" && (
                <span className={`h-3.5 w-3.5 rounded-full ${t.icon}`} />
              )}
              {tier === "diamante" && (
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4 text-gold-deep"
                >
                  <path d="M12 2L4 10l8 12 8-12-8-8z" />
                </svg>
              )}
            </span>
          </div>
          <h3 className={`mt-4 font-display text-3xl font-light ${t.headerText}`}>
            {pacote.nome}
          </h3>
        </div>

        <div className="flex h-full flex-col px-9 pb-9 pt-6 lg:px-11 lg:pb-11">
          <span className={`block h-px w-14 ${t.line}`} />
          <p className="mt-5 text-sm leading-relaxed font-light text-muted-foreground">
            {pacote.descricao}
          </p>
          <ul className="mt-7 flex-1 space-y-3">
            {pacote.itens.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm font-light text-foreground/80"
              >
                <span className="mt-2.5 h-px w-3 shrink-0 bg-gold" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 font-display text-2xl font-light text-gold-deep">
            {pacote.preco ?? "Sob consulta"}
          </p>
          <button
            onClick={() => onSelect(pacote.nome)}
            className={`btn-base mt-6 w-full ${t.button}`}
          >
            Solicitar orçamento
          </button>
        </div>
      </div>
    </article>
  );
}
