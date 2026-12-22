import { expect, test } from "@playwright/test";

test("homepage renders and links to image studio", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Create/i }).first()).toBeVisible();
  await page.getByRole("link", { name: /Image Studio/i }).first().click();
  await expect(page).toHaveURL(/\/generate\/image$/);
});

test("image studio renders the requested mock sample previews", async ({ page }) => {
  await page.goto("/generate/image");
  await page.getByLabel("Your prompt").fill("A luminous observatory above a violet ocean");
  await page.getByRole("button", { name: "2", exact: true }).click();
  await page.getByRole("button", { name: /Generate Image/ }).click();

  await expect(page.getByText("MOCK API RESPONSE · SAMPLE ASSETS")).toBeVisible();
  await expect(page.locator(".generator-mock-output-item")).toHaveCount(2);
});

test("video studio renders a mock sample video preview", async ({ page }) => {
  await page.goto("/generate/video");
  await page.getByLabel("Your video prompt").fill("A neon city glowing after rainfall");
  await page.getByRole("button", { name: /Generate Video/ }).click();

  await expect(page.getByText("MOCK API RESPONSE · SAMPLE VIDEO")).toBeVisible();
  await expect(page.locator('video[aria-label*="mock preview"]')).toBeVisible();
});
