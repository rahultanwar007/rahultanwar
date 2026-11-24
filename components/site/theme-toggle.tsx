"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "cn";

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
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle Dark or Light Theme"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "w-8 h-8 md:w-9 md:h-9 rounded-xl bg-secondary hover:bg-muted border-border text-foreground transition active:scale-95",
        className
      )}
    >
      {isDark ? (
        <Sun className="size-4 text-primary" aria-hidden="true" />
      ) : (
        <Moon className="size-4 text-primary" aria-hidden="true" />
      )}
    </Button>
  );
}
