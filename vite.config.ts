/// <reference types="node" />
import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { handleQuote, type QuoteEnv } from "./server/quote";

/* Dev only: serves POST /api/quote from server/quote.ts with the keys in .env.local, so the form behaves
   locally exactly as it does on the host. Production uses api/quote.ts (serverless). */
function quoteApi(env: QuoteEnv): Plugin {
  return {
    name: "quote-api-dev",
    configureServer(server) {
      server.middlewares.use("/api/quote", async (req, res) => {
        const chunks: Buffer[] = [];
        for await (const c of req) chunks.push(c as Buffer);
        const headers = new Headers();
        for (const [k, v] of Object.entries(req.headers)) if (typeof v === "string") headers.set(k, v);
        const url = `http://${req.headers.host ?? "localhost"}/api/quote`;
        const response = await handleQuote(
          new Request(url, { method: req.method, headers, body: req.method === "POST" ? Buffer.concat(chunks) : undefined }),
          env,
        );
        res.statusCode = response.status;
        response.headers.forEach((v, k) => res.setHeader(k, v));
        res.end(await response.text());
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), quoteApi(loadEnv(mode, process.cwd(), "") as QuoteEnv)],
  server: { port: 5173 },
}));
