import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { PersonJsonLd } from "@/components/site/json-ld";
import { getSiteSettings } from "@/lib/queries/site";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <div className="flex min-h-screen flex-col">
      <PersonJsonLd />
      <Navbar
        availableForWork={settings?.availableForWork ?? true}
        availabilityText={settings?.availabilityText ?? "Available for new projects"}
      />
      <main className="flex-1">{children}</main>
      <Footer
        email={settings?.email ?? "tanwar.rahul95@gmail.com"}
        githubUrl={settings?.githubUrl ?? "https://github.com/rahultanwar"}
        linkedinUrl={settings?.linkedinUrl ?? "https://linkedin.com/in/rahultanwar"}
      />
    </div>
  );
}

