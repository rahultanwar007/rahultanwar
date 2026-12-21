import fs from "node:fs";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { HeroStory } from "@/components/site/hero-story";

describe("Phase B3: HeroStory", () => {
  it("renders a single theme-aware inline SVG Server Component with accessible title and description", () => {
    const filePath = path.join(
      process.cwd(),
      "components",
      "site",
      "hero-story.tsx"
    );
    const source = fs.readFileSync(filePath, "utf8");

    expect(source).not.toMatch(/["']use client["']/);
    expect(source).not.toContain("ClickGrow");
    expect(source).not.toMatch(/hero-light|hero-dark/);
    expect(source).not.toMatch(/\btext-xs\b/);
    expect(source).not.toMatch(/\btext-\[\d+(?:\.\d+)?(?:px|rem|em)\]/);

    const html = renderToStaticMarkup(React.createElement(HeroStory));
    expect(html).toContain("<svg");
    expect(html).not.toContain("<img");
    expect(html).toContain('role="img"');
    expect(html).toContain('aria-labelledby="hero-story-title hero-story-desc"');
    expect(html).toContain('<title id="hero-story-title">');
    expect(html).toContain('<desc id="hero-story-desc">');
    expect(html).toContain('viewBox="40 60 1560 1040"');

    // Theme CSS variables for single-asset light & dark mode support
    for (const token of [
      "var(--theme-surface)",
      "var(--theme-primary-end)",
      "var(--theme-fg)",
      "var(--theme-border)",
    ]) {
      expect(html).toContain(token);
    }

    // Animated story classes
    for (const cls of [
      "hero-story-query",
      "hero-story-result",
      "hero-story-phone-content",
      "hero-story-wa-card",
    ]) {
      expect(html).toContain(cls);
    }
  });

  it("defines 7s keyframes and reduced-motion final-frame overrides in app/globals.css", () => {
    const css = fs.readFileSync(
      path.join(process.cwd(), "app", "globals.css"),
      "utf8"
    );

    expect(css).toContain("--hero-story-duration: 7s;");
    expect(css).toContain("@keyframes heroStoryQuery");
    expect(css).toContain("@keyframes heroStoryResult");
    expect(css).toContain("@keyframes heroStoryPhoneContent");
    expect(css).toContain("@keyframes heroStoryWaCard");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
    expect(css).toContain("clip-path: none !important;");
  });

  it("replaces HeroIllustration on Home while preserving HeroIllustration for /theme-effects", () => {
    const homeSource = fs.readFileSync(
      path.join(process.cwd(), "app", "(site)", "page.tsx"),
      "utf8"
    );
    const themeEffectsSource = fs.readFileSync(
      path.join(process.cwd(), "app", "(site)", "theme-effects", "page.tsx"),
      "utf8"
    );
    const illustrationPath = path.join(
      process.cwd(),
      "components",
      "site",
      "hero-illustration.tsx"
    );

    expect(homeSource).toContain("HeroStory");
    expect(homeSource).not.toContain("HeroIllustration");
    expect(fs.existsSync(illustrationPath)).toBe(true);
    expect(themeEffectsSource).toContain("HeroIllustration");
  });
});
