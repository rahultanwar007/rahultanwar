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
 * Inverts luminance (while rotating hue 180deg) in light mode so white
 * metallic strokes become deep obsidian while keeping the indigo brand accent.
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
    <Image
      src={BRAND_LOGO_URL}
      alt="TNWR — Rahul Tanwar"
      width={BRAND_LOGO_WIDTH}
      height={BRAND_LOGO_HEIGHT}
      quality={90}
      preload={preload}
      sizes="(max-width: 768px) 112px, 144px"
      className={cn(
        "object-contain select-none transition-opacity group-hover:opacity-85 [filter:invert(1)_hue-rotate(180deg)_brightness(0.9)_contrast(1.15)_saturate(1.35)] dark:[filter:none]",
        SIZE_CLASSES[size],
        className
      )}
    />
  );
}
