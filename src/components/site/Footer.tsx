import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { menu, site, whatsappLink } from "@/config/site";
import { Logo } from "./Logo";
import weberLogo from "@/assets/weber-logo.png.asset.json";

export function Footer() {
  return (
    <footer className="border-t border-border bg-champagne/60">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-20 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-10">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-relaxed font-light text-muted-foreground">
            Chácara especializada em casamentos, festas de 15 anos e bodas em {site.cidade} —{" "}
            {site.estado}. Estrutura completa para transformar momentos especiais em experiências
            inesquecíveis.
          </p>
          <span className="gold-line mt-8" />
        </div>

        <div>
          <h3 className="text-[0.65rem] tracking-[0.3em] text-gold-deep uppercase">Navegação</h3>
          <ul className="mt-6 space-y-3">
            {menu.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm font-light text-muted-foreground transition-colors hover:text-gold-deep"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[0.65rem] tracking-[0.3em] text-gold-deep uppercase">Contato</h3>
          <ul className="mt-6 space-y-4 text-sm font-light text-muted-foreground">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{site.endereco}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a
                href={`tel:${site.telefone.replace(/\D/g, "")}`}
                className="transition-colors hover:text-gold-deep"
              >
                {site.telefone}
              </a>
            </li>
            <li className="flex items-start gap-3">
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
            <li className="flex items-start gap-3">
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
            <li className="flex items-start gap-3">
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
        </div>
      </div>

      <div className="hairline">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-6 py-6 text-center lg:flex-row lg:px-10">
          <p className="text-xs font-light text-muted-foreground">
            © {new Date().getFullYear()} {site.nome}. Todos os direitos reservados.
          </p>
          <a
            href="https://weberdeveloper.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 opacity-80 transition-opacity hover:opacity-100"
            aria-label="Site desenvolvido por Weber Developer"
          >
            <span className="text-[0.6rem] tracking-[0.3em] text-muted-foreground uppercase">
              Desenvolvido por
            </span>
            <img src={weberLogo.url} alt="Weber Developer" className="h-5 w-auto" />
          </a>
        </div>
      </div>
    </footer>
  );
}
