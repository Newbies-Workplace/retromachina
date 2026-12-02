import type { Locator } from "@playwright/test";

/**
 * Cards animate into place after a merge or move, so a bounding box taken
 * right away can point at where a card is about to leave. Waits until the
 * box stops changing.
 */
export const waitForStableBox = async (locator: Locator, timeout = 3000) => {
  const deadline = Date.now() + timeout;
  let previous = await locator.boundingBox();
  while (Date.now() < deadline) {
    await locator.page().waitForTimeout(100);
    const current = await locator.boundingBox();
    if (
      previous &&
      current &&
      previous.x === current.x &&
      previous.y === current.y &&
      previous.height === current.height
    ) {
      return current;
    }
    previous = current;
  }
  return previous;
};
