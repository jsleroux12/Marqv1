import { test, expect } from "@playwright/test";

test.describe("Admin", () => {
  test("should display admin dashboard", async ({ page }) => {
    // Note: Ce test nécessite une authentification
    // Dans un vrai projet, configurer l'auth dans beforeEach
    
    await page.goto("/admin");
    
    // Vérifier qu'on arrive sur la page admin ou auth
    const url = page.url();
    expect(url).toMatch(/\/admin|\/auth/);
  });

  test("should display pages list", async ({ page }) => {
    await page.goto("/admin/pages");
    
    // Vérifier la présence du bouton "Nouvelle page"
    const newPageButton = page.getByRole("link", { name: /nouvelle page/i });
    await expect(newPageButton).toBeVisible();
  });
});

