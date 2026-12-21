import fs from "node:fs";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { HandDrawnUnderline } from "@/components/site/hand-drawn-underline";

function relLuminance(hex: string): number {
  const channels = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(hexA: string, hexB: string): number {
  const la = relLuminance(hexA);
  const lb = relLuminance(hexB);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function collectTsFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectTsFiles(full));
    } else if (entry.isFile() && /\.(?:ts|tsx)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

describe("Phase C1: Visual signature, a11y, 404, performance", () => {
  it("loads Instrument_Serif and Plus_Jakarta_Sans with preload: true and JetBrains_Mono with preload: false", () => {
    const layoutSource = fs.readFileSync(
      path.join(process.cwd(), "app", "layout.tsx"),
      "utf8"
    );
    expect(layoutSource).toContain("Instrument_Serif");
    expect(layoutSource).toContain("--font-serif-accent");
    expect(layoutSource).toContain("instrumentSerif.variable");
    expect(layoutSource).toMatch(/Plus_Jakarta_Sans\([\s\S]*?preload:\s*true/);
    expect(layoutSource).toMatch(/Instrument_Serif\([\s\S]*?preload:\s*true/);
    expect(layoutSource).toMatch(/JetBrains_Mono\([\s\S]*?preload:\s*false/);
  });

  it("renders HandDrawnUnderline with serif accent, children, and aria-hidden SVG stroke", () => {
    const html = renderToStaticMarkup(
      React.createElement(
        HandDrawnUnderline,
        { variant: "double", className: "text-terracotta" },
        "bring you customers"
      )
    );
    expect(html).toContain("bring you customers");
    expect(html).toContain("font-serif");
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain("hand-drawn-stroke");
    expect(html).toContain('pathLength="1"');
  });

  it("includes dark-mode grain, focus-visible outlines, reduced-motion guards, and WCAG AA terracotta contrast", () => {
    const css = fs.readFileSync(
      path.join(process.cwd(), "app", "globals.css"),
      "utf8"
    );

    expect(css).toContain(".dark .app-stage::before");
    expect(css).toContain("prefers-reduced-motion: reduce");
    expect(css).toContain(".hand-drawn-stroke");
    expect(css).toContain(":focus-visible");
    expect(css).toContain("outline: 2px solid var(--ring)");

    const lightMatch = css.match(
      /:root\s*\{[\s\S]*?--theme-bg:\s*(#[0-9A-Fa-f]{6});[\s\S]*?--theme-surface:\s*(#[0-9A-Fa-f]{6});[\s\S]*?--theme-primary-end:\s*(#[0-9A-Fa-f]{6});[\s\S]*?--theme-secondary:\s*(#[0-9A-Fa-f]{6});/
    );
    expect(lightMatch).not.toBeNull();
    const [, lightBg, lightSurface, lightTerracotta, lightSecondary] = lightMatch!;
    expect(contrastRatio(lightTerracotta, lightBg)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(lightTerracotta, lightSurface)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(lightTerracotta, lightSecondary)).toBeGreaterThanOrEqual(4.5);

    const darkMatch = css.match(
      /\.dark\s*\{[\s\S]*?--theme-bg:\s*(#[0-9A-Fa-f]{6});[\s\S]*?--theme-surface:\s*(#[0-9A-Fa-f]{6});[\s\S]*?--theme-primary-end:\s*(#[0-9A-Fa-f]{6});[\s\S]*?--theme-secondary:\s*(#[0-9A-Fa-f]{6});/
    );
    expect(darkMatch).not.toBeNull();
    const [, darkBg, darkSurface, darkTerracotta, darkSecondary] = darkMatch!;
    expect(contrastRatio(darkTerracotta, darkBg)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(darkTerracotta, darkSurface)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(darkTerracotta, darkSecondary)).toBeGreaterThanOrEqual(4.5);
  });

  it("provides a skip-to-content link in site layout and aria-live status regions without ring-0 on public forms", () => {
    const siteLayout = fs.readFileSync(
      path.join(process.cwd(), "app", "(site)", "layout.tsx"),
      "utf8"
    );
    expect(siteLayout).toContain('href="#main-content"');
    expect(siteLayout).toContain('id="main-content"');

    const formFiles = [
      path.join(process.cwd(), "components", "site", "contact-form.tsx"),
      path.join(process.cwd(), "components", "site", "health-check-form.tsx"),
      path.join(process.cwd(), "components", "site", "footer.tsx"),
    ];
    for (const file of formFiles) {
      const src = fs.readFileSync(file, "utf8");
      expect(src, `${file} missing aria-live="polite"`).toContain(
        'aria-live="polite"'
      );
      expect(src, `${file} still has focus-visible:ring-0`).not.toContain(
        "focus-visible:ring-0"
      );
    }
  });

  it("renders a playful trekking 404 page with HandDrawnUnderline and helpful links", () => {
    const notFound = fs.readFileSync(
      path.join(process.cwd(), "app", "not-found.tsx"),
      "utf8"
    );
    expect(notFound).toContain("went trekking");
    expect(notFound).toContain("HandDrawnUnderline");
    expect(notFound).toContain("WhatsAppButton");
    expect(notFound).toContain('href="/"');
    expect(notFound).toContain('href="/projects"');
    expect(notFound).toContain('href="/start"');
    expect(notFound).toContain('href="/check"');
    expect(notFound).not.toMatch(/\btext-xs\b/);
  });

  it("sets fetchPriority for LCP images and excludes recharts from all public bundles", () => {
    const root = process.cwd();
    const deviceFrames = fs.readFileSync(
      path.join(root, "components", "site", "device-frames.tsx"),
      "utf8"
    );
    const splitSection = fs.readFileSync(
      path.join(root, "components", "site", "split-section.tsx"),
      "utf8"
    );
    expect(deviceFrames).toContain('fetchPriority={shouldPreload ? "high" : undefined}');
    expect(splitSection).toContain('fetchPriority={preload ? "high" : undefined}');

    const publicFiles = [
      path.join(root, "app", "layout.tsx"),
      path.join(root, "app", "not-found.tsx"),
      ...collectTsFiles(path.join(root, "app", "(site)")),
      ...collectTsFiles(path.join(root, "components", "site")),
    ];

    for (const file of publicFiles) {
      const src = fs.readFileSync(file, "utf8");
      expect(src, `${file} imports recharts`).not.toContain("recharts");
      expect(src, `${file} imports ui/chart`).not.toContain("components/ui/chart");
    }
  });
});
