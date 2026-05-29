import { test, expect } from "@playwright/test";

test("home page loads", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Premium Collection")).toBeVisible();
});

test("products render", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("article").first()).toBeVisible();
});

test("navigate to product details", async ({ page }) => {
  await page.goto("/");
  const firstProduct = page.locator("article").first();
  await expect(firstProduct).toBeVisible();
  await firstProduct.hover();
  const quickViewLink = firstProduct.getByTestId("product-detail-link");
  await expect(quickViewLink).toBeVisible();
  await quickViewLink.click({ force: true });
  await expect(page.getByText("Back to Products")).toBeVisible();
  await expect(
    page.getByRole("button", { name: /add to cart/i }),
  ).toBeVisible();
});

test("add product to cart", async ({ page }) => {
  await page.goto("/");

  const firstProduct = page.locator("article").first();
  await expect(firstProduct).toBeVisible();
  await firstProduct.hover();
  const quickViewLink = firstProduct.getByTestId("product-detail-link");
  await expect(quickViewLink).toBeVisible();
  await quickViewLink.click({ force: true });
  const addToCartBtn = page.getByRole("button", { name: /add to cart/i });
  await expect(addToCartBtn).toBeVisible();
  await addToCartBtn.click();
  await expect(page.getByText(/added to cart/i)).toBeVisible();
  await page.goto("/cart");
  await expect(page.getByText(/cart summary/i)).toBeVisible();
});
