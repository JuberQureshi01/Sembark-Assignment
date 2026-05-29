import { test, expect } from "@playwright/test";

test("home page loads", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Premium Collection")).toBeVisible();
});

test("products render", async ({ page }) => {
  await page.goto("/");
  // Wait for the API to fetch products and render the first article
  await expect(page.locator("article").first()).toBeVisible();
});

test("navigate to product details", async ({ page }) => {
  await page.goto("/");

  // 1. Wait for the API to load products
  const firstProduct = page.locator("article").first();
  await expect(firstProduct).toBeVisible();

  // 2. Hover over the product to trigger Framer Motion's 'Quick View' button
  await firstProduct.hover();

  // 3. Select the 'Quick View' link using the test-id you smartly added!
  const quickViewLink = firstProduct.getByTestId("product-detail-link");

  // 4. CRITICAL: Wait for Framer Motion animation to finish fading in
  await expect(quickViewLink).toBeVisible();

  // 5. Click the link
  await quickViewLink.click();

  // 6. Verify successful navigation by checking for elements on the Details page
  await expect(page.getByText("Back to Products")).toBeVisible();
  await expect(page.getByRole("button", { name: /add to cart/i })).toBeVisible();
});

test("add product to cart", async ({ page }) => {
  await page.goto("/");

  // 1. Navigate to Details Page (Using the same robust method as above)
  const firstProduct = page.locator("article").first();
  await expect(firstProduct).toBeVisible();
  
  await firstProduct.hover();
  const quickViewLink = firstProduct.getByTestId("product-detail-link");
  await expect(quickViewLink).toBeVisible();
  await quickViewLink.click();

  // 2. Wait for the Details page to load
  const addToCartBtn = page.getByRole("button", { name: /add to cart/i });
  await expect(addToCartBtn).toBeVisible();

  // 3. Click Add to Cart
  await addToCartBtn.click();

  // 4. Verify the state changed to "Added To Cart" (Based on your ProductInfo.tsx logic)
  await expect(page.getByText(/added to cart/i)).toBeVisible();

  // 5. Navigate to the Cart page
  await page.goto("/cart");

  // 6. Verify we are on the Cart page
  await expect(page.getByText(/cart summary/i)).toBeVisible();
});