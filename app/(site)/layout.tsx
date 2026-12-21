import { Suspense } from "react";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { FloatingWhatsApp } from "@/components/site/floating-whatsapp";
import { PwaRegister } from "@/components/site/pwa-register";
import { AnalyticsTracker } from "@/components/site/analytics-tracker";
import { OrganizationJsonLd, PersonJsonLd } from "@/components/site/json-ld";
import { getSiteSettings } from "@/lib/queries/site";
import { env, SITE_EMAIL } from "@/lib/env";
import { BRAND_SOCIALS, CONTACT_EMAIL } from "@/lib/brand";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();
  const siteEmail =
    env.NEXT_EMAIL || settings?.email || SITE_EMAIL || CONTACT_EMAIL;

  return (
    <div className="min-h-screen flex flex-col w-full text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
      >
        Skip to main content
      </a>
      <OrganizationJsonLd />
      <PersonJsonLd />

      <Suspense fallback={<div className="h-14 md:h-16 border-b border-border" />}>
        <Navbar />
      </Suspense>
      <Suspense fallback={null}>
        <PwaRegister />
      </Suspense>
      <Suspense fallback={null}>
        <AnalyticsTracker />
      </Suspense>
      <main id="main-content" tabIndex={-1} className="flex-1 w-full fade-slide focus:outline-none">
        {children}
      </main>
      <Suspense fallback={null}>
        <Footer
          email={siteEmail}
          githubUrl={settings?.githubUrl ?? BRAND_SOCIALS.github}
          linkedinUrl={settings?.linkedinUrl ?? BRAND_SOCIALS.linkedin}
        />
      </Suspense>
      <Suspense fallback={null}>
        <FloatingWhatsApp />
      </Suspense>
    </div>
  );
}
