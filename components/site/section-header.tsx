import type { ReactNode } from "react";
import { cn } from "cn";
import { Reveal } from "@/components/site/reveal";

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  intro?: string;
  as?: "h1" | "h2";
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  as = "h2",
  align = "left",
  action,
  className,
}: SectionHeaderProps) {
  const Heading = as;
  const centered = align === "center";

  const content = (
    <div
      className={cn(
        "flex flex-col gap-3",
        centered
          ? "items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between",
        as === "h1" && "animate-hero-up",
        className
      )}
    >
      <div className={cn("space-y-1.5", centered ? "max-w-2xl" : "max-w-2xl")}>
        {eyebrow && (
          <div className="font-mono text-sm uppercase tracking-widest text-terracotta">
            {eyebrow}
          </div>
        )}
        <Heading
          className={cn(
            "font-display tracking-tight text-foreground text-balance",
            as === "h1"
              ? "text-2xl sm:text-4xl font-extrabold leading-tight"
              : "text-xl md:text-2xl font-bold leading-snug"
          )}
        >
          {title}
        </Heading>
        {intro && (
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed text-pretty">
            {intro}
          </p>
        )}
      </div>

      {action && !centered && <div className="shrink-0">{action}</div>}
    </div>
  );

  if (as === "h1") {
    return content;
  }

  return <Reveal variant="up">{content}</Reveal>;
}
