import { cn } from "@/lib/utils";
import logoUrl from "@/assets/logo-sm.webp";

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <img
        src={logoUrl}
        alt="Sonho Meu Eventos"
        className={cn(
          "h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14",
          light && "brightness-125",
        )}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.35rem] font-light tracking-[0.18em] uppercase sm:text-[1.5rem]",
            light ? "text-white" : "text-foreground",
          )}
        >
          Sonho Meu
        </span>
        <span
          className={cn(
            "mt-1 text-[0.55rem] tracking-[0.5em] uppercase",
            light ? "text-white/70" : "text-gold-deep",
          )}
        >
          Eventos
        </span>
      </span>
    </span>
  );
}
