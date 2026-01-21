import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test("should load homepage", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Montgeroult/);
    await expect(page.getByRole("heading", { name: /Restez connecté/ })).toBeVisible();
  });

  test("should navigate to signin", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Commencer" }).click();
    await expect(page).toHaveURL(/\/auth\/signin/);
  });
});

test.describe("Authentication", () => {
  test("should show signin page", async ({ page }) => {
    await page.goto("/auth/signin");
    await expect(page.getByRole("heading", { name: "Connexion" })).toBeVisible();
  });

  test("should show signup page", async ({ page }) => {
    await page.goto("/auth/signup");
    await expect(page.getByRole("heading", { name: /Créer un compte/ })).toBeVisible();
  });
});
