import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { PersonJsonLd } from "@/components/site/json-ld";
import { getSiteSettings } from "@/lib/queries/site";
import { env, SITE_EMAIL } from "@/lib/env";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();
  const siteEmail = env.NEXT_EMAIL || settings?.email || SITE_EMAIL;

  return (
    <div className="min-h-screen flex flex-col w-full text-zinc-900 dark:text-zinc-100">
      <PersonJsonLd />

      <Navbar
        availableForWork={settings?.availableForWork ?? true}
        availabilityText={
          settings?.availabilityText ?? "Available for Full-Stack Projects"
        }
      />
      <main className="flex-1 w-full fade-slide">{children}</main>
      <Footer
        email={siteEmail}
        githubUrl={settings?.githubUrl ?? "https://github.com/rahultanwar007"}
        linkedinUrl={
          settings?.linkedinUrl ?? "https://linkedin.com/in/rahultanwar"
        }
      />
    </div>
  );
}
