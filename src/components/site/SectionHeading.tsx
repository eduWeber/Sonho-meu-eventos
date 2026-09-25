import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <span className={cn("eyebrow", light && "text-gold-soft")}>{eyebrow}</span>
      ) : null}
      <span className="gold-line" />
      <Tag
        className={cn(
          "max-w-3xl text-[clamp(2rem,5vw,3.6rem)] leading-[1.08]",
          light ? "text-white" : "text-foreground",
        )}
      >
        {title}
      </Tag>
      {subtitle ? (
        <p
          className={cn(
            "max-w-2xl text-[0.98rem] leading-relaxed font-light",
            light ? "text-white/80" : "text-muted-foreground",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
