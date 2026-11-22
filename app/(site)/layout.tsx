import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { PersonJsonLd } from "@/components/site/json-ld";
import { StudioControlBar } from "@/components/site/studio-control-bar";
import { getSiteSettings, getUnreadInquiriesCount } from "@/lib/queries/site";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, unreadCount] = await Promise.all([
    getSiteSettings(),
    getUnreadInquiriesCount(),
  ]);

  return (
    <div className="min-h-screen flex flex-col w-full text-zinc-900 dark:text-zinc-100">
      <PersonJsonLd />

      {/* Separated sticky Studio Control Bar (mode switcher + theme toggle) */}
      <StudioControlBar mode="public" hasUnread={unreadCount > 0} />

      <Navbar
        availableForWork={settings?.availableForWork ?? true}
        availabilityText={
          settings?.availabilityText ?? "Available for Q4/Q1 Engineering"
        }
      />
      <main className="flex-1 w-full fade-slide">{children}</main>
      <Footer
        email={settings?.email ?? "tanwar.rahul95@gmail.com"}
        githubUrl={settings?.githubUrl ?? "https://github.com/rahultanwar"}
        linkedinUrl={
          settings?.linkedinUrl ?? "https://linkedin.com/in/rahultanwar"
        }
      />
    </div>
  );
}
