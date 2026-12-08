/* Vercel serverless entry (Web-standard handler). Deploys automatically as POST /api/quote.
   Environment variables are set in the Vercel dashboard (Project → Settings → Environment Variables). */

import { handleQuote, type QuoteEnv } from "../server/quote";

declare const process: { env: Record<string, string | undefined> };

export function POST(request: Request) {
  return handleQuote(request, process.env as QuoteEnv);
}
export function OPTIONS(request: Request) {
  return handleQuote(request, process.env as QuoteEnv);
}
