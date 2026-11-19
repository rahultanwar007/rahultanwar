import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth, type User, type Session } from "@/lib/auth";

/**
 * Retrieves the current session on the server.
 */
export async function getSession(): Promise<Session | null> {
  try {
    const reqHeaders = await headers();
    const session = await auth.api.getSession({
      headers: reqHeaders,
    });
    return session;
  } catch {
    return null;
  }
}

/**
 * Returns the current authenticated user, or null if unauthenticated.
 */
export async function getCurrentUser(): Promise<User | null> {
  const session = await getSession();
  return session?.user ?? null;
}

/**
 * Guard that requires an authenticated user.
 * Redirects to `/admin/login` if no active session is found.
 */
export async function requireUser(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/admin/login");
  }
  return user;
}

/**
 * Guard that requires the user to have the ADMIN role.
 * Redirects to `/admin/login` if unauthenticated or not an admin.
 */
export async function requireAdmin(): Promise<User> {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    redirect("/admin/login");
  }
  return user;
}

