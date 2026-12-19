"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { useTheme } from "next-themes";
import {
  BookOpen,
  Columns3,
  Diamond,
  Grid3X3,
  Layers,
  Moon,
  Radar,
  Scissors,
  Sparkles,
  Sun,
  Sunrise,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";
import {
  toggleThemeWithTransition,
  type ThemeTransitionEffect,
} from "@/lib/theme-transition";
import { IconBadge } from "@/components/site/service-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const emptySubscribe = () => () => {};

interface EffectOption {
  id: Exclude<ThemeTransitionEffect, "ripple">;
  number: string;
  name: string;
  recommended?: boolean;
  description: string;
  icon: LucideIcon;
}

const THEME_EFFECTS: EffectOption[] = [
  {
    id: "diagonal-curtain",
    number: "01",
    name: "Terracotta Diagonal Curtain Wipe",
    recommended: true,
    description:
      "An angled slash sweeps diagonally across the viewport with a glowing terracotta leading edge.",
    icon: Sparkles,
  },
  {
    id: "venetian-blinds",
    number: "02",
    name: "Architectural Venetian Blinds",
    description:
      "Eight vertical louvers stagger open one after another to uncover the new theme underneath.",
    icon: Columns3,
  },
  {
    id: "horizon-sweep",
    number: "03",
    name: "Horizon Sunrise / Dusk Sweep",
    description:
      "Sweeps upward with a warm terracotta sunrise glow for light mode and downward like dusk for dark.",
    icon: Sunrise,
  },
  {
    id: "artboard-push",
    number: "04",
    name: "Studio Artboard Depth Push",
    description:
      "Recedes and blurs the outgoing theme slightly while sliding the incoming theme across like an artboard.",
    icon: Layers,
  },
  {
    id: "split-shutter",
    number: "05",
    name: "Split-Shutter Reveal",
    description:
      "Flashes a crisp terracotta seam down the center and parts twin studio shutters outward left and right.",
    icon: Scissors,
  },
  {
    id: "pixel-mosaic",
    number: "06",
    name: "Pixel Mosaic Dissolve",
    description:
      "Breaks the outgoing theme into 60 geometric tiles that pop away in a staggered wave from your cursor.",
    icon: Grid3X3,
  },
  {
    id: "iris-diamond",
    number: "07",
    name: "Rotating Diamond Aperture",
    description:
      "Opens a crisp terracotta diamond ring from the center while expanding and rotating across the screen.",
    icon: Diamond,
  },
  {
    id: "spotlight-sweep",
    number: "08",
    name: "Radar / Lighthouse Sweep",
    description:
      "Sweeps a glowing terracotta beam clockwise around the screen like a lighthouse unveiling the new theme.",
    icon: Radar,
  },
  {
    id: "glitch-slice",
    number: "09",
    name: "Cyber Glitch Slice",
    description:
      "Slices the outgoing screen into 7 horizontal strips that snap and slide apart with terracotta streaks.",
    icon: Zap,
  },
  {
    id: "book-page-turn",
    number: "10",
    name: "3D Studio Page Flip",
    description:
      "Flips the incoming theme across the screen in 3D perspective like turning a studio print sheet.",
    icon: BookOpen,
  },
];

export function ThemeEffectsPlayground({ preview }: { preview: ReactNode }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [lastEffect, setLastEffect] = useState<string>("None yet");
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = !mounted || resolvedTheme === "dark";
  const nextTheme = isDark ? "light" : "dark";
  const actionLabel = isDark ? "Switch to Light Mode" : "Switch to Dark Mode";

  return (
    <div className="space-y-8 md:space-y-10">
      {/* Status Bar */}
      <Card className="gap-4 ring-0 rounded-3xl bento-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="font-mono text-sm uppercase tracking-widest text-terracotta">
            Theme Effects Sandbox
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Test Dark / Light Switch Animations
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Click any of the 10 buttons below to toggle between dark and light
            mode with that animation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Badge
            variant="outline"
            className="h-auto px-3.5 py-1.5 rounded-full bg-secondary border-border text-foreground text-sm font-medium gap-2"
          >
            {isDark ? (
              <Moon className="size-4 text-terracotta" aria-hidden="true" />
            ) : (
              <Sun className="size-4 text-terracotta" aria-hidden="true" />
            )}
            <span>Current: {isDark ? "Dark Mode" : "Light Mode"}</span>
          </Badge>
          <Badge
            variant="outline"
            className="h-auto px-3.5 py-1.5 rounded-full bg-terracotta/12 border-terracotta/25 text-terracotta text-sm font-medium"
          >
            Last tested: {lastEffect}
          </Badge>
        </div>
      </Card>

      {/* 5 Effect Buttons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {THEME_EFFECTS.map((effect) => {
          const Icon = effect.icon;
          const isActive = lastEffect === effect.name;

          return (
            <Card
              key={effect.id}
              className={cn(
                "h-full gap-4 ring-0 p-5 sm:p-6 rounded-2xl bento-card bento-card-interactive flex flex-col justify-between",
                isActive && "border-terracotta/60"
              )}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <IconBadge icon={Icon} size="md" />
                  <div className="flex items-center gap-2">
                    {effect.recommended && (
                      <Badge
                        variant="secondary"
                        className="h-auto px-2.5 py-0.5 rounded-full bg-terracotta/12 text-terracotta text-sm font-medium"
                      >
                        Recommended
                      </Badge>
                    )}
                    <span className="font-mono text-sm text-muted-foreground">
                      {effect.number}
                    </span>
                  </div>
                </div>

                <h2 className="font-display text-lg font-bold text-foreground leading-snug">
                  {effect.name}
                </h2>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {effect.description}
                </p>
              </div>

              <Button
                type="button"
                size="lg"
                onClick={(e) => {
                  setLastEffect(effect.name);
                  toggleThemeWithTransition(nextTheme, setTheme, e, effect.id);
                }}
                className="w-full h-auto py-3 px-4 rounded-xl text-sm font-semibold gap-2 cursor-pointer"
              >
                {isDark ? (
                  <Sun className="size-4" aria-hidden="true" />
                ) : (
                  <Moon className="size-4" aria-hidden="true" />
                )}
                <span>{actionLabel}</span>
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Live Preview Surface */}
      <Card className="gap-6 ring-0 rounded-3xl bento-card p-5 sm:p-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="font-mono text-sm uppercase tracking-widest text-terracotta">
              Live Surface Preview
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground leading-snug">
              See Mist &amp; Terracotta surfaces react in real time
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              This preview combines your theme-aware SVG hero graphic, surface
              cards, borders, and terracotta accents so you can judge how clean
              each transition feels across the whole page.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-2xl bg-secondary border border-border p-3.5">
                <div className="font-mono text-sm text-terracotta">Surface</div>
                <div className="text-sm font-semibold text-foreground mt-0.5">
                  {isDark ? "#15181B" : "#FFFFFF"}
                </div>
              </div>
              <div className="rounded-2xl bg-secondary border border-border p-3.5">
                <div className="font-mono text-sm text-terracotta">Accent</div>
                <div className="text-sm font-semibold text-foreground mt-0.5">
                  {isDark ? "#E08A66" : "#B4532F"}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">{preview}</div>
        </div>
      </Card>
    </div>
  );
}
