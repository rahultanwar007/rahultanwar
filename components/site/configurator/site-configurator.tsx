"use client";

import { useCallback, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  CalendarCheck,
  Check,
  Coffee,
  Compass,
  Home,
  Image as ImageIcon,
  ListChecks,
  RotateCcw,
  Scissors,
  ShoppingBag,
  Sparkles,
  Star,
  Stethoscope,
} from "lucide-react";
import { cn } from "cn";
import {
  BUSINESS_TYPES,
  type BusinessTypeId,
  COLOUR_MOODS,
  type ColourMoodId,
  CONFIGURATOR_FEATURES,
  type ConfiguratorState,
  type ConfiguratorStep,
  DEFAULT_CONFIGURATOR_STATE,
  type FeatureId,
  TYPICAL_LAUNCH_TIMELINE,
  buildConfiguratorWhatsAppMessage,
  getBusinessTypeOption,
  getColourMoodOption,
  parseConfiguratorParams,
  serializeConfiguratorParams,
} from "@/lib/configurator";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { CopyLinkButton } from "@/components/site/copy-link-button";
import { ConfiguratorPhonePreview } from "@/components/site/configurator/phone-preview";
import { recordConfiguratorLeadAction } from "@/lib/actions/configurator";

const STEP_LABELS: readonly { step: ConfiguratorStep; label: string }[] = [
  { step: 1, label: "Business" },
  { step: 2, label: "Mood" },
  { step: 3, label: "Features" },
  { step: 4, label: "Launch" },
];

const BUSINESS_ICONS: Record<BusinessTypeId, typeof Home> = {
  homestay: Home,
  cafe: Coffee,
  salon: Scissors,
  clinic: Stethoscope,
  shop: ShoppingBag,
  tours: Compass,
  other: Briefcase,
};

const FEATURE_ICONS: Record<FeatureId, typeof CalendarCheck> = {
  booking: CalendarCheck,
  menu: ListChecks,
  gallery: ImageIcon,
  reviews: Star,
  assistant: Sparkles,
  blog: BookOpen,
};

