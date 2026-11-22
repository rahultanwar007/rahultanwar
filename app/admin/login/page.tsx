import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/dal";
import { StudioControlBar } from "@/components/site/studio-control-bar";
import { LoginForm } from "./login-form";

export const metadata = {
  title: "Admin Login | Rahul Tanwar",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen flex flex-col w-full text-zinc-900 dark:text-zinc-100">
      <StudioControlBar mode="admin" />
      <div className="flex-1 flex flex-col items-center justify-center px-5 py-12">
        <div className="w-full max-w-sm">
          <Suspense
            fallback={
              <div className="w-full h-80 rounded-3xl bento-card animate-pulse" />
            }
          >
            <LoginShell />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

async function LoginShell() {
  const user = await getCurrentUser();

  if (user && user.role === "ADMIN") {
    redirect("/admin");
  }

  return <LoginForm />;
}
