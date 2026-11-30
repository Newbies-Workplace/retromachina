import type React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { PrivacyPolicyView } from "@/views/auth/privacy_policy/PrivacyPolicyView";
import { HeroView } from "@/views/hero/HeroView";

/**
 * Build-time entry used by scripts/prerender.mjs: renders public pages to
 * static HTML so crawlers and link previews get real content. The client
 * still mounts with createRoot and replaces this markup.
 */
const PAGES: Record<string, () => React.ReactNode> = {
  "/": () => <HeroView />,
  "/privacy": () => (
    <div className={"scrollbar"}>
      <PrivacyPolicyView />
    </div>
  ),
};

export const prerenderedPaths = Object.keys(PAGES);

export function render(url: string): string {
  const page = PAGES[url];
  if (!page) throw new Error(`No prerendered page for ${url}`);

  // The wrapper lets index.html hide this markup for signed-in users until
  // the client replaces it.
  return renderToString(
    <div data-prerendered style={{ display: "contents" }}>
      <StaticRouter location={url}>{page()}</StaticRouter>
    </div>,
  );
}
