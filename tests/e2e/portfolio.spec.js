import { test, expect } from "@playwright/test";

test("renders the portfolio and all seven projects", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Curiosity into creation." })).toBeVisible();
  await expect(page.locator(".project-card")).toHaveCount(7);
  await expect(page.locator(".site-header")).toBeVisible();
});

test("project filters update visible cards and count", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Android", exact: true }).click();
  await expect(page.locator(".project-card")).toHaveCount(2);
  await expect(page.locator(".project-count")).toContainText("02");
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(page.locator(".project-card")).toHaveCount(7);
});

test("theme toggle changes the document theme", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("command palette opens with keyboard and closes with Escape", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog", { name: /quick navigation/i })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("mobile navigation opens and follows section links", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile-only navigation test");
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const menu = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: /projects/i }).click();
  await expect(page).toHaveURL(/#projects$/);
});

test("the layout does not overflow horizontally", async ({ page }) => {
  await page.goto("/");
  const sizes = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(sizes.document).toBeLessThanOrEqual(sizes.viewport + 1);
});
