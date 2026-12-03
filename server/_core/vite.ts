import express, { type Express, type Request } from "express";
import fs from "fs";
import { type Server } from "http";
import { nanoid } from "nanoid";
import path from "path";
import { createServer as createViteServer } from "vite";
import viteConfig from "../../vite.config";
import { renderSeoDocument } from "./seo";

function isHtmlNavigation(req: Request) {
  const pathname = req.path;
  if (pathname.startsWith("/api/") || pathname.startsWith("/manus-storage/") || pathname.startsWith("/__") || pathname.startsWith("/@") || pathname.startsWith("/src/") || pathname.startsWith("/node_modules/")) return false;
  if (path.extname(pathname)) return false;
  const accept = String(req.headers.accept || "");
  return accept.includes("text/html") || accept === "*/*";
}

export async function setupVite(app: Express, server: Server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true as const,
  };

  const vite = await createViteServer({
    ...viteConfig,
    configFile: false,
    server: { ...viteConfig.server, ...serverOptions },
    appType: "custom",
  });

  app.get("*", async (req, res, next) => {
    if (req.method !== "GET" || !isHtmlNavigation(req)) return next();
    try {
      const clientTemplate = path.resolve(import.meta.dirname, "../..", "client", "index.html");
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(`src="/src/main.tsx"`, `src="/src/main.tsx?v=${nanoid()}"`);
      const snapshot = renderSeoDocument(template, req.originalUrl);
      const page = await vite.transformIndexHtml(req.originalUrl, snapshot.html);
      res.status(snapshot.status).set({ "Content-Type": "text/html; charset=utf-8" }).end(page);
    } catch (error) {
      vite.ssrFixStacktrace(error as Error);
      next(error);
    }
  });

  app.use(vite.middlewares);
}

export function serveStatic(app: Express) {
  const distPath = path.resolve(import.meta.dirname, "../..", "dist", "public");
  if (!fs.existsSync(distPath)) {
    console.error(`Could not find the build directory: ${distPath}, make sure to build the client first`);
  }

  app.use(express.static(distPath));
  app.get("*", async (req, res, next) => {
    if (req.method !== "GET" || !isHtmlNavigation(req)) return next();
    try {
      const template = await fs.promises.readFile(path.resolve(distPath, "index.html"), "utf-8");
      const snapshot = renderSeoDocument(template, req.originalUrl);
      res.status(snapshot.status).type("html").send(snapshot.html);
    } catch (error) {
      next(error);
    }
  });
  app.use("*", (_req, res) => {
    res.status(404).sendFile(path.resolve(distPath, "index.html"));
  });
}
