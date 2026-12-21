import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeroIllustration } from "@/components/site/hero-illustration";
import { ThemeEffectsPlayground } from "@/components/site/theme-effects-playground";

export const metadata: Metadata = {
  title: "Theme Effects Playground",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThemeEffectsPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <section className="py-10 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ThemeEffectsPlayground preview={<HeroIllustration />} />
      </div>
    </section>
  );
}
