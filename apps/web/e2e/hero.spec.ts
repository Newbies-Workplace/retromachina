import { expect, test } from "../playwright/fixtures";

test.describe("unauthorized user", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("sees the landing page on /", async ({ page }) => {
    await expect(page).toHaveURL("/");
    await expect(
      page.getByRole("heading", { level: 1, name: /Retrospektywy online/ }),
    ).toBeVisible();
  });

  test("can navigate to sign in page", async ({ page }) => {
    await page
      .getByRole("link", { name: "Zacznij retro za darmo" })
      .first()
      .click();

    await expect(page).toHaveURL("/signin");
  });

  test("old /hero address points to /", async ({ page }) => {
    await page.goto("/hero");

    await expect(page).toHaveURL("/");
  });
});

test.describe("authorized user", () => {
  test("sees the home page on /", async ({ firstUser }) => {
    await firstUser.page.goto("/");

    await expect(firstUser.page).toHaveURL("/");
    await expect(
      firstUser.page.getByRole("heading", {
        level: 1,
        name: /Retrospektywy online/,
      }),
    ).toHaveCount(0);
  });

  test("old /hero address opens the home page", async ({ firstUser }) => {
    await firstUser.page.goto("/hero");

    await expect(firstUser.page).toHaveURL("/");
  });
});
