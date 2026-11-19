import { describe, it, expect } from "vitest";
import { auth } from "@/lib/auth";
import { proxy } from "@/proxy";
import { NextRequest } from "next/server";

describe("Phase 4: Authentication & Security", () => {
  const adminEmail = process.env.ADMIN_EMAIL || "tanwar.rahul95@gmail.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "AdminPassword123!";

  describe("Better Auth Configuration", () => {
    it("disables public email sign-up", async () => {
      try {
        await auth.api.signUpEmail({
          body: {
            email: "intruder@example.com",
            password: "SomePassword123!",
            name: "Intruder",
          },
        });
        expect.unreachable("Sign up should have thrown an error");
      } catch (err: unknown) {
        const error = err as { body?: { code?: string; message?: string } };
        expect(
          error.body?.code === "EMAIL_PASSWORD_SIGN_UP_DISABLED" ||
            error.body?.message?.includes("not enabled")
        ).toBe(true);
      }
    });

    it("authenticates the seeded admin user successfully with ADMIN role", async () => {
      const res = await auth.api.signInEmail({
        body: {
          email: adminEmail,
          password: adminPassword,
        },
      });

      expect(res).toBeDefined();
      expect(res.user).toBeDefined();
      expect(res.user.email).toBe(adminEmail);
      expect(res.user.role).toBe("ADMIN");
      expect(res.token).toBeDefined();
    });

    it("rejects invalid admin passwords", async () => {
      try {
        await auth.api.signInEmail({
          body: {
            email: adminEmail,
            password: "WrongPassword!",
          },
        });
        expect.unreachable("Should have rejected invalid password");
      } catch (err: unknown) {
        expect(err).toBeDefined();
      }
    });
  });

  describe("Proxy (Next 16) & Security Headers", () => {
    it("redirects unauthenticated requests from /admin to /admin/login", () => {
      const req = new NextRequest("http://localhost:3000/admin");
      const res = proxy(req);

      expect(res.status).toBe(307);
      expect(res.headers.get("location")).toBe("http://localhost:3000/admin/login");
    });

    it("preserves target path in 'from' param for deep admin routes", () => {
      const req = new NextRequest("http://localhost:3000/admin/projects/new");
      const res = proxy(req);

      expect(res.status).toBe(307);
      expect(res.headers.get("location")).toBe(
        "http://localhost:3000/admin/login?from=%2Fadmin%2Fprojects%2Fnew"
      );
    });

    it("allows unauthenticated access to /admin/login", () => {
      const req = new NextRequest("http://localhost:3000/admin/login");
      const res = proxy(req);

      expect(res.status).toBe(200);
      expect(res.headers.get("location")).toBeNull();
    });

    it("allows access to /admin when session cookie is present", () => {
      const req = new NextRequest("http://localhost:3000/admin", {
        headers: {
          cookie: "better-auth.session_token=valid-test-token",
        },
      });
      const res = proxy(req);

      expect(res.status).toBe(200);
      expect(res.headers.get("location")).toBeNull();
    });

    it("sets security headers on allowed requests", () => {
      const req = new NextRequest("http://localhost:3000/");
      const res = proxy(req);

      expect(res.headers.get("X-Frame-Options")).toBe("DENY");
      expect(res.headers.get("X-Content-Type-Options")).toBe("nosniff");
      expect(res.headers.get("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
      expect(res.headers.get("Permissions-Policy")).toContain("camera=()");
      expect(res.headers.get("X-DNS-Prefetch-Control")).toBe("on");
    });
  });
});
