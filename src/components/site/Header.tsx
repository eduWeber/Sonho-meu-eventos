import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { menu } from "@/config/site";
import { Logo } from "./Logo";
import { useQuote } from "./QuoteProvider";

const HERO_ROUTES = ["/", "/casamentos", "/15-anos", "/bodas", "/o-espaco"];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { openQuote } = useQuote();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const solid = scrolled || !HERO_ROUTES.includes(pathname);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700",
        solid
          ? "border-b border-border/70 bg-background/92 backdrop-blur-md"
          : "border-b border-white/10 bg-transparent",
      )}
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 lg:grid-cols-[auto_1fr_auto] lg:px-10">
        <Link to="/" aria-label="Sonho Meu Eventos — Início" className="min-w-0">
          <Logo light={!solid} />
        </Link>

        <nav className="hidden items-center justify-center gap-8 lg:flex">
          {menu.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "relative text-[0.7rem] tracking-[0.2em] uppercase transition-colors duration-300",
                solid ? "text-foreground/70 hover:text-gold-deep" : "text-white/85 hover:text-white",
                "after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100",
              )}
              activeProps={{ "data-current": "true" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-3">
          <button
            onClick={openQuote}
            className={cn(
              "btn-base hidden lg:inline-flex",
              solid ? "btn-gold" : "btn-outline-light",
            )}
          >
            Solicitar orçamento
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className={cn(
              "grid h-11 w-11 shrink-0 place-items-center transition-colors lg:hidden",
              solid || open ? "text-foreground" : "text-white",
            )}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        className={cn(
          "overflow-hidden border-t border-border/60 bg-background transition-[max-height,opacity] duration-500 lg:hidden",
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="flex flex-col px-6 py-6">
          {menu.map((item, i) => (
            <Link
              key={item.to}
              to={item.to}
              style={{ transitionDelay: `${i * 40}ms` }}
              className="border-b border-border/60 py-4 font-display text-2xl font-light text-foreground transition-colors hover:text-gold-deep"
            >
              {item.label}
            </Link>
          ))}
          <button onClick={openQuote} className="btn-base btn-gold mt-7 w-full">
            Solicitar orçamento
          </button>
        </nav>
      </div>
    </header>
  );
}
