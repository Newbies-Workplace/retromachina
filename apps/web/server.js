import path from "node:path";
import { fileURLToPath } from "node:url";
import compression from "compression";
import express from "express";
import helmet from "helmet";

const __filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(__filename);

const app = express();

// CSP is left off until the allowed API, socket and image origins are listed.
app.use(helmet({ contentSecurityPolicy: false }));
app.use(compression());
// Source maps are built ("hidden") for debugging but are not served publicly.
app.use((req, res, next) => {
  if (req.path.endsWith(".map")) return res.status(404).end();
  next();
});

// config stuff
const publicDir = path.join(_dirname, "dist");
const port = process.env.SERVER_PORT || 8080;
// index.html carries the prerendered landing page; app.html is the empty
// SPA shell for every other client-side route.
const appShell = path.join(publicDir, "app.html");

// The landing page moved from /hero to /.
app.get("/hero", (_req, res) => res.redirect(301, "/"));

app.use(
  express.static(publicDir, {
    // /privacy -> privacy.html (prerendered by scripts/prerender.mjs)
    extensions: ["html"],
    index: "index.html",
    setHeaders: (res, filePath) => {
      if (filePath.includes(`${path.sep}assets${path.sep}`)) {
        // Vite assets have content hashes in their names.
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      } else {
        res.setHeader("Cache-Control", "no-cache");
      }
    },
  }),
);

// Client-side routes of the app: serve the SPA shell, but keep them out of
// search results.
const APP_ROUTES =
  /^\/(about|signin|loading|gramophone|404|team|retro|invitation|[^/]+\/poker)(\/|$)/;

app.get(APP_ROUTES, (_req, res) => {
  res.setHeader("X-Robots-Tag", "noindex");
  res.setHeader("Cache-Control", "no-cache");
  res.sendFile(appShell);
});

// Anything else is unknown: real 404 status, the SPA renders the 404 view.
app.use((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return res.status(404).end();
  }
  res.setHeader("X-Robots-Tag", "noindex");
  res.setHeader("Cache-Control", "no-cache");
  res.status(404).sendFile(appShell);
});

app.listen(port, () => {
  console.log(`Listening on ${port}`);
});
