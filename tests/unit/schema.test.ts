import { describe, it, expect } from "vitest";
import { Prisma } from "@prisma/client";

describe("Prisma Models & Schema", () => {
  it("should have all required database models defined in PrismaClient", () => {
    const models = Prisma.dmmf.datamodel.models.map((m) => m.name);

    expect(models).toContain("User");
    expect(models).toContain("Session");
    expect(models).toContain("Account");
    expect(models).toContain("Verification");
    expect(models).toContain("Media");
    expect(models).toContain("Project");
    expect(models).toContain("ProjectImage");
    expect(models).toContain("Post");
    expect(models).toContain("Tag");
    expect(models).toContain("PostTag");
    expect(models).toContain("Service");
    expect(models).toContain("Skill");
    expect(models).toContain("Experience");
    expect(models).toContain("Testimonial");
    expect(models).toContain("Inquiry");
    expect(models).toContain("SiteSettings");
    expect(models).toContain("Subscriber");
    expect(models).toContain("AuditLog");
  });
});

