import { expect, test } from "@playwright/test";

test("homepage renders and links to image studio", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Create/i }).first()).toBeVisible();
  await page.getByRole("link", { name: /Image Studio/i }).first().click();
  await expect(page).toHaveURL(/\/generate\/image$/);
});
