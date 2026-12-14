import { test, expect } from "@playwright/test";

test.use({ actionTimeout: 10_000 });

test("homepage renders the locked portfolio sections", async ({ page }) => {
  test.setTimeout(120_000);
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("html")).toHaveClass(/theme-dark/);
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(11, 13, 18)");
  await expect(page.getByRole("heading", { name: /Hey, I'm Vishwas T R/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Things I've built" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Technologies I work with" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "My journey so far" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Certifications & achievements" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Let's connect" })).toBeVisible();
});

test("GitHub and unsupported vanity metrics stay hidden", async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto("/#github", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "My GitHub" })).toBeVisible();
  await expect(page.locator(".repo-stars")).toHaveCount(0);
  await expect(page.getByText(/CGPA|GPA/i)).toHaveCount(0);
});

test("all project routes remain available", async ({ page }) => {
  test.setTimeout(90_000);
  const slugs = [
    "biometric-attendance-factory-erp",
    "sentinel-guard",
    "plant-disease-detection",
    "edtech-learning-platform",
    "ai-automation-workflows",
  ];
  for (const slug of slugs) {
    const response = await page.goto(`/projects/${slug}`, { waitUntil: "domcontentloaded" });
    expect(response?.ok()).toBeTruthy();
  }
});

test("resume and WhatsApp links are present", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("link", { name: "Download resume" })).toBeVisible();
  await expect(page.getByText("Connect on WhatsApp", { exact: true }).first()).toBeVisible();
  await expect(page.locator('a[href="https://wa.me/918105615747"]').first()).toBeVisible();
});

test("desktop and mobile viewports do not overflow horizontally", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
});

test("responsive navigation reaches the about section", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const menuToggle = page.getByRole("button", { name: "Open navigation menu" });
  if (await menuToggle.isVisible()) await menuToggle.click();
  await page.getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/#about$/);
});

test("contact form validates fields and exposes fallback without credentials", async ({ page, request }) => {
  test.setTimeout(90_000);
  await page.goto("/#contact", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Send message" }).click({ noWaitAfter: true });
  await expect(page.getByText("Please enter your name.")).toBeVisible();
  await expect(page.getByText("Please enter a valid email address.")).toBeVisible();
  await expect(page.getByText("Please add a little more detail.")).toBeVisible();

  const invalid = await request.post("/api/contact", {
    data: { name: "A", email: "bad", message: "short" },
  });
  expect(invalid.status()).toBe(422);

  await page.getByLabel("Your name").fill("Test Visitor");
  await page.getByLabel("Email address").fill("visitor@example.com");
  await page.getByLabel("What would you like to discuss?").fill("This is a validation test message.");
  await page.getByRole("button", { name: "Send message" }).click({ noWaitAfter: true });
  await expect(page.getByText(/Email setup isn't ready yet|Couldn't send your message/i)).toBeVisible();
  await expect(page.getByRole("link", { name: "Message on WhatsApp" })).toBeVisible();
});

test("contact form clears only after provider accepts the request", async ({ page }) => {
  await page.route("**/api/contact", async (route) => {
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true }) });
  });
  await page.goto("/#contact", { waitUntil: "domcontentloaded" });
  await page.getByLabel("Your name").fill("Test Visitor");
  await page.getByLabel("Email address").fill("visitor@example.com");
  await page.getByLabel("What would you like to discuss?").fill("This is a mocked provider acceptance test.");
  await page.getByRole("button", { name: "Send message" }).click({ noWaitAfter: true });
  await expect(page.getByText("Thanks! Your message has been submitted.")).toBeVisible();
  await expect(page.getByLabel("Your name")).toHaveValue("");
});
