import { expect, test } from "../playwright/fixtures";
import { createRetro, createTeam } from "./helpers/retroSetup";

test("stage help opens on click and closes on second click or pointer leave", async ({
  firstUser,
}) => {
  const page = firstUser.page;
  const { teamName } = await createTeam(page);
  await createRetro(page, teamName);

  const tab = page.getByTestId("stage-help");
  const panel = page.getByTestId("stage-help-content");

  await tab.hover();
  await expect(tab).toHaveAttribute("aria-expanded", "false");

  await tab.click();
  await expect(tab).toHaveAttribute("aria-expanded", "true");
  await expect(panel).toContainText("Prowadzący");

  await tab.click();
  await expect(tab).toHaveAttribute("aria-expanded", "false");

  await tab.click();
  await expect(tab).toHaveAttribute("aria-expanded", "true");
  await page.mouse.move(5, 5);
  await expect(tab).toHaveAttribute("aria-expanded", "false");
});
