import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/dal";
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
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <Suspense
        fallback={
          <div className="w-full max-w-md h-80 rounded-xl bg-white animate-pulse border border-slate-200" />
        }
      >
        <LoginShell />
      </Suspense>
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
