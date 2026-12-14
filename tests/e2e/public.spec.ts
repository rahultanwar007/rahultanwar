import { test, expect } from "@playwright/test";

test.describe("Public Site E2E Tests", () => {
  test("loads the homepage with hero and key sections", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    // Verify title and hero headline
    await expect(page).toHaveTitle(/ClickGrow/i);
    const heroHeading = page.locator("h1");
    await expect(heroHeading).toBeVisible();

    // Verify presence of navigation
    const navbar = page.locator("nav");
    await expect(navbar).toBeVisible();

    // Verify footer copyright year is 2026 (hardcoded for Cache Components)
    const footer = page.locator("footer");
    await expect(footer).toContainText("2026");
  });

  test("navigates through public pages", async ({ page }) => {
    // 1. Projects directory
    await page.goto("/projects", { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1")).toContainText(/Projects|Works/i);

    // 2. Blog directory
    await page.goto("/blog", { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1")).toContainText(/Blog|Articles|Writing/i);

    // 3. Services page
    await page.goto("/services", { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1")).toContainText(/Services|Capabilities/i);

    // 4. About page
    await page.goto("/about", { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1")).toContainText(/Rahul Tanwar/i);

    // 5. Contact page
    await page.goto("/contact", { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1")).toContainText(/Conversation|Contact/i);
  });

  test("submits contact inquiry successfully", async ({ page }) => {
    await page.goto("/contact", { waitUntil: "domcontentloaded" });

    // Fill the contact form
    await page.fill('#name', "Test E2E Visitor");
    await page.fill('input[type="email"]', "e2e-test@example.com");
    await page.fill('textarea', "This is an automated E2E testing inquiry message regarding full-stack engineering.");

    // Submit the form
    const submitBtn = page.locator('button[type="submit"]');
    await submitBtn.click();

    // Verify toast or confirmation appears
    await expect(page.locator("body")).toContainText(/Message Received|sent|thank you|success|received/i, { timeout: 15000 });
  });

  test("verifies SEO and feed endpoints return valid output", async ({ request }) => {
    // 1. robots.txt
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toMatch(/user-agent: \*/i);
    expect(robotsText).toContain("sitemap.xml");

    // 2. sitemap.xml
    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain("<urlset");
    expect(sitemapText).toContain("<loc>");

    // 3. feed.xml (RSS 2.0)
    const feedRes = await request.get("/feed.xml");
    expect(feedRes.status()).toBe(200);
    const feedText = await feedRes.text();
    expect(feedText).toContain("<rss version=\"2.0\"");
    expect(feedText).toContain("<channel>");

    // 4. Default Open Graph image
    const ogRes = await request.get("/opengraph-image");
    expect(ogRes.status()).toBe(200);
    expect(ogRes.headers()["content-type"]).toContain("image/png");
  });
});

