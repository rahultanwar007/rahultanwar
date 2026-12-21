"use client";

import {
  BookOpen,
  CalendarCheck,
  Image as ImageIcon,
  MessageCircle,
  Sparkles,
  Star,
} from "lucide-react";
import {
  type ConfiguratorState,
  getBusinessTypeOption,
  getColourMoodOption,
  sanitizeBusinessName,
} from "@/lib/configurator";

export function ConfiguratorPhonePreview({
  state,
}: {
  state: ConfiguratorState;
}) {
  const business = getBusinessTypeOption(state.businessType);
  const mood = getColourMoodOption(state.colourMood);
  const displayName =
    sanitizeBusinessName(state.businessName) || business.sampleName;
  const featureSet = new Set(state.features);

  return (
    <div
      aria-label={`Live mobile website preview for ${displayName}`}
      className="relative w-full max-w-[310px] mx-auto rounded-[2.25rem] border-4 border-border bg-card shadow-xl p-2 select-none"
    >
      {/* Top Speaker / Camera Notch */}
      <div
        className="w-20 h-4 mx-auto mb-1.5 rounded-full bg-secondary border border-border/80"
        aria-hidden="true"
      />

      {/* Mobile Screen */}
      <div
        className="relative w-full min-h-[540px] rounded-[1.75rem] overflow-hidden border flex flex-col justify-between transition-colors duration-300 motion-reduce:transition-none"
        style={{
          backgroundColor: mood.canvas,
          borderColor: mood.border,
          color: mood.text,
        }}
      >
        <div className="p-3.5 space-y-3">
          {/* Top Brand Bar */}
          <div
            className="flex items-center justify-between gap-2 pb-2.5 border-b"
            style={{ borderColor: mood.border }}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: mood.accent }}
                aria-hidden="true"
              />
              <span className="font-display text-sm font-bold truncate">
                {displayName}
              </span>
            </div>
            <span
              className="text-sm font-medium shrink-0"
              style={{ color: mood.muted }}
            >
              {business.label}
            </span>
          </div>

          {/* Hero Block */}
          <div
            className="rounded-2xl p-3.5 space-y-2.5 border transition-colors duration-300 motion-reduce:transition-none"
            style={{
              backgroundColor: mood.surface,
              borderColor: mood.border,
            }}
          >
            <p className="font-display text-base font-bold leading-snug">
              {business.tagline}
            </p>
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold"
              style={{
                backgroundColor: mood.accent,
                color: mood.accentText,
              }}
            >
              <span>{business.primaryCta}</span>
            </div>
          </div>

          {/* Booking Block */}
          {featureSet.has("booking") && (
            <div
              className="rounded-xl p-3 border flex items-center justify-between gap-2"
              style={{
                backgroundColor: mood.surface,
                borderColor: mood.border,
              }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <CalendarCheck
                  className="w-4 h-4 shrink-0"
                  style={{ color: mood.accent }}
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold truncate">
                  Quick booking request
                </span>
              </div>
              <span
                className="text-sm font-medium px-2 py-0.5 rounded-lg shrink-0"
                style={{
                  backgroundColor: mood.canvas,
                  color: mood.accent,
                }}
              >
                Pick date
              </span>
            </div>
          )}

          {/* Menu / Catalogue Block */}
          {featureSet.has("menu") && (
            <div
              className="rounded-xl p-3 border space-y-2"
              style={{
                backgroundColor: mood.surface,
                borderColor: mood.border,
              }}
            >
              <div
                className="text-sm font-semibold"
                style={{ color: mood.muted }}
              >
                Popular highlights
              </div>
              <div className="space-y-1.5">
                {business.menuItems.map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-sm font-medium"
                    style={{ backgroundColor: mood.canvas }}
                  >
                    <span className="truncate">{item}</span>
                    <span
                      className="text-sm shrink-0"
                      style={{ color: mood.accent }}
                    >
                      Enquire
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Gallery Block */}
          {featureSet.has("gallery") && (
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((tile) => (
                <div
                  key={tile}
                  className="aspect-[4/3] rounded-xl border flex items-center justify-center"
                  style={{
                    backgroundColor: mood.surface,
                    borderColor: mood.border,
                  }}
                >
                  <ImageIcon
                    className="w-4 h-4"
                    style={{ color: mood.accent }}
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Reviews Block */}
          {featureSet.has("reviews") && (
            <div
              className="rounded-xl p-3 border space-y-1"
              style={{
                backgroundColor: mood.surface,
                borderColor: mood.border,
              }}
            >
              <div className="flex items-center gap-1" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="w-3.5 h-3.5 fill-current"
                    style={{ color: mood.accent }}
                  />
                ))}
              </div>
              <p className="text-sm leading-snug" style={{ color: mood.muted }}>
                “Easy to find on Google and super simple to message.”
              </p>
            </div>
          )}

          {/* Blog Block */}
          {featureSet.has("blog") && (
            <div
              className="rounded-xl p-3 border flex items-center gap-2.5"
              style={{
                backgroundColor: mood.surface,
                borderColor: mood.border,
              }}
            >
              <BookOpen
                className="w-4 h-4 shrink-0"
                style={{ color: mood.accent }}
                aria-hidden="true"
              />
              <span className="text-sm font-medium truncate">
                Local guides &amp; helpful tips
              </span>
            </div>
          )}

          {/* Smart Assistant Pill */}
          {featureSet.has("assistant") && (
            <div
              className="rounded-xl p-2.5 border flex items-center gap-2"
              style={{
                backgroundColor: mood.canvas,
                borderColor: mood.accent,
              }}
            >
              <Sparkles
                className="w-4 h-4 shrink-0"
                style={{ color: mood.accent }}
                aria-hidden="true"
              />
              <span className="text-sm font-medium truncate">
                Ask a quick question 24/7
              </span>
            </div>
          )}
        </div>

        {/* Sticky Bottom WhatsApp Bar inside Preview */}
        <div
          className="px-3.5 py-2.5 border-t flex items-center justify-between gap-2"
          style={{
            backgroundColor: mood.surface,
            borderColor: mood.border,
          }}
        >
          <span className="text-sm font-medium" style={{ color: mood.muted }}>
            Direct enquiry
          </span>
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold"
            style={{
              backgroundColor: mood.accent,
              color: mood.accentText,
            }}
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </span>
        </div>
      </div>

      {/* Bottom Home Indicator */}
      <div
        className="w-24 h-1 mx-auto mt-2 rounded-full bg-muted-foreground/30"
        aria-hidden="true"
      />
    </div>
  );
}
