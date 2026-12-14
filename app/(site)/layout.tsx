import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { FloatingWhatsApp } from "@/components/site/floating-whatsapp";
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
    <div className="min-h-screen flex flex-col w-full text-zinc-900 dark:text-zinc-100">
      <OrganizationJsonLd />
      <PersonJsonLd />

      <Navbar />
      <main className="flex-1 w-full fade-slide">{children}</main>
      <Footer
        email={siteEmail}
        githubUrl={settings?.githubUrl ?? BRAND_SOCIALS.github}
        linkedinUrl={settings?.linkedinUrl ?? BRAND_SOCIALS.linkedin}
      />
      <FloatingWhatsApp />
    </div>
  );
}
