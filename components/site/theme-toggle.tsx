"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "cn";
import { toggleThemeWithTransition } from "@/lib/theme-transition";

const emptySubscribe = () => () => {};

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = !mounted || resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={(e) =>
        toggleThemeWithTransition(isDark ? "light" : "dark", setTheme, e)
      }
      aria-label="Toggle Dark or Light Theme"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "w-8 h-8 md:w-9 md:h-9 rounded-xl bg-secondary hover:bg-muted border-border hover:border-terracotta/50 text-foreground transition active:scale-95 overflow-hidden",
        className
      )}
    >
      <span className="relative size-4" aria-hidden="true">
        <Sun
          className={cn(
            "absolute inset-0 size-4 text-primary theme-toggle-icon transition-all duration-500 ease-out",
            isDark
              ? "rotate-0 scale-100 opacity-100"
              : "-rotate-90 scale-0 opacity-0"
          )}
        />
        <Moon
          className={cn(
            "absolute inset-0 size-4 text-primary theme-toggle-icon transition-all duration-500 ease-out",
            isDark
              ? "rotate-90 scale-0 opacity-0"
              : "rotate-0 scale-100 opacity-100"
          )}
        />
      </span>
    </Button>
  );
}
