import type { ReactNode } from "react";
import { cn } from "cn";

export type HandDrawnUnderlineVariant = "curve" | "double" | "swoosh";

export interface HandDrawnUnderlineProps {
  children?: ReactNode;
  variant?: HandDrawnUnderlineVariant;
  serif?: boolean;
  className?: string;
  strokeClassName?: string;
}

const UNDERLINE_PATHS: Record<HandDrawnUnderlineVariant, readonly string[]> = {
  curve: ["M3 9C58 2.5 154 1.5 237 7.5"],
  double: ["M3 7.5C64 2.5 158 2 237 6", "M14 10.5C78 7 156 6.5 224 9.5"],
  swoosh: ["M3 8.5C52 3 118 11 174 5.5C204 2.5 224 4.5 237 7"],
};

export function HandDrawnUnderline({
  children,
  variant = "curve",
  serif = true,
  className,
  strokeClassName,
}: HandDrawnUnderlineProps) {
  const paths = UNDERLINE_PATHS[variant];

  return (
    <span
      className={cn(
        "relative inline-block",
        serif && "font-serif italic font-normal tracking-normal",
        className
      )}
    >
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 240 12"
        fill="none"
        preserveAspectRatio="none"
        className={cn(
          "pointer-events-none absolute -bottom-1.5 left-0 w-full h-2.5 text-terracotta/70",
          strokeClassName
        )}
      >
        {paths.map((d, index) => (
          <path
            key={d}
            d={d}
            pathLength={1}
            stroke="currentColor"
            strokeWidth={index === 0 ? 3.2 : 2.2}
            strokeLinecap="round"
            className="hand-drawn-stroke"
          />
        ))}
      </svg>
    </span>
  );
}
