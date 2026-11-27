import Image from "next/image";
import { cn } from "cn";
import {
  BRAND_LOGO_URL,
  BRAND_LOGO_WIDTH,
  BRAND_LOGO_HEIGHT,
} from "@/lib/brand";

const SIZE_CLASSES = {
  sm: "h-7 w-[84px] md:h-8 md:w-[96px]",
  md: "h-9 w-[108px] md:h-11 md:w-[132px]",
} as const;

/**
 * Renders the primary TNWR / Rahul Tanwar brand wordmark via Next.js Image
 * Optimization (`/_next/image`) with optional SSR `<link rel="preload">`.
 * Wraps with a dark obsidian pill in Studio Light mode so white metallic strokes
 * preserve crisp contrast across both themes.
 */
export function BrandLogo({
  size = "md",
  preload = false,
  className,
}: {
  size?: keyof typeof SIZE_CLASSES;
  preload?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-xl px-2.5 py-1 bg-[var(--theme-dark-bg)] border border-[var(--theme-dark-border)] shadow-xs dark:bg-transparent dark:border-transparent dark:p-0 dark:shadow-none transition-opacity group-hover:opacity-90",
        className
      )}
    >
      <Image
        src={BRAND_LOGO_URL}
        alt="TNWR — Rahul Tanwar"
        width={BRAND_LOGO_WIDTH}
        height={BRAND_LOGO_HEIGHT}
        quality={90}
        preload={preload}
        sizes="(max-width: 768px) 112px, 144px"
        className={cn("object-contain select-none", SIZE_CLASSES[size])}
      />
    </span>
  );
}
