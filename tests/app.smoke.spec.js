import { expect, test } from "@playwright/test";

test("home page mounts with the primary navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('[data-layout="AppLayout"]')).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
  await expect(page.getByRole("heading", { name: /find your next/i })).toBeVisible();
});

test("shop page can be opened from the home page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /explore products/i }).click();
  await expect(page).toHaveURL(/\/shop$/);
  await expect(page.getByRole("heading", { name: "Shop all products" })).toBeVisible();
});

test("product detail route renders in the standalone layout", async ({ page }) => {
  await page.goto("/product/iphone-16");
  await expect(page.locator('[data-layout="StandaloneLayout"]')).toBeVisible();
  await expect(page.getByText("iPhone 16", { exact: true }).first()).toBeVisible();
});
