import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test("should display ACME tenant homepage", async ({ page }) => {
    await page.goto("/acme");
    
    // Vérifier que la page se charge
    await expect(page).toHaveTitle(/ACME/);
    
    // Vérifier la présence du hero
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toBeVisible();
  });

  test("should display Les Bois tenant homepage", async ({ page }) => {
    await page.goto("/lesbois");
    
    // Vérifier que la page se charge
    await expect(page).toHaveTitle(/Les Bois/);
    
    // Vérifier la présence du contenu
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toBeVisible();
  });

  test("should redirect to admin from root", async ({ page }) => {
    await page.goto("/");
    
    // Devrait rediriger vers /admin
    await expect(page).toHaveURL(/\/admin/);
  });
});

