import { describe, it, expect } from "vitest";
import { env, SITE_EMAIL } from "@/lib/env";

describe("Environment Configuration", () => {
  it("should have valid default values for critical settings", () => {
    expect(env.DATABASE_URL).toBeDefined();
    expect(env.REDIS_URL).toBeDefined();
    expect(env.STORAGE_PROVIDER).toMatch(/^(cloudinary|s3)$/);
    expect(env.BETTER_AUTH_SECRET).toBeDefined();
    expect(SITE_EMAIL).toMatch(/@/);
  });
});

