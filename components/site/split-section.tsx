import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "cn";

export interface SplitSectionProps {
  reverse?: boolean;
  visual: ReactNode;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  visualClassName?: string;
}

export function SplitSection({
  reverse = false,
  visual,
  children,
  className,
  contentClassName,
  visualClassName,
}: SplitSectionProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center",
        className
      )}
    >
      <div
        className={cn(
          "lg:col-span-6 space-y-4",
          reverse && "lg:order-2",
          contentClassName
        )}
      >
        {children}
      </div>
      <div
        className={cn(
          "lg:col-span-6",
          reverse && "lg:order-1",
          visualClassName
        )}
      >
        {visual}
      </div>
    </div>
  );
}

const THEMED_SVG_RE = /^\/images\/(service-[a-z-]+|about-founder)\.svg$/;

export function getLightSvgVariant(src: string): string | null {
  return THEMED_SVG_RE.test(src) ? src.replace(/\.svg$/, "-light.svg") : null;
}

export interface ThemedCoverImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  preload?: boolean;
  loading?: "eager" | "lazy";
  unoptimized?: boolean;
  className?: string;
}

/** Renders light/dark SVG pairs automatically for themed /images/*.svg illustrations. */
export function ThemedCoverImage({
  src,
  alt,
  width,
  height,
  sizes,
  preload = false,
  loading,
  unoptimized = false,
  className,
}: ThemedCoverImageProps) {
  const lightSrc = getLightSvgVariant(src);

  if (lightSrc) {
    const resolvedLoading = preload ? "eager" : (loading ?? "lazy");
    return (
      <>
        <Image
          src={lightSrc}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          unoptimized
          loading={resolvedLoading}
          fetchPriority={preload ? "high" : undefined}
          className={cn(className, "block dark:hidden")}
        />
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          unoptimized
          loading={resolvedLoading}
          fetchPriority={preload ? "high" : undefined}
          className={cn(className, "hidden dark:block")}
        />
      </>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      loading={preload ? "eager" : (loading ?? "lazy")}
      fetchPriority={preload ? "high" : undefined}
      unoptimized={unoptimized}
      className={className}
    />
  );
}

export interface IllustrationCardProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  preload?: boolean;
  className?: string;
  imageClassName?: string;
}

export function IllustrationCard({
  src,
  alt,
  width = 800,
  height = 600,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority = false,
  preload = false,
  className,
  imageClassName,
}: IllustrationCardProps) {
  const shouldPreload = Boolean(preload || priority);

  return (
    <div
      className={cn(
        "rounded-2xl bento-card overflow-hidden p-2 sm:p-3",
        className
      )}
    >
      <ThemedCoverImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        preload={shouldPreload}
        className={cn("w-full h-auto rounded-xl block", imageClassName)}
      />
    </div>
  );
}