export function SiteConfigurator() {
  const pathname = usePathname() || "/start";
  const searchParams = useSearchParams();
  const [state, setState] = useState<ConfiguratorState>(() =>
    parseConfiguratorParams(searchParams)
  );

  const updateState = useCallback(
    (updater: (prev: ConfiguratorState) => ConfiguratorState) => {
      setState((prev) => {
        const next = updater(prev);
        const query = serializeConfiguratorParams(next);
        if (typeof window !== "undefined") {
          window.history.replaceState(null, "", `${pathname}?${query}`);
        }
        return next;
      });
    },
    [pathname]
  );

  const setStep = (step: ConfiguratorStep) => {
    updateState((prev) => ({ ...prev, step }));
  };

  const selectBusinessType = (businessType: BusinessTypeId) => {
    updateState((prev) => ({ ...prev, businessType }));
  };

  const selectColourMood = (colourMood: ColourMoodId) => {
    updateState((prev) => ({ ...prev, colourMood }));
  };

  const toggleFeature = (featureId: FeatureId) => {
    updateState((prev) => {
      const exists = prev.features.includes(featureId);
      const features = exists
        ? prev.features.filter((id) => id !== featureId)
        : [...prev.features, featureId];
      return { ...prev, features };
    });
  };

  const setBusinessName = (businessName: string) => {
    updateState((prev) => ({
      ...prev,
      businessName: businessName.slice(0, 60),
    }));
  };

  const handleReset = () => {
    updateState(() => ({ ...DEFAULT_CONFIGURATOR_STATE }));
  };

  const selectedBusiness = getBusinessTypeOption(state.businessType);
  const selectedMood = getColourMoodOption(state.colourMood);
  const selectedFeatureLabels = CONFIGURATOR_FEATURES.filter((f) =>
    state.features.includes(f.id)
  ).map((f) => f.label);
  const whatsappMessage = buildConfiguratorWhatsAppMessage(state);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
      {/* Left: 4-Step Wizard */}
      <div className="lg:col-span-7 space-y-6">
        {/* Stepper Bar */}
        <nav aria-label="Website planner steps">
          <ol className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {STEP_LABELS.map(({ step, label }) => {
              const active = state.step === step;
              const completed = state.step > step;

              return (
                <li key={step}>
                  <button
                    type="button"
                    onClick={() => setStep(step)}
                    aria-current={active ? "step" : undefined}
                    className={cn(
                      "w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-left text-sm font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                      active
                        ? "bg-primary text-primary-foreground border-primary shadow-sm"
                        : completed
                          ? "bg-secondary text-foreground border-primary/40 hover:border-primary"
                          : "bg-card text-muted-foreground border-border hover:text-foreground"
                    )}
                  >
                    <span className="truncate">
                      {step}. {label}
                    </span>
                    {completed && (
                      <Check
                        className="w-4 h-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Active Step Card */}
        <Card className="gap-0 ring-0 rounded-3xl bento-card p-5 sm:p-7 space-y-6">
          {state.step === 1 && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                  What kind of business do you run?
                </h2>
                <p className="text-sm text-muted-foreground">
                  Pick the closest match to tailor your live phone preview.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BUSINESS_TYPES.map((option) => {
                  const Icon = BUSINESS_ICONS[option.id];
                  const selected = state.businessType === option.id;

                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => selectBusinessType(option.id)}
                      className={cn(
                        "flex items-start gap-3 p-4 rounded-2xl border text-left transition-all motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        selected
                          ? "bg-primary/10 border-primary shadow-sm"
                          : "bg-background/60 border-border hover:border-primary/40"
                      )}
                    >
                      <div
                        className={cn(
                          "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
                          selected
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-primary"
                        )}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <div className="font-display text-base font-bold text-foreground">
                          {option.label}
                        </div>
                        <p className="text-sm text-muted-foreground leading-snug">
                          {option.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {state.step === 2 && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                  Choose a colour mood
                </h2>
                <p className="text-sm text-muted-foreground">
                  Watch the phone preview update right away.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COLOUR_MOODS.map((mood) => {
                  const selected = state.colourMood === mood.id;

                  return (
                    <button
                      key={mood.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => selectColourMood(mood.id)}
                      className={cn(
                        "flex items-center justify-between gap-3 p-4 rounded-2xl border text-left transition-all motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        selected
                          ? "bg-primary/10 border-primary shadow-sm"
                          : "bg-background/60 border-border hover:border-primary/40"
                      )}
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="font-display text-base font-bold text-foreground">
                          {mood.label}
                        </div>
                        <p className="text-sm text-muted-foreground leading-snug">
                          {mood.description}
                        </p>
                      </div>

                      <div
                        className="flex items-center gap-1 shrink-0"
                        aria-hidden="true"
                      >
                        {mood.swatch.map((hex) => (
                          <span
                            key={hex}
                            className="w-5 h-5 rounded-full border border-border"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {state.step === 3 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-1">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                    Pick helpful features
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Toggle what your customers need most.
                  </p>
                </div>
                <span className="font-mono text-sm text-primary font-semibold">
                  {state.features.length} selected
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CONFIGURATOR_FEATURES.map((feature) => {
                  const Icon = FEATURE_ICONS[feature.id];
                  const selected = state.features.includes(feature.id);

                  return (
                    <button
                      key={feature.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleFeature(feature.id)}
                      className={cn(
                        "flex items-start justify-between gap-3 p-4 rounded-2xl border text-left transition-all motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        selected
                          ? "bg-primary/10 border-primary shadow-sm"
                          : "bg-background/60 border-border hover:border-primary/40"
                      )}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div
                          className={cn(
                            "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
                            selected
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-primary"
                          )}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div className="space-y-0.5 min-w-0">
                          <div className="font-display text-base font-bold text-foreground">
                            {feature.label}
                          </div>
                          <p className="text-sm text-muted-foreground leading-snug">
                            {feature.description}
                          </p>
                        </div>
                      </div>

                      <div
                        className={cn(
                          "w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5",
                          selected
                            ? "bg-primary border-primary text-primary-foreground"
                            : "border-border bg-background"
                        )}
                        aria-hidden="true"
                      >
                        {selected && <Check className="w-3.5 h-3.5" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {state.step === 4 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                  Add your business name &amp; send
                </h2>
                <p className="text-sm text-muted-foreground">
                  Optional — see your name in the preview, then share your plan on WhatsApp.
                </p>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="configurator-business-name"
                  className="block text-sm font-semibold text-foreground"
                >
                  Business name (optional)
                </label>
                <Input
                  id="configurator-business-name"
                  type="text"
                  maxLength={60}
                  value={state.businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder={selectedBusiness.sampleName}
                  className="h-11 rounded-xl bg-background border-border text-sm"
                />
              </div>

              <div className="rounded-2xl bg-secondary/60 border border-border p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-sm uppercase tracking-wider text-terracotta font-semibold">
                    Your website plan
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    {TYPICAL_LAUNCH_TIMELINE}
                  </span>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-muted-foreground">Business type</dt>
                    <dd className="font-semibold text-foreground">
                      {selectedBusiness.label}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Colour mood</dt>
                    <dd className="font-semibold text-foreground">
                      {selectedMood.label}
                    </dd>
                  </div>
                  {state.businessName.trim() && (
                    <div className="sm:col-span-2">
                      <dt className="text-muted-foreground">Business name</dt>
                      <dd className="font-semibold text-foreground">
                        {state.businessName.trim()}
                      </dd>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <dt className="text-muted-foreground">Selected features</dt>
                    <dd className="font-semibold text-foreground">
                      {selectedFeatureLabels.length > 0
                        ? selectedFeatureLabels.join(", ")
                        : "Core website only"}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <WhatsAppButton
                  message={whatsappMessage}
                  label="Send plan on WhatsApp"
                  size="lg"
                  className="h-auto py-3 px-5 rounded-xl"
                  onClick={() => {
                    void recordConfiguratorLeadAction({
                      businessType: state.businessType,
                      colourMood: state.colourMood,
                      features: state.features,
                      businessName: state.businessName,
                    }).catch(() => {});
                  }}
                />
                <CopyLinkButton
                  label="Copy plan link"
                  toastMessage="Plan link copied!"
                />
              </div>
            </div>
          )}

          {/* Step Navigation Footer */}
          <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {state.step > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep((state.step - 1) as ConfiguratorStep)}
                  className="h-auto py-2.5 px-4 rounded-xl text-sm font-semibold gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back</span>
                </Button>
              )}

              <Button
                type="button"
                variant="ghost"
                onClick={handleReset}
                className="h-auto py-2.5 px-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground gap-1.5"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Start over</span>
              </Button>
            </div>

            {state.step < 4 && (
              <Button
                type="button"
                onClick={() => setStep((state.step + 1) as ConfiguratorStep)}
                className="h-auto py-2.5 px-5 rounded-xl text-sm font-semibold gap-1.5"
              >
                <span>Next step</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            )}
          </div>
        </Card>
      </div>

      {/* Right: Sticky Live Phone Preview */}
      <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-3">
        <div className="text-center">
          <span className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
            Live Phone Preview
          </span>
        </div>
        <ConfiguratorPhonePreview state={state} />
      </div>
    </div>
  );
}
