import { test, expect } from "@playwright/test";

test.describe("Admin CMS & Authentication E2E Tests", () => {
  test("redirects unauthenticated users from /admin to /admin/login", async ({ page }) => {
    // Next.js 16 Proxy intercepts and redirects to /admin/login
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login/, { timeout: 15000 });
    await expect(page.locator("body")).toContainText(/Admin Portal/i);
  });

  test("signs in successfully with seeded credentials and accesses dashboard", async ({ page }) => {
    await page.goto("/admin/login");

    // Fill login form
    await page.fill('input[type="email"]', "tanwar.rahul95@gmail.com");
    await page.fill('input[type="password"]', "AdminPassword123!");

    // Click Sign In
    await page.click('button[type="submit"]');

    // Wait for redirect to /admin dashboard
    await expect(page).toHaveURL(/\/admin(?!\/login)/, { timeout: 15000 });

    // Verify Dashboard Overview elements
    await expect(
      page.getByRole("heading", { level: 1, name: /Overview|Dashboard/i })
    ).toBeVisible({ timeout: 15000 });
    await expect(page.locator("body")).toContainText(/Projects/i);
    await expect(page.locator("body")).toContainText(/Articles|Posts/i);

    // Navigate to Blog CMS
    await page.click('a[href="/admin/posts"]');
    await expect(page).toHaveURL(/\/admin\/posts/, { timeout: 15000 });
    await expect(
      page.getByRole("heading", { level: 1, name: /Blog Posts/i })
    ).toBeVisible({ timeout: 15000 });

    // Navigate to Projects CMS
    await page.click('a[href="/admin/projects"]');
    await expect(page).toHaveURL(/\/admin\/projects/, { timeout: 15000 });
    await expect(
      page.getByRole("heading", { level: 1, name: /Projects/i })
    ).toBeVisible({ timeout: 15000 });

    // Navigate to Content Manager
    await page.click('a[href="/admin/content"]');
    await expect(page).toHaveURL(/\/admin\/content/, { timeout: 15000 });
    await expect(
      page.getByRole("heading", { level: 1, name: /Site Content/i })
    ).toBeVisible({ timeout: 15000 });

    // Navigate to Site Settings
    await page.click('a[href="/admin/settings"]');
    await expect(page).toHaveURL(/\/admin\/settings/, { timeout: 15000 });
    await expect(
      page.getByRole("heading", { level: 1, name: /Settings/i })
    ).toBeVisible({ timeout: 15000 });
  });
});
