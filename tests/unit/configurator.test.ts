import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import {
  BUSINESS_TYPES,
  COLOUR_MOODS,
  CONFIGURATOR_FEATURES,
  DEFAULT_CONFIGURATOR_STATE,
  TYPICAL_LAUNCH_TIMELINE,
  buildConfiguratorWhatsAppMessage,
  parseConfiguratorParams,
  serializeConfiguratorParams,
  type ConfiguratorState,
} from "@/lib/configurator";

describe("Phase B2: Site Configurator", () => {
  it("exports expected business types, colour moods, features, and launch timeline", () => {
    expect(BUSINESS_TYPES).toHaveLength(7);
    expect(COLOUR_MOODS).toHaveLength(5);
    expect(CONFIGURATOR_FEATURES).toHaveLength(6);
    expect(TYPICAL_LAUNCH_TIMELINE).toContain("2–3 weeks");
  });

  it("parses URLSearchParams with defaults and sanitizes invalid values", () => {
    expect(parseConfiguratorParams(new URLSearchParams())).toEqual(
      DEFAULT_CONFIGURATOR_STATE
    );

    const parsed = parseConfiguratorParams(
      new URLSearchParams(
        "type=cafe&mood=forest&features=menu,booking,menu,unknown&name=Pine%20Cafe&step=3"
      )
    );
    expect(parsed).toEqual({
      businessType: "cafe",
      colourMood: "forest",
      features: ["menu", "booking"],
      businessName: "Pine Cafe",
      step: 3,
    });

    const clearedFeatures = parseConfiguratorParams(
      new URLSearchParams("features=none&step=99&type=bogus&mood=invalid")
    );
    expect(clearedFeatures).toEqual({
      businessType: "homestay",
      colourMood: "terracotta",
      features: [],
      businessName: "",
      step: 1,
    });

    const longName = "A".repeat(80);
    const capped = parseConfiguratorParams(
      new URLSearchParams(`name=\u0007${longName}&step=4`)
    );
    expect(capped.businessName).toHaveLength(60);
    expect(capped.step).toBe(4);
  });

  it("round-trips state cleanly through serializeConfiguratorParams", () => {
    const customState: ConfiguratorState = {
      businessType: "tours",
      colourMood: "ocean",
      features: ["booking", "reviews", "assistant"],
      businessName: "Summit Trail Tours",
      step: 4,
    };

    const query = serializeConfiguratorParams(customState);
    expect(parseConfiguratorParams(new URLSearchParams(query))).toEqual(
      customState
    );

    const emptyFeaturesState: ConfiguratorState = {
      ...customState,
      features: [],
      businessName: "",
    };
    const emptyQuery = serializeConfiguratorParams(emptyFeaturesState);
    expect(emptyQuery).toContain("features=none");
    expect(emptyQuery).not.toContain("name=");
    expect(parseConfiguratorParams(new URLSearchParams(emptyQuery))).toEqual(
      emptyFeaturesState
    );
  });

  it("builds plain-language WhatsApp messages without prices or jargon", () => {
    const msg = buildConfiguratorWhatsAppMessage({
      businessType: "salon",
      colourMood: "plum",
      features: ["booking", "gallery"],
      businessName: "Aura Studio",
      step: 4,
    });

    expect(msg).toContain("Salon / Spa");
    expect(msg).toContain("Aura Studio");
    expect(msg).toContain("Botanical Plum");
    expect(msg).toContain("Booking, Gallery");
    expect(msg).not.toMatch(/(?:₹|\$\d|\bprice\b|\bpricing\b|\baffordable\b)/i);

    const coreOnlyMsg = buildConfiguratorWhatsAppMessage({
      businessType: "other",
      colourMood: "charcoal",
      features: [],
      businessName: "",
      step: 4,
    });
    expect(coreOnlyMsg).toContain("Core website only");
  });

  it("enforces font-size, no-price, no-raw-img, and Suspense rules on configurator files", () => {
    const root = process.cwd();
    const files = [
      path.join(root, "lib", "configurator.ts"),
      path.join(root, "app", "(site)", "start", "page.tsx"),
      path.join(
        root,
        "components",
        "site",
        "configurator",
        "phone-preview.tsx"
      ),
      path.join(
        root,
        "components",
        "site",
        "configurator",
        "site-configurator.tsx"
      ),
    ];

    const priceRegex =
      /(?:₹|\$\d|hourlyRate|projectStartingRate|retainerMonthlyRate|advisoryWeeklyRate|budgetOptions|\baffordable\b|\bpricing\b|\bprice\b)/i;

    for (const filePath of files) {
      const source = fs.readFileSync(filePath, "utf8");
      expect(/\btext-xs\b/.test(source), `text-xs in ${filePath}`).toBe(false);
      expect(
        /\btext-\[\d+(?:\.\d+)?(?:px|rem|em)\]/.test(source),
        `arbitrary font size in ${filePath}`
      ).toBe(false);
      expect(/<img\b/i.test(source), `raw <img> in ${filePath}`).toBe(false);
      expect(priceRegex.test(source), `price token in ${filePath}`).toBe(false);
    }

    const pageSource = fs.readFileSync(files[1], "utf8");
    expect(pageSource).toContain("<Suspense");
    expect(pageSource).toContain("SiteConfigurator");
  });
});
